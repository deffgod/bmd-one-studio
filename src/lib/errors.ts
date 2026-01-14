import { VercelResponse } from '@vercel/node';
import { logError } from './logger.js';

export interface ErrorResponse {
  error: string;
  code?: string;
  details?: any;
}

export interface SuccessResponse<T> {
  data: T;
  message?: string;
}

/**
 * Send error response
 */
export function sendError(
  res: VercelResponse,
  statusCode: number,
  error: string,
  code?: string,
  details?: any
): void {
  const response: ErrorResponse = {
    error,
  };

  if (code) {
    response.code = code;
  }

  if (details) {
    response.details = details;
  }

  // Log errors (except validation errors which are expected)
  if (statusCode >= 500 || (statusCode >= 400 && code !== 'VALIDATION_ERROR')) {
    logError(new Error(error), { code, statusCode, details });
  }

  res.status(statusCode).json(response);
}

/**
 * Send success response
 */
export function sendSuccess<T>(
  res: VercelResponse,
  data: T,
  statusCode: number = 200,
  message?: string
): void {
  const response: SuccessResponse<T> = {
    data,
  };

  if (message) {
    response.message = message;
  }

  res.status(statusCode).json(response);
}
