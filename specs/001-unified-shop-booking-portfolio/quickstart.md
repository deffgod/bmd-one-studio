# Quickstart: Enhanced Works & Blog with Shop Removal

**Date**: 2025-01-27  
**Phase**: 1 - Design & Contracts

## Prerequisites

- Node.js 20.x installed
- PostgreSQL database configured
- Prisma CLI installed (`npm install -g prisma` or via project dependencies)
- Git repository cloned

## Setup Steps

### 1. Database Migration

```bash
# Apply migration to add viewCount and likeCount to Blog model
npm run prisma:migrate -- --name add_blog_metrics

# Generate Prisma Client
npm run prisma:generate
```

### 2. Verify Database Schema

```bash
# Open Prisma Studio to verify Blog model has new fields
npm run prisma:studio
```

Check that `Blog` model has:
- `viewCount` (Int, default 0)
- `likeCount` (Int, default 0)

### 3. Build and Run

```bash
# Install dependencies
npm install

# Build project
npm run build

# Run development server
npm run dev
```

## Verification Checklist

### Shop Removal ✅
- [ ] Shop navigation button removed from desktop navigation
- [ ] Shop navigation button removed from mobile navigation
- [ ] Shop section type removed from App.tsx
- [ ] UnifiedShop component removed or not imported
- [ ] No Shop-related routes active

### Portfolio Works Enhancement ✅
- [ ] All portfolio items from database displayed in Works section
- [ ] Portfolio grid is responsive (4 cols desktop, 3 tablet, 2 mobile)
- [ ] Category filtering works
- [ ] Portfolio items show images, titles, descriptions
- [ ] Clicking portfolio item navigates to detail page
- [ ] Portfolio detail page shows full information

### Blog Enhancement ✅
- [ ] Blog articles display featured images
- [ ] Blog articles show tags
- [ ] Blog articles show view count
- [ ] Blog articles show like count
- [ ] Like button is interactive
- [ ] Liking an article updates the count
- [ ] Liked articles are tracked in localStorage
- [ ] View count increments when viewing blog detail
- [ ] Images are lazy-loaded
- [ ] Missing images show placeholder

### Design Consistency ✅
- [ ] All components match black background design
- [ ] Yellow accents used consistently
- [ ] Typography matches existing design
- [ ] Spacing and layout match existing patterns
- [ ] Responsive design works on mobile, tablet, desktop

## Testing Scenarios

### Scenario 1: Browse Portfolio Works
1. Navigate to Works section
2. Verify all portfolio items are displayed
3. Filter by category
4. Click on a portfolio item
5. Verify detail page shows full information

### Scenario 2: View Blog Article
1. Navigate to Thoughts section
2. Verify blog cards show images, tags, views, likes
3. Click on a blog article
4. Verify view count increments
5. Verify detail page shows image, tags, views, likes

### Scenario 3: Like Blog Article
1. Navigate to Thoughts section
2. Click like button on a blog card
3. Verify like count increments
4. Refresh page
5. Verify like count persists and button shows as liked
6. Click like again (unlike)
7. Verify like count decrements

### Scenario 4: Responsive Design
1. Test on mobile viewport (< 768px)
2. Test on tablet viewport (768px - 1024px)
3. Test on desktop viewport (> 1024px)
4. Verify all layouts are responsive and usable

## Troubleshooting

### Blog metrics not updating
- Check Prisma migration was applied: `npm run prisma:studio`
- Check database connection in `.env`
- Check browser console for errors

### Images not loading
- Check image URLs are valid
- Check CORS settings if images are external
- Verify placeholder images work

### Likes not persisting
- Check localStorage in browser DevTools
- Verify localStorage key: `bmd-liked-articles`
- Check for localStorage quota errors

### Portfolio items not showing
- Check Prisma Portfolio model has data
- Run seed script: `npm run prisma:seed-cases`
- Check database connection

## Next Steps

After verification:
1. Run `/speckit.tasks` to generate implementation tasks
2. Begin implementation following the contracts
3. Test each component independently
4. Integrate components into App.tsx
5. Deploy to production
