"use client";

import React from 'react';

interface EarlyAccessBannerProps {
  isVisible: boolean;
}

export const EarlyAccessBanner: React.FC<EarlyAccessBannerProps> = ({ isVisible }) => {
  return (
    <div className={`mx-6 mb-6 transform transition-all duration-1000 delay-1200 ${isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-4 opacity-0 scale-95'}`}>
      <div className="bg-gradient-to-r from-pink-400/80 via-rose-400/80 to-pink-500/80 backdrop-blur-sm rounded-2xl p-4 text-center shadow-lg shadow-pink-500/25 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent animate-pulse"></div>
        <p className="text-white font-bold text-xs tracking-wider uppercase relative">
          🌟 Free Early Access For the First 100 Users 🌟
        </p>
      </div>
    </div>
  );
};