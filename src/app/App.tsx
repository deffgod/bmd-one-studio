import { useState, useEffect } from 'react';
import { Header } from '@/app/components/Header';
import { NavigationButton } from '@/app/components/NavigationButton';
import { ProjectCard } from '@/app/components/ProjectCard';
import { PortfolioDetail } from '@/app/components/PortfolioDetail';
import { PortfolioGrid } from '@/app/components/PortfolioGrid';
import { BlogList } from '@/app/components/BlogList';
import { BlogDetail } from '@/app/components/BlogDetail';
import { Booking } from '@/app/components/Booking';
import { AdminPanel } from '@/app/components/admin/AdminPanel';
import { HomeIcon, WorksIcon, ThoughtsIcon, EmailIcon, TelegramIcon, OnboardingIcon, AdminIcon } from '@/app/components/Icons';
import { portfolioDatabase, blogDatabase, getPortfolioItem, getBlogPost } from '@/data/database';

type Section = 'home' | 'works' | 'thoughts' | 'booking' | 'portfolio-detail' | 'blog-detail' | 'admin';

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('home');
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [selectedBlogPost, setSelectedBlogPost] = useState<import('@/data/database').BlogPost | null>(null);
  

  // Handlers for detail pages
  const handlePortfolioClick = (slug: string) => {
    setSelectedItem(slug);
    setActiveSection('portfolio-detail');
  };

  const handleBlogClick = async (slug: string) => {
    setSelectedItem(slug);
    setActiveSection('blog-detail');
    // Fetch blog post from API
    try {
      const { getBlogPostBySlug } = await import('@/lib/blog-helpers');
      const post = await getBlogPostBySlug(slug);
      setSelectedBlogPost(post);
    } catch (error) {
      console.error('Error loading blog post:', error);
      // Fallback to static data
      const post = getBlogPost(slug);
      setSelectedBlogPost(post || null);
    }
  };

  const handleBack = () => {
    if (activeSection === 'portfolio-detail') {
      setActiveSection('works');
    } else if (activeSection === 'blog-detail') {
      setActiveSection('thoughts');
    }
    setSelectedItem(null);
    setSelectedBlogPost(null);
  };

  const handleBlogLike = async (slug: string) => {
    // Like handler - increments like count via API
    try {
      const { incrementLikeCount } = await import('@/lib/blog-api.js');
      await incrementLikeCount(slug);
    } catch (error) {
      console.error('Error liking blog post:', error);
      // Error is handled by component with optimistic update revert
    }
  };

  return (
    <div className="bg-black min-h-screen w-full flex flex-col lg:flex-row overflow-x-hidden p-2 gap-2">
      {/* Sidebar */}
      <aside className="lg:w-[342px] bg-black flex-shrink-0 lg:h-screen lg:sticky lg:top-0 p-[8px] flex flex-col gap-[8px] overflow-y-auto">
        <Header />
        
        {/* Navigation - Desktop */}
        <nav className="hidden lg:flex flex-col gap-[8px] mt-[16px]">
          <NavigationButton
            icon={<HomeIcon />}
            title="Home"
            description="Working at the intersection of creative and digital design."
            isActive={activeSection === 'home'}
            onClick={() => setActiveSection('home')}
          />
          <NavigationButton
            icon={<WorksIcon />}
            title="Works"
            description="Selected projects I've worked on over the years."
            isActive={activeSection === 'works'}
            onClick={() => setActiveSection('works')}
          />
          <NavigationButton
            icon={<ThoughtsIcon />}
            title="Thoughts"
            description="Writings from my journey as a solopreneur."
            isActive={activeSection === 'thoughts'}
            onClick={() => setActiveSection('thoughts')}
          />
          <NavigationButton
            icon={<OnboardingIcon />}
            title="Booking"
            description="Заполните опросник для получения персонального предложения"
            isActive={activeSection === 'booking'}
            onClick={() => setActiveSection('booking')}
          />
          <NavigationButton
            icon={<AdminIcon />}
            title="Admin"
            description="Content management and administration"
            isActive={activeSection === 'admin'}
            onClick={() => setActiveSection('admin')}
          />
        </nav>

        {/* Navigation - Mobile/Tablet */}
        <nav className="lg:hidden flex flex-col gap-[8px] mt-[16px]">
          <NavigationButton
            icon={<WorksIcon />}
            title="Works"
            description="Selected projects I've worked on over the years."
            isActive={activeSection === 'works'}
            onClick={() => setActiveSection('works')}
          />
          <NavigationButton
            icon={<ThoughtsIcon />}
            title="Thoughts"
            description="Writings from my journey as a solopreneur."
            isActive={activeSection === 'thoughts'}
            onClick={() => setActiveSection('thoughts')}
          />
          <NavigationButton
            icon={<OnboardingIcon />}
            title="Booking"
            description="Заполните опросник для получения персонального предложения"
            isActive={activeSection === 'booking'}
            onClick={() => setActiveSection('booking')}
          />
          <NavigationButton
            icon={<EmailIcon />}
            title="Email"
            description="Have a project in mind? Let's get connected!"
            onClick={() => window.location.href = 'mailto:bmdonestudio@gmail.com'}
          />
          <NavigationButton
            icon={<TelegramIcon />}
            title="Telegram"
            description="Fast reply"
            onClick={() => window.open('https://t.me/brandmaker1', '_blank')}
          />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-black p-[8px] lg:pl-0 min-h-screen">
        {activeSection === 'home' && (
          <div className="flex flex-col gap-[24px] max-w-[1200px] mx-auto">
            <div className="bg-[#171717] rounded-[12px] p-[24px] border border-[#3d3d3d]">
              <h2 className="text-[36px] font-['Inter_Tight',sans-serif] font-semibold text-white mb-[16px]">
                Hi, I'm Brandmaker
              </h2>
              <p className="text-[16px] font-['Inter_Tight',sans-serif] text-[rgba(255,255,255,0.8)] leading-[1.6]">
                A digital design geek with a knack for transforming online spaces. I've been in the game for 16 years, focusing on creating practical and attractive online experiences.
              </p>
            </div>
            
            <div className="bg-[#171717] rounded-[12px] p-[24px] border border-[#3d3d3d]">
              <h2 className="text-[36px] font-['Inter_Tight',sans-serif] font-semibold text-white mb-[16px]">
                Open to work
              </h2>
              <p className="text-[16px] font-['Inter_Tight',sans-serif] text-[rgba(255,255,255,0.8)] leading-[1.6] mb-[24px]">
                Have a project or opportunity in mind?
              </p>
              <a 
                href="mailto:hello@bmdone.studio"
                className="inline-flex items-center justify-center bg-[#fff200] text-black font-['Inter_Tight',sans-serif] font-semibold text-[16px] px-[24px] py-[12px] rounded-[8px] hover:bg-[#e6d900] transition-all duration-300"
              >
                Contact me
              </a>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[8px]">
              {portfolioDatabase.slice(0, 4).map((project) => (
                <ProjectCard 
                  key={project.id} 
                  title={project.title}
                  image={project.image}
                  slug={project.slug}
                  onClick={handlePortfolioClick}
                />
              ))}
            </div>
          </div>
        )}

        {activeSection === 'works' && (
          <PortfolioGrid onItemClick={handlePortfolioClick} />
        )}

        {activeSection === 'portfolio-detail' && selectedItem && (
          (() => {
            const item = getPortfolioItem(selectedItem);
            return item ? <PortfolioDetail item={item} onBack={handleBack} /> : null;
          })()
        )}

        {activeSection === 'thoughts' && (
          <BlogList onItemClick={handleBlogClick} onLike={handleBlogLike} />
        )}

        {activeSection === 'blog-detail' && selectedBlogPost && (
          <BlogDetail post={selectedBlogPost} onBack={handleBack} onLike={handleBlogLike} />
        )}



        {activeSection === 'booking' && (
          <div className="h-[calc(100vh-16px)] bg-black">
            <Booking />
          </div>
        )}

        {activeSection === 'admin' && (
          <AdminPanel />
        )}
      </main>
    </div>
  );
}