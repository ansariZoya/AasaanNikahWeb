// screens/AasaanNikahLanguage.tsx
"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Check, Globe, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

interface AasaanNikahLanguageProps {
  onNavigate: (screen: string) => void;
}

const AasaanNikahLanguage: React.FC<AasaanNikahLanguageProps> = ({ onNavigate }) => {
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸', gradient: 'from-blue-500/20 to-indigo-500/20' },
    { code: 'ur', name: 'Urdu (اردو)', flag: '🇵🇰', gradient: 'from-green-500/20 to-emerald-500/20' },
    { code: 'hi', name: 'Hindi (हिंदी)', flag: '🇮🇳', gradient: 'from-orange-500/20 to-amber-500/20' },
    { code: 'hinglish', name: 'Roman Urdu + Hindi', flag: '🌍', gradient: 'from-purple-500/20 to-pink-500/20' },
    { code: 'ar', name: 'Arabic (العربية)', flag: '🇸🇦', gradient: 'from-teal-500/20 to-cyan-500/20' },
  ];

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => setSelectedLanguage('en'), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        setMousePosition({
          x: (e.clientX - centerX) / 20,
          y: (e.clientY - centerY) / 20,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleContinue = () => {
    if (selectedLanguage) {
      onNavigate('form');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50/40 to-emerald-50/40 flex items-center justify-center p-4 relative overflow-hidden w-full">
      {/* Background Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/6 w-96 h-96 bg-gradient-to-r from-rose-300/20 via-pink-400/15 to-rose-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/6 w-80 h-80 bg-gradient-to-r from-emerald-300/20 via-green-400/15 to-emerald-300/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
      </div>

      {/* Back Button */}
      <button
        onClick={() => onNavigate('otp')}
        className="absolute top-6 left-6 p-2 rounded-full bg-white/30 backdrop-blur-sm hover:bg-white/40 transition-all z-20"
      >
        <ChevronLeft className="w-5 h-5 text-emerald-700" />
      </button>

      {/* Main Card */}
      <div
        ref={cardRef}
        className={`bg-white/40 backdrop-blur-3xl border border-white/50 rounded-3xl shadow-2xl shadow-rose-500/10 overflow-hidden transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-12 opacity-0 scale-95'
        }`}
        style={{
          transform: `perspective(1000px) rotateX(${mousePosition.y}deg) rotateY(${mousePosition.x}deg)`,
        }}
      >
        {/* Header */}
        <div className="p-8 text-center relative">
          <div className="flex items-center justify-center mb-4">
            <Globe className="w-6 h-6 text-emerald-600 mr-2 animate-spin animation-duration-8000" />
            <h1 className="font-serif text-2xl font-bold bg-gradient-to-r from-emerald-700 via-emerald-600 to-emerald-800 bg-clip-text text-transparent">
              Aasaan Nikah
            </h1>
            <Sparkles className="w-5 h-5 text-rose-400 ml-2 animate-pulse" />
          </div>
          <div className="w-24 h-0.5 bg-gradient-to-r from-rose-400 via-amber-400 to-emerald-400 rounded-full mx-auto animate-pulse"></div>
        </div>

        {/* Content */}
        <div className="px-8 pb-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">Choose Your Language</h2>
          <p className="text-gray-600 mb-8">We speak your heart’s language 💬</p>

          <div className="space-y-4 mb-8">
            {languages.map((lang, i) => (
              <div
                key={lang.code}
                className={`p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 hover:scale-105 ${
                  selectedLanguage === lang.code
                    ? `border-emerald-400 bg-gradient-to-r ${lang.gradient} shadow-xl`
                    : 'border-white/30 bg-white/50 hover:bg-white/60'
                }`}
                onClick={() => setSelectedLanguage(lang.code)}
                style={{ transitionDelay: `${400 + i * 100}ms` }}
              >
                <div className="flex items-center justify-center">
                  <span className="text-2xl mr-3">{lang.flag}</span>
                  <span className="text-lg font-semibold text-gray-800">{lang.name}</span>
                  {selectedLanguage === lang.code && (
                    <Check className="ml-auto w-5 h-5 text-emerald-500" />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Continue Button */}
          <button
            onClick={handleContinue}
            disabled={!selectedLanguage}
            className={`w-full py-4 rounded-2xl font-semibold text-white transition-all duration-500 ${
              selectedLanguage
                ? 'bg-gradient-to-r from-rose-500 via-pink-600 to-emerald-600 hover:shadow-2xl hover:scale-105'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            Continue <ChevronRight className="inline w-5 h-5 ml-2" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AasaanNikahLanguage;