"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Check, ArrowLeft, Sparkles, Shield, Heart, RefreshCw } from 'lucide-react';
import { ConsistentButton } from '@/components/ui/button';

interface AasaanNikahOTPProps {
  onNavigate: (screen: string) => void;
}

const AasaanNikahOTP: React.FC<AasaanNikahOTPProps> = ({ onNavigate }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [focusedInput, setFocusedInput] = useState(-1);
  const [isVisible, setIsVisible] = useState(false);
  const [pulseIndex, setPulseIndex] = useState(0);
  const [shimmerActive, setShimmerActive] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    setIsVisible(true);
    
    // Animated pulse effect for empty inputs
    const pulseInterval = setInterval(() => {
      setPulseIndex((prev) => (prev + 1) % 6);
    }, 800);
    
    // Periodic shimmer effect
    const shimmerInterval = setInterval(() => {
      setShimmerActive(true);
      setTimeout(() => setShimmerActive(false), 1000);
    }, 5000);
    
    return () => {
      clearInterval(pulseInterval);
      clearInterval(shimmerInterval);
    };
  }, []);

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

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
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

  const handleVerification = async () => {
    const otpValue = otp.join('');
    if (otpValue.length !== 6) return;
    setIsVerifying(true);
    
    // Simulate API call with realistic timing
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    setIsVerifying(false);
    setIsVerified(true);
    
    // Redirect to next screen
    setTimeout(() => {
      onNavigate('language');
    }, 1500);
  };

  const handleResend = async () => {
    setIsResending(true);
    setOtp(['', '', '', '', '', '']);
    
    // Simulate resend API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsResending(false);
    inputRefs.current[0]?.focus();
  };

  const isComplete = otp.every(digit => digit);


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-rose-50/30 to-emerald-50/30 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Luxurious background elements */}
      <div className="absolute inset-0">
        {/* Main gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-pink-200/20 via-rose-300/20 to-pink-200/20 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-emerald-200/20 via-green-300/20 to-emerald-200/20 rounded-full blur-3xl animate-pulse animation-delay-3000"></div>
        
        {/* Floating luxury particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 rounded-full bg-gradient-to-r ${
              i % 3 === 0 ? 'from-pink-400/40 to-rose-400/40' :
              i % 3 === 1 ? 'from-emerald-400/40 to-green-400/40' :
              'from-amber-400/40 to-yellow-400/40'
            } animate-float`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      {/* Main container */}
      <div className="w-full max-w-md relative z-10">
        <div 
          className={`bg-white/30 backdrop-blur-2xl border border-white/40 rounded-3xl shadow-2xl shadow-rose-500/10 overflow-hidden transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-12 opacity-0 scale-95'
          }`}
        >
          {/* Luxury header with shimmer effect */}
          <div className={`relative overflow-hidden ${shimmerActive ? 'animate-pulse' : ''}`}>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 animate-shimmer"></div>
            <div className="p-8 text-center relative">
              <div className="flex justify-between items-center mb-6">
                <button className="p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-300 hover:scale-110">
                  <ArrowLeft className="w-5 h-5 text-emerald-700" />
                </button>
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-emerald-600 animate-pulse" />
                  <Sparkles className="w-4 h-4 text-pink-400 animate-spin animation-duration-3000" />
                </div>
              </div>
              
              <div className={`transform transition-all duration-800 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
                <h1 className="font-serif text-2xl font-bold bg-gradient-to-r from-emerald-700 via-emerald-600 to-emerald-800 bg-clip-text text-transparent mb-2">
                  Aasaan Nikah
                </h1>
                <div className="w-20 h-0.5 bg-gradient-to-r from-pink-400 to-emerald-400 rounded-full mx-auto animate-pulse"></div>
              </div>
              
              <div className={`transform transition-all duration-800 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
                <h2 className="font-serif text-2xl font-semibold text-gray-800 mb-3 mt-6">
                  Enter Verification Code
                </h2>
                <p className="text-gray-600 text-sm leading-relaxed">
                  We've sent a 6-digit code to your mobile number.<br/>
                  <span className="text-emerald-600 font-medium">Check your messages ✨</span>
                </p>
              </div>
            </div>
          </div>

          {/* Premium OTP inputs */}
          <div className={`px-8 mb-8 transform transition-all duration-1000 delay-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <div className="flex justify-center space-x-3 mb-6">
              {otp.map((digit, index) => (
                <div key={index} className="relative">
                  <input
                    ref={(el) => {
                      if (inputRefs.current) {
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
            
            {/* Progress indicator */}
            <div className="flex justify-center mb-6">
              <div className="flex space-x-1">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-2 h-1 rounded-full transition-all duration-300 ${
                      i < otp.filter(d => d).length ? 
                      'bg-gradient-to-r from-emerald-400 to-green-400' : 
                      'bg-gray-200'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Premium verify button */}
          <div className={`px-8 mb-6 transform transition-all duration-1000 delay-900 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <ConsistentButton
              onClick={handleVerification}
              disabled={!isComplete || isVerifying || isVerified}
              className={`w-full py-4 px-6 rounded-2xl font-semibold text-white relative overflow-hidden transition-all duration-500 transform ${
                isVerified ? 
                  'bg-gradient-to-r from-emerald-500 to-green-500 shadow-2xl shadow-emerald-500/30' :
                  isComplete ?
                  'bg-gradient-to-r from-pink-500 via-rose-500 to-emerald-500 hover:shadow-2xl hover:shadow-pink-500/30 hover:scale-105 active:scale-95' :
                  'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <span className="relative flex items-center justify-center">
                {isVerifying ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3"></div>
                    Verifying your code...
                  </>
                ) : isVerified ? (
                  <>
                    <Check className="w-5 h-5 mr-3 animate-bounce" />
                    Verification Successful!
                  </>
                ) : (
                  <>
                    <Heart className="w-5 h-5 mr-2 animate-pulse" />
                    Verify & Continue Your Journey
                  </>
                )}
              </span>
            </ConsistentButton>
          </div>

          {/* Elegant resend section */}
          <div className={`px-8 pb-8 text-center transform transition-all duration-1000 delay-1100 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <p className="text-gray-500 text-sm mb-3">Didn't receive the code?</p>
            <button
              onClick={handleResend}
              disabled={isResending}
              className="group inline-flex items-center text-emerald-600 hover:text-emerald-700 font-medium text-sm transition-all duration-300 hover:scale-105"
            >
              <RefreshCw className={`w-4 h-4 mr-2 transition-transform duration-300 ${isResending ? 'animate-spin' : 'group-hover:rotate-180'}`} />
              {isResending ? 'Sending new code...' : 'Resend Code'}
            </button>
          </div>

          {/* Luxury footer */}
          <div className={`bg-gradient-to-r from-emerald-50/50 via-white/30 to-rose-50/50 backdrop-blur-sm p-6 border-t border-white/20 transform transition-all duration-1000 delay-1300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <div className="flex items-center justify-center space-x-3 text-xs text-gray-500">
              <Shield className="w-4 h-4 text-emerald-500" />
              <span>Privacy Protected & Shariah Compliant</span>
              <Sparkles className="w-4 h-4 text-pink-400 animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      {/* Success celebration overlay */}
      {isVerified && (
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
      )}

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
          33% { transform: translateY(-8px) rotate(120deg) scale(1.1); }
          66% { transform: translateY(4px) rotate(240deg) scale(0.9); }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%) skewX(-12deg); }
          100% { transform: translateX(200%) skewX(-12deg); }
        }
        
        @keyframes slide {
          0% { transform: translateX(-100%) skewX(-12deg); }
          100% { transform: translateX(100%) skewX(-12deg); }
        }
        
        @keyframes scale-in {
          0% { transform: scale(0.8) rotate(-5deg); opacity: 0; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        
        @keyframes fade-in {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-shimmer {
          animation: shimmer 2s linear infinite;
        }
        
        .animate-slide {
          animation: slide 1s ease-out;
        }
        
        .animate-scale-in {
          animation: scale-in 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        
        .animation-delay-1000 { animation-delay: 1s; }
        .animation-delay-3000 { animation-delay: 3s; }
        .animation-duration-3000 { animation-duration: 3s; }
      `}</style>
    </div>
  );
};

export default AasaanNikahOTP;