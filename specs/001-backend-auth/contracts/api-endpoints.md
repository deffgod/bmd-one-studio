# API Endpoint Contracts

**Date**: 2025-01-27  
**Phase**: 1 - Design & Contracts

## Authentication Endpoints

### POST /api/auth/register

**Purpose**: Register a new user account

**Request**:
```typescript
{
  email: string;        // Valid email format, unique
  password: string;     // Minimum 8 characters, at least one uppercase, lowercase, number
  name?: string;        // Optional display name
}
```

**Response** (201 Created):
```typescript
{
  data: {
    user: {
      id: string;
      email: string;
      name?: string;
      createdAt: string; // ISO 8601
    }
  },
  message: "User registered successfully"
}
```

**Error Responses**:
- 400 Bad Request: Invalid input (email format, password strength)
- 409 Conflict: Email already exists
- 500 Internal Server Error: Server error

**Rate Limit**: 3 requests per hour per IP

---

### POST /api/auth/login

**Purpose**: Authenticate user and receive JWT tokens

**Request**:
```typescript
{
  email: string;
  password: string;
}
```

**Response** (200 OK):
```typescript
{
  data: {
    user: {
      id: string;
      email: string;
      name?: string;
    },
    accessToken: string;    // JWT access token (24h expiration)
    refreshToken: string;   // JWT refresh token (7d expiration)
  }
}
```

**Error Responses**:
- 400 Bad Request: Missing email or password
- 401 Unauthorized: Invalid credentials
- 500 Internal Server Error: Server error

**Rate Limit**: 5 requests per 15 minutes per IP

---

### POST /api/auth/refresh

**Purpose**: Refresh expired access token using refresh token

**Request**:
```typescript
{
  refreshToken: string;  // From previous login/refresh
}
```

**Response** (200 OK):
```typescript
{
  data: {
    accessToken: string;    // New JWT access token (24h expiration)
    refreshToken?: string;  // New refresh token if rotation enabled
  }
}
```

**Error Responses**:
- 400 Bad Request: Missing or invalid refresh token
- 401 Unauthorized: Refresh token expired or invalid
- 500 Internal Server Error: Server error

**Rate Limit**: 10 requests per minute per IP

---

### GET /api/auth/profile

**Purpose**: Get authenticated user's profile

**Headers**: `Authorization: Bearer <accessToken>`

**Response** (200 OK):
```typescript
{
  data: {
    id: string;
    email: string;
    name?: string;
    createdAt: string;
    lastLoginAt?: string;
  }
}
```

**Error Responses**:
- 401 Unauthorized: Missing or invalid token
- 500 Internal Server Error: Server error

---

### PUT /api/auth/profile

**Purpose**: Update authenticated user's profile

**Headers**: `Authorization: Bearer <accessToken>`

**Request**:
```typescript
{
  name?: string;  // Optional fields to update
}
```

**Response** (200 OK):
```typescript
{
  data: {
    id: string;
    email: string;
    name?: string;
    updatedAt: string;
  },
  message: "Profile updated successfully"
}
```

**Error Responses**:
- 400 Bad Request: Invalid input
- 401 Unauthorized: Missing or invalid token
- 500 Internal Server Error: Server error

---

### PUT /api/auth/password

**Purpose**: Change user password

**Headers**: `Authorization: Bearer <accessToken>`

**Request**:
```typescript
{
  currentPassword: string;
  newPassword: string;  // Minimum 8 characters, at least one uppercase, lowercase, number
}
```

**Response** (200 OK):
```typescript
{
  data: {
    accessToken: string;  // New token (old tokens invalidated)
    refreshToken: string;
  },
  message: "Password changed successfully"
}
```

**Error Responses**:
- 400 Bad Request: Invalid input or password doesn't meet requirements
- 401 Unauthorized: Missing/invalid token or incorrect current password
- 500 Internal Server Error: Server error

**Rate Limit**: 3 requests per hour per user

---

## Portfolio Endpoints (Enhanced with Authentication)

### GET /api/portfolio

**Purpose**: Get list of portfolio items (public, paginated)

**Query Parameters**:
- `page?: number` (default: 1)
- `limit?: number` (default: 20, max: 100)
- `category?: string` (filter by category)
- `tags?: string[]` (filter by tags, comma-separated)

**Response** (200 OK):
```typescript
{
  data: {
    items: PortfolioItem[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    }
  }
}
```

---

### POST /api/portfolio

**Purpose**: Create new portfolio item (authenticated)

**Headers**: `Authorization: Bearer <accessToken>`

**Request**: PortfolioItem creation data

