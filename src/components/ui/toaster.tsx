"use client";

import React from 'react';

// Simple toast component without external dependencies
interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  onClose?: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'info', onClose }) => {
  const bgColor = {
    success: 'bg-emerald-500',
    error: 'bg-red-500',
    info: 'bg-blue-500'
  }[type];

  return (
    <div className={`${bgColor} text-white px-4 py-2 rounded-lg shadow-lg`}>
      <div className="flex items-center justify-between">
        <span>{message}</span>
        {onClose && (
          <button onClick={onClose} className="ml-2 text-white hover:text-gray-200">
            ×
          </button>
        )}
      </div>
    </div>
  );
};

export const Toaster: React.FC = () => {
  return <div id="toast-container" className="fixed top-4 right-4 z-50 space-y-2" />;
};