import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({ 
  children, 
  className = '', 
  hoverLift = false, 
  animate = true, 
  delay = 0,
  glowColor = 'blue' // blue, teal, purple, red
}) => {
  const glowStyles = {
    blue: 'hover:shadow-neon-blue hover:border-primary/40',
    teal: 'hover:shadow-neon-teal hover:border-secondary/40',
    purple: 'hover:shadow-neon-purple hover:border-accent/40',
    red: 'hover:shadow-neon-red hover:border-red-500/40',
    orange: 'hover:shadow-neon-orange hover:border-orange-500/40',
    none: ''
  };

  const Component = animate ? motion.div : 'div';
  
  const animationProps = animate ? {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] },
    whileHover: hoverLift ? { 
      y: -6, 
      scale: 1.01,
      transition: { duration: 0.2, ease: 'easeOut' } 
    } : undefined
  } : {};

  return (
    <Component
      {...animationProps}
      className={`glass-panel rounded-3xl p-6 relative overflow-hidden backdrop-blur-md transition-all duration-300 ${hoverLift ? `cursor-pointer ${glowStyles[glowColor]}` : ''} ${className}`}
    >
      {/* Dynamic glow overlay */}
      {hoverLift && (
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 dark:via-white/2 dark:to-white/5 pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-300" />
      )}
      {children}
    </Component>
  );
};

export default GlassCard;
