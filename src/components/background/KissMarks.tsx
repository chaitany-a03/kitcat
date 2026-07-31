import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface KissConfig {
  id: number;
  size: number;
  left: number;
  duration: number;
  delay: number;
  drift: number;
  rotation: number;
  opacity: number;
  blur: number;
}

export const KissMarks: React.FC = () => {
  const kissMarks = useMemo<KissConfig[]>(() => {
    return Array.from({ length: 10 }, (_, i) => {
      const layer = i % 3;
      let size: number;
      let blur: number;
      let opacity: number;
      let duration: number;

      if (layer === 0) {
        // Background: smaller, soft blur, lower opacity
        size = Math.floor(Math.random() * 10) + 32; // 32px to 42px
        blur = Math.random() * 1.5 + 1; // 1px to 2.5px
        opacity = Math.random() * 0.12 + 0.10; // 0.10 to 0.22
        duration = Math.floor(Math.random() * 12) + 42; // 42s to 54s
      } else if (layer === 1) {
        // Midground: medium size
        size = Math.floor(Math.random() * 12) + 42; // 42px to 54px
        blur = Math.random() * 0.6 + 0.2; // 0.2px to 0.8px
        opacity = Math.random() * 0.15 + 0.20; // 0.20 to 0.35
        duration = Math.floor(Math.random() * 10) + 36; // 36s to 46s
      } else {
        // Foreground: large, elegant kiss mark silhouette, zero blur
        size = Math.floor(Math.random() * 12) + 52; // 52px to 64px
        blur = 0;
        opacity = Math.random() * 0.15 + 0.30; // 0.30 to 0.45
        duration = Math.floor(Math.random() * 10) + 30; // 30s to 40s
      }

      return {
        id: i,
        size,
        left: Math.floor(Math.random() * 86) + 7,
        duration,
        delay: Math.random() * 14,
        drift: (Math.random() - 0.5) * 60,
        rotation: (Math.random() - 0.5) * 40,
        opacity,
        blur,
      };
    });
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {kissMarks.map((mark) => (
        <motion.div
          key={mark.id}
          className="absolute bottom-0"
          style={{
            left: `${mark.left}%`,
            filter: `blur(${mark.blur}px)`,
          }}
          initial={{ y: '10vh', opacity: 0, rotate: mark.rotation }}
          animate={{
            y: '-110vh',
            x: [0, mark.drift, -mark.drift, 0],
            rotate: [mark.rotation, mark.rotation + 12, mark.rotation - 12, mark.rotation],
            opacity: [0, mark.opacity, mark.opacity * 0.8, 0],
          }}
          transition={{
            duration: mark.duration,
            repeat: Infinity,
            delay: mark.delay,
            ease: 'linear',
          }}
        >
          {/* Detailed SVG Kiss Mark Silhouette */}
          <svg
            width={mark.size * 1.3}
            height={mark.size}
            viewBox="0 0 100 65"
            fill="#871d37"
            style={{
              opacity: mark.opacity,
              filter: 'drop-shadow(0 0 8px #721b3180)',
              willChange: 'transform',
            }}
          >
            {/* Top lip curve */}
            <path d="M10,25 C25,5 40,15 50,22 C60,15 75,5 90,25 C80,20 65,26 50,27 C35,26 20,20 10,25 Z" />
            {/* Bottom lip curve */}
            <path d="M15,35 C30,30 45,31 50,33 C55,31 70,30 85,35 C75,55 60,60 50,60 C40,60 25,55 15,35 Z" />
            {/* Lip center texture lines */}
            <path d="M42,32 Q50,35 58,32" stroke="#521323" strokeWidth="2" fill="none" opacity="0.6" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

