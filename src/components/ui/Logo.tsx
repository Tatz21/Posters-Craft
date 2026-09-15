import React, { useState } from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md', showText = true }) => {
  const [imgError, setImgError] = useState(false);

  // Dimension scaling for crisp emblem badge
  const badgeDims = {
    sm: 'w-11 h-7 sm:w-12 sm:h-7.5 px-1.5 py-0.5 rounded-lg',
    md: 'w-14 h-9 sm:w-16 sm:h-10 px-2 py-1 rounded-xl',
    lg: 'w-18 h-11 sm:w-20 sm:h-12 px-2.5 py-1 rounded-xl',
    xl: 'w-24 h-14 sm:w-28 sm:h-16 px-3 py-1.5 rounded-2xl',
  };

  const textSizes = {
    sm: 'text-lg sm:text-xl',
    md: 'text-xl sm:text-2xl',
    lg: 'text-2xl sm:text-3xl',
    xl: 'text-3xl sm:text-4xl',
  };

  return (
    <div className={`flex items-center gap-3 sm:gap-3.5 ${className}`}>
      {/* Visual Logo Emblem Mark */}
      <div
        className={`${badgeDims[size]} relative flex items-center justify-center bg-gradient-to-br from-white/10 via-[#181818] to-black border border-white/20 overflow-hidden shadow-lg group-hover:scale-105 group-hover:border-[#F27D26]/70 transition-all duration-300 flex-shrink-0`}
      >
        {/* Ambient Backlight Glow on Hover */}
        <div className="absolute inset-0 bg-[#F27D26]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {!imgError ? (
          <picture>
            <source
              type="image/webp"
              srcSet="/assets/logo-mark-small.webp 1x, /assets/logo-mark@2x.webp 2x"
            />
            <img
              src="/assets/logo-mark-small.png"
              srcSet="/assets/logo-mark-small.png 1x, /assets/logo-mark.png 2x"
              alt="PostersCraft Studio Logo Mark"
              width={64}
              height={28}
              loading="eager"
              decoding="async"
              className="w-full h-full object-contain relative z-10 select-none transition-transform duration-300 group-hover:scale-105"
              style={{
                imageRendering: '-webkit-optimize-contrast',
              }}
              onError={() => setImgError(true)}
            />
          </picture>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white/90 rotate-45 flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-[#F27D26] rounded-sm" />
            </div>
          </div>
        )}
      </div>

      {/* Brand Typographic Identity with Light/Dark Contrast */}
      {showText && (
        <div className="flex flex-col justify-center select-none">
          <span
            className={`${textSizes[size]} font-black tracking-tight text-[#F5F5F0] flex items-center gap-0.5 font-sans leading-none`}
          >
            <span>Posters</span>
            <span className="text-[#F27D26]">Craft</span>
          </span>
          <span className="text-[9px] sm:text-[10px] font-mono text-white/60 uppercase tracking-[0.22em] mt-1 hidden sm:inline-block">
            Studio &amp; Tech Lab
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;

