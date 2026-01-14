import { ReactNode } from 'react';

interface NavigationButtonProps {
  icon: ReactNode;
  title: string;
  description: string;
  isActive?: boolean;
  onClick?: () => void;
}

export function NavigationButton({ 
  icon, 
  title, 
  description, 
  isActive = false, 
  onClick 
}: NavigationButtonProps) {
  return (
    <div 
      className="bg-[#171717] cursor-pointer relative rounded-[12px] shrink-0 w-full transition-all duration-300 hover:bg-[#1f1f1f]"
      onClick={onClick}
    >
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center p-[12px] relative w-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center relative shrink-0 w-full">
            <div 
              className={`aspect-[52/52] content-stretch flex items-center justify-center overflow-clip px-[14px] py-0 relative rounded-[12px] shrink-0 transition-all duration-300 ${
                isActive ? 'bg-[#3d3d3d]' : 'bg-[#3d3d3d]'
              }`}
            >
              <div className="relative shrink-0 size-[24px]">
                {icon}
              </div>
              <div className="absolute inset-0 rounded-[12px]">
                <div 
                  aria-hidden="true" 
                  className={`absolute border border-solid inset-0 pointer-events-none rounded-[12px] transition-all duration-300 ${
                    isActive ? 'border-[#fff200]' : 'border-transparent'
                  }`}
                />
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3.45px] items-start justify-center min-h-px min-w-px relative">
              <div className="content-stretch flex items-center justify-center relative shrink-0">
                <div className="content-stretch flex flex-col items-start relative shrink-0">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <div className="flex flex-col font-['Inter_Tight',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-left text-white whitespace-nowrap">
                      <p className="leading-[16px] whitespace-pre">{title}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 max-w-[214.2px]">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  <div 
                    className="cursor-pointer flex flex-col font-['Inter_Tight',sans-serif] justify-center leading-[14.4px] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.6)] text-left w-full whitespace-pre-wrap"
                  >
                    <p className="mb-0">{description}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 bottom-0 rounded-[12px]">
            <div 
              aria-hidden="true" 
              className="absolute border border-[#3d3d3d] border-solid inset-0 pointer-events-none rounded-[12px]" 
            />
          </div>
        </div>
      </div>
    </div>
  );
}
