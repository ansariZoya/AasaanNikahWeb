"use client";

import React, { useState, useEffect } from 'react';
import { Check, ArrowLeft, Sparkles, Shield, Heart, RefreshCw } from 'lucide-react';
import { GlassCard } from './ui/glass-card';
import { OTPInput } from './ui/otp-input';
import { EnhancedGlowButton } from './ui/enhanced-glow-button';
import { SuccessOverlay } from './ui/success-overlay';

interface AasaanNikahOTPProps {
  phoneNumber: string;
  onBack: () => void;
}

const AasaanNikahOTP: React.FC<AasaanNikahOTPProps> = ({ phoneNumber, onBack }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [focusedInput, setFocusedInput] = useState(-1);
  const [isVisible, setIsVisible] = useState(false);
  const [pulseIndex, setPulseIndex] = useState(0);
  const [shimmerActive, setShimmerActive] = useState(false);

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

  const handleVerification = async () => {
    const otpValue = otp.join('');
    if (otpValue.length !== 6) return;

    setIsVerifying(true);
    // Simulate API call with realistic timing
    await new Promise(resolve => setTimeout(resolve, 2500));
    setIsVerifying(false);
    setIsVerified(true);
    // Redirect simulation
    setTimeout(() => {
      console.log('Redirecting to dashboard...');
    }, 1500);
  };

  const handleResend = async () => {
    setIsResending(true);
    setOtp(['', '', '', '', '', '']);
    // Simulate resend API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsResending(false);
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
        <GlassCard 
          className={`transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-12 opacity-0 scale-95'
          }`}
          hover={false}
        >
          {/* Luxury header with shimmer effect */}
          <div className={`relative overflow-hidden ${shimmerActive ? 'animate-pulse' : ''}`}>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 animate-shimmer"></div>
            <div className="p-8 text-center relative">
              <div className="flex justify-between items-center mb-6">
                <button 
                  onClick={onBack}
                  className="p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-300 hover:scale-110"
                >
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
            <OTPInput 
              otp={otp}
              setOtp={setOtp}
              focusedInput={focusedInput}
              setFocusedInput={setFocusedInput}
              pulseIndex={pulseIndex}
            />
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
            <EnhancedGlowButton
              onClick={handleVerification}
              disabled={!isComplete || isVerifying || isVerified}
              className={`w-full py-4 px-6 rounded-2xl font-semibold text-white ${
                isVerified ? 
                'bg-gradient-to-r from-emerald-500 to-green-500 shadow-2xl shadow-emerald-500/30' :
                isComplete ?
                'bg-gradient-to-r from-pink-500 via-rose-500 to-emerald-500' :
                'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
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
            </EnhancedGlowButton>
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
        </GlassCard>
      </div>

      <SuccessOverlay isVisible={isVerified} />
    </div>
  );
};

export default AasaanNikahOTP;