"use client";

import React from 'react';
import { LucideIcon } from 'lucide-react';

interface BenefitCardProps {
  icon: LucideIcon;
  text: string;
  delay: string;
  isVisible: boolean;
}

export const BenefitCard: React.FC<BenefitCardProps> = ({ icon: Icon, text, delay, isVisible }) => {
  return (
    <div
      className={`flex items-center p-4 bg-white/30 backdrop-blur-sm rounded-2xl border border-white/20 transform transition-all duration-700 hover:scale-105 hover:bg-white/40 hover:shadow-lg hover:shadow-pink-500/10 ${delay} ${
        isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
      }`}
    >
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 via-rose-400 to-emerald-400 flex items-center justify-center mr-4 shadow-lg shadow-pink-500/25 animate-pulse">
        <Icon className="w-5 h-5 text-white" />
      </div>
      <span className="text-gray-700 font-medium text-sm">{text}</span>
    </div>
  );
};