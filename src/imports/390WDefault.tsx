import svgPaths from "./svg-1h1sgnu91r";
import imgLogo from "figma:asset/40d346d2419064dc363ae05d409802bb46ffe453.png";
import imgIg9Rv5WjjH9TbsGrz40UDvgiYJpg from "figma:asset/01bccdba6b364aaed5f22f442c4b0001b5cdf84f.png";
import imgNMkqBvt9PrpZeQyLvCaiiUoqtyJpg from "figma:asset/9cc92a06fb7d3eba59790c8b57e09a8a250e4136.png";
import imgHl7WxIcXn3N2DYcLzvyhOe9FvN8Jpg from "figma:asset/b820338c98c5e2b9ee37dce90c61a86f1209a5b5.png";
import imgFZhayaCdcTgJqvgkz64MoSxJWmgJpg from "figma:asset/796eda22829513053fbb08dee0214bc84e1688bd.png";

function Logo() {
  return (
    <div className="absolute inset-0 rounded-[100px]" data-name="Logo">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[100px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgLogo} />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="h-[150px] relative shrink-0 w-[229px]" data-name="Container">
      <Logo />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Inter_Tight:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
        <p className="leading-[16px] whitespace-pre">3:01:46 AM</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Heading />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Inter_Tight:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-center text-white whitespace-nowrap">
        <p className="leading-[18px] whitespace-pre">Rotterdam</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Heading1 />
    </div>
  );
}

function TimeLocation() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center justify-center overflow-clip relative shrink-0" data-name="Time & Location">
      <Container1 />
      <Container2 />
    </div>
  );
}

function Clock() {
  return (
    <div className="relative shrink-0 w-full" data-name="Clock">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[32px] py-[8px] relative w-full">
          <TimeLocation />
        </div>
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Component 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Component 1">
          <path d={svgPaths.p3ff13100} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function WnVXwsZlEjl2PYbVxYfro451OAkSvgFill() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-name="wnVXwsZlEjl2pYBVxYFRO451oAk.svg fill">
      <Component />
    </div>
  );
}

function WnVXwsZlEjl2PYbVxYfro451OAkSvg() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 items-start overflow-clip" data-name="wnVXwsZlEjl2pYBVxYFRO451oAk.svg">
      <WnVXwsZlEjl2PYbVxYfro451OAkSvgFill />
    </div>
  );
}

function Container3() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Container">
      <WnVXwsZlEjl2PYbVxYfro451OAkSvg />
    </div>
  );
}

function Background() {
  return (
    <div className="aspect-[52/52] bg-[#3d3d3d] content-stretch flex items-center justify-center overflow-clip px-[14px] py-0 relative rounded-[12px] shrink-0" data-name="Background">
      <Container3 />
      <div className="absolute inset-0 rounded-[12px]" data-name="Border">
        <div aria-hidden="true" className="absolute border border-[#fff200] border-solid inset-0 pointer-events-none rounded-[12px]" />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Inter_Tight:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-left text-white whitespace-nowrap">
        <p className="leading-[16px] whitespace-pre">Works</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Heading2 />
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Container">
      <Container4 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter_Tight:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[0px] text-[rgba(255,255,255,0.6)] text-left w-full" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[14.4px] text-[12px] whitespace-pre-wrap">{`Selected projects I've worked on over the years.`}</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[257.4px]" data-name="Container">
      <Container6 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3.25px] items-start justify-center min-h-px min-w-px relative" data-name="Container">
      <Container5 />
      <Container7 />
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex gap-[12px] items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Background />
      <Container8 />
    </div>
  );
}

function LinkMobile() {
  return (
    <a className="bg-[#171717] cursor-pointer relative rounded-[12px] shrink-0 w-full" data-name="Link - Mobile" href="https://bmdone.framer.website/works">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center p-[12px] relative w-full">
          <Container9 />
          <div className="absolute inset-0 rounded-[12px]" data-name="Border">
            <div aria-hidden="true" className="absolute border border-[#3d3d3d] border-solid inset-0 pointer-events-none rounded-[12px]" />
          </div>
        </div>
      </div>
    </a>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <LinkMobile />
    </div>
  );
}

