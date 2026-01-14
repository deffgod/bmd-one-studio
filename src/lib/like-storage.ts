// localStorage utility functions for tracking liked articles

const STORAGE_KEY = 'bmd-liked-articles';

export interface LikedArticles {
  articleIds: string[];
}

/**
 * Get all liked article IDs from localStorage
 */
export function getLikedArticles(): string[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const data: LikedArticles = JSON.parse(stored);
      return data.articleIds || [];
    }
  } catch (error) {
    console.warn('Error reading liked articles from localStorage:', error);
  }
  return [];
}

/**
 * Check if an article is liked
 */
export function isArticleLiked(articleId: string): boolean {
  const likedArticles = getLikedArticles();
  return likedArticles.includes(articleId);
}

/**
 * Add an article to liked articles
 */
export function likeArticle(articleId: string): void {
  try {
    const likedArticles = getLikedArticles();
    if (!likedArticles.includes(articleId)) {
      const updated: LikedArticles = {
        articleIds: [...likedArticles, articleId],
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    }
  } catch (error) {
    console.warn('Error saving liked article to localStorage:', error);
  }
}

/**
 * Remove an article from liked articles (unlike)
 */
export function unlikeArticle(articleId: string): void {
  try {
    const likedArticles = getLikedArticles();
    const updated: LikedArticles = {
      articleIds: likedArticles.filter((id) => id !== articleId),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.warn('Error removing liked article from localStorage:', error);
  }
}

/**
 * Toggle like status for an article
 */
export function toggleLikeArticle(articleId: string): boolean {
  const isLiked = isArticleLiked(articleId);
  if (isLiked) {
    unlikeArticle(articleId);
    return false;
  } else {
    likeArticle(articleId);
    return true;
  }
}
