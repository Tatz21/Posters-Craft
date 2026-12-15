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

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 900, damping: 45 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 45 });

  const ringX = useSpring(mouseX, { stiffness: 280, damping: 28 });
  const ringY = useSpring(mouseY, { stiffness: 280, damping: 28 });

  useEffect(() => {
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
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setCursorState('default');
        setHoverLabel('');
        return;
      }

      const cardEl = target.closest(
        '.paper-sheet, .service-card, [data-cursor="card"], [data-cursor="view"], article, .interactive-card'
      );
      if (cardEl) {
        setCursorState('card');
        setHoverLabel(cardEl.getAttribute('data-cursor-label') || 'VIEW');
        return;
      }

      const textEl = target.closest('input, textarea');
      if (textEl) {
        setCursorState('text');
        setHoverLabel('');
        return;
      }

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
    const handleMouseEnter = () => setIsVisible(true);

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
  }, [mouseX, mouseY]);

  if (!isEnabled) return null;

  const isCard = cursorState === 'card';
  const isPointer = cursorState === 'pointer';
  const isText = cursorState === 'text';

  const ringSize = isCard ? 64 : isPointer ? 42 : isText ? 22 : 26;
  const accent = isLight ? '217, 56, 30' : '232, 74, 47';

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden transition-opacity duration-200"
      style={{ opacity: isVisible ? 1 : 0 }}
      aria-hidden="true"
    >
      {/* Outer Precision Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-colors duration-200"
        style={{
          x: ringX,
          y: ringY,
          width: ringSize,
          height: ringSize,
          borderColor: isCard
            ? `rgba(${accent}, 0.95)`
            : isPointer
            ? `rgba(${accent}, 0.8)`
            : isText
            ? isLight
              ? 'rgba(20, 19, 17, 0.45)'
              : 'rgba(246, 243, 236, 0.45)'
            : isLight
            ? 'rgba(20, 19, 17, 0.25)'
            : 'rgba(246, 243, 236, 0.28)',
          borderWidth: isCard ? '1.5px' : '1px',
          backgroundColor: isCard
            ? isLight
              ? 'rgba(255, 255, 255, 0.92)'
              : 'rgba(31, 29, 26, 0.9)'
            : isPointer
            ? `rgba(${accent}, 0.1)`
            : 'transparent',
          boxShadow: isCard
            ? isLight
              ? '0 8px 24px -6px rgba(20, 19, 17, 0.14)'
              : '0 8px 24px -6px rgba(0, 0, 0, 0.5)'
            : 'none',
          backdropFilter: isCard ? 'blur(4px)' : 'none',
        }}
        animate={{
          scale: isPressed ? 0.85 : 1,
        }}
        transition={{
          width: { duration: 0.18, ease: 'easeOut' },
          height: { duration: 0.18, ease: 'easeOut' },
          scale: { duration: 0.1, ease: 'easeOut' },
        }}
      >
        {isCard && hoverLabel && (
          <span
            className="text-[9px] font-mono font-semibold tracking-[0.18em] uppercase select-none"
            style={{ color: isLight ? '#D9381E' : '#E84A2F' }}
          >
            {hoverLabel}
          </span>
        )}
      </motion.div>

      {/* Central Precision Dot */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2"
        style={{
          x: dotX,
          y: dotY,
          backgroundColor: isLight ? '#D9381E' : '#E84A2F',
          width: isCard ? 0 : isPointer ? 6 : isText ? 2 : 5,
          height: isCard ? 0 : isPointer ? 6 : isText ? 16 : 5,
          borderRadius: isText ? '1px' : '9999px',
        }}
        animate={{
          scale: isPressed ? 1.4 : isPointer ? 0.85 : 1,
          opacity: isCard ? 0 : isPointer ? 0.85 : 1,
        }}
        transition={{
          duration: 0.14,
          ease: 'easeOut',
        }}
      />
    </div>
  );
};

export default CustomCursor;
