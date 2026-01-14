import { Request, Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import * as portfolioService from '../services/portfolio.service.js';
import { portfolioFilterSchema } from '../../lib/validation/schemas.js';

export async function getPortfoliosController(req: Request, res: Response, next: NextFunction) {
  try {
    const filter = portfolioFilterSchema.parse(req.query);
    const result = await portfolioService.getPortfolios(filter);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

export async function getPortfolioByIdController(req: Request, res: Response, next: NextFunction) {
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
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

export async function getPortfolioBySlugController(req: Request, res: Response, next: NextFunction) {
  try {
    const slugParam = req.query.slug;
    const slug = Array.isArray(slugParam) ? slugParam[0] : slugParam;
    if (!slug || typeof slug !== 'string') {
      return res.status(400).json({
        success: false,
        error: { message: 'Slug parameter is required', code: 'VALIDATION_ERROR' },
      });
    }
    const result = await portfolioService.getPortfolioBySlug(slug);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

export async function getPortfolioCategoriesController(req: Request, res: Response, next: NextFunction) {
  try {
    const categories = await portfolioService.getPortfolioCategories();
    res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (error) {
    next(error);
  }
}

export async function createPortfolioController(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: { message: 'Unauthorized', code: 'UNAUTHORIZED' },
      });
    }
    const result = await portfolioService.createPortfolio(req.body, req.user.userId);
    res.status(201).json({
      success: true,
      data: result,
      message: 'Portfolio item created successfully',
    });
  } catch (error) {
    next(error);
  }
}

export async function updatePortfolioController(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: { message: 'Unauthorized', code: 'UNAUTHORIZED' },
      });
    }
    const id = req.params.id as string;
    if (!id) {
      return res.status(400).json({
        success: false,
        error: { message: 'ID parameter is required', code: 'VALIDATION_ERROR' },
      });
    }
    const result = await portfolioService.updatePortfolio(id, req.body, req.user.userId);
    res.status(200).json({
      success: true,
      data: result,
      message: 'Portfolio item updated successfully',
    });
  } catch (error) {
    next(error);
  }
}

export async function deletePortfolioController(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: { message: 'Unauthorized', code: 'UNAUTHORIZED' },
      });
    }
    const id = req.params.id as string;
    if (!id) {
      return res.status(400).json({
        success: false,
        error: { message: 'ID parameter is required', code: 'VALIDATION_ERROR' },
      });
    }
    await portfolioService.deletePortfolio(id, req.user.userId);
    res.status(200).json({
      success: true,
      message: 'Portfolio item deleted successfully',
    });
  } catch (error) {
    next(error);
  }
}
