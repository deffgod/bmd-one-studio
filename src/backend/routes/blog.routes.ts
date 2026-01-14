import { Router } from 'express';
import {
  getBlogPostsController,
  getBlogPostBySlugController,
  createBlogPostController,
  updateBlogPostController,
  deleteBlogPostController,
  incrementViewCountController,
  likeBlogPostController,
} from '../controllers/blog.controller.js';
import { requireAuth } from '../middleware/auth.js';
import { validateBody, validateQuery } from '../middleware/validation.js';
import {
  createBlogSchema,
  updateBlogSchema,
  blogFilterSchema,
} from '../../lib/validation/schemas.js';

const router = Router();

// Public routes
router.post('/view/:slug', incrementViewCountController);
// Handle both list and slug query - check query params in controller
router.get('/', validateQuery(blogFilterSchema), (req, res, next) => {
  if (req.query.slug) {
    return getBlogPostBySlugController(req, res, next);
  }
  return getBlogPostsController(req, res, next);
});

// Protected routes
router.post('/', requireAuth, validateBody(createBlogSchema), createBlogPostController);
router.put('/:slug', requireAuth, validateBody(updateBlogSchema), updateBlogPostController);
router.delete('/:slug', requireAuth, deleteBlogPostController);
router.post('/like/:slug', requireAuth, likeBlogPostController);

export default router;
