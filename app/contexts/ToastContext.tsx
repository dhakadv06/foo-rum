"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import Toast from '../components/common/Toast';

export interface ToastData {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
}

interface ToastContextType {
  showToast: (message: string, type: 'success' | 'error' | 'info' | 'warning', duration?: number, replaceAll?: boolean) => void;
  hideToast: (id: string) => void;
  clearAllToasts: () => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

interface ToastProviderProps {
  children: ReactNode;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const hideToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  }, []);

  const clearAllToasts = useCallback(() => {
    setToasts([]);
  }, []);

  const showToast = useCallback((message: string, type: 'success' | 'error' | 'info' | 'warning', duration: number = 3000, replaceAll: boolean = false) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newToast: ToastData = { id, message, type, duration };
    
    setToasts(prev => {
      if (replaceAll) {
        // Replace all existing toasts with the new one
        return [newToast];
      } else {
        // Replace existing toasts of the same type instead of stacking
        const filteredToasts = prev.filter(toast => toast.type !== type);
        return [...filteredToasts, newToast];
      }
    });

    // Auto-remove toast after duration
    if (duration > 0) {
      setTimeout(() => {
        hideToast(id);
      }, duration);
    }
  }, [hideToast]);

  return (
    <ToastContext.Provider value={{ showToast, hideToast, clearAllToasts }}>
      {children}
      {/* Global Toast Container */}
      <div className="fixed top-4 left-0 right-0 z-50 flex flex-col items-center gap-2 pointer-events-none">
        <div className="ml-60 md:ml-80 px-4 max-w-md">
          {toasts.map((toast) => (
            <div key={toast.id} className="pointer-events-auto w-full">
              <Toast
                message={toast.message}
                type={toast.type}
                show={true}
                onHide={() => hideToast(toast.id)}
              />
            </div>
          ))}
        </div>
      </div>
    </ToastContext.Provider>
  );
};
