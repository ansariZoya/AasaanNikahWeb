"use client";

import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hover?: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className = "", 
  onClick, 
  hover = true,
  onMouseEnter,
  onMouseLeave
}) => (
  <div 
    className={`bg-white/20 backdrop-blur-2xl rounded-3xl border border-white/30 shadow-xl shadow-pink-500/10 transition-all duration-500 ${
      hover ? 'hover:shadow-2xl hover:shadow-pink-500/20 hover:scale-105 hover:-translate-y-2' : ''
    } ${className}`}
    onClick={onClick}
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
  >
    <div className="relative overflow-hidden rounded-3xl">
      {children}
    </div>
  </div>
);