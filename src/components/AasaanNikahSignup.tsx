"use client";

import React, { useState, useEffect } from 'react';
import { Heart, Shield, Star, Sparkles } from 'lucide-react';
import { BackgroundEffects } from './ui/background-effects';
import { BenefitCard } from './ui/benefit-card';
import { QuoteSection } from './ui/quote-section';
import { PhoneInput } from './ui/phone-input';
import { ActionButton } from './ui/action-button';
import { EarlyAccessBanner } from './ui/early-access-banner';

const AasaanNikahSignup: React.FC = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleGetStarted = async () => {
    if (phoneNumber.replace(/\D/g, '').length < 10) {
      return;
    }
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
    }, 3000);
  };

  const benefits = [
    { icon: Heart, text: "Find Your Ideal Match", delay: "delay-200" },
    { icon: Shield, text: "Strengthen Your Marriage", delay: "delay-300" },
    { icon: Star, text: "Experience a Blessed Journey", delay: "delay-500" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-emerald-50 flex items-center justify-center p-4 relative overflow-hidden">
      <BackgroundEffects />
      
      {/* Main container */}
      <div className="w-full max-w-md relative z-10">
        <div 
          className={`bg-white/20 backdrop-blur-2xl border border-white/30 rounded-3xl shadow-2xl shadow-pink-500/10 overflow-hidden transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
          }`}
          style={{
            transform: `perspective(1000px) rotateX(${(mousePosition.y - (typeof window !== 'undefined' ? window.innerHeight : 0) / 2) * 0.01}deg) rotateY(${(mousePosition.x - (typeof window !== 'undefined' ? window.innerWidth : 0) / 2) * 0.01}deg)`
          }}
        >
          {/* Header section */}
          <div className="p-8 text-center relative">
            <div className="absolute top-4 right-4">
              <Sparkles className="w-6 h-6 text-pink-400 animate-pulse" />
            </div>
            <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
              <h1 className="font-serif text-3xl font-bold bg-gradient-to-r from-emerald-600 via-emerald-700 to-emerald-800 bg-clip-text text-transparent mb-3 animate-gradient-x">
                Aasaan Nikah
              </h1>
              <h2 className="font-serif text-xl font-semibold text-emerald-800 mb-4 leading-tight">
                Your Journey to a Blessed Nikah – Made Aasaan
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto">
                A Shariah-compliant platform for practicing Muslims seeking a compatible life partner. Join our early access program today.
              </p>
            </div>
          </div>

          {/* Benefits section */}
          <div className="px-6 pb-6 space-y-3">
            {benefits.map((benefit, index) => (
              <BenefitCard
                key={index}
                icon={benefit.icon}
                text={benefit.text}
                delay={benefit.delay}
                isVisible={isVisible}
              />
            ))}
          </div>

          <QuoteSection isVisible={isVisible} />

          {/* Form section */}
          <div className={`p-6 transform transition-all duration-1000 delay-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <div className="space-y-4">
              <PhoneInput value={phoneNumber} onChange={setPhoneNumber} />
              
              <ActionButton
                onClick={handleGetStarted}
                disabled={isLoading || phoneNumber.replace(/\D/g, '').length < 10}
                isLoading={isLoading}
                isSuccess={isSuccess}
              />
              
              <p className="text-xs text-gray-500 text-center leading-relaxed">
                By continuing, you agree to our{' '}
                <a href="#" className="text-emerald-600 hover:text-emerald-700 font-medium transition-colors duration-300">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="#" className="text-emerald-600 hover:text-emerald-700 font-medium transition-colors duration-300">
                  Privacy Policy
                </a>
              </p>
            </div>
          </div>

          <EarlyAccessBanner isVisible={isVisible} />
        </div>
      </div>
    </div>
  );
};

export default AasaanNikahSignup;