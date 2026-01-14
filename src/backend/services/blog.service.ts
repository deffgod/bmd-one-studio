import prisma from '../config/database.js';
import { createBlogSchema, updateBlogSchema, blogFilterSchema } from '../../lib/validation/schemas.js';
import { AppError } from '../middleware/errorHandler.js';
import type { z } from 'zod';

type CreateBlogData = z.infer<typeof createBlogSchema>;
type UpdateBlogData = z.infer<typeof updateBlogSchema>;
type BlogFilter = z.infer<typeof blogFilterSchema>;

// Track liked posts per user (in-memory for now - should be moved to database)
const userLikedPosts = new Map<string, Set<string>>();

export async function getBlogPosts(filter: BlogFilter) {
  const page = filter.page;
  const limit = filter.limit;
  const skip = (page - 1) * limit;

  const where: any = {};
  if (filter.tags) {
    const tagsArray = filter.tags.split(',').map((t) => t.trim());
    where.tags = { hasSome: tagsArray };
  }
  if (filter.author) {
    where.author = filter.author;
  }
  if (filter.dateFrom || filter.dateTo) {
    where.date = {};
    if (filter.dateFrom) where.date.gte = new Date(filter.dateFrom);
    if (filter.dateTo) where.date.lte = new Date(filter.dateTo);
  }

  const total = await prisma.blog.count({ where });
  const posts = await prisma.blog.findMany({
    where,
    skip,
    take: limit,
    orderBy: { date: 'desc' },
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      content: true,
      author: true,
      date: true,
      tags: true,
      readTime: true,
      featuredImage: true,
      viewCount: true,
      likeCount: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return {
    posts: posts.map((p: {
      id: string;
      title: string;
      slug: string;
      excerpt: string;
      content: string;
      author: string;
      date: Date;
      tags: string[];
      readTime: number;
      featuredImage: string | null;
      viewCount: number;
      likeCount: number;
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

export async function getBlogPostBySlug(slug: string) {
  const post = await prisma.blog.findUnique({
    where: { slug },
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      content: true,
      author: true,
      date: true,
      tags: true,
      readTime: true,
      featuredImage: true,
      viewCount: true,
      likeCount: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!post) {
    throw new AppError('Blog post not found', 404, 'NOT_FOUND');
  }

  // Increment view count (non-blocking)
  prisma.blog
    .update({
      where: { slug },
      data: { viewCount: { increment: 1 } },
    })
    .catch((err: unknown) => console.error('Error incrementing view count:', err));

  return {
    post: {
      ...post,
      date: post.date.toISOString(),
      viewCount: post.viewCount + 1,
      createdAt: post.createdAt.toISOString(),
      updatedAt: post.updatedAt.toISOString(),
    },
  };
}

export async function createBlogPost(data: CreateBlogData, userId: string) {
  const existing = await prisma.blog.findUnique({
    where: { slug: data.slug },
  });

  if (existing) {
    throw new AppError('Blog post with this slug already exists', 409, 'SLUG_EXISTS');
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { name: true, email: true },
  });

  const post = await prisma.blog.create({
    data: {
      ...data,
      author: user?.name || user?.email || 'Unknown',
      authorId: userId,
    },
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      content: true,
      author: true,
      date: true,
      tags: true,
      readTime: true,
      featuredImage: true,
      viewCount: true,
      likeCount: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return {
    post: {
      ...post,
      date: post.date.toISOString(),
    },
  };
}

export async function updateBlogPost(slug: string, data: UpdateBlogData, userId: string) {
  const post = await prisma.blog.findUnique({
    where: { slug },
    select: { authorId: true },
  });

  if (!post) {
    throw new AppError('Blog post not found', 404, 'NOT_FOUND');
  }

  if (post.authorId !== userId) {
    throw new AppError('You do not have permission to update this blog post', 403, 'FORBIDDEN');
  }

  const updated = await prisma.blog.update({
    where: { slug },
    data,
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      content: true,
      author: true,
      date: true,
      tags: true,
      readTime: true,
      featuredImage: true,
      viewCount: true,
      likeCount: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return {
    post: {
      ...updated,
      date: updated.date.toISOString(),
    },
  };
}

export async function deleteBlogPost(slug: string, userId: string) {
  const post = await prisma.blog.findUnique({
    where: { slug },
    select: { authorId: true },
  });

  if (!post) {
    throw new AppError('Blog post not found', 404, 'NOT_FOUND');
  }

  if (post.authorId !== userId) {
    throw new AppError('You do not have permission to delete this blog post', 403, 'FORBIDDEN');
  }

  await prisma.blog.delete({ where: { slug } });
}

export async function incrementViewCount(slug: string) {
  const blog = await prisma.blog.update({
    where: { slug },
    data: { viewCount: { increment: 1 } },
    select: { viewCount: true },
  });

  return { viewCount: blog.viewCount };
}

export async function likeBlogPost(slug: string, userId: string) {
  const userLikes = userLikedPosts.get(userId) || new Set<string>();
  
  if (userLikes.has(slug)) {
    throw new AppError('You have already liked this post', 409, 'ALREADY_LIKED');
  }

  const blog = await prisma.blog.update({
    where: { slug },
    data: { likeCount: { increment: 1 } },
    select: { likeCount: true },
  });

  userLikes.add(slug);
  userLikedPosts.set(userId, userLikes);

  return {
    likeCount: blog.likeCount,
    liked: true,
  };
}
