# Quickstart: Backend API with User Authentication

**Date**: 2025-01-27  
**Feature**: 001-backend-auth

## Prerequisites

- Node.js 18+ installed
- PostgreSQL database accessible
- Environment variables configured (DATABASE_URL)
- Vercel CLI installed (for deployment testing)

## Setup Steps

### 1. Install Dependencies

```bash
npm install jsonwebtoken bcryptjs zod express-rate-limit
npm install --save-dev @types/jsonwebtoken @types/bcryptjs
```

### 2. Database Migration

```bash
# Update prisma/schema.prisma with User model and relationships
# Run migration
npm run prisma:migrate -- --name add_user_authentication

# Generate Prisma Client
npm run prisma:generate
```

### 3. Environment Variables

Add to `.env`:

```env
DATABASE_URL="postgresql://user:password@host:5432/database"
JWT_SECRET="your-secret-key-min-32-characters"
JWT_REFRESH_SECRET="your-refresh-secret-key-min-32-characters"
FRONTEND_URL="http://localhost:5173"  # For CORS
```

### 4. Create API Endpoints

Create the following files in `api/` directory:
- `api/auth/register.ts`
- `api/auth/login.ts`
- `api/auth/refresh.ts`
- `api/auth/profile.ts`
- `api/portfolio/index.ts` (enhance existing)
- `api/portfolio/[id].ts` (new)
- `api/blog/index.ts` (enhance existing)
- `api/blog/[slug].ts` (new)
- `api/booking/sessions.ts`
- `api/booking/sessions/[id].ts`
- `api/booking/sessions/[id]/submit.ts`

### 5. Create Utility Functions

Create in `src/lib/auth/`:
- `jwt.ts` - JWT token generation and validation
- `password.ts` - Password hashing utilities
- `middleware.ts` - JWT validation middleware

Create in `src/lib/validation/`:
- `schemas.ts` - Zod validation schemas

Create in `src/lib/`:
- `rate-limit.ts` - Rate limiting configuration

## Verification Checklist

### Authentication Flow

- [ ] **User Registration**
  1. POST `/api/auth/register` with valid email and password
  2. Verify 201 response with user data (no passwordHash)
  3. Verify user created in database
  4. Verify password is hashed (not plain text)

- [ ] **User Login**
  1. POST `/api/auth/login` with correct credentials
  2. Verify 200 response with accessToken and refreshToken
  3. Verify tokens are valid JWT format
  4. Verify lastLoginAt updated in database

- [ ] **Token Validation**
  1. GET `/api/auth/profile` with valid accessToken
  2. Verify 200 response with user profile
  3. GET `/api/auth/profile` with invalid/expired token
  4. Verify 401 Unauthorized response

- [ ] **Token Refresh**
  1. POST `/api/auth/refresh` with valid refreshToken
  2. Verify 200 response with new accessToken
  3. Verify new token works for authenticated requests

- [ ] **Password Change**
  1. PUT `/api/auth/password` with correct current password
  2. Verify 200 response with new tokens
  3. Verify old tokens no longer work
  4. Verify new password works for login

### Portfolio Management

- [ ] **Create Portfolio (Authenticated)**
  1. POST `/api/portfolio` with valid accessToken
  2. Verify 201 response with created portfolio
  3. Verify createdById set in database

- [ ] **List Portfolio (Public)**
  1. GET `/api/portfolio` without authentication
  2. Verify 200 response with paginated results
  3. Test pagination (page, limit parameters)
  4. Test filtering (category, tags parameters)

- [ ] **Update Portfolio (Owner Only)**
  1. PUT `/api/portfolio/[id]` as owner
  2. Verify 200 response with updated portfolio
  3. PUT `/api/portfolio/[id]` as non-owner
  4. Verify 403 Forbidden response

- [ ] **Delete Portfolio (Owner Only)**
  1. DELETE `/api/portfolio/[id]` as owner
  2. Verify 200 response
  3. Verify item deleted from database

### Blog Management

- [ ] **Create Blog Post (Authenticated)**
  1. POST `/api/blog` with valid accessToken
  2. Verify 201 response with created post
  3. Verify authorId set in database

- [ ] **List Blog Posts (Public)**
  1. GET `/api/blog` without authentication
  2. Verify 200 response with paginated results
  3. Test filtering (tags, author, date parameters)

- [ ] **View Blog Post (Public, Increments View)**
  1. GET `/api/blog/[slug]` without authentication
  2. Verify 200 response with post data
  3. Verify viewCount incremented in database

