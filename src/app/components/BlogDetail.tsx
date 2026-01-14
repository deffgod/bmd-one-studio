import { BlogPost } from '@/data/database';

interface BlogDetailProps {
  post: BlogPost;
  onBack: () => void;
}

export function BlogDetail({ post, onBack }: BlogDetailProps) {
  // Simple markdown-like content rendering
  const renderContent = (content: string) => {
    const lines = content.split('\n');
    const elements: JSX.Element[] = [];
    let currentParagraph: string[] = [];
    let inHeading = false;
    let headingLevel = 0;

    lines.forEach((line, index) => {
      // Check for headings
      if (line.startsWith('## ')) {
        if (currentParagraph.length > 0) {
          elements.push(
            <p key={`p-${index}`} className="text-[16px] font-['Inter_Tight',sans-serif] text-[rgba(255,255,255,0.8)] leading-[1.6] mb-[16px]">
              {currentParagraph.join(' ')}
            </p>
          );
          currentParagraph = [];
        }
        elements.push(
          <h2 key={`h2-${index}`} className="text-[32px] font-['Inter_Tight',sans-serif] font-semibold text-white mb-[16px] mt-[32px]">
            {line.replace('## ', '')}
          </h2>
        );
        return;
      }

      // Check for numbered lists
      if (/^\d+\.\s/.test(line)) {
        if (currentParagraph.length > 0) {
          elements.push(
            <p key={`p-${index}`} className="text-[16px] font-['Inter_Tight',sans-serif] text-[rgba(255,255,255,0.8)] leading-[1.6] mb-[16px]">
              {currentParagraph.join(' ')}
            </p>
          );
          currentParagraph = [];
        }
        const listItem = line.replace(/^\d+\.\s/, '');
        elements.push(
          <li key={`li-${index}`} className="text-[16px] font-['Inter_Tight',sans-serif] text-[rgba(255,255,255,0.8)] leading-[1.6] mb-[8px]">
            {listItem}
          </li>
        );
        return;
      }

      // Regular paragraph
      if (line.trim() === '') {
        if (currentParagraph.length > 0) {
          elements.push(
            <p key={`p-${index}`} className="text-[16px] font-['Inter_Tight',sans-serif] text-[rgba(255,255,255,0.8)] leading-[1.6] mb-[16px]">
              {currentParagraph.join(' ')}
            </p>
          );
          currentParagraph = [];
        }
      } else {
        currentParagraph.push(line.trim());
      }
    });

    // Add remaining paragraph
    if (currentParagraph.length > 0) {
      elements.push(
        <p key="p-final" className="text-[16px] font-['Inter_Tight',sans-serif] text-[rgba(255,255,255,0.8)] leading-[1.6] mb-[16px]">
          {currentParagraph.join(' ')}
        </p>
      );
    }

    // Wrap list items in ul
    const wrappedElements: JSX.Element[] = [];
    let currentList: JSX.Element[] = [];

    elements.forEach((element, index) => {
      if (element.type === 'li') {
        currentList.push(element);
      } else {
        if (currentList.length > 0) {
          wrappedElements.push(
            <ul key={`ul-${index}`} className="list-decimal list-inside mb-[16px] space-y-[8px] ml-[20px]">
              {currentList}
            </ul>
          );
          currentList = [];
        }
        wrappedElements.push(element);
      }
    });

    if (currentList.length > 0) {
      wrappedElements.push(
        <ul key="ul-final" className="list-decimal list-inside mb-[16px] space-y-[8px] ml-[20px]">
          {currentList}
        </ul>
      );
    }

    return wrappedElements;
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
        Назад к блогу
      </button>

      {/* Featured Image */}
      {post.featuredImage && (
        <div className="bg-[#171717] rounded-[12px] overflow-hidden border border-[#3d3d3d]">
          <div className="aspect-[16/9] overflow-hidden">
            <img
              src={post.featuredImage}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="bg-[#171717] rounded-[12px] p-[24px] border border-[#3d3d3d]">
        <h1 className="text-[48px] font-['Inter_Tight',sans-serif] font-semibold text-white mb-[16px]">
          {post.title}
        </h1>

        {/* Meta Information */}
        <div className="flex flex-wrap items-center gap-[16px] mb-[32px] text-[14px] font-['Inter_Tight',sans-serif] text-[rgba(255,255,255,0.6)]">
          <span>{new Date(post.date).toLocaleDateString('ru-RU', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          <span>•</span>
          <span>{post.author}</span>
          {post.readTime && (
            <>
              <span>•</span>
              <span>{post.readTime} мин чтения</span>
            </>
          )}
        </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="mb-[32px]">
            <div className="flex flex-wrap gap-[8px]">
              {post.tags.map((tag, index) => (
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

        {/* Content */}
        <div className="prose prose-invert max-w-none">
          {renderContent(post.content)}
        </div>
      </div>
    </div>
  );
}