function Notifications() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="Notifications">
      <Container10 />
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-col gap-[50px] items-center relative shrink-0 w-full" data-name="Content">
      <Clock />
      <Notifications />
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter_Tight:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.6)] text-left whitespace-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[14.4px] whitespace-pre">Back to menu ↑</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Container11 />
    </div>
  );
}

function LinkSmall() {
  return (
    <a className="bg-[#171717] content-stretch cursor-pointer flex items-center justify-center pb-[4px] pt-[3.25px] px-[8px] relative rounded-[12px] shrink-0" data-name="Link - Small" href="https://bmdone.framer.website/mobile-navigation">
      <Container12 />
      <div className="absolute inset-0 rounded-[12px]" data-name="Border">
        <div aria-hidden="true" className="absolute border border-[#3d3d3d] border-solid inset-0 pointer-events-none rounded-[12px]" />
      </div>
    </a>
  );
}

function Container13() {
  return (
    <div className="absolute bottom-[92.15px] content-stretch flex flex-col items-start right-[7.41px]" data-name="Container">
      <LinkSmall />
    </div>
  );
}

function NavMobileWorks() {
  return (
    <div className="bg-black relative shrink-0 w-full z-[2]" data-name="Nav - Mobile - Works">
      <div className="flex flex-col items-center overflow-auto size-full">
        <div className="content-stretch flex flex-col items-center pb-[8px] pt-[32px] px-[8px] relative w-full">
          <Container />
          <Content />
          <Container13 />
        </div>
      </div>
    </div>
  );
}

function Ig9Rv5WjjH9TbsGrz40UDvgiYJpg() {
  return (
    <div className="absolute inset-0 rounded-[12px]" data-name="IG9rv5WjjH9tbsGrz40UDvgiY.jpg">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[12px]">
        <img alt="" className="absolute h-[121%] left-0 max-w-none top-[-10.5%] w-full" src={imgIg9Rv5WjjH9TbsGrz40UDvgiYJpg} />
      </div>
    </div>
  );
}

function ProjectImage() {
  return (
    <div className="absolute inset-0 rounded-[12px]" data-name="Project Image">
      <Ig9Rv5WjjH9TbsGrz40UDvgiYJpg />
    </div>
  );
}

function ImageFrame() {
  return (
    <div className="aspect-[350/193.63999938964844] overflow-clip relative rounded-[8px] shrink-0 w-full" data-name="Image Frame">
      <ProjectImage />
    </div>
  );
}

function ProjectNameHeading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Project Name → Heading 2">
      <div className="flex flex-col font-['Inter_Tight:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-left text-white w-full" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[32px] whitespace-pre-wrap">Apple</p>
      </div>
    </div>
  );
}

function TextRows() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-center min-h-px min-w-px overflow-clip relative" data-name="Text Rows">
      <ProjectNameHeading />
    </div>
  );
}

function Columns() {
  return (
    <div className="content-stretch flex items-end min-w-[200px] overflow-clip relative shrink-0 w-full" data-name="Columns">
      <TextRows />
    </div>
  );
}

function LinkPorjectCard() {
  return (
    <a className="bg-[#171717] relative rounded-[12px] shrink-0 w-full" data-name="Link - Porject Card" href="https://bmdone.framer.website/works/apple">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-start p-[12px] relative w-full">
          <ImageFrame />
          <Columns />
          <div className="absolute inset-0 rounded-[12px]" data-name="Border">
            <div aria-hidden="true" className="absolute border border-[#3d3d3d] border-solid inset-0 pointer-events-none rounded-[12px]" />
          </div>
        </div>
      </div>
    </a>
  );
}

function NMkqBvt9PrpZeQyLvCaiiUoqtyJpg() {
  return (
    <div className="absolute inset-0 rounded-[12px]" data-name="nMkqBvt9PrpZeQyLVCaiiUOQTY.jpg">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[12px]">
        <img alt="" className="absolute h-[108.45%] left-0 max-w-none top-[-4.22%] w-full" src={imgNMkqBvt9PrpZeQyLvCaiiUoqtyJpg} />
      </div>
    </div>
  );
}

