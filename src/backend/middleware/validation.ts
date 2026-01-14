import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import { ParsedQs } from 'qs';
import { AppError } from './errorHandler.js';

export function validateBody(schema: ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        throw new AppError('Validation failed', 400, 'VALIDATION_ERROR', error.issues);
      }
      next(error);
    }
  };
}

export function validateQuery(schema: ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = schema.parse(req.query) as ParsedQs;
      req.query = parsed;
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        throw new AppError('Validation failed', 400, 'VALIDATION_ERROR', error.issues);
      }
      next(error);
    }
  };
}
