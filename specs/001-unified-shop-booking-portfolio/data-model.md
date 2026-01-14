# Data Model: Enhanced Works & Blog with Shop Removal

**Date**: 2025-01-27  
**Phase**: 1 - Design & Contracts

## Entities

### 1. Blog (enhanced with viewCount and likeCount)

**Database Model**: Prisma

```prisma
model Blog {
  id            String   @id @default(uuid())
  title         String
  slug          String   @unique
  excerpt       String   @db.Text
  content       String   @db.Text
  author        String
  date          DateTime @default(now())
  tags          String[]
  readTime      Int      @default(5)
  featuredImage String?  // Already exists
  viewCount     Int      @default(0) // NEW: Track article views
  likeCount     Int      @default(0) // NEW: Track article likes
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  @@index([slug])
  @@index([author])
  @@index([viewCount]) // NEW: Index for sorting by popularity
  @@index([likeCount]) // NEW: Index for sorting by likes
  @@map("blogs")
}
```

**Relationships**: None (standalone entity)

**Validation Rules**:
- `viewCount` must be >= 0
- `likeCount` must be >= 0
- `featuredImage` is optional (can be null)
- `tags` is an array of strings

**State Transitions**:
- `viewCount` increments when article detail page is viewed
- `likeCount` increments when user likes article (client-side tracking prevents duplicates)

### 2. Portfolio (existing, no changes needed)

**Database Model**: Prisma (already exists)

```prisma
model Portfolio {
  id              String   @id @default(uuid())
  title           String
  slug            String   @unique
  image           String
  description     String
  fullDescription String   @db.Text
  category        String
  tags            String[]
  date            DateTime @default(now())
  client          String?
  services        String[]
  gallery         String[]
  link            String?
  rating          Float?   @default(0.0)
  bio             String?  @db.Text
  pdfShowcases    String?
  overlayText     String?  @db.Text
  itemBadge       String?  @db.Text
  countViews      Int      @default(0)
  company         String?
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  relatedCases    PortfolioRelation[] @relation("PortfolioAsSource")
  relatedTo       PortfolioRelation[] @relation("PortfolioAsRelated")

  @@index([slug])
  @@index([category])
  @@index([rating])
  @@index([countViews])
  @@map("portfolios")
}
```

**Enhancements**:
- All fields already exist
- Will be populated from cases-database.js via existing seed script
- Display in grid layout with filtering

## Data Flow

### Blog Articles
1. Fetch all `Blog` items from Prisma
2. Display with `featuredImage`, `tags`, `viewCount`, and `likeCount`
3. On detail view: Increment `viewCount` in database
4. On like click: Increment `likeCount` in database, store liked ID in localStorage
5. Check localStorage to prevent duplicate likes

### Portfolio Works
1. Fetch all `Portfolio` items from Prisma
2. Sort by `rating` or `date`
3. Filter by `category` or `tags` (client-side)
4. Display in responsive grid
5. On item click: Navigate to detail page

## Migration Strategy

### Blog Model Enhancement
1. Create Prisma migration:
   ```prisma
   // Add to Blog model
   viewCount     Int      @default(0)
   likeCount     Int      @default(0)
   ```
2. Add indexes for sorting:
   ```prisma
   @@index([viewCount])
   @@index([likeCount])
   ```
3. Update existing records: All existing blogs will have viewCount=0 and likeCount=0 (default values)
4. Test migration on development database

## Data Sources

- **Portfolio**: Prisma `Portfolio` model (populated from `guidelines/cases-database.js`)
- **Blog**: Prisma `Blog` model (existing data, enhanced with viewCount/likeCount)
- **User Likes**: localStorage (client-side only, no database model needed)

## Client-Side State

### Liked Articles (localStorage)
```typescript
interface LikedArticles {
  articleIds: string[]; // Array of blog post IDs that user has liked
}
```

**Storage Key**: `bmd-liked-articles`

**Operations**:
- Add: Append article ID to array
- Check: Check if article ID exists in array
- Remove: Remove article ID from array (if unlike feature added later)