function ProjectImage1() {
  return (
    <div className="absolute inset-0 rounded-[12px]" data-name="Project Image">
      <NMkqBvt9PrpZeQyLvCaiiUoqtyJpg />
    </div>
  );
}

function ImageFrame1() {
  return (
    <div className="aspect-[350/193.63999938964844] overflow-clip relative rounded-[8px] shrink-0 w-full" data-name="Image Frame">
      <ProjectImage1 />
    </div>
  );
}

function ProjectNameHeading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Project Name → Heading 2">
      <div className="flex flex-col font-['Inter_Tight:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-left text-white w-full" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[32px] whitespace-pre-wrap">Humanrace™️</p>
      </div>
    </div>
  );
}

function TextRows1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-center min-h-px min-w-px overflow-clip relative" data-name="Text Rows">
      <ProjectNameHeading1 />
    </div>
  );
}

function Columns1() {
  return (
    <div className="content-stretch flex items-end min-w-[200px] overflow-clip relative shrink-0 w-full" data-name="Columns">
      <TextRows1 />
    </div>
  );
}

function LinkPorjectCard1() {
  return (
    <a className="bg-[#171717] relative rounded-[12px] shrink-0 w-full" data-name="Link - Porject Card" href="https://bmdone.framer.website/works/humanrace">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-start p-[12px] relative w-full">
          <ImageFrame1 />
          <Columns1 />
          <div className="absolute inset-0 rounded-[12px]" data-name="Border">
            <div aria-hidden="true" className="absolute border border-[#3d3d3d] border-solid inset-0 pointer-events-none rounded-[12px]" />
          </div>
        </div>
      </div>
    </a>
  );
}

function Hl7WxIcXn3N2DYcLzvyhOe9FvN8Jpg() {
  return (
    <div className="absolute inset-0 rounded-[12px]" data-name="Hl7WXIcXN3n2DYcLzvyhOE9FvN8.jpg">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[12px]">
        <img alt="" className="absolute h-[120.59%] left-0 max-w-none top-[-10.29%] w-full" src={imgHl7WxIcXn3N2DYcLzvyhOe9FvN8Jpg} />
      </div>
    </div>
  );
}

function ProjectImage2() {
  return (
    <div className="absolute inset-0 rounded-[12px]" data-name="Project Image">
      <Hl7WxIcXn3N2DYcLzvyhOe9FvN8Jpg />
    </div>
  );
}

function ImageFrame2() {
  return (
    <div className="aspect-[350/193.63999938964844] overflow-clip relative rounded-[8px] shrink-0 w-full" data-name="Image Frame">
      <ProjectImage2 />
    </div>
  );
}

function ProjectNameHeading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Project Name → Heading 2">
      <div className="flex flex-col font-['Inter_Tight:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-left text-white w-full" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[32px] whitespace-pre-wrap">Tesla</p>
      </div>
    </div>
  );
}

function TextRows2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-center min-h-px min-w-px overflow-clip relative" data-name="Text Rows">
      <ProjectNameHeading2 />
    </div>
  );
}

function Columns2() {
  return (
    <div className="content-stretch flex items-end min-w-[200px] overflow-clip relative shrink-0 w-full" data-name="Columns">
      <TextRows2 />
    </div>
  );
}

function LinkPorjectCard2() {
  return (
    <a className="bg-[#171717] relative rounded-[12px] shrink-0 w-full" data-name="Link - Porject Card" href="https://bmdone.framer.website/works/tesla">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-start p-[12px] relative w-full">
          <ImageFrame2 />
          <Columns2 />
          <div className="absolute inset-0 rounded-[12px]" data-name="Border">
            <div aria-hidden="true" className="absolute border border-[#3d3d3d] border-solid inset-0 pointer-events-none rounded-[12px]" />
          </div>
        </div>
      </div>
    </a>
  );
}

