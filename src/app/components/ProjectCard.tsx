interface ProjectCardProps {
  title: string;
  image: string;
  link?: string;
  slug?: string;
  onClick?: (slug: string) => void;
}

export function ProjectCard({ title, image, link, slug, onClick }: ProjectCardProps) {
  const content = (
    <div className="overflow-clip rounded-[inherit] size-full">
      <div className="content-stretch flex flex-col gap-[12px] items-start p-[12px] relative w-full">
        <div className="aspect-[650/359.62] overflow-clip relative rounded-[8px] shrink-0 w-full">
          <div className="absolute inset-0 rounded-[12px]">
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[12px]">
              <img 
                alt={title} 
                className="absolute h-full left-0 max-w-none top-0 w-full object-cover" 
                src={image} 
              />
            </div>
          </div>
        </div>
        <div className="content-stretch flex items-end min-w-[200px] overflow-clip relative shrink-0 w-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col items-center min-h-px min-w-px overflow-clip relative">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
              <div className="flex flex-col font-['Inter_Tight',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-left text-white w-full">
                <p className="cursor-pointer leading-[32px] whitespace-pre-wrap">{title}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 rounded-[12px]">
          <div aria-hidden="true" className="absolute border border-[#3d3d3d] border-solid inset-0 pointer-events-none rounded-[12px]" />
        </div>
      </div>
    </div>
  );

  // If onClick is provided and slug exists, use onClick handler
  if (onClick && slug) {
    return (
      <div 
        className="bg-[#171717] relative rounded-[12px] shrink-0 w-full hover:border-[#fff200] transition-all duration-300 hover:scale-[1.02] group cursor-pointer"
        onClick={() => onClick(slug)}
      >
        {content}
      </div>
    );
  }

  // If link is provided, use link (backward compatibility)
  if (link) {
    return (
      <a 
        className="bg-[#171717] relative rounded-[12px] shrink-0 w-full hover:border-[#fff200] transition-all duration-300 hover:scale-[1.02] group" 
        href={link}
      >
        {content}
      </a>
    );
  }

  return (
    <div className="bg-[#171717] relative rounded-[12px] shrink-0 w-full group hover:border-[#fff200] transition-all duration-300 hover:scale-[1.02]">
      {content}
    </div>
  );
}
