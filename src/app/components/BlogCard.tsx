import { useState, useEffect } from 'react';
import type { BlogPost } from '@/data/database';
import { isArticleLiked } from '@/lib/like-storage';

interface BlogCardProps {
  post: BlogPost;
  onClick?: (slug: string) => void;
  showImage?: boolean;
  onLike?: (slug: string) => void;
}

export function BlogCard({ post, onClick, showImage = true, onLike }: BlogCardProps) {
  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [likeCount, setLikeCount] = useState<number>(post.likeCount || 0);

  // Check if article is liked on mount
  useEffect(() => {
    setIsLiked(isArticleLiked(post.id));
  }, [post.id]);

  const handleLikeClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click
    if (onLike) {
      onLike(post.slug);
      // Optimistic update
      const newLiked = !isLiked;
      setIsLiked(newLiked);
      setLikeCount((prev) => newLiked ? prev + 1 : prev - 1);
    }
  };

  return (
    <article
      onClick={() => onClick?.(post.slug)}
      className="bg-black rounded-[8px] p-[20px] border border-[#3d3d3d] hover:border-[#fff200] transition-all duration-300 cursor-pointer group"
    >
      {/* Featured Image */}
      {showImage && post.featuredImage && (
        <div className="aspect-[16/9] bg-[#3d3d3d] rounded-[8px] mb-[16px] overflow-hidden">
          <img
            src={post.featuredImage}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
            onError={(e) => {
              // Fallback to placeholder on error
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const placeholder = target.parentElement;
              if (placeholder) {
                placeholder.innerHTML = '<div class="w-full h-full flex items-center justify-center text-[#fff200] text-4xl">📝</div>';
              }
            }}
          />
        </div>
      )}

      {/* Title */}
      <h3 className="text-[20px] font-['Inter_Tight',sans-serif] font-semibold text-white mb-[8px] group-hover:text-[#fff200] transition-colors duration-300">
        {post.title}
      </h3>

      {/* Meta Information */}
      <div className="flex flex-wrap items-center gap-[12px] mb-[12px] text-[12px] font-['Inter_Tight',sans-serif] text-[rgba(255,255,255,0.6)]">
        <span>{new Date(post.date).toLocaleDateString('ru-RU', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        {post.readTime && (
          <>
            <span>•</span>
            <span>{post.readTime} мин</span>
          </>
        )}
        {post.viewCount !== undefined && (
          <>
            <span>•</span>
            <span className="flex items-center gap-[4px]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              {post.viewCount}
            </span>
          </>
        )}
      </div>

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <div className="mb-[12px] flex flex-wrap gap-[6px]">
          {post.tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="px-[8px] py-[2px] bg-[#3d3d3d] rounded-[4px] text-[11px] font-['Inter_Tight',sans-serif] text-white"
            >
              {tag}
            </span>
          ))}
          {post.tags.length > 3 && (
            <span className="px-[8px] py-[2px] bg-[#3d3d3d] rounded-[4px] text-[11px] font-['Inter_Tight',sans-serif] text-white">
              +{post.tags.length - 3}
            </span>
          )}
        </div>
      )}

      {/* Excerpt */}
      <p className="text-[14px] font-['Inter_Tight',sans-serif] text-[rgba(255,255,255,0.8)] leading-[1.6] mb-[12px] line-clamp-2">
        {post.excerpt}
      </p>

      {/* Like Button and Count */}
      <div className="flex items-center justify-between pt-[12px] border-t border-[#3d3d3d]">
        <button
          onClick={handleLikeClick}
          className={`flex items-center gap-[6px] px-[12px] py-[6px] rounded-[6px] transition-all duration-300 ${
            isLiked
              ? 'bg-[#fff200] text-black'
              : 'bg-[#3d3d3d] text-white hover:bg-[#4d4d4d]'
          }`}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={isLiked ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          <span className="text-[12px] font-medium">{likeCount}</span>
        </button>
      </div>
    </article>
  );
}
