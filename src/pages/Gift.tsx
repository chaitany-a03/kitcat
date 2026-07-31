import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Star, X, Ticket } from 'lucide-react';
import { AnimatedPage } from '../components/animations/AnimatedPage';

interface GiftCardData {
  id: number;
  icon: string;
  title: string;
  shortPreview: string;
  modalMessage: string;
  badge?: string;
  isCoupon?: boolean;
}

const GIFT_CARDS: GiftCardData[] = [
  {
    id: 1,
    icon: '🌹',
    title: 'Roses',
    shortPreview: "If I could, I'd hand these to you myself.",
    modalMessage: "If I could, I'd hand these flowers to you in person.\nUntil then, accept these with all my love. ❤️",
  },
  {
    id: 2,
    icon: '🧸',
    title: 'Teddy',
    shortPreview: 'Until I can hug you, let this teddy hug you for me.',
    modalMessage: "Whenever I'm not beside you,\nimagine this teddy giving you the biggest hug from me. ❤️",
  },
  {
    id: 3,
    icon: '🍫',
    title: 'Chocolate',
    shortPreview: 'Because life is sweeter with you.',
    modalMessage: 'Life became sweeter the day you came into mine.',
  },
  {
    id: 4,
    icon: '💌',
    title: 'Secret Note',
    shortPreview: 'The best surprise is still waiting ahead.',
    modalMessage: "The biggest surprise isn't inside this box...\nIt's waiting on the next page.\nMy heart is waiting for you there. ❤️",
  },
  {
    id: 5,
    icon: '🤗',
    title: 'Unlimited Hug Coupon',
    shortPreview: 'Redeem anytime. No expiry. ❤️',
    modalMessage: 'Unlimited Hugs\nOwner: KitCat ❤️\nValidity: Forever\nExpiry: Never',
    isCoupon: true,
  },
  {
    id: 6,
    icon: '🎀',
    title: 'Open Me Last',
    shortPreview: "The greatest gift isn't inside this box...",
    modalMessage: "The greatest gift\nI could ever receive...\n\nis having you.\n\nHappy Girlfriend's Day ❤️",
    badge: 'Special ❤️',
  },
];

interface BurstParticle {
  id: number;
  type: 'heart' | 'petal' | 'sparkle';
  x: number;
  y: number;
  scale: number;
  rotation: number;
  color: string;
}

