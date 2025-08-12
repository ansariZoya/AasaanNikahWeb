"use client";

import React from 'react';
import { LucideIcon } from 'lucide-react';

interface EnhancedFloatingInputProps {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  icon?: LucideIcon;
}

export const EnhancedFloatingInput: React.FC<EnhancedFloatingInputProps> = ({ 
  label, 
  type = "text", 
  value, 
  onChange, 
  placeholder, 
  icon: Icon 
}) => (
  <div className="relative group">
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full p-4 pt-6 rounded-2xl border border-white/30 bg-white/20 backdrop-blur-xl focus:border-emerald-400/50 focus:ring-1 focus:ring-emerald-400/50 transition-all duration-300 text-gray-900 placeholder-transparent peer shadow-lg hover:shadow-xl"
    />
    <label className="absolute left-4 top-2 text-xs text-gray-600 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:top-2 peer-focus:text-xs peer-focus:text-emerald-600">
      {label}
    </label>
    {Icon && <Icon className="absolute right-4 top-1/2 transform -translate-y-1/2 text-emerald-500 w-5 h-5" />}
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-400/10 to-emerald-400/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
  </div>
);