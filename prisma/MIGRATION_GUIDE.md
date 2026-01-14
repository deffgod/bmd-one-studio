# Database Migration Guide

This guide walks you through migrating to the improved database structure based on the analysis of the `guidelines/` folder.

## Overview

The improved schema adds:
- **4 new models**: GalleryItem, ServiceTranslation, ServiceCategoryMapping, PortfolioRelation
- **Enhanced fields** to existing models: Portfolio, ServiceCategory, BriefQuestion, ClientType
- **New relationships** for related cases and service mappings

## Pre-Migration Checklist

- [ ] Backup your existing database
- [ ] Review the schema changes in `prisma/schema.prisma`
- [ ] Ensure all dependencies are installed (`npm install`)
- [ ] Check that your `.env` file has the correct `DATABASE_URL`

## Migration Steps

### Step 1: Review Schema Changes

Review the updated `prisma/schema.prisma` file to understand all changes:
- New models and their relationships
- Enhanced fields on existing models
- New indexes for performance

### Step 2: Create Migration

```bash
# Create a new migration
npm run prisma:migrate -- --name add_gallery_and_enhancements

# This will:
# 1. Create migration files in prisma/migrations/
# 2. Apply the migration to your database
# 3. Generate the Prisma Client
```

**Alternative (for development only):**
```bash
# Push schema directly (no migration history)
npm run prisma:push
```

### Step 3: Generate Prisma Client

```bash
npm run prisma:generate
```

This generates TypeScript types for all models including the new ones.

### Step 4: Seed New Data

Run the seed scripts in order:

```bash
# 1. Seed basic content (if not already done)
npm run prisma:seed

# 2. Seed services and briefs (if not already done)
npm run prisma:seed-services

# 3. Seed gallery items (NEW)
npm run prisma:seed-gallery

# 4. Seed cases/portfolio enhancements (NEW)
npm run prisma:seed-cases

# 5. Seed translations (NEW)
npm run prisma:seed-translations

# 6. Seed enhanced category metadata (NEW)
npm run prisma:seed-enhanced-categories

# Or run all at once:
npm run prisma:seed-all
```

### Step 5: Verify Migration

```bash
# Open Prisma Studio to verify data
npm run prisma:studio
```

Check:
- [ ] Gallery items are populated
- [ ] Portfolio items have enhanced fields (rating, views, etc.)
- [ ] Service categories have descriptions and images
- [ ] Translations are created
- [ ] All relationships work correctly

## Data Migration Notes

### Gallery Items
- Data imported from `guidelines/gallery-database.js`
- ~1000+ items expected
- HTML content (overlay, pills) stored as-is (consider extracting later)

### Portfolio/Cases
- Data merged from `guidelines/cases-database.js`
- Existing portfolios updated with new fields
- New portfolios created for cases not in database
- Related cases relationships can be set up manually or via script

### Translations
- Imported from `guidelines/services-database.js`
- Linked to categories where possible
- Can be extended to link to service items

### Enhanced Categories
- Metadata from `guidelines/categories-enhanced.js`
- Updates existing categories with descriptions and images
- Related cases can be linked via PortfolioRelation model

## Rollback (If Needed)

If you need to rollback:

```bash
# Rollback last migration
npm run prisma:migrate resolve --rolled-back <migration_name>

# Or manually revert schema.prisma and run:
npm run prisma:migrate -- --name rollback_changes
```

## Post-Migration Tasks

### 1. Update TypeScript Code

Update your code to use the new models:

```typescript
// Example: Query gallery items
import { prisma } from '@/lib/prisma'

const galleryItems = await prisma.galleryItem.findMany({
  where: { category: 'Motion' },
  orderBy: { rating: 'desc' }
})

// Example: Query portfolio with enhanced fields
const portfolio = await prisma.portfolio.findUnique({
  where: { slug: 'example' },
  include: {
    relatedCases: {
      include: { related: true }
    }
  }
})
```

### 2. Update Helper Functions

Update `src/lib/db-helpers.ts` and `src/lib/services-helpers.ts` to include:
- Gallery item queries
- Portfolio queries with new fields
- Translation lookups
- Service category mappings

### 3. Update Components

Update React components to display:
- Gallery items (video/media content)
- Portfolio ratings and views
- Enhanced category descriptions
- Related cases

## Troubleshooting

### Migration Fails

1. **Check database connection**: Verify `DATABASE_URL` in `.env`
2. **Check existing data**: Some constraints may fail if data conflicts
3. **Review migration SQL**: Check `prisma/migrations/` for generated SQL

### Seed Scripts Fail

1. **Check file paths**: Ensure `guidelines/` folder exists
2. **Check data format**: Some JS files may need format adjustments
3. **Check Prisma Client**: Run `npm run prisma:generate` first

### Type Errors

1. **Regenerate Prisma Client**: `npm run prisma:generate`
2. **Restart TypeScript server**: In VS Code, restart TS server
3. **Clear build cache**: Delete `node_modules/.prisma` if needed

## Performance Considerations

New indexes added for:
- `Portfolio.rating` and `Portfolio.countViews`
- `GalleryItem.category`, `itemType`, `company`, `rating`
- `ServiceTranslation.key`
- `ServiceCategoryMapping` composite indexes

Monitor query performance and add additional indexes if needed.

## Next Steps

1. **Set up related cases**: Create PortfolioRelation entries for related portfolios
2. **Set up service mappings**: Create ServiceCategoryMapping entries from CSV data
3. **Extract HTML content**: Consider moving HTML strings to computed fields
4. **Add validation**: Add Prisma validation rules for new fields
5. **Update API endpoints**: Add endpoints for new models

## Support

If you encounter issues:
1. Check the analysis report: `.specify/analysis/database-structure-analysis.md`
2. Review the improved schema: `.specify/analysis/improved-prisma-schema.prisma`
3. Check Prisma documentation: https://www.prisma.io/docs
