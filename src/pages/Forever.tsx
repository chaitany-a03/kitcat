import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, RotateCcw } from 'lucide-react';
import { AnimatedPage } from '../components/animations/AnimatedPage';

interface FallingHeart {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

interface ConfettiItem {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
  rotation: number;
  shape: 'rect' | 'circle';
}

export const Forever: React.FC = () => {
  const navigate = useNavigate();
  const [isCelebrated, setIsCelebrated] = useState<boolean>(false);
  const [fallingHearts, setFallingHearts] = useState<FallingHeart[]>([]);
  const [confetti, setConfetti] = useState<ConfettiItem[]>([]);

  // Trigger grand finale celebration explosion
  const handleFinalClick = useCallback(() => {
    setIsCelebrated(true);

    // Generate falling hearts rain (45 hearts)
    const colors = ['#f7ccd5', '#e76e8a', '#da4267', '#c32a51', '#fbbf24', '#ffffff'];
    const newHearts: FallingHeart[] = Array.from({ length: 45 }, (_, i) => ({
      id: i,
      left: Math.floor(Math.random() * 96) + 2,
      size: Math.floor(Math.random() * 22) + 16,
      duration: Math.random() * 3.5 + 3,
      delay: Math.random() * 2,
      color: colors[i % colors.length],
    }));
    setFallingHearts(newHearts);

    // Generate pink & gold confetti (55 items)
    const confettiColors = ['#da4267', '#fbbf24', '#fde047', '#f7ccd5', '#ffffff', '#e76e8a'];
    const newConfetti: ConfettiItem[] = Array.from({ length: 55 }, (_, i) => ({
      id: i,
      left: Math.floor(Math.random() * 98) + 1,
      size: Math.floor(Math.random() * 12) + 8,
      duration: Math.random() * 3 + 2.5,
      delay: Math.random() * 1.5,
      color: confettiColors[i % confettiColors.length],
      rotation: Math.random() * 720,
      shape: i % 2 === 0 ? 'rect' : 'circle',
    }));
    setConfetti(newConfetti);
  }, []);

  return (
    <AnimatedPage preset="blur-in" className="relative z-20 min-h-screen py-10 px-4 sm:px-8 max-w-4xl mx-auto flex flex-col justify-between items-center select-none overflow-x-hidden">
      
      {/* 1. CELEBRATION HEART RAIN & CONFETTI OVERLAY */}
      <AnimatePresence>
        {isCelebrated && (
          <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
            {/* Falling Hearts Rain */}
            {fallingHearts.map((heart) => (
              <motion.div
                key={`heart-${heart.id}`}
                initial={{ y: '-10vh', x: 0, opacity: 0, scale: 0.5 }}
                animate={{
                  y: '110vh',
                  x: [0, (heart.id % 2 === 0 ? 35 : -35), 0],
                  opacity: [0, 1, 1, 0],
                  scale: [0.5, 1.2, 0.9],
                }}
                transition={{
                  duration: heart.duration,
                  delay: heart.delay,
                  ease: 'linear',
                  repeat: Infinity,
                }}
                className="absolute"
                style={{ left: `${heart.left}%` }}
              >
                <Heart
                  size={heart.size}
                  className="fill-current"
                  style={{ color: heart.color, filter: `drop-shadow(0 0 10px ${heart.color})` }}
                />
              </motion.div>
            ))}

            {/* Pink & Gold Confetti */}
            {confetti.map((item) => (
              <motion.div
                key={`confetti-${item.id}`}
                initial={{ y: '-5vh', x: 0, opacity: 0, rotate: 0 }}
                animate={{
                  y: '110vh',
                  x: (item.id % 2 === 0 ? 60 : -60),
                  opacity: [0, 1, 1, 0],
                  rotate: item.rotation,
                }}
                transition={{
                  duration: item.duration,
                  delay: item.delay,
                  ease: 'easeOut',
                  repeat: Infinity,
                }}
                className="absolute"
                style={{
                  left: `${item.left}%`,
                  width: `${item.size}px`,
                  height: `${item.size * (item.shape === 'rect' ? 1.8 : 1)}px`,
                  backgroundColor: item.color,
                  borderRadius: item.shape === 'circle' ? '50%' : '2px',
                  boxShadow: `0 0 8px ${item.color}`,
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* 2. PAGE HEADER */}
      <div className="text-center max-w-3xl mx-auto pt-4 mb-6">
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-wide text-white mb-3 leading-snug drop-shadow-[0_2px_15px_rgba(218,66,103,0.35)]">
          ❤️ Forever & Always,{' '}
          <span className="font-accent text-4xl sm:text-5xl md:text-6xl text-romance-300 font-normal inline-block transform translate-y-1 mx-1 drop-shadow-[0_0_15px_#da4267]">
            KitCat
          </span>{' '}
          <span className="text-romance-400">❤️</span>
        </h1>
        <p className="font-sans text-xs sm:text-sm md:text-base text-neutral-300 font-light italic leading-relaxed">
          "This isn't the end of our story... It's just the beginning of forever."
        </p>
      </div>

      {/* 3. CENTER ANIMATED GLOWING HEART WITH TEXT */}
      <div className="my-auto py-6 flex flex-col items-center justify-center relative z-20">
        <motion.div
          animate={
            isCelebrated
              ? { scale: [1.05, 1.15, 1.08] }
              : { scale: [1, 1.08, 1] }
          }
          transition={{
            duration: isCelebrated ? 1.5 : 3.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative flex items-center justify-center group"
        >
          {/* Ambient Radiant Glow Aura */}
          <div
            className={`absolute rounded-full blur-3xl transition-all duration-700 pointer-events-none ${
              isCelebrated
                ? 'w-72 h-72 bg-gradient-to-r from-romance-500 via-amber-300 to-rose-600 opacity-60'
                : 'w-60 h-60 bg-gradient-to-r from-romance-600 to-rose-800 opacity-40'
            }`}
          />

          {/* LARGE HEART SVG ICON WRAPPER */}
          <div className="relative w-52 h-52 sm:w-64 sm:h-64 flex items-center justify-center">
            <Heart
              size={220}
              className={`w-full h-full fill-gradient transition-all duration-500 ${
                isCelebrated
                  ? 'text-romance-500 drop-shadow-[0_0_35px_rgba(218,66,103,0.9)]'
                  : 'text-romance-600/90 drop-shadow-[0_0_25px_rgba(218,66,103,0.5)]'
              }`}
              style={{
                filter: isCelebrated
                  ? 'drop-shadow(0 0 40px #da4267) drop-shadow(0 0 60px #fbbf24)'
                  : 'drop-shadow(0 0 25px rgba(218,66,103,0.6))',
              }}
            />

            {/* Content inside the heart */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 z-10 pointer-events-none">
              <span className="font-sans text-xs sm:text-sm font-semibold tracking-wider text-amber-200 uppercase drop-shadow-md">
                Happy Girlfriend's Day ❤️
              </span>
              <span className="font-accent text-3xl sm:text-4xl md:text-5xl text-white font-normal mt-1 drop-shadow-[0_0_12px_#fff]">
                KitCat
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 4. FINAL EMOTIONAL MESSAGE */}
      <div className="w-full max-w-xl text-center my-6 relative z-20">
        <div className="rounded-3xl bg-black/45 border border-romance-500/35 backdrop-blur-2xl p-6 sm:p-8 shadow-[0_20px_60px_rgba(218,66,103,0.25)] space-y-4">
          <p className="font-sans text-sm sm:text-base text-neutral-200 font-light leading-relaxed">
            Thank you for every smile.<br />
            Thank you for every laugh.<br />
            Thank you for every memory.<br />
            Thank you for choosing me every single day.
          </p>

          <p className="font-sans text-sm sm:text-base text-romance-200 font-medium italic pt-1">
            No matter what life brings...<br />
            I promise I'll always be beside you.
          </p>

          <div className="pt-2 text-romance-300 font-serif text-base sm:text-lg font-medium space-y-1">
            <p>I love you.</p>
            <p className="text-xs sm:text-sm font-sans font-light text-neutral-300 italic">
              Yesterday. Today. Tomorrow. Forever. ❤️
            </p>
          </div>

          {/* SIGN-OFF AT BOTTOM */}
          <div className="pt-4 border-t border-white/10 text-center">
            <p className="text-xs text-neutral-400 font-sans italic">
              Made with endless love by
            </p>
            <p className="font-accent text-2xl sm:text-3xl text-romance-300 font-normal mt-0.5 drop-shadow-[0_0_10px_#da4267]">
              Chaitanya ❤️
            </p>
          </div>
        </div>
      </div>

      {/* 5. FINAL INTERACTION BUTTON OR CELEBRATION REVEAL */}
      <div className="w-full text-center relative z-30 pb-6 pt-2">
        {!isCelebrated ? (
          <motion.button
            whileHover={{ scale: 1.06, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleFinalClick}
            className="px-9 py-4 rounded-full bg-gradient-to-r from-romance-600 via-romance-500 to-rose-600 hover:from-romance-500 hover:to-rose-500 border border-romance-300/40 text-white font-sans text-base sm:text-lg font-medium inline-flex items-center justify-center gap-3 shadow-[0_0_40px_rgba(218,66,103,0.55)] hover:shadow-[0_0_60px_rgba(218,66,103,0.8)] transition-all duration-300 cursor-pointer animate-pulse"
          >
            <Sparkles size={20} className="text-amber-300 animate-spin-slow" />
            <span>❤️ Click One Last Time ❤️</span>
            <Sparkles size={20} className="text-amber-300 animate-spin-slow" />
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4 max-w-lg mx-auto"
          >
            <div className="py-4 px-6 rounded-2xl bg-black/50 border border-romance-400/50 backdrop-blur-xl shadow-[0_0_35px_rgba(218,66,103,0.4)]">
              <h3 className="font-serif text-xl sm:text-2xl font-medium text-amber-200 mb-1 drop-shadow-[0_0_10px_#fbbf24]">
                ✨ Happy Girlfriend's Day, KitCat ❤️ ✨
              </h3>
              <p className="font-sans text-xs sm:text-sm text-neutral-300 italic mb-3">
                "I hope this little website made you smile."
              </p>
              <p className="font-accent text-2xl sm:text-3xl text-romance-300">
                ❤️ The End... or rather, Our Beginning ❤️
              </p>
            </div>

            {/* REPLAY JOURNEY BUTTON */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/welcome')}
              className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-neutral-200 text-xs sm:text-sm font-sans font-medium inline-flex items-center gap-2 transition-all cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>Replay Our Love Story</span>
            </motion.button>
          </motion.div>
        )}
      </div>

    </AnimatedPage>
  );
};

export default Forever;
