import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Delete, Heart } from 'lucide-react';
import { useMusic } from '../context/MusicContext';
import { AnimatedPage } from '../components/animations/AnimatedPage';

const CORRECT_PIN = '0827';

const ERROR_MESSAGES = [
  "Hehe... that's not our special date 💕",
  "Almost, KitCat ❤️",
  "Try the date that's special to us 🌹",
  "One more try, my princess 🥹",
];

interface BurstHeart {
  id: number;
  x: number;
  y: number;
  scale: number;
  rotation: number;
  color: string;
}

export const Password: React.FC = () => {
  const navigate = useNavigate();
  const { isPlaying, playTrack } = useMusic();

  const [pin, setPin] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isShaking, setIsShaking] = useState<boolean>(false);
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [burstHearts, setBurstHearts] = useState<BurstHeart[]>([]);
  const [sweepingPetals, setSweepingPetals] = useState<boolean>(false);

  // Trigger error state with random romantic message & card shake
  const triggerError = useCallback(() => {
    const randomMsg = ERROR_MESSAGES[Math.floor(Math.random() * ERROR_MESSAGES.length)];
    setErrorMessage(randomMsg);
    setIsShaking(true);

    setTimeout(() => {
      setIsShaking(false);
    }, 500);

    setTimeout(() => {
      setPin('');
    }, 400);
  }, []);

  // Trigger cinematic unlock sequence
  const handleSuccessUnlock = useCallback(() => {
    setIsUnlocked(true);
    setErrorMessage('');

    // Generate burst heart explosion particles
    const newBurst: BurstHeart[] = Array.from({ length: 28 }, (_, i) => {
      const angle = (i / 28) * 360;
      const distance = Math.floor(Math.random() * 280) + 160;
      const rad = (angle * Math.PI) / 180;
      const colors = ['#f7ccd5', '#e76e8a', '#da4267', '#c32a51', '#fbbf24'];
      return {
        id: i,
        x: Math.cos(rad) * distance,
        y: Math.sin(rad) * distance,
        scale: Math.random() * 0.9 + 0.6,
        rotation: Math.random() * 360,
        color: colors[i % colors.length],
      };
    });
    setBurstHearts(newBurst);
    setSweepingPetals(true);

    // Start background score if not already playing
    if (!isPlaying) {
      playTrack();
    }

    // Wait ~1 second for full cinematic effect then transition to Welcome page
    setTimeout(() => {
      navigate('/welcome');
    }, 1100);
  }, [isPlaying, playTrack, navigate]);

  // Handle keypad digit press
  const handleDigitClick = (digit: string) => {
    if (isUnlocked) return;
    if (pin.length >= 4) return;

    const newPin = pin + digit;
    setPin(newPin);
    setErrorMessage('');

    // If 4 digits entered, automatically verify
    if (newPin.length === 4) {
      if (newPin === CORRECT_PIN) {
        handleSuccessUnlock();
      } else {
        setTimeout(() => {
          triggerError();
        }, 300);
      }
    }
  };

  // Handle backspace
  const handleDelete = () => {
    if (isUnlocked) return;
    if (pin.length > 0) {
      setPin((prev) => prev.slice(0, -1));
      setErrorMessage('');
    }
  };

  // Handle ❤️ confirm button
  const handleConfirm = () => {
    if (isUnlocked) return;
    if (pin.length === 4) {
      if (pin === CORRECT_PIN) {
        handleSuccessUnlock();
      } else {
        triggerError();
      }
    } else {
      triggerError();
    }
  };

  return (
    <AnimatedPage preset="blur-in" className="relative z-20 flex items-center justify-center p-4">
      
      {/* 1. SUCCESS BURST HEART PARTICLES */}
      <AnimatePresence>
        {isUnlocked && (
          <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center overflow-hidden">
            {burstHearts.map((heart) => (
              <motion.div
                key={heart.id}
                initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
                animate={{
                  x: heart.x,
                  y: heart.y,
                  scale: heart.scale,
                  opacity: [1, 1, 0],
                  rotate: heart.rotation,
                }}
                transition={{
                  duration: 1.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute"
              >
                <Heart
                  size={36}
                  className="fill-current"
                  style={{ color: heart.color, filter: `drop-shadow(0 0 14px ${heart.color})` }}
                />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* 2. ROSE PETAL SWEEP OVERLAY ON UNLOCK */}
      <AnimatePresence>
        {sweepingPetals && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-40 bg-gradient-to-r from-romance-900/40 via-romance-600/30 to-romance-900/40 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>

      {/* 3. WIDER MAIN GLASS CARD CONTAINER (+10-15% wider: max-w-lg sm:max-w-xl) */}
      <motion.div
        animate={
          isUnlocked
            ? { scale: 1.04, y: -6 }
            : isShaking
            ? { x: [-10, 10, -8, 8, -4, 4, 0] }
            : { scale: 1, y: 0 }
        }
        transition={{
          duration: isShaking ? 0.5 : 0.6,
          ease: 'easeOut',
        }}
        className="max-w-lg sm:max-w-xl w-full rounded-3xl bg-black/45 border border-romance-500/35 backdrop-blur-2xl p-7 sm:p-10 text-center shadow-[0_25px_70px_rgba(218,66,103,0.28)] relative overflow-hidden"
      >
        {/* Subtle inner ambient radial sheen */}
        <div className="absolute inset-0 bg-radial from-romance-500/12 via-transparent to-transparent pointer-events-none" />

        {/* Lock / Unlock Icon Header with Breathing Glow Animation */}
        <div className="flex justify-center mb-6 relative z-10">
          <motion.div
            animate={
              isUnlocked
                ? { rotate: [0, -15, 15, 0], scale: [1, 1.25, 1.1] }
                : { scale: [1, 1.07, 1], boxShadow: ['0 0 15px rgba(218,66,103,0.2)', '0 0 35px rgba(218,66,103,0.5)', '0 0 15px rgba(218,66,103,0.2)'] }
            }
            transition={
              isUnlocked
                ? { duration: 0.7 }
                : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
            }
            className={`p-4 sm:p-5 rounded-full border transition-colors duration-500 ${
              isUnlocked
                ? 'bg-romance-500/20 border-romance-400 text-romance-300 shadow-[0_0_35px_#da4267]'
                : 'bg-white/[0.05] border-romance-400/30 text-romance-400'
            }`}
          >
            {isUnlocked ? (
              <Unlock size={40} className="animate-pulse text-romance-300" />
            ) : (
              <Lock size={40} className="text-romance-400" />
            )}
          </motion.div>
        </div>

        {/* Main Heading (10% Larger, Playfair Display + Great Vibes for "KitCat") */}
        <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-wide text-white mb-3 leading-snug drop-shadow-[0_2px_12px_rgba(218,66,103,0.35)] relative z-10">
          Happy Girlfriend's Day,{' '}
          <span className="font-accent text-4xl sm:text-5xl text-romance-300 font-normal inline-block transform translate-y-1 mx-1 drop-shadow-[0_0_14px_#da4267]">
            KitCat
          </span>{' '}
          <span className="text-romance-400">❤️</span>
        </h1>

        {/* Subheading (Poppins) */}
        <div className="font-sans text-xs sm:text-sm text-neutral-300 font-light space-y-1 mb-7 leading-relaxed max-w-md mx-auto relative z-10">
          <p>I made this little world only for you.</p>
          <p>Every page holds a memory, a smile, and a piece of my heart.</p>
          <p className="text-romance-200/90 font-normal pt-1">
            Enter our special date to unlock our love story.
          </p>
        </div>

        {/* LARGER HEART INDICATORS WITH SOFT PINK GLOW & POP ANIMATION */}
        <div className="flex justify-center items-center gap-5 mb-6 py-2 relative z-10">
          {Array.from({ length: 4 }).map((_, idx) => {
            const isFilled = idx < pin.length;
            return (
              <motion.div
                key={idx}
                animate={
                  isUnlocked
                    ? { scale: [1, 1.4, 1.15], rotate: [0, -12, 12, 0] }
                    : isFilled
                    ? { scale: [0.7, 1.35, 1], rotate: [-8, 8, 0] }
                    : { scale: 1 }
                }
                transition={
                  isFilled
                    ? { type: 'spring', stiffness: 400, damping: 15 }
                    : { duration: 0.3 }
                }
                className="relative"
              >
                {isFilled ? (
                  <Heart
                    size={34}
                    className={`fill-romance-500 text-romance-400 transition-all duration-300 ${
                      isUnlocked
                        ? 'drop-shadow-[0_0_18px_#da4267]'
                        : 'drop-shadow-[0_0_12px_rgba(218,66,103,0.75)]'
                    }`}
                  />
                ) : (
                  <Heart
                    size={34}
                    className="text-neutral-500/60 stroke-[1.5] transition-all duration-300"
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* ERROR MESSAGE DISPLAY (Randomized romantic text with soft fade) */}
        <div className="h-7 mb-5 flex items-center justify-center relative z-10">
          <AnimatePresence mode="wait">
            {errorMessage && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.3 }}
                className="font-sans text-xs sm:text-sm text-romance-300 font-medium tracking-wide drop-shadow-[0_0_10px_rgba(218,66,103,0.45)]"
              >
                {errorMessage}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* IMPROVED GLASSMORPHISM KEYPAD (Stronger Blur, Subtle Rose Border, Smoother Scale & Shadow) */}
        <div className="grid grid-cols-3 gap-3.5 sm:gap-4 max-w-[300px] sm:max-w-[320px] mx-auto mb-2 relative z-10">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
            <motion.button
              key={digit}
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.90 }}
              transition={{ type: 'spring', stiffness: 350, damping: 20 }}
              onClick={() => handleDigitClick(digit)}
              disabled={isUnlocked}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/[0.06] hover:bg-romance-500/25 active:bg-romance-500/40 border border-romance-400/30 hover:border-romance-400/60 text-white font-sans text-lg sm:text-xl font-medium flex items-center justify-center transition-colors duration-300 backdrop-blur-2xl shadow-[0_8px_25px_rgba(0,0,0,0.4)] hover:shadow-[0_0_25px_rgba(218,66,103,0.4)] disabled:opacity-50 cursor-pointer"
            >
              {digit}
            </motion.button>
          ))}

          {/* ❤️ Confirm Button */}
          <motion.button
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.90 }}
            transition={{ type: 'spring', stiffness: 350, damping: 20 }}
            onClick={handleConfirm}
            disabled={isUnlocked}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-romance-500/25 hover:bg-romance-500/40 active:bg-romance-500/55 border border-romance-400/50 hover:border-romance-300 text-romance-300 flex items-center justify-center transition-colors duration-300 backdrop-blur-2xl shadow-[0_0_22px_rgba(218,66,103,0.3)] hover:shadow-[0_0_30px_rgba(218,66,103,0.5)] disabled:opacity-50 cursor-pointer"
            title="Confirm"
          >
            <Heart size={24} className="fill-current text-romance-400 animate-pulse" />
          </motion.button>

          {/* 0 Button */}
          <motion.button
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.90 }}
            transition={{ type: 'spring', stiffness: 350, damping: 20 }}
            onClick={() => handleDigitClick('0')}
            disabled={isUnlocked}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/[0.06] hover:bg-romance-500/25 active:bg-romance-500/40 border border-romance-400/30 hover:border-romance-400/60 text-white font-sans text-lg sm:text-xl font-medium flex items-center justify-center transition-colors duration-300 backdrop-blur-2xl shadow-[0_8px_25px_rgba(0,0,0,0.4)] hover:shadow-[0_0_25px_rgba(218,66,103,0.4)] disabled:opacity-50 cursor-pointer"
          >
            0
          </motion.button>

          {/* ⌫ Backspace Button */}
          <motion.button
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.90 }}
            transition={{ type: 'spring', stiffness: 350, damping: 20 }}
            onClick={handleDelete}
            disabled={isUnlocked}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/[0.06] hover:bg-white/15 active:bg-white/20 border border-white/15 text-neutral-300 hover:text-white flex items-center justify-center transition-colors duration-300 backdrop-blur-2xl shadow-[0_8px_25px_rgba(0,0,0,0.4)] disabled:opacity-50 cursor-pointer"
            title="Delete"
          >
            <Delete size={22} />
          </motion.button>
        </div>
      </motion.div>
    </AnimatedPage>
  );
};

export default Password;
