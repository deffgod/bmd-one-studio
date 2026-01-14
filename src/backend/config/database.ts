import { PrismaClient } from '../../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL environment variable is required');
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({ adapter });

let dbInitialized = false;

export async function initializeDatabase(): Promise<boolean> {
  if (dbInitialized) {
    return true;
  }

  try {
    await prisma.$queryRaw`SELECT 1`;
    console.log('✅ Database connection established');
    dbInitialized = true;
    return true;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('❌ Database connection failed:', errorMessage);
    return false;
  }
}

// Initialize on module load (non-blocking for serverless)
if (process.env.NODE_ENV !== 'test') {
  initializeDatabase().catch((error) => {
    console.error('Failed to initialize database:', error);
  });
}

export default prisma;
