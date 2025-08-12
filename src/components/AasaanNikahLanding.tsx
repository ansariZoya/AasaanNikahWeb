"use client";

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Heart, 
  Shield, 
  Users, 
  MessageCircle, 
  CheckCircle, 
  BookOpen, 
  Star,
  Search,
  Puzzle,
  ShieldX,
  Smartphone,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { GlassCard } from './ui/glass-card';
import { EnhancedGlowButton } from './ui/enhanced-glow-button';
import { EnhancedFloatingInput } from './ui/enhanced-floating-input';
import { FloatingElements } from './ui/floating-elements';
import { AnimatedSection } from './ui/animated-section';

interface AasaanNikahLandingProps {
  onGetStarted: (phoneNumber: string) => void;
}

const AasaanNikahLanding: React.FC<AasaanNikahLandingProps> = ({ onGetStarted }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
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

  const handleGetStarted = () => {
    if (phoneNumber.trim()) {
      setShowConfetti(true);
      setTimeout(() => {
        onGetStarted(phoneNumber);
      }, 1000);
    }
  };

  const problems = [
    { 
      title: "The Endless Scroll", 
      desc: "Countless profiles with no meaningful connections", 
      icon: Search,
      gradient: "from-pink-400 to-rose-400" 
    },
    { 
      title: "The Compatibility Nightmare", 
      desc: "Surface-level matching without Islamic values", 
      icon: Puzzle,
      gradient: "from-purple-400 to-pink-400" 
    },
    { 
      title: "Unverified & Unsafe", 
      desc: "No proper verification or family involvement", 
      icon: ShieldX,
      gradient: "from-emerald-400 to-green-400" 
    }
  ];

  const solutions = [
    { 
      title: "Find Your Ideal Match", 
      desc: "AI-powered compatibility based on Islamic values and preferences", 
      icon: Heart,
      gradient: "from-pink-400 to-rose-400" 
    },
    { 
      title: "Strengthen Your Marriage", 
      desc: "Ongoing counseling and Islamic marriage courses", 
      icon: BookOpen,
      gradient: "from-emerald-400 to-green-400" 
    },
    { 
      title: "Experience a Blessed Journey", 
      desc: "Complete support from matching to marriage and beyond", 
      icon: Star,
      gradient: "from-purple-400 to-pink-400" 
    }
  ];

  const features = [
    { title: "Matchmaking", icon: Heart, gradient: "from-pink-400 to-rose-400" },
    { title: "Chat", icon: MessageCircle, gradient: "from-purple-400 to-pink-400" },
    { title: "Assessments", icon: CheckCircle, gradient: "from-emerald-400 to-green-400" },
    { title: "Counseling", icon: Users, gradient: "from-pink-400 to-purple-400" },
    { title: "Verification", icon: Shield, gradient: "from-green-400 to-emerald-400" },
    { title: "Courses", icon: BookOpen, gradient: "from-rose-400 to-pink-400" }
  ];

  const appFeatures = [
    { icon: Heart, text: "Smart Matching", delay: "0s" },
    { icon: Shield, text: "Verified Profiles", delay: "0.2s" },
    { icon: MessageCircle, text: "Secure Chat", delay: "0.4s" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-emerald-50 relative overflow-hidden">
      <FloatingElements />
      
      {/* Early Access Banner */}
      <div className="bg-gradient-to-r from-emerald-500 via-pink-500 to-rose-500 text-white text-center py-3 px-4 shadow-lg">
        <div className="flex items-center justify-center space-x-2">
          <Sparkles className="w-4 h-4 animate-pulse" />
          <p className="text-sm font-medium">Early Access - Currently Free</p>
          <Sparkles className="w-4 h-4 animate-pulse" />
        </div>
      </div>

      {/* Hero Section */}
      <AnimatedSection className="px-6 pt-16 pb-20 text-center relative z-10" isVisible={isVisible}>
        <GlassCard className="max-w-2xl mx-auto p-12" hover={false}>
          <div className="space-y-8">
            <div className="relative">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-600 via-pink-600 to-rose-600 bg-clip-text text-transparent leading-tight mb-4">
                Nikah Made Truly
                <br />
                <span className="relative">
                  Aasaan...
                  <div className="absolute -right-8 -top-2 text-2xl animate-pulse">💜</div>
                </span>
              </h1>
              <div className="absolute top-0 right-0">
                <Sparkles className="w-6 h-6 text-pink-400 animate-pulse" />
              </div>
            </div>
            <p className="text-lg text-gray-700 max-w-md mx-auto leading-relaxed">
              Find your blessed partner through Shariah-compliant matchmaking, guided by Islamic values
            </p>
            {/* Phone Input */}
            <div className="space-y-6 max-w-sm mx-auto">
              <EnhancedFloatingInput
                type="tel"
                label="Phone Number"
                placeholder="Enter your phone number"
                value={phoneNumber}
                onChange={setPhoneNumber}
                icon={Phone}
              />
              <EnhancedGlowButton
                className="w-full py-4 font-semibold rounded-2xl shadow-lg text-white"
                onClick={handleGetStarted}
              >
                <span>Get Started with OTP</span>
                <ChevronRight className="w-5 h-5" />
              </EnhancedGlowButton>
            </div>
          </div>
        </GlassCard>
      </AnimatedSection>

      {/* Problem Resonance Section */}
      <AnimatedSection className="px-6 py-16" delay={200} isVisible={isVisible}>
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Why is Finding a Blessed Marriage So Hard?
        </h2>
        <div className="grid gap-8 max-w-4xl mx-auto">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <GlassCard
                key={index}
                className="p-8 text-center"
                onMouseEnter={() => setSelectedCard(`problem-${index}`)}
                onMouseLeave={() => setSelectedCard(null)}
              >
                <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${problem.gradient} flex items-center justify-center mb-6 mx-auto transform transition-all duration-300 ${
                  selectedCard === `problem-${index}` ? 'scale-110 rotate-12' : ''
                }`}>
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  {problem.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {problem.desc}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </AnimatedSection>

      {/* Solution Section */}
      <AnimatedSection className="px-6 py-16" delay={400} isVisible={isVisible}>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Aasaan Nikah: Your Complete
          </h2>
          <p className="text-xl text-transparent bg-gradient-to-r from-emerald-600 via-pink-600 to-rose-600 bg-clip-text font-semibold">
            Shariah-Compliant Marital Companion
          </p>
        </div>
        <div className="grid gap-8 max-w-4xl mx-auto">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <GlassCard key={index} className="p-8 text-center">
                <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${solution.gradient} flex items-center justify-center mb-6 mx-auto transform transition-all duration-500 hover:rotate-12`}>
                  <Icon className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  {solution.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {solution.desc}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </AnimatedSection>

      {/* Early Access Offer */}
      <AnimatedSection className="px-6 py-16" delay={600} isVisible={isVisible}>
        <GlassCard className="max-w-2xl mx-auto p-8 text-center" hover={false}>
          <div className="space-y-6">
            <div className="relative">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 via-pink-600 to-rose-600 bg-clip-text text-transparent mb-4">
                Your Blessed Marriage Journey Begins Here
              </h2>
              <Sparkles className="absolute top-0 right-0 w-6 h-6 text-pink-400 animate-pulse" />
            </div>
            <div className="inline-block bg-gradient-to-r from-emerald-500 via-pink-500 to-rose-500 text-white px-8 py-3 rounded-full text-lg font-bold shadow-lg">
              Limited Time - Completely Free ✨
            </div>
            <p className="text-xl text-gray-700 font-semibold">
              Lifetime free access for early members
            </p>
            {/* Social Proof Avatars */}
            <div className="flex justify-center -space-x-2 mb-6">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-pink-400 border-4 border-white shadow-lg flex items-center justify-center text-white font-bold transform transition-all duration-300 hover:scale-110"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {String.fromCharCode(65 + i)}
                </div>
              ))}
            </div>
            <p className="text-gray-600">
              Join 1,000+ users already finding their blessed partners
            </p>
          </div>
        </GlassCard>
      </AnimatedSection>

      {/* How It Works Section */}
      <AnimatedSection className="px-6 py-16" delay={800} isVisible={isVisible}>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Everything You Need for a Successful Islamic Marriage
          </h2>
          <p className="text-xl text-transparent bg-gradient-to-r from-emerald-600 via-pink-600 to-rose-600 bg-clip-text font-semibold">
            In One Place
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <GlassCard key={index} className="p-6 text-center">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 mx-auto transform transition-all duration-300 hover:rotate-12`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {feature.title}
                </h3>
              </GlassCard>
            );
          })}
        </div>
      </AnimatedSection>

      {/* Mobile App Preview */}
      <AnimatedSection className="px-6 py-16" delay={1000} isVisible={isVisible}>
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Mobile App Coming Soon
        </h2>
        <div className="flex justify-center">
          <div className="relative group">
            {/* Phone mockup with enhanced animations */}
            <div className="transform transition-all duration-700 group-hover:scale-110 group-hover:-rotate-2">
              <GlassCard className="w-48 h-96 p-2 group-hover:shadow-2xl group-hover:shadow-emerald-500/30" hover={false}>
                <div className="w-full h-full bg-white/40 backdrop-blur-sm rounded-2xl p-4 flex flex-col items-center justify-center relative overflow-hidden">
                  {/* Animated background gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 via-pink-400/20 to-rose-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  {/* Main content */}
                  <div className="relative z-10 text-center">
                    <div className="mb-6 transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-12">
                      <Smartphone className="w-16 h-16 text-emerald-500 mx-auto" />
                    </div>
                    <div className="space-y-2 transform transition-all duration-300 group-hover:translate-y-1">
                      <p className="text-lg font-semibold text-gray-700 group-hover:text-emerald-600 transition-colors duration-300">
                        Counseling
                      </p>
                      <p className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                        Islamic marriage guidance on the go
                      </p>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>
            {/* Enhanced "Coming Soon" badge */}
            <div className="absolute -top-6 -right-6 transform transition-all duration-500 group-hover:scale-110 group-hover:-rotate-12">
              <div className="bg-gradient-to-r from-emerald-500 to-green-500 text-white px-6 py-3 rounded-full text-sm font-bold shadow-lg relative overflow-hidden">
                <span className="relative z-10 flex items-center space-x-2">
                  <span>Coming Soon</span>
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* App features preview */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
          {appFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-pink-400 flex items-center justify-center mb-3 mx-auto transform transition-all duration-300 hover:scale-110 hover:rotate-12">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-sm text-gray-600 font-medium">{feature.text}</p>
              </div>
            );
          })}
        </div>
      </AnimatedSection>

      {/* Footer CTA */}
      <div className="px-6 py-16 text-center">
        <GlassCard className="max-w-3xl mx-auto p-8" hover={false}>
          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            Ready to Begin Your Blessed Journey? 💕
          </h2>
          <EnhancedGlowButton className="bg-white text-purple-600 font-bold py-4 px-8 rounded-2xl shadow-xl text-lg mb-8">
            <span>Join the Waitlist - Free Forever</span>
            <Sparkles className="w-5 h-5" />
          </EnhancedGlowButton>
          {/* Islamic Quote */}
          <GlassCard className="p-6 border-white/40">
            <p className="text-gray-700 italic text-lg mb-2">
              "When a person marries, he has fulfilled half of his religion"
            </p>
            <p className="text-gray-600 text-sm">
              - Prophet Muhammad (PBUH)
            </p>
            <div className="absolute -top-2 -right-2 text-yellow-400 animate-pulse">
              ✨
            </div>
          </GlassCard>
        </GlassCard>
      </div>

      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-gradient-to-r from-emerald-400 to-pink-400 rounded-full animate-bounce"
              style={{
                left: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 800),
                top: -10,
                animationDelay: `${i * 0.1}s`,
                animationDuration: '3s'
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AasaanNikahLanding;