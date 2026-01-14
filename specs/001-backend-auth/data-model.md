# Data Model: Backend API with User Authentication

**Date**: 2025-01-27  
**Phase**: 1 - Design & Contracts

## Entities

### 1. User (NEW)

**Database Model**: Prisma

```prisma
model User {
  id            String   @id @default(uuid())
  email         String   @unique
  passwordHash  String   // bcrypt hashed password
  name          String?
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  lastLoginAt   DateTime?

  // Relationships
  portfolios    Portfolio[]
  blogPosts     Blog[]
  bookingSessions BookingSession[]

  @@index([email])
  @@map("users")
}
```

**Relationships**: 
- One-to-many with Portfolio (optional - portfolios can be created by users)
- One-to-many with Blog (optional - blog posts have authorId)
- One-to-many with BookingSession (optional - sessions can be linked to users)

**Validation Rules**:
- `email` must be unique and valid email format
- `passwordHash` must be bcrypt hash (minimum 60 characters)
- `email` cannot be null or empty
- `passwordHash` cannot be null or empty

**State Transitions**:
- User created → account active, can authenticate
- User logs in → `lastLoginAt` updated
- User changes password → `passwordHash` updated, all tokens invalidated
- User deleted → related records handled per cascade rules (soft delete recommended)

**Security Notes**:
- `passwordHash` never returned in API responses
- Email used as unique identifier for authentication
- `lastLoginAt` tracks user activity

### 2. Portfolio (EXISTING - Enhanced)

**Database Model**: Prisma (existing, add optional relationship)

```prisma
model Portfolio {
  // ... existing fields ...
  createdById   String?  // NEW: Optional user ID
  createdBy     User?    @relation(fields: [createdById], references: [id]) // NEW

  // ... existing relationships ...
}
```

**Enhancements**:
- Add optional `createdById` field to track content creator
- Relationship to User model (optional - existing portfolios won't have creator)

**Validation Rules**:
- `createdById` is optional (nullable) for backward compatibility
- If provided, must reference existing User

### 3. Blog (EXISTING - Enhanced)

**Database Model**: Prisma (existing, add optional relationship)

```prisma
model Blog {
  // ... existing fields ...
  authorId      String?  // NEW: Optional user ID (replaces or supplements author string)
  authorUser    User?     @relation(fields: [authorId], references: [id]) // NEW

  // ... existing fields ...
}
```

**Enhancements**:
- Add optional `authorId` field to link to User model
- Keep existing `author` string field for backward compatibility
- Relationship to User model (optional)

**Validation Rules**:
- `authorId` is optional (nullable)
- If provided, must reference existing User
- `author` string field remains for display purposes

### 4. BookingSession (EXISTING - Enhanced)

**Database Model**: Prisma (existing, add optional relationship)

```prisma
model BookingSession {
  // ... existing fields ...
  userId        String?  // NEW: Optional user ID
  user          User?     @relation(fields: [userId], references: [id]) // NEW

  // ... existing relationships ...
}
```

**Enhancements**:
- Add optional `userId` field to link sessions to users
- Relationship to User model (optional - supports anonymous bookings)

**Validation Rules**:
- `userId` is optional (nullable) - allows anonymous bookings
- If provided, must reference existing User
- Anonymous sessions identified by session ID only

### 5. JWT Token (NOT a database entity)

**In-Memory Structure**:

```typescript
interface JWTPayload {
  userId: string;
  email: string;
  type: 'access' | 'refresh';
  iat: number; // issued at
  exp: number; // expiration
}
```

**Storage**: 
- Access tokens: Sent in Authorization header, validated on each request
- Refresh tokens: Stored in HttpOnly cookie or returned in response body

**Validation Rules**:
- Token must be valid JWT format
- Signature must be valid (signed with secret)
- Expiration must not be passed
- Token type must match endpoint requirements

## Data Flow

### Authentication Flow

1. User registers → System hashes password → Creates User record → Returns success
2. User logs in → System validates credentials → Generates JWT tokens → Returns tokens
3. User makes authenticated request → System validates JWT → Extracts user info → Processes request
4. Token expires → User uses refresh token → System validates refresh token → Returns new access token

### Content Management Flow

1. Authenticated user creates content → System validates JWT → Creates record with `createdById` → Returns created item
2. Authenticated user updates content → System validates JWT → Checks ownership (optional) → Updates record → Returns updated item
3. User requests content list → System returns paginated results with optional filtering

### Booking Session Flow

1. User starts booking → System creates BookingSession (userId optional) → Returns session ID
2. User saves answers → System updates BookingSession and related answers → Returns success
3. User retrieves session → System validates session ID (and userId if authenticated) → Returns session data
4. User completes booking → System marks session complete → Creates BriefSubmission → Returns confirmation

## Migration Strategy

### User Model Addition

1. Create Prisma migration:
   ```prisma
   model User {
     id            String   @id @default(uuid())
     email         String   @unique
     passwordHash  String
     name          String?
     createdAt     DateTime @default(now())
     updatedAt     DateTime @updatedAt
     lastLoginAt   DateTime?

     portfolios    Portfolio[]
     blogPosts     Blog[]
     bookingSessions BookingSession[]

     @@index([email])
     @@map("users")
   }
   ```

2. Update existing models with optional relationships:
   - Portfolio: Add `createdById` (nullable)
   - Blog: Add `authorId` (nullable)
   - BookingSession: Add `userId` (nullable)

3. Run migration: `npm run prisma:migrate -- --name add_user_authentication`

4. Existing data: All existing records will have null values for new user relationship fields (backward compatible)

## Data Sources

- **User Registration**: POST /api/auth/register
- **User Authentication**: POST /api/auth/login
- **Portfolio Data**: Existing Portfolio model, enhanced with user relationship
- **Blog Data**: Existing Blog model, enhanced with user relationship
- **Booking Sessions**: Existing BookingSession model, enhanced with user relationship

## Client-Side State

### JWT Tokens (Browser Storage)

```typescript
interface AuthTokens {
  accessToken: string; // Stored in memory or localStorage
  refreshToken?: string; // Stored in HttpOnly cookie (preferred) or localStorage
}
```

**Storage Options**:
- Access token: localStorage or memory (sent in Authorization header)
- Refresh token: HttpOnly cookie (preferred) or localStorage (fallback)

**Operations**:
- Store: Save tokens after login/refresh
- Retrieve: Get tokens for authenticated requests
- Clear: Remove tokens on logout
- Validate: Check expiration before use