function FZhayaCdcTgJqvgkz64MoSxJWmgJpg() {
  return (
    <div className="absolute inset-0 rounded-[12px]" data-name="fZhayaCdcTgJqvgkz64moSxJWmg.jpg">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[12px]">
        <img alt="" className="absolute h-[120.45%] left-0 max-w-none top-[-10.22%] w-full" src={imgFZhayaCdcTgJqvgkz64MoSxJWmgJpg} />
      </div>
    </div>
  );
}

function ProjectImage3() {
  return (
    <div className="absolute inset-0 rounded-[12px]" data-name="Project Image">
      <FZhayaCdcTgJqvgkz64MoSxJWmgJpg />
    </div>
  );
}

function ImageFrame3() {
  return (
    <div className="aspect-[350/193.63999938964844] overflow-clip relative rounded-[8px] shrink-0 w-full" data-name="Image Frame">
      <ProjectImage3 />
    </div>
  );
}

function ProjectNameHeading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Project Name → Heading 2">
      <div className="flex flex-col font-['Inter_Tight:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-left text-white w-full" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[32px] whitespace-pre-wrap">NBA</p>
      </div>
    </div>
  );
}

function TextRows3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-center min-h-px min-w-px overflow-clip relative" data-name="Text Rows">
      <ProjectNameHeading3 />
    </div>
  );
}

function Columns3() {
  return (
    <div className="content-stretch flex items-end min-w-[200px] overflow-clip relative shrink-0 w-full" data-name="Columns">
      <TextRows3 />
    </div>
  );
}

function LinkPorjectCard3() {
  return (
    <a className="bg-[#171717] relative rounded-[12px] shrink-0 w-full" data-name="Link - Porject Card" href="https://bmdone.framer.website/works/nba">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-start p-[12px] relative w-full">
          <ImageFrame3 />
          <Columns3 />
          <div className="absolute inset-0 rounded-[12px]" data-name="Border">
            <div aria-hidden="true" className="absolute border border-[#3d3d3d] border-solid inset-0 pointer-events-none rounded-[12px]" />
          </div>
        </div>
      </div>
    </a>
  );
}

function WorksCollection() {
  return (
    <div className="content-stretch cursor-pointer flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-name="Works Collection">
      <LinkPorjectCard />
      <LinkPorjectCard1 />
      <LinkPorjectCard2 />
      <LinkPorjectCard3 />
    </div>
  );
}

function Logo1() {
  return (
    <div className="absolute inset-0 rounded-[100px]" data-name="Logo">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[100px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgLogo} />
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[150px] relative shrink-0 w-[229px]" data-name="Container">
      <Logo1 />
    </div>
  );
}

function Component1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Component 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Component 1">
          <path d={svgPaths.p3a866e00} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function W8X0Jo64UPd0ULhrEmoW6FvsNcSvgFill() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-name="W8X0Jo64UPd0uLHREmoW6FVSNc.svg fill">
      <Component1 />
    </div>
  );
}

function W8X0Jo64UPd0ULhrEmoW6FvsNcSvg() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 items-start overflow-clip" data-name="W8X0Jo64UPd0uLHREmoW6FVSNc.svg">
      <W8X0Jo64UPd0ULhrEmoW6FvsNcSvgFill />
    </div>
  );
}

function Container15() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Container">
      <W8X0Jo64UPd0ULhrEmoW6FvsNcSvg />
    </div>
  );
}

function Background1() {
  return (
    <div className="aspect-[52/52] bg-[#3d3d3d] content-stretch flex items-center justify-center overflow-clip px-[14px] py-0 relative rounded-[12px] shrink-0" data-name="Background">
      <Container15 />
      <div className="absolute inset-0 rounded-[12px]" data-name="Border">
        <div aria-hidden="true" className="absolute border border-[#fff200] border-solid inset-0 pointer-events-none rounded-[12px]" />
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Inter_Tight:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-left text-white whitespace-nowrap">
        <p className="leading-[16px] whitespace-pre">Home</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Heading3 />
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Container">
      <Container16 />
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="cursor-pointer flex flex-col font-['Inter_Tight:Regular',sans-serif] justify-center leading-[14.4px] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.6)] text-left w-full whitespace-pre-wrap" role="link" tabIndex="0">
        <p className="mb-0">{`Working at the intersection of creative and digital `}</p>
        <p>design.</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[257.4px]" data-name="Container">
      <Container18 />
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3.45px] items-start justify-center min-h-px min-w-px relative" data-name="Container">
      <Container17 />
      <Container19 />
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex gap-[12px] items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Background1 />
      <Container20 />
    </div>
  );
}

