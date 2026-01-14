# Research: Supabase Database Migration and Admin Panel

**Date**: 2025-01-27  
**Phase**: 0 - Research

## Research Questions & Decisions

### 1. Supabase Connection String Configuration

**Decision**: Use Supabase connection pooling URL with Prisma adapter for connection management.

**Rationale**: 
- Supabase provides connection pooling for better performance
- Prisma adapter (@prisma/adapter-pg) handles connection pooling automatically
- Direct connection URL available for migrations
- Environment variables keep credentials secure

**Alternatives Considered**:
- Direct connection without pooling: Rejected - poor performance under load, connection limits
- Custom connection pool: Rejected - Prisma adapter handles this, no need to reinvent
- Connection string in code: Rejected - security risk, not configurable per environment

**Implementation Details**:
- Use `DATABASE_URL` for connection pooling (Supabase pooler URL)
- Use `DIRECT_URL` for migrations (Supabase direct connection URL)
- Both URLs from Supabase project settings
- Prisma adapter automatically uses pooler for queries, direct for migrations

---

### 2. Prisma Schema Export to Supabase

**Decision**: Use Prisma migrations to apply schema to Supabase, maintaining existing schema structure.

**Rationale**:
- Prisma migrations are version-controlled and reversible
- Existing schema is already defined and tested
- Supabase PostgreSQL is fully compatible with Prisma
- No schema changes needed, only connection string update

**Alternatives Considered**:
- Manual SQL schema creation: Rejected - error-prone, not version-controlled
- Supabase schema editor: Rejected - not compatible with Prisma workflow
- Schema sync without migrations: Rejected - loses version history, risky

**Implementation Details**:
- Update `prisma/schema.prisma` datasource URL to Supabase connection string
- Run `prisma migrate deploy` to apply existing migrations to Supabase
- Verify all tables created correctly with `prisma studio` or direct queries
- Test Prisma client generation works with Supabase

---

### 3. Data Import Strategy from Guidelines

**Decision**: Create TypeScript seed scripts that parse JavaScript data files and import into Supabase via Prisma.

**Rationale**:
- TypeScript seed scripts provide type safety and error handling
- Can validate data before import
- Handles data transformation (e.g., date parsing, array handling)
- Can be run multiple times safely (upsert logic)
- Version-controlled in repository

**Alternatives Considered**:
- Direct SQL imports: Rejected - no validation, error-prone, hard to maintain
- Manual data entry: Rejected - time-consuming, error-prone
- CSV imports: Rejected - data is in JavaScript format, conversion needed
- One-time migration script: Rejected - need to re-run for testing, updates

**Implementation Details**:
- Parse JavaScript files using Node.js `require()` or `fs.readFileSync()` + `eval()` (safe for trusted data)
- Transform data to match Prisma schema (handle missing fields, type conversions)
- Use Prisma `upsert` operations to handle duplicates
- Batch operations for performance (100-500 items per batch)
- Log progress and errors during import
- Seed scripts: `seed-cases.ts`, `seed-gallery.ts`, `seed-services.ts`, `seed-enhanced-categories.ts`

---

### 4. Portfolio Data Mapping (cases-database.js → Portfolio Model)

**Decision**: Map cases-database.js fields to Portfolio model with field transformations.

**Rationale**:
- Portfolio model already has fields for case study data
- Some fields need transformation (e.g., date parsing, array handling)
- Missing fields can be set to defaults or null

**Alternatives Considered**:
- Create new model for cases: Rejected - Portfolio model already supports case studies
- Ignore missing fields: Rejected - lose important data
- Manual field mapping: Selected - ensures all data imported correctly

**Implementation Details**:
- `name` → `title`
- `company` → `company` (new field in Portfolio)
- `rating` → `rating`
- `services` → `services` (array)
- `categories` → `category` (first category) + `tags` (all categories)
- `link` → `link`
- `description` → `description`
- `bio` → `fullDescription`
- `pdfShowcases` → `pdfShowcases`
- `year` → `date` (parse date string)
- `image` → `image`
- `overlayText` → `overlayText`
- `itemBadge` → `itemBadge`
- `countViews` → `countViews`
- Generate `slug` from `name` (slugify)
- Generate `id` as UUID

---

### 5. Gallery Data Mapping (gallery-database.js → GalleryItem Model)

**Decision**: Map gallery-database.js fields directly to GalleryItem model.

**Rationale**:
- GalleryItem model designed for this data structure
- Direct field mapping with minimal transformation
- Handle video URLs, images, and HTML overlays

**Alternatives Considered**:
- Store as JSON in Portfolio: Rejected - GalleryItem model exists for this purpose
- Create separate gallery table: Already exists (GalleryItem model)

**Implementation Details**:
- `name` → `name`
- `rating` → `rating`
- `category` → `category`
- `itemType` → `itemType`
- `company` → `company`
- `videoUrl` → `videoUrl`
- `overlay` → `overlay`
- `filesLink` → `filesLink` (comma-separated)
- `pdfEmbed` → `pdfEmbed`
- `youtubePic` → `youtubePic`
- `mainImg` → `mainImg`
- `pills` → `pills`
- `image` → `image`
- `joinedGallery` → `joinedGallery` (comma-separated)
- `joinedFiles` → `joinedFiles` (comma-separated)
- Generate `id` as UUID (use existing if valid)

---

### 6. Services Data Mapping (services-database.js → Service Models)

**Decision**: Parse services-database.js structure and create ServiceCategory, ServiceSubcategory, ServiceItem, and ServiceTranslation records.

