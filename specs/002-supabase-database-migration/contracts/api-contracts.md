# API Contracts: Supabase Database Migration and Admin Panel

**Date**: 2025-01-27  
**Feature**: 002-supabase-database-migration

## Overview

All existing API contracts remain unchanged. New admin endpoints are added for content management. All endpoints now connect to Supabase instead of local PostgreSQL.

## Existing API Endpoints (No Changes)

### Portfolio API
- `GET /api/portfolio` - List portfolio items
- `GET /api/portfolio?slug=xxx` - Get portfolio by slug
- `GET /api/portfolio/:id` - Get portfolio by ID
- `GET /api/portfolio/categories` - Get categories
- `POST /api/portfolio` - Create portfolio (requires auth)
- `PUT /api/portfolio/:id` - Update portfolio (requires auth)
- `DELETE /api/portfolio/:id` - Delete portfolio (requires auth)

### Blog API
- `GET /api/blog` - List blog posts
- `GET /api/blog?slug=xxx` - Get blog post by slug
- `POST /api/blog/view/:slug` - Increment view count
- `POST /api/blog` - Create blog post (requires auth)
- `PUT /api/blog/:slug` - Update blog post (requires auth)
- `DELETE /api/blog/:slug` - Delete blog post (requires auth)
- `POST /api/blog/like/:slug` - Like blog post (requires auth)

### Auth API
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh token
- `GET /api/auth/me` - Get current user (requires auth)

## New Admin API Endpoints

### Admin Dashboard

**GET /api/admin/dashboard**

Get admin dashboard statistics.

**Authentication**: Required (admin role)

**Response**:
```json
{
  "success": true,
  "data": {
    "portfolio": {
      "total": 150,
      "byCategory": {
        "Design": 50,
        "Web": 30,
        "Video": 20
      },
      "averageRating": 8.5,
      "totalViews": 5000
    },
    "blog": {
      "total": 25,
      "byAuthor": {
        "John Doe": 10,
        "Jane Smith": 15
      },
      "totalViews": 10000,
      "totalLikes": 500
    },
    "gallery": {
      "total": 200,
      "byCategory": {
        "Motion": 100,
        "Graphic Design": 50,
        "3D": 50
      }
    },
    "services": {
      "categories": 20,
      "subcategories": 50,
      "items": 200
    },
    "recentActivity": [
      {
        "type": "portfolio",
        "action": "created",
        "item": { "id": "...", "title": "..." },
        "timestamp": "2025-01-27T10:00:00Z"
      }
    ]
  }
}
```

### Admin Portfolio Management

**GET /api/admin/portfolio**

List portfolio items with admin-specific options.

**Authentication**: Required (admin role)

**Query Parameters**:
- `page` (number, default: 1)
- `limit` (number, default: 50)
- `category` (string, optional)
- `search` (string, optional) - Search in title, description

