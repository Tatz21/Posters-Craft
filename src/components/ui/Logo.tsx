import React, { useState } from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md', showText = true }) => {
  const [imgError, setImgError] = useState(false);

  const dimMap = {
    sm: 'w-9 h-9 sm:w-10 sm:h-10',
    md: 'w-13 h-13 sm:w-16 sm:h-16',
    lg: 'w-16 h-16 sm:w-20 sm:h-20',
    xl: 'w-20 h-20 sm:w-24 sm:h-24',
  };

  return (
    <div className={`flex items-center gap-3.5 sm:gap-4 ${className}`}>
      {/* Visual Logo Mark with Glow */}
      <div
        className={`${dimMap[size]} relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-white/10 via-[#181818] to-black border border-white/20 overflow-hidden shadow-xl group-hover:scale-105 group-hover:border-[#F27D26]/60 transition-all duration-300 flex-shrink-0`}
      >
        {/* Ambient Backlight */}
        <div className="absolute inset-0 bg-[#F27D26]/10 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300" />

        {!imgError ? (
          <img
            src="/assets/logo.png"
            alt="PostersCraft Logo"
            className="w-full h-full object-contain p-1.5 drop-shadow-[0_2px_8px_rgba(242,125,38,0.35)] transition-transform duration-300 group-hover:scale-110"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1E1E1E] to-[#0A0A0A] p-2">
            <div className="w-6 h-6 sm:w-7 sm:h-7 border-2 border-white/90 rotate-45 flex items-center justify-center transition-transform group-hover:rotate-90 duration-300">
              <div className="w-2 h-2 bg-[#F27D26] rounded-sm shadow-[0_0_8px_#F27D26]" />
            </div>
          </div>
        )}
      </div>

      {/* Brand Typographic Identity */}
      {showText && (
        <div className="flex flex-col justify-center">
          <span className="text-xl sm:text-2xl font-black tracking-tight text-[#F5F5F0] flex items-center gap-1 font-sans leading-none">
            Posters<span className="text-[#F27D26]">Craft</span>
          </span>
          <span className="text-[10px] sm:text-[11px] font-mono text-white/55 uppercase tracking-[0.25em] mt-1 hidden sm:inline-block">
            Studio &amp; Tech Lab
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
