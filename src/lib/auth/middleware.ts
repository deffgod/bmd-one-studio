import { VercelRequest, VercelResponse } from '@vercel/node';
import { verifyAccessToken, JWTPayload } from './jwt.js';
import { logSecurityEvent } from '../logger.js';

export interface AuthenticatedRequest extends VercelRequest {
  user?: {
    userId: string;
    email: string;
  };
}

/**
 * JWT authentication middleware
 * Extracts and validates JWT token from Authorization header
 * Attaches user info to request object
 */
export function authenticateToken(
  req: AuthenticatedRequest,
  res: VercelResponse,
  next: () => void
): void {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    logSecurityEvent('AUTH_FAILED', {
      reason: 'missing_token',
      path: req.url,
      method: req.method,
    });
    res.status(401).json({
      error: 'Authentication required',
      code: 'MISSING_TOKEN',
    });
    return;
  }

  try {
    const payload = verifyAccessToken(token);
    req.user = {
      userId: payload.userId,
      email: payload.email,
    };
    logSecurityEvent('AUTH_SUCCESS', {
      userId: payload.userId,
      path: req.url,
      method: req.method,
    });
    next();
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Invalid token';
    logSecurityEvent('AUTH_FAILED', {
      reason: message,
      path: req.url,
      method: req.method,
    });
    res.status(401).json({
      error: message,
      code: 'INVALID_TOKEN',
    });
    return;
  }
}

/**
 * Optional authentication middleware
 * Attaches user info if token is present, but doesn't require it
 */
export function optionalAuthenticate(
  req: AuthenticatedRequest,
  res: VercelResponse,
  next: () => void
): void {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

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