**Response**:
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "...",
        "title": "...",
        "slug": "...",
        "category": "...",
        "rating": 8.5,
        "countViews": 100,
        "createdAt": "2025-01-27T10:00:00Z",
        "updatedAt": "2025-01-27T10:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 50,
      "total": 150,
      "totalPages": 3
    }
  }
}
```

**GET /api/admin/portfolio/:id**

Get portfolio item for editing.

**Authentication**: Required (admin role)

**Response**:
```json
{
  "success": true,
  "data": {
    "portfolio": {
      "id": "...",
      "title": "...",
      "slug": "...",
      "image": "...",
      "description": "...",
      "fullDescription": "...",
      "category": "...",
      "tags": ["..."],
      "date": "2025-01-27T10:00:00Z",
      "client": "...",
      "company": "...",
      "services": ["..."],
      "gallery": ["..."],
      "link": "...",
      "rating": 8.5,
      "bio": "...",
      "pdfShowcases": "...",
      "overlayText": "...",
      "itemBadge": "...",
      "countViews": 100,
      "createdById": "...",
      "createdAt": "2025-01-27T10:00:00Z",
      "updatedAt": "2025-01-27T10:00:00Z"
    }
  }
}
```

**POST /api/admin/portfolio**

Create portfolio item.

**Authentication**: Required (admin role)

**Request Body**:
```json
{
  "title": "Project Name",
  "slug": "project-name",
  "image": "https://...",
  "description": "Short description",
  "fullDescription": "Full description",
  "category": "Design",
  "tags": ["tag1", "tag2"],
  "date": "2025-01-27T10:00:00Z",
  "client": "Client Name",
  "company": "Company Name",
  "services": ["Service 1", "Service 2"],
  "gallery": ["https://..."],
  "link": "https://...",
  "rating": 8.5,
  "bio": "Bio text",
  "pdfShowcases": "https://...",
  "overlayText": "<div>...</div>",
  "itemBadge": "<span>...</span>"
}
```

**Response**: Same as GET /api/admin/portfolio/:id

**PUT /api/admin/portfolio/:id**

Update portfolio item.

**Authentication**: Required (admin role)

**Request Body**: Same as POST (all fields optional)

**Response**: Same as GET /api/admin/portfolio/:id

**DELETE /api/admin/portfolio/:id**

Delete portfolio item.

**Authentication**: Required (admin role)

**Response**:
```json
{
  "success": true,
  "message": "Portfolio item deleted successfully"
}
```

### Admin Blog Management

**GET /api/admin/blog**

List blog posts with admin options.

**Authentication**: Required (admin role)

**Query Parameters**: Same as portfolio (page, limit, search)

**Response**:
```json
{
  "success": true,
  "data": {
    "posts": [
      {
        "id": "...",
        "title": "...",
        "slug": "...",
        "author": "...",
        "viewCount": 100,
        "likeCount": 50,
        "date": "2025-01-27T10:00:00Z",
        "createdAt": "2025-01-27T10:00:00Z",
        "updatedAt": "2025-01-27T10:00:00Z"
      }
    ],
    "pagination": { ... }
  }
}
```

**GET /api/admin/blog/:slug**

Get blog post for editing.

**POST /api/admin/blog**

Create blog post.

**PUT /api/admin/blog/:slug**

Update blog post.

**DELETE /api/admin/blog/:slug**

Delete blog post.

*(Request/Response formats similar to portfolio, adapted for blog fields)*

### Admin Gallery Management

**GET /api/admin/gallery**

List gallery items.

**GET /api/admin/gallery/:id**

Get gallery item for editing.

**POST /api/admin/gallery**

Create gallery item.

**PUT /api/admin/gallery/:id**

Update gallery item.

**DELETE /api/admin/gallery/:id**

Delete gallery item.

### Admin Services Management

**GET /api/admin/services/categories**

List service categories with hierarchy.

**GET /api/admin/services/categories/:id**

Get service category for editing.

**POST /api/admin/services/categories**

Create service category.

**PUT /api/admin/services/categories/:id**

Update service category.

**DELETE /api/admin/services/categories/:id**

Delete service category.

*(Similar endpoints for subcategories and items)*

## Error Responses

All endpoints return consistent error format:

```json
{
  "success": false,
  "error": {
    "message": "Error description",
    "code": "ERROR_CODE",
    "details": { ... } // Optional
  }
}
```

**HTTP Status Codes**:
- 200: Success
- 201: Created
- 400: Bad Request (validation error)
- 401: Unauthorized (not authenticated)
- 403: Forbidden (not admin)
- 404: Not Found
- 500: Internal Server Error

## Authentication

All admin endpoints require:
1. Valid JWT token in `Authorization: Bearer <token>` header
2. User with `role='admin'` in database

**Middleware**: `requireAdmin` (checks JWT + role)

## Rate Limiting

Admin endpoints use same rate limiting as other authenticated endpoints:
- 100 requests per minute per IP
- 1000 requests per hour per user

## Data Validation

All admin endpoints use existing Zod schemas:
- Portfolio: `createPortfolioSchema`, `updatePortfolioSchema`
- Blog: `createBlogSchema`, `updateBlogSchema`
- Gallery: (new schemas to be created)
- Services: (new schemas to be created)
