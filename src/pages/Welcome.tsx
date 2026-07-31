import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import { AnimatedPage } from '../components/animations/AnimatedPage';

const WELCOME_TEXT = `Hi KitCat...

Before you continue...

I just want to say thank you.

Thank you for every smile,
every laugh,
every memory,
and every moment you've given me.

I wanted to create something special...
something that you could keep forever.

This isn't just a website.

It's our little world.

A place filled with memories,
love,
and everything that reminds me of you.

So...

Take your time.

Enjoy every page.

And remember...

Every single part of this was made with love.

Just for you. ❤️`;

export const Welcome: React.FC = () => {
  const navigate = useNavigate();
  const [displayedLength, setDisplayedLength] = useState<number>(0);
  const [isTypingComplete, setIsTypingComplete] = useState<boolean>(false);

  // Realistic typing engine with romantic pauses
  useEffect(() => {
    if (displayedLength >= WELCOME_TEXT.length) {
      setIsTypingComplete(true);
      return;
    }

    const currentChar = WELCOME_TEXT[displayedLength];
    let delay = 28; // Default typing speed (ms)

    // Pause slightly longer at stanzas and punctuation
    if (currentChar === '\n') {
      delay = 180;
    } else if (currentChar === '.' || currentChar === '…') {
      delay = 240;
    } else if (currentChar === ',') {
      delay = 120;
    }

    const timer = setTimeout(() => {
      setDisplayedLength((prev) => prev + 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [displayedLength]);

  // Click shortcut to finish typing immediately
  const handleFastForward = () => {
    if (!isTypingComplete) {
      setDisplayedLength(WELCOME_TEXT.length);
      setIsTypingComplete(true);
    }
  };

  return (
    <AnimatedPage preset="fade" className="relative z-20 flex items-center justify-center p-4 sm:p-6 min-h-screen">
      
      {/* GENTLE FLOATING ROSE PETAL ACCENTS */}
      <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: -20 }}
            animate={{
              opacity: [0, 0.4, 0.4, 0],
              y: ['0vh', '100vh'],
              x: [0, (i % 2 === 0 ? 40 : -40), 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 20 + i * 4,
              repeat: Infinity,
              delay: i * 3,
              ease: 'linear',
            }}
            className="absolute top-0"
            style={{ left: `${15 + i * 15}%` }}
          >
            <svg width="24" height="28" viewBox="0 0 30 36" fill="#c32a51" className="opacity-40 filter drop-shadow(0 2px 6px #721b31)">
              <path d="M15 2 C25 2 30 14 26 24 C22 32 15 35 15 35 C15 35 8 32 4 24 C-0 14 5 2 15 2 Z" />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* CENTERED FLOATING GLASS CARD */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-xl sm:max-w-2xl w-full rounded-3xl bg-black/45 border border-romance-500/35 backdrop-blur-2xl p-7 sm:p-12 text-center shadow-[0_25px_70px_rgba(218,66,103,0.28)] relative overflow-hidden my-6"
        onClick={handleFastForward}
      >
        {/* Subtle breathing floating animation for the card */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10"
        >
          {/* Heart & Sparkle Badge Header */}
          <div className="flex justify-center items-center gap-2 mb-6">
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className="p-3.5 rounded-full bg-romance-500/20 border border-romance-400/40 text-romance-400 shadow-[0_0_25px_rgba(218,66,103,0.3)]"
            >
              <Heart size={32} className="fill-current text-romance-400" />
            </motion.div>
          </div>

          {/* Large Elegant Heading (Playfair Display + Great Vibes) */}
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-wide text-white mb-6 leading-snug drop-shadow-[0_2px_15px_rgba(218,66,103,0.35)]">
            <span className="text-romance-400">❤️</span> Happy Girlfriend's Day,{' '}
            <span className="font-accent text-4xl sm:text-5xl md:text-6xl text-romance-300 font-normal inline-block transform translate-y-1 mx-1 drop-shadow-[0_0_15px_#da4267]">
              KitCat
            </span>{' '}
            <span className="text-romance-400">❤️</span>
          </h1>

          {/* REALISTIC TYPING BODY TEXT (Poppins font with stanzas) */}
          <div className="font-sans text-sm sm:text-base md:text-lg text-neutral-200 font-light leading-relaxed max-w-lg mx-auto mb-8 whitespace-pre-line text-center text-shadow-sm min-h-[220px]">
            {WELCOME_TEXT.slice(0, displayedLength)}
            {!isTypingComplete && (
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block ml-1 text-romance-400 font-normal"
              >
                ❤️
              </motion.span>
            )}
          </div>

          {/* Click to skip hint (shown only while typing) */}
          {!isTypingComplete && (
            <p className="text-xs text-neutral-500 font-sans font-light animate-pulse mb-6">
              (Tap card to finish reading)
            </p>
          )}

          {/* DELAYED CONTINUE BUTTON (Appears only after typing completes) */}
          <AnimatePresence>
            {isTypingComplete && (
              <motion.div
                initial={{ opacity: 0, y: 25, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="pt-2"
              >
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                  onClick={() => navigate('/memories')}
                  className="px-8 py-4 sm:px-10 sm:py-4.5 rounded-full bg-gradient-to-r from-romance-600 via-romance-500 to-rose-600 hover:from-romance-500 hover:to-rose-500 border border-romance-300/40 text-white font-sans text-base sm:text-lg font-medium inline-flex items-center justify-center gap-3 shadow-[0_0_35px_rgba(218,66,103,0.45)] hover:shadow-[0_0_50px_rgba(218,66,103,0.7)] transition-all duration-300 cursor-pointer"
                >
                  <span>Begin Our Journey</span>
                  <Heart size={20} className="fill-current text-white animate-pulse" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </AnimatedPage>
  );
};

export default Welcome;
