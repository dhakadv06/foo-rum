'use client';

import { useToast } from '../../../contexts/ToastContext';
import Image from 'next/image';

interface ComposerButtonProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  bgColor?: string;
  rounded?: string;
  onClick?: () => void;
}

const ComposerButton: React.FC<ComposerButtonProps> = ({
  src,
  alt,
  width,
  height,
  bgColor = 'bg-transparent',
  rounded = 'rounded-[6px]',
  onClick
}) => {
  const { showToast } = useToast();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      showToast('Function not implemented', 'info');
    }
  };

  return (
    <div 
      className={`w-[30px] h-[30px] ${bgColor} ${rounded} flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity`}
      onClick={handleClick}
    >
      <Image 
        src={src} 
        alt={alt} 
        width={width} 
        height={height} 
      />
    </div>
  );
};

export default ComposerButton;
