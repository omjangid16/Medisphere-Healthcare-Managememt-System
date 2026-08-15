import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ 
  children, 
  onClick, 
  type = 'button', 
  variant = 'primary', // primary, secondary, accent, outline, text
  isLoading = false, 
  disabled = false,
  className = '',
  icon: Icon
}) => {
  const baseStyle = "ripple-btn rounded-2xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed px-5 py-3";
  
  const variants = {
    primary: "bg-[#0F4C81] text-white hover:bg-[#135c98] active:bg-[#083154] shadow-glass-light hover:shadow-neon-blue focus:ring-[#0F4C81]/50",
    secondary: "bg-[#4FD1C5] text-[#083154] hover:bg-[#5ce0d4] active:bg-[#34b6a8] shadow-glass-light hover:shadow-neon-teal focus:ring-[#4FD1C5]/50",
    accent: "bg-[#7C3AED] text-white hover:bg-[#8d52ff] active:bg-[#612cb7] shadow-glass-light hover:shadow-neon-purple focus:ring-[#7C3AED]/50",
    outline: "bg-transparent border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/30 focus:ring-slate-400",
    text: "bg-transparent text-[#0F4C81] dark:text-[#4FD1C5] hover:bg-slate-50 dark:hover:bg-slate-800/20 px-3 py-2",
  };

  return (
    <motion.button
      whileHover={{ scale: disabled || isLoading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || isLoading ? 1 : 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {isLoading ? (
        <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      ) : (
        <>
          {Icon && <Icon size={18} />}
          {children}
        </>
      )}
    </motion.button>
  );
};

export default Button;
