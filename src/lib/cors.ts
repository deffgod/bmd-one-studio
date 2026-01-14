import { VercelResponse } from '@vercel/node';

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
const ALLOWED_ORIGINS = FRONTEND_URL.split(',').map((url) => url.trim());

/**
 * Set CORS headers on response
 */
export function setCorsHeaders(res: VercelResponse, origin?: string): void {
  const requestOrigin = origin || '';
  const allowedOrigin = ALLOWED_ORIGINS.includes(requestOrigin)
    ? requestOrigin
    : ALLOWED_ORIGINS[0];

  res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader(
    'Access-Control-Allow-Methods',
    'GET, POST, PUT, DELETE, OPTIONS'
  );
  res.setHeader(
    'Access-Control-Allow-Headers',
    'Content-Type, Authorization'
  );
}

/**
 * Handle OPTIONS preflight request
 */
export function handleOptionsRequest(
  res: VercelResponse,
  origin?: string
): void {
  setCorsHeaders(res, origin);
  res.status(200).end();
}
