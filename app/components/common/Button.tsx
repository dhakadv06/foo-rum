import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
}

export default function Button({ 
  children, 
  onClick, 
  type = 'button', 
  disabled = false,
  className = ''
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`w-full bg-[#5057EA] text-white font-bold text-sm py-3 px-4 rounded-[11px] hover:bg-[#4047D4] transition-colors disabled:opacity-50 disabled:cursor-not-allowed relative z-10 ${className}`}
    >
      {children}
    </button>
  );
}
