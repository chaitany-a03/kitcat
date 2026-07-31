import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X, ChevronLeft, ChevronRight, Sparkles, Gift } from 'lucide-react';
import { AnimatedPage } from '../components/animations/AnimatedPage';
import { memories } from '../data/memories';

export const Memories: React.FC = () => {
  const navigate = useNavigate();
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  // Modal navigation handlers
  const handlePrev = useCallback(() => {
    if (selectedIdx === null) return;
    setSelectedIdx((prev) => (prev === 0 ? memories.length - 1 : (prev ?? 0) - 1));
  }, [selectedIdx]);

  const handleNext = useCallback(() => {
    if (selectedIdx === null) return;
    setSelectedIdx((prev) => (prev === memories.length - 1 ? 0 : (prev ?? 0) + 1));
  }, [selectedIdx]);

  const handleClose = useCallback(() => {
    setSelectedIdx(null);
  }, []);

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIdx === null) return;
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'Escape') handleClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIdx, handlePrev, handleNext, handleClose]);

  const selectedMemory = selectedIdx !== null ? memories[selectedIdx] : null;

  return (
    <AnimatedPage preset="blur-in" className="relative z-20 min-h-screen py-10 px-4 sm:px-8 max-w-7xl mx-auto">
      
      {/* PAGE HEADER */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-wide text-white mb-3 leading-snug drop-shadow-[0_2px_15px_rgba(218,66,103,0.35)]">
          <span className="text-romance-400">❤️</span> Our Beautiful Memories,{' '}
          <span className="font-accent text-4xl sm:text-5xl md:text-6xl text-romance-300 font-normal inline-block transform translate-y-1 mx-1 drop-shadow-[0_0_15px_#da4267]">
            KitCat
          </span>{' '}
          <span className="text-romance-400">❤️</span>
        </h1>
        <p className="font-sans text-xs sm:text-sm md:text-base text-neutral-300 font-light italic leading-relaxed">
          "Every picture tells a story, and every story reminds me why I love you."
        </p>
      </div>

      {/* SCRAPBOOK MEMORY BOARD (Polaroid Cards Mapped Dynamically) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7 sm:gap-9 py-4 mb-16 relative">
        {memories.map((memory, idx) => {
          const rotation = memory.rotation ?? (idx % 2 === 0 ? -3 : 3);
          const sticker = memory.sticker ?? 'tape';
          return (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, y: 30, rotate: rotation }}
              animate={{
                opacity: 1,
                y: [0, idx % 2 === 0 ? -6 : -10, 0],
                rotate: rotation,
              }}
              transition={{
                opacity: { duration: 0.8, delay: idx * 0.1 },
                y: { duration: 5 + (idx % 3), repeat: Infinity, ease: 'easeInOut', delay: idx * 0.3 },
                rotate: { duration: 0.5 },
              }}
              whileHover={{
                scale: 1.06,
                rotate: 0,
                zIndex: 30,
                boxShadow: '0 20px 45px rgba(218,66,103,0.4)',
              }}
              onClick={() => setSelectedIdx(idx)}
              className="cursor-pointer relative bg-white/95 rounded-sm p-3.5 pb-6 text-neutral-900 shadow-[0_15px_35px_rgba(0,0,0,0.5)] border border-white/60 transition-colors duration-300 group"
            >
              {/* Corner Decorative Sticker / Tape Effect */}
              {sticker === 'tape' && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-white/40 border border-white/60 backdrop-blur-sm shadow-sm rotate-[-2deg] z-20 pointer-events-none" />
              )}
              {sticker === 'heart' && (
                <div className="absolute -top-3 -right-2 z-20 pointer-events-none p-1 rounded-full bg-romance-500 text-white shadow-md rotate-12">
                  <Heart size={16} className="fill-current" />
                </div>
              )}
              {sticker === 'rose' && (
                <div className="absolute -top-3 -left-2 z-20 pointer-events-none p-1 rounded-full bg-rose-700 text-white shadow-md -rotate-12">
                  <Heart size={16} className="fill-current text-rose-300" />
                </div>
              )}
              {sticker === 'sparkle' && (
                <div className="absolute -top-3 -right-2 z-20 pointer-events-none p-1 rounded-full bg-amber-400 text-neutral-900 shadow-md rotate-12">
                  <Sparkles size={16} />
                </div>
              )}
              {sticker === 'star' && (
                <div className="absolute -top-3 -left-2 z-20 pointer-events-none w-14 h-4 bg-amber-200/50 backdrop-blur-sm border border-amber-300/60 shadow-sm rotate-[-6deg]" />
              )}

              {/* Photo Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100 rounded-xs mb-3">
                <img
                  src={memory.image}
                  alt={memory.quote}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Polaroid Handwritten Romantic Quote Only */}
              <div className="text-center px-1 py-1">
                <p className="font-accent text-xl sm:text-2xl text-neutral-800 font-semibold text-center leading-snug px-1">
                  "{memory.quote}"
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* BOTTOM CONTINUE BUTTON */}
      <div className="text-center pb-12">
        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/gift')}
          className="px-8 py-4 rounded-full bg-gradient-to-r from-romance-600 via-romance-500 to-rose-600 hover:from-romance-500 hover:to-rose-500 border border-romance-300/40 text-white font-sans text-base sm:text-lg font-medium inline-flex items-center justify-center gap-3 shadow-[0_0_35px_rgba(218,66,103,0.45)] hover:shadow-[0_0_50px_rgba(218,66,103,0.7)] transition-all duration-300 cursor-pointer"
        >
          <span>Unlock Our Next Secret</span>
          <Gift size={20} className="animate-bounce" />
        </motion.button>
      </div>

      {/* FULLSCREEN POLAROID MODAL VIEWER */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={handleClose}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg sm:max-w-xl w-full bg-white text-neutral-900 rounded-md p-5 sm:p-7 shadow-[0_25px_80px_rgba(0,0,0,0.8)] border border-white/80"
            >
              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-neutral-900/10 hover:bg-neutral-900/20 text-neutral-700 transition-colors cursor-pointer"
                title="Close"
              >
                <X size={20} />
              </button>

              {/* Modal Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xs bg-neutral-100 mb-4 shadow-inner">
                <img
                  src={selectedMemory.image}
                  alt={selectedMemory.quote}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Romantic Quote */}
              <div className="text-center mb-4">
                <h2 className="font-accent text-3xl sm:text-4xl text-romance-700 font-bold leading-tight">
                  "{selectedMemory.quote}"
                </h2>
              </div>

              {/* Caption */}
              <p className="font-sans text-xs sm:text-sm text-neutral-600 font-light leading-relaxed text-center italic bg-neutral-50 p-4 rounded-lg border border-neutral-100">
                "{selectedMemory.caption}"
              </p>

              {/* Prev / Next Controls */}
              <div className="flex items-center justify-between mt-6 pt-3 border-t border-neutral-100 text-xs font-sans font-medium text-neutral-500">
                <button
                  onClick={handlePrev}
                  className="flex items-center gap-1 px-3 py-2 rounded-full hover:bg-neutral-100 text-neutral-700 transition-colors cursor-pointer"
                >
                  <ChevronLeft size={18} />
                  <span>Previous</span>
                </button>
                <span>
                  {selectedIdx! + 1} / {memories.length}
                </span>
                <button
                  onClick={handleNext}
                  className="flex items-center gap-1 px-3 py-2 rounded-full hover:bg-neutral-100 text-neutral-700 transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight size={18} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </AnimatedPage>
  );
};

export default Memories;
