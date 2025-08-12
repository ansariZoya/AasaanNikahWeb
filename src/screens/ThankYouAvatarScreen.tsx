import React, { useState, useEffect, useRef } from 'react';
import { Heart, Moon, Star, Feather, Send, Download, ArrowLeft, CheckCircle, Sparkles } from 'lucide-react';

interface Petal {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  rotation: number;
  opacity: number;
}

interface Sparkle {
  id: number;
  left: number;
  top: number;
  delay: number;
  duration: number;
  size: number;
}

const AasaanNikahThankYou = () => {
  const [currentScreen, setCurrentScreen] = useState('thankYou');
  const [showTransition, setShowTransition] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [letterContent, setLetterContent] = useState('');
  const [charCount, setCharCount] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [petals, setPetals] = useState<Petal[]>([]);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Mouse tracking for interactive effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Enhanced floating petals effect
  useEffect(() => {
    const createPetals = () => {
      const newPetals: Petal[] = Array.from({ length: 15 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 10,
        duration: 12 + Math.random() * 6,
        size: 8 + Math.random() * 8,
        rotation: Math.random() * 360,
        opacity: 0.4 + Math.random() * 0.4
      }));
      setPetals(newPetals);
    };

    createPetals();
    const interval = setInterval(createPetals, 15000);
    return () => clearInterval(interval);
  }, []);

  // Sparkles effect
  useEffect(() => {
    const createSparkles = () => {
      const newSparkles: Sparkle[] = Array.from({ length: 8 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 4 + Math.random() * 3,
        size: 2 + Math.random() * 4
      }));
      setSparkles(newSparkles);
    };

    createSparkles();
    const interval = setInterval(createSparkles, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleLetterClick = () => {
    setShowTransition(true);
    createRisingPetals();
    createMagicalTransition();
    
    setTimeout(() => {
      setCurrentScreen('letter');
      setShowTransition(false);
    }, 3200);
  };

  const createRisingPetals = () => {
    for (let i = 0; i < 30; i++) {
      const petal = document.createElement('div');
      petal.className = 'rising-petal';
      petal.style.left = Math.random() * 100 + '%';
      petal.style.animationDelay = Math.random() * 1.5 + 's';
      petal.style.animationDuration = (3 + Math.random() * 2) + 's';
      document.body.appendChild(petal);
      
      setTimeout(() => petal.remove(), 5000);
    }
  };

  const createMagicalTransition = () => {
    // Create magical sparkle burst
    for (let i = 0; i < 40; i++) {
      const sparkle = document.createElement('div');
      sparkle.className = 'magical-sparkle';
      sparkle.style.left = '50%';
      sparkle.style.top = '50%';
      sparkle.style.animationDelay = (i * 0.05) + 's';
      sparkle.style.setProperty('--random-x', (Math.random() - 0.5) * 400 + 'px');
      sparkle.style.setProperty('--random-y', (Math.random() - 0.5) * 400 + 'px');
      document.body.appendChild(sparkle);
      
      setTimeout(() => sparkle.remove(), 3000);
    }
  };

  const handleLetterChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setLetterContent(value);
    setCharCount(value.length);
    setIsTyping(value.length > 0);
    
    // Create tiny sparkles while typing
    if (value.length > letterContent.length) {
      createTypingSparkles();
    }
  };

  const createTypingSparkles = () => {
    const sparkle = document.createElement('div');
    sparkle.className = 'typing-sparkle';
    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.top = '40%';
    textareaRef.current?.parentElement?.appendChild(sparkle);
    
    setTimeout(() => sparkle.remove(), 1500);
  };

  const handleSaveLetter = () => {
    if (letterContent.trim().length < 20) {
      if (textareaRef.current) {
        textareaRef.current.classList.add('gentle-shake');
        setTimeout(() => {
          textareaRef.current?.classList.remove('gentle-shake');
        }, 800);
      }
      return;
    }

    setShowSuccess(true);
    createCelebrationEffect();
  };

  const createCelebrationEffect = () => {
    // Enhanced celebration with multiple particle types
    for (let i = 0; i < 50; i++) {
      const particle = document.createElement('div');
      particle.className = `celebration-particle ${i % 3 === 0 ? 'golden' : i % 2 === 0 ? 'teal' : 'rose'}`;
      particle.style.left = '50%';
      particle.style.top = '50%';
      particle.style.animationDelay = (i * 0.08) + 's';
      particle.style.setProperty('--random-x', (Math.random() - 0.5) * 600 + 'px');
      particle.style.setProperty('--random-y', (Math.random() - 0.5) * 600 + 'px');
      document.body.appendChild(particle);
      
      setTimeout(() => particle.remove(), 3000);
    }
  };

  const goBack = () => {
    setCurrentScreen('thankYou');
    setLetterContent('');
    setCharCount(0);
  };

  const closeSuccess = () => {
    setShowSuccess(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-amber-50 to-rose-100 overflow-hidden relative">
      
      {/* Enhanced Floating Petals */}
      <div className="fixed inset-0 pointer-events-none">
        {petals.map(petal => (
          <div
            key={petal.id}
            className="absolute rounded-full"
            style={{
              left: `${petal.left}%`,
              width: `${petal.size}px`,
              height: `${petal.size}px`,
              background: 'linear-gradient(135deg, #fadadd, #7de2d1, #daa520)',
              animation: `enhancedFloat ${petal.duration}s ease-in-out infinite`,
              animationDelay: `${petal.delay}s`,
              clipPath: 'polygon(50% 0%, 80% 30%, 100% 50%, 80% 80%, 50% 100%, 20% 80%, 0% 50%, 20% 30%)',
              opacity: petal.opacity,
              transform: `rotate(${petal.rotation}deg)`
            }}
          />
        ))}
      </div>

      {/* Magical Sparkles */}
      <div className="fixed inset-0 pointer-events-none">
        {sparkles.map(sparkle => (
          <div
            key={sparkle.id}
            className="absolute"
            style={{
              left: `${sparkle.left}%`,
              top: `${sparkle.top}%`,
              width: `${sparkle.size}px`,
              height: `${sparkle.size}px`,
              background: 'radial-gradient(circle, #ffd700, #7de2d1)',
              borderRadius: '50%',
              animation: `twinkle ${sparkle.duration}s ease-in-out infinite`,
              animationDelay: `${sparkle.delay}s`
            }}
          />
          
        ))}
      </div>

      {/* Enhanced Light Beams */}
      <div className="fixed inset-0 pointer-events-none">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-32 opacity-20"
            style={{
              left: `${15 + i * 15}%`,
              top: `${10 + i * 12}%`,
              background: 'linear-gradient(to bottom, transparent, #7de2d1, #ffd700, transparent)',
              animation: `enhancedLightBeam ${5 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.8}s`,
              filter: 'blur(1px)'
            }}
          />
        ))}
      </div>

      {/* Interactive Cursor Trail */}
      <div 
        className="fixed pointer-events-none z-50 w-6 h-6 rounded-full opacity-30 transition-all duration-300"
        style={{
          left: mousePosition.x - 12,
          top: mousePosition.y - 12,
          background: 'radial-gradient(circle, #7de2d1, #ffd700)',
          animation: 'pulse 2s infinite'
        }}
      />

      {/* Thank You Screen */}
      {currentScreen === 'thankYou' && (
        <div className="max-w-md mx-auto min-h-screen p-6 flex flex-col justify-center relative z-10">
          
          {/* Header with enhanced animations */}
          <div className="text-center mb-12 animate-gracefulEntry">
            <div className="mb-8 relative">
              <div className="relative">
                <Moon className="w-20 h-20 text-amber-600 mx-auto animate-gentleGlow" />
                <div className="absolute inset-0 w-20 h-20 mx-auto">
                  <div className="w-full h-full rounded-full bg-amber-200/30 animate-breathing" />
                </div>
              </div>
              <div className="absolute -top-2 -right-2">
                <Sparkles className="w-8 h-8 text-teal-500 animate-sparkle" />
              </div>
            </div>
            
            <h1 className="text-4xl font-serif font-bold mb-6 bg-gradient-to-r from-amber-700 via-rose-600 to-teal-600 bg-clip-text text-transparent animate-shimmer">
              JazakAllahu Khair
            </h1>
            <p className="text-gray-700 leading-relaxed text-lg font-light px-2 animate-fadeInUp animation-delay-500">
              Your beautiful journey with Aasaan Nikah begins now, inshaAllah. May Allah bless each step with barakah and guide you gently toward the soul He has chosen for you.
            </p>
          </div>

          {/* Enhanced Arabic Blessing */}
          <div className="text-center mb-12 animate-unfoldBlessing animation-delay-800">
            <div className="bg-white/50 backdrop-blur-md rounded-3xl p-8 border border-amber-300/40 shadow-2xl relative overflow-hidden">
              {/* Decorative corner elements */}
              <div className="absolute top-4 left-4 w-3 h-3 border-t-2 border-l-2 border-amber-400/60 rounded-tl-lg" />
              <div className="absolute top-4 right-4 w-3 h-3 border-t-2 border-r-2 border-amber-400/60 rounded-tr-lg" />
              <div className="absolute bottom-4 left-4 w-3 h-3 border-b-2 border-l-2 border-amber-400/60 rounded-bl-lg" />
              <div className="absolute bottom-4 right-4 w-3 h-3 border-b-2 border-r-2 border-amber-400/60 rounded-br-lg" />
              
              <p className="text-amber-700 text-2xl mb-4 font-arabic leading-loose">
                رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ
              </p>
              <p className="text-sm text-gray-600 italic font-serif leading-relaxed">
                "Our Lord, grant us from among our spouses and offspring comfort to our eyes and make us leaders for the righteous"
              </p>
            </div>
          </div>

          {/* Enhanced Main CTA Button */}
          <div className="text-center mb-8 animate-floatIn animation-delay-1200">
            <button 
              onClick={handleLetterClick}
              className="group relative w-full py-8 px-8 rounded-3xl text-white font-semibold text-xl shadow-2xl transform transition-all duration-700 hover:scale-105 bg-gradient-to-r from-rose-400 via-pink-400 to-teal-300 hover:shadow-rose-500/30 overflow-hidden"
            >
              {/* Enhanced glowing effects */}
              <div className="absolute inset-0 bg-gradient-to-r from-teal-300 via-rose-400 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 rounded-3xl opacity-40">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-teal-300 to-rose-400 animate-gentlePulse blur-xl" />
              </div>
              
              {/* Animated border */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-borderSweep" />
              
              <span className="relative flex items-center justify-center space-x-4">
                <Heart className="w-7 h-7 animate-gentleHeartBeat" />
                <span className="animate-letterGlow">A Letter to My Future Spouse</span>
                <Heart className="w-7 h-7 animate-gentleHeartBeat animation-delay-300" />
              </span>
            </button>
            
            <p className="text-sm text-gray-600 italic mt-6 font-serif leading-relaxed px-4 animate-fadeInUp animation-delay-1500">
              Pour your heart onto paper — we'll lovingly remind you of these sacred words every Friday, inshaAllah, until Allah unites you both.
            </p>
          </div>

          {/* Enhanced Additional Options */}
          <div className="space-y-4 animate-slideInUp animation-delay-1800">
            <button className="group w-full bg-white/60 backdrop-blur-md border-2 border-amber-300/40 py-5 rounded-2xl font-medium transition-all duration-500 hover:bg-white/80 hover:scale-102 text-gray-700 hover:shadow-lg">
              <span className="mr-3 text-xl group-hover:animate-bounce">🏠</span>
              <span>Continue to Your Beautiful Dashboard</span>
            </button>
            
            <button className="group w-full bg-white/40 backdrop-blur-sm py-4 rounded-2xl font-medium text-sm transition-all duration-500 hover:bg-white/60 hover:scale-102 text-gray-600 hover:shadow-md">
              <span className="mr-3 text-lg group-hover:animate-wiggle">📱</span>
              <span>Join Our Caring WhatsApp Community</span>
            </button>
          </div>
        </div>
      )}

      {/* Enhanced Transition Overlay */}
      {showTransition && (
        <div className="fixed inset-0 bg-gradient-to-br from-teal-100/95 via-rose-100/95 to-amber-100/95 backdrop-blur-md flex items-center justify-center z-40">
          <div className="text-center animate-magicalAppear">
            <div className="relative mb-8">
              <div className="w-24 h-24 bg-gradient-to-r from-amber-400 to-rose-400 rounded-full mx-auto flex items-center justify-center animate-magicalSpin">
                <Star className="w-10 h-10 text-white animate-innerGlow" />
              </div>
              <div className="absolute inset-0 w-24 h-24 bg-gradient-to-r from-teal-400 to-pink-400 rounded-full mx-auto animate-magicalPing opacity-30" />
              
              {/* Orbiting sparkles */}
              <div className="absolute inset-0 w-24 h-24 mx-auto animate-orbit">
                <div className="absolute top-0 left-1/2 w-2 h-2 bg-amber-400 rounded-full -ml-1 animate-sparkle" />
              </div>
              <div className="absolute inset-0 w-24 h-24 mx-auto animate-orbit-reverse">
                <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-teal-400 rounded-full -ml-1 animate-sparkle animation-delay-500" />
              </div>
            </div>
            
            <h2 className="text-3xl font-serif font-semibold mb-4 text-gray-800 animate-shimmer">
              You've unlocked our Sacred Letter Ritual
            </h2>
            <p className="text-gray-600 font-serif flex items-center justify-center space-x-3 text-lg px-6 leading-relaxed">
              <Moon className="w-6 h-6 text-amber-600 animate-gentleGlow" />
              <span>This precious space belongs only to you and the one Allah has written for you</span>
              <Star className="w-5 h-5 text-teal-600 animate-twinkle" />
            </p>
          </div>
        </div>
      )}

      {/* Enhanced Letter Writing Screen */}
      {currentScreen === 'letter' && (
        <div className="max-w-md mx-auto min-h-screen p-6 relative z-10">
          
          {/* Enhanced Header */}
          <div className="text-center mb-8 animate-letterUnfold">
            <div className="flex items-center justify-center space-x-4 mb-6">
              <Heart className="w-7 h-7 text-rose-500 animate-gentleHeartBeat" />
              <h1 className="text-2xl font-serif font-semibold text-gray-800 animate-letterGlow">Sacred Letter Ritual</h1>
              <Moon className="w-7 h-7 text-amber-600 animate-gentleGlow" />
            </div>
            <p className="text-gray-600 font-serif leading-relaxed px-4">
              Write tenderly from your heart to the beautiful soul Allah has chosen for you
            </p>
          </div>

          {/* Enhanced Letter Writing Card */}
          <div className="bg-gradient-to-br from-amber-50 to-rose-50 rounded-3xl p-8 mb-6 relative shadow-2xl border-2 border-amber-200/60 animate-letterUnfold animation-delay-500 overflow-hidden">
            
            {/* Animated background pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-200 to-rose-200 animate-subtleShift" />
            </div>
            
            {/* Enhanced decorative elements */}
            <div className="absolute top-8 left-8">
              <div className="w-10 h-10 border-2 border-amber-400/50 rounded-full flex items-center justify-center animate-gentleFloat">
                <span className="text-xl animate-gentleGlow">🌹</span>
              </div>
            </div>
            <div className="absolute top-8 right-8">
              <div className="w-10 h-10 border-2 border-teal-400/50 rounded-full flex items-center justify-center animate-gentleFloat animation-delay-300">
                <Star className="w-5 h-5 text-teal-600 animate-twinkle" />
              </div>
            </div>
            
            {/* Enhanced Letter Writing Area */}
            <div className="relative mt-12 mb-8 bg-gradient-to-br from-white/90 to-amber-50/90 rounded-3xl p-6 border-2 border-amber-200/40 shadow-inner">
              <textarea 
                ref={textareaRef}
                value={letterContent}
                onChange={handleLetterChange}
                className="w-full h-56 bg-transparent border-none outline-none resize-none text-lg text-gray-800 placeholder-gray-400 font-handwriting leading-loose"
                placeholder="My beloved future spouse, inshaAllah... Let your heart speak freely here. Share your hopes, your dreams, the life you envision together, and the love you wish to nurture..."
                maxLength={500}
                style={{ fontFamily: 'Dancing Script, cursive' }}
              />
              
              {/* Enhanced decorative lines with subtle animation */}
              <div className="absolute inset-0 pointer-events-none rounded-3xl overflow-hidden opacity-8">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div 
                    key={i}
                    className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent animate-gentlePulse"
                    style={{ 
                      top: `${70 + i * 28}px`,
                      animationDelay: `${i * 0.2}s`
                    }}
                  />
                ))}
              </div>
            </div>
            
            {/* Enhanced Character Counter */}
            <div className="text-right mb-8">
              <span 
                className={`text-sm transition-all duration-300 ${
                  charCount > 450 ? 'text-amber-600 font-semibold animate-gentlePulse' : 'text-gray-400'
                }`}
              >
                {charCount}/500 precious words
              </span>
            </div>
            
            {/* Enhanced Save Button */}
            <button 
              onClick={handleSaveLetter}
              className="group relative w-full py-6 rounded-3xl font-semibold text-white text-lg shadow-xl bg-gradient-to-r from-teal-400 to-rose-400 hover:from-teal-500 hover:to-rose-500 transition-all duration-500 hover:scale-105 overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-borderSweep" />
              
              <span className="relative flex items-center justify-center space-x-3">
                <Heart className="w-6 h-6 animate-gentleHeartBeat" />
                <span>Preserve My Sacred Words</span>
              </span>
            </button>
            
            {/* Enhanced Weekly Reminder Note */}
            <div className="text-center mt-8 p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-amber-200/30 animate-fadeInUp animation-delay-800">
              <p className="text-sm text-gray-700 italic font-serif mb-3 leading-relaxed">
                Every Friday, we'll gently return these words to you — a tender reminder of your beautiful intention and the love you're preparing to share.
              </p>
              <p className="text-xs text-amber-700 font-medium">
                Your heartfelt words are a precious gift for your future companion — we'll help you treasure them safely.
              </p>
            </div>
          </div>

          {/* Enhanced Back Button */}
          <div className="text-center">
            <button 
              onClick={goBack}
              className="group flex items-center space-x-2 text-sm font-medium text-gray-500 hover:text-gray-700 transition-all duration-300 mx-auto hover:scale-105"
            >
              <ArrowLeft className="w-4 h-4 group-hover:animate-gentleBounce" />
              <span>Return to Thank You</span>
            </button>
          </div>
        </div>
      )}

      {/* Enhanced Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-6 z-50">
          <div className="bg-gradient-to-br from-white to-amber-50 rounded-3xl p-10 max-w-sm w-full text-center shadow-2xl border-2 border-amber-200/60 animate-successAppear relative overflow-hidden">
            
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-200 to-rose-200 animate-subtleShift" />
            </div>
            
            <div className="mb-8 relative">
              <div className="relative">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-teal-400 to-rose-400 flex items-center justify-center animate-successGlow">
                  <CheckCircle className="w-12 h-12 text-white animate-checkPop" />
                </div>
                <div className="absolute inset-0 w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-teal-400 to-rose-400 animate-successPing opacity-30" />
              </div>
              
              <h3 className="font-serif font-semibold text-2xl mb-4 text-gray-800 animate-letterGlow">
                Letter Preserved with Love
              </h3>
              <p className="text-gray-600 font-serif leading-relaxed">
                Every Friday, inshaAllah, your own precious words will gently remind you of what your heart truly seeks and the love you're preparing to nurture.
              </p>
            </div>
            
            <div className="space-y-4 mb-8">
              <button 
                onClick={closeSuccess}
                className="group w-full bg-gradient-to-r from-teal-400 to-rose-400 py-4 rounded-2xl font-semibold text-white hover:shadow-xl transition-all duration-500 hover:scale-105 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative">Continue to Your Dashboard</span>
              </button>
              
              <button 
                onClick={closeSuccess}
                className="group w-full border-2 border-amber-400 py-4 rounded-2xl font-medium text-gray-700 hover:bg-amber-50 transition-all duration-500 hover:scale-105 flex items-center justify-center space-x-3"
              >
                <Download className="w-5 h-5 group-hover:animate-bounce" />
                <span>Add to My Nikah Keepsake</span>
              </button>
            </div>
            
            <p className="text-xs italic text-gray-500 font-serif leading-relaxed">
              This is ritual over feature — a sacred action for your soul, not merely a function.
            </p>
          </div>
        </div>
      )}

      {/* Enhanced Custom Styles */}
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;500;600;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&display=swap');
        
        .font-handwriting {
          font-family: 'Dancing Script', cursive;
        }
        
        .font-arabic {
          font-family: 'Amiri', serif;
        }
        
        /* Enhanced Animations */
        @keyframes enhancedFloat {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg) translateX(0px) scale(1); 
            opacity: 0.6; 
          }
          25% { 
            transform: translateY(-40px) rotate(90deg) translateX(15px) scale(1.1); 
            opacity: 0.8; 
          }
          50% { 
            transform: translateY(-20px) rotate(180deg) translateX(-12px) scale(0.9); 
            opacity: 0.4; 
          }
          75% { 
            transform: translateY(-55px) rotate(270deg) translateX(20px) scale(1.05); 
            opacity: 0.7; 
          }
        }
        
        @keyframes enhancedLightBeam {
          0%, 100% { 
            opacity: 0.15; 
            transform: translateY(0px) scaleY(1); 
          }
          50% { 
            opacity: 0.4; 
            transform: translateY(-25px) scaleY(1.2); 
          }
        }
        
        @keyframes twinkle {
          0%, 100% { 
            opacity: 0.3; 
            transform: scale(0.8); 
          }
          50% { 
            opacity: 1; 
            transform: scale(1.2); 
          }
        }
        
        @keyframes gracefulEntry {
          0% { 
            opacity: 0; 
            transform: translateY(50px) scale(0.95); 
          }
          100% { 
            opacity: 1; 
            transform: translateY(0) scale(1); 
          }
        }
        
        @keyframes gentleGlow {
          0%, 100% { 
            filter: drop-shadow(0 0 10px rgba(245, 158, 11, 0.3));
            transform: scale(1); 
          }
          50% { 
            filter: drop-shadow(0 0 20px rgba(245, 158, 11, 0.6));
            transform: scale(1.05); 
          }
        }
        
        @keyframes breathing {
          0%, 100% { 
            transform: scale(1); 
            opacity: 0.2; 
          }
          50% { 
            transform: scale(1.1); 
            opacity: 0.4; 
          }
        }
        
        @keyframes sparkle {
          0%, 100% { 
            opacity: 0.4; 
            transform: rotate(0deg) scale(0.8); 
          }
          25% { 
            opacity: 1; 
            transform: rotate(90deg) scale(1.2); 
          }
          50% { 
            opacity: 0.6; 
            transform: rotate(180deg) scale(1); 
          }
          75% { 
            opacity: 1; 
            transform: rotate(270deg) scale(1.1); 
          }
        }
        
        @keyframes unfoldBlessing {
          0% { 
            transform: scaleY(0) rotateX(-90deg); 
            opacity: 0; 
            transform-origin: top center;
          }
          60% { 
            transform: scaleY(1.05) rotateX(-10deg); 
            opacity: 0.9; 
          }
          100% { 
            transform: scaleY(1) rotateX(0deg); 
            opacity: 1; 
          }
        }
        
        @keyframes floatIn {
          0% { 
            opacity: 0; 
            transform: translateY(30px) scale(0.95); 
          }
          100% { 
            opacity: 1; 
            transform: translateY(0) scale(1); 
          }
        }
        
        @keyframes gentlePulse {
          0%, 100% { 
            opacity: 0.6; 
            transform: scale(1); 
          }
          50% { 
            opacity: 1; 
            transform: scale(1.03); 
          }
        }
        
        @keyframes gentleHeartBeat {
          0%, 100% { 
            transform: scale(1); 
          }
          25% { 
            transform: scale(1.1); 
          }
          50% { 
            transform: scale(1.05); 
          }
          75% { 
            transform: scale(1.15); 
          }
        }
        
        @keyframes letterGlow {
          0%, 100% { 
            text-shadow: 0 0 5px rgba(245, 158, 11, 0.3); 
          }
          50% { 
            text-shadow: 0 0 15px rgba(245, 158, 11, 0.6), 0 0 25px rgba(126, 226, 209, 0.3); 
          }
        }
        
        @keyframes borderSweep {
          0% { 
            transform: translateX(-100%); 
          }
          100% { 
            transform: translateX(100%); 
          }
        }
        
        @keyframes slideInUp {
          0% { 
            opacity: 0; 
            transform: translateY(40px); 
          }
          100% { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        @keyframes wiggle {
          0%, 100% { 
            transform: rotate(0deg); 
          }
          25% { 
            transform: rotate(-3deg); 
          }
          75% { 
            transform: rotate(3deg); 
          }
        }
        
        @keyframes magicalAppear {
          0% { 
            opacity: 0; 
            transform: scale(0.8) translateY(30px); 
            filter: blur(5px); 
          }
          100% { 
            opacity: 1; 
            transform: scale(1) translateY(0); 
            filter: blur(0px); 
          }
        }
        
        @keyframes magicalSpin {
          0% { 
            transform: rotate(0deg) scale(1); 
          }
          100% { 
            transform: rotate(360deg) scale(1); 
          }
        }
        
        @keyframes innerGlow {
          0%, 100% { 
            filter: drop-shadow(0 0 5px rgba(255, 255, 255, 0.5)); 
          }
          50% { 
            filter: drop-shadow(0 0 15px rgba(255, 255, 255, 0.8)); 
          }
        }
        
        @keyframes magicalPing {
          0% { 
            transform: scale(1); 
            opacity: 0.3; 
          }
          100% { 
            transform: scale(2); 
            opacity: 0; 
          }
        }
        
        @keyframes orbit {
          0% { 
            transform: rotate(0deg); 
          }
          100% { 
            transform: rotate(360deg); 
          }
        }
        
        @keyframes orbit-reverse {
          0% { 
            transform: rotate(360deg); 
          }
          100% { 
            transform: rotate(0deg); 
          }
        }
        
        @keyframes letterUnfold {
          0% { 
            transform: scaleY(0) rotateX(-90deg); 
            opacity: 0; 
            transform-origin: top center;
          }
          70% { 
            transform: scaleY(1.02) rotateX(-5deg); 
            opacity: 0.9; 
          }
          100% { 
            transform: scaleY(1) rotateX(0deg); 
            opacity: 1; 
          }
        }
        
        @keyframes subtleShift {
          0%, 100% { 
            transform: translateX(0) translateY(0); 
          }
          33% { 
            transform: translateX(2px) translateY(-1px); 
          }
          66% { 
            transform: translateX(-1px) translateY(2px); 
          }
        }
        
        @keyframes gentleFloat {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg); 
          }
          50% { 
            transform: translateY(-8px) rotate(5deg); 
          }
        }
        
        @keyframes gentleBounce {
          0%, 100% { 
            transform: translateX(0); 
          }
          50% { 
            transform: translateX(-3px); 
          }
        }
        
        @keyframes successAppear {
          0% { 
            transform: scale(0.7) translateY(30px); 
            opacity: 0; 
            filter: blur(10px); 
          }
          100% { 
            transform: scale(1) translateY(0); 
            opacity: 1; 
            filter: blur(0px); 
          }
        }
        
        @keyframes successGlow {
          0%, 100% { 
            box-shadow: 0 0 20px rgba(126, 226, 209, 0.4), 0 0 40px rgba(244, 114, 182, 0.2); 
          }
          50% { 
            box-shadow: 0 0 30px rgba(126, 226, 209, 0.6), 0 0 60px rgba(244, 114, 182, 0.4); 
          }
        }
        
        @keyframes checkPop {
          0% { 
            transform: scale(0); 
          }
          50% { 
            transform: scale(1.2); 
          }
          100% { 
            transform: scale(1); 
          }
        }
        
        @keyframes successPing {
          0% { 
            transform: scale(1); 
            opacity: 0.3; 
          }
          100% { 
            transform: scale(1.5); 
            opacity: 0; 
          }
        }
        
        @keyframes fadeInUp {
          0% { 
            opacity: 0; 
            transform: translateY(30px); 
          }
          100% { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        @keyframes shimmer {
          0%, 100% { 
            background-position: 0% 50%; 
          }
          50% { 
            background-position: 100% 50%; 
          }
        }
        
        @keyframes gentleShake {
          0%, 100% { 
            transform: translateX(0); 
          }
          25% { 
            transform: translateX(-5px); 
          }
          75% { 
            transform: translateX(5px); 
          }
        }
        
        /* Particle Effects */
        .rising-petal {
          position: fixed;
          width: 10px;
          height: 10px;
          background: linear-gradient(135deg, #fadadd, #7de2d1, #daa520);
          clip-path: polygon(50% 0%, 80% 30%, 100% 50%, 80% 80%, 50% 100%, 20% 80%, 0% 50%, 20% 30%);
          bottom: -15px;
          z-index: 1000;
          opacity: 0.8;
          animation: risePetals 4s ease-out forwards;
        }
        
        @keyframes risePetals {
          0% { 
            transform: translateY(0) rotate(0deg); 
            opacity: 0.8; 
          }
          100% { 
            transform: translateY(-110vh) rotate(720deg); 
            opacity: 0; 
          }
        }
        
        .magical-sparkle {
          position: fixed;
          width: 4px;
          height: 4px;
          background: radial-gradient(circle, #ffd700, #7de2d1);
          border-radius: 50%;
          z-index: 1001;
          pointer-events: none;
          animation: magicalBurst 3s ease-out forwards;
        }
        
        @keyframes magicalBurst {
          0% { 
            transform: translate(-50%, -50%) scale(1); 
            opacity: 1; 
          }
          100% { 
            transform: translate(calc(-50% + var(--random-x)), calc(-50% + var(--random-y))) scale(0); 
            opacity: 0; 
          }
        }
        
        .typing-sparkle {
          position: absolute;
          width: 3px;
          height: 3px;
          background: radial-gradient(circle, #7de2d1, #ffd700);
          border-radius: 50%;
          z-index: 10;
          animation: typingSparkle 1.5s ease-out forwards;
        }
        
        @keyframes typingSparkle {
          0% { 
            transform: scale(0) translateY(0); 
            opacity: 1; 
          }
          50% { 
            transform: scale(1.2) translateY(-10px); 
            opacity: 0.8; 
          }
          100% { 
            transform: scale(0) translateY(-20px); 
            opacity: 0; 
          }
        }
        
        .celebration-particle {
          position: fixed;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          z-index: 1001;
          pointer-events: none;
          animation: celebrateExplode 3s ease-out forwards;
        }
        
        .celebration-particle.golden {
          background: radial-gradient(circle, #ffd700, #daa520);
        }
        
        .celebration-particle.teal {
          background: radial-gradient(circle, #7de2d1, #5eead4);
        }
        
        .celebration-particle.rose {
          background: radial-gradient(circle, #fadadd, #f4a6cd);
        }
        
        @keyframes celebrateExplode {
          0% { 
            transform: translate(-50%, -50%) scale(1); 
            opacity: 1; 
          }
          100% { 
            transform: translate(calc(-50% + var(--random-x)), calc(-50% + var(--random-y))) scale(0); 
            opacity: 0; 
          }
        }
        
        /* Animation Classes */
        .animate-gracefulEntry { animation: gracefulEntry 1.5s ease-out forwards; }
        .animate-gentleGlow { animation: gentleGlow 3s ease-in-out infinite; }
        .animate-breathing { animation: breathing 4s ease-in-out infinite; }
        .animate-sparkle { animation: sparkle 2s ease-in-out infinite; }
        .animate-unfoldBlessing { animation: unfoldBlessing 1.8s ease-out forwards; }
        .animate-floatIn { animation: floatIn 1.2s ease-out forwards; }
        .animate-gentlePulse { animation: gentlePulse 2s ease-in-out infinite; }
        .animate-gentleHeartBeat { animation: gentleHeartBeat 2.5s ease-in-out infinite; }
        .animate-letterGlow { animation: letterGlow 3s ease-in-out infinite; }
        .animate-borderSweep { animation: borderSweep 2s ease-in-out infinite; }
        .animate-slideInUp { animation: slideInUp 1s ease-out forwards; }
        .animate-wiggle { animation: wiggle 0.5s ease-in-out; }
        .animate-magicalAppear { animation: magicalAppear 1.2s ease-out forwards; }
        .animate-magicalSpin { animation: magicalSpin 12s linear infinite; }
        .animate-innerGlow { animation: innerGlow 2s ease-in-out infinite; }
        .animate-magicalPing { animation: magicalPing 2s ease-out infinite; }
        .animate-orbit { animation: orbit 8s linear infinite; }
        .animate-orbit-reverse { animation: orbit-reverse 6s linear infinite; }
        .animate-letterUnfold { animation: letterUnfold 1.8s ease-out forwards; }
        .animate-subtleShift { animation: subtleShift 10s ease-in-out infinite; }
        .animate-gentleFloat { animation: gentleFloat 3s ease-in-out infinite; }
        .animate-gentleBounce { animation: gentleBounce 0.3s ease-in-out; }
        .animate-successAppear { animation: successAppear 0.8s ease-out forwards; }
        .animate-successGlow { animation: successGlow 2s ease-in-out infinite; }
        .animate-checkPop { animation: checkPop 0.6s ease-out forwards; animation-delay: 0.3s; }
        .animate-successPing { animation: successPing 2s ease-out infinite; }
        .animate-fadeInUp { animation: fadeInUp 1.2s ease-out forwards; }
        .animate-shimmer { 
          background-size: 200% 200%; 
          animation: shimmer 4s ease-in-out infinite; 
        }
        .animate-twinkle { animation: twinkle 1.5s ease-in-out infinite; }
        
        /* Utility animations */
        .gentle-shake { animation: gentleShake 0.8s ease-in-out; }
        .hover\\:scale-102:hover { transform: scale(1.02); }
        
        /* Animation Delays */
        .animation-delay-300 { animation-delay: 0.3s; }
        .animation-delay-500 { animation-delay: 0.5s; }
        .animation-delay-800 { animation-delay: 0.8s; }
        .animation-delay-1200 { animation-delay: 1.2s; }
        .animation-delay-1500 { animation-delay: 1.5s; }
        .animation-delay-1800 { animation-delay: 1.8s; }
      `}</style>
    </div>
  );
};

export default AasaanNikahThankYou;