import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface PetalConfig {
  id: number;
  size: number;
  left: number;
  duration: number;
  delay: number;
  sway: number;
  rotation: number;
  opacity: number;
  blur: number;
  color: string;
}

export const RosePetals: React.FC = () => {
  const petals = useMemo<PetalConfig[]>(() => {
    const colors = ['#871d37', '#991b1b', '#721b31', '#6b1724', '#a31f3e', '#c32a51'];
    return Array.from({ length: 18 }, (_, i) => {
      const layer = i % 3;
      let size: number;
      let blur: number;
      let opacity: number;
      let duration: number;

      if (layer === 0) {
        // Background layer: smaller, blurred, lower opacity, very slow fall
        size = Math.floor(Math.random() * 8) + 16; // 16px to 24px
        blur = Math.random() * 1.5 + 1.2; // 1.2px to 2.7px
        opacity = Math.random() * 0.15 + 0.12; // 0.12 to 0.27
        duration = Math.floor(Math.random() * 12) + 38; // 38s to 50s
      } else if (layer === 1) {
        // Midground layer: medium size, slight blur
        size = Math.floor(Math.random() * 10) + 24; // 24px to 34px
        blur = Math.random() * 0.7 + 0.2; // 0.2px to 0.9px
        opacity = Math.random() * 0.2 + 0.25; // 0.25 to 0.45
        duration = Math.floor(Math.random() * 10) + 32; // 32s to 42s
      } else {
        // Foreground layer: larger, crisp, elegant falling petal
        size = Math.floor(Math.random() * 10) + 32; // 32px to 42px
        blur = 0;
        opacity = Math.random() * 0.2 + 0.35; // 0.35 to 0.55
        duration = Math.floor(Math.random() * 10) + 26; // 26s to 36s
      }

      return {
        id: i,
        size,
        left: Math.floor(Math.random() * 92) + 4,
        duration,
        delay: Math.random() * 14,
        sway: (Math.random() - 0.5) * 90,
        rotation: Math.random() * 360,
        opacity,
        blur,
        color: colors[i % colors.length],
      };
    });
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute top-0"
          style={{
            left: `${petal.left}%`,
            filter: `blur(${petal.blur}px)`,
          }}
          initial={{ y: '-15vh', opacity: 0, rotate: petal.rotation, scaleY: 1 }}
          animate={{
            y: '115vh',
            x: [0, petal.sway, -petal.sway * 0.7, petal.sway * 0.5, 0],
            rotate: [petal.rotation, petal.rotation + 180, petal.rotation + 360],
            scaleY: [1, 0.7, 1, 0.8, 1],
            opacity: [0, petal.opacity, petal.opacity * 0.9, 0],
          }}
          transition={{
            duration: petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: 'linear',
          }}
        >
          {/* Organic Rose Petal SVG Shape */}
          <svg
            width={petal.size}
            height={petal.size * 1.25}
            viewBox="0 0 30 36"
            fill={petal.color}
            style={{
              opacity: petal.opacity,
              filter: `drop-shadow(0 2px 8px ${petal.color}70)`,
              willChange: 'transform',
            }}
          >
            <path d="M15 2 C25 2 30 14 26 24 C22 32 15 35 15 35 C15 35 8 32 4 24 C-0 14 5 2 15 2 Z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

