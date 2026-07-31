import React from 'react';
import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';
import { typography } from '../../utils/typography';

interface PrimaryButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'glass';
  className?: string;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  children,
  variant = 'primary',
  className = '',
  ...props
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return 'bg-transparent border border-romance-500/50 text-romance-300 hover:bg-romance-500/10 hover:border-romance-400 shadow-[0_0_15px_rgba(218,66,103,0.1)]';
      case 'glass':
        return 'bg-white/[0.03] border border-white/10 text-white hover:bg-white/[0.08] hover:border-white/20 shadow-lg';
      case 'primary':
      default:
        return 'bg-gradient-to-r from-romance-500 to-pink-600 text-white shadow-[0_4px_20px_rgba(218,66,103,0.3)] hover:shadow-[0_6px_30px_rgba(218,66,103,0.5)]';
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      className={`
        relative
        ${typography.button}
        px-8 py-3.5
        rounded-full
        inline-flex items-center justify-center
        transition-all duration-300
        cursor-pointer
        outline-none focus:ring-2 focus:ring-romance-500/50 focus:ring-offset-2 focus:ring-offset-neutral-950
        ${getVariantStyles()}
        ${className}
      `}
      {...props}
    >
      {variant === 'primary' && (
        <span className="absolute inset-0 rounded-full bg-gradient-to-r from-romance-400 to-pink-500 opacity-0 hover:opacity-20 transition-opacity duration-300 pointer-events-none" />
      )}
      
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};
