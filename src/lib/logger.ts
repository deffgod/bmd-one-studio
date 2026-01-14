/**
 * Simple logging utility
 * In production, consider using a proper logging service
 */

export function logRequest(
  method: string,
  path: string,
  statusCode: number,
  userId?: string
): void {
  const timestamp = new Date().toISOString();
  const userInfo = userId ? ` user=${userId}` : '';
  console.log(`[${timestamp}] ${method} ${path} ${statusCode}${userInfo}`);
}

export function logSecurityEvent(
  event: string,
  details: Record<string, any>
): void {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] SECURITY: ${event}`, details);
}

export function logError(error: Error, context?: Record<string, any>): void {
  const timestamp = new Date().toISOString();
  console.error(`[${timestamp}] ERROR:`, error.message, context || '');
  if (error.stack) {
    console.error(error.stack);
  }
}
