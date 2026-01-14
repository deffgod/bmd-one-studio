import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { requireAdmin } from '../middleware/admin.js';
import {
  getDashboardController,
  getAdminPortfoliosController,
  getAdminPortfolioController,
  getAdminBlogsController,
  getAdminBlogController,
} from '../controllers/admin.controller.js';

const router = Router();

// All admin routes require authentication and admin role
router.use(requireAuth);
router.use(requireAdmin);

// Dashboard
router.get('/dashboard', getDashboardController);

// Portfolio management
router.get('/portfolio', getAdminPortfoliosController);
router.get('/portfolio/:id', getAdminPortfolioController);

// Blog management
router.get('/blog', getAdminBlogsController);
router.get('/blog/:slug', getAdminBlogController);

export default router;
