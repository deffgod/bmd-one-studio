# Feature Specification: Supabase Database Migration and Admin Panel

**Feature Branch**: `002-supabase-database-migration`  
**Created**: 2025-01-27  
**Status**: Draft  
**Input**: User description: "установи Supabase, сделай выгрузку Prisma поправь базу данных и сделай так чтобы работало портфолио блог и магазин и админка. Базы данных отсюда - @guidelines"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Supabase Database Setup and Migration (Priority: P1)

A developer needs to migrate the existing PostgreSQL database to Supabase and ensure all Prisma schema models are properly exported and configured. This enables cloud-hosted database management with Supabase features while maintaining compatibility with existing Prisma-based code.

**Why this priority**: Database migration is foundational - all other features depend on a properly configured and accessible database. Without this, portfolio, blog, shop, and admin features cannot function.

**Independent Test**: A developer can connect to Supabase, run Prisma migrations, verify all tables exist with correct schema, and execute basic queries. This can be tested independently by setting up Supabase project, configuring connection, and validating database structure.

**Acceptance Scenarios**:

1. **Given** a Supabase project is created, **When** Prisma schema is exported and migrations are run, **Then** all tables from schema are created in Supabase with correct structure
2. **Given** existing data in guidelines folder, **When** seed scripts are executed, **Then** data from cases-database.js, gallery-database.js, services-database.js, and categories-enhanced.js is imported into Supabase
3. **Given** database connection is configured, **When** application queries database, **Then** all operations succeed with Supabase connection string
4. **Given** Prisma client is generated, **When** application uses Prisma models, **Then** all models work correctly with Supabase database
5. **Given** database schema changes are needed, **When** Prisma migrations are created and applied, **Then** changes are reflected in Supabase without data loss

---

### User Story 2 - Portfolio Data Import and Functionality (Priority: P1)

Portfolio items from cases-database.js need to be imported into Supabase and displayed through the application. Users should be able to view portfolio items, filter by category, and see related case studies.

**Why this priority**: Portfolio is a core section of the application. Users expect to see portfolio items with all metadata including ratings, services, galleries, and related cases.

**Independent Test**: Portfolio items from cases-database.js are imported, displayed in the application, filterable by category, and show all metadata (rating, bio, PDF showcases, overlay text, badges). This can be tested independently by importing data and verifying display functionality.

**Acceptance Scenarios**:

1. **Given** cases-database.js contains portfolio data, **When** seed script runs, **Then** all portfolio items are imported with correct fields (name, company, rating, services, categories, links, descriptions, images, overlays, badges)
2. **Given** portfolio items exist in database, **When** user views portfolio page, **Then** items are displayed with filtering by category and sorting by rating/views
3. **Given** a portfolio item has related cases, **When** user views item details, **Then** related cases are displayed with navigation
4. **Given** portfolio items have galleries, **When** user views item, **Then** gallery images are displayed correctly
5. **Given** portfolio items have PDF showcases, **When** user views item, **Then** PDF is embedded and viewable

---

### User Story 3 - Blog Functionality with Data (Priority: P1)

Blog posts need to be managed and displayed through the application. Users should be able to view blog posts, see view/like counts, and filter by tags or author.

**Why this priority**: Blog is a core content section. Users expect to read articles with proper metadata, tracking, and filtering capabilities.

**Independent Test**: Blog posts can be created, retrieved, updated, and displayed with view/like tracking. This can be tested independently by managing blog content and verifying display functionality.

**Acceptance Scenarios**:

1. **Given** blog posts exist in database, **When** user views blog list, **Then** posts are displayed with pagination, filtering by tags/author/date, and sorted by date
2. **Given** a user views a blog post, **When** post page loads, **Then** view count increments automatically
3. **Given** an authenticated user, **When** they like a blog post, **Then** like count increments and user cannot like again
4. **Given** blog posts have featured images, **When** user views post, **Then** image is displayed correctly
5. **Given** blog posts have tags, **When** user filters by tag, **Then** only posts with that tag are shown

---

### User Story 4 - Shop/Service Catalog Functionality (Priority: P1)

Service categories, subcategories, and items from services-database.js and categories-enhanced.js need to be imported and displayed. Users should be able to browse services, see pricing, and understand service structure.

