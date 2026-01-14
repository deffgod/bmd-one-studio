import prisma from '../config/database.js';
import { hashPassword, verifyPassword, validatePasswordStrength } from '../../lib/auth/password.js';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../../lib/auth/jwt.js';
import { registerSchema, loginSchema } from '../../lib/validation/schemas.js';
import { AppError } from '../middleware/errorHandler.js';
import { logSecurityEvent, logRequest } from '../../lib/logger.js';

export interface RegisterData {
  email: string;
  password: string;
  name?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: {
    id: string;
    email: string;
    name: string | null;
    createdAt: Date;
  };
  accessToken: string;
  refreshToken: string;
}

export async function register(data: RegisterData): Promise<AuthResponse> {
  // Validate password strength
  const passwordValidation = validatePasswordStrength(data.password);
  if (!passwordValidation.valid) {
    throw new AppError(passwordValidation.error || 'Invalid password', 400, 'INVALID_PASSWORD');
  }

  // Check if user exists
  const existingUser = await prisma.user.findUnique({
    where: { email: data.email.toLowerCase().trim() },
  });

  if (existingUser) {
    throw new AppError('Email already registered', 409, 'EMAIL_EXISTS');
  }

  // Hash password and create user
  const passwordHash = await hashPassword(data.password);
  const user = await prisma.user.create({
    data: {
      email: data.email.toLowerCase().trim(),
      passwordHash,
      name: data.name,
    },
    select: {
      id: true,
      email: true,
      name: true,
      createdAt: true,
    },
  });

  // Generate tokens
  const accessToken = generateAccessToken(user.id, user.email);
  const refreshToken = generateRefreshToken(user.id, user.email);

  logSecurityEvent('USER_REGISTERED', {
    userId: user.id,
    email: user.email,
  });
  logRequest('POST', '/api/auth/register', 201, user.id);

  return {
    user,
    accessToken,
    refreshToken,
  };
}

export async function login(data: LoginData): Promise<AuthResponse> {
  // Find user
  const user = await prisma.user.findUnique({
    where: { email: data.email.toLowerCase().trim() },
  });

  if (!user) {
    logSecurityEvent('LOGIN_FAILED', {
      reason: 'user_not_found',
      email: data.email,
    });
    throw new AppError('Invalid email or password', 401, 'INVALID_CREDENTIALS');
  }

  // Verify password
  const isValidPassword = await verifyPassword(data.password, user.passwordHash);
  if (!isValidPassword) {
    logSecurityEvent('LOGIN_FAILED', {
      reason: 'invalid_password',
      userId: user.id,
      email: data.email,
    });
    throw new AppError('Invalid email or password', 401, 'INVALID_CREDENTIALS');
  }

  // Update last login
  await prisma.user.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() },
  });

  // Generate tokens
  const accessToken = generateAccessToken(user.id, user.email);
  const refreshToken = generateRefreshToken(user.id, user.email);

  logSecurityEvent('LOGIN_SUCCESS', {
    userId: user.id,
    email: user.email,
  });
  logRequest('POST', '/api/auth/login', 200, user.id);

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt,
    },
    accessToken,
    refreshToken,
  };
}

export async function refresh(refreshTokenString: string): Promise<{ accessToken: string; refreshToken: string }> {
  const payload = verifyRefreshToken(refreshTokenString);
  const accessToken = generateAccessToken(payload.userId, payload.email);
  const refreshToken = generateRefreshToken(payload.userId, payload.email);

  return { accessToken, refreshToken };
}

export async function getProfile(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      name: true,
      createdAt: true,
      lastLoginAt: true,
    },
  });

  if (!user) {
    throw new AppError('User not found', 404, 'USER_NOT_FOUND');
  }

  return user;
}

export async function updateProfile(userId: string, data: { name?: string }) {
  const user = await prisma.user.update({
    where: { id: userId },
    data: { name: data.name },
    select: {
      id: true,
      email: true,
      name: true,
      updatedAt: true,
    },
  });

  return user;
}

export async function changePassword(userId: string, currentPassword: string, newPassword: string) {
  // Validate new password strength
  const passwordValidation = validatePasswordStrength(newPassword);
  if (!passwordValidation.valid) {
    throw new AppError(passwordValidation.error || 'Invalid password', 400, 'INVALID_PASSWORD');
  }

  // Get user
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    throw new AppError('User not found', 404, 'USER_NOT_FOUND');
  }

  // Verify current password
  const isValidPassword = await verifyPassword(currentPassword, user.passwordHash);
  if (!isValidPassword) {
    throw new AppError('Current password is incorrect', 401, 'INVALID_PASSWORD');
  }

  // Hash new password and update
  const newPasswordHash = await hashPassword(newPassword);
  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash: newPasswordHash },
  });

  // Generate new tokens
  const accessToken = generateAccessToken(user.id, user.email);
  const refreshToken = generateRefreshToken(user.id, user.email);

  return { accessToken, refreshToken };
}
