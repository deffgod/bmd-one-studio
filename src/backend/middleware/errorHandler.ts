import { Request, Response, NextFunction } from 'express';
import { logError } from '../../lib/logger.js';

export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number = 500,
    public code?: string,
    public details?: any
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export function errorHandler(err: Error | AppError, req: Request, res: Response, next: NextFunction) {
  if (res.headersSent) {
    return next(err);
  }

  if (err instanceof AppError) {
    logError(err, { code: err.code, statusCode: err.statusCode, details: err.details });
    return res.status(err.statusCode).json({
      error: err.message,
      code: err.code,
      ...(err.details && { details: err.details }),
    });
  }

  // Handle Zod validation errors
  if (err.name === 'ZodError') {
    return res.status(400).json({
      error: 'Validation failed',
      code: 'VALIDATION_ERROR',
      details: err,
    });
  }

  // Handle JWT errors
  if (err.message.includes('Token') || err.message.includes('token')) {
    return res.status(401).json({
      error: err.message,
      code: 'INVALID_TOKEN',
    });
  }

  // Unknown errors
  logError(err, { path: req.path, method: req.method });
  res.status(500).json({
    error: 'Internal server error',
    code: 'INTERNAL_ERROR',
    ...(process.env.NODE_ENV === 'development' && { details: err.message }),
  });
}
