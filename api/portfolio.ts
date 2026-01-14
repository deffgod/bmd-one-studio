import { VercelRequest, VercelResponse } from '@vercel/node';
import { prisma } from '../src/lib/prisma.js';
import { authenticateToken, AuthenticatedRequest } from '../src/lib/auth/middleware.js';
import { createPortfolioSchema, updatePortfolioSchema, portfolioFilterSchema } from '../src/lib/validation/schemas.js';
import { setCorsHeaders, handleOptionsRequest } from '../src/lib/cors.js';
import { sendError, sendSuccess } from '../src/lib/errors.js';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  const origin = req.headers.origin;

  if (req.method === 'OPTIONS') {
    handleOptionsRequest(res, origin);
    return;
  }

  setCorsHeaders(res, origin);

  const { id } = req.query;

  if (req.method === 'GET' && !id) {
    await handleGetPortfolios(req, res);
  } else if (req.method === 'GET' && id) {
    await handleGetPortfolio(id as string, res);
  } else if (req.method === 'POST') {
    authenticateToken(req as AuthenticatedRequest, res, () => {
      handleCreatePortfolio(req as AuthenticatedRequest, res);
    });
  } else if (req.method === 'PUT' && id) {
    authenticateToken(req as AuthenticatedRequest, res, () => {
      handleUpdatePortfolio(id as string, req as AuthenticatedRequest, res);
    });
  } else if (req.method === 'DELETE' && id) {
    authenticateToken(req as AuthenticatedRequest, res, () => {
      handleDeletePortfolio(id as string, req as AuthenticatedRequest, res);
    });
  } else {
    sendError(res, 405, 'Method not allowed', 'METHOD_NOT_ALLOWED');
  }
}

