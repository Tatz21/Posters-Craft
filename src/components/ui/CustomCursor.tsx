import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useTheme } from '../../lib/theme';

export type CursorState = 'default' | 'pointer' | 'card' | 'text';

export const CustomCursor: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [isEnabled, setIsEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [cursorState, setCursorState] = useState<CursorState>('default');
  const [isPressed, setIsPressed] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string>('');

  // Raw mouse coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Fast pinpoint follower for central dot
  const dotX = useSpring(mouseX, { stiffness: 900, damping: 45 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 45 });

  // Elastic trailing follower for ambient studio aura ring
  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28 });

  useEffect(() => {
    // Only enable for desktop / mouse devices with fine pointer
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(pointer: fine)');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!mediaQuery.matches || prefersReducedMotion.matches) {
      setIsEnabled(false);
      return;
    }

    setIsEnabled(true);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setCursorState('default');
        setHoverLabel('');
        return;
      }

      // Check for Card / Service Card / Media
      const cardEl = target.closest(
        '.service-card, [data-cursor="card"], [data-cursor="view"], article, .interactive-card'
      );
      if (cardEl) {
        setCursorState('card');
        const customLabel = cardEl.getAttribute('data-cursor-label') || 'VIEW';
        setHoverLabel(customLabel);
        return;
      }

      // Check for Text input
      const textEl = target.closest('input, textarea');
      if (textEl) {
        setCursorState('text');
        setHoverLabel('');
        return;
      }

      // Check for Interactive button/link
      const interactiveEl = target.closest(
        'a, button, [role="button"], label, select, .cursor-pointer, [data-interactive="true"]'
      );
      if (interactiveEl) {
        setCursorState('pointer');
        setHoverLabel('');
        return;
      }

      setCursorState('default');
      setHoverLabel('');
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);

    const handleMouseLeave = () => {
      setIsVisible(false);
      setCursorState('default');
      setHoverLabel('');
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isEnabled) return null;

  const isCard = cursorState === 'card';
  const isPointer = cursorState === 'pointer';
  const isText = cursorState === 'text';

  const ringSize = isCard ? 68 : isPointer ? 46 : isText ? 24 : 26;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden transition-opacity duration-300"
      style={{ opacity: isVisible ? 1 : 0 }}
      aria-hidden="true"
    >
      {/* Outer Minimalist Trailing Studio Ring / Halo */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-colors duration-200"
        style={{
          x: ringX,
          y: ringY,
          width: ringSize,
          height: ringSize,
          borderColor: isCard
            ? 'rgba(242, 125, 38, 0.9)'
            : isPointer
            ? 'rgba(242, 125, 38, 0.75)'
            : isText
            ? isLight
              ? 'rgba(0, 0, 0, 0.4)'
              : 'rgba(255, 255, 255, 0.4)'
            : 'rgba(242, 125, 38, 0.35)',
          borderWidth: isCard ? '1.5px' : '1px',
          backgroundColor: isCard
            ? isLight
              ? 'rgba(255, 255, 255, 0.92)'
              : 'rgba(18, 18, 18, 0.85)'
            : isPointer
            ? 'rgba(242, 125, 38, 0.12)'
            : 'transparent',
          boxShadow: isCard
            ? isLight
              ? '0 4px 20px rgba(0, 0, 0, 0.1), 0 0 15px rgba(242, 125, 38, 0.3)'
              : '0 0 25px rgba(242, 125, 38, 0.45), inset 0 0 10px rgba(242, 125, 38, 0.2)'
            : isPointer
            ? '0 0 18px rgba(242, 125, 38, 0.35)'
            : '0 0 6px rgba(242, 125, 38, 0.15)',
          backdropFilter: isCard ? 'blur(4px)' : 'none',
        }}
        animate={{
          scale: isPressed ? 0.82 : 1,
        }}
        transition={{
          width: { duration: 0.2, ease: 'easeOut' },
          height: { duration: 0.2, ease: 'easeOut' },
          scale: { duration: 0.1, ease: 'easeOut' },
        }}
      >
        {isCard && hoverLabel && (
          <span className="text-[9px] font-mono font-bold tracking-[0.2em] text-[#F27D26] uppercase select-none animate-in zoom-in-75 duration-150">
            {hoverLabel}
          </span>
        )}
      </motion.div>

      {/* Central Precision Pinpoint Dot */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 bg-[#F27D26] shadow-[0_0_8px_#F27D26]"
        style={{
          x: dotX,
          y: dotY,
          width: isCard ? 0 : isPointer ? 6 : isText ? 2 : 5,
          height: isCard ? 0 : isPointer ? 6 : isText ? 16 : 5,
          borderRadius: isText ? '1px' : '9999px',
        }}
        animate={{
          scale: isPressed ? 1.4 : isPointer ? 0.85 : 1,
          opacity: isCard ? 0 : isPointer ? 0.8 : 1,
        }}
        transition={{
          duration: 0.15,
          ease: 'easeOut',
        }}
      />
    </div>
  );
};

export default CustomCursor;
