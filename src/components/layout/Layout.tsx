import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Particles, { ParticlesProvider } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import { Volume2, VolumeX, Play, Pause, Heart, Compass } from 'lucide-react';

import { useMusic } from '../../context/MusicContext';
import { LoveBackground } from '../background/LoveBackground';

const initFn = async (engine: any) => {
  await loadSlim(engine);
};

export const Layout: React.FC = () => {
  const location = useLocation();
  const { isPlaying, isMuted, togglePlay, toggleMute, currentTrack } = useMusic();

  // Define routes in order for breadcrumbs/navigation progress
  const routes = [
    { path: '/password', label: 'Lock' },
    { path: '/welcome', label: 'Welcome' },
    { path: '/memories', label: 'Memories' },
    { path: '/gift', label: 'Gift' },
    { path: '/stars', label: 'Stars' },
    { path: '/letter', label: 'Letter' },
    { path: '/forever', label: 'Forever' },
  ];

  const currentRouteIndex = routes.findIndex(r => r.path === location.pathname);

  // Options for tsParticles matching a premium starlit ambiance
  const particlesOptions = {
    background: {
      color: {
        value: "transparent",
      },
    },
    fpsLimit: 120,
    interactivity: {
      events: {
        onHover: {
          enable: true,
          mode: "bubble",
        },
      },
      modes: {
        bubble: {
          distance: 200,
          duration: 2,
          opacity: 0.8,
          size: 6,
        },
      },
    },
    particles: {
      color: {
        value: ["#da4267", "#f7ccd5", "#ffffff"],
      },
      move: {
        direction: "top" as const,
        enable: true,
        outModes: {
          default: "out" as const,
        },
        random: true,
        speed: { min: 0.15, max: 0.6 },
        straight: false,
      },
      number: {
        density: {
          enable: true,
          area: 800,
        },
        value: 50,
      },
      opacity: {
        value: { min: 0.1, max: 0.6 },
        animation: {
          enable: true,
          speed: 0.5,
          sync: false,
        }
      },
      shape: {
        type: "circle",
      },
      size: {
        value: { min: 1, max: 3 },
      },
    },
    detectRetina: true,
  };

  return (
    <div className="relative min-h-screen w-full select-none text-neutral-100">
      
      {/* 1. BACKGROUND LAYER (z-0) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <LoveBackground />
      </div>

      {/* 2. PARTICLE LAYER (z-10) */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        <ParticlesProvider init={initFn}>
          <Particles
            id="tsparticles"
            className="w-full h-full"
            options={particlesOptions}
          />
        </ParticlesProvider>
      </div>

      {/* 3. CONTENT LAYER (z-20) */}
      <div className="relative z-20 w-full min-h-screen">
        <AnimatePresence mode="wait">
          <Outlet key={location.pathname} />
        </AnimatePresence>
      </div>

      {/* 4. OVERLAY LAYER (z-30) */}
      <div className="absolute inset-0 z-30 pointer-events-none">
        {/* Placeholder for full-screen transition wipes, warnings, or overlays */}
      </div>

      {/* 5. FUTURE MUSIC LAYER (z-40) */}
      <div className="fixed top-6 right-6 z-40 flex items-center gap-4">
        {currentTrack && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:flex items-center gap-2 bg-white/[0.03] border border-white/[0.08] backdrop-blur-md px-4 py-2 rounded-full text-xs text-neutral-300 font-light"
          >
            <span className="relative flex h-2 w-2">
              {isPlaying && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-romance-400 opacity-75"></span>
              )}
              <span className="relative inline-flex rounded-full h-2 w-2 bg-romance-500"></span>
            </span>
            <span className="truncate max-w-[120px]">Music Loaded</span>
          </motion.div>
        )}
        
        <button
          onClick={togglePlay}
          className="flex items-center justify-center w-11 h-11 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] backdrop-blur-md text-white transition-all duration-300 shadow-lg active:scale-95"
          title={isPlaying ? "Pause Score" : "Play Score"}
        >
          {isPlaying ? <Pause size={16} className="animate-pulse" /> : <Play size={16} />}
        </button>

        <button
          onClick={toggleMute}
          className="flex items-center justify-center w-11 h-11 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] backdrop-blur-md text-white transition-all duration-300 shadow-lg active:scale-95"
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </div>

      {/* 6. FUTURE NAVIGATION LAYER (z-50) */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-lg">
        <div className="flex items-center justify-between bg-black/30 border border-white/[0.08] backdrop-blur-lg px-6 py-4 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
          <Link to="/welcome" className="text-romance-400 hover:text-romance-300 transition-colors">
            <Heart size={20} className="fill-current" />
          </Link>

          <nav className="flex items-center gap-2">
            {routes.map((route, idx) => {
              const isActive = location.pathname === route.path;
              const isPast = idx < currentRouteIndex;
              return (
                <Link
                  key={route.path}
                  to={route.path}
                  className={`
                    w-2.5 h-2.5 rounded-full transition-all duration-500
                    ${isActive ? 'bg-romance-500 scale-125 shadow-[0_0_10px_#da4267]' : ''}
                    ${isPast ? 'bg-romance-300/60' : ''}
                    ${!isActive && !isPast ? 'bg-white/10 hover:bg-white/30' : ''}
                  `}
                  title={route.label}
                />
              );
            })}
          </nav>

          <div className="text-neutral-400 text-xs font-light flex items-center gap-1 select-none">
            <Compass size={14} className="animate-spin-slow" />
            <span>{currentRouteIndex >= 0 ? `${currentRouteIndex + 1}/${routes.length}` : '—'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
