import { useState, useEffect } from 'react';
import { BlogCard } from './BlogCard';
import { getAllBlogPosts } from '@/lib/blog-helpers';
import type { BlogPost } from '@/data/database';

interface BlogListProps {
  onItemClick?: (slug: string) => void;
  onLike?: (slug: string) => void;
}

export function BlogList({ onItemClick, onLike }: BlogListProps) {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch blog posts
  useEffect(() => {
    async function loadPosts() {
      setIsLoading(true);
      try {
        const blogPosts = await getAllBlogPosts();
        setPosts(blogPosts);
      } catch (error) {
        console.error('Error loading blog posts:', error);
      } finally {
        setIsLoading(false);
      }
    }
    loadPosts();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-white text-lg">Loading blog posts...</p>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <p className="text-white text-lg mb-2">No blog posts found</p>
        <p className="text-gray-400 text-sm">Blog posts will appear here once they're added to the database.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-[24px] max-w-[1200px] mx-auto">
      <div className="bg-[#171717] rounded-[12px] p-[24px] border border-[#3d3d3d]">
        <h2 className="text-[36px] font-['Inter_Tight',sans-serif] font-semibold text-white mb-[16px]">
          Thoughts
        </h2>
        <p className="text-[16px] font-['Inter_Tight',sans-serif] text-[rgba(255,255,255,0.8)] leading-[1.6] mb-[24px]">
          Writings from my journey as a solopreneur. Here I share insights, lessons learned, and thoughts on design, business, and creativity.
        </p>
        
        <div className="flex flex-col gap-[16px]">
          {posts.map((post) => (
            <BlogCard
              key={post.id}
              post={post}
              onClick={onItemClick}
              onLike={onLike}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
