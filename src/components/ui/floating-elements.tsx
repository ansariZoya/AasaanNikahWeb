"use client";

import React from 'react';

export const FloatingElements: React.FC = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden">
    {/* Large gradient orbs */}
    <div className="absolute -top-4 -left-4 w-72 h-72 bg-gradient-to-r from-pink-200/30 to-rose-200/30 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute -bottom-4 -right-4 w-96 h-96 bg-gradient-to-r from-emerald-200/30 to-green-200/30 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-pink-100/20 to-emerald-100/20 rounded-full blur-2xl animate-spin-slow"></div>
    
    {/* Floating particles */}
    {[...Array(25)].map((_, i) => (
      <div
        key={i}
        className="absolute w-1 h-1 bg-gradient-to-r from-pink-400 to-emerald-400 rounded-full animate-float"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 5}s`,
          animationDuration: `${3 + Math.random() * 4}s`
        }}
      />
    ))}
    
    {/* Floating Islamic symbols */}
    <div className="absolute top-20 right-10 text-4xl opacity-20 animate-pulse">🌙</div>
    <div className="absolute top-1/3 left-10 text-3xl opacity-20 animate-pulse animation-delay-1000">✨</div>
    <div className="absolute bottom-1/3 right-20 text-2xl opacity-20 animate-pulse animation-delay-2000">💫</div>
  </div>
);