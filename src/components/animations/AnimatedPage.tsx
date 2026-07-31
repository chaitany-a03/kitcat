import React from 'react';
import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';

type AnimationPreset = 'fade' | 'slide-up' | 'slide-down' | 'zoom' | 'blur-in';

interface AnimatedPageProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  preset?: AnimationPreset;
  duration?: number;
}

const presets: Record<AnimationPreset, { initial: any; animate: any; exit: any }> = {
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  'slide-up': {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 },
  },
  'slide-down': {
    initial: { opacity: 0, y: -30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 30 },
  },
  zoom: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
  },
  'blur-in': {
    initial: { opacity: 0, filter: 'blur(10px)', scale: 1.02 },
    animate: { opacity: 1, filter: 'blur(0px)', scale: 1 },
    exit: { opacity: 0, filter: 'blur(10px)', scale: 1.02 },
  },
};

export const AnimatedPage: React.FC<AnimatedPageProps> = ({
  children,
  preset = 'blur-in',
  duration = 0.8,
  className,
  ...props
}) => {
  const animation = presets[preset];

  return (
    <motion.div
      initial={animation.initial}
      animate={animation.animate}
      exit={animation.exit}
      transition={{
        duration: duration,
        ease: [0.16, 1, 0.3, 1], // Premium bezier curves
      }}
      className={`w-full min-h-screen flex flex-col items-center justify-center p-4 md:p-8 ${className || ''}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};
