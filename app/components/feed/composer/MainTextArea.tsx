'use client';

import { useState, forwardRef, useImperativeHandle } from 'react';
import Image from 'next/image';
import Modal from '../../common/Modal';
import { useAuthContext } from '../../../contexts/AuthContext';
import { useToast } from '../../../contexts/ToastContext';

export interface MainTextAreaRef {
  getText: () => string;
  clearText: () => void;
}

interface MainTextAreaProps {
  onPostCreated?: () => void;
}

const MainTextArea = forwardRef<MainTextAreaRef, MainTextAreaProps>(({ onPostCreated: _onPostCreated }, ref) => { // eslint-disable-line @typescript-eslint/no-unused-vars
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [text, setText] = useState('');
  const { isAuthenticated } = useAuthContext();
  const { showToast } = useToast();
  
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  useImperativeHandle(ref, () => ({
    getText: () => text,
    clearText: () => setText('')
  }));

  const handleTextAreaClick = () => {
    if (!isAuthenticated) {
      openModal();
    }
  };

  const handleEmotionClick = () => {
    showToast("Function not implemented", 'info', 2000);
  };

  const handleAuthSuccess = () => {
    closeModal();
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (isAuthenticated) {
      setText(e.target.value);
    }
  };

  return (
    <>
      <div className="px-3 border-b border-black/13">
        <div className="relative">
          <textarea
            className="w-full min-h-[120px] pl-9 text-black text-sm leading-relaxed resize-none focus:outline-none cursor-pointer"
            placeholder="How are you feeling today?"
            style={{
              fontSize: '14px',
              fontWeight: '500'
            }}
            onClick={handleTextAreaClick}
            readOnly={!isAuthenticated}
            value={text}
            onChange={handleTextChange}
          />
          <button className="absolute top-[2px] left-2" onClick={handleEmotionClick}>
            <Image
              src="/composer/emotion-smile.svg"
              alt="Emotion"
              width={18}
              height={18}
            />
          </button>
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        onAuthSuccess={handleAuthSuccess}
      />
    </>
  );
});

MainTextArea.displayName = 'MainTextArea';

export default MainTextArea;