**Rationale**:
- Complex hierarchical structure requires careful parsing
- Translations dictionary needs to be extracted and stored
- Service items organized by category and subcategory

**Alternatives Considered**:
- Flat structure: Rejected - loses hierarchy, harder to query
- Single table with JSON: Rejected - breaks normalization, harder to query

**Implementation Details**:
- Parse `translations` object to create ServiceTranslation records
- Parse service categories structure to create ServiceCategory records
- Parse subcategories to create ServiceSubcategory records
- Parse service items to create ServiceItem records
- Link items to subcategories, subcategories to categories
- Store translations linked to categories and items
- Handle client type mappings and multipliers

---

### 7. Categories Enhanced Data Mapping (categories-enhanced.js → ServiceCategory)

**Decision**: Merge categories-enhanced.js metadata into existing ServiceCategory records.

**Rationale**:
- Categories-enhanced.js provides additional metadata (descriptions, images)
- Should enhance existing categories, not create duplicates
- Use slug or name matching to link records

**Alternatives Considered**:
- Separate model: Rejected - metadata belongs with categories
- Ignore enhanced data: Rejected - loses valuable metadata

**Implementation Details**:
- Match categories by slug or name
- Update ServiceCategory records with:
  - `description` from enhanced data
  - `coverImg` from enhanced data
  - `randomImages` from enhanced data
  - `image` from enhanced data
- Use upsert to handle existing vs new categories

---

### 8. Admin Panel Architecture

**Decision**: Create React-based admin panel with protected routes, using existing Express backend API.

**Rationale**:
- Reuse existing authentication system (JWT)
- React components for admin UI (follows component-first architecture)
- Express backend already has CRUD operations for content
- Single-page application for better UX

**Alternatives Considered**:
- Separate admin application: Rejected - unnecessary complexity, harder to maintain
- Server-rendered admin: Rejected - React SPA provides better UX, matches frontend stack
- Third-party admin panel: Rejected - need custom fields and workflows

**Implementation Details**:
- Admin route: `/admin` (protected, requires authentication + admin role)
- Admin dashboard component showing statistics
- Separate manager components for each content type (Portfolio, Blog, Shop, Gallery, Services)
- Reuse existing API endpoints, add admin-specific endpoints if needed
- Form components for create/edit operations
- List/table components for viewing and managing items
- Image upload handling (URL-based, not file upload in this phase)

---

### 9. Admin Authentication and Authorization

**Decision**: Use existing JWT authentication, add admin role check to User model.

**Rationale**:
- Reuse existing authentication infrastructure
- Simple role-based access control
- JWT tokens already contain user info

**Alternatives Considered**:
- Separate admin authentication: Rejected - unnecessary complexity
- No authentication: Rejected - security risk
- Complex RBAC system: Rejected - overkill for 1-5 admins

**Implementation Details**:
- Add `role` field to User model (default: 'user', admin: 'admin')
- Middleware to check admin role on admin routes
- Frontend checks admin role before showing admin panel
- Admin users can be created via seed script or manually in database

---

### 10. Data Import Performance and Error Handling

**Decision**: Implement batch processing with progress logging and error recovery.

**Rationale**:
- Large datasets (1000+ items) need efficient processing
- Errors should not stop entire import
- Progress feedback important for long-running imports
- Ability to resume from failures

**Alternatives Considered**:
- Single transaction: Rejected - too slow, all-or-nothing risk
- No error handling: Rejected - one bad record stops everything
- Sequential processing: Rejected - too slow for large datasets

**Implementation Details**:
- Process in batches of 100-500 items
- Use Prisma transactions per batch (not entire import)
- Log progress (e.g., "Processing 500/1000 items")
- Continue on individual item errors, log errors for review
- Validate data before import (check required fields, types)
- Provide summary report after import (successful, failed, skipped)

---

## Technology Stack Summary

- **Database**: Supabase PostgreSQL (cloud-hosted)
- **ORM**: Prisma with @prisma/adapter-pg
- **Backend**: Express.js (existing), TypeScript
- **Frontend**: React, TypeScript, Tailwind CSS
- **Authentication**: JWT (existing system)
- **Data Import**: TypeScript seed scripts with Prisma
- **Admin Panel**: React components with protected routes

## Integration Points

- **Supabase**: Connection via Prisma, migrations via Prisma CLI
- **Existing API**: Extend with admin endpoints, reuse existing CRUD operations
- **Frontend**: Add admin panel routes and components
- **Data Sources**: Parse JavaScript files from guidelines folder
- **Prisma Schema**: Update connection string, no schema changes needed
- **Authentication**: Extend User model with role field, add admin middleware

## Security Considerations

- Supabase connection strings stored in environment variables (never committed)
- Admin routes protected with JWT authentication + role check
- Input validation on all admin operations (reuse existing Zod schemas)
- Rate limiting on admin endpoints (prevent abuse)
- Audit logging for admin actions (future enhancement)

## Performance Considerations

- Connection pooling via Supabase pooler URL
- Batch processing for data imports (100-500 items per batch)
- Database indexes already defined in Prisma schema
- Admin panel uses code splitting for route-based components
- Lazy loading for large lists in admin panel

## Migration Strategy

1. **Setup Phase**: Create Supabase project, get connection strings
2. **Schema Migration**: Update Prisma datasource, run migrations to Supabase
3. **Data Import**: Run seed scripts to import data from guidelines
4. **Verification**: Test all endpoints work with Supabase
5. **Admin Panel**: Build admin UI components and routes
6. **Testing**: Test all CRUD operations, data display, admin access
7. **Deployment**: Update production environment variables, deploy