**Why this priority**: Shop/services is a core section. Users need to browse available services with proper categorization, pricing, and translations.

**Independent Test**: Service categories, subcategories, and items are imported from guidelines, displayed in the application with proper hierarchy, pricing, and translations. This can be tested independently by importing data and verifying catalog display.

**Acceptance Scenarios**:

1. **Given** services-database.js contains service data, **When** seed script runs, **Then** all service categories, subcategories, items, and translations are imported correctly
2. **Given** categories-enhanced.js contains category metadata, **When** seed script runs, **Then** category descriptions, cover images, and metadata are imported
3. **Given** service categories exist, **When** user views shop/services page, **Then** categories are displayed with proper hierarchy and filtering
4. **Given** service items have pricing, **When** user views service, **Then** pricing information is displayed with client type multipliers
5. **Given** services have translations, **When** user switches language, **Then** service names and descriptions are displayed in selected language

---

### User Story 5 - Gallery Content Display (Priority: P2)

Gallery items from gallery-database.js need to be imported and displayed. Users should be able to view video content, images, and media items organized by category and type.

**Why this priority**: Gallery showcases work samples. Important for demonstrating capabilities but lower priority than core portfolio/blog/shop functionality.

**Independent Test**: Gallery items are imported from gallery-database.js, displayed with proper categorization, video embeds work, and images are viewable. This can be tested independently by importing gallery data and verifying display.

**Acceptance Scenarios**:

1. **Given** gallery-database.js contains gallery data, **When** seed script runs, **Then** all gallery items are imported with videos, images, overlays, and metadata
2. **Given** gallery items exist, **When** user views gallery, **Then** items are displayed organized by category and item type
3. **Given** a gallery item has video URL, **When** user views item, **Then** video is embedded and playable
4. **Given** gallery items have overlays, **When** user views item, **Then** HTML overlays are rendered correctly
5. **Given** gallery items have multiple files, **When** user views item, **Then** all files are accessible and downloadable

---

### User Story 6 - Admin Panel for Content Management (Priority: P1)

Administrators need an interface to manage portfolio items, blog posts, shop items, gallery content, and service categories. This enables content management without direct database access.

**Why this priority**: Admin panel is essential for ongoing content management. Without it, all content updates require database access or code changes.

**Independent Test**: An authenticated admin user can access admin panel, view all content types, create/edit/delete items, and see management statistics. This can be tested independently by authenticating as admin and performing CRUD operations.

**Acceptance Scenarios**:

1. **Given** an authenticated admin user, **When** they access admin panel, **Then** dashboard shows content statistics and quick access to all sections
2. **Given** an admin user, **When** they create/edit portfolio item, **Then** all fields can be managed including images, galleries, PDFs, overlays, and badges
3. **Given** an admin user, **When** they create/edit blog post, **Then** content, tags, featured images, and metadata can be managed
4. **Given** an admin user, **When** they manage shop/services, **Then** categories, subcategories, items, pricing, and translations can be managed
5. **Given** an admin user, **When** they manage gallery items, **When** videos, images, overlays, and metadata can be managed
6. **Given** an admin user, **When** they view analytics, **Then** view counts, like counts, and usage statistics are displayed

---

### Edge Cases

