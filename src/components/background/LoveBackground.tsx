import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { FloatingHearts } from './FloatingHearts';
import { KissMarks } from './KissMarks';
import { RosePetals } from './RosePetals';
import { Sparkles } from './Sparkles';

export const LoveBackground: React.FC = () => {
  const blob1Ref = useRef<HTMLDivElement | null>(null);
  const blob2Ref = useRef<HTMLDivElement | null>(null);
  const blob3Ref = useRef<HTMLDivElement | null>(null);
  const centerGlowRef = useRef<HTMLDivElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check user reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);

    if (!mediaQuery.matches) {
      // Extremely slow, subtle floating light orbs via GSAP
      const animateBlob = (ref: React.RefObject<HTMLDivElement | null>, delay: number, duration: number, xRange: number, yRange: number) => {
        if (!ref.current) return;
        
        gsap.to(ref.current, {
          x: `+=${xRange}`,
          y: `+=${yRange}`,
          duration: duration,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: delay,
        });
      };

      animateBlob(blob1Ref, 0, 24, 40, 50);
      animateBlob(blob2Ref, 3, 30, -50, 40);
      animateBlob(blob3Ref, 5, 27, 45, -40);

      // Subtle breathing pulse for center content card radial glow
      if (centerGlowRef.current) {
        gsap.to(centerGlowRef.current, {
          scale: 1.15,
          opacity: 0.85,
          duration: 12,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full -z-50 overflow-hidden bg-gradient-to-br from-black via-[#16040a] to-[#280712]">
      {/* Central subtle ambient radial glow behind center content card */}
      <div 
        ref={centerGlowRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] h-[85vw] max-w-[850px] max-h-[850px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-romance-500/20 via-romance-800/10 to-transparent blur-[120px] pointer-events-none opacity-60" 
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[55vw] h-[55vw] max-w-[550px] max-h-[550px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-romance-400/15 via-rose-900/10 to-transparent blur-[80px] pointer-events-none" />

      {/* GSAP Ambient floating light shapes */}
      <div 
        ref={blob1Ref}
        className="absolute top-1/4 left-1/4 w-[45vw] h-[45vw] rounded-full bg-romance-600/10 blur-[140px] pointer-events-none"
      />
      <div 
        ref={blob2Ref}
        className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] rounded-full bg-romance-900/15 blur-[120px] pointer-events-none"
      />
      <div 
        ref={blob3Ref}
        className="absolute top-1/3 left-2/3 w-[35vw] h-[35vw] rounded-full bg-rose-950/20 blur-[110px] pointer-events-none"
      />

      {/* Layered ambient effects (disabled if reduced motion requested) */}
      {!prefersReducedMotion && (
        <>
          <FloatingHearts />
          <KissMarks />
          <RosePetals />
          <Sparkles />
        </>
      )}

      {/* Fine-grain starlight pattern overlay */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
    </div>
  );
};

