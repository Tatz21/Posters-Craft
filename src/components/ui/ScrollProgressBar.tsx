import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import { useRouter } from '../../lib/router';
import { servicesData } from '../../content/services';

export const ScrollProgressBar: React.FC = () => {
  const { currentPath } = useRouter();
  const isReadingPage =
    currentPath === '/blog' ||
    currentPath.startsWith('/blog/') ||
    currentPath.startsWith('/services/') ||
    servicesData.some((s) => `/${s.slug}` === currentPath);

  const scrollProgress = useMotionValue(0);
  const scaleX = useSpring(scrollProgress, {
    stiffness: 400,
    damping: 38,
    restDelta: 0.001,
  });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isReadingPage) return;

    let rafId: number | null = null;
    const updateProgress = () => {
      const mainEl = document.querySelector('main');
      let progress = 0;

      if (mainEl && mainEl.scrollHeight > mainEl.clientHeight) {
        const maxScroll = mainEl.scrollHeight - mainEl.clientHeight;
        if (maxScroll > 0) {
          progress = mainEl.scrollTop / maxScroll;
        }
      }

      const windowMax = document.documentElement.scrollHeight - window.innerHeight;
      if (windowMax > 0) {
        const windowProgress = window.scrollY / windowMax;
        progress = Math.max(progress, windowProgress);
      }

      const clamped = Math.min(1, Math.max(0, progress));
      scrollProgress.set(clamped);
      setIsVisible((prev) => {
        const next = clamped > 0.005;
        return prev !== next ? next : prev;
      });
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        updateProgress();
      });
    };

    const mainEl = document.querySelector('main');
    if (mainEl) {
      mainEl.addEventListener('scroll', handleScroll, { passive: true });
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    // Initial check
    handleScroll();

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      if (mainEl) {
        mainEl.removeEventListener('scroll', handleScroll);
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [scrollProgress, isReadingPage]);

  if (isReadingPage) {
    return null;
  }

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 h-[3px] pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <motion.div
        className="h-full bg-gradient-to-r from-[#F27D26] via-[#ff914d] to-[#F27D26] shadow-[0_0_10px_rgba(242,125,38,0.8)]"
        style={{
          scaleX,
          transformOrigin: '0%',
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ opacity: { duration: 0.2 } }}
      />
    </div>
  );
};

export default ScrollProgressBar;