function LinkMobile1() {
  return (
    <a className="bg-[#171717] cursor-pointer relative rounded-[12px] shrink-0 w-full" data-name="Link - Mobile" href="https://bmdone.framer.website/">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center p-[12px] relative w-full">
          <Container21 />
          <div className="absolute inset-0 rounded-[12px]" data-name="Border">
            <div aria-hidden="true" className="absolute border border-[#3d3d3d] border-solid inset-0 pointer-events-none rounded-[12px]" />
          </div>
        </div>
      </div>
    </a>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <LinkMobile1 />
    </div>
  );
}

function Component2() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Component 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Component 1">
          <path d={svgPaths.p3ad57f80} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ECdCiRxrU3Kj2Ut0NdskVdxYSvgFill() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-name="eCDCiRxrU3Kj2UT0ndskVdxY.svg fill">
      <Component2 />
    </div>
  );
}

function ECdCiRxrU3Kj2Ut0NdskVdxYSvg() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 items-start overflow-clip" data-name="eCDCiRxrU3Kj2UT0ndskVdxY.svg">
      <ECdCiRxrU3Kj2Ut0NdskVdxYSvgFill />
    </div>
  );
}

function Container23() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Container">
      <ECdCiRxrU3Kj2Ut0NdskVdxYSvg />
    </div>
  );
}

function Background2() {
  return (
    <div className="aspect-[52/52] bg-[#3d3d3d] content-stretch flex items-center justify-center overflow-clip px-[14px] py-0 relative rounded-[12px] shrink-0" data-name="Background">
      <Container23 />
      <div className="absolute inset-0 rounded-[12px]" data-name="Border">
        <div aria-hidden="true" className="absolute border border-[#fff200] border-solid inset-0 pointer-events-none rounded-[12px]" />
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Inter_Tight:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-left text-white whitespace-nowrap">
        <p className="leading-[16px] whitespace-pre">Thoughts</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Heading4 />
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Container">
      <Container24 />
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter_Tight:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.6)] text-left w-full" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[14.4px] whitespace-pre-wrap">Writings from my journey as a solopreneur.</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[257.4px]" data-name="Container">
      <Container26 />
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3.25px] items-start justify-center min-h-px min-w-px relative" data-name="Container">
      <Container25 />
      <Container27 />
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex gap-[12px] items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Background2 />
      <Container28 />
    </div>
  );
}

function LinkMobile2() {
  return (
    <a className="bg-[#171717] cursor-pointer relative rounded-[12px] shrink-0 w-full" data-name="Link - Mobile" href="https://bmdone.framer.website/thoughts">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center p-[12px] relative w-full">
          <Container29 />
          <div className="absolute inset-0 rounded-[12px]" data-name="Border">
            <div aria-hidden="true" className="absolute border border-[#3d3d3d] border-solid inset-0 pointer-events-none rounded-[12px]" />
          </div>
        </div>
      </div>
    </a>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <LinkMobile2 />
    </div>
  );
}

function Component3() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Component 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Component 1">
          <path d={svgPaths.pb727500} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Hyu3Kuv3Lh5VPWqBr3Rd8XUatASvgFill() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-name="hyu3KUV3lh5vPWqBR3Rd8XUatA.svg fill">
      <Component3 />
    </div>
  );
}

function Hyu3Kuv3Lh5VPWqBr3Rd8XUatASvg() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 items-start overflow-clip" data-name="hyu3KUV3lh5vPWqBR3Rd8XUatA.svg">
      <Hyu3Kuv3Lh5VPWqBr3Rd8XUatASvgFill />
    </div>
  );
}

