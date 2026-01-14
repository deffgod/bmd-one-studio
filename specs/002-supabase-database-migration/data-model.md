# Data Model: Supabase Database Migration and Admin Panel

**Date**: 2025-01-27  
**Phase**: 1 - Design & Contracts

## Database Entities

All entities use existing Prisma schema models. No new models required. Connection changes from local PostgreSQL to Supabase PostgreSQL.

### 1. User (EXISTING - Enhanced)

**Enhancement**: Add `role` field for admin access control.

```prisma
model User {
  id            String   @id @default(uuid())
  email         String   @unique
  passwordHash  String
  name          String?
  role          String   @default("user") // NEW: 'user' or 'admin'
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  lastLoginAt   DateTime?

  // Relationships
  portfolios    Portfolio[]
  blogPosts     Blog[]
  bookingSessions BookingSession[]

  @@index([email])
  @@index([role]) // NEW: Index for role-based queries
  @@map("users")
}
```

**Validation Rules**:
- `role` must be 'user' or 'admin' (default: 'user')
- Admin users can access admin panel and perform admin operations

---

### 2. Portfolio (EXISTING - No Changes)

**Data Source**: `guidelines/cases-database.js`

**Field Mappings**:
- `name` → `title`
- `company` → `company`
- `rating` → `rating`
- `services` → `services` (array)
- `categories[0]` → `category`
- `categories` → `tags` (all categories)
- `link` → `link`
- `description` → `description`
- `bio` → `fullDescription`
- `pdfShowcases` → `pdfShowcases`
- `year` → `date` (parsed)
- `image` → `image`
- `overlayText` → `overlayText`
- `itemBadge` → `itemBadge`
- `countViews` → `countViews`
- Generated: `slug` (from name), `id` (UUID)

**Validation Rules**:
- `title` required, must be unique (via slug)
- `category` required
- `image` required
- `date` defaults to now() if parsing fails
- `rating` can be null, defaults to 0.0

---

### 3. GalleryItem (EXISTING - No Changes)

**Data Source**: `guidelines/gallery-database.js`

**Field Mappings**:
- `name` → `name`
- `rating` → `rating`
- `category` → `category`
- `itemType` → `itemType`
- `company` → `company`
- `videoUrl` → `videoUrl`
- `overlay` → `overlay`
- `filesLink` → `filesLink` (comma-separated string)
- `pdfEmbed` → `pdfEmbed`
- `youtubePic` → `youtubePic`
- `mainImg` → `mainImg`
- `pills` → `pills`
- `image` → `image`
- `joinedGallery` → `joinedGallery` (comma-separated)
- `joinedFiles` → `joinedFiles` (comma-separated)
- Use existing `id` if valid UUID, otherwise generate

**Validation Rules**:
- `name` required
- `category` required
- `itemType` required
- At least one of: `videoUrl`, `mainImg`, `image` must be present

---

### 4. ServiceCategory (EXISTING - Enhanced)

**Data Sources**: `guidelines/services-database.js`, `guidelines/categories-enhanced.js`

**Field Mappings from services-database.js**:
- Category name → `name` and `nameRu` (from translations)
- Generate `slug` from name

**Field Mappings from categories-enhanced.js**:
- `description` → `description`
- `coverImg` → `coverImg`
- `randomImages` → `randomImages`
- `image` → `image`

**Validation Rules**:
- `name` required
- `nameRu` required
- `slug` required, must be unique

---

### 5. ServiceSubcategory (EXISTING - No Changes)

**Data Source**: `guidelines/services-database.js`

**Field Mappings**:
- Subcategory name → `name`
- Generate `slug` from name
- Link to parent `categoryId`

**Validation Rules**:
- `name` required
- `categoryId` required, must reference existing ServiceCategory
- `slug` required, must be unique

---

### 6. ServiceItem (EXISTING - No Changes)

**Data Source**: `guidelines/services-database.js`

**Field Mappings**:
- Service item name → `name`
- `nameRu` from translations dictionary
- Link to parent `subcategoryId`

**Validation Rules**:
- `name` required
- `subcategoryId` required, must reference existing ServiceSubcategory

---

### 7. ServiceTranslation (EXISTING - No Changes)

**Data Source**: `guidelines/services-database.js` (translations object)

**Field Mappings**:
- Translation key → `key`
- English value → `valueEn`
- Russian value → `valueRu`
- Optional: Link to `categoryId` or `itemId` if applicable

**Validation Rules**:
- `key` required, should be unique
- `valueEn` required
- `valueRu` required
- Either `categoryId` or `itemId` can be set, not both

---

### 8. ServiceCategoryMapping (EXISTING - No Changes)

**Data Source**: `guidelines/services-database.js` (service-to-category mappings)

**Field Mappings**:
- Service name → `serviceName`
- Category → `categoryId`
- Client type → `clientTypeId` (optional)

**Validation Rules**:
- `categoryId` required
- `serviceName` required
- Unique combination of `categoryId`, `serviceName`, `clientTypeId`

---

### 9. Blog (EXISTING - No Changes)

