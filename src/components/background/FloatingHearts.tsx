import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface HeartConfig {
  id: number;
  size: number;
  left: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
  blur: number;
  color: string;
}

export const FloatingHearts: React.FC = () => {
  // Generate a fixed set of randomized heart configs on mount with depth layers
  const hearts = useMemo<HeartConfig[]>(() => {
    const colors = ['#871d37', '#a31f3e', '#c32a51', '#721b31', '#e76e8a'];
    return Array.from({ length: 16 }, (_, i) => {
      const layer = i % 3; // 0: background, 1: midground, 2: foreground
      let size: number;
      let blur: number;
      let opacity: number;
      let duration: number;

      if (layer === 0) {
        // Background layer: smaller, blurred, lower opacity, slower
        size = Math.floor(Math.random() * 10) + 22; // 22px to 32px
        blur = Math.random() * 1.5 + 1.5; // 1.5px to 3px
        opacity = Math.random() * 0.15 + 0.12; // 0.12 to 0.27
        duration = Math.floor(Math.random() * 12) + 36; // 36s to 48s
      } else if (layer === 1) {
        // Midground layer: medium size, subtle blur
        size = Math.floor(Math.random() * 12) + 32; // 32px to 44px
        blur = Math.random() * 0.8 + 0.2; // 0.2px to 1px
        opacity = Math.random() * 0.2 + 0.25; // 0.25 to 0.45
        duration = Math.floor(Math.random() * 10) + 30; // 30s to 40s
      } else {
        // Foreground layer: larger (40-60% bigger: 40-52px), crisp, radiant
        size = Math.floor(Math.random() * 12) + 40; // 40px to 52px
        blur = 0;
        opacity = Math.random() * 0.2 + 0.35; // 0.35 to 0.55
        duration = Math.floor(Math.random() * 10) + 26; // 26s to 36s
      }

      return {
        id: i,
        size,
        left: Math.floor(Math.random() * 92) + 4, // 4% to 96%
        duration,
        delay: Math.random() * 14,
        drift: (Math.random() - 0.5) * 70, // smooth horizontal drift
        opacity,
        blur,
        color: colors[i % colors.length],
      };
    });
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute bottom-0"
          style={{
            left: `${heart.left}%`,
            filter: `blur(${heart.blur}px)`,
          }}
          initial={{ y: '10vh', opacity: 0, scale: 0.8 }}
          animate={{
            y: '-110vh',
            x: [0, heart.drift, -heart.drift, 0],
            opacity: [0, heart.opacity, heart.opacity * 0.85, 0],
            scale: [0.8, 1, 1.06, 0.9],
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: 'linear',
          }}
        >
          <svg
            width={heart.size}
            height={heart.size}
            viewBox="0 0 24 24"
            fill={heart.color}
            style={{
              filter: `drop-shadow(0 0 10px ${heart.color}70)`,
              willChange: 'transform',
            }}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