**Response** (201 Created):
```typescript
{
  data: {
    portfolio: PortfolioItem;
  },
  message: "Portfolio item created successfully"
}
```

**Error Responses**:
- 400 Bad Request: Invalid input
- 401 Unauthorized: Missing or invalid token
- 500 Internal Server Error: Server error

---

### GET /api/portfolio/[id]

**Purpose**: Get single portfolio item by ID (public)

**Response** (200 OK):
```typescript
{
  data: {
    portfolio: PortfolioItem;
  }
}
```

**Error Responses**:
- 404 Not Found: Portfolio item not found
- 500 Internal Server Error: Server error

---

### PUT /api/portfolio/[id]

**Purpose**: Update portfolio item (authenticated, owner only)

**Headers**: `Authorization: Bearer <accessToken>`

**Request**: PortfolioItem update data

**Response** (200 OK):
```typescript
{
  data: {
    portfolio: PortfolioItem;
  },
  message: "Portfolio item updated successfully"
}
```

**Error Responses**:
- 400 Bad Request: Invalid input
- 401 Unauthorized: Missing or invalid token
- 403 Forbidden: User doesn't own this item
- 404 Not Found: Portfolio item not found
- 500 Internal Server Error: Server error

---

### DELETE /api/portfolio/[id]

**Purpose**: Delete portfolio item (authenticated, owner only)

**Headers**: `Authorization: Bearer <accessToken>`

**Response** (200 OK):
```typescript
{
  message: "Portfolio item deleted successfully"
}
```

**Error Responses**:
- 401 Unauthorized: Missing or invalid token
- 403 Forbidden: User doesn't own this item
- 404 Not Found: Portfolio item not found
- 500 Internal Server Error: Server error

---

## Blog Endpoints (Enhanced with Authentication)

### GET /api/blog

**Purpose**: Get list of blog posts (public, paginated)

**Query Parameters**:
- `page?: number` (default: 1)
- `limit?: number` (default: 20, max: 100)
- `tags?: string[]` (filter by tags)
- `author?: string` (filter by author)
- `dateFrom?: string` (ISO 8601 date)
- `dateTo?: string` (ISO 8601 date)

**Response** (200 OK):
```typescript
{
  data: {
    posts: BlogPost[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    }
  }
}
```

---

### POST /api/blog

**Purpose**: Create new blog post (authenticated)

**Headers**: `Authorization: Bearer <accessToken>`

**Request**: BlogPost creation data

**Response** (201 Created):
```typescript
{
  data: {
    post: BlogPost;
  },
  message: "Blog post created successfully"
}
```

**Error Responses**:
- 400 Bad Request: Invalid input
- 401 Unauthorized: Missing or invalid token
- 500 Internal Server Error: Server error

---

### GET /api/blog/[slug]

**Purpose**: Get single blog post by slug (public, increments view count)

**Response** (200 OK):
```typescript
{
  data: {
    post: BlogPost;
  }
}
```

**Error Responses**:
- 404 Not Found: Blog post not found
- 500 Internal Server Error: Server error

---

### PUT /api/blog/[slug]

**Purpose**: Update blog post (authenticated, owner only)

**Headers**: `Authorization: Bearer <accessToken>`

**Request**: BlogPost update data

**Response** (200 OK):
```typescript
{
  data: {
    post: BlogPost;
  },
  message: "Blog post updated successfully"
}
```

**Error Responses**:
- 400 Bad Request: Invalid input
- 401 Unauthorized: Missing or invalid token
- 403 Forbidden: User doesn't own this post
- 404 Not Found: Blog post not found
- 500 Internal Server Error: Server error

---

### DELETE /api/blog/[slug]

**Purpose**: Delete blog post (authenticated, owner only)

**Headers**: `Authorization: Bearer <accessToken>`

**Response** (200 OK):
```typescript
{
  message: "Blog post deleted successfully"
}
```

**Error Responses**:
- 401 Unauthorized: Missing or invalid token
- 403 Forbidden: User doesn't own this post
- 404 Not Found: Blog post not found
- 500 Internal Server Error: Server error

---

### POST /api/blog/view/[slug]

**Purpose**: Increment view count for blog post (public, debounced)

**Response** (200 OK):
```typescript
{
  data: {
    viewCount: number;
  }
}
```

**Error Responses**:
- 404 Not Found: Blog post not found
- 500 Internal Server Error: Server error

---

### POST /api/blog/like/[slug]

**Purpose**: Like a blog post (authenticated, prevents duplicates)

**Headers**: `Authorization: Bearer <accessToken>`

