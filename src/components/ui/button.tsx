"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface GlowButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export const GlowButton: React.FC<GlowButtonProps> = ({ 
  children, 
  onClick, 
  className = "", 
  disabled = false 
}) => (
  <motion.button
    onClick={onClick}
    disabled={disabled}
    className={`relative overflow-hidden ${className} disabled:opacity-50 disabled:cursor-not-allowed`}
    whileTap={{ scale: disabled ? 1 : 0.98 }}
    whileHover={{ scale: disabled ? 1 : 1.02 }}
    animate={{ 
      boxShadow: [
        "0 0 20px rgba(34, 197, 94, 0.3)",
        "0 0 30px rgba(34, 197, 94, 0.5)",
        "0 0 20px rgba(34, 197, 94, 0.3)"
      ]
    }}
    transition={{ 
      boxShadow: { duration: 2, repeat: Infinity },
      scale: { duration: 0.2 }
    }}
  >
    <motion.div
      className="absolute inset-0 bg-gradient-to-r from-emerald-400 via-rose-400 to-pink-400 opacity-20"
      animate={{ x: [-100, 300] }}
      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
    />
    {children}
  </motion.button>
);

interface ConsistentButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export const ConsistentButton: React.FC<ConsistentButtonProps> = ({ 
  children, 
  onClick, 
  disabled = false, 
  className = "" 
}) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`relative overflow-hidden ${className} disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105 active:scale-95`}
  >
    <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 via-rose-400 to-pink-400 opacity-20"></div>
    {children}
  </button>
);