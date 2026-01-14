// Blog API utilities for view and like counts

const API_BASE = '/api/blog';

/**
 * Increment view count for a blog post
 */
export async function incrementViewCount(slug: string): Promise<void> {
  try {
    const response = await fetch(`${API_BASE}/view/${slug}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return;
  } catch (error) {
    console.warn('Error incrementing view count:', error);
    // View count increment is not critical, so we just log the error
  }
}

/**
 * Increment like count for a blog post
 */
export async function incrementLikeCount(slug: string): Promise<number> {
  try {
    const response = await fetch(`${API_BASE}/like/${slug}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json() as { likeCount?: number };
    return data.likeCount || 0;
  } catch (error) {
    console.error('Error incrementing like count:', error);
    throw error; // Re-throw so component can handle it
  }
}
