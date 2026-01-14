# Research: Backend API with User Authentication

**Date**: 2025-01-27  
**Phase**: 0 - Research

## Research Questions & Decisions

### 1. JWT Token Structure and Expiration

**Decision**: Use standard JWT tokens with 24-hour expiration and refresh token pattern.

**Rationale**: 
- Stateless authentication aligns with serverless architecture
- 24-hour expiration balances security and user experience
- Refresh tokens allow seamless re-authentication without requiring login
- Standard JWT format ensures compatibility with frontend libraries

**Alternatives Considered**:
- Session-based authentication: Rejected - requires server-side storage, not suitable for serverless
- Shorter expiration (1 hour): Rejected - poor user experience, too frequent re-authentication
- Longer expiration (7 days): Rejected - security risk if token is compromised

**Implementation Details**:
- Access token: 24-hour expiration, contains userId, email, token type
- Refresh token: 7-day expiration, stored in HttpOnly cookie or returned in response
- Token refresh endpoint allows getting new access token without re-authentication

---

### 2. Password Hashing Algorithm

**Decision**: Use bcrypt with cost factor of 10-12.

**Rationale**:
- Industry standard for password hashing
- Adaptive hashing algorithm (cost factor can be increased over time)
- Built-in salt generation prevents rainbow table attacks
- Widely supported in Node.js ecosystem (bcryptjs package)

**Alternatives Considered**:
- Argon2: Rejected - newer but less widely supported, overkill for current scale
- SHA-256 with salt: Rejected - not designed for passwords, vulnerable to brute force
- scrypt: Rejected - similar security to bcrypt but less common in Node.js

**Implementation Details**:
- Use bcryptjs (pure JavaScript, no native dependencies)
- Cost factor 10 for development, 12 for production
- Password minimum length: 8 characters
- Password complexity: At least one uppercase, one lowercase, one number

---

### 3. Rate Limiting Strategy

**Decision**: Implement rate limiting on authentication endpoints using express-rate-limit pattern.

**Rationale**:
- Prevents brute force attacks on login/registration
- Protects against abuse and DoS attacks
- Standard approach for authentication endpoints
- Vercel serverless functions support rate limiting via middleware

**Alternatives Considered**:
- No rate limiting: Rejected - security risk, allows brute force attacks
- IP-based only: Rejected - insufficient, can be bypassed with proxies
- User-based only: Rejected - doesn't protect against unauthenticated attacks
- Combined IP + user-based: Selected - provides defense in depth

**Implementation Details**:
- Login endpoint: 5 attempts per 15 minutes per IP
- Registration endpoint: 3 attempts per hour per IP
- Password change: 3 attempts per hour per user
- Other endpoints: 100 requests per minute per IP (standard API limit)

---

### 4. JWT Validation Middleware Pattern

**Decision**: Create reusable JWT validation middleware for protected endpoints.

**Rationale**:
- DRY principle - avoid duplicating validation logic
- Consistent error handling across all protected endpoints
- Easy to apply to multiple routes
- Can extract user information for use in handlers

**Alternatives Considered**:
- Inline validation in each function: Rejected - code duplication, inconsistent error handling
- Separate validation function called manually: Rejected - easy to forget, less clean
- Middleware pattern: Selected - standard Express/Vercel pattern, reusable

**Implementation Details**:
- Middleware validates JWT token from Authorization header
- Extracts user ID and email from token payload
- Attaches user info to request object for handler use
- Returns 401 Unauthorized if token invalid/expired
- Returns 403 Forbidden if token valid but user lacks permission (future use)

---

### 5. Input Validation Approach

**Decision**: Use Zod for runtime input validation.

**Rationale**:
- TypeScript-first validation library
- Generates TypeScript types from schemas
- Excellent error messages for API responses
- Lightweight, no dependencies
- Works well with Vercel serverless functions

**Alternatives Considered**:
- Manual validation: Rejected - error-prone, inconsistent
- Joi: Rejected - heavier, less TypeScript-friendly
- Yup: Rejected - good but Zod has better TypeScript integration
- class-validator: Rejected - requires classes, more complex

**Implementation Details**:
- Define schemas for all request bodies and query parameters
- Validate at function entry point before processing
- Return 400 Bad Request with validation errors if invalid
- Reuse schemas across endpoints where applicable

---

### 6. Error Response Format

**Decision**: Use consistent error response format across all endpoints.

**Rationale**:
- Consistent API experience for frontend developers
- Easier error handling in frontend code
- Better debugging and logging
- Follows REST API best practices

