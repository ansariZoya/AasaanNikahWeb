"use client";

import React from 'react';

interface QuoteSectionProps {
  isVisible: boolean;
}

export const QuoteSection: React.FC<QuoteSectionProps> = ({ isVisible }) => {
  return (
    <div className={`mx-6 mb-8 transform transition-all duration-1000 delay-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
      <div className="bg-white/25 backdrop-blur-sm rounded-2xl p-6 border border-white/20 relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-400 to-pink-400 rounded-r-full"></div>
        <p className="font-serif text-emerald-800 text-sm leading-relaxed italic mb-3 pl-4">
          "And among His signs is that He created for you mates from among yourselves, that you may dwell in tranquility with them, and He has put love and mercy between your hearts."
        </p>
        <p className="text-xs text-gray-500 text-right font-medium">— Quran 30:21</p>
      </div>
    </div>
  );
};