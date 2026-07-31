import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  glow?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  hoverEffect = false,
  glow = false,
}) => {
  return (
    <div
      className={`
        relative
        backdrop-blur-md
        bg-white/[0.03]
        border border-white/[0.08]
        rounded-2xl
        p-6 md:p-8 lg:p-10
        shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]
        transition-all duration-500 ease-out
        ${hoverEffect ? 'hover:bg-white/[0.05] hover:border-white/[0.12] hover:shadow-[0_12px_40px_0_rgba(218,66,103,0.15)] hover:-translate-y-1' : ''}
        ${className}
      `}
    >
      {glow && (
        <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-tr from-romance-500/10 to-transparent opacity-50 blur-xl pointer-events-none" />
      )}
      
      <div className="relative z-10 w-full">
        {children}
      </div>
    </div>
  );
};
