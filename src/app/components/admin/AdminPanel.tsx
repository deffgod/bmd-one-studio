import { useState } from 'react';
import { AdminDashboard } from './AdminDashboard';
import { PortfolioManager } from './PortfolioManager';
import { BlogManager } from './BlogManager';

type AdminSection = 'dashboard' | 'portfolio' | 'blog' | 'gallery' | 'services';

export function AdminPanel() {
  const [activeSection, setActiveSection] = useState<AdminSection>('dashboard');

  return (
    <div className="flex flex-col gap-[24px] max-w-[1200px] mx-auto">
      {/* Admin Navigation */}
      <div className="bg-[#171717] rounded-[12px] p-[24px] border border-[#3d3d3d]">
        <h1 className="text-[36px] font-['Inter_Tight',sans-serif] font-semibold text-white mb-[16px]">
          Admin Panel
        </h1>
        <nav className="flex flex-wrap gap-[8px]">
          <button
            onClick={() => setActiveSection('dashboard')}
            className={`px-[16px] py-[8px] rounded-[8px] font-medium transition-all ${
              activeSection === 'dashboard'
                ? 'bg-[#fff200] text-black'
                : 'bg-[#0f0f0f] text-white hover:bg-[#1a1a1a]'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveSection('portfolio')}
            className={`px-[16px] py-[8px] rounded-[8px] font-medium transition-all ${
              activeSection === 'portfolio'
                ? 'bg-[#fff200] text-black'
                : 'bg-[#0f0f0f] text-white hover:bg-[#1a1a1a]'
            }`}
          >
            Portfolio
          </button>
          <button
            onClick={() => setActiveSection('blog')}
            className={`px-[16px] py-[8px] rounded-[8px] font-medium transition-all ${
              activeSection === 'blog'
                ? 'bg-[#fff200] text-black'
                : 'bg-[#0f0f0f] text-white hover:bg-[#1a1a1a]'
            }`}
          >
            Blog
          </button>
          <button
            onClick={() => setActiveSection('gallery')}
            className={`px-[16px] py-[8px] rounded-[8px] font-medium transition-all ${
              activeSection === 'gallery'
                ? 'bg-[#fff200] text-black'
                : 'bg-[#0f0f0f] text-white hover:bg-[#1a1a1a]'
            }`}
          >
            Gallery
          </button>
          <button
            onClick={() => setActiveSection('services')}
            className={`px-[16px] py-[8px] rounded-[8px] font-medium transition-all ${
              activeSection === 'services'
                ? 'bg-[#fff200] text-black'
                : 'bg-[#0f0f0f] text-white hover:bg-[#1a1a1a]'
            }`}
          >
            Services
          </button>
        </nav>
      </div>

      {/* Content */}
      <div>
        {activeSection === 'dashboard' && <AdminDashboard />}
        {activeSection === 'portfolio' && <PortfolioManager />}
        {activeSection === 'blog' && <BlogManager />}
        {activeSection === 'gallery' && (
          <div className="bg-[#171717] rounded-[12px] p-[24px] border border-[#3d3d3d]">
            <p className="text-white">Gallery management coming soon...</p>
          </div>
        )}
        {activeSection === 'services' && (
          <div className="bg-[#171717] rounded-[12px] p-[24px] border border-[#3d3d3d]">
            <p className="text-white">Services management coming soon...</p>
          </div>
        )}
      </div>
    </div>
  );
}
