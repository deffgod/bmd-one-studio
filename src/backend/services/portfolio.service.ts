import prisma from '../config/database.js';
import { createPortfolioSchema, updatePortfolioSchema, portfolioFilterSchema } from '../../lib/validation/schemas.js';
import { AppError } from '../middleware/errorHandler.js';
import type { z } from 'zod';

type CreatePortfolioData = z.infer<typeof createPortfolioSchema>;
type UpdatePortfolioData = z.infer<typeof updatePortfolioSchema>;
type PortfolioFilter = z.infer<typeof portfolioFilterSchema>;

export async function getPortfolios(filter: PortfolioFilter) {
  const page = filter.page;
  const limit = filter.limit;
  const skip = (page - 1) * limit;

  const where: any = {};
  if (filter.category) {
    where.category = filter.category;
  }
  if (filter.tags) {
    const tagsArray = filter.tags.split(',').map((t) => t.trim());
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

  return {
    items: portfolios.map((p: {
      id: string;
      title: string;
      slug: string;
      image: string;
      description: string;
      fullDescription: string;
      category: string;
      tags: string[];
      date: Date;
      client: string | null;
      services: string[];
      gallery: string[];
      link: string | null;
      rating: number | null;
      bio: string | null;
      pdfShowcases: string | null;
      overlayText: string | null;
      itemBadge: string | null;
      countViews: number;
      company: string | null;
      createdAt: Date;
      updatedAt: Date;
    }) => ({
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
  };
}

export async function getPortfolioById(id: string) {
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
    throw new AppError('Portfolio item not found', 404, 'NOT_FOUND');
  }

  return {
    portfolio: {
      ...portfolio,
      date: portfolio.date.toISOString(),
      createdAt: portfolio.createdAt.toISOString(),
      updatedAt: portfolio.updatedAt.toISOString(),
    },
  };
}

export async function getPortfolioBySlug(slug: string) {
  const portfolio = await prisma.portfolio.findUnique({
    where: { slug },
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
    throw new AppError('Portfolio item not found', 404, 'NOT_FOUND');
  }

  return {
    portfolio: {
      ...portfolio,
      date: portfolio.date.toISOString(),
      createdAt: portfolio.createdAt.toISOString(),
      updatedAt: portfolio.updatedAt.toISOString(),
    },
  };
}

export async function getPortfolioCategories(): Promise<string[]> {
  const results = await prisma.portfolio.findMany({
    select: { category: true },
    distinct: ['category'],
  });
  return results.map((r: { category: string }) => r.category);
}

export async function createPortfolio(data: CreatePortfolioData, userId: string) {
  const existing = await prisma.portfolio.findUnique({
    where: { slug: data.slug },
  });

  if (existing) {
    throw new AppError('Portfolio item with this slug already exists', 409, 'SLUG_EXISTS');
  }

  const portfolio = await prisma.portfolio.create({
    data: {
      title: data.title,
      slug: data.slug,
      image: data.image,
      description: data.description,
      fullDescription: data.fullDescription || data.description,
      category: data.category,
      tags: data.tags || [],
      client: data.client,
      services: data.services || [],
      gallery: data.gallery || [],
      link: data.link,
      rating: data.rating,
      bio: data.bio,
      pdfShowcases: data.pdfShowcases,
      overlayText: data.overlayText,
      itemBadge: data.itemBadge,
      company: data.company,
      createdById: userId,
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

  return {
    portfolio: {
      ...portfolio,
      date: portfolio.date.toISOString(),
    },
  };
}

export async function updatePortfolio(id: string, data: UpdatePortfolioData, userId: string) {
  const portfolio = await prisma.portfolio.findUnique({
    where: { id },
    select: { createdById: true },
  });

  if (!portfolio) {
    throw new AppError('Portfolio item not found', 404, 'NOT_FOUND');
  }

  if (portfolio.createdById !== userId) {
    throw new AppError('You do not have permission to update this portfolio item', 403, 'FORBIDDEN');
  }

  const updated = await prisma.portfolio.update({
    where: { id },
    data,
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

  return {
    portfolio: {
      ...updated,
      date: updated.date.toISOString(),
    },
  };
}

export async function deletePortfolio(id: string, userId: string) {
  const portfolio = await prisma.portfolio.findUnique({
    where: { id },
    select: { createdById: true },
  });

  if (!portfolio) {
    throw new AppError('Portfolio item not found', 404, 'NOT_FOUND');
  }

  if (portfolio.createdById !== userId) {
    throw new AppError('You do not have permission to delete this portfolio item', 403, 'FORBIDDEN');
  }

  await prisma.portfolio.delete({ where: { id } });
}
