import { useEffect, useState } from 'react';
import AuthForm from '../auth/AuthForm';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess?: () => void;
}

export default function Modal({ isOpen, onClose, onAuthSuccess }: ModalProps) {
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
      setIsAnimating(true);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const handleModeChange = (mode: 'signin' | 'signup') => {
    setAuthMode(mode);
  };

  const handleClose = () => {
    setIsAnimating(false);
    setTimeout(() => {
      onClose();
    }, 200);
  };

  if (!isOpen) return null;

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-300 ease-out ${
        isAnimating ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={handleClose}
    >
      <div className={`absolute inset-0 bg-black transition-opacity duration-300 ease-out ${
        isAnimating ? 'opacity-45' : 'opacity-0'
      }`}></div>
      
      <div 
        className={`relative z-10 bg-white rounded-[30px] w-full max-w-[496px] mx-4 overflow-hidden transition-all duration-300 ease-out transform ${
          isAnimating 
            ? 'opacity-100 scale-100 translate-y-0' 
            : 'opacity-0 scale-95 translate-y-4'
        }`}
        onClick={(e) => e.stopPropagation()}
        style={{
          animationDuration: '1s',
          animationTimingFunction: 'cubic-bezier(0.075, 0.82, 0.165, 1)',
          animationDelay: '0s',
          animationIterationCount: '1',
          animationDirection: 'normal',
          animationFillMode: 'forwards',
          animationPlayState: 'running',
          animationTimeline: 'auto',
          animationRangeStart: 'normal',
          animationRangeEnd: 'normal'
        }}
      >
        <AuthForm 
          mode={authMode} 
          onModeChange={handleModeChange}
          isInModal={true}
          onAuthSuccess={onAuthSuccess}
        />
      </div>
    </div>
  );
}
