import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../../lib/auth/jwt.js';
import { logSecurityEvent } from '../../lib/logger.js';

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
  };
}

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    logSecurityEvent('AUTH_FAILED', {
      reason: 'missing_token',
      path: req.path,
      method: req.method,
    });
    return res.status(401).json({
      error: 'Authentication required',
      code: 'MISSING_TOKEN',
    });
  }

  try {
    const payload = verifyAccessToken(token);
    req.user = {
      userId: payload.userId,
      email: payload.email,
    };
    logSecurityEvent('AUTH_SUCCESS', {
      userId: payload.userId,
      path: req.path,
      method: req.method,
    });
    next();
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Invalid token';
    logSecurityEvent('AUTH_FAILED', {
      reason: message,
      path: req.path,
      method: req.method,
    });
    return res.status(401).json({
      error: message,
      code: 'INVALID_TOKEN',
    });
  }
}

export function optionalAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (token) {
    try {
      const payload = verifyAccessToken(token);
      req.user = {
        userId: payload.userId,
        email: payload.email,
      };
    } catch (error) {
      // Ignore errors for optional auth
    }
  }

  next();
}
