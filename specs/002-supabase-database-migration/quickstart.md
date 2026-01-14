# Quickstart: Supabase Database Migration and Admin Panel

**Date**: 2025-01-27  
**Feature**: 002-supabase-database-migration

## Prerequisites

- Supabase account and project created
- Supabase connection strings (DATABASE_URL and DIRECT_URL)
- Node.js 18+ installed
- npm or yarn package manager
- Existing Prisma schema and migrations

## Setup Steps

### 1. Install Supabase Connection

```bash
# Supabase connection is via PostgreSQL, no additional packages needed
# Prisma adapter already installed (@prisma/adapter-pg)
```

### 2. Configure Environment Variables

Create or update `.env` file:

```env
# Supabase Connection (from Supabase project settings)
DATABASE_URL="postgresql://postgres:[PASSWORD]@[PROJECT-REF].supabase.co:5432/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres:[PASSWORD]@[PROJECT-REF].supabase.co:5432/postgres"

# Existing environment variables
NODE_ENV=development
JWT_SECRET=your-jwt-secret
```

**Note**: 
- `DATABASE_URL` uses connection pooling (pgbouncer=true) for queries
- `DIRECT_URL` is for migrations (no pooling)

### 3. Update Prisma Schema

Update `prisma/schema.prisma` datasource:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}
```

### 4. Add User Role Field

Update `prisma/schema.prisma` User model:

```prisma
model User {
  // ... existing fields ...
  role          String   @default("user") // Add this line
  // ... rest of model ...
  
  @@index([role]) // Add this index
}
```

### 5. Run Migrations

```bash
# Generate Prisma client
npm run prisma:generate

# Apply migrations to Supabase
npm run prisma:migrate deploy

# Or if using dev migrations
npx prisma migrate dev --name add_user_role
```

### 6. Verify Connection

```bash
# Open Prisma Studio (connects to Supabase)
npx prisma studio

# Or test connection with a simple query
npx prisma db execute --stdin
# Then type: SELECT 1;
```

### 7. Import Data from Guidelines

```bash
# Run all seed scripts
npm run prisma:db:seed

# Or run individual seed scripts
npx tsx prisma/seed-cases.ts
npx tsx prisma/seed-gallery.ts
npx tsx prisma/seed-services.ts
npx tsx prisma/seed-enhanced-categories.ts
npx tsx prisma/seed-translations.ts
```

### 8. Create Admin User

```bash
# Option 1: Via seed script (add to prisma/seed.ts)
# Option 2: Via Prisma Studio
# Option 3: Via API (POST /api/auth/register, then update role in database)
```

In Prisma Studio or database:
```sql
UPDATE users SET role = 'admin' WHERE email = 'admin@example.com';
```

### 9. Test Admin Panel

```bash
# Start development server
npm run dev

# Navigate to admin panel
# http://localhost:5173/admin

# Login with admin credentials
# Access admin dashboard and content managers
```

## Verification Checklist

- [ ] Supabase connection successful (Prisma Studio opens)
- [ ] All tables created in Supabase (check Supabase dashboard)
- [ ] Portfolio data imported (check portfolios table)
- [ ] Gallery data imported (check gallery_items table)
- [ ] Services data imported (check service_categories, service_subcategories, service_items)
- [ ] Categories enhanced data imported (check service_categories have descriptions/images)
- [ ] Admin user created with role='admin'
- [ ] Admin panel accessible at /admin route
- [ ] Can view portfolio items in admin panel
- [ ] Can create/edit portfolio item in admin panel
- [ ] Can view blog posts in admin panel
- [ ] Can create/edit blog post in admin panel
- [ ] API endpoints work with Supabase (test portfolio, blog endpoints)

## Troubleshooting

### Connection Issues

**Error**: "Can't reach database server"
- Check DATABASE_URL and DIRECT_URL are correct
- Verify Supabase project is active
- Check network firewall settings

**Error**: "Connection pool timeout"
- Use DIRECT_URL for migrations
- Check Supabase connection limits
- Reduce batch size in seed scripts

### Migration Issues

**Error**: "Migration failed"
- Check Prisma schema syntax
- Verify Supabase supports all PostgreSQL features used
- Check migration history in Supabase

### Data Import Issues

**Error**: "Invalid data format"
- Check JavaScript files in guidelines folder are valid
- Verify field mappings in seed scripts
- Check for missing required fields

**Error**: "Duplicate key violation"
- Seed scripts use upsert, should handle duplicates
- Check unique constraints in Prisma schema
- Verify slug generation is unique

### Admin Panel Issues

**Error**: "Unauthorized"
- Verify user has role='admin' in database
- Check JWT token includes user info
- Verify admin middleware is working

**Error**: "Cannot read properties"
- Check API endpoints return correct data format
- Verify frontend components handle API responses
- Check browser console for errors

## Next Steps

1. **Test All Functionality**: Verify portfolio, blog, shop, gallery display correctly
2. **Performance Testing**: Check query times meet < 500ms requirement
3. **Admin Operations**: Test all CRUD operations in admin panel
4. **Data Validation**: Verify imported data is correct and complete
5. **Production Deployment**: Update production environment variables

## Rollback Plan

If migration fails:

1. **Keep Old Database**: Don't delete old database until migration verified
2. **Environment Variables**: Can switch back to old DATABASE_URL
3. **Prisma Schema**: Revert datasource URL to old database
4. **Data Export**: Export data from Supabase if needed
5. **Re-run Migrations**: Fix issues and re-run migration

## Support Resources

- Supabase Documentation: https://supabase.com/docs
- Prisma Documentation: https://www.prisma.io/docs
- Prisma + Supabase Guide: https://www.prisma.io/docs/guides/database/supabase
