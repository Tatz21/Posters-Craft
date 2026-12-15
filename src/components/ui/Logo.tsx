import React, { useState } from 'react';
import { useTheme } from '../../lib/theme';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  variant?: 'light' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  variant,
}) => {
  const { theme } = useTheme();
  const [imgError, setImgError] = useState(false);
  const resolvedVariant = variant ?? theme;

  const badgeDims = {
    sm: 'w-10 h-7 px-1.5 py-0.5 rounded-lg',
    md: 'w-12 h-8 px-2 py-1 rounded-lg',
    lg: 'w-14 h-9 px-2 py-1 rounded-xl',
    xl: 'w-20 h-12 px-2.5 py-1.5 rounded-xl',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl',
  };

  const isDarkSurface = resolvedVariant === 'dark';

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div
        className={`${badgeDims[size]} relative flex items-center justify-center bg-[#141311] border ${
          isDarkSurface ? 'border-[#F6F3EC]/20' : 'border-[#141311]/15'
        } overflow-hidden transition-transform duration-200 group-hover:scale-[1.03] flex-shrink-0`}
      >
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
              className="w-full h-full object-contain relative z-10 select-none"
              onError={() => setImgError(true)}
            />
          </picture>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-3.5 h-3.5 border-2 border-[#F6F3EC] rotate-45 flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-[#D9381E]" />
            </div>
          </div>
        )}
      </div>

      {showText && (
        <div className="flex flex-col justify-center select-none">
          <span
            className={`${textSizes[size]} font-display font-bold tracking-tight leading-none flex items-center ${
              isDarkSurface ? 'text-[#F6F3EC]' : 'text-[#141311]'
            }`}
          >
            <span>Posters</span>
            <span className="text-[#D9381E]">Craft</span>
          </span>
          <span
            className={`text-[10px] font-mono uppercase tracking-[0.16em] mt-0.5 hidden sm:inline-block ${
              isDarkSurface ? 'text-[#BEB8AA]' : 'text-[#736D63]'
            }`}
          >
            Kolkata · Est. 2019
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
