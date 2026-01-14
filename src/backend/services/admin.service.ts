import prisma from '../config/database.js';

export interface DashboardStats {
  portfolio: {
    total: number;
    byCategory: Record<string, number>;
    averageRating: number;
    totalViews: number;
  };
  blog: {
    total: number;
    byAuthor: Record<string, number>;
    totalViews: number;
    totalLikes: number;
  };
  gallery: {
    total: number;
    byCategory: Record<string, number>;
  };
  services: {
    categories: number;
    subcategories: number;
    items: number;
  };
  recentActivity: Array<{
    type: string;
    action: string;
    item: {
      id: string;
      title: string;
    };
    timestamp: Date;
  }>;
}

export async function getDashboardStats(): Promise<DashboardStats> {
  // Portfolio stats
  const portfolioTotal = await prisma.portfolio.count();
  const portfolioByCategory = await prisma.portfolio.groupBy({
    by: ['category'],
    _count: true,
  });
  const portfolioAvgRating = await prisma.portfolio.aggregate({
    _avg: { rating: true },
    where: { rating: { not: null } },
  });
  const portfolioTotalViews = await prisma.portfolio.aggregate({
    _sum: { countViews: true },
  });

  // Blog stats
  const blogTotal = await prisma.blog.count();
  const blogByAuthor = await prisma.blog.groupBy({
    by: ['author'],
    _count: true,
  });
  const blogTotalViews = await prisma.blog.aggregate({
    _sum: { viewCount: true },
  });
  const blogTotalLikes = await prisma.blog.aggregate({
    _sum: { likeCount: true },
  });

  // Gallery stats
  const galleryTotal = await prisma.galleryItem.count();
  const galleryByCategory = await prisma.galleryItem.groupBy({
    by: ['category'],
    _count: true,
  });

  // Services stats
  const servicesCategories = await prisma.serviceCategory.count();
  const servicesSubcategories = await prisma.serviceSubcategory.count();
  const servicesItems = await prisma.serviceItem.count();

  // Recent activity (last 10 items created/updated)
  const recentPortfolios = await prisma.portfolio.findMany({
    take: 5,
    orderBy: { updatedAt: 'desc' },
    select: { id: true, title: true, updatedAt: true },
  });
  const recentBlogs = await prisma.blog.findMany({
    take: 5,
    orderBy: { updatedAt: 'desc' },
    select: { id: true, title: true, updatedAt: true },
  });

  const recentActivity = [
    ...recentPortfolios.map((p: { id: string; title: string; updatedAt: Date }) => ({
      type: 'portfolio',
      action: 'updated',
      item: { id: p.id, title: p.title },
      timestamp: p.updatedAt,
    })),
    ...recentBlogs.map((b: { id: string; title: string; updatedAt: Date }) => ({
      type: 'blog',
      action: 'updated',
      item: { id: b.id, title: b.title },
      timestamp: b.updatedAt,
    })),
  ]
    .sort((a: { timestamp: Date }, b: { timestamp: Date }) => b.timestamp.getTime() - a.timestamp.getTime())
    .slice(0, 10);

  return {
    portfolio: {
      total: portfolioTotal,
      byCategory: portfolioByCategory.reduce(
        (acc: Record<string, number>, item: { category: string; _count: number }) => {
          acc[item.category] = item._count;
          return acc;
        },
        {} as Record<string, number>
      ),
      averageRating: portfolioAvgRating._avg.rating || 0,
      totalViews: portfolioTotalViews._sum.countViews || 0,
    },
    blog: {
      total: blogTotal,
      byAuthor: blogByAuthor.reduce(
        (acc: Record<string, number>, item: { author: string; _count: number }) => {
          acc[item.author] = item._count;
          return acc;
        },
        {} as Record<string, number>
      ),
      totalViews: blogTotalViews._sum.viewCount || 0,
      totalLikes: blogTotalLikes._sum.likeCount || 0,
    },
    gallery: {
      total: galleryTotal,
      byCategory: galleryByCategory.reduce(
        (acc: Record<string, number>, item: { category: string; _count: number }) => {
          acc[item.category] = item._count;
          return acc;
        },
        {} as Record<string, number>
      ),
    },
    services: {
      categories: servicesCategories,
      subcategories: servicesSubcategories,
      items: servicesItems,
    },
    recentActivity,
  };
}
