"use client";

import { useEffect, useState, useCallback } from "react";
import { CheckCircle, XCircle } from "lucide-react";

export interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
  show?: boolean;
  onHide?: () => void;
}

export default function Toast({ 
  message, 
  type, 
  duration = 3000, 
  show = true,
  onHide
}: ToastProps) {
  const [isVisible, setIsVisible] = useState(show);
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);

  const handleHide = useCallback(() => {
    setIsAnimatingOut(true);
    // Wait for animation to complete before hiding
    setTimeout(() => {
      setIsVisible(false);
      setIsAnimatingOut(false);
      onHide?.();
    }, 300); // Match animation duration
  }, [onHide]);

  useEffect(() => {
    if (show) {
      setIsVisible(true);
      setIsAnimatingOut(false);
    } else {
      handleHide();
    }
  }, [show, handleHide]);

  useEffect(() => {
    if (isVisible && duration > 0) {
      const timer = setTimeout(() => {
        handleHide();
      }, duration);
      
      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, handleHide]);

  if (!isVisible) return null;

  const getToastStyles = () => {
    const baseStyles = "bg-white rounded-xl shadow-lg px-6 py-4 border border-gray-100 flex items-center gap-3";
    const animationClass = isAnimatingOut ? "animate-slideOut" : "animate-slideIn";
    
    switch (type) {
      case 'success':
        return `${baseStyles} ${animationClass} text-green-700`;
      case 'error':
        return `${baseStyles} ${animationClass} text-red-700`;
      case 'warning':
        return `${baseStyles} ${animationClass} text-yellow-700`;
      case 'info':
        return `${baseStyles} ${animationClass} text-blue-700`;
      default:
        return `${baseStyles} ${animationClass}`;
    }
  };

  const getIcon = () => {
    const iconClass = "w-5 h-5 flex-shrink-0";
    
    switch (type) {
      case 'success':
        return <CheckCircle className={`${iconClass} text-green-500`} />;
      case 'error':
        return <XCircle className={`${iconClass} text-red-500`} />;
      case 'warning':
        return <XCircle className={`${iconClass} text-yellow-500`} />;
      case 'info':
        return <CheckCircle className={`${iconClass} text-blue-500`} />;
      default:
        return null;
    }
  };

  return (
    <div className={`${getToastStyles()} relative z-60`}>
      {getIcon()}
      <span className="font-medium text-sm">{message}</span>
    </div>
  );
}