**Alternatives Considered**:
- Inconsistent formats: Rejected - poor developer experience
- Different formats per endpoint: Rejected - harder to handle in frontend

**Implementation Details**:
- Success: `{ data: {...}, message?: string }`
- Error: `{ error: string, code?: string, details?: any }`
- HTTP status codes: 200 (success), 201 (created), 400 (bad request), 401 (unauthorized), 403 (forbidden), 404 (not found), 500 (server error)

---

### 7. CORS Configuration

**Decision**: Configure CORS to allow requests from frontend domain only.

**Rationale**:
- Security best practice - prevent unauthorized domains from accessing API
- Supports credentials (cookies, authorization headers)
- Allows preflight OPTIONS requests

**Alternatives Considered**:
- Allow all origins (*): Rejected - security risk
- No CORS: Rejected - frontend cannot access API from browser

**Implementation Details**:
- Allow specific frontend domain (from environment variable)
- Support credentials for cookie-based refresh tokens
- Handle OPTIONS preflight requests
- Set appropriate headers (Access-Control-Allow-Origin, Access-Control-Allow-Methods, etc.)

---

### 8. Database Relationships for User Model

**Decision**: Add User model with relationships to Portfolio, Blog, and BookingSession.

**Rationale**:
- Enables ownership tracking (who created which content)
- Supports future features (user-specific content, permissions)
- Maintains referential integrity
- Follows existing Prisma relationship patterns

**Alternatives Considered**:
- No relationships: Rejected - cannot track ownership, limits future features
- Separate ownership table: Rejected - overcomplicated, Prisma relationships are cleaner

**Implementation Details**:
- User model with id, email, passwordHash, profile fields
- Optional relationships: Portfolio (createdBy), Blog (authorId), BookingSession (userId)
- Cascade delete: When user deleted, optionally handle related records (soft delete or transfer)

---

### 9. Booking Session Ownership

**Decision**: Link BookingSession to User model via optional userId field.

**Rationale**:
- Allows authenticated users to save and resume booking sessions
- Supports anonymous bookings (userId null) for unauthenticated users
- Enables session retrieval by user

**Alternatives Considered**:
- Require authentication for all bookings: Rejected - reduces conversion, poor UX
- No user linking: Rejected - cannot save sessions for authenticated users

**Implementation Details**:
- BookingSession.userId is optional (nullable)
- Authenticated users: userId set, can retrieve all their sessions
- Anonymous users: userId null, sessions identified by session ID only
- Expired sessions cleanup applies to both authenticated and anonymous

---

### 10. Password Change Flow

**Decision**: Require current password verification before allowing password change.

**Rationale**:
- Security best practice - prevents unauthorized password changes
- Protects against session hijacking
- Standard user expectation

**Alternatives Considered**:
- No current password required: Rejected - security risk
- Email verification instead: Rejected - adds complexity, slower UX

**Implementation Details**:
- User must provide current password
- Verify current password against stored hash
- If correct, hash new password and update
- Invalidate all existing tokens (force re-login) after password change
- Return new JWT token after successful change

---

## Technology Stack Summary

- **Runtime**: Node.js 18+ (Vercel serverless functions)
- **Language**: TypeScript 5.x
- **Database**: PostgreSQL via Prisma
- **Authentication**: JWT (jsonwebtoken package)
- **Password Hashing**: bcryptjs
- **Validation**: Zod
- **Rate Limiting**: express-rate-limit pattern (adapted for Vercel)
- **API Framework**: Vercel serverless functions (@vercel/node)

## Integration Points

- **Existing API**: Extend current `/api/portfolio` and `/api/blog` endpoints with authentication
- **Prisma Schema**: Add User model, update existing models with user relationships
- **Frontend**: Frontend will send JWT in Authorization header for protected requests
- **Database**: Use existing PostgreSQL database, add User table via migration

## Security Considerations

- Passwords never stored in plain text (bcrypt hashing)
- JWT tokens contain no sensitive information (only userId, email)
- Rate limiting prevents brute force attacks
- CORS restricts API access to authorized domains
- Input validation prevents injection attacks
- Error messages don't reveal sensitive information (e.g., "email or password incorrect" not "email not found")

## Performance Considerations

- JWT validation is stateless (no database lookup for each request)
- Database queries optimized (indexes on userId, email)
- Connection pooling via Prisma handles concurrent requests
- Rate limiting prevents abuse and ensures fair resource usage
- Serverless functions scale automatically with Vercel
