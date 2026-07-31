import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface SparkleConfig {
  id: number;
  size: number;
  top: number;
  left: number;
  duration: number;
  delay: number;
  maxOpacity: number;
  blur: number;
  color: string;
  glowColor: string;
}

export const Sparkles: React.FC = () => {
  const sparkles = useMemo<SparkleConfig[]>(() => {
    const roseColors = [
      { fill: '#f7ccd5', glow: '#e76e8a80' },
      { fill: '#f0a3b3', glow: '#da426780' },
    ];
    const goldColors = [
      { fill: '#fde047', glow: '#f59e0b90' },
      { fill: '#fbbf24', glow: '#d97706a0' },
      { fill: '#fef08a', glow: '#fbbf2480' },
    ];

    return Array.from({ length: 32 }, (_, i) => {
      const isGold = i % 2 === 0; // 50% golden sparkles, 50% rose sparkles
      const palette = isGold ? goldColors[i % goldColors.length] : roseColors[i % roseColors.length];
      const layer = i % 3;

      let size: number;
      let blur: number;
      let maxOpacity: number;
      let duration: number;

      if (layer === 0) {
        // Background sparkle: small, soft blur, slow twinkle
        size = Math.floor(Math.random() * 5) + 6; // 6px to 10px
        blur = Math.random() * 1 + 0.8; // 0.8px to 1.8px
        maxOpacity = Math.random() * 0.2 + 0.15; // 0.15 to 0.35
        duration = Math.floor(Math.random() * 5) + 8; // 8s to 12s
      } else if (layer === 1) {
        // Midground sparkle: medium size
        size = Math.floor(Math.random() * 5) + 10; // 10px to 14px
        blur = Math.random() * 0.4 + 0.1; // 0.1px to 0.5px
        maxOpacity = Math.random() * 0.25 + 0.35; // 0.35 to 0.60
        duration = Math.floor(Math.random() * 4) + 6; // 6s to 9s
      } else {
        // Foreground sparkle: large, crisp, radiant twinkle
        size = Math.floor(Math.random() * 6) + 14; // 14px to 20px
        blur = 0;
        maxOpacity = Math.random() * 0.25 + 0.55; // 0.55 to 0.80
        duration = Math.floor(Math.random() * 3) + 5; // 5s to 7s
      }

      return {
        id: i,
        size,
        top: Math.floor(Math.random() * 92) + 4,
        left: Math.floor(Math.random() * 92) + 4,
        duration,
        delay: Math.random() * 7,
        maxOpacity,
        blur,
        color: palette.fill,
        glowColor: palette.glow,
      };
    });
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {sparkles.map((star) => (
        <motion.div
          key={star.id}
          className="absolute"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            filter: `blur(${star.blur}px)`,
          }}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{
            opacity: [0, star.maxOpacity, 0],
            scale: [0.4, 1.15, 0.4],
            rotate: [0, 90, 180],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: 'easeInOut',
          }}
        >
          {/* 4-point Star Sparkle SVG */}
          <svg
            width={star.size}
            height={star.size}
            viewBox="0 0 24 24"
            fill={star.color}
            style={{
              filter: `drop-shadow(0 0 6px ${star.glowColor})`,
              willChange: 'transform',
            }}
          >
            <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

