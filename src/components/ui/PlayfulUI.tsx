import React from 'react';
import { motion } from 'motion/react';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
  onClick?: any;
  disabled?: boolean;
  [key: string]: any;
}

export function Button({ variant = 'primary', size = 'md', className = '', children, ...props }: ButtonProps) {
  const variants = {
    primary: 'bg-blue-500 text-white shadow-[0_4px_0_rgb(37,99,235)] active:shadow-none active:translate-y-[4px]',
    secondary: 'bg-green-500 text-white shadow-[0_4px_0_rgb(22,163,74)] active:shadow-none active:translate-y-[4px]',
    accent: 'bg-yellow-400 text-yellow-900 shadow-[0_4px_0_rgb(202,138,4)] active:shadow-none active:translate-y-[4px]',
    ghost: 'bg-transparent text-blue-500 hover:bg-blue-50',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base font-bold',
    lg: 'px-8 py-4 text-lg font-black uppercase tracking-wider',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`rounded-2xl transition-all disabled:opacity-50 disabled:grayscale ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {props.children}
    </motion.button>
  );
}

export function Card({ children, className = '', hover = true, ...props }: { children: React.ReactNode; className?: string; hover?: boolean; [key: string]: any }) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, boxShadow: '0 12px 30px -10px rgba(0,0,0,0.1)' } : {}}
      className={`bg-white rounded-3xl border-2 border-slate-100 p-6 overflow-hidden ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
