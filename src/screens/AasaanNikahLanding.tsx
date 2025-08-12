"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { 
  Phone, 
  Heart, 
  Shield, 
  Users, 
  MessageCircle, 
  CheckCircle, 
  BookOpen, 
  Star,
  Sparkles,
  Search,
  Puzzle,
  ShieldX,
  Check,
  Smartphone
} from 'lucide-react';
import { GlowButton } from '@/components/ui/button';

interface AasaanNikahLandingProps {
  onNavigate: (screen: string) => void;
}

const AasaanNikahLanding: React.FC<AasaanNikahLandingProps> = ({ onNavigate }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const formatPhoneNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length === 0) return '';
    if (cleaned.length <= 3) return `+1 (${cleaned}`;
    if (cleaned.length <= 6) return `+1 (${cleaned.slice(0, 3)}) ${cleaned.slice(3)}`;
    return `+1 (${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setPhoneNumber(formatted);
  };

  const handleGetStarted = async () => {
    if (phoneNumber.replace(/\D/g, '').length < 10) {
      return;
    }
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    setIsSuccess(true);
    setShowConfetti(true);
    
    setTimeout(() => {
      setIsSuccess(false);
      onNavigate('otp');
    }, 3000);
  };

  // Floating animation variants
  const floatingVariants = {
    float: {
      y: [0, -20, 0],
      rotate: [0, 5, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const sparkleVariants = {
    sparkle: {
      scale: [0.8, 1.2, 0.8],
      opacity: [0.3, 1, 0.3],
      transition: {
        duration: 2,
        repeat: Infinity,
        delay: Math.random() * 2
      }
    }
  };

  const staggerChildren = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const slideInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const bounceIn = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: {
        type: "spring",
        bounce: 0.4,
        duration: 0.8
      }
    }
  };

  // Animated Section Component
  const AnimatedSection = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    
    return (
      <motion.section
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={staggerChildren}
        className={className}
      >
        {children}
      </motion.section>
    );
  };


  // Floating Background Elements
  const FloatingElements = () => (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute -top-4 -left-4 w-72 h-72 bg-gradient-to-r from-pink-200/30 to-rose-200/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-4 -right-4 w-96 h-96 bg-gradient-to-r from-emerald-200/30 to-green-200/30 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-pink-100/20 to-emerald-100/20 rounded-full blur-2xl animate-spin animation-duration-20000"></div>
      
      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className={`absolute w-1 h-1 bg-gradient-to-r from-pink-400 to-emerald-400 rounded-full animate-float`}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`
          }}
        />
      ))}
      
      {/* Floating Stars */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          variants={sparkleVariants}
          animate="sparkle"
          className="absolute text-pink-300"
          style={{
            top: `${20 + i * 15}%`,
            left: `${10 + i * 12}%`,
            fontSize: '1rem'
          }}
        >
          ✨
        </motion.div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-emerald-50 relative overflow-hidden">
      <FloatingElements />
      
      {/* Early Access Banner - No Animation */}
      <div className="bg-gradient-to-r from-emerald-400 to-pink-300 text-white text-center py-3 px-4 shadow-lg">
        <motion.p 
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-sm font-medium"
        >
          🌟 Free Early Access For the First 100 Users 🌟
        </motion.p>
      </div>

      {/* Hero Section - No Initial Animation */}
      <div className="px-6 pt-16 pb-20 text-center">
        <div className="space-y-6">
          <h1 className="font-serif text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-600 via-emerald-700 to-emerald-800 bg-clip-text text-transparent leading-tight">
            Nikah Made Truly
            <br />
            <span className="relative">
              Aasaan...
              <motion.div
                className="absolute -right-8 -top-2 text-2xl"
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                💚
              </motion.div>
            </span>
          </h1>
          
          <p className="font-serif text-xl font-semibold text-emerald-800 mb-4 leading-tight max-w-md mx-auto">
            Your Journey to a Blessed Nikah – Made Aasaan
          </p>
          
          <p className="text-lg text-gray-600 max-w-md mx-auto leading-relaxed">
            A Shariah-compliant platform for practicing Muslims seeking a compatible life partner
          </p>

          {/* Phone Input - No Animation on Initial Load */}
          <div className="space-y-4 max-w-sm mx-auto">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Phone className="h-5 w-5 text-gray-400 group-focus-within:text-emerald-500 transition-colors duration-300" />
              </div>
              <input
                type="tel"
                value={phoneNumber}
                onChange={handlePhoneChange}
                placeholder="+1 (555) 123-4567"
                maxLength={17}
                className="w-full pl-12 pr-4 py-4 bg-white/40 backdrop-blur-sm border border-white/30 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400/50 focus:border-pink-400/50 transition-all duration-300 text-gray-700 placeholder-gray-400 hover:bg-white/50 text-center text-lg"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-400/20 to-emerald-400/20 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>

            <GlowButton
              onClick={handleGetStarted}
              disabled={isLoading || phoneNumber.replace(/\D/g, '').length < 10}
              className={`w-full py-4 px-6 rounded-2xl font-semibold text-white transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                isSuccess 
                  ? 'bg-gradient-to-r from-emerald-500 to-green-500' 
                  : 'bg-gradient-to-r from-pink-500 via-rose-500 to-emerald-500'
              }`}
            >
              <span className="relative flex items-center justify-center">
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Sending OTP...
                  </>
                ) : isSuccess ? (
                  <>
                    <Check className="w-5 h-5 mr-2" />
                    OTP Sent Successfully!
                  </>
                ) : (
                  'Get Started With OTP 🚀'
                )}
              </span>
            </GlowButton>
          </div>
        </div>
      </div>

      {/* Problem Resonance Section */}
      <AnimatedSection className="px-6 py-16 bg-gradient-to-r from-rose-50 to-emerald-50">
        <motion.h2 
          variants={slideInUp}
          className="text-3xl font-bold text-center text-emerald-800 mb-12"
        >
          Why is Finding a Blessed Marriage So Hard?
        </motion.h2>
        
        <div className="grid gap-6 max-w-4xl mx-auto">
          {[
            { 
              title: "The Endless Scroll", 
              desc: "Countless profiles with no meaningful connections", 
              icon: Search,
              color: "from-pink-400 to-rose-400" 
            },
            { 
              title: "The Compatibility Nightmare", 
              desc: "Surface-level matching without Islamic values", 
              icon: Puzzle,
              color: "from-emerald-300 to-green-400" 
            },
            { 
              title: "Unverified & Unsafe", 
              desc: "No proper verification or family involvement", 
              icon: ShieldX,
              color: "from-rose-400 to-pink-400" 
            }
          ].map((problem, index) => {
            const Icon = problem.icon;
            return (
              <motion.div
                key={index}
                variants={slideInUp}
                className="bg-white/20 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/30 hover:shadow-xl hover:bg-white/30 transition-all duration-300"
                whileHover={{ 
                  y: -8, 
                  scale: 1.02,
                  boxShadow: "0 20px 40px rgba(34, 197, 94, 0.15)" 
                }}
                onHoverStart={() => setSelectedCard(`problem-${index}`)}
                onHoverEnd={() => setSelectedCard(null)}
              >
                <motion.div 
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${problem.color} flex items-center justify-center mb-6 mx-auto shadow-lg`}
                  animate={selectedCard === `problem-${index}` ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
                >
                  <Icon className="w-8 h-8 text-white" />
                </motion.div>
                
                <h3 className="text-xl font-semibold text-emerald-800 mb-3 text-center">
                  {problem.title}
                </h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  {problem.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </AnimatedSection>

      {/* Solution Section */}
      <AnimatedSection className="px-6 py-16">
        <motion.h2 
          variants={slideInUp}
          className="text-3xl font-bold text-center text-emerald-800 mb-4"
        >
          Aasaan Nikah: Your Complete
        </motion.h2>
        
        <motion.p 
          variants={slideInUp}
          className="text-xl text-center text-pink-600 font-semibold mb-12"
        >
          Shariah-Compliant Marital Companion
        </motion.p>
        
        <div className="grid gap-8 max-w-4xl mx-auto">
          {[
            { 
              title: "Find Your Ideal Match", 
              desc: "AI-powered compatibility based on Islamic values and preferences", 
              icon: Heart,
              gradient: "from-pink-400 to-rose-500" 
            },
            { 
              title: "Strengthen Your Marriage", 
              desc: "Ongoing counseling and Islamic marriage courses", 
              icon: BookOpen,
              gradient: "from-emerald-500 to-green-600" 
            },
            { 
              title: "Experience a Blessed Journey", 
              desc: "Complete support from matching to marriage and beyond", 
              icon: Star,
              gradient: "from-rose-400 to-pink-500" 
            }
          ].map((solution, index) => {
            const Icon = solution.icon;
            return (
              <motion.div
                key={index}
                variants={slideInUp}
                className="bg-white/20 backdrop-blur-sm rounded-3xl p-8 shadow-xl border-2 border-white/30"
                whileHover={{ 
                  scale: 1.03,
                  rotateY: 5,
                  boxShadow: "0 25px 50px rgba(34, 197, 94, 0.2)" 
                }}
              >
                <motion.div 
                  className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${solution.gradient} flex items-center justify-center mb-6 mx-auto shadow-lg`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Icon className="w-10 h-10 text-white" />
                </motion.div>
                
                <h3 className="text-2xl font-bold text-emerald-800 mb-4 text-center">
                  {solution.title}
                </h3>
                <p className="text-gray-600 text-center leading-relaxed text-lg">
                  {solution.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </AnimatedSection>

      {/* Islamic Quote Section */}
      <AnimatedSection className="px-6 py-16 bg-gradient-to-r from-emerald-50 to-pink-50">
        <motion.div
          variants={bounceIn}
          className="bg-white/25 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-2 border-white/30 max-w-2xl mx-auto text-center relative overflow-hidden"
        >
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-400 to-pink-400 rounded-r-full"></div>
          
          <motion.p 
            className="font-serif text-emerald-800 text-lg leading-relaxed italic mb-4 pl-4"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            "And among His signs is that He created for you mates from among yourselves, that you may dwell in tranquility with them, and He has put love and mercy between your hearts."
          </motion.p>
          
          <p className="text-sm text-gray-500 text-right font-medium">— Quran 30:21</p>
          
          {/* Floating sparkles around the quote */}
          <motion.div
            className="absolute -top-2 -right-2 text-pink-300"
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            ✨
          </motion.div>
        </motion.div>
      </AnimatedSection>

      {/* Early Access Offer */}
      <AnimatedSection className="px-6 py-16 bg-gradient-to-r from-pink-100 via-rose-50 to-emerald-100">
        <motion.div 
          variants={bounceIn}
          className="bg-white/25 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-2 border-white/30 max-w-2xl mx-auto text-center relative overflow-hidden"
        >
          {/* Animated background pattern */}
          <motion.div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23059669' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
            animate={{ backgroundPositionX: [0, 60] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          
          <div className="relative z-10">
            <motion.h2 
              className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-pink-500 bg-clip-text text-transparent mb-4"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Your Blessed Marriage Journey Begins Here
            </motion.h2>
            
            <motion.div 
              className="inline-block bg-gradient-to-r from-emerald-400 to-pink-400 text-white px-6 py-3 rounded-full text-lg font-bold mb-6"
              animate={{ 
                boxShadow: [
                  "0 0 20px rgba(34, 197, 94, 0.5)",
                  "0 0 40px rgba(249, 168, 212, 0.5)",
                  "0 0 20px rgba(34, 197, 94, 0.5)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Limited Time - Completely Free ✨
            </motion.div>
            
            <p className="text-xl text-emerald-600 font-semibold mb-8">
              Lifetime free access for early members
            </p>
            
            {/* Social Proof Avatars */}
            <div className="flex justify-center -space-x-2 mb-8">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-300 to-pink-300 border-4 border-white shadow-lg flex items-center justify-center text-white font-bold"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.1, type: "spring", bounce: 0.5 }}
                >
                  {String.fromCharCode(65 + i)}
                </motion.div>
              ))}
            </div>
            
            <p className="text-gray-600 mb-6">
              Join 1,000+ users already finding their blessed partners
            </p>
          </div>
        </motion.div>
      </AnimatedSection>

      {/* How It Works Section */}
      <AnimatedSection className="px-6 py-16">
        <motion.h2 
          variants={slideInUp}
          className="text-3xl font-bold text-center text-emerald-800 mb-4"
        >
          Everything You Need for a Successful Islamic Marriage
        </motion.h2>
        
        <motion.p 
          variants={slideInUp}
          className="text-xl text-center text-pink-600 font-semibold mb-12"
        >
          In One Place
        </motion.p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            { title: "Matchmaking", icon: Heart, color: "from-pink-300 to-rose-400" },
            { title: "Chat", icon: MessageCircle, color: "from-emerald-300 to-green-400" },
            { title: "Assessments", icon: CheckCircle, color: "from-rose-300 to-pink-400" },
            { title: "Counseling", icon: Users, color: "from-green-300 to-emerald-400" },
            { title: "Verification", icon: Shield, color: "from-pink-400 to-rose-500" },
            { title: "Courses", icon: BookOpen, color: "from-emerald-400 to-green-500" }
          ].map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={slideInUp}
                className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/30 text-center hover:shadow-xl hover:bg-white/30 transition-all duration-300"
                whileHover={{ 
                  scale: 1.08,
                  y: -5 
                }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div 
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 mx-auto shadow-lg`}
                  whileHover={{ rotate: 15 }}
                >
                  <Icon className="w-8 h-8 text-white" />
                </motion.div>
                
                <h3 className="text-lg font-semibold text-emerald-800">
                  {feature.title}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </AnimatedSection>

      {/* Future Vision Section */}
      <AnimatedSection className="px-6 py-16 bg-gradient-to-r from-emerald-50 to-rose-50">
        <motion.h2 
          variants={slideInUp}
          className="text-3xl font-bold text-center text-emerald-800 mb-12"
        >
          Mobile App Coming Soon
        </motion.h2>
        
        <div className="flex justify-center items-center space-x-8">
          <motion.div
            variants={floatingVariants}
            animate="float"
            className="relative"
          >
            <div className="w-48 h-96 bg-gradient-to-br from-emerald-600 to-pink-500 rounded-3xl p-2 shadow-2xl">
              <div className="w-full h-full bg-white rounded-2xl p-4 flex flex-col items-center justify-center">
                <Smartphone className="w-16 h-16 text-emerald-500 mb-4" />
                <p className="text-lg font-semibold text-emerald-600 mb-2">Counseling</p>
                <p className="text-sm text-gray-600 text-center">Islamic marriage guidance on the go</p>
              </div>
            </div>
            
            <motion.div
              className="absolute -top-4 -right-4 bg-gradient-to-r from-emerald-400 to-pink-400 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg"
              animate={{ 
                scale: [1, 1.1, 1],
                boxShadow: [
                  "0 0 10px rgba(34, 197, 94, 0.3)",
                  "0 0 20px rgba(34, 197, 94, 0.5)",
                  "0 0 10px rgba(34, 197, 94, 0.3)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Coming Soon
            </motion.div>
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Footer CTA */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="px-6 py-16 text-center bg-gradient-to-r from-emerald-600 to-pink-500"
      >
        <motion.h2 
          className="text-3xl font-bold text-white mb-6"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          Ready to Begin Your Blessed Journey? 💕
        </motion.h2>
        
        <GlowButton className="bg-white text-emerald-600 font-bold py-4 px-8 rounded-2xl shadow-xl text-lg">
          Join the Waitlist - Free Forever ✨
        </GlowButton>
        
        <motion.p 
          className="text-xs text-white/80 text-center leading-relaxed mt-6 max-w-xs mx-auto"
        >
          By continuing, you agree to our{' '}
          <a href="#" className="text-white hover:text-white/80 font-medium transition-colors duration-300">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="#" className="text-white hover:text-white/80 font-medium transition-colors duration-300">
            Privacy Policy
          </a>
        </motion.p>
      </motion.div>

      {/* Confetti Effect */}
      <AnimatePresence>
        {showConfetti && (
          <motion.div
            className="fixed inset-0 pointer-events-none z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onAnimationComplete={() => setShowConfetti(false)}
          >
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-gradient-to-r from-emerald-400 to-pink-400 rounded-full"
                style={{
                  left: typeof window !== 'undefined' ? Math.random() * window.innerWidth : Math.random() * 400,
                  top: -10
                }}
                animate={{
                  y: typeof window !== 'undefined' ? window.innerHeight + 50 : 800,
                  rotate: 360,
                  opacity: [1, 1, 0]
                }}
                transition={{
                  duration: 3,
                  delay: i * 0.1,
                  ease: "easeOut"
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer CTA */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="px-6 py-16 text-center bg-gradient-to-r from-emerald-600 to-pink-500"
      >
        <motion.h2 
          className="text-3xl font-bold text-white mb-6"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          Begin Your Blessed Journey Today 💕
        </motion.h2>
        
        <GlowButton 
          onClick={() => onNavigate('otp')}
          className="bg-white text-emerald-600 font-bold py-4 px-8 rounded-2xl shadow-xl text-lg mb-4"
        >
          Join Free - Limited Spots ✨
        </GlowButton>
        
        <motion.p 
          className="text-xs text-white/60 text-center max-w-xs mx-auto"
        >
          By joining, you agree to our Terms and Privacy Policy
        </motion.p>
      </motion.div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(120deg); }
          66% { transform: translateY(5px) rotate(240deg); }
        }
        
        @keyframes gradient-x {
          0%, 100% {
            background-size: 200% 200%;
            background-position: left center;
          }
          50% {
            background-size: 200% 200%;
            background-position: right center;
          }
        }
        
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        
        .animate-gradient-x {
          animation: gradient-x 3s ease infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-duration-20000 {
          animation-duration: 20s;
        }
      `}</style>
    </div>
  );
};

export default AasaanNikahLanding;