**Response** (200 OK):
```typescript
{
  data: {
    likeCount: number;
    liked: boolean;
  }
}
```

**Error Responses**:
- 401 Unauthorized: Missing or invalid token
- 404 Not Found: Blog post not found
- 409 Conflict: Already liked (if duplicate prevention fails)
- 500 Internal Server Error: Server error

---

## Booking Endpoints

### GET /api/booking/sessions

**Purpose**: Get user's booking sessions (authenticated)

**Headers**: `Authorization: Bearer <accessToken>`

**Query Parameters**:
- `status?: 'active' | 'completed' | 'all'` (default: 'all')

**Response** (200 OK):
```typescript
{
  data: {
    sessions: BookingSession[];
  }
}
```

**Error Responses**:
- 401 Unauthorized: Missing or invalid token
- 500 Internal Server Error: Server error

---

### POST /api/booking/sessions

**Purpose**: Create new booking session (public or authenticated)

**Headers**: `Authorization?: Bearer <accessToken>` (optional)

**Request**:
```typescript
{
  mode?: 'booking' | 'brief';
  selectedBriefType?: string;
}
```

**Response** (201 Created):
```typescript
{
  data: {
    session: {
      id: string;
      currentStep: number;
      totalSteps: number;
      mode: string;
      userId?: string;
      createdAt: string;
    }
  }
}
```

**Error Responses**:
- 400 Bad Request: Invalid input
- 500 Internal Server Error: Server error

---

### GET /api/booking/sessions/[id]

**Purpose**: Get booking session by ID (authenticated or session owner)

**Headers**: `Authorization?: Bearer <accessToken>` (optional for anonymous sessions)

**Response** (200 OK):
```typescript
{
  data: {
    session: BookingSession;
    answers: BookingAnswer[];
    multiSelectGroups: BookingMultiSelect[];
  }
}
```

**Error Responses**:
- 401 Unauthorized: Session requires authentication but token missing/invalid
- 403 Forbidden: User doesn't own this session
- 404 Not Found: Session not found
- 500 Internal Server Error: Server error

---

### PUT /api/booking/sessions/[id]

**Purpose**: Update booking session (save progress)

**Headers**: `Authorization?: Bearer <accessToken>` (optional for anonymous sessions)

**Request**:
```typescript
{
  currentStep?: number;
  answers?: { questionKey: string; value: string }[];
  multiSelectGroups?: { groupKey: string; values: string[] }[];
}
```

**Response** (200 OK):
```typescript
{
  data: {
    session: BookingSession;
  },
  message: "Session updated successfully"
}
```

**Error Responses**:
- 400 Bad Request: Invalid input
- 401 Unauthorized: Session requires authentication but token missing/invalid
- 403 Forbidden: User doesn't own this session
- 404 Not Found: Session not found
- 500 Internal Server Error: Server error

---

### POST /api/booking/sessions/[id]/submit

**Purpose**: Submit completed booking session

**Headers**: `Authorization?: Bearer <accessToken>` (optional for anonymous sessions)

**Request**:
```typescript
{
  finalAnswers: { [key: string]: any };
}
```

**Response** (200 OK):
```typescript
{
  data: {
    submission: BriefSubmission;
    session: BookingSession; // Marked as completed
  },
  message: "Booking submitted successfully"
}
```

**Error Responses**:
- 400 Bad Request: Invalid input or session incomplete
- 401 Unauthorized: Session requires authentication but token missing/invalid
- 403 Forbidden: User doesn't own this session
- 404 Not Found: Session not found
- 409 Conflict: Session already submitted
- 500 Internal Server Error: Server error

---

## Common Response Patterns

### Success Response Format

```typescript
{
  data: T;              // Response data (type varies by endpoint)
  message?: string;      // Optional success message
}
```

### Error Response Format

```typescript
{
  error: string;        // Human-readable error message
  code?: string;        // Machine-readable error code
  details?: any;        // Additional error details (validation errors, etc.)
}
```

### HTTP Status Codes

- `200 OK`: Successful GET, PUT, DELETE
- `201 Created`: Successful POST (resource created)
- `400 Bad Request`: Invalid input, validation errors
- `401 Unauthorized`: Missing or invalid authentication token
- `403 Forbidden`: Valid token but insufficient permissions
- `404 Not Found`: Resource not found
- `409 Conflict`: Resource conflict (duplicate, already exists)
- `500 Internal Server Error`: Server error

### Authentication Header Format

```
Authorization: Bearer <accessToken>
```

Where `<accessToken>` is a JWT token issued by `/api/auth/login` or `/api/auth/refresh`.
