"use client";

import React from 'react';
import { Check } from 'lucide-react';

// Card Component
export const Card = ({ children, className = "", onClick }: { 
  children: React.ReactNode; 
  className?: string; 
  onClick?: () => void 
}) => (
  <div 
    className={`bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 ${className}`}
    onClick={onClick}
  >
    <div className="relative overflow-hidden rounded-xl">
      {children}
    </div>
  </div>
);

// Selection Card
export const SelectionCard = ({ title, subtitle, value, selected, onSelect }: { 
  title: string; 
  subtitle?: string; 
  value: string; 
  selected: boolean; 
  onSelect: (value: string) => void 
}) => (
  <Card 
    className={`p-5 cursor-pointer transition-all duration-300 ${
      selected 
        ? 'border-blue-500 bg-blue-50' 
        : 'hover:bg-gray-50'
    }`}
    onClick={() => onSelect(value)}
  >
    <div className="flex items-center space-x-4">
      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
        selected ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
      }`}>
        {selected && (
          <div className="w-2 h-2 bg-white rounded-full" />
        )}
      </div>
      <div className="flex-1">
        <h3 className={`font-medium text-gray-900 ${
          selected ? 'text-blue-700' : ''
        }`}>
          {title}
        </h3>
        {subtitle && (
          <p className={`text-gray-600 text-sm ${
            selected ? 'text-blue-600' : ''
          }`}>
            {subtitle}
          </p>
        )}
      </div>
    </div>
  </Card>
);

// Avatar Selection Component
export const AvatarCard = ({ avatar, selected, onSelect }: { 
  avatar: string; 
  selected: boolean; 
  onSelect: (avatar: string) => void 
}) => (
  <div
    className={`w-16 h-16 rounded-full cursor-pointer transition-all duration-300 ${
      selected 
        ? 'ring-2 ring-blue-500 bg-blue-50' 
        : 'bg-gray-100 hover:bg-gray-200'
    } flex items-center justify-center text-2xl`}
    onClick={() => onSelect(avatar)}
  >
    {avatar}
  </div>
);

// Chip Component
export const Chip = ({ children, selected, onClick }: { 
  children: React.ReactNode; 
  selected: boolean; 
  onClick: () => void 
}) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
      selected 
        ? 'bg-blue-500 text-white' 
        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
    }`}
  >
    {children}
  </button>
);

// Input Component
export const FloatingInput = ({ label, type = "text", value, onChange, placeholder, multiline = false }: {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  multiline?: boolean;
}) => (
  <div className="relative">
    {multiline ? (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={4}
        className="w-full p-4 pt-6 rounded-lg border border-gray-300 bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-300 text-gray-900 placeholder-transparent peer resize-none"
      />
    ) : (
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full p-4 pt-6 rounded-lg border border-gray-300 bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-300 text-gray-900 placeholder-transparent peer"
      />
    )}
    <label className="absolute left-4 top-2 text-xs text-gray-500 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600">
      {label}
    </label>
  </div>
);

// Dropdown Component
export const Dropdown = ({ label, value, onChange, options, placeholder }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
}) => (
  <div className="relative">
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full p-4 pt-6 rounded-lg border border-gray-300 bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-300 text-gray-900 peer appearance-none"
    >
      <option value="">{placeholder}</option>
      {options.map(option => (
        <option key={option} value={option}>{option}</option>
      ))}
    </select>
    <label className="absolute left-4 top-2 text-xs text-gray-500 transition-all duration-200">
      {label}
    </label>
    <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
      </svg>
    </div>
  </div>
);

// Multi-select Dropdown
export const MultiSelect = ({ label, values, onChange, options }: {
  label: string;
  values: string[];
  onChange: (values: string[]) => void;
  options: string[];
}) => (
  <div className="space-y-3">
    <label className="block text-gray-700 font-medium">{label}</label>
    <div className="flex flex-wrap gap-2">
      {options.map(option => (
        <Chip
          key={option}
          selected={values.includes(option)}
          onClick={() => {
            const newValues = values.includes(option) 
              ? values.filter(v => v !== option)
              : [...values, option];
            onChange(newValues);
          }}
        >
          {option}
        </Chip>
      ))}
    </div>
  </div>
);