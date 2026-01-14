import { useState, useEffect } from 'react';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  author: string;
  viewCount: number;
  likeCount: number;
  date: string;
  createdAt: string;
  updatedAt: string;
}

interface BlogListResponse {
  success: boolean;
  data: {
    posts: BlogPost[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
}

export function BlogManager() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    loadPosts();
  }, [page]);

  async function loadPosts() {
    try {
      setLoading(true);
      const token = localStorage.getItem('authToken');
      const response = await fetch(`/api/admin/blog?page=${page}&limit=20`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        setError('Failed to load blog posts');
        return;
      }

      const data: BlogListResponse = await response.json();
      if (data.success) {
        setPosts(data.data.posts);
        setTotalPages(data.data.pagination.totalPages);
      }
    } catch (err) {
      setError('Error loading blog posts');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-white text-lg">Loading blog posts...</p>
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

  return (
    <div className="flex flex-col gap-[24px]">
      <div className="bg-[#171717] rounded-[12px] p-[24px] border border-[#3d3d3d]">
        <div className="flex items-center justify-between mb-[16px]">
          <h2 className="text-[24px] font-semibold text-white">Blog Management</h2>
          <button className="px-[16px] py-[8px] bg-[#fff200] text-black rounded-[8px] font-medium hover:bg-[#e6d900] transition-all">
            + New Post
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#3d3d3d]">
                <th className="text-left p-[12px] text-white font-medium">Title</th>
                <th className="text-left p-[12px] text-white font-medium">Author</th>
                <th className="text-left p-[12px] text-white font-medium">Views</th>
                <th className="text-left p-[12px] text-white font-medium">Likes</th>
                <th className="text-left p-[12px] text-white font-medium">Date</th>
                <th className="text-left p-[12px] text-white font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id} className="border-b border-[#3d3d3d] hover:bg-[#0f0f0f]">
                  <td className="p-[12px] text-white">{post.title}</td>
                  <td className="p-[12px] text-[rgba(255,255,255,0.6)]">{post.author}</td>
                  <td className="p-[12px] text-[rgba(255,255,255,0.6)]">{post.viewCount}</td>
                  <td className="p-[12px] text-[rgba(255,255,255,0.6)]">{post.likeCount}</td>
                  <td className="p-[12px] text-[rgba(255,255,255,0.6)]">
                    {new Date(post.date).toLocaleDateString()}
                  </td>
                  <td className="p-[12px]">
                    <div className="flex gap-[8px]">
                      <button className="px-[8px] py-[4px] bg-[#0f0f0f] text-white rounded-[4px] text-[12px] hover:bg-[#1a1a1a]">
                        Edit
                      </button>
                      <button className="px-[8px] py-[4px] bg-red-600 text-white rounded-[4px] text-[12px] hover:bg-red-700">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-[8px] mt-[16px]">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-[12px] py-[6px] bg-[#0f0f0f] text-white rounded-[8px] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#1a1a1a]"
            >
              Previous
            </button>
            <span className="text-white text-[14px]">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-[12px] py-[6px] bg-[#0f0f0f] text-white rounded-[8px] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#1a1a1a]"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
