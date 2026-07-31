import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Moon } from 'lucide-react';
import { AnimatedPage } from '../components/animations/AnimatedPage';

interface ShootingStar {
  id: number;
  top: number;
  left: number;
  length: number;
  duration: number;
  delay: number;
}

export const Stars: React.FC = () => {
  const navigate = useNavigate();
  const [isTriggered, setIsTriggered] = useState<boolean>(false);
  const [shootingStars, setShootingStars] = useState<ShootingStar[]>([]);
  const [isConstellationComplete, setIsConstellationComplete] = useState<boolean>(false);

  // Handle tap anywhere on screen
  const handleTapAnywhere = useCallback(() => {
    if (isTriggered) return;
    setIsTriggered(true);

    // Generate shooting star streaks
    const newShootingStars: ShootingStar[] = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      top: Math.floor(Math.random() * 50) + 5,
      left: Math.floor(Math.random() * 70) + 15,
      length: Math.floor(Math.random() * 120) + 150,
      duration: Math.random() * 0.8 + 1.2,
      delay: i * 0.2,
    }));
    setShootingStars(newShootingStars);

    // Timing sequence for constellation & final message reveal
    setTimeout(() => {
      setIsConstellationComplete(true);
    }, 3400);
  }, [isTriggered]);

  return (
    <AnimatedPage preset="fade" className="relative z-20 min-h-screen w-full flex flex-col justify-between items-center px-4 py-8 sm:py-12 select-none overflow-x-hidden">
      
      {/* 1. HUNDREDS OF TWINKLING STARS & ATMOSPHERIC NIGHT SKY */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Soft Moon Glow in Top Right Corner */}
        <div className="absolute top-6 right-6 sm:top-10 sm:right-16 flex items-center justify-center z-10">
          <div className="absolute w-56 h-56 rounded-full bg-amber-200/10 blur-3xl" />
          <motion.div
            animate={{ scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="text-amber-100/90 drop-shadow-[0_0_25px_rgba(254,243,199,0.6)]"
          >
            <Moon size={56} className="fill-amber-100/20 stroke-amber-200/80 stroke-[1.2]" />
          </motion.div>
        </div>

        {/* Light Atmospheric Clouds / Night Mist */}
        <motion.div
          animate={{ x: [-60, 60, -60] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-0 w-[120vw] h-64 bg-gradient-to-r from-transparent via-purple-950/15 to-transparent blur-3xl pointer-events-none"
        />
        <motion.div
          animate={{ x: [50, -50, 50] }}
          transition={{ duration: 36, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-2/3 right-0 w-[120vw] h-72 bg-gradient-to-r from-transparent via-romance-900/15 to-transparent blur-3xl pointer-events-none"
        />

        {/* Hundreds of Tiny Twinkling Stars */}
        {Array.from({ length: 110 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: `${(i % 3) + 1.5}px`,
              height: `${(i % 3) + 1.5}px`,
              top: `${Math.floor((i * 19) % 95) + 2}%`,
              left: `${Math.floor((i * 31) % 96) + 2}%`,
              filter: 'drop-shadow(0 0 6px #fff)',
            }}
            animate={{
              opacity: [0.1, 0.9, 0.1],
              scale: [0.7, 1.3, 0.7],
            }}
            transition={{
              duration: (i % 5) + 3,
              repeat: Infinity,
              delay: (i % 7) * 0.6,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* Ambient Golden Sparkle Particles */}
        {Array.from({ length: 16 }).map((_, i) => (
          <motion.div
            key={`sparkle-${i}`}
            className="absolute text-amber-200/70 pointer-events-none"
            style={{
              top: `${Math.floor((i * 23) % 90) + 5}%`,
              left: `${Math.floor((i * 37) % 92) + 4}%`,
            }}
            animate={{
              opacity: [0, 0.7, 0],
              scale: [0.4, 1.1, 0.4],
            }}
            transition={{
              duration: 4 + (i % 3),
              repeat: Infinity,
              delay: i * 0.7,
              ease: 'easeInOut',
            }}
          >
            <Sparkles size={14 + (i % 10)} style={{ filter: 'drop-shadow(0 0 8px #fbbf24)' }} />
          </motion.div>
        ))}

        {/* SHOOTING STAR STREAKS (Active on tap) */}
        <AnimatePresence>
          {shootingStars.map((star) => (
            <motion.div
              key={star.id}
              initial={{ opacity: 0, x: 0, y: 0 }}
              animate={{
                opacity: [0, 1, 0],
                x: [0, star.length * 1.6],
                y: [0, star.length * 1.1],
              }}
              transition={{
                duration: star.duration,
                delay: star.delay,
                ease: 'easeOut',
              }}
              className="absolute pointer-events-none z-10"
              style={{ top: `${star.top}%`, left: `${star.left}%` }}
            >
              <div
                className="h-[2.5px] bg-gradient-to-r from-transparent via-amber-200 to-white shadow-[0_0_15px_#fff]"
                style={{ width: `${star.length}px`, transform: 'rotate(35deg)' }}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 2. TOP POSITIONED HEADING & SUBHEADING */}
      <div 
        onClick={handleTapAnywhere}
        className="w-full max-w-4xl text-center relative z-20 cursor-pointer pt-4 pb-2"
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-wide text-white mb-4 leading-snug drop-shadow-[0_4px_20px_rgba(218,66,103,0.45)]">
            🌙 Under Our Stars,{' '}
            <span className="font-accent text-5xl sm:text-6xl md:text-7xl text-romance-300 font-normal inline-block transform translate-y-1 mx-1 drop-shadow-[0_0_20px_#da4267]">
              KitCat
            </span>{' '}
            <span className="text-romance-400">❤️</span>
          </h1>

          <p className="font-sans text-base sm:text-lg md:text-xl text-neutral-200 font-light italic leading-relaxed max-w-2xl mx-auto drop-shadow-md">
            "Some people wish upon stars... I already found mine."
          </p>
        </motion.div>
      </div>

      {/* 3. CENTER POSITIONED LARGE CONSTELLATION & TAP PROMPT */}
      <div 
        onClick={handleTapAnywhere}
        className="w-full max-w-5xl my-auto py-6 flex flex-col items-center justify-center relative z-20 cursor-pointer"
      >
        {/* Tap Prompt (Visible before tap) */}
        {!isTriggered && (
          <motion.p
            animate={{ opacity: [0.4, 1, 0.4], scale: [0.97, 1.03, 0.97] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="font-sans text-sm sm:text-base text-romance-200 font-medium tracking-widest uppercase py-3.5 px-8 rounded-full bg-black/40 backdrop-blur-md border border-romance-400/40 inline-flex items-center gap-3 shadow-[0_0_30px_rgba(218,66,103,0.3)] mb-8"
          >
            <Sparkles size={18} className="text-amber-300 animate-spin-slow" />
            <span>Tap anywhere to make a wish</span>
            <Sparkles size={18} className="text-amber-300 animate-spin-slow" />
          </motion.p>
        )}

        {/* LARGE SVG CONSTELLATION DRAWING KITCAT ❤️ */}
        {isTriggered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-4xl py-4 overflow-visible"
          >
            <svg viewBox="0 0 800 180" className="w-full h-auto overflow-visible filter drop-shadow-[0_0_20px_rgba(251,191,36,0.6)]">
              <defs>
                <filter id="starGlowLarge" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="4.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* CONSTELLATION CONNECTING LINES */}
              <g fill="none" stroke="rgba(253, 224, 71, 0.85)" strokeWidth="2.2" filter="url(#starGlowLarge)">
                {/* K */}
                <motion.path d="M 50,25 L 50,155" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, ease: 'easeInOut' }} />
                <motion.path d="M 50,90 L 95,25" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 0.3, ease: 'easeInOut' }} />
                <motion.path d="M 50,90 L 95,155" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 0.5, ease: 'easeInOut' }} />

                {/* I */}
                <motion.path d="M 125,25 L 165,25" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.4, ease: 'easeInOut' }} />
                <motion.path d="M 145,25 L 145,155" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 0.6, ease: 'easeInOut' }} />
                <motion.path d="M 125,155 L 165,155" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.8, ease: 'easeInOut' }} />

                {/* T */}
                <motion.path d="M 195,25 L 255,25" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.7, ease: 'easeInOut' }} />
                <motion.path d="M 225,25 L 225,155" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 0.9, ease: 'easeInOut' }} />

                {/* C */}
                <motion.path d="M 345,40 C 270,20 260,160 345,140" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, delay: 1.0, ease: 'easeInOut' }} />

                {/* A */}
                <motion.path d="M 405,25 L 375,155" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 1.2, ease: 'easeInOut' }} />
                <motion.path d="M 405,25 L 435,155" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 1.3, ease: 'easeInOut' }} />
                <motion.path d="M 385,98 L 425,98" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 1.5, ease: 'easeInOut' }} />

                {/* T */}
                <motion.path d="M 465,25 L 525,25" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 1.4, ease: 'easeInOut' }} />
                <motion.path d="M 495,25 L 495,155" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 1.6, ease: 'easeInOut' }} />

                {/* ❤️ HEART CONSTELLATION */}
                <motion.path
                  d="M 605,140 C 550,100 550,45 585,45 C 600,45 605,60 605,60 C 605,60 610,45 625,45 C 660,45 660,100 605,140 Z"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.8, delay: 1.8, ease: 'easeInOut' }}
                  stroke="#da4267"
                  strokeWidth="2.8"
                />
              </g>

              {/* GLOWING STAR VERTICES NODES APPEARING ONE BY ONE */}
              <g fill="#fde047">
                {[
                  // K
                  { x: 50, y: 25 }, { x: 50, y: 90 }, { x: 50, y: 155 }, { x: 95, y: 25 }, { x: 95, y: 155 },
                  // I
                  { x: 125, y: 25 }, { x: 165, y: 25 }, { x: 145, y: 25 }, { x: 145, y: 155 }, { x: 125, y: 155 }, { x: 165, y: 155 },
                  // T
                  { x: 195, y: 25 }, { x: 255, y: 25 }, { x: 225, y: 25 }, { x: 225, y: 155 },
                  // C
                  { x: 345, y: 40 }, { x: 280, y: 90 }, { x: 345, y: 140 },
                  // A
                  { x: 405, y: 25 }, { x: 375, y: 155 }, { x: 435, y: 155 }, { x: 385, y: 98 }, { x: 425, y: 98 },
                  // T
                  { x: 465, y: 25 }, { x: 525, y: 25 }, { x: 495, y: 25 }, { x: 495, y: 155 },
                  // ❤️
                  { x: 605, y: 60 }, { x: 585, y: 45 }, { x: 625, y: 45 }, { x: 605, y: 140 }
                ].map((node, i) => (
                  <motion.circle
                    key={i}
                    cx={node.x}
                    cy={node.y}
                    r="5.5"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: [0, 1.6, 1], opacity: 1 }}
                    transition={{ delay: 0.2 + (i % 10) * 0.15, duration: 0.6 }}
                    filter="drop-shadow(0 0 10px #fbbf24)"
                  />
                ))}
              </g>
            </svg>
          </motion.div>
        )}

        {/* 4. ROMANTIC QUOTE BENEATH CONSTELLATION */}
        <AnimatePresence>
          {isConstellationComplete && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="mt-6 text-center"
            >
              <p className="font-sans text-base sm:text-lg md:text-2xl text-romance-200 font-light leading-relaxed max-w-2xl mx-auto italic drop-shadow-[0_0_15px_rgba(218,66,103,0.5)]">
                "No matter how many stars fill the sky...<br />
                <span className="font-medium text-white not-italic">You'll always be my brightest one.</span> ❤️"
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 5. BOTTOM CENTER POSITIONED CONTINUE BUTTON */}
      <div className="w-full relative z-20 flex justify-center pb-4 pt-2">
        <AnimatePresence>
          {isConstellationComplete && (
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <motion.button
                whileHover={{ scale: 1.06, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/letter')}
                className="px-10 py-4.5 rounded-full bg-gradient-to-r from-romance-600 via-romance-500 to-rose-600 hover:from-romance-500 hover:to-rose-500 border border-romance-300/40 text-white font-sans text-lg font-medium inline-flex items-center justify-center gap-3 shadow-[0_0_40px_rgba(218,66,103,0.55)] hover:shadow-[0_0_60px_rgba(218,66,103,0.8)] transition-all duration-300 cursor-pointer"
              >
                <span>Continue</span>
                <Heart size={22} className="fill-current text-white animate-pulse" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </AnimatedPage>
  );
};

export default Stars;
