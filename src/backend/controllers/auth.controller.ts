import { Request, Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import * as authService from '../services/auth.service.js';
import { rateLimiter, rateLimits } from '../../lib/rate-limit.js';
import { AppError } from '../middleware/errorHandler.js';

export async function registerController(req: Request, res: Response, next: NextFunction) {
  try {
    // Rate limiting
    const clientId = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || 'unknown';
    const rateLimitCheck = rateLimiter.check(clientId, rateLimits.register);
    if (!rateLimitCheck.allowed) {
      throw new AppError(rateLimits.register.message, 429, rateLimits.register.code);
    }

    const result = await authService.register(req.body);
    res.status(201).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

export async function loginController(req: Request, res: Response, next: NextFunction) {
  try {
    // Rate limiting
    const clientId = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || 'unknown';
    const rateLimitCheck = rateLimiter.check(clientId, rateLimits.login);
    if (!rateLimitCheck.allowed) {
      throw new AppError(rateLimits.login.message, 429, rateLimits.login.code);
    }

    const result = await authService.login(req.body);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

export async function refreshController(req: Request, res: Response, next: NextFunction) {
  try {
    // Rate limiting
    const clientId = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || 'unknown';
    const rateLimitCheck = rateLimiter.check(clientId, rateLimits.refresh);
    if (!rateLimitCheck.allowed) {
      throw new AppError(rateLimits.refresh.message, 429, rateLimits.refresh.code);
    }

    const { refreshToken } = req.body;
    const result = await authService.refresh(refreshToken);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

export async function getProfileController(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    if (!req.user) {
      throw new AppError('Unauthorized', 401, 'UNAUTHORIZED');
    }

    const user = await authService.getProfile(req.user.userId);
    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateProfileController(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    if (!req.user) {
      throw new AppError('Unauthorized', 401, 'UNAUTHORIZED');
    }

    const user = await authService.updateProfile(req.user.userId, req.body);
    res.status(200).json({
      success: true,
      data: user,
      message: 'Profile updated successfully',
    });
  } catch (error) {
    next(error);
  }
}

export async function changePasswordController(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    if (!req.user) {
      throw new AppError('Unauthorized', 401, 'UNAUTHORIZED');
    }

    // Rate limiting
    const rateLimitCheck = rateLimiter.check(req.user.userId, rateLimits.changePassword);
    if (!rateLimitCheck.allowed) {
      throw new AppError(rateLimits.changePassword.message, 429, rateLimits.changePassword.code);
    }

    const { currentPassword, newPassword } = req.body;
    const result = await authService.changePassword(req.user.userId, currentPassword, newPassword);
    res.status(200).json({
      success: true,
      data: result,
      message: 'Password changed successfully',
    });
  } catch (error) {
    next(error);
  }
}
