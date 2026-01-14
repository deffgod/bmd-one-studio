import { Request, Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import * as blogService from '../services/blog.service.js';
import { blogFilterSchema } from '../../lib/validation/schemas.js';

export async function getBlogPostsController(req: Request, res: Response, next: NextFunction) {
  try {
    const filter = blogFilterSchema.parse(req.query);
    const result = await blogService.getBlogPosts(filter);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

export async function getBlogPostBySlugController(req: Request, res: Response, next: NextFunction) {
  try {
    const slugParam = req.query.slug;
    const slug = Array.isArray(slugParam) ? slugParam[0] : slugParam;
    if (!slug || typeof slug !== 'string') {
      return res.status(400).json({
        success: false,
        error: { message: 'Slug parameter is required', code: 'VALIDATION_ERROR' },
      });
    }
    const result = await blogService.getBlogPostBySlug(slug);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

export async function createBlogPostController(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: { message: 'Unauthorized', code: 'UNAUTHORIZED' },
      });
    }
    const result = await blogService.createBlogPost(req.body, req.user.userId);
    res.status(201).json({
      success: true,
      data: result,
      message: 'Blog post created successfully',
    });
  } catch (error) {
    next(error);
  }
}

export async function updateBlogPostController(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: { message: 'Unauthorized', code: 'UNAUTHORIZED' },
      });
    }
    const slug = req.params.slug as string;
    if (!slug) {
      return res.status(400).json({
        success: false,
        error: { message: 'Slug parameter is required', code: 'VALIDATION_ERROR' },
      });
    }
    const result = await blogService.updateBlogPost(slug, req.body, req.user.userId);
    res.status(200).json({
      success: true,
      data: result,
      message: 'Blog post updated successfully',
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteBlogPostController(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: { message: 'Unauthorized', code: 'UNAUTHORIZED' },
      });
    }
    const slug = req.params.slug as string;
    if (!slug) {
      return res.status(400).json({
        success: false,
        error: { message: 'Slug parameter is required', code: 'VALIDATION_ERROR' },
      });
    }
    await blogService.deleteBlogPost(slug, req.user.userId);
    res.status(200).json({
      success: true,
      message: 'Blog post deleted successfully',
    });
  } catch (error) {
    next(error);
  }
}

export async function incrementViewCountController(req: Request, res: Response, next: NextFunction) {
  try {
    const slug = req.params.slug as string;
    if (!slug) {
      return res.status(400).json({
        success: false,
        error: { message: 'Slug parameter is required', code: 'VALIDATION_ERROR' },
      });
    }
    const result = await blogService.incrementViewCount(slug);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

export async function likeBlogPostController(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: { message: 'Unauthorized', code: 'UNAUTHORIZED' },
      });
    }
    const slug = req.params.slug as string;
    if (!slug) {
      return res.status(400).json({
        success: false,
        error: { message: 'Slug parameter is required', code: 'VALIDATION_ERROR' },
      });
    }
    const result = await blogService.likeBlogPost(slug, req.user.userId);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
}
