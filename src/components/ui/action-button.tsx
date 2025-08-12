"use client";

import React from 'react';
import { Check } from 'lucide-react';

interface ActionButtonProps {
  onClick: () => void;
  disabled: boolean;
  isLoading: boolean;
  isSuccess: boolean;
}

export const ActionButton: React.FC<ActionButtonProps> = ({ onClick, disabled, isLoading, isSuccess }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full py-4 px-6 rounded-2xl font-semibold text-white relative overflow-hidden transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 ${
        isSuccess 
          ? 'bg-gradient-to-r from-emerald-500 to-green-500' 
          : 'bg-gradient-to-r from-pink-500 via-rose-500 to-emerald-500 hover:shadow-2xl hover:shadow-pink-500/25'
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
      <span className="relative flex items-center justify-center">
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
            Sending OTP...
          </>
        ) : isSuccess ? (
          <>
            <Check className="w-5 h-5 mr-2" />
            OTP Sent Successfully!
          </>
        ) : (
          'Get Started With OTP'
        )}
      </span>
    </button>
  );
};