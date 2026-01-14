# Component Interface Contracts

**Date**: 2025-01-27  
**Phase**: 1 - Design & Contracts

## PortfolioGrid Component

### Props Interface

```typescript
interface PortfolioGridProps {
  items: PortfolioItem[];
  onItemClick?: (slug: string) => void;
  filterByCategory?: string | null;
}
```

### State Management

```typescript
// Internal state (if filtering)
const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
```

### Data Requirements

- Portfolio items from Prisma `Portfolio` model
- Sorted by `rating` or `date`
- Filtered by `category` or `tags`

### Behavior Contracts

- **Grid Layout**: Must display items in responsive grid (4 cols desktop, 3 tablet, 2 mobile)
- **Hover Effects**: Must show hover state on cards
- **Category Filtering**: Must filter items when `filterByCategory` provided
- **Click Handling**: Must call `onItemClick` with slug when item clicked
- **Image Loading**: Must use lazy loading for portfolio images

## BlogCard Component

### Props Interface

```typescript
interface BlogCardProps {
  post: BlogPost;
  onClick?: (slug: string) => void;
  showImage?: boolean; // Default: true
  onLike?: (slug: string) => void; // NEW: Like handler
}
```

### State Management

```typescript
// Internal state
const [isLiked, setIsLiked] = useState<boolean>(false);
const [likeCount, setLikeCount] = useState<number>(post.likeCount);
```

### Data Requirements

- Blog post from Prisma `Blog` model
- `featuredImage` field must be populated (optional)
- `tags` array must be populated
- `viewCount` and `likeCount` from database

### Behavior Contracts

- **Image Display**: Must show `featuredImage` if available and `showImage === true`
- **Image Loading**: Must use lazy loading (`loading="lazy"`)
- **Fallback**: Must show placeholder if image missing or fails to load
- **Tags Display**: Must display tags as chips/badges
- **View Count**: Must display view count with icon
- **Like Count**: Must display like count with icon
- **Like Interaction**: Must call `onLike` when like button clicked, update local state optimistically
- **Click Handling**: Must call `onClick` with slug when card clicked

## BlogDetail Component

### Props Interface

```typescript
interface BlogDetailProps {
  post: BlogPost;
  onBack?: () => void;
  onLike?: (slug: string) => void; // NEW: Like handler
}
```

### State Management

```typescript
// Internal state
const [isLiked, setIsLiked] = useState<boolean>(false);
const [likeCount, setLikeCount] = useState<number>(post.likeCount);
const [viewCount, setViewCount] = useState<number>(post.viewCount);
```

### Data Requirements

- Blog post from Prisma `Blog` model
- `featuredImage` field must be populated (optional)
- `tags` array must be populated
- `viewCount` and `likeCount` from database

### Behavior Contracts

- **Image Display**: Must show `featuredImage` if available
- **Image Loading**: Must use lazy loading (`loading="lazy"`)
- **Fallback**: Must show placeholder if image missing
- **Tags Display**: Must display tags as chips/badges
- **View Count**: Must display and increment view count on mount (debounced)
- **Like Count**: Must display like count with interactive like button
- **Like Interaction**: Must call `onLike` when like button clicked, update local state optimistically
- **Back Navigation**: Must call `onBack` when back button clicked

## Data Type Contracts

### BlogPost

```typescript
interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  tags: string[];
  readTime: number;
  featuredImage?: string;
  viewCount: number; // NEW
  likeCount: number; // NEW
}
```

### PortfolioItem

```typescript
interface PortfolioItem {
  id: string;
  title: string;
  slug: string;
  image: string;
  description: string;
  fullDescription: string;
  category: string;
  tags: string[];
  date: string;
  client?: string;
  services?: string[];
  gallery?: string[];
  link?: string;
  rating?: number;
  bio?: string;
  pdfShowcases?: string;
  overlayText?: string;
  itemBadge?: string;
  countViews?: number;
  company?: string;
}
```

## Error Handling Contracts

### PortfolioGrid
- **Missing Items**: Show empty state message
- **Image Load Errors**: Show placeholder image
- **Filter Errors**: Reset filter, show error

### BlogCard
- **Image Load Errors**: Show placeholder, log error
- **Missing Data**: Show default values or skip rendering
- **Like Errors**: Show error message, revert optimistic update

### BlogDetail
- **Image Load Errors**: Show placeholder, log error
- **View Count Errors**: Log error, continue without incrementing
- **Like Errors**: Show error message, revert optimistic update
- **Missing Data**: Show default values or redirect to list

## Performance Contracts

- **Initial Render**: < 500ms for component mount
- **Filter Updates**: < 100ms for category filter change
- **Image Loading**: Lazy load, show placeholder immediately
- **Grid Rendering**: Efficient rendering for 50-100 items
- **Like Updates**: Optimistic UI update, then sync with server
- **View Count Updates**: Debounced to prevent excessive database writes
