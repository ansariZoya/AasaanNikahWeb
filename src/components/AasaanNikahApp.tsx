"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Home, User, Settings, Heart, MessageCircle, Shield, Sparkles } from 'lucide-react';

// Import all screens
import AasaanNikahLanding from '@/screens/AasaanNikahLanding';
import AasaanNikahOTP from '@/screens/AasaanNikahOTP';
import AasaanNikahLanguage from '@/screens/AasaanNikahLanguage';
import BlessedConnectionsForm from '@/screens/BlessedConnectionsForm';
import ThankYouAvatarScreen from '@/screens/ThankYouAvatarScreen';

// Screen types
type ScreenType = 'landing' | 'otp' | 'language' | 'form' | 'thank-you' | 'dashboard' | 'profile' | 'matches' | 'chat' | 'settings';

interface NavigationItem {
  id: ScreenType;
  label: string;
  icon: React.ComponentType<any>;
  color: string;
  gradient: string;
}

// Navigation configuration
const navigationItems: NavigationItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: Home,
    color: 'text-emerald-600',
    gradient: 'from-emerald-400 to-green-500'
  },
  {
    id: 'matches',
    label: 'Matches',
    icon: Heart,
    color: 'text-pink-600',
    gradient: 'from-pink-400 to-rose-500'
  },
  {
    id: 'chat',
    label: 'Messages',
    icon: MessageCircle,
    color: 'text-blue-600',
    gradient: 'from-blue-400 to-indigo-500'
  },
  {
    id: 'profile',
    label: 'Profile',
    icon: User,
    color: 'text-purple-600',
    gradient: 'from-purple-400 to-pink-500'
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    color: 'text-gray-600',
    gradient: 'from-gray-400 to-slate-500'
  }
];

// Screen transition variants
const screenVariants = {
  initial: { 
    opacity: 0, 
    x: 100,
    scale: 0.95
  },
  animate: { 
    opacity: 1, 
    x: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut"
    }
  },
  exit: { 
    opacity: 0, 
    x: -100,
    scale: 0.95,
    transition: {
      duration: 0.3,
      ease: "easeIn"
    }
  }
};

// Navigation history for back button functionality
interface NavigationHistory {
  screen: ScreenType;
  timestamp: number;
}