async function handleGetPortfolios(req: VercelRequest, res: VercelResponse) {
  try {
    const query = portfolioFilterSchema.parse(req.query);
    const page = query.page;
    const limit = query.limit;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (query.category) {
      where.category = query.category;
    }
    if (query.tags) {
      const tagsArray = query.tags.split(',').map((t) => t.trim());
      where.tags = { hasSome: tagsArray };
    }

    const total = await prisma.portfolio.count({ where });
    const portfolios = await prisma.portfolio.findMany({
      where,
      skip,
      take: limit,
      orderBy: [{ rating: 'desc' }, { date: 'desc' }],
      select: {
        id: true,
        title: true,
        slug: true,
        image: true,
        description: true,
        fullDescription: true,
        category: true,
        tags: true,
        date: true,
        client: true,
        services: true,
        gallery: true,
        link: true,
        rating: true,
        bio: true,
        pdfShowcases: true,
        overlayText: true,
        itemBadge: true,
        countViews: true,
        company: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    sendSuccess(res, {
      items: portfolios.map((p) => ({
        ...p,
        date: p.date.toISOString(),
        createdAt: p.createdAt.toISOString(),
        updatedAt: p.updatedAt.toISOString(),
      })),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      sendError(res, 400, 'Invalid query parameters', 'VALIDATION_ERROR', error);
      return;
    }
    console.error('Get portfolios error:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

async function handleGetPortfolio(id: string, res: VercelResponse) {
  try {
    const portfolio = await prisma.portfolio.findUnique({
      where: { id },
      select: {
        id: true,
        title: true,
        slug: true,
        image: true,
        description: true,
        fullDescription: true,
        category: true,
        tags: true,
        date: true,
        client: true,
        services: true,
        gallery: true,
        link: true,
        rating: true,
        bio: true,
        pdfShowcases: true,
        overlayText: true,
        itemBadge: true,
        countViews: true,
        company: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!portfolio) {
      sendError(res, 404, 'Portfolio item not found', 'NOT_FOUND');
      return;
    }

    sendSuccess(res, {
      portfolio: {
        ...portfolio,
        date: portfolio.date.toISOString(),
        createdAt: portfolio.createdAt.toISOString(),
        updatedAt: portfolio.updatedAt.toISOString(),
      },
    });
  } catch (error) {
    console.error('Get portfolio error:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

async function handleCreatePortfolio(req: AuthenticatedRequest, res: VercelResponse) {
  try {
    const body = createPortfolioSchema.parse(req.body);
    const existing = await prisma.portfolio.findUnique({
      where: { slug: body.slug },
    });

    if (existing) {
      sendError(res, 409, 'Portfolio item with this slug already exists', 'SLUG_EXISTS');
      return;
    }

    const portfolio = await prisma.portfolio.create({
      data: {
        title: body.title,
        slug: body.slug,
        image: body.image,
        description: body.description,
        fullDescription: body.fullDescription,
        category: body.category,
        tags: body.tags || [],
        client: body.client,
        services: body.services || [],
        gallery: body.gallery || [],
        link: body.link,
        rating: body.rating,
        bio: body.bio,
        pdfShowcases: body.pdfShowcases,
        overlayText: body.overlayText,
        itemBadge: body.itemBadge,
        company: body.company,
        createdById: req.user!.userId,
      },
      select: {
        id: true,
        title: true,
        slug: true,
        image: true,
        description: true,
        fullDescription: true,
        category: true,
        tags: true,
        date: true,
        client: true,
        services: true,
        gallery: true,
        link: true,
        rating: true,
        bio: true,
        pdfShowcases: true,
        overlayText: true,
        itemBadge: true,
        countViews: true,
        company: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    sendSuccess(
      res,
      { portfolio: { ...portfolio, date: portfolio.date.toISOString() } },
      201,
      'Portfolio item created successfully'
    );
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      sendError(res, 400, 'Invalid input', 'VALIDATION_ERROR', error);
      return;
    }
    console.error('Create portfolio error:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

async function handleUpdatePortfolio(id: string, req: AuthenticatedRequest, res: VercelResponse) {
  try {
    const portfolio = await prisma.portfolio.findUnique({
      where: { id },
      select: { createdById: true },
    });

    if (!portfolio) {
      sendError(res, 404, 'Portfolio item not found', 'NOT_FOUND');
      return;
    }

    if (portfolio.createdById !== req.user!.userId) {
      sendError(res, 403, 'You do not have permission to update this portfolio item', 'FORBIDDEN');
      return;
    }

    const body = updatePortfolioSchema.parse(req.body);
    const updated = await prisma.portfolio.update({
      where: { id },
      data: body,
      select: {
        id: true,
        title: true,
        slug: true,
        image: true,
        description: true,
        fullDescription: true,
        category: true,
        tags: true,
        date: true,
        client: true,
        services: true,
        gallery: true,
        link: true,
        rating: true,
        bio: true,
        pdfShowcases: true,
        overlayText: true,
        itemBadge: true,
        countViews: true,
        company: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    sendSuccess(
      res,
      { portfolio: { ...updated, date: updated.date.toISOString() } },
      200,
      'Portfolio item updated successfully'
    );
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      sendError(res, 400, 'Invalid input', 'VALIDATION_ERROR', error);
      return;
    }
    console.error('Update portfolio error:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

async function handleDeletePortfolio(id: string, req: AuthenticatedRequest, res: VercelResponse) {
  try {
    const portfolio = await prisma.portfolio.findUnique({
      where: { id },
      select: { createdById: true },
    });

    if (!portfolio) {
      sendError(res, 404, 'Portfolio item not found', 'NOT_FOUND');
      return;
    }

    if (portfolio.createdById !== req.user!.userId) {
      sendError(res, 403, 'You do not have permission to delete this portfolio item', 'FORBIDDEN');
      return;
    }

    await prisma.portfolio.delete({ where: { id } });
    sendSuccess(res, null, 200, 'Portfolio item deleted successfully');
  } catch (error) {
    console.error('Delete portfolio error:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}
