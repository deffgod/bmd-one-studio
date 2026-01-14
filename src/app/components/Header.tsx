import imgLogo from "@/assets/40d346d2419064dc363ae05d409802bb46ffe453.png";
import imgImage from "@/assets/122675ac8649a28a236f127d0e299bd402aa68d1.png";
import { imgContainer } from "@/imports/svg-mn65i";
import { useState, useEffect } from 'react';

export function Header() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const formattedHours = hours % 12 || 12;
    
    return `${formattedHours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} ${ampm}`;
  };

  return (
    <div className="relative shrink-0 w-full flex flex-col items-center gap-[32px]">
      {/* Logo */}
      <div className="relative h-[150px] w-[229px] mt-[32px]">
        <div className="absolute inset-0 rounded-[100px]">
          <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[100px]">
            <img alt="BMD ONE Studio Logo" className="absolute left-0 max-w-none size-full top-0" src={imgLogo} />
          </div>
        </div>
      </div>

      {/* Globe */}
      <div className="relative h-[140px] w-full overflow-clip">
        <div className="absolute content-stretch flex inset-[-12px_0_-148px_0] items-center justify-center">
          <div className="flex-[1_0_0] h-[345px] max-w-[800px] min-h-px min-w-px relative">
            <div 
              className="[mask-position:0%_0px] [mask-repeat:no-repeat] [mask-size:100%_345px] absolute aspect-[342/345] content-stretch flex flex-col items-start justify-center left-0 pb-[3px] pt-0 px-0 right-0 top-1/2 translate-y-[-50%]" 
              style={{ maskImage: `url('${imgContainer}')` }}
            >
              <div className="h-[342px] relative shrink-0 w-full">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgImage} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clock */}
      <div className="relative shrink-0 w-full">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center px-[32px] py-[8px] relative w-full">
            <div className="content-stretch flex flex-col gap-[4px] items-center justify-center overflow-clip relative shrink-0">
              <div className="content-stretch flex flex-col items-start relative shrink-0">
                <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
                  <div className="flex flex-col font-['Inter_Tight',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
                    <p className="leading-[16px] whitespace-pre">{formatTime(currentTime)}</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0">
                <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
                  <div className="flex flex-col font-['Inter_Tight',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-center text-white whitespace-nowrap">
                    <p className="leading-[18px] whitespace-pre">Moscow, Russia</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
