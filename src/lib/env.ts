/**
 * Environment variable validation
 */

export function validateEnv(): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!process.env.DATABASE_URL) {
    errors.push('DATABASE_URL is required');
  }

  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    errors.push('JWT_SECRET must be at least 32 characters long');
  }

  if (!process.env.JWT_REFRESH_SECRET || process.env.JWT_REFRESH_SECRET.length < 32) {
    errors.push('JWT_REFRESH_SECRET must be at least 32 characters long');
  }

  if (!process.env.FRONTEND_URL) {
    errors.push('FRONTEND_URL is required for CORS configuration');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

// Validate on module load (only in production)
if (process.env.NODE_ENV === 'production') {
  const validation = validateEnv();
  if (!validation.valid) {
    console.error('Environment validation failed:');
    validation.errors.forEach((error) => console.error(`  - ${error}`));
    process.exit(1);
  }
}
