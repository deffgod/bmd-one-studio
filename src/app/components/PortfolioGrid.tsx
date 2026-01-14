import { useState, useEffect, useMemo } from 'react';
import { ProjectCard } from './ProjectCard';
import { getAllPortfolioItems, getPortfolioCategories } from '@/lib/portfolio-helpers';
import type { PortfolioItem } from '@/data/database';

interface PortfolioGridProps {
  onItemClick?: (slug: string) => void;
  filterByCategory?: string | null;
}

export function PortfolioGrid({ onItemClick, filterByCategory }: PortfolioGridProps) {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(filterByCategory || null);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch portfolio items and categories
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const [portfolioItems, portfolioCategories] = await Promise.all([
          getAllPortfolioItems(),
          getPortfolioCategories(),
        ]);
        setItems(portfolioItems);
        setCategories(portfolioCategories);
      } catch (error) {
        console.error('Error loading portfolio data:', error);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  // Filter items by category
  const filteredItems = useMemo(() => {
    if (!selectedCategory) {
      return items;
    }
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-white text-lg">Loading portfolio...</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <p className="text-white text-lg mb-2">No portfolio items found</p>
        <p className="text-gray-400 text-sm">Portfolio items will appear here once they're added to the database.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-[24px] max-w-[1200px] mx-auto">
      <div className="bg-[#171717] rounded-[12px] p-[24px] border border-[#3d3d3d]">
        <h2 className="text-[36px] font-['Inter_Tight',sans-serif] font-semibold text-white mb-[16px]">
          Works
        </h2>
        <p className="text-[16px] font-['Inter_Tight',sans-serif] text-[rgba(255,255,255,0.8)] leading-[1.6] mb-[24px]">
          Selected projects I've worked on over the years.
        </p>

        {/* Category Filter */}
        {categories.length > 0 && (
          <div className="mb-[24px] flex flex-wrap gap-[8px]">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-[16px] py-[8px] rounded-[8px] font-['Inter_Tight',sans-serif] font-medium text-sm transition-all duration-300 ${
                selectedCategory === null
                  ? 'bg-[#fff200] text-black'
                  : 'bg-black text-white border border-[#3d3d3d] hover:border-[#fff200]'
              }`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-[16px] py-[8px] rounded-[8px] font-['Inter_Tight',sans-serif] font-medium text-sm transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-[#fff200] text-black'
                    : 'bg-black text-white border border-[#3d3d3d] hover:border-[#fff200]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {/* Portfolio Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-[48px]">
            <p className="text-white text-lg mb-2">No items found in this category</p>
            <button
              onClick={() => setSelectedCategory(null)}
              className="text-[#fff200] hover:underline"
            >
              Show all items
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[16px]">
            {filteredItems.map((item) => (
              <ProjectCard
                key={item.id}
                title={item.title}
                image={item.image}
                slug={item.slug}
                onClick={onItemClick}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