const AasaanNikahApp: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('landing');
  const [navigationHistory, setNavigationHistory] = useState<NavigationHistory[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showNavigation, setShowNavigation] = useState(false);
  const [userProgress, setUserProgress] = useState({
    hasCompletedOTP: false,
    hasSelectedLanguage: false,
    hasCompletedForm: false,
    isRegistered: false
  });

  // Screens that should show navigation
  const screensWithNavigation: ScreenType[] = ['dashboard', 'profile', 'matches', 'chat', 'settings'];
  
  // Screens that are part of the onboarding flow
  const onboardingScreens: ScreenType[] = ['landing', 'otp', 'language', 'form', 'thank-you'];

  useEffect(() => {
    // Show navigation for authenticated screens
    setShowNavigation(screensWithNavigation.includes(currentScreen));
  }, [currentScreen]);

  const navigateToScreen = (screen: ScreenType, addToHistory: boolean = true) => {
    if (currentScreen === screen) return;

    setIsTransitioning(true);
    
    // Add current screen to history if requested
    if (addToHistory) {
      setNavigationHistory(prev => [
        ...prev,
        { screen: currentScreen, timestamp: Date.now() }
      ]);
    }

    // Update user progress based on screen
    updateUserProgress(screen);

    setTimeout(() => {
      setCurrentScreen(screen);
      setIsTransitioning(false);
    }, 150);
  };

  const updateUserProgress = (screen: ScreenType) => {
    setUserProgress(prev => {
      const newProgress = { ...prev };
      
      switch (screen) {
        case 'language':
          newProgress.hasCompletedOTP = true;
          break;
        case 'form':
          newProgress.hasSelectedLanguage = true;
          break;
        case 'thank-you':
          newProgress.hasCompletedForm = true;
          break;
        case 'dashboard':
          newProgress.isRegistered = true;
          break;
      }
      
      return newProgress;
    });
  };

  const goBack = () => {
    if (navigationHistory.length > 0) {
      const previousScreen = navigationHistory[navigationHistory.length - 1];
      setNavigationHistory(prev => prev.slice(0, -1));
      navigateToScreen(previousScreen.screen, false);
    }
  };

  const canGoBack = () => {
    return navigationHistory.length > 0 || 
           (onboardingScreens.includes(currentScreen) && currentScreen !== 'landing');
  };

  // Handle navigation from screens
  const handleScreenNavigation = (screen: string) => {
    navigateToScreen(screen as ScreenType);
  };

  // Render current screen
  const renderCurrentScreen = () => {
    const screenProps = {
      onNavigate: handleScreenNavigation
    };

    switch (currentScreen) {
      case 'landing':
        return <AasaanNikahLanding {...screenProps} />;
      case 'otp':
        return <AasaanNikahOTP {...screenProps} />;
      case 'language':
        return <AasaanNikahLanguage {...screenProps} />;
      case 'form':
        return <BlessedConnectionsForm {...screenProps} />;
      case 'thank-you':
        return <ThankYouAvatarScreen />;
      case 'dashboard':
        return <DashboardScreen {...screenProps} />;
      case 'profile':
        return <ProfileScreen {...screenProps} />;
      case 'matches':
        return <MatchesScreen {...screenProps} />;
      case 'chat':
        return <ChatScreen {...screenProps} />;
      case 'settings':
        return <SettingsScreen {...screenProps} />;
      default:
        return <AasaanNikahLanding {...screenProps} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-emerald-50 relative overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute -top-4 -left-4 w-72 h-72 bg-gradient-to-r from-pink-200/20 to-rose-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-4 -right-4 w-96 h-96 bg-gradient-to-r from-emerald-200/20 to-green-200/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Floating particles */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-pink-400/40 to-emerald-400/40 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      {/* Top Navigation Bar (for authenticated screens) */}
      {showNavigation && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed top-0 left-0 right-0 z-50 bg-white/20 backdrop-blur-2xl border-b border-white/30"
        >
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center space-x-4">
              {canGoBack() && (
                <button
                  onClick={goBack}
                  className="p-2 rounded-full bg-white/30 hover:bg-white/40 transition-all duration-300 hover:scale-110"
                >
                  <ArrowLeft className="w-5 h-5 text-emerald-700" />
                </button>
              )}
              
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-400 to-pink-400 flex items-center justify-center">
                  <Heart className="w-4 h-4 text-white" />
                </div>
                <h1 className="font-serif text-xl font-bold bg-gradient-to-r from-emerald-600 to-pink-600 bg-clip-text text-transparent">
                  Aasaan Nikah
                </h1>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-emerald-700 font-medium">Online</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Main Content Area */}
      <div className={`relative z-10 ${showNavigation ? 'pt-20 pb-20' : ''}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            variants={screenVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="min-h-screen"
          >
            {renderCurrentScreen()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Navigation (for authenticated screens) */}
      {showNavigation && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-white/20 backdrop-blur-2xl border-t border-white/30"
        >
          <div className="flex items-center justify-around px-4 py-3">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentScreen === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => navigateToScreen(item.id)}
                  className={`flex flex-col items-center space-y-1 p-2 rounded-2xl transition-all duration-300 ${
                    isActive 
                      ? 'bg-white/30 scale-110' 
                      : 'hover:bg-white/20 hover:scale-105'
                  }`}
                >
                  <div className={`p-2 rounded-full ${
                    isActive 
                      ? `bg-gradient-to-r ${item.gradient} shadow-lg` 
                      : 'bg-white/20'
                  }`}>
                    <Icon className={`w-5 h-5 ${
                      isActive ? 'text-white' : item.color
                    }`} />
                  </div>
                  <span className={`text-xs font-medium ${
                    isActive ? 'text-gray-800' : 'text-gray-600'
                  }`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Loading Overlay */}
      {isTransitioning && (
        <div className="fixed inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white/40 backdrop-blur-lg rounded-3xl p-8 shadow-2xl">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 border-3 border-emerald-400 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-emerald-700 font-medium">Loading...</span>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(120deg); }
          66% { transform: translateY(5px) rotate(240deg); }
        }
        
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

// Placeholder screens for authenticated sections
const DashboardScreen: React.FC<{ onNavigate: (screen: string) => void }> = ({ onNavigate }) => (
  <div className="min-h-screen flex items-center justify-center p-6">
    <div className="bg-white/30 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl border border-white/30 max-w-md w-full text-center">
      <div className="w-16 h-16 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
        <Home className="w-8 h-8 text-white" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Welcome to Your Dashboard</h2>
      <p className="text-gray-600 mb-6">Your journey to find your blessed partner continues here.</p>
      <div className="space-y-3">
        <div className="bg-white/40 rounded-2xl p-4 text-left">
          <h3 className="font-semibold text-gray-800">Profile Completion</h3>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div className="bg-gradient-to-r from-emerald-400 to-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
          </div>
          <p className="text-sm text-gray-600 mt-1">85% Complete</p>
        </div>
        <div className="bg-white/40 rounded-2xl p-4 text-left">
          <h3 className="font-semibold text-gray-800">New Matches</h3>
          <p className="text-sm text-gray-600">3 new compatible profiles</p>
        </div>
      </div>
    </div>
  </div>
);

const ProfileScreen: React.FC<{ onNavigate: (screen: string) => void }> = ({ onNavigate }) => (
  <div className="min-h-screen flex items-center justify-center p-6">
    <div className="bg-white/30 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl border border-white/30 max-w-md w-full text-center">
      <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
        <User className="w-8 h-8 text-white" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Profile</h2>
      <p className="text-gray-600 mb-6">Manage your profile information and preferences.</p>
      <div className="space-y-3">
        <button className="w-full bg-white/40 hover:bg-white/50 rounded-2xl p-4 text-left transition-all duration-300">
          <h3 className="font-semibold text-gray-800">Basic Information</h3>
          <p className="text-sm text-gray-600">Update your personal details</p>
        </button>
        <button className="w-full bg-white/40 hover:bg-white/50 rounded-2xl p-4 text-left transition-all duration-300">
          <h3 className="font-semibold text-gray-800">Islamic Preferences</h3>
          <p className="text-sm text-gray-600">Your religious practices and values</p>
        </button>
        <button className="w-full bg-white/40 hover:bg-white/50 rounded-2xl p-4 text-left transition-all duration-300">
          <h3 className="font-semibold text-gray-800">Partner Preferences</h3>
          <p className="text-sm text-gray-600">What you're looking for in a spouse</p>
        </button>
      </div>
    </div>
  </div>
);

const MatchesScreen: React.FC<{ onNavigate: (screen: string) => void }> = ({ onNavigate }) => (
  <div className="min-h-screen flex items-center justify-center p-6">
    <div className="bg-white/30 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl border border-white/30 max-w-md w-full text-center">
      <div className="w-16 h-16 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-6">
        <Heart className="w-8 h-8 text-white animate-pulse" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Matches</h2>
      <p className="text-gray-600 mb-6">Discover compatible profiles chosen with care.</p>
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white/40 rounded-2xl p-4 text-left">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-300 to-pink-300 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">{String.fromCharCode(64 + i)}</span>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">Compatible Profile {i}</h3>
                <p className="text-sm text-gray-600">95% compatibility</p>
              </div>
              <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ChatScreen: React.FC<{ onNavigate: (screen: string) => void }> = ({ onNavigate }) => (
  <div className="min-h-screen flex items-center justify-center p-6">
    <div className="bg-white/30 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl border border-white/30 max-w-md w-full text-center">
      <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6">
        <MessageCircle className="w-8 h-8 text-white" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Messages</h2>
      <p className="text-gray-600 mb-6">Connect with your matches in a respectful environment.</p>
      <div className="space-y-3">
        <div className="bg-white/40 rounded-2xl p-4 text-left">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-gray-800">Family Representative</h3>
            <span className="text-xs text-gray-500">2 min ago</span>
          </div>
          <p className="text-sm text-gray-600">Assalamu alaikum, we would like to...</p>
        </div>
        <div className="bg-white/40 rounded-2xl p-4 text-left opacity-60">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-gray-800">Counselor Support</h3>
            <span className="text-xs text-gray-500">1 hour ago</span>
          </div>
          <p className="text-sm text-gray-600">Your weekly guidance session is...</p>
        </div>
      </div>
    </div>
  </div>
);

const SettingsScreen: React.FC<{ onNavigate: (screen: string) => void }> = ({ onNavigate }) => (
  <div className="min-h-screen flex items-center justify-center p-6">
    <div className="bg-white/30 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl border border-white/30 max-w-md w-full text-center">
      <div className="w-16 h-16 bg-gradient-to-r from-gray-400 to-slate-500 rounded-full flex items-center justify-center mx-auto mb-6">
        <Settings className="w-8 h-8 text-white" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Settings</h2>
      <p className="text-gray-600 mb-6">Customize your experience and privacy settings.</p>
      <div className="space-y-3">
        <button className="w-full bg-white/40 hover:bg-white/50 rounded-2xl p-4 text-left transition-all duration-300 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-800">Privacy Settings</h3>
            <p className="text-sm text-gray-600">Control who can see your profile</p>
          </div>
          <Shield className="w-5 h-5 text-emerald-600" />
        </button>
        <button className="w-full bg-white/40 hover:bg-white/50 rounded-2xl p-4 text-left transition-all duration-300 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-800">Notifications</h3>
            <p className="text-sm text-gray-600">Manage your notification preferences</p>
          </div>
          <div className="w-3 h-3 bg-emerald-400 rounded-full"></div>
        </button>
        <button className="w-full bg-white/40 hover:bg-white/50 rounded-2xl p-4 text-left transition-all duration-300 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-800">Account</h3>
            <p className="text-sm text-gray-600">Manage your account settings</p>
          </div>
          <Sparkles className="w-5 h-5 text-pink-600" />
        </button>
      </div>
    </div>
  </div>
);

export default AasaanNikahApp;