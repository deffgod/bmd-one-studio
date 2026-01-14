import { VercelRequest, VercelResponse } from '@vercel/node';
import { prisma } from '../src/lib/prisma.js';
import { hashPassword, verifyPassword, validatePasswordStrength } from '../src/lib/auth/password.js';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../src/lib/auth/jwt.js';
import { authenticateToken, AuthenticatedRequest } from '../src/lib/auth/middleware.js';
import { registerSchema, loginSchema, refreshTokenSchema, updateProfileSchema, changePasswordSchema } from '../src/lib/validation/schemas.js';
import { setCorsHeaders, handleOptionsRequest } from '../src/lib/cors.js';
import { sendError, sendSuccess } from '../src/lib/errors.js';
import { rateLimits, rateLimiter } from '../src/lib/rate-limit.js';
import { logSecurityEvent, logRequest } from '../src/lib/logger.js';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  const origin = req.headers.origin;

  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    handleOptionsRequest(res, origin);
    return;
  }

  setCorsHeaders(res, origin);

  const { action } = req.query;

  if (req.method === 'POST' && action === 'register') {
    await handleRegister(req, res);
  } else if (req.method === 'POST' && action === 'login') {
    await handleLogin(req, res);
  } else if (req.method === 'POST' && action === 'refresh') {
    await handleRefresh(req, res);
  } else if (req.method === 'GET' && action === 'profile') {
    authenticateToken(req as AuthenticatedRequest, res, () => {
      handleGetProfile(req as AuthenticatedRequest, res);
    });
  } else if (req.method === 'PUT' && action === 'profile') {
    authenticateToken(req as AuthenticatedRequest, res, () => {
      handleUpdateProfile(req as AuthenticatedRequest, res);
    });
  } else if (req.method === 'PUT' && action === 'password') {
    authenticateToken(req as AuthenticatedRequest, res, () => {
      handleChangePassword(req as AuthenticatedRequest, res);
    });
  } else {
    sendError(res, 404, 'Endpoint not found', 'NOT_FOUND');
  }
}

