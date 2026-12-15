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
    let cachedMaxScroll = 0;
    let lastHeightCheck = 0;

    const updateProgress = () => {
      const now = performance.now();
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;

      if (scrollTop <= 0) {
        scrollProgress.set(0);
        setIsVisible(false);
        return;
      }

      if (now - lastHeightCheck > 500 || cachedMaxScroll <= 0) {
        lastHeightCheck = now;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        cachedMaxScroll = max > 0 ? max : 1;
      }

      const progress = Math.min(1, Math.max(0, scrollTop / cachedMaxScroll));
      scrollProgress.set(progress);
      setIsVisible(progress > 0.005);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        updateProgress();
      });
    };

    const handleResize = () => {
      cachedMaxScroll = 0;
      handleScroll();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [scrollProgress, isReadingPage]);

  if (isReadingPage) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 h-[3px] pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <motion.div
        className="h-full bg-[#D9381E]"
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
