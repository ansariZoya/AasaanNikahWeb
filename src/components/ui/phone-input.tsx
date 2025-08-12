"use client";

import React from 'react';
import { Phone } from 'lucide-react';

interface PhoneInputProps {
  value: string;
  onChange: (value: string) => void;
}

export const PhoneInput: React.FC<PhoneInputProps> = ({ value, onChange }) => {
  const formatPhoneNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length === 0) return '';
    if (cleaned.length <= 3) return `+1 (${cleaned}`;
    if (cleaned.length <= 6) return `+1 (${cleaned.slice(0, 3)}) ${cleaned.slice(3)}`;
    return `+1 (${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    onChange(formatted);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Mobile Number
      </label>
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Phone className="h-5 w-5 text-gray-400 group-focus-within:text-emerald-500 transition-colors duration-300" />
        </div>
        <input
          type="tel"
          value={value}
          onChange={handlePhoneChange}
          placeholder="+1 (555) 123-4567"
          maxLength={17}
          className="w-full pl-12 pr-4 py-4 bg-white/40 backdrop-blur-sm border border-white/30 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400/50 focus:border-pink-400/50 transition-all duration-300 text-gray-700 placeholder-gray-400 hover:bg-white/50"
        />
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-400/20 to-emerald-400/20 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
      </div>
    </div>
  );
};