export const Gift: React.FC = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isOpening, setIsOpening] = useState<boolean>(false);
  const [burstParticles, setBurstParticles] = useState<BurstParticle[]>([]);
  const [selectedCard, setSelectedCard] = useState<GiftCardData | null>(null);

  // Trigger gift unboxing animation sequence
  const handleOpenGift = useCallback(() => {
    if (isOpen || isOpening) return;
    setIsOpening(true);

    // Generate burst particles (hearts, petals, sparkles)
    const newParticles: BurstParticle[] = Array.from({ length: 36 }, (_, i) => {
      const angle = (i / 36) * 360;
      const distance = Math.floor(Math.random() * 260) + 140;
      const rad = (angle * Math.PI) / 180;
      const types: ('heart' | 'petal' | 'sparkle')[] = ['heart', 'petal', 'sparkle'];
      const colors = ['#f7ccd5', '#e76e8a', '#da4267', '#c32a51', '#fbbf24', '#fde047'];

      return {
        id: i,
        type: types[i % 3],
        x: Math.cos(rad) * distance,
        y: Math.sin(rad) * distance,
        scale: Math.random() * 0.8 + 0.6,
        rotation: Math.random() * 360,
        color: colors[i % colors.length],
      };
    });
    setBurstParticles(newParticles);

    // Timing sequence: ribbon unties -> lid opens -> cards fade in
    setTimeout(() => {
      setIsOpen(true);
      setIsOpening(false);
    }, 700);
  }, [isOpen, isOpening]);

  return (
    <AnimatedPage preset="blur-in" className="relative z-20 min-h-screen py-10 px-4 sm:px-8 max-w-6xl mx-auto select-none">
      
      {/* 1. UNBOXING PARTICLE EXPLOSION BURST */}
      <AnimatePresence>
        {isOpening && (
          <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center overflow-hidden">
            {burstParticles.map((particle) => (
              <motion.div
                key={particle.id}
                initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
                animate={{
                  x: particle.x,
                  y: particle.y,
                  scale: particle.scale,
                  opacity: [1, 1, 0],
                  rotate: particle.rotation,
                }}
                transition={{
                  duration: 1.4,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute"
              >
                {particle.type === 'heart' && (
                  <Heart
                    size={28}
                    className="fill-current"
                    style={{ color: particle.color, filter: `drop-shadow(0 0 10px ${particle.color})` }}
                  />
                )}
                {particle.type === 'petal' && (
                  <svg width="24" height="28" viewBox="0 0 30 36" fill={particle.color} style={{ filter: `drop-shadow(0 0 8px ${particle.color})` }}>
                    <path d="M15 2 C25 2 30 14 26 24 C22 32 15 35 15 35 C15 35 8 32 4 24 C-0 14 5 2 15 2 Z" />
                  </svg>
                )}
                {particle.type === 'sparkle' && (
                  <Sparkles size={24} style={{ color: particle.color, filter: `drop-shadow(0 0 10px ${particle.color})` }} />
                )}
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* 2. PAGE HEADER */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-wide text-white mb-3 leading-snug drop-shadow-[0_2px_15px_rgba(218,66,103,0.35)]">
          🎁 A Little Surprise For You,{' '}
          <span className="font-accent text-4xl sm:text-5xl md:text-6xl text-romance-300 font-normal inline-block transform translate-y-1 mx-1 drop-shadow-[0_0_15px_#da4267]">
            KitCat
          </span>{' '}
          <span className="text-romance-400">❤️</span>
        </h1>
        <p className="font-sans text-sm sm:text-base text-neutral-300 font-light italic leading-relaxed">
          {isOpen
            ? "Your surprises are revealed! Tap each card to feel the love."
            : "Go on... open it. I hope it makes you smile."}
        </p>
      </div>

      {/* 3. CENTERED INTERACTIVE GIFT BOX CONTAINER */}
      <div className="flex flex-col items-center justify-center mb-12 relative z-30">
        <motion.div
          animate={
            isOpen
              ? { scale: 0.9, y: 0 }
              : isOpening
              ? { rotate: [-10, 10, -6, 6, 0], scale: [1, 1.15, 1.05] }
              : { y: [0, -10, 0] }
          }
          transition={
            isOpen
              ? { duration: 0.5 }
              : isOpening
              ? { duration: 0.6 }
              : { duration: 4, repeat: Infinity, ease: 'easeInOut' }
          }
          onClick={handleOpenGift}
          className={`relative cursor-pointer group transition-all duration-500 ${
            isOpen ? 'opacity-90' : 'hover:scale-105'
          }`}
        >
          {/* Ambient Glow Aura Behind Gift */}
          <div className="absolute inset-0 rounded-3xl bg-radial from-romance-500/40 via-romance-600/20 to-transparent blur-2xl pointer-events-none" />

          {/* GIFT BOX VISUAL */}
          <div className="relative w-44 h-44 sm:w-52 sm:h-52 bg-gradient-to-br from-romance-600 via-romance-700 to-rose-900 rounded-3xl border border-romance-400/40 shadow-[0_20px_60px_rgba(218,66,103,0.35)] flex items-center justify-center overflow-hidden">
            
            {/* Satin Cross Ribbon */}
            <div className="absolute inset-y-0 w-10 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400 shadow-md flex items-center justify-center" />
            <div className="absolute inset-x-0 h-10 bg-gradient-to-b from-amber-300 via-amber-200 to-amber-400 shadow-md flex items-center justify-center" />

            {/* Gift Box Lid (Opens on click) */}
            <motion.div
              animate={
                isOpen || isOpening
                  ? { y: -80, rotateX: -110, opacity: 0.8 }
                  : { y: 0, rotateX: 0, opacity: 1 }
              }
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-0 inset-x-0 h-14 bg-gradient-to-r from-romance-500 via-romance-600 to-rose-800 rounded-t-3xl border-b border-amber-300/60 shadow-lg flex items-center justify-center z-20 origin-top"
            >
              {/* Ribbon Bow on Lid */}
              <div className="relative flex items-center justify-center">
                <div className="w-12 h-6 rounded-full border-2 border-amber-200 bg-amber-300/90 shadow-md rotate-[-25deg] transform -translate-x-3" />
                <div className="w-12 h-6 rounded-full border-2 border-amber-200 bg-amber-300/90 shadow-md rotate-[25deg] transform translate-x-3" />
                <div className="absolute w-5 h-5 rounded-full bg-amber-400 border border-amber-100 shadow-md z-10" />
              </div>
            </motion.div>

            {/* Center Heart Icon inside box when opened */}
            <motion.div
              animate={isOpen ? { scale: [0.8, 1.2, 1], opacity: 1 } : { scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="relative z-10 text-amber-200 drop-shadow-[0_0_15px_#fde047]"
            >
              <Heart size={56} className="fill-current text-romance-400" />
            </motion.div>
          </div>

          {/* Prompt text below closed box */}
          {!isOpen && !isOpening && (
            <p className="text-center font-sans text-xs sm:text-sm text-romance-300 font-medium tracking-wide mt-4 animate-pulse flex items-center justify-center gap-1">
              <Sparkles size={14} className="text-amber-300" />
              <span>(Tap gift box to unwrap)</span>
              <Sparkles size={14} className="text-amber-300" />
            </p>
          )}
        </motion.div>
      </div>

      {/* 4. SIX REVEALED GLASSMORPHISM GIFT CARDS */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto mb-16 relative z-30"
          >
            {GIFT_CARDS.map((card, idx) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ scale: 1.05, y: -4 }}
                onClick={() => setSelectedCard(card)}
                className="relative bg-black/45 border border-romance-400/35 backdrop-blur-2xl rounded-3xl p-6 sm:p-7 shadow-[0_15px_40px_rgba(218,66,103,0.22)] hover:shadow-[0_0_35px_rgba(218,66,103,0.45)] hover:border-romance-300 transition-all duration-300 flex flex-col justify-between overflow-hidden group cursor-pointer"
              >
                {/* Subtle Inner Glow Sheen */}
                <div className="absolute inset-0 bg-radial from-romance-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Badge if special card */}
                {card.badge && (
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-romance-500/25 border border-romance-400/50 text-romance-200 text-[11px] font-sans font-medium flex items-center gap-1 shadow-sm">
                    <Sparkles size={11} className="text-amber-300" />
                    <span>{card.badge}</span>
                  </div>
                )}

                <div>
                  {/* Card Icon */}
                  <div className="text-4xl sm:text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300 inline-block">
                    {card.icon}
                  </div>

                  {/* Card Title */}
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-white mb-2 group-hover:text-romance-200 transition-colors">
                    {card.title}
                  </h3>

                  {/* Short Romantic Preview */}
                  <p className="font-sans text-xs sm:text-sm text-neutral-300 font-light leading-relaxed whitespace-pre-line italic">
                    "{card.shortPreview}"
                  </p>
                </div>

                {/* Bottom Decorative Tap Hint */}
                <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between text-neutral-300 text-xs font-sans">
                  <span className="text-romance-300 font-medium flex items-center gap-1 group-hover:text-amber-300 transition-colors">
                    <Heart size={12} className="fill-current text-romance-400" />
                    <span>Tap to Open ❤️</span>
                  </span>
                  <Sparkles size={12} className="text-amber-300 opacity-70" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. INTERACTIVE GIFT CARD MODAL VIEWER */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedCard(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full bg-black/60 border border-romance-400/40 rounded-3xl p-7 sm:p-9 backdrop-blur-2xl shadow-[0_25px_80px_rgba(218,66,103,0.35)] text-center text-white overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCard(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                title="Close"
              >
                <X size={20} />
              </button>

              {/* Ambient Glow Aura */}
              <div className="absolute inset-0 bg-radial from-romance-500/20 via-transparent to-transparent pointer-events-none" />

              {/* Card Icon */}
              <div className="text-5xl sm:text-6xl mb-4 transform hover:scale-110 transition-transform duration-300 inline-block drop-shadow-[0_0_20px_rgba(218,66,103,0.6)]">
                {selectedCard.icon}
              </div>

              {/* Card Title */}
              <h2 className="font-serif text-2xl sm:text-3xl text-white font-medium mb-4 drop-shadow-md">
                {selectedCard.title}
              </h2>

              {/* CUSTOM COUPON DISPLAY IF HUG COUPON */}
              {selectedCard.isCoupon ? (
                <div className="my-4 p-5 rounded-2xl bg-gradient-to-br from-romance-900/60 via-black/80 to-rose-950/70 border-2 border-dashed border-romance-400/60 text-center relative overflow-hidden shadow-inner">
                  <div className="flex items-center justify-center gap-2 text-amber-300 text-xs font-sans uppercase tracking-widest font-semibold mb-2">
                    <Ticket size={16} />
                    <span>Official Romance Coupon</span>
                    <Ticket size={16} />
                  </div>

                  <h3 className="font-accent text-3xl sm:text-4xl text-romance-200 font-bold mb-3 drop-shadow-[0_0_10px_#da4267]">
                    Unlimited Hugs
                  </h3>

                  <div className="space-y-1 text-xs sm:text-sm font-sans text-neutral-200 border-t border-white/15 pt-3">
                    <p><span className="text-neutral-400">Owner:</span> <strong className="text-white font-medium">KitCat ❤️</strong></p>
                    <p><span className="text-neutral-400">Validity:</span> <strong className="text-romance-300">Forever</strong></p>
                    <p><span className="text-neutral-400">Expiry:</span> <strong className="text-amber-300">Never</strong></p>
                  </div>
                </div>
              ) : (
                /* ROMANTIC MESSAGE DISPLAY */
                <p className="font-sans text-sm sm:text-base text-neutral-200 font-light leading-relaxed whitespace-pre-line italic bg-white/5 p-5 rounded-2xl border border-white/10 my-4 shadow-inner">
                  "{selectedCard.modalMessage}"
                </p>
              )}

              {/* Modal Footer */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-center gap-2 text-romance-300 text-xs font-sans">
                <Heart size={14} className="fill-current text-romance-400" />
                <span>Made specially for KitCat ❤️</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. POST-OPEN NAVIGATION BUTTON */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-center pb-12 relative z-30"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/stars')}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-romance-600 via-romance-500 to-rose-600 hover:from-romance-500 hover:to-rose-500 border border-romance-300/40 text-white font-sans text-base sm:text-lg font-medium inline-flex items-center justify-center gap-3 shadow-[0_0_35px_rgba(218,66,103,0.45)] hover:shadow-[0_0_50px_rgba(218,66,103,0.7)] transition-all duration-300 cursor-pointer"
          >
            <span>Journey to the Stars</span>
            <Star size={20} className="fill-current text-amber-300 animate-spin-slow" />
          </motion.button>
        </motion.div>
      )}

    </AnimatedPage>
  );
};

export default Gift;