**Data Source**: Manual entry via admin panel (no import from guidelines)

**Validation Rules**:
- `title` required
- `slug` required, must be unique
- `content` required
- `author` required (string field)

---

### 10. Shop (EXISTING - No Changes)

**Data Source**: Manual entry via admin panel (no import from guidelines)

**Validation Rules**:
- `title` required
- `slug` required, must be unique
- `price` required, must be positive
- `category` required
- `type` must be 'product' or 'service'

---

## Data Import Flow

### Portfolio Import (cases-database.js)

1. Read `guidelines/cases-database.js` file
2. Parse JavaScript array
3. For each case:
   - Transform fields to Portfolio model format
   - Generate slug from name
   - Parse date from year string
   - Handle missing fields (set to null or defaults)
   - Upsert by slug (update if exists, create if new)
4. Log progress and errors
5. Return summary (imported, updated, errors)

### Gallery Import (gallery-database.js)

1. Read `guidelines/gallery-database.js` file
2. Parse JavaScript array
3. For each gallery item:
   - Map fields to GalleryItem model
   - Use existing ID if valid UUID, otherwise generate
   - Upsert by ID
4. Log progress and errors
5. Return summary

### Services Import (services-database.js)

1. Read `guidelines/services-database.js` file
2. Parse translations object → create ServiceTranslation records
3. Parse service categories structure:
   - Create ServiceCategory records
   - Create ServiceSubcategory records (linked to categories)
   - Create ServiceItem records (linked to subcategories)
   - Link translations to categories/items
4. Create ServiceCategoryMapping records
5. Batch process in transactions
6. Log progress and errors
7. Return summary

### Categories Enhanced Import (categories-enhanced.js)

1. Read `guidelines/categories-enhanced.js` file
2. Parse category metadata
3. Match categories by slug or name
4. Update existing ServiceCategory records with metadata
5. Create new categories if not found
6. Log progress and errors
7. Return summary

## Admin Panel Data Flow

### Content Management Operations

1. **List Items**: Query database with pagination, filtering, sorting
2. **View Item**: Retrieve single item by ID or slug
3. **Create Item**: Validate input, create record, return created item
4. **Update Item**: Validate input, update record, return updated item
5. **Delete Item**: Check relationships, delete record (cascade handled by Prisma)
6. **Bulk Operations**: Process multiple items in batch (future enhancement)

### Statistics and Analytics

1. **Dashboard Stats**: Aggregate queries for:
   - Total portfolio items
   - Total blog posts
   - Total gallery items
   - Total service categories
   - Recent activity (last created/updated items)
   - View counts, like counts (for blog)

2. **Content Metrics**: Per-content-type statistics:
   - Portfolio: Items by category, average rating, total views
   - Blog: Posts by author, total views, total likes
   - Gallery: Items by category, items by type
   - Services: Categories count, items count

## Migration Strategy

### Phase 1: Supabase Setup
1. Create Supabase project
2. Get connection strings (DATABASE_URL, DIRECT_URL)
3. Update `.env` with Supabase URLs
4. Update `prisma/schema.prisma` datasource URL

### Phase 2: Schema Migration
1. Run `prisma migrate deploy` to apply migrations to Supabase
2. Verify all tables created correctly
3. Test Prisma client generation

### Phase 3: Data Import
1. Run `prisma db seed` (or individual seed scripts)
2. Import portfolio data (cases-database.js)
3. Import gallery data (gallery-database.js)
4. Import services data (services-database.js)
5. Import categories enhanced data (categories-enhanced.js)
6. Verify data integrity

### Phase 4: User Migration
1. Export existing users from old database (if any)
2. Import users to Supabase
3. Preserve password hashes (no re-hashing needed)
4. Set admin role for admin users

### Phase 5: Verification
1. Test all API endpoints with Supabase
2. Verify portfolio, blog, shop, gallery display
3. Test admin panel access and operations
4. Performance testing (query times)

## Data Validation Rules

### Import Validation
- Required fields must be present
- Field types must match Prisma schema
- Unique constraints must be satisfied
- Foreign key relationships must be valid
- Dates must be parseable
- URLs must be valid format (not necessarily accessible)

### Admin Input Validation
- Use existing Zod schemas for validation
- Required fields enforced
- Unique constraints checked
- Type validation (strings, numbers, arrays, dates)
- URL format validation
- HTML content sanitization (future enhancement)

## Data Relationships

### Portfolio Relations
- Portfolio → PortfolioRelation → Portfolio (many-to-many for related cases)
- Portfolio → User (optional, createdBy)

### Service Hierarchy
- ServiceCategory → ServiceSubcategory → ServiceItem (one-to-many)
- ServiceCategory → ServiceTranslation (one-to-many)
- ServiceItem → ServiceTranslation (one-to-many)
- ServiceCategory → ServiceCategoryMapping (one-to-many)
- ServiceCategoryMapping → ClientType (optional)

### Blog Relations
- Blog → User (optional, authorId)

### Gallery
- No relationships (standalone items)