function Container31() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Container">
      <Hyu3Kuv3Lh5VPWqBr3Rd8XUatASvg />
    </div>
  );
}

function Background3() {
  return (
    <div className="aspect-[52/52] bg-[#3d3d3d] content-stretch flex items-center justify-center overflow-clip px-[14px] py-0 relative rounded-[12px] shrink-0" data-name="Background">
      <Container31 />
      <div className="absolute inset-0 rounded-[12px]" data-name="Border">
        <div aria-hidden="true" className="absolute border border-[#fff200] border-solid inset-0 pointer-events-none rounded-[12px]" />
      </div>
    </div>
  );
}

function Heading5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Inter_Tight:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-left text-white whitespace-nowrap">
        <p className="leading-[16px] whitespace-pre">Shop</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Heading5 />
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Container">
      <Container32 />
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter_Tight:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.6)] text-left w-full" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[14.4px] whitespace-pre-wrap">Services and digital products. Take a look around.</p>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[257.4px]" data-name="Container">
      <Container34 />
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3.25px] items-start justify-center min-h-px min-w-px relative" data-name="Container">
      <Container33 />
      <Container35 />
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex gap-[12px] items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Background3 />
      <Container36 />
    </div>
  );
}

function LinkMobile3() {
  return (
    <a className="bg-[#171717] cursor-pointer relative rounded-[12px] shrink-0 w-full" data-name="Link - Mobile" href="https://bmdone.framer.website/shop">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center p-[12px] relative w-full">
          <Container37 />
          <div className="absolute inset-0 rounded-[12px]" data-name="Border">
            <div aria-hidden="true" className="absolute border border-[#3d3d3d] border-solid inset-0 pointer-events-none rounded-[12px]" />
          </div>
        </div>
      </div>
    </a>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <LinkMobile3 />
    </div>
  );
}

function Component4() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Component 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Component 1">
          <path d={svgPaths.p3bae2500} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function CVcCmK15GcEdCkaXhHoDrk6DIqSvgFill() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-name="CVcCmK15GcEdCkaXHHoDRK6dIQ.svg fill">
      <Component4 />
    </div>
  );
}

function CVcCmK15GcEdCkaXhHoDrk6DIqSvg() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 items-start overflow-clip" data-name="CVcCmK15GcEdCkaXHHoDRK6dIQ.svg">
      <CVcCmK15GcEdCkaXhHoDrk6DIqSvgFill />
    </div>
  );
}

function Container39() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Container">
      <CVcCmK15GcEdCkaXhHoDrk6DIqSvg />
    </div>
  );
}

function Background4() {
  return (
    <div className="aspect-[52/52] bg-[#3d3d3d] content-stretch flex items-center justify-center overflow-clip px-[14px] py-0 relative rounded-[12px] shrink-0" data-name="Background">
      <Container39 />
      <div className="absolute inset-0 rounded-[12px]" data-name="Border">
        <div aria-hidden="true" className="absolute border border-[#fff200] border-solid inset-0 pointer-events-none rounded-[12px]" />
      </div>
    </div>
  );
}

function Heading6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Inter_Tight:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-left text-white whitespace-nowrap">
        <p className="leading-[16px] whitespace-pre">Email</p>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Heading6 />
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Container">
      <Container40 />
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter_Tight:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.6)] text-left w-full" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[14.4px] whitespace-pre-wrap">{`Have a project in mind? Let's get connected!`}</p>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[257.4px]" data-name="Container">
      <Container42 />
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3.25px] items-start justify-center min-h-px min-w-px relative" data-name="Container">
      <Container41 />
      <Container43 />
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex gap-[12px] items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Background4 />
      <Container44 />
    </div>
  );
}

function LinkMobile4() {
  return (
    <a className="bg-[#171717] cursor-pointer relative rounded-[12px] shrink-0 w-full" data-name="Link - Mobile" href="https://bmdone.framer.website/contact">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center p-[12px] relative w-full">
          <Container45 />
          <div className="absolute inset-0 rounded-[12px]" data-name="Border">
            <div aria-hidden="true" className="absolute border border-[#3d3d3d] border-solid inset-0 pointer-events-none rounded-[12px]" />
          </div>
        </div>
      </div>
    </a>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <LinkMobile4 />
    </div>
  );
}

