import { z } from 'zod';

// Authentication schemas
export const registerSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  name: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(1, 'Password is required'),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh token is required'),
});

export const updateProfileSchema = z.object({
  name: z.string().optional(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(8, 'New password must be at least 8 characters'),
});

// Portfolio schemas
export const createPortfolioSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  slug: z.string().min(1, 'Slug is required'),
  image: z.string().url('Image must be a valid URL'),
  description: z.string().min(1, 'Description is required'),
  fullDescription: z.string().optional(),
  category: z.string().min(1, 'Category is required'),
  tags: z.array(z.string()).optional().default([]),
  client: z.string().optional(),
  services: z.array(z.string()).optional().default([]),
  gallery: z.array(z.string()).optional().default([]),
  link: z.string().url('Link must be a valid URL').optional(),
  rating: z.number().min(0).max(5).optional(),
  bio: z.string().optional(),
  pdfShowcases: z.string().url('PDF showcase must be a valid URL').optional(),
  overlayText: z.string().optional(),
  itemBadge: z.string().optional(),
  company: z.string().optional(),
});

export const updatePortfolioSchema = createPortfolioSchema.partial();

// Blog schemas
export const createBlogSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  slug: z.string().min(1, 'Slug is required'),
  excerpt: z.string().min(1, 'Excerpt is required'),
  content: z.string().min(1, 'Content is required'),
  tags: z.array(z.string()).optional().default([]),
  readTime: z.number().int().positive().optional().default(5),
  featuredImage: z.string().url('Featured image must be a valid URL').optional(),
});

export const updateBlogSchema = createBlogSchema.partial();

// Booking session schemas
export const createBookingSessionSchema = z.object({
  mode: z.enum(['booking', 'brief']).optional().default('booking'),
  selectedBriefType: z.string().optional(),
});

export const updateBookingSessionSchema = z.object({
  currentStep: z.number().int().min(0).optional(),
  answers: z
    .array(
      z.object({
        questionKey: z.string(),
        value: z.string(),
      })
    )
    .optional(),
  multiSelectGroups: z
    .array(
      z.object({
        groupKey: z.string(),
        values: z.array(z.string()),
      })
    )
    .optional(),
});

export const submitBookingSessionSchema = z.object({
  finalAnswers: z.record(z.string(), z.any()),
});

// Query parameter schemas
export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().optional().default(1),
  limit: z.coerce.number().int().positive().max(100).optional().default(20),
});

export const portfolioFilterSchema = paginationSchema.extend({
  category: z.string().optional(),
  tags: z.string().optional(), // Comma-separated
});

export const blogFilterSchema = paginationSchema.extend({
  tags: z.string().optional(), // Comma-separated
  author: z.string().optional(),
  dateFrom: z.string().datetime().optional(),
  dateTo: z.string().datetime().optional(),
});

export const bookingSessionFilterSchema = z.object({
  status: z.enum(['active', 'completed', 'all']).optional().default('all'),
});
