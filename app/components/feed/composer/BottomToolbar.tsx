'use client';

import Image from 'next/image';
import ComposerButton from './ComposerButton';
import { useAuthContext } from '../../../contexts/AuthContext';
import { useToast } from '../../../contexts/ToastContext';
import { MainTextAreaRef } from './MainTextArea';

interface BottomToolbarProps {
  textAreaRef: React.RefObject<MainTextAreaRef>;
  onPostCreated?: () => void;
}

const BottomToolbar: React.FC<BottomToolbarProps> = ({ textAreaRef, onPostCreated }) => {
  const { isAuthenticated } = useAuthContext();
  const { showToast } = useToast();

  const handleSendClick = () => {
    if (!isAuthenticated) {
      return;
    }

    const text = textAreaRef.current?.getText() || '';
    
    if (!text.trim()) {
      showToast("Enter your feeling", 'error', 3000);
      return;
    }

    textAreaRef.current?.clearText();
    
    showToast("Post created successfully!", 'success', 2000);
    
    if (onPostCreated) {
      onPostCreated();
    }
  };

  return (
    <div className="pl-2 pr-4.5 pt-1.5 pb-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1">
          <ComposerButton
            src="/composer/plus.svg"
            alt="Plus"
            width={18}
            height={18}
            bgColor="bg-black/6"
            rounded="rounded-[10px]"
          />
          
          <ComposerButton
            src="/composer/mic.svg"
            alt="Microphone"
            width={18}
            height={18}
          />
          
          <ComposerButton
            src="/composer/video-camera.svg"
            alt="Video Camera"
            width={18}
            height={18}
          />
        </div>
        
        <div className="flex items-center justify-center">
          <button 
            onClick={handleSendClick}
            className="cursor-pointer hover:opacity-80 transition-opacity"
          >
            <Image 
              src="/composer/send.svg" 
              alt="Send" 
              width={24} 
              height={24} 
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BottomToolbar;
