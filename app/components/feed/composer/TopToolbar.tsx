'use client';

import Image from 'next/image';

interface ToolbarFormatButtonProps {
  icon: string;
  alt: string;
  isActive: boolean;
  onClick: () => void;
}

const ToolbarFormatButton: React.FC<ToolbarFormatButtonProps> = ({ 
  icon, 
  alt, 
  isActive, 
  onClick 
}) => {
  return (
    <button
      onClick={onClick}
      className={`w-[30px] h-[30px] rounded-[7px] flex items-center justify-center relative z-10 transition-colors ${
        isActive ? 'text-blue-600' : 'text-gray-600 hover:text-gray-800'
      }`}
    >
      <Image 
        src={icon} 
        alt={alt} 
        width={16} 
        height={16} 
      />
    </button>
  );
};

interface TopToolbarProps {
  activeFormat: string | null;
  activeListFormat: string | null;
  isQuotesActive: boolean;
  isScriptActive: boolean;
  indicatorPosition: number;
  listIndicatorPosition: number;
  quotesScriptIndicatorPosition: number;
  isSwitching: boolean;
  isListSwitching: boolean;
  handleFormatClick: (format: string) => void;
  handleListFormatClick: (format: string) => void;
  handleQuotesClick: () => void;
  handleScriptClick: () => void;
  handleTrashClick: () => void;
}

const TopToolbar: React.FC<TopToolbarProps> = ({
  activeFormat,
  activeListFormat,
  isQuotesActive,
  isScriptActive,
  indicatorPosition,
  listIndicatorPosition,
  quotesScriptIndicatorPosition,
  isSwitching,
  isListSwitching,
  handleFormatClick,
  handleListFormatClick,
  handleQuotesClick,
  handleScriptClick,
  handleTrashClick
}) => {
  return (
    <div className="flex justify-between pt-1.5 pb-3.5 px-2.5">
      <div className="h-10 bg-black/3 rounded-[10px] p-1 flex items-start">
        <div className="bg-white rounded-[7px] flex items-center justify-between pl-2 pr-1 h-8">
          <span className="text-xs font-medium">Paragraph</span>
          <Image 
            src="/composer/chevron-down.svg" 
            alt="Dropdown" 
            width={10} 
            height={10} 
            className="ml-2.5"
          />
        </div>
        
        <div className="flex ml-6 relative">
          <div 
            className={`absolute top-0 h-8 w-7.5 bg-white rounded-[7px] shadow-[0_1px_7px_rgba(0,0,0,0.09)] z-0 ${
              activeFormat 
                ? `left-[${indicatorPosition}px] w-7.5 opacity-100` 
                : `left-[${indicatorPosition}px] w-7.5 opacity-0`
            }`}
            style={{ 
              left: `${indicatorPosition}px`,
              transition: isSwitching 
                ? 'left 300ms ease-in-out, opacity 200ms ease-in-out' 
                : 'opacity 200ms ease-in-out'
            }}
          />
          
          <ToolbarFormatButton
            icon="/composer/text-bold.svg"
            alt="Bold"
            isActive={activeFormat === 'bold'}
            onClick={() => handleFormatClick('bold')}
          />
          
          <ToolbarFormatButton
            icon="/composer/text-italic.svg"
            alt="Italic"
            isActive={activeFormat === 'italic'}
            onClick={() => handleFormatClick('italic')}
          />
          
          <ToolbarFormatButton
            icon="/composer/text-underline.svg"
            alt="Underline"
            isActive={activeFormat === 'underline'}
            onClick={() => handleFormatClick('underline')}
          />
        </div>

        <div className="w-px h-8 bg-black/10 mx-2"></div>
        
        <div className="ml-3 mr-4 flex relative">
          <div 
            className={`absolute top-0 h-8 w-7.5 bg-white rounded-[7px] shadow-[0_1px_7px_rgba(0,0,0,0.09)] z-0 ${
              activeListFormat 
                ? `left-[${listIndicatorPosition}px] w-7.5 opacity-100` 
                : `left-[${listIndicatorPosition}px] w-7.5 opacity-0`
            }`}
            style={{ 
              left: `${listIndicatorPosition}px`,
              transition: isListSwitching 
                ? 'left 300ms ease-in-out, opacity 200ms ease-in-out' 
                : 'opacity 200ms ease-in-out'
            }}
          />
          
          <ToolbarFormatButton
            icon="/composer/list-ordered.svg"
            alt="Ordered List"
            isActive={activeListFormat === 'ordered'}
            onClick={() => handleListFormatClick('ordered')}
          />
          
          <ToolbarFormatButton
            icon="/composer/list-unordered.svg"
            alt="Unordered List"
            isActive={activeListFormat === 'unordered'}
            onClick={() => handleListFormatClick('unordered')}
          />
        </div>

        <div className="w-px h-8 bg-black/10 mx-2"></div>

        <div className="flex relative mx-3">
          <div 
            className={`absolute top-0 h-8 w-7.5 bg-white rounded-[7px] shadow-[0_1px_7px_rgba(0,0,0,0.09)] z-0 ${
              (isQuotesActive || isScriptActive) ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ 
              left: `${quotesScriptIndicatorPosition}px`,
              transition: 'opacity 200ms ease-in-out'
            }}
          />
          
          <ToolbarFormatButton
            icon="/composer/quotes.svg"
            alt="Quotes"
            isActive={isQuotesActive}
            onClick={handleQuotesClick}
          />
          
          <ToolbarFormatButton
            icon="/composer/script.svg"
            alt="Script"
            isActive={isScriptActive}
            onClick={handleScriptClick}
          />
        </div>
      </div>
      
      <button
        onClick={handleTrashClick}
        className="w-10 h-10 bg-[#FF0000]/15 rounded-[10px] flex items-center justify-center"
      >
        <Image 
          src="/composer/trash.svg" 
          alt="Delete" 
          width={16} 
          height={16} 
        />
      </button>
    </div>
  );
};

export default TopToolbar;

