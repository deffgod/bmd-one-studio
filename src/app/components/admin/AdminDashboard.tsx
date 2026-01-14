import { useState, useEffect } from 'react';

interface DashboardStats {
  portfolio: {
    total: number;
    byCategory: Record<string, number>;
    averageRating: number;
    totalViews: number;
  };
  blog: {
    total: number;
    byAuthor: Record<string, number>;
    totalViews: number;
    totalLikes: number;
  };
  gallery: {
    total: number;
    byCategory: Record<string, number>;
  };
  services: {
    categories: number;
    subcategories: number;
    items: number;
  };
  recentActivity: Array<{
    type: string;
    action: string;
    item: {
      id: string;
      title: string;
    };
    timestamp: string;
  }>;
}

export function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadStats() {
      try {
        const token = localStorage.getItem('authToken');
        const response = await fetch('/api/admin/dashboard', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          if (response.status === 401 || response.status === 403) {
            setError('Admin access required. Please log in as admin.');
          } else {
            setError('Failed to load dashboard stats');
          }
          return;
        }

        const data = await response.json();
        if (data.success) {
          setStats(data.data);
        }
      } catch (err) {
        setError('Error loading dashboard');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-white text-lg">Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-[#171717] rounded-[12px] p-[24px] border border-red-500">
        <p className="text-red-400">{error}</p>
      </div>
    );
  }

  if (!stats) {
    return null;
  }

  return (
    <div className="flex flex-col gap-[24px] max-w-[1200px] mx-auto">
      <div className="bg-[#171717] rounded-[12px] p-[24px] border border-[#3d3d3d]">
        <h2 className="text-[36px] font-['Inter_Tight',sans-serif] font-semibold text-white mb-[16px]">
          Admin Dashboard
        </h2>
        <p className="text-[16px] font-['Inter_Tight',sans-serif] text-[rgba(255,255,255,0.8)]">
          Content management and statistics
        </p>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[8px]">
        {/* Portfolio Stats */}
        <div className="bg-[#171717] rounded-[12px] p-[24px] border border-[#3d3d3d]">
          <h3 className="text-[18px] font-semibold text-white mb-[8px]">Portfolio</h3>
          <p className="text-[32px] font-bold text-[#fff200] mb-[4px]">{stats.portfolio.total}</p>
          <p className="text-[14px] text-[rgba(255,255,255,0.6)]">Total items</p>
          <p className="text-[14px] text-[rgba(255,255,255,0.6)] mt-[8px]">
            Avg rating: {stats.portfolio.averageRating.toFixed(1)}
          </p>
          <p className="text-[14px] text-[rgba(255,255,255,0.6)]">
            Total views: {stats.portfolio.totalViews}
          </p>
        </div>

        {/* Blog Stats */}
        <div className="bg-[#171717] rounded-[12px] p-[24px] border border-[#3d3d3d]">
          <h3 className="text-[18px] font-semibold text-white mb-[8px]">Blog</h3>
          <p className="text-[32px] font-bold text-[#fff200] mb-[4px]">{stats.blog.total}</p>
          <p className="text-[14px] text-[rgba(255,255,255,0.6)]">Total posts</p>
          <p className="text-[14px] text-[rgba(255,255,255,0.6)] mt-[8px]">
            Views: {stats.blog.totalViews}
          </p>
          <p className="text-[14px] text-[rgba(255,255,255,0.6)]">
            Likes: {stats.blog.totalLikes}
          </p>
        </div>

        {/* Gallery Stats */}
        <div className="bg-[#171717] rounded-[12px] p-[24px] border border-[#3d3d3d]">
          <h3 className="text-[18px] font-semibold text-white mb-[8px]">Gallery</h3>
          <p className="text-[32px] font-bold text-[#fff200] mb-[4px]">{stats.gallery.total}</p>
          <p className="text-[14px] text-[rgba(255,255,255,0.6)]">Total items</p>
        </div>

        {/* Services Stats */}
        <div className="bg-[#171717] rounded-[12px] p-[24px] border border-[#3d3d3d]">
          <h3 className="text-[18px] font-semibold text-white mb-[8px]">Services</h3>
          <p className="text-[32px] font-bold text-[#fff200] mb-[4px]">{stats.services.categories}</p>
          <p className="text-[14px] text-[rgba(255,255,255,0.6)]">Categories</p>
          <p className="text-[14px] text-[rgba(255,255,255,0.6)] mt-[8px]">
            Items: {stats.services.items}
          </p>
        </div>
      </div>

      {/* Recent Activity */}
      {stats.recentActivity.length > 0 && (
        <div className="bg-[#171717] rounded-[12px] p-[24px] border border-[#3d3d3d]">
          <h3 className="text-[24px] font-semibold text-white mb-[16px]">Recent Activity</h3>
          <div className="flex flex-col gap-[8px]">
            {stats.recentActivity.map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-[12px] bg-[#0f0f0f] rounded-[8px]"
              >
                <div>
                  <p className="text-white text-[14px]">
                    <span className="text-[#fff200]">{activity.type}</span> - {activity.action}
                  </p>
                  <p className="text-[rgba(255,255,255,0.6)] text-[12px]">
                    {activity.item.title}
                  </p>
                </div>
                <p className="text-[rgba(255,255,255,0.4)] text-[12px]">
                  {new Date(activity.timestamp).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
