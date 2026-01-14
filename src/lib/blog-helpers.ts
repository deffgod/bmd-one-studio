// Blog helper functions for fetching from API

// BlogPost type definition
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
  viewCount: number;
  likeCount: number;
}

const API_BASE = '/api/blog';

/**
 * Fetch all blog posts from API
 */
export async function getAllBlogPosts(): Promise<BlogPost[]> {
  try {
    const response = await fetch(API_BASE);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const result = await response.json() as {
      success?: boolean;
      data?: {
        posts?: Array<{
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
          viewCount: number;
          likeCount: number;
          [key: string]: unknown;
        }>;
      };
    };
    if (result.success && result.data && result.data.posts && Array.isArray(result.data.posts)) {
      return result.data.posts.map((post) => ({
        id: post.id,
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        author: post.author,
        date: post.date,
        tags: post.tags || [],
        readTime: post.readTime || 5,
        featuredImage: post.featuredImage,
        viewCount: post.viewCount || 0,
        likeCount: post.likeCount || 0,
      }));
    }
    return [];
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return [];
  }
}

/**
 * Fetch blog post by slug
 */
export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const response = await fetch(`${API_BASE}?slug=${encodeURIComponent(slug)}`);
    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const result = await response.json() as {
      success?: boolean;
      data?: {
        post?: {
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
          viewCount: number;
          likeCount: number;
          [key: string]: unknown;
        };
      };
    };
    if (result.success && result.data && result.data.post) {
      const post = result.data.post;
      return {
        id: post.id,
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        author: post.author,
        date: post.date,
        tags: post.tags || [],
        readTime: post.readTime || 5,
        featuredImage: post.featuredImage,
        viewCount: post.viewCount || 0,
        likeCount: post.likeCount || 0,
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching blog post:', error);
    return null;
  }
}
