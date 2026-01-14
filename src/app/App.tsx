import { useState } from 'react';
import { Header } from '@/app/components/Header';
import { NavigationButton } from '@/app/components/NavigationButton';
import { ProjectCard } from '@/app/components/ProjectCard';
import { PortfolioDetail } from '@/app/components/PortfolioDetail';
import { BlogDetail } from '@/app/components/BlogDetail';
import { ShopDetail } from '@/app/components/ShopDetail';
import { HomeIcon, WorksIcon, ThoughtsIcon, ShopIcon, EmailIcon, TelegramIcon } from '@/app/components/Icons';
import { portfolioDatabase, blogDatabase, shopDatabase, getPortfolioItem, getBlogPost, getShopItem } from '@/data/database';

type Section = 'home' | 'works' | 'thoughts' | 'shop' | 'portfolio-detail' | 'blog-detail' | 'shop-detail';

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('home');
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  // Handlers for detail pages
  const handlePortfolioClick = (slug: string) => {
    setSelectedItem(slug);
    setActiveSection('portfolio-detail');
  };

  const handleBlogClick = (slug: string) => {
    setSelectedItem(slug);
    setActiveSection('blog-detail');
  };

  const handleShopClick = (slug: string) => {
    setSelectedItem(slug);
    setActiveSection('shop-detail');
  };

  const handleBack = () => {
    if (activeSection === 'portfolio-detail') {
      setActiveSection('works');
    } else if (activeSection === 'blog-detail') {
      setActiveSection('thoughts');
    } else if (activeSection === 'shop-detail') {
      setActiveSection('shop');
    }
    setSelectedItem(null);
  };

  return (
    <div className="bg-black min-h-screen w-full flex flex-col lg:flex-row overflow-x-hidden">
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
            icon={<ShopIcon />}
            title="Shop"
            description="Services and digital products. Take a look around."
            isActive={activeSection === 'shop'}
            onClick={() => setActiveSection('shop')}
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
            icon={<ShopIcon />}
            title="Shop"
            description="Services and digital products. Take a look around."
            isActive={activeSection === 'shop'}
            onClick={() => setActiveSection('shop')}
          />
          <NavigationButton
            icon={<EmailIcon />}
            title="Email"
            description="Have a project in mind? Let's get connected!"
            onClick={() => window.location.href = 'mailto:hello@bmdone.studio'}
          />
          <NavigationButton
            icon={<TelegramIcon />}
            title="Telegram"
            description="Fast reply"
            onClick={() => window.open('https://t.me/bmdone', '_blank')}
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
                A digital design geek with a knack for transforming online spaces. I've been in the game for 10 years, focusing on creating practical and attractive online experiences.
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
          <div className="flex flex-col gap-[8px] max-w-[1200px] mx-auto">
            {portfolioDatabase.map((project) => (
              <ProjectCard 
                key={project.id} 
                title={project.title}
                image={project.image}
                slug={project.slug}
                onClick={handlePortfolioClick}
              />
            ))}
          </div>
        )}

        {activeSection === 'portfolio-detail' && selectedItem && (
          (() => {
            const item = getPortfolioItem(selectedItem);
            return item ? <PortfolioDetail item={item} onBack={handleBack} /> : null;
          })()
        )}

        {activeSection === 'thoughts' && (
          <div className="flex flex-col gap-[24px] max-w-[1200px] mx-auto">
            <div className="bg-[#171717] rounded-[12px] p-[24px] border border-[#3d3d3d]">
              <h2 className="text-[36px] font-['Inter_Tight',sans-serif] font-semibold text-white mb-[16px]">
                Thoughts
              </h2>
              <p className="text-[16px] font-['Inter_Tight',sans-serif] text-[rgba(255,255,255,0.8)] leading-[1.6] mb-[24px]">
                Writings from my journey as a solopreneur. Here I share insights, lessons learned, and thoughts on design, business, and creativity.
              </p>
              
              <div className="flex flex-col gap-[16px]">
                {blogDatabase.map((post) => (
                  <article
                    key={post.id}
                    onClick={() => handleBlogClick(post.slug)}
                    className="bg-black rounded-[8px] p-[20px] border border-[#3d3d3d] hover:border-[#fff200] transition-all duration-300 cursor-pointer"
                  >
                    <h3 className="text-[20px] font-['Inter_Tight',sans-serif] font-semibold text-white mb-[8px]">
                      {post.title}
                    </h3>
                    <p className="text-[14px] font-['Inter_Tight',sans-serif] text-[rgba(255,255,255,0.6)] mb-[8px]">
                      {new Date(post.date).toLocaleDateString('ru-RU', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                    <p className="text-[14px] font-['Inter_Tight',sans-serif] text-[rgba(255,255,255,0.8)] leading-[1.6]">
                      {post.excerpt}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeSection === 'blog-detail' && selectedItem && (
          (() => {
            const post = getBlogPost(selectedItem);
            return post ? <BlogDetail post={post} onBack={handleBack} /> : null;
          })()
        )}

        {activeSection === 'shop' && (
          <div className="flex flex-col gap-[24px] max-w-[1200px] mx-auto">
            <div className="bg-[#171717] rounded-[12px] p-[24px] border border-[#3d3d3d]">
              <h2 className="text-[36px] font-['Inter_Tight',sans-serif] font-semibold text-white mb-[16px]">
                Shop
              </h2>
              <p className="text-[16px] font-['Inter_Tight',sans-serif] text-[rgba(255,255,255,0.8)] leading-[1.6] mb-[24px]">
                Services and digital products. Take a look around.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                {shopDatabase.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleShopClick(item.slug)}
                    className="bg-black rounded-[8px] p-[20px] border border-[#3d3d3d] hover:border-[#fff200] transition-all duration-300 cursor-pointer group"
                  >
                    <div className="aspect-square bg-[#3d3d3d] rounded-[8px] mb-[16px] flex items-center justify-center group-hover:bg-[#fff200] transition-all duration-300">
                      <span className="text-[48px]">{item.image}</span>
                    </div>
                    <h3 className="text-[20px] font-['Inter_Tight',sans-serif] font-semibold text-white mb-[8px]">
                      {item.title}
                    </h3>
                    <p className="text-[14px] font-['Inter_Tight',sans-serif] text-[rgba(255,255,255,0.6)] mb-[12px]">
                      {item.description}
                    </p>
                    <p className="text-[18px] font-['Inter_Tight',sans-serif] font-semibold text-[#fff200]">
                      {item.currency === 'USD' ? `$${item.price}` : `${item.price} ${item.currency}`}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeSection === 'shop-detail' && selectedItem && (
          (() => {
            const item = getShopItem(selectedItem);
            return item ? <ShopDetail item={item} onBack={handleBack} /> : null;
          })()
        )}
      </main>
    </div>
  );
}