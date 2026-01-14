import { Router } from 'express';
import {
  getPortfoliosController,
  getPortfolioByIdController,
  getPortfolioBySlugController,
  getPortfolioCategoriesController,
  createPortfolioController,
  updatePortfolioController,
  deletePortfolioController,
} from '../controllers/portfolio.controller.js';
import { requireAuth } from '../middleware/auth.js';
import { validateBody, validateQuery } from '../middleware/validation.js';
import {
  createPortfolioSchema,
  updatePortfolioSchema,
  portfolioFilterSchema,
} from '../../lib/validation/schemas.js';

const router = Router();

// Public routes
router.get('/categories', getPortfolioCategoriesController);
router.get('/:id', getPortfolioByIdController);
// Handle both list and slug query - check query params in controller
router.get('/', validateQuery(portfolioFilterSchema), (req, res, next) => {
  if (req.query.slug) {
    return getPortfolioBySlugController(req, res, next);
  }
  return getPortfoliosController(req, res, next);
});

// Protected routes
router.post('/', requireAuth, validateBody(createPortfolioSchema), createPortfolioController);
router.put('/:id', requireAuth, validateBody(updatePortfolioSchema), updatePortfolioController);
router.delete('/:id', requireAuth, deletePortfolioController);

export default router;
