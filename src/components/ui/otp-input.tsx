"use client";

import React, { useRef, useEffect } from 'react';
import { Check } from 'lucide-react';

interface OTPInputProps {
  otp: string[];
  setOtp: (otp: string[]) => void;
  focusedInput: number;
  setFocusedInput: (index: number) => void;
  pulseIndex: number;
}

export const OTPInput: React.FC<OTPInputProps> = ({ 
  otp, 
  setOtp, 
  focusedInput, 
  setFocusedInput, 
  pulseIndex 
}) => {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    // Auto-focus first input after animations
    const timer = setTimeout(() => {
      if (inputRefs.current[0]) {
        inputRefs.current[0].focus();
      }
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleInputChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '');
    const newOtp = [...otp];
    for (let i = 0; i < Math.min(pastedData.length, 6); i++) {
      newOtp[i] = pastedData[i];
    }
    setOtp(newOtp);
    // Focus next empty input or last input
    const nextEmptyIndex = newOtp.findIndex(digit => !digit);
    const focusIndex = nextEmptyIndex === -1 ? 5 : nextEmptyIndex;
    inputRefs.current[focusIndex]?.focus();
  };

  return (
    <div className="flex justify-center space-x-3 mb-6">
      {otp.map((digit, index) => (
        <div key={index} className="relative">
          <input
            ref={el => {
              if (el) {
                inputRefs.current[index] = el;
              }
            }}
            type="text"
            maxLength={1}
            value={digit}
            onChange={(e) => handleInputChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            onFocus={() => setFocusedInput(index)}
            onBlur={() => setFocusedInput(-1)}
            className={`
              w-12 h-14 text-center text-xl font-bold rounded-2xl border-2 transition-all duration-300 outline-none
              ${digit ? 
                'bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-300 text-emerald-800 shadow-lg shadow-emerald-500/20 scale-105' :
                'bg-white/60 border-gray-200 text-gray-700'
              }
              ${focusedInput === index ? 
                'border-pink-400 bg-gradient-to-br from-pink-50 to-rose-50 shadow-lg shadow-pink-500/25 scale-110 ring-4 ring-pink-400/20' : 
                ''
              }
              ${!digit && pulseIndex === index ? 'animate-pulse ring-2 ring-emerald-300/50' : ''}
              backdrop-blur-sm hover:scale-105 hover:shadow-lg
            `}
          />
          {digit && (
            <div className="absolute -top-1 -right-1">
              <div className="w-4 h-4 bg-gradient-to-r from-emerald-400 to-green-400 rounded-full flex items-center justify-center animate-bounce">
                <Check className="w-2.5 h-2.5 text-white" />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};