- What happens when Supabase connection fails during migration?
- How does system handle duplicate data during import from guidelines?
- What happens when Prisma schema and Supabase schema are out of sync?
- How does system handle missing required fields in imported data?
- What happens when image/video URLs in imported data are broken?
- How does system handle large data imports (thousands of items)?
- What happens when admin tries to delete content that has relationships?
- How does system handle concurrent admin edits to the same item?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST connect to Supabase PostgreSQL database using connection string from environment variables
- **FR-002**: System MUST export Prisma schema and apply all migrations to Supabase database
- **FR-003**: System MUST import portfolio items from cases-database.js into Portfolio table with all fields (name, company, rating, services, categories, links, descriptions, images, overlays, badges, PDF showcases)
- **FR-004**: System MUST import gallery items from gallery-database.js into GalleryItem table with videos, images, overlays, and metadata
- **FR-005**: System MUST import service categories, subcategories, and items from services-database.js into ServiceCategory, ServiceSubcategory, and ServiceItem tables
- **FR-006**: System MUST import category metadata from categories-enhanced.js into ServiceCategory table (descriptions, cover images, random images)
- **FR-007**: System MUST import service translations from services-database.js into ServiceTranslation table
- **FR-008**: System MUST import service category mappings and client type multipliers
- **FR-009**: Portfolio section MUST display items with filtering by category, sorting by rating/views, and related cases navigation
- **FR-010**: Blog section MUST display posts with pagination, filtering by tags/author/date, view count tracking, and like functionality
- **FR-011**: Shop/Services section MUST display service catalog with category hierarchy, pricing information, and language translations
- **FR-012**: Gallery section MUST display items organized by category and type with video embeds and image galleries
- **FR-013**: Admin panel MUST provide authenticated access to content management for all content types
- **FR-014**: Admin panel MUST allow CRUD operations on portfolio items, blog posts, shop items, gallery items, and service categories
- **FR-015**: Admin panel MUST display content statistics and analytics (view counts, like counts, usage metrics)
- **FR-016**: System MUST handle data relationships correctly (portfolio relations, service category mappings, translations)
- **FR-017**: System MUST preserve existing user data and authentication during migration
- **FR-018**: System MUST validate imported data and handle missing or invalid fields gracefully

### Key Entities *(include if feature involves data)*

- **Supabase Database**: Cloud-hosted PostgreSQL database instance with all application tables
- **Portfolio Item**: Case study with metadata (name, company, rating, services, categories, links, descriptions, images, overlays, badges, PDF showcases, view counts)
- **Gallery Item**: Media content (videos, images, overlays, metadata, categories, item types)
- **Service Category**: Top-level service grouping with metadata (name, description, cover image, pricing)
- **Service Subcategory**: Sub-grouping within service category
- **Service Item**: Individual service offering within subcategory
- **Service Translation**: Multi-language translations for services and categories
- **Service Category Mapping**: Relationships between services and categories with client type multipliers
- **Admin User**: Authenticated user with administrative privileges for content management
- **Content Statistics**: Aggregated metrics (view counts, like counts, usage data)

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All Prisma schema models are successfully migrated to Supabase with 100% table structure match
- **SC-002**: Data import from guidelines folder completes successfully with 100% of valid records imported
- **SC-003**: Portfolio section displays all imported items with filtering and sorting working correctly
- **SC-004**: Blog section displays posts with view/like tracking functioning correctly
- **SC-005**: Shop/Services section displays complete catalog with category hierarchy and pricing information
- **SC-006**: Gallery section displays all imported items with video embeds and image galleries working
- **SC-007**: Admin panel provides full CRUD access to all content types with operations completing successfully
- **SC-008**: Database queries execute in under 500ms for standard operations (list, retrieve, filter)
- **SC-009**: Data import process completes for all data sources (cases, gallery, services, categories) in under 5 minutes
- **SC-010**: Admin users can complete content management tasks (create, edit, delete) in under 2 minutes per item
- **SC-011**: System maintains data integrity with all relationships preserved during migration
- **SC-012**: Zero data loss during migration from existing database to Supabase

## Assumptions

- Supabase project will be created and connection credentials will be provided
- Existing Prisma schema is correct and complete
- Data in guidelines folder (cases-database.js, gallery-database.js, services-database.js, categories-enhanced.js) is valid and properly formatted
- Admin authentication system is already in place (from 001-backend-auth feature)
- Image and video URLs in imported data are accessible
- Supabase supports all PostgreSQL features used in Prisma schema (arrays, JSON, text fields)
- Migration can be performed with application downtime or during low-traffic period
- Existing user accounts and authentication data will be preserved during migration

## Dependencies

- Supabase account and project setup
- Existing Prisma schema and migrations
- Express backend API (from 001-backend-auth)
- Authentication system for admin access
- Frontend components for portfolio, blog, shop, and gallery display
- Seed scripts for data import from guidelines folder

## Out of Scope

- Real-time features using Supabase Realtime
- Supabase Authentication (using existing JWT auth system)
- Supabase Storage for file uploads (using existing URL-based storage)
- Supabase Edge Functions
- Data migration from other database systems
- Backup and restore procedures
- Performance optimization beyond basic indexing
- Multi-tenant database architecture
