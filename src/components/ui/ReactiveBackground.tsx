import React, { useEffect, useRef } from 'react';
import { useTheme } from '../../lib/theme';

export const ReactiveBackground: React.FC = () => {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let animId = 0;
    let isHidden = document.hidden;

    // Smoothed pointer state (starts at gentle upper-center focal point)
    const target = { x: width * 0.55, y: height * 0.32, active: false };
    const current = { x: width * 0.55, y: height * 0.32 };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const handlePointerMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      target.active = true;
    };

    const handlePointerLeave = () => {
      target.active = false;
    };

    const handleVisibility = () => {
      isHidden = document.hidden;
      if (!isHidden && !animId && !prefersReducedMotion) {
        animId = window.requestAnimationFrame(render);
      }
    };

    const spacing = 36;
    const influenceRadius = 220;

    const render = (time: number) => {
      if (isHidden) {
        animId = 0;
        return;
      }

      const t = time * 0.0005;

      // Gentle autonomous drift when pointer is idle or on touch
      if (!target.active || !isFinePointer) {
        target.x = width * 0.5 + Math.cos(t * 0.7) * (width * 0.16);
        target.y = height * 0.36 + Math.sin(t * 0.5) * (height * 0.12);
      }

      // Soothing heavily-damped lerp
      current.x += (target.x - current.x) * 0.045;
      current.y += (target.y - current.y) * 0.045;

      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';

      // 1. Primary soothing radial wash following pointer
      const primaryGrad = ctx.createRadialGradient(
        current.x,
        current.y,
        0,
        current.x,
        current.y,
        Math.max(width, height) * 0.42
      );
      if (isDark) {
        primaryGrad.addColorStop(0, 'rgba(232, 74, 47, 0.095)');
        primaryGrad.addColorStop(0.45, 'rgba(196, 122, 28, 0.04)');
        primaryGrad.addColorStop(1, 'rgba(18, 17, 16, 0)');
      } else {
        primaryGrad.addColorStop(0, 'rgba(217, 56, 30, 0.07)');
        primaryGrad.addColorStop(0.45, 'rgba(196, 122, 28, 0.04)');
        primaryGrad.addColorStop(1, 'rgba(246, 243, 236, 0)');
      }
      ctx.fillStyle = primaryGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Counter-balanced secondary cool wash for depth
      const secX = width - current.x * 0.65;
      const secY = height * 0.75 - current.y * 0.25;
      const secondaryGrad = ctx.createRadialGradient(
        secX,
        secY,
        0,
        secX,
        secY,
        Math.max(width, height) * 0.36
      );
      if (isDark) {
        secondaryGrad.addColorStop(0, 'rgba(76, 118, 255, 0.05)');
        secondaryGrad.addColorStop(1, 'rgba(18, 17, 16, 0)');
      } else {
        secondaryGrad.addColorStop(0, 'rgba(27, 77, 255, 0.035)');
        secondaryGrad.addColorStop(1, 'rgba(246, 243, 236, 0)');
      }
      ctx.fillStyle = secondaryGrad;
      ctx.fillRect(0, 0, width, height);

      // 3. Calm reactive architectural dot-matrix
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width % spacing) * 0.5;
      const offsetY = (height % spacing) * 0.5;

      for (let r = 0; r < rows; r++) {
        const baseY = offsetY + r * spacing;
        for (let c = 0; c < cols; c++) {
          const baseX = offsetX + c * spacing;
          const dx = baseX - current.x;
          const dy = baseY - current.y;
          const distSq = dx * dx + dy * dy;

          // Subtle breathing wave across the field
          const wave = Math.sin(t * 1.4 + c * 0.35 + r * 0.35) * 0.5 + 0.5;

          if (distSq < influenceRadius * influenceRadius) {
            const dist = Math.sqrt(distSq);
            const factor = 1 - dist / influenceRadius;
            const smooth = factor * factor * (3 - 2 * factor);

            // Gentle radial displacement away from cursor
            const push = smooth * 5;
            const px = baseX + (dist > 0.1 ? (dx / dist) * push : 0);
            const py = baseY + (dist > 0.1 ? (dy / dist) * push : 0);
            const radius = 1.05 + smooth * 1.35;

            ctx.fillStyle = isDark
              ? `rgba(232, 74, 47, ${0.14 + smooth * 0.34})`
              : `rgba(217, 56, 30, ${0.1 + smooth * 0.28})`;

            ctx.beginPath();
            ctx.arc(px, py, radius, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = isDark
              ? `rgba(246, 243, 236, ${0.045 + wave * 0.04})`
              : `rgba(20, 19, 17, ${0.055 + wave * 0.045})`;

            ctx.beginPath();
            ctx.arc(baseX, baseY, 0.95, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      if (!prefersReducedMotion) {
        animId = window.requestAnimationFrame(render);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibility);

    animId = window.requestAnimationFrame(render);

    return () => {
      if (animId) window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};

export default ReactiveBackground;