function Component5() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Component 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Component 1">
          <path d={svgPaths.p1a97ac40} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Tz6SlYm0FkObJdCv4YqlxtkmYSvgFill() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-name="TZ6SLYm0fkOBJdCV4YqlxtkmY.svg fill">
      <Component5 />
    </div>
  );
}

function Tz6SlYm0FkObJdCv4YqlxtkmYSvg() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 items-start overflow-clip" data-name="TZ6SLYm0fkOBJdCV4YqlxtkmY.svg">
      <Tz6SlYm0FkObJdCv4YqlxtkmYSvgFill />
    </div>
  );
}

function Container47() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Container">
      <Tz6SlYm0FkObJdCv4YqlxtkmYSvg />
    </div>
  );
}

function Background5() {
  return (
    <div className="aspect-[52/52] bg-[#3d3d3d] content-stretch flex items-center justify-center overflow-clip px-[14px] py-0 relative rounded-[12px] shrink-0" data-name="Background">
      <Container47 />
      <div className="absolute inset-0 rounded-[12px]" data-name="Border">
        <div aria-hidden="true" className="absolute border border-[#fff200] border-solid inset-0 pointer-events-none rounded-[12px]" />
      </div>
    </div>
  );
}

function Heading7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Inter_Tight:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-left text-white whitespace-nowrap">
        <p className="leading-[16px] whitespace-pre">Telegram</p>
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Heading7 />
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Container">
      <Container48 />
    </div>
  );
}

function Container50() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter_Tight:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.6)] text-left w-full" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[14.4px] whitespace-pre-wrap">Fast reply</p>
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[257.4px]" data-name="Container">
      <Container50 />
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3.25px] items-start justify-center min-h-px min-w-px relative" data-name="Container">
      <Container49 />
      <Container51 />
    </div>
  );
}

function Container53() {
  return (
    <div className="content-stretch flex gap-[12px] items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Background5 />
      <Container52 />
    </div>
  );
}

function LinkMobile5() {
  return (
    <a className="bg-[#171717] cursor-pointer relative rounded-[12px] shrink-0 w-full" data-name="Link - Mobile" href="https://t.me/Brandmaker1">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center p-[12px] relative w-full">
          <Container53 />
          <div className="absolute inset-0 rounded-[12px]" data-name="Border">
            <div aria-hidden="true" className="absolute border border-[#3d3d3d] border-solid inset-0 pointer-events-none rounded-[12px]" />
          </div>
        </div>
      </div>
    </a>
  );
}

function Container54() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <LinkMobile5 />
    </div>
  );
}

function ContentNotifications() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center justify-center relative shrink-0 w-full" data-name="Content → Notifications">
      <Container22 />
      <Container30 />
      <Container38 />
      <Container46 />
      <Container54 />
    </div>
  );
}

function NavMobileWorksFooter() {
  return (
    <div className="bg-black content-stretch flex flex-col items-center overflow-auto relative shrink-0 w-full" data-name="Nav - Mobile - Works Footer">
      <Container14 />
      <ContentNotifications />
    </div>
  );
}

function Content1() {
  return (
    <div className="bg-black relative shrink-0 w-full z-[1]" data-name="Content">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center pb-[8px] pt-0 px-[8px] relative w-full">
          <WorksCollection />
          <NavMobileWorksFooter />
        </div>
      </div>
    </div>
  );
}

function Background6() {
  return (
    <div className="bg-black content-stretch flex flex-col isolate items-center min-h-[780px] relative shrink-0 w-full" data-name="Background">
      <NavMobileWorks />
      <Content1 />
    </div>
  );
}

