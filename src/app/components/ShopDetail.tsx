import { ShopItem } from '@/data/database';

interface ShopDetailProps {
  item: ShopItem;
  onBack: () => void;
}

export function ShopDetail({ item, onBack }: ShopDetailProps) {
  const formatPrice = (price: number, currency: string) => {
    if (currency === 'USD') {
      return `$${price}`;
    }
    return `${price} ${currency}`;
  };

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
        Назад в магазин
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px]">
        {/* Image */}
        <div className="bg-[#171717] rounded-[12px] overflow-hidden border border-[#3d3d3d]">
          <div className="aspect-square flex items-center justify-center text-[120px]">
            {item.image}
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-[24px]">
          <div className="bg-[#171717] rounded-[12px] p-[24px] border border-[#3d3d3d]">
            {/* Category and Type */}
            <div className="flex items-center gap-[12px] mb-[16px]">
              <span className="px-[12px] py-[4px] bg-[#3d3d3d] rounded-[4px] text-[12px] font-['Inter_Tight',sans-serif] text-white uppercase tracking-wide">
                {item.category}
              </span>
              <span className="px-[12px] py-[4px] bg-[#3d3d3d] rounded-[4px] text-[12px] font-['Inter_Tight',sans-serif] text-white">
                {item.type === 'product' ? 'Продукт' : 'Услуга'}
              </span>
              {!item.inStock && (
                <span className="px-[12px] py-[4px] bg-red-500 rounded-[4px] text-[12px] font-['Inter_Tight',sans-serif] text-white">
                  Нет в наличии
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-[36px] font-['Inter_Tight',sans-serif] font-semibold text-white mb-[16px]">
              {item.title}
            </h1>

            {/* Price */}
            <div className="mb-[24px]">
              <p className="text-[48px] font-['Inter_Tight',sans-serif] font-semibold text-[#fff200]">
                {formatPrice(item.price, item.currency)}
              </p>
            </div>

            {/* Description */}
            <p className="text-[16px] font-['Inter_Tight',sans-serif] text-[rgba(255,255,255,0.8)] leading-[1.6] mb-[32px]">
              {item.description}
            </p>

            {/* Features */}
            {item.features && item.features.length > 0 && (
              <div className="mb-[32px]">
                <h3 className="text-[18px] font-['Inter_Tight',sans-serif] font-semibold text-white mb-[16px]">
                  Что включено:
                </h3>
                <ul className="space-y-[12px]">
                  {item.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-[12px] text-[14px] font-['Inter_Tight',sans-serif] text-[rgba(255,255,255,0.8)]"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="flex-shrink-0 mt-[2px] text-[#fff200]"
                      >
                        <path
                          d="M16.6667 5L7.50004 14.1667L3.33337 10"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col gap-[12px]">
              {item.link ? (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-[#fff200] text-black font-['Inter_Tight',sans-serif] font-semibold text-[16px] px-[24px] py-[12px] rounded-[8px] hover:bg-[#e6d900] transition-all duration-300"
                >
                  {item.type === 'product' ? 'Купить сейчас' : 'Заказать услугу'}
                </a>
              ) : (
                <button
                  disabled={!item.inStock}
                  className={`inline-flex items-center justify-center font-['Inter_Tight',sans-serif] font-semibold text-[16px] px-[24px] py-[12px] rounded-[8px] transition-all duration-300 ${
                    item.inStock
                      ? 'bg-[#fff200] text-black hover:bg-[#e6d900]'
                      : 'bg-[#3d3d3d] text-[rgba(255,255,255,0.5)] cursor-not-allowed'
                  }`}
                >
                  {item.type === 'product' ? 'Купить сейчас' : 'Заказать услугу'}
                </button>
              )}
              <button
                onClick={() => window.location.href = 'mailto:hello@bmdone.studio?subject=' + encodeURIComponent(`Запрос о ${item.title}`)}
                className="inline-flex items-center justify-center bg-transparent border border-[#3d3d3d] text-white font-['Inter_Tight',sans-serif] font-semibold text-[16px] px-[24px] py-[12px] rounded-[8px] hover:border-[#fff200] hover:text-[#fff200] transition-all duration-300"
              >
                Связаться с нами
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
