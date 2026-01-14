import { Request, Response, NextFunction } from 'express';
import * as adminService from '../services/admin.service.js';
import * as portfolioService from '../services/portfolio.service.js';
import * as blogService from '../services/blog.service.js';
import { portfolioFilterSchema, blogFilterSchema } from '../../lib/validation/schemas.js';
import { z } from 'zod';

export async function getDashboardController(req: Request, res: Response, next: NextFunction) {
  try {
    const stats = await adminService.getDashboardStats();
    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    next(error);
  }
}

export async function getAdminPortfoliosController(req: Request, res: Response, next: NextFunction) {
  try {
    const filter = portfolioFilterSchema.parse(req.query);
    const result = await portfolioService.getPortfolios(filter);
    
    // Add admin-specific fields
    const portfolios = result.items.map((item: {
      id: string;
      title: string;
      slug: string;
      category: string;
      createdAt: string;
      updatedAt: string;
      [key: string]: unknown;
    }) => ({
      ...item,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));

    res.status(200).json({
      success: true,
      data: {
        items: portfolios,
        pagination: result.pagination,
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function getAdminPortfolioController(req: Request, res: Response, next: NextFunction) {
  try {
    const id = req.params.id as string;
    if (!id) {
      return res.status(400).json({
        success: false,
        error: { message: 'ID parameter is required', code: 'VALIDATION_ERROR' },
      });
    }
    const result = await portfolioService.getPortfolioById(id);
    res.status(200).json({
      success: true,
      data: { portfolio: result },
    });
  } catch (error) {
    next(error);
  }
}

export async function getAdminBlogsController(req: Request, res: Response, next: NextFunction) {
  try {
    const filter = blogFilterSchema.parse(req.query);
    const result = await blogService.getBlogPosts(filter);
    
    const posts = result.posts.map((post: {
      id: string;
      title: string;
      slug: string;
      author: string;
      createdAt: string;
      updatedAt: string;
      [key: string]: unknown;
    }) => ({
      ...post,
      createdAt: post.createdAt,
      updatedAt: post.updatedAt,
    }));

    res.status(200).json({
      success: true,
      data: {
        posts,
        pagination: result.pagination,
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function getAdminBlogController(req: Request, res: Response, next: NextFunction) {
  try {
    const slug = req.params.slug as string;
    if (!slug) {
      return res.status(400).json({
        success: false,
        error: { message: 'Slug parameter is required', code: 'VALIDATION_ERROR' },
      });
    }
    const result = await blogService.getBlogPostBySlug(slug);
    res.status(200).json({
      success: true,
      data: { post: result },
    });
  } catch (error) {
    next(error);
  }
}
