"use client";

import React from 'react';

interface EnhancedGlowButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary";
  disabled?: boolean;
}

export const EnhancedGlowButton: React.FC<EnhancedGlowButtonProps> = ({ 
  children, 
  onClick, 
  className = "", 
  variant = "primary",
  disabled = false
}) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`relative overflow-hidden transform transition-all duration-300 hover:scale-105 active:scale-95 group disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 ${className}`}
  >
    {/* Animated gradient background */}
    <div className={`absolute inset-0 ${
      variant === "primary" 
        ? "bg-gradient-to-r from-emerald-500 via-pink-500 to-rose-500" 
        : "bg-gradient-to-r from-pink-400 via-purple-500 to-purple-600"
    } opacity-90`} />
    
    {/* Animated shine effect */}
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transform -translate-x-full group-hover:translate-x-full transition-all duration-1000 ease-out" />
    
    {/* Pulsing glow effect */}
    <div className={`absolute inset-0 ${
      variant === "primary" 
        ? "bg-gradient-to-r from-emerald-400 via-pink-400 to-rose-400" 
        : "bg-gradient-to-r from-pink-300 via-purple-400 to-purple-500"
    } opacity-0 group-hover:opacity-50 blur-xl animate-pulse`} />
    
    {/* Hover overlay */}
    <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    
    {/* Content */}
    <div className="relative z-10 flex items-center justify-center space-x-2 transform group-hover:scale-105 transition-transform duration-300">
      {children}
    </div>
    
    {/* Floating sparkles */}
    <div className="absolute top-1 right-2 w-1 h-1 bg-white rounded-full opacity-0 group-hover:opacity-100 animate-ping" style={{ animationDelay: '0s' }} />
    <div className="absolute bottom-2 left-3 w-1 h-1 bg-white rounded-full opacity-0 group-hover:opacity-100 animate-ping" style={{ animationDelay: '0.5s' }} />
    <div className="absolute top-3 left-1/2 w-1 h-1 bg-white rounded-full opacity-0 group-hover:opacity-100 animate-ping" style={{ animationDelay: '1s' }} />
  </button>
);