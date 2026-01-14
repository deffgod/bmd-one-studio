# Admin Panel Setup Guide

## What Was Implemented

### 1. Database Schema Updates
- ✅ Added `role` field to User model (default: 'user', can be 'admin')
- ✅ Added index on `role` field for efficient queries

### 2. Backend Implementation
- ✅ Admin middleware (`src/backend/middleware/admin.ts`) - checks user role
- ✅ Admin service (`src/backend/services/admin.service.ts`) - dashboard statistics
- ✅ Admin controller (`src/backend/controllers/admin.controller.ts`) - request handlers
- ✅ Admin routes (`src/backend/routes/admin.routes.ts`) - `/api/admin/*` endpoints
- ✅ Integrated admin routes into Express app

### 3. Frontend Implementation
- ✅ Admin dashboard component (`src/app/components/admin/AdminDashboard.tsx`)
- ✅ Admin panel component (`src/app/components/admin/AdminPanel.tsx`)
- ✅ Added admin section to App.tsx

## Next Steps

### 1. Run Migration
```bash
# Generate Prisma client with new role field
npm run prisma:generate

# Create and apply migration
npm run prisma:migrate -- --name add_user_role

# Or if using db push (development)
npm run prisma:push
```

### 2. Create Admin User

**Option A: Via Database (Prisma Studio)**
```bash
npm run prisma:studio
# Navigate to users table
# Create new user or update existing user
# Set role = 'admin'
```

**Option B: Via API then Update Role**
```bash
# Register user via POST /api/auth/register
# Then update role in database:
# UPDATE users SET role = 'admin' WHERE email = 'admin@example.com';
```

**Option C: Via Seed Script**
Add to `prisma/seed.ts`:
```typescript
await prisma.user.upsert({
  where: { email: 'admin@example.com' },
  update: { role: 'admin' },
  create: {
    email: 'admin@example.com',
    passwordHash: await hashPassword('your-password'),
    role: 'admin',
  },
});
```

### 3. Access Admin Panel

**Option A: Direct URL**
Navigate to admin section in App.tsx. You'll need to add a navigation button or access it directly by setting `activeSection` to 'admin'.

**Option B: Add Navigation Button**
Add to App.tsx navigation:
```tsx
<NavigationButton
  icon={<AdminIcon />} // Create or use existing icon
  title="Admin"
  description="Content management"
  isActive={activeSection === 'admin'}
  onClick={() => setActiveSection('admin')}
/>
```

**Option C: Conditional Display**
Show admin button only for admin users:
```tsx
{userRole === 'admin' && (
  <NavigationButton ... />
)}
```

### 4. Authentication

The admin panel requires:
1. Valid JWT token (stored in localStorage as 'authToken')
2. User with `role='admin'` in database

To get token:
```bash
# Login via POST /api/auth/login
# Store token in localStorage
localStorage.setItem('authToken', token);
```

## API Endpoints

### Admin Dashboard
- `GET /api/admin/dashboard` - Get dashboard statistics

### Admin Portfolio
- `GET /api/admin/portfolio` - List portfolio items (with pagination)
- `GET /api/admin/portfolio/:id` - Get portfolio item for editing

### Admin Blog
- `GET /api/admin/blog` - List blog posts (with pagination)
- `GET /api/admin/blog/:slug` - Get blog post for editing

All endpoints require:
- `Authorization: Bearer <token>` header
- User with `role='admin'`

## Testing

1. **Create admin user** (see above)
2. **Login and get token**
3. **Set token in localStorage**: `localStorage.setItem('authToken', 'your-token')`
4. **Navigate to admin panel** (set activeSection to 'admin' or add navigation)
5. **Verify dashboard loads** with statistics

## Future Enhancements

- [ ] Portfolio CRUD operations (create, update, delete)
- [ ] Blog CRUD operations
- [ ] Gallery management
- [ ] Services management
- [ ] Image upload functionality
- [ ] Bulk operations
- [ ] Search and filtering in admin lists
- [ ] Activity log/audit trail