- [ ] **Like Blog Post (Authenticated)**
  1. POST `/api/blog/like/[slug]` with valid accessToken
  2. Verify 200 response with updated likeCount
  3. POST again with same token
  4. Verify duplicate prevented (409 or no increment)

- [ ] **Update Blog Post (Owner Only)**
  1. PUT `/api/blog/[slug]` as owner
  2. Verify 200 response with updated post
  3. PUT as non-owner
  4. Verify 403 Forbidden response

### Booking Sessions

- [ ] **Create Booking Session (Anonymous)**
  1. POST `/api/booking/sessions` without authentication
  2. Verify 201 response with session ID
  3. Verify session created with userId null

- [ ] **Create Booking Session (Authenticated)**
  1. POST `/api/booking/sessions` with valid accessToken
  2. Verify 201 response with session ID
  3. Verify session created with userId set

- [ ] **Update Booking Session**
  1. PUT `/api/booking/sessions/[id]` with answers
  2. Verify 200 response with updated session
  3. Verify answers saved in database

- [ ] **Submit Booking Session**
  1. POST `/api/booking/sessions/[id]/submit` with final answers
  2. Verify 200 response with submission
  3. Verify session marked as completed
  4. Verify BriefSubmission created

### Security & Rate Limiting

- [ ] **Rate Limiting - Login**
  1. Attempt 6 logins within 15 minutes from same IP
  2. Verify 5th succeeds, 6th returns rate limit error (429)

- [ ] **Rate Limiting - Registration**
  1. Attempt 4 registrations within 1 hour from same IP
  2. Verify 3rd succeeds, 4th returns rate limit error (429)

- [ ] **CORS Configuration**
  1. Make request from allowed frontend domain
  2. Verify CORS headers present
  3. Make request from unauthorized domain
  4. Verify CORS error

- [ ] **Input Validation**
  1. POST `/api/auth/register` with invalid email
  2. Verify 400 response with validation errors
  3. POST with weak password
  4. Verify 400 response with password requirements

### Error Handling

- [ ] **Invalid Token**
  1. Request with malformed JWT
  2. Verify 401 Unauthorized with clear error message

- [ ] **Expired Token**
  1. Request with expired accessToken
  2. Verify 401 Unauthorized
  3. Use refreshToken to get new accessToken
  4. Verify new token works

- [ ] **Missing Resource**
  1. GET `/api/portfolio/invalid-id`
  2. Verify 404 Not Found response

- [ ] **Database Error Handling**
  1. Simulate database connection failure
  2. Verify 500 response with generic error (no sensitive info)

## Testing Commands

### Test Registration

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test1234","name":"Test User"}'
```

### Test Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test1234"}'
```

### Test Authenticated Request

```bash
curl -X GET http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer <accessToken>"
```

### Test Portfolio Creation

```bash
curl -X POST http://localhost:3000/api/portfolio \
  -H "Authorization: Bearer <accessToken>" \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Portfolio","slug":"test-portfolio","image":"https://example.com/image.jpg","description":"Test description","category":"Design","tags":["test"]}'
```

## Deployment Verification

### Vercel Deployment

1. Deploy to Vercel: `vercel --prod`
2. Test production endpoints
3. Verify environment variables set in Vercel dashboard
4. Test authentication flow on production
5. Verify CORS allows frontend domain

### Database Verification

1. Connect to production database
2. Verify User table exists
3. Verify relationships added to Portfolio, Blog, BookingSession
4. Test creating user via API
5. Verify user record in database

## Troubleshooting

### Common Issues

1. **JWT validation fails**
   - Check JWT_SECRET matches between environments
   - Verify token format (Bearer prefix)
   - Check token expiration

2. **Database connection errors**
   - Verify DATABASE_URL is correct
   - Check database is accessible
   - Verify Prisma Client generated

3. **CORS errors**
   - Verify FRONTEND_URL matches actual frontend domain
   - Check CORS headers in response
   - Verify preflight OPTIONS requests handled

4. **Rate limiting too strict**
   - Adjust rate limit configuration
   - Check IP detection (may need X-Forwarded-For header)

5. **Password hashing errors**
   - Verify bcryptjs installed
   - Check password length meets requirements
   - Verify cost factor is reasonable (10-12)

## Next Steps

After verification:
1. Update frontend to use new authentication endpoints
2. Replace localStorage-based auth with JWT tokens
3. Add authentication UI (login/register forms)
4. Protect frontend routes requiring authentication
5. Test end-to-end user flows
