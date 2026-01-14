# Feature Specification: Enhanced Works & Blog with Shop Removal

**Feature**: 001-unified-shop-booking-portfolio  
**Date**: 2025-01-27  
**Status**: Planning

## Overview

This feature removes the Shop section, enhances the Works section with additional portfolio items from the database, and adds images, tags, view counts, and like counters to blog articles while maintaining the unified design system.

## Functional Requirements

### 1. Remove Shop Section
- **Remove Shop navigation**: Remove Shop button from navigation (desktop and mobile)
- **Remove Shop component**: Remove or deprecate UnifiedShop component
- **Update App.tsx**: Remove Shop section type and rendering logic
- **Clean up**: Remove unused shop-related imports and types if no longer needed

### 2. Enhance Works Section
- **Add portfolio items**: Import all portfolio items from `cases-database.js` via Prisma Portfolio model
- **Display in grid**: Show all portfolio works in a beautiful responsive grid layout
- **Category filtering**: Allow filtering by category/tags
- **Portfolio detail pages**: Enhanced detail view with galleries, descriptions, and related works
- **Consistent styling**: Match existing design system (black background, yellow accents)

### 3. Enhance Blog Articles (Thoughts)
- **Add featured images**: Each blog post displays a featured image
- **Add tags**: Display tags for each blog post
- **Add view counter**: Show number of views for each article
- **Add like counter**: Display and allow incrementing likes for articles
- **Image optimization**: Images should be optimized and lazy-loaded
- **Fallback handling**: Graceful fallback for missing images
- **Unified styling**: Match existing design system

## Technical Requirements

### Data Sources
- **Portfolio data**: Import from `cases-database.js` (already in Prisma Portfolio model)
- **Blog data**: Enhance existing `Blog` model with viewCount and likeCount fields

### Database Changes
- **Blog model**: Add `viewCount` (Int, default 0) and `likeCount` (Int, default 0) fields
- **Portfolio model**: Already has all necessary fields (rating, bio, gallery, etc.)

### Component Changes
- **Remove UnifiedShop component**: Delete or deprecate
- **Update App.tsx**: Remove Shop navigation and section
- **PortfolioGrid component**: Enhanced to show all portfolio items
- **BlogCard component**: Update to show images, tags, views, and likes
- **BlogDetail component**: Update to show images, tags, views, and likes with interaction

## User Stories

1. **As a user**, I want to browse all portfolio works in a beautiful grid layout
2. **As a user**, I want to see images, tags, views, and likes on blog articles
3. **As a user**, I want to like blog articles and see the count update
4. **As a user**, I want to filter portfolio works by category

## Acceptance Criteria

- [ ] Shop section is completely removed from navigation and app
- [ ] All portfolio items from database are displayed in Works section
- [ ] Portfolio grid is responsive and matches design system
- [ ] Blog articles display featured images with lazy loading
- [ ] Blog articles show tags, view count, and like count
- [ ] Like counter is interactive and updates in real-time
- [ ] All changes maintain responsive design
- [ ] Type safety is maintained throughout

## Out of Scope

- Payment processing
- User authentication for likes
- Advanced search/filtering (basic category filtering only)
- Analytics tracking for views