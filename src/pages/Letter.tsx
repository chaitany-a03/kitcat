import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import { AnimatedPage } from '../components/animations/AnimatedPage';
import { loveLetter } from '../data/loveLetter';

export const Letter: React.FC = () => {
  const navigate = useNavigate();
  const [displayedLength, setDisplayedLength] = useState<number>(0);
  const [isTypingComplete, setIsTypingComplete] = useState<boolean>(false);

  // Typewriter animation engine
  useEffect(() => {
    if (displayedLength >= loveLetter.length) {
      setIsTypingComplete(true);
      return;
    }

    const currentChar = loveLetter[displayedLength];
    let delay = 24; // Typing speed (ms)

    if (currentChar === '\n') {
      delay = 160;
    } else if (currentChar === '.' || currentChar === '!') {
      delay = 220;
    } else if (currentChar === ',') {
      delay = 100;
    }

    const timer = setTimeout(() => {
      setDisplayedLength((prev) => prev + 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [displayedLength]);

  // Click shortcut to complete typing immediately
  const handleFastForward = () => {
    if (!isTypingComplete) {
      setDisplayedLength(loveLetter.length);
      setIsTypingComplete(true);
    }
  };

  return (
    <AnimatedPage preset="blur-in" className="relative z-20 min-h-screen py-10 px-4 sm:px-8 max-w-4xl mx-auto flex flex-col justify-between items-center select-none">
      
      {/* FLOATING AMBIENT HEARTS AROUND LETTER */}
      <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: [0, 0.5, 0],
              y: ['80vh', '10vh'],
              x: [(i % 2 === 0 ? 30 : -30), (i % 2 === 0 ? -20 : 20)],
              scale: [0.7, 1.1, 0.8],
            }}
            transition={{
              duration: 18 + i * 3,
              repeat: Infinity,
              delay: i * 2.5,
              ease: 'easeInOut',
            }}
            className="absolute"
            style={{ left: `${10 + i * 11}%` }}
          >
            <Heart size={20 + (i % 3) * 6} className="fill-romance-400/30 text-romance-500/50" />
          </motion.div>
        ))}
      </div>

      {/* 1. PAGE HEADER */}
      <div className="text-center max-w-3xl mx-auto pt-4 mb-6">
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-wide text-white mb-3 leading-snug drop-shadow-[0_2px_15px_rgba(218,66,103,0.35)]">
          💌 A Letter From My Heart,{' '}
          <span className="font-accent text-4xl sm:text-5xl md:text-6xl text-romance-300 font-normal inline-block transform translate-y-1 mx-1 drop-shadow-[0_0_15px_#da4267]">
            KitCat
          </span>{' '}
          <span className="text-romance-400">❤️</span>
        </h1>
        <p className="font-sans text-xs sm:text-sm md:text-base text-neutral-300 font-light italic leading-relaxed">
          "Some feelings are too beautiful to fit inside a simple message."
        </p>
      </div>

      {/* 2. GLASSMORPHISM WRAPPER WITH WARM CREAM PARCHMENT PAPER */}
      <div className="w-full max-w-2xl sm:max-w-3xl my-auto py-2">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-black/40 border border-romance-500/35 backdrop-blur-2xl p-4 sm:p-7 text-center shadow-[0_25px_70px_rgba(218,66,103,0.28)] relative"
        >
          {/* WARM CREAM PARCHMENT PAPER */}
          <div
            onClick={handleFastForward}
            className="cursor-pointer relative bg-[#fffdf7] text-neutral-900 border border-amber-200/80 rounded-2xl p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] text-left relative overflow-hidden group"
          >
            {/* Subtle Parchment Inner Sheen */}
            <div className="absolute inset-0 bg-radial from-amber-100/30 via-transparent to-transparent pointer-events-none" />

            {/* Scrollable Letter Body */}
            <div className="max-h-[50vh] sm:max-h-[55vh] overflow-y-auto pr-2 sm:pr-4 font-serif text-sm sm:text-base md:text-lg leading-relaxed text-neutral-800 whitespace-pre-line relative z-10 custom-scrollbar">
              {loveLetter.slice(0, displayedLength)}
              {!isTypingComplete && (
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="inline-block ml-1 text-romance-600 font-normal"
                >
                  ❤️
                </motion.span>
              )}
            </div>

            {/* Tap to skip hint */}
            {!isTypingComplete && (
              <p className="text-center font-sans text-xs text-neutral-400 font-light mt-4 animate-pulse">
                (Tap letter to finish reading)
              </p>
            )}

            {/* SIGN-OFF AT BOTTOM OF LETTER */}
            <AnimatePresence>
              {isTypingComplete && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="mt-8 pt-6 border-t border-amber-200/60 font-sans text-right relative z-10"
                >
                  <p className="text-xs sm:text-sm text-neutral-500 font-light italic mb-1">
                    With all my love,
                  </p>
                  <p className="font-accent text-3xl sm:text-4xl text-romance-700 font-semibold tracking-wide">
                    Chaitanya ❤️
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* 3. BOTTOM BUTTON (❤️ Forever & Always ❤️) */}
      <div className="pb-4 pt-4">
        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/forever')}
          className="px-9 py-4 rounded-full bg-gradient-to-r from-romance-600 via-romance-500 to-rose-600 hover:from-romance-500 hover:to-rose-500 border border-romance-300/40 text-white font-sans text-base sm:text-lg font-medium inline-flex items-center justify-center gap-3 shadow-[0_0_35px_rgba(218,66,103,0.45)] hover:shadow-[0_0_50px_rgba(218,66,103,0.7)] transition-all duration-300 cursor-pointer"
        >
          <span>❤️ Forever & Always ❤️</span>
        </motion.button>
      </div>

    </AnimatedPage>
  );
};

export default Letter;
