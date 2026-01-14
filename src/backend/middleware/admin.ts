import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth.js';
import prisma from '../config/database.js';

export async function requireAdmin(req: AuthRequest, res: Response, next: NextFunction) {
  // First check if user is authenticated
  if (!req.user) {
    return res.status(401).json({
      success: false,
      error: {
        message: 'Authentication required',
        code: 'UNAUTHORIZED',
      },
    });
  }

  try {
    // Check if user has admin role
    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      select: { role: true },
    });

    if (!user || user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: {
          message: 'Admin access required',
          code: 'FORBIDDEN',
        },
      });
    }

    next();
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Database error';
    return res.status(500).json({
      success: false,
      error: {
        message,
        code: 'INTERNAL_ERROR',
      },
    });
  }
}