function Component6() {
  return (
    <div className="h-[16px] relative shrink-0 w-[11px]" data-name="Component 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 16">
        <g clipPath="url(#clip0_1_811)" id="Component 1">
          <path d={svgPaths.p1daa1500} fill="var(--fill-0, #231F20)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_811">
            <rect fill="white" height="16" width="11" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ImageFill() {
  return (
    <div className="content-stretch flex flex-col h-[16px] items-start overflow-clip relative shrink-0 w-[11px]" data-name="image fill">
      <Component6 />
    </div>
  );
}

function Madeinframer() {
  return (
    <div className="content-stretch flex flex-col h-[16px] items-start relative shrink-0 w-[11px]" data-name="madeinframer">
      <ImageFill />
    </div>
  );
}

function Component7() {
  return (
    <div className="h-[11px] relative shrink-0 w-[92px]" data-name="Component 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 92 11">
        <g clipPath="url(#clip0_1_814)" id="Component 1">
          <path d={svgPaths.p36a44870} fill="var(--fill-0, #231F20)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_814">
            <rect fill="white" height="11" width="92" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ImageFill1() {
  return (
    <div className="content-stretch flex flex-col h-[11px] items-start overflow-clip relative shrink-0 w-[92px]" data-name="image fill">
      <Component7 />
    </div>
  );
}

function ImgFramerCustomSiteBuilder() {
  return (
    <div className="content-stretch flex flex-col h-[11px] items-start relative shrink-0 w-[92px]" data-name="Img - Framer - Custom site builder">
      <ImageFill1 />
    </div>
  );
}

function Container55() {
  return (
    <div className="absolute content-stretch flex gap-[10px] inset-[27.78%_10.21%] items-center" data-name="Container">
      <Madeinframer />
      <ImgFramerCustomSiteBuilder />
    </div>
  );
}

function LinkLight() {
  return (
    <a className="bg-white block cursor-pointer h-[36px] overflow-clip relative rounded-[10px] shadow-[0px_0.637px_1.147px_-1.125px_rgba(0,0,0,0.26),0px_1.932px_3.477px_-2.25px_rgba(0,0,0,0.24),0px_5.106px_9.191px_-3.375px_rgba(0,0,0,0.19),0px_16px_28.8px_-4.5px_rgba(0,0,0,0.03)] shrink-0 w-[142px]" data-name="Link → Light" href="https://www.framer.com/">
      <Container55 />
    </a>
  );
}

function Container56() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <LinkLight />
    </div>
  );
}

function Container57() {
  return (
    <div className="absolute bottom-[1238.56px] content-stretch flex items-start justify-end left-0 p-[20px] w-[390px]" data-name="Container">
      <Container56 />
    </div>
  );
}

function Body() {
  return (
    <div className="bg-black content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Body">
      <Container57 />
      <Background6 />
    </div>
  );
}

function Component8() {
  return (
    <div className="h-[15px] relative shrink-0 w-[20px]" data-name="Component 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 15">
        <g id="Component 1">
          <path clipRule="evenodd" d={svgPaths.p1f970900} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Component9() {
  return (
    <div className="absolute left-[-1007px] size-[14px] top-[-1003.5px]" data-name="Component 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Component 1" opacity="0">
          <path d={svgPaths.p16eefb00} fill="var(--fill-0, #E4E7ED)" id="Vector" />
          <path d="M4 4L10 10M10 4L4 10" id="Vector_2" stroke="var(--stroke-0, black)" />
        </g>
      </svg>
    </div>
  );
}

function ButtonWriterSidePanelButton() {
  return (
    <div className="bg-black content-stretch flex items-center justify-center px-[6px] py-px relative rounded-bl-[6px] rounded-tl-[6px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.15)] shrink-0 size-[36px]" data-name="Button - writer-side-panel-button">
      <Component8 />
      <Component9 />
    </div>
  );
}

function Container58() {
  return (
    <div className="absolute content-stretch flex flex-col items-start right-[-389.99px] top-[-1130.56px]" data-name="Container">
      <ButtonWriterSidePanelButton />
    </div>
  );
}

function WriterSidePanelButton() {
  return (
    <div className="relative shrink-0 size-[0.01px]" data-name="writer-side-panel-button">
      <Container58 />
    </div>
  );
}

export default function Component390WDefault() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="390w default">
      <Body />
      <WriterSidePanelButton />
    </div>
  );
}