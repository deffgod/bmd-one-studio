import { PortfolioItem } from '@/data/database';

interface PortfolioDetailProps {
  item: PortfolioItem;
  onBack: () => void;
}

export function PortfolioDetail({ item, onBack }: PortfolioDetailProps) {
  return (
    <div className="flex flex-col gap-[24px] max-w-[1200px] mx-auto">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="self-start flex items-center gap-[8px] text-[#fff200] hover:text-[#e6d900] transition-colors duration-300 font-['Inter_Tight',sans-serif] text-[16px]"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12.5 15L7.5 10L12.5 5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Назад к портфолио
      </button>

      {/* Main Image */}
      <div className="bg-[#171717] rounded-[12px] overflow-hidden border border-[#3d3d3d]">
        <div className="aspect-[16/9] overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Content */}
      <div className="bg-[#171717] rounded-[12px] p-[24px] border border-[#3d3d3d]">
        <h1 className="text-[48px] font-['Inter_Tight',sans-serif] font-semibold text-white mb-[16px]">
          {item.title}
        </h1>

        {/* Meta Information */}
        <div className="flex flex-wrap gap-[16px] mb-[24px] text-[14px] font-['Inter_Tight',sans-serif] text-[rgba(255,255,255,0.6)]">
          {item.date && (
            <span>{new Date(item.date).toLocaleDateString('ru-RU', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          )}
          {item.category && (
            <span className="px-[12px] py-[4px] bg-[#3d3d3d] rounded-[4px]">
              {item.category}
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-[18px] font-['Inter_Tight',sans-serif] text-[rgba(255,255,255,0.8)] leading-[1.6] mb-[32px]">
          {item.fullDescription}
        </p>

        {/* Client and Services */}
        {(item.client || item.services) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px] mb-[32px]">
            {item.client && (
              <div>
                <h3 className="text-[14px] font-['Inter_Tight',sans-serif] font-semibold text-[rgba(255,255,255,0.6)] mb-[8px] uppercase tracking-wide">
                  Клиент
                </h3>
                <p className="text-[16px] font-['Inter_Tight',sans-serif] text-white">
                  {item.client}
                </p>
              </div>
            )}
            {item.services && item.services.length > 0 && (
              <div>
                <h3 className="text-[14px] font-['Inter_Tight',sans-serif] font-semibold text-[rgba(255,255,255,0.6)] mb-[8px] uppercase tracking-wide">
                  Услуги
                </h3>
                <div className="flex flex-wrap gap-[8px]">
                  {item.services.map((service, index) => (
                    <span
                      key={index}
                      className="px-[12px] py-[4px] bg-[#3d3d3d] rounded-[4px] text-[14px] font-['Inter_Tight',sans-serif] text-white"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tags */}
        {item.tags && item.tags.length > 0 && (
          <div className="mb-[32px]">
            <h3 className="text-[14px] font-['Inter_Tight',sans-serif] font-semibold text-[rgba(255,255,255,0.6)] mb-[12px] uppercase tracking-wide">
              Теги
            </h3>
            <div className="flex flex-wrap gap-[8px]">
              {item.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-[12px] py-[4px] bg-[#3d3d3d] rounded-[4px] text-[14px] font-['Inter_Tight',sans-serif] text-white hover:bg-[#fff200] hover:text-black transition-all duration-300 cursor-pointer"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Gallery */}
        {item.gallery && item.gallery.length > 0 && (
          <div className="mb-[32px]">
            <h3 className="text-[14px] font-['Inter_Tight',sans-serif] font-semibold text-[rgba(255,255,255,0.6)] mb-[16px] uppercase tracking-wide">
              Галерея
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
              {item.gallery.map((image, index) => (
                <div
                  key={index}
                  className="bg-[#3d3d3d] rounded-[8px] overflow-hidden aspect-[16/9]"
                >
                  <img
                    src={image}
                    alt={`${item.title} - Image ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Link */}
        {item.link && (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-[#fff200] text-black font-['Inter_Tight',sans-serif] font-semibold text-[16px] px-[24px] py-[12px] rounded-[8px] hover:bg-[#e6d900] transition-all duration-300"
          >
            Посмотреть проект
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="ml-[8px]"
            >
              <path
                d="M15 10V15C15 16.1046 14.1046 17 13 17H5C3.89543 17 3 16.1046 3 15V7C3 5.89543 3.89543 5 5 5H10M12 3H17M17 3V8M17 3L7 13"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        )}
      </div>
    </div>
  );
}
