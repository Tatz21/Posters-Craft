import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

interface ReadingProgressBarProps {
  /** Optional container element to observe instead of main/window */
  containerRef?: React.RefObject<HTMLElement>;
  /** Whether to show a subtle percentage badge */
  showBadge?: boolean;
  /** Optional custom title or reading label */
  label?: string;
  className?: string;
}

/**
 * A subtle, high-precision reading progress bar positioned fixed at the top of the screen.
 * Tracks reading depth across long-form content on ServiceDetailPage, BlogPage, and reading modals.
 */
export const ReadingProgressBar: React.FC<ReadingProgressBarProps> = ({
  containerRef,
  showBadge = false,
  label = 'Reading progress',
  className = '',
}) => {
  const scrollProgress = useMotionValue(0);
  const scaleX = useSpring(scrollProgress, {
    stiffness: 320,
    damping: 30,
    restDelta: 0.001,
  });

  const [percent, setPercent] = useState<number>(0);
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    let activeContainer: HTMLElement | Window = window;

    const getScrollProgress = (): number => {
      // 1. Explicit container ref if provided
      if (containerRef?.current) {
        const el = containerRef.current;
        const max = el.scrollHeight - el.clientHeight;
        if (max > 0) return el.scrollTop / max;
      }

      // 2. Active reading modal container if open
      const modalReadingEl = document.querySelector('[data-reading-content]') as HTMLElement | null;
      if (modalReadingEl && modalReadingEl.scrollHeight > modalReadingEl.clientHeight) {
        const max = modalReadingEl.scrollHeight - modalReadingEl.clientHeight;
        if (max > 0) return modalReadingEl.scrollTop / max;
      }

      // 3. Workspace main container (Layout's primary scrollable viewport)
      const mainEl = document.querySelector('main') as HTMLElement | null;
      if (mainEl && mainEl.scrollHeight > mainEl.clientHeight) {
        const max = mainEl.scrollHeight - mainEl.clientHeight;
        if (max > 0) return mainEl.scrollTop / max;
      }

      // 4. Fallback to window / document scroll
      const winMax = document.documentElement.scrollHeight - window.innerHeight;
      if (winMax > 0) {
        return window.scrollY / winMax;
      }

      return 0;
    };

    let rafId: number | null = null;
    let cachedMax = 0;
    let lastHeightCheck = 0;

    const triggerUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const now = performance.now();
        if (now - lastHeightCheck > 500 || cachedMax <= 0) {
          lastHeightCheck = now;
          // Calculate max scrollable distance
          const el = containerRef?.current || (document.querySelector('[data-reading-content]') as HTMLElement | null) || (document.querySelector('main') as HTMLElement | null);
          if (el && el.scrollHeight > el.clientHeight) {
            cachedMax = el.scrollHeight - el.clientHeight;
          } else {
            cachedMax = document.documentElement.scrollHeight - window.innerHeight;
          }
        }

        const el = containerRef?.current || (document.querySelector('[data-reading-content]') as HTMLElement | null) || (document.querySelector('main') as HTMLElement | null);
        const scrollTop = (el ? el.scrollTop : 0) || window.scrollY || 0;

        if (scrollTop <= 0 || cachedMax <= 0) {
          scrollProgress.set(0);
          setPercent(0);
          setIsVisible(false);
          return;
        }

        const current = Math.min(1, Math.max(0, scrollTop / cachedMax));
        scrollProgress.set(current);
        const roundedPercent = Math.round(current * 100);
        setPercent((prev) => (prev !== roundedPercent ? roundedPercent : prev));
        setIsVisible(current > 0.02);
      });
    };

    const handleResize = () => {
      cachedMax = 0;
      triggerUpdate();
    };

    // Attach listeners to all possible scroll targets
    const mainEl = document.querySelector('main');
    const modalReadingEl = document.querySelector('[data-reading-content]');

    if (containerRef?.current) {
      containerRef.current.addEventListener('scroll', triggerUpdate, { passive: true });
    }
    if (mainEl) {
      mainEl.addEventListener('scroll', triggerUpdate, { passive: true });
    }
    if (modalReadingEl) {
      modalReadingEl.addEventListener('scroll', triggerUpdate, { passive: true });
    }
    window.addEventListener('scroll', triggerUpdate, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      if (containerRef?.current) {
        containerRef.current.removeEventListener('scroll', triggerUpdate);
      }
      if (mainEl) {
        mainEl.removeEventListener('scroll', triggerUpdate);
      }
      if (modalReadingEl) {
        modalReadingEl.removeEventListener('scroll', triggerUpdate);
      }
      window.removeEventListener('scroll', triggerUpdate);
      window.removeEventListener('resize', handleResize);
    };
  }, [containerRef, scrollProgress]);

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-[70] pointer-events-none ${className}`}
      aria-label={`${label}: ${percent}%`}
      role="progressbar"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      {/* Background Track (Subtle Hairline) */}
      <div className="relative w-full h-[2.5px] bg-white/[0.04]">
        {/* Animated Progress Bar */}
        <motion.div
          className="absolute top-0 left-0 bottom-0 right-0 h-full bg-gradient-to-r from-[#F27D26] via-[#FFA25B] to-[#F27D26] origin-left"
          style={{
            scaleX,
            opacity: isVisible ? 1 : 0,
          }}
          transition={{ opacity: { duration: 0.25 } }}
        />

        {/* Delicate Head Glow Particle */}
        {isVisible && percent < 99 && (
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-[#FFA25B] rounded-full blur-[3px] pointer-events-none opacity-80"
            style={{
              left: `${percent}%`,
              transform: 'translate(-50%, -50%)',
            }}
          />
        )}
      </div>

      {/* Optional Minimalist Percentage Chip (Fades in during active scroll) */}
      {showBadge && isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="absolute top-2 right-4 sm:right-8 px-2.5 py-0.5 rounded-full bg-[#141414]/90 backdrop-blur-md border border-white/10 text-[10px] font-mono text-[#F27D26] shadow-lg pointer-events-auto flex items-center gap-1.5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26] animate-pulse" />
          <span>{percent}%</span>
        </motion.div>
      )}
    </div>
  );
};

export default ReadingProgressBar;