async function handleRegister(req: VercelRequest, res: VercelResponse) {
  // Rate limiting
  const clientId = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
  const rateLimitCheck = rateLimiter.check(clientId as string, rateLimits.register);
  if (!rateLimitCheck.allowed) {
    sendError(res, 429, rateLimits.register.message, rateLimits.register.code);
    return;
  }

  try {
    const body = registerSchema.parse(req.body);
    const passwordValidation = validatePasswordStrength(body.password);
    if (!passwordValidation.valid) {
      sendError(res, 400, passwordValidation.error || 'Invalid password', 'INVALID_PASSWORD');
      return;
    }

    const existingUser = await prisma.user.findUnique({
      where: { email: body.email },
    });

    if (existingUser) {
      sendError(res, 409, 'Email already registered', 'EMAIL_EXISTS');
      return;
    }

    const passwordHash = await hashPassword(body.password);
    const user = await prisma.user.create({
      data: {
        email: body.email,
        passwordHash,
        name: body.name,
      },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
      },
    });

    logSecurityEvent('USER_REGISTERED', {
      userId: user.id,
      email: user.email,
    });
    logRequest('POST', '/api/auth?action=register', 201, user.id);
    sendSuccess(res, { user }, 201, 'User registered successfully');
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      sendError(res, 400, 'Invalid input', 'VALIDATION_ERROR', error);
      return;
    }
    console.error('Registration error:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

async function handleLogin(req: VercelRequest, res: VercelResponse) {
  // Rate limiting
  const clientId = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
  const rateLimitCheck = rateLimiter.check(clientId as string, rateLimits.login);
  if (!rateLimitCheck.allowed) {
    sendError(res, 429, rateLimits.login.message, rateLimits.login.code);
    return;
  }

  try {
    const body = loginSchema.parse(req.body);
    const user = await prisma.user.findUnique({
      where: { email: body.email },
    });

    if (!user) {
      logSecurityEvent('LOGIN_FAILED', {
        reason: 'user_not_found',
        email: body.email,
      });
      sendError(res, 401, 'Invalid email or password', 'INVALID_CREDENTIALS');
      return;
    }

    const isValidPassword = await verifyPassword(body.password, user.passwordHash);
    if (!isValidPassword) {
      logSecurityEvent('LOGIN_FAILED', {
        reason: 'invalid_password',
        userId: user.id,
        email: body.email,
      });
      sendError(res, 401, 'Invalid email or password', 'INVALID_CREDENTIALS');
      return;
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    const accessToken = generateAccessToken(user.id, user.email);
    const refreshToken = generateRefreshToken(user.id, user.email);

    logSecurityEvent('LOGIN_SUCCESS', {
      userId: user.id,
      email: user.email,
    });
    logRequest('POST', '/api/auth?action=login', 200, user.id);
    sendSuccess(res, {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
      accessToken,
      refreshToken,
    });
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      sendError(res, 400, 'Invalid input', 'VALIDATION_ERROR', error);
      return;
    }
    console.error('Login error:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

async function handleRefresh(req: VercelRequest, res: VercelResponse) {
  // Rate limiting
  const clientId = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
  const rateLimitCheck = rateLimiter.check(clientId as string, rateLimits.refresh);
  if (!rateLimitCheck.allowed) {
    sendError(res, 429, rateLimits.refresh.message, rateLimits.refresh.code);
    return;
  }

  try {
    const body = refreshTokenSchema.parse(req.body);
    const payload = verifyRefreshToken(body.refreshToken);
    const accessToken = generateAccessToken(payload.userId, payload.email);
    const refreshToken = generateRefreshToken(payload.userId, payload.email);

    sendSuccess(res, { accessToken, refreshToken });
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      sendError(res, 400, 'Invalid input', 'VALIDATION_ERROR', error);
      return;
    }
    if (error instanceof Error && error.message.includes('Token')) {
      sendError(res, 401, error.message, 'INVALID_TOKEN');
      return;
    }
    console.error('Refresh error:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

async function handleGetProfile(req: AuthenticatedRequest, res: VercelResponse) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.userId },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
        lastLoginAt: true,
      },
    });

    if (!user) {
      sendError(res, 404, 'User not found', 'USER_NOT_FOUND');
      return;
    }

    sendSuccess(res, user);
  } catch (error) {
    console.error('Get profile error:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

async function handleUpdateProfile(req: AuthenticatedRequest, res: VercelResponse) {
  try {
    const body = updateProfileSchema.parse(req.body);
    const user = await prisma.user.update({
      where: { id: req.user!.userId },
      data: { name: body.name },
      select: {
        id: true,
        email: true,
        name: true,
        updatedAt: true,
      },
    });

    sendSuccess(res, user, 200, 'Profile updated successfully');
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      sendError(res, 400, 'Invalid input', 'VALIDATION_ERROR', error);
      return;
    }
    console.error('Update profile error:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

async function handleChangePassword(req: AuthenticatedRequest, res: VercelResponse) {
  // Rate limiting
  const rateLimitCheck = rateLimiter.check(
    req.user!.userId,
    rateLimits.changePassword
  );
  if (!rateLimitCheck.allowed) {
    sendError(res, 429, rateLimits.changePassword.message, rateLimits.changePassword.code);
    return;
  }

  try {
    const body = changePasswordSchema.parse(req.body);
    const passwordValidation = validatePasswordStrength(body.newPassword);
    if (!passwordValidation.valid) {
      sendError(res, 400, passwordValidation.error || 'Invalid password', 'INVALID_PASSWORD');
      return;
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user!.userId },
    });

    if (!user) {
      sendError(res, 404, 'User not found', 'USER_NOT_FOUND');
      return;
    }

    const isValidPassword = await verifyPassword(body.currentPassword, user.passwordHash);
    if (!isValidPassword) {
      sendError(res, 401, 'Current password is incorrect', 'INVALID_PASSWORD');
      return;
    }

    const newPasswordHash = await hashPassword(body.newPassword);
    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash: newPasswordHash },
    });

    const accessToken = generateAccessToken(user.id, user.email);
    const refreshToken = generateRefreshToken(user.id, user.email);

    sendSuccess(
      res,
      { accessToken, refreshToken },
      200,
      'Password changed successfully'
    );
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      sendError(res, 400, 'Invalid input', 'VALIDATION_ERROR', error);
      return;
    }
    console.error('Change password error:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}
