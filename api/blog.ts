import { VercelRequest, VercelResponse } from '@vercel/node';
import { prisma } from '../src/lib/prisma.js';
import { authenticateToken, AuthenticatedRequest } from '../src/lib/auth/middleware.js';
import { createBlogSchema, updateBlogSchema, blogFilterSchema } from '../src/lib/validation/schemas.js';
import { setCorsHeaders, handleOptionsRequest } from '../src/lib/cors.js';
import { sendError, sendSuccess } from '../src/lib/errors.js';

// Track liked posts per user (in-memory for now)
const userLikedPosts = new Map<string, Set<string>>();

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

  const { slug, action } = req.query;

  if (req.method === 'GET' && !slug && !action) {
    await handleGetBlogPosts(req, res);
  } else if (req.method === 'GET' && slug) {
    await handleGetBlogPost(slug as string, res);
  } else if (req.method === 'POST' && !slug && !action) {
    authenticateToken(req as AuthenticatedRequest, res, () => {
      handleCreateBlogPost(req as AuthenticatedRequest, res);
    });
  } else if (req.method === 'PUT' && slug) {
    authenticateToken(req as AuthenticatedRequest, res, () => {
      handleUpdateBlogPost(slug as string, req as AuthenticatedRequest, res);
    });
  } else if (req.method === 'DELETE' && slug) {
    authenticateToken(req as AuthenticatedRequest, res, () => {
      handleDeleteBlogPost(slug as string, req as AuthenticatedRequest, res);
    });
  } else if (req.method === 'POST' && action === 'view' && slug) {
    await handleIncrementView(slug as string, res);
  } else if (req.method === 'POST' && action === 'like' && slug) {
    authenticateToken(req as AuthenticatedRequest, res, () => {
      handleLikeBlogPost(slug as string, req as AuthenticatedRequest, res);
    });
  } else {
    sendError(res, 405, 'Method not allowed', 'METHOD_NOT_ALLOWED');
  }
}

async function handleGetBlogPosts(req: VercelRequest, res: VercelResponse) {
  try {
    const query = blogFilterSchema.parse(req.query);
    const page = query.page;
    const limit = query.limit;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (query.tags) {
      const tagsArray = query.tags.split(',').map((t) => t.trim());
      where.tags = { hasSome: tagsArray };
    }
    if (query.author) {
      where.author = query.author;
    }
    if (query.dateFrom || query.dateTo) {
      where.date = {};
      if (query.dateFrom) where.date.gte = new Date(query.dateFrom);
      if (query.dateTo) where.date.lte = new Date(query.dateTo);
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

    sendSuccess(res, {
      posts: posts.map((p) => ({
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
    console.error('Get blog posts error:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

async function handleGetBlogPost(slug: string, res: VercelResponse) {
  try {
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
      sendError(res, 404, 'Blog post not found', 'NOT_FOUND');
      return;
    }

    // Increment view count (non-blocking)
    prisma.blog
      .update({
        where: { slug },
        data: { viewCount: { increment: 1 } },
      })
      .catch((err) => console.error('Error incrementing view count:', err));

    sendSuccess(res, {
      post: {
        ...post,
        date: post.date.toISOString(),
        viewCount: post.viewCount + 1,
        createdAt: post.createdAt.toISOString(),
        updatedAt: post.updatedAt.toISOString(),
      },
    });
  } catch (error) {
    console.error('Get blog post error:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

async function handleCreateBlogPost(req: AuthenticatedRequest, res: VercelResponse) {
  try {
    const body = createBlogSchema.parse(req.body);
    const existing = await prisma.blog.findUnique({
      where: { slug: body.slug },
    });

    if (existing) {
      sendError(res, 409, 'Blog post with this slug already exists', 'SLUG_EXISTS');
      return;
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user!.userId },
      select: { name: true, email: true },
    });

    const post = await prisma.blog.create({
      data: {
        ...body,
        author: user?.name || user?.email || 'Unknown',
        authorId: req.user!.userId,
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

    sendSuccess(
      res,
      { post: { ...post, date: post.date.toISOString() } },
      201,
      'Blog post created successfully'
    );
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      sendError(res, 400, 'Invalid input', 'VALIDATION_ERROR', error);
      return;
    }
    console.error('Create blog post error:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

async function handleUpdateBlogPost(slug: string, req: AuthenticatedRequest, res: VercelResponse) {
  try {
    const post = await prisma.blog.findUnique({
      where: { slug },
      select: { authorId: true },
    });

    if (!post) {
      sendError(res, 404, 'Blog post not found', 'NOT_FOUND');
      return;
    }

    if (post.authorId !== req.user!.userId) {
      sendError(res, 403, 'You do not have permission to update this blog post', 'FORBIDDEN');
      return;
    }

    const body = updateBlogSchema.parse(req.body);
    const updated = await prisma.blog.update({
      where: { slug },
      data: body,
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

    sendSuccess(
      res,
      { post: { ...updated, date: updated.date.toISOString() } },
      200,
      'Blog post updated successfully'
    );
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      sendError(res, 400, 'Invalid input', 'VALIDATION_ERROR', error);
      return;
    }
    console.error('Update blog post error:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

async function handleDeleteBlogPost(slug: string, req: AuthenticatedRequest, res: VercelResponse) {
  try {
    const post = await prisma.blog.findUnique({
      where: { slug },
      select: { authorId: true },
    });

    if (!post) {
      sendError(res, 404, 'Blog post not found', 'NOT_FOUND');
      return;
    }

    if (post.authorId !== req.user!.userId) {
      sendError(res, 403, 'You do not have permission to delete this blog post', 'FORBIDDEN');
      return;
    }

    await prisma.blog.delete({ where: { slug } });
    sendSuccess(res, null, 200, 'Blog post deleted successfully');
  } catch (error) {
    console.error('Delete blog post error:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

async function handleIncrementView(slug: string, res: VercelResponse) {
  try {
    const blog = await prisma.blog.update({
      where: { slug },
      data: { viewCount: { increment: 1 } },
      select: { viewCount: true },
    });

    sendSuccess(res, { viewCount: blog.viewCount });
  } catch (error) {
    if (error instanceof Error && error.message.includes('not found')) {
      sendError(res, 404, 'Blog post not found', 'NOT_FOUND');
      return;
    }
    console.error('Error incrementing view count:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

async function handleLikeBlogPost(slug: string, req: AuthenticatedRequest, res: VercelResponse) {
  try {
    const userId = req.user!.userId;
    const userLikes = userLikedPosts.get(userId) || new Set<string>();
    
    if (userLikes.has(slug)) {
      sendError(res, 409, 'You have already liked this post', 'ALREADY_LIKED');
      return;
    }

    const blog = await prisma.blog.update({
      where: { slug },
      data: { likeCount: { increment: 1 } },
      select: { likeCount: true },
    });

    userLikes.add(slug);
    userLikedPosts.set(userId, userLikes);

    sendSuccess(res, {
      likeCount: blog.likeCount,
      liked: true,
    });
  } catch (error) {
    if (error instanceof Error && error.message.includes('not found')) {
      sendError(res, 404, 'Blog post not found', 'NOT_FOUND');
      return;
    }
    console.error('Error incrementing like count:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}
