"use client";

import React from 'react';
import { Check } from 'lucide-react';

interface SuccessOverlayProps {
  isVisible: boolean;
}

export const SuccessOverlay: React.FC<SuccessOverlayProps> = ({ isVisible }) => {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-emerald-500/20 to-green-500/20 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
      <div className="bg-white/90 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl animate-scale-in">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-emerald-400 to-green-400 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
            <Check className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Welcome Aboard! 🎉</h3>
          <p className="text-gray-600 text-sm">Your journey to find your perfect match begins now</p>
        </div>
      </div>
    </div>
  );
};