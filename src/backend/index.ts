import express from 'express';
import dotenv from 'dotenv';
import { corsMiddleware } from './middleware/cors.js';
import { errorHandler } from './middleware/errorHandler.js';
import { initializeDatabase } from './config/database.js';
import authRoutes from './routes/auth.routes.js';
import portfolioRoutes from './routes/portfolio.routes.js';
import blogRoutes from './routes/blog.routes.js';
import adminRoutes from './routes/admin.routes.js';

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(corsMiddleware);

// Health check
app.get('/health', async (_req, res) => {
  const dbConnected = await initializeDatabase();
  res.status(dbConnected ? 200 : 503).json({
    status: dbConnected ? 'ok' : 'degraded',
    timestamp: new Date().toISOString(),
    checks: {
      database: dbConnected ? 'ok' : 'error',
    },
  });
});

app.get('/api/health', async (_req, res) => {
  const dbConnected = await initializeDatabase();
  res.status(dbConnected ? 200 : 503).json({
    status: dbConnected ? 'ok' : 'degraded',
    timestamp: new Date().toISOString(),
    checks: {
      database: dbConnected ? 'ok' : 'error',
    },
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/blog', blogRoutes);
app.use('/api/admin', adminRoutes);

// Error handling (must be last)
app.use(errorHandler);

// Initialize database (lazy for serverless)
const isVercel = !!process.env.VERCEL || !!process.env.VERCEL_ENV;
if (!isVercel) {
  // Running as standalone server
  const PORT = process.env.PORT || 3001;
  initializeDatabase().then((connected) => {
    if (connected) {
      app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
      });
    } else {
      console.error('❌ Failed to connect to database');
      process.exit(1);
    }
  });
} else {
  // Serverless - initialize on first request
  initializeDatabase().catch((error) => {
    console.error('⚠️  Database initialization failed:', error);
  });
}

export default app;
