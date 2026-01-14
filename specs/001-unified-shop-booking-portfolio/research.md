# Research: Enhanced Works & Blog with Shop Removal

**Date**: 2025-01-27  
**Phase**: 0 - Research

## Research Questions

### 1. Shop Removal Strategy

**Question**: How should we handle the Shop removal? Should we delete files or deprecate them?

**Decision**: Delete the UnifiedShop component and remove all Shop-related navigation. Keep shop-related types in `src/types/shop.ts` in case they're needed in the future, but remove Shop section from App.tsx.

**Rationale**: Complete removal is cleaner and reduces codebase complexity. Types can be kept for potential future use without adding runtime overhead.

**Alternatives Considered**:
- Deprecation with warnings: Rejected - adds unnecessary complexity
- Conditional rendering: Rejected - no need to keep unused code

### 2. Like Counter Implementation

**Question**: How should likes be tracked without user authentication?

**Decision**: Use localStorage to track liked articles per browser. Store liked article IDs in localStorage array. Increment like count in database when user likes (optimistic update), but track user's likes locally to prevent duplicate likes.

**Rationale**: Simple, works without authentication, provides good UX. Database tracks total likes, localStorage tracks user's personal likes.

**Alternatives Considered**:
- Server-side only: Rejected - requires authentication
- Cookie-based: Rejected - more complex, similar functionality to localStorage

### 3. View Counter Implementation

**Question**: How should view counts be tracked and updated?

**Decision**: Increment view count in database when blog detail page is viewed. Use useEffect to call API endpoint (or localStorage fallback) to increment count. Debounce to prevent multiple increments from same session.

**Rationale**: Simple server-side tracking. Debouncing prevents accidental multiple counts from page refreshes.

**Alternatives Considered**:
- Client-side only: Rejected - not persistent across sessions
- Analytics integration: Out of scope for this feature

### 4. Portfolio Grid Layout

**Question**: What grid layout should be used for portfolio items?

**Decision**: Use CSS Grid with responsive columns: 4 columns desktop, 3 tablet, 2 mobile. Use masonry-style layout if items have varying heights, or uniform card heights.

**Rationale**: CSS Grid is well-supported and provides clean responsive layouts. Matches existing design patterns in the codebase.

**Alternatives Considered**:
- Flexbox: Rejected - Grid is better for multi-column layouts
- Third-party masonry library: Rejected - adds dependency, CSS Grid is sufficient

### 5. Image Optimization Strategy

**Question**: How should blog and portfolio images be optimized?

**Decision**: Use lazy loading with `loading="lazy"` attribute. Images should be served at appropriate sizes (use srcset if needed). Placeholder images for missing featured images.

**Rationale**: Native lazy loading is well-supported and requires no additional dependencies. Matches existing patterns.

**Alternatives Considered**:
- Image CDN: Out of scope - can be added later
- WebP conversion: Out of scope - can be added later

### 6. Database Migration Strategy

**Question**: How should we add viewCount and likeCount to Blog model?

**Decision**: Create Prisma migration to add both fields as Int with default 0. Use `prisma migrate dev` to create and apply migration.

**Rationale**: Standard Prisma workflow. Default values ensure existing records have 0 counts.

**Alternatives Considered**:
- db push: Rejected - migrations are preferred for production
- Manual SQL: Rejected - Prisma migrations are safer

## Technology Decisions

### Frontend
- **React 18.3.1**: Already in use, no changes needed
- **Tailwind CSS**: Already in use for styling
- **TypeScript**: Already in use for type safety

### Backend/Database
- **Prisma**: Already in use for database management
- **PostgreSQL**: Already in use for data storage
- **localStorage**: For client-side like tracking

### State Management
- **React useState/useEffect**: For component state and side effects
- **localStorage**: For persisting user's liked articles

## Integration Points

1. **Portfolio Data**: Fetch from Prisma Portfolio model (already seeded from cases-database.js)
2. **Blog Data**: Fetch from Prisma Blog model (needs migration for viewCount/likeCount)
3. **Like Tracking**: localStorage for user's likes, database for total counts
4. **View Tracking**: Database increment on blog detail view

## Performance Considerations

- Lazy load images to reduce initial bundle size
- Debounce view count increments to prevent excessive database writes
- Use React.memo for BlogCard if rendering many items
- Optimize portfolio grid rendering with useMemo for filtered items

## Security Considerations

- Like counts are client-side only (no authentication) - acceptable for this use case
- View counts are server-side - prevents manipulation
- No sensitive data in localStorage (only liked article IDs)
