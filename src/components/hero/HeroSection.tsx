import React, { useState, useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import { Link } from '../../lib/router';
import { ROUTES } from '../../lib/links';
import { siteConfig } from '../../config/site';
import {
  ArrowRight,
  Code2,
  Terminal,
  CheckCircle2,
  Sparkles,
  Layers,
  Laptop,
  Tablet,
  Smartphone,
  Play,
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const [activeDevice, setActiveDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // ---------------------------------------------------------------------------
  // Parallax Scroll Tracking: Measures vertical scroll progress over the hero
  // Uses window scroll without target ref to avoid forced reflow (getBoundingClientRect) on mount
  // ---------------------------------------------------------------------------
  const { scrollY } = useScroll();
  const scrollYProgress = useTransform(scrollY, [0, 800], [0, 1]);

  // ---------------------------------------------------------------------------
  // Pointer Parallax Tracking: Normalized coordinates (-1 to 1) for desktop hover
  // ---------------------------------------------------------------------------
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for fluid, physics-based mouse tracking
  const springConfig = { damping: 28, stiffness: 120 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const rectCacheRef = React.useRef<{ left: number; top: number; width: number; height: number } | null>(null);

  const handleMouseEnter = () => {
    if (containerRef.current) {
      const r = containerRef.current.getBoundingClientRect();
      rectCacheRef.current = { left: r.left, top: r.top, width: r.width, height: r.height };
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;
    let rect = rectCacheRef.current;
    if (!rect) {
      const r = containerRef.current?.getBoundingClientRect();
      if (!r) return;
      rect = { left: r.left, top: r.top, width: r.width, height: r.height };
      rectCacheRef.current = rect;
    }
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    rectCacheRef.current = null;
    mouseX.set(0);
    mouseY.set(0);
  };

  // ---------------------------------------------------------------------------
  // Multi-tier Parallax Transforms
  // ---------------------------------------------------------------------------
  // Layer 1: Background Grid (moves gently with scroll and mouse)
  const gridScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const gridMouseX = useTransform(smoothMouseX, [-1, 1], ['-14px', '14px']);
  const gridMouseY = useTransform(smoothMouseY, [-1, 1], ['-10px', '10px']);

  // Layer 2: Primary Amber Glowing Atmospheric Orb (#F27D26)
  const primaryGlowScrollY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const primaryGlowScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const primaryGlowMouseX = useTransform(smoothMouseX, [-1, 1], [-45, 45]);
  const primaryGlowMouseY = useTransform(smoothMouseY, [-1, 1], [-35, 35]);

  // Layer 3: Secondary Cool Ambient Glow (Upper Right - counter movement)
  const secondaryGlowScrollY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const secondaryGlowMouseX = useTransform(smoothMouseX, [-1, 1], [40, -40]);
  const secondaryGlowMouseY = useTransform(smoothMouseY, [-1, 1], [30, -30]);

  // Layer 4: Tertiary Warm Accent Flare (Lower Left)
  const tertiaryGlowScrollY = useTransform(scrollYProgress, [0, 1], [0, 95]);
  const tertiaryGlowMouseX = useTransform(smoothMouseX, [-1, 1], [-25, 25]);
  const tertiaryGlowMouseY = useTransform(smoothMouseY, [-1, 1], [-20, 20]);

  // Layer 5: Precision Studio Crosshairs & Coordinates (Top Left)
  const floatReticle1Y = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const floatReticle1MouseX = useTransform(smoothMouseX, [-1, 1], [30, -30]);
  const floatReticle1MouseY = useTransform(smoothMouseY, [-1, 1], [20, -20]);

  // Layer 6: Floating Wireframe Aperture Concentric Rings (Top Right)
  const floatRingsY = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const floatRingsMouseX = useTransform(smoothMouseX, [-1, 1], [-30, 30]);
  const floatRingsMouseY = useTransform(smoothMouseY, [-1, 1], [-22, 22]);
  const floatRingsRotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  // Layer 7: Floating Studio Telemetry Badge (Bottom Left)
  const floatBadgeY = useTransform(scrollYProgress, [0, 1], [0, -85]);
  const floatBadgeMouseX = useTransform(smoothMouseX, [-1, 1], [22, -22]);
  const floatBadgeMouseY = useTransform(smoothMouseY, [-1, 1], [16, -16]);

  // Layer 8: Floating Atmospheric Depth Particles
  const particle1Y = useTransform(scrollYProgress, [0, 1], [0, -190]);
  const particle2Y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const particle3Y = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const particleMouseX = useTransform(smoothMouseX, [-1, 1], [35, -35]);
  const particleMouseY = useTransform(smoothMouseY, [-1, 1], [25, -25]);

  return (
    <section
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-white/10 bg-[#0A0A0A]"
    >
      {/* ========================================================================= */}
      {/* MOTION-BASED PARALLAX BACKGROUND LAYER                                    */}
      {/* Multi-tier depth: Grid, Radiant Orbs, Wireframe Rings, Precision Crosshairs */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
        {/* Layer 1: Parallax Tech Grid */}
        <motion.div
          style={{
            y: shouldReduceMotion ? 0 : gridScrollY,
            x: shouldReduceMotion ? 0 : gridMouseX,
            marginTop: shouldReduceMotion ? 0 : gridMouseY,
          }}
          className="hero-grid-pattern absolute -inset-x-12 -inset-y-20 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_15%,#000_65%,transparent_100%)] opacity-85"
        />

        {/* Layer 2: Primary Amber Glowing Atmospheric Orb (#F27D26) */}
        <motion.div
          style={{
            y: shouldReduceMotion ? 0 : primaryGlowScrollY,
            x: shouldReduceMotion ? 0 : primaryGlowMouseX,
            marginTop: shouldReduceMotion ? 0 : primaryGlowMouseY,
            scale: shouldReduceMotion ? 1 : primaryGlowScale,
          }}
          className="absolute -top-16 left-1/2 -translate-x-1/2 w-[650px] sm:w-[900px] h-[380px] bg-[#F27D26]/12 blur-[150px] rounded-full"
        />

        {/* Layer 3: Secondary Cool Ambient Glow (Upper Right - counter-motion) */}
        <motion.div
          style={{
            y: shouldReduceMotion ? 0 : secondaryGlowScrollY,
            x: shouldReduceMotion ? 0 : secondaryGlowMouseX,
            marginTop: shouldReduceMotion ? 0 : secondaryGlowMouseY,
          }}
          className="absolute top-28 -right-24 w-[480px] h-[340px] bg-white/[0.04] blur-[130px] rounded-full"
        />

        {/* Layer 4: Tertiary Warm Accent Flare (Lower Left) */}
        <motion.div
          style={{
            y: shouldReduceMotion ? 0 : tertiaryGlowScrollY,
            x: shouldReduceMotion ? 0 : tertiaryGlowMouseX,
            marginTop: shouldReduceMotion ? 0 : tertiaryGlowMouseY,
          }}
          className="absolute bottom-10 -left-20 w-[420px] h-[280px] bg-[#F27D26]/[0.06] blur-[120px] rounded-full"
        />

        {/* Layer 5: Precision Studio Crosshairs & Coordinates (Top Left) */}
        <motion.div
          style={{
            y: shouldReduceMotion ? 0 : floatReticle1Y,
            x: shouldReduceMotion ? 0 : floatReticle1MouseX,
            marginTop: shouldReduceMotion ? 0 : floatReticle1MouseY,
          }}
          className="absolute top-24 left-6 sm:left-14 hidden sm:flex items-center gap-2 font-mono text-[10px] text-white/25"
        >
          <span className="text-[#F27D26]/70 font-bold">+</span>
          <span className="tracking-widest">GRID // 22.57°N, 88.36°E</span>
        </motion.div>

        {/* Layer 6: Floating Wireframe Aperture Concentric Rings (Top Right) */}
        <motion.div
          style={{
            y: shouldReduceMotion ? 0 : floatRingsY,
            x: shouldReduceMotion ? 0 : floatRingsMouseX,
            marginTop: shouldReduceMotion ? 0 : floatRingsMouseY,
            rotate: shouldReduceMotion ? 0 : floatRingsRotate,
          }}
          className="absolute top-16 right-8 lg:right-28 hidden md:flex items-center justify-center opacity-30"
        >
          <div className="relative w-32 h-32 rounded-full border border-dashed border-white/15 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-[#F27D26]/80 animate-pulse" />
            </div>
            {/* Cardinal precision tick marks */}
            <span className="absolute top-0 w-1.5 h-0.5 bg-white/30" />
            <span className="absolute bottom-0 w-1.5 h-0.5 bg-white/30" />
            <span className="absolute left-0 w-0.5 h-1.5 bg-white/30" />
            <span className="absolute right-0 w-0.5 h-1.5 bg-white/30" />
          </div>
        </motion.div>

        {/* Layer 7: Floating Studio Telemetry Badge (Bottom Left) */}
        <motion.div
          style={{
            y: shouldReduceMotion ? 0 : floatBadgeY,
            x: shouldReduceMotion ? 0 : floatBadgeMouseX,
            marginTop: shouldReduceMotion ? 0 : floatBadgeMouseY,
          }}
          className="absolute bottom-12 left-8 sm:left-20 hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.02] border border-white/[0.08] backdrop-blur-xs font-mono text-[10px] text-white/30"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/70 animate-pulse" />
          <span className="tracking-wider">CORE_NODE // CCU_ONLINE</span>
        </motion.div>

        {/* Layer 8: Floating Atmospheric Depth Particles */}
        <motion.div
          style={{
            y: shouldReduceMotion ? 0 : particle1Y,
            x: shouldReduceMotion ? 0 : particleMouseX,
            marginTop: shouldReduceMotion ? 0 : particleMouseY,
          }}
          className="absolute top-1/3 left-1/4 w-1 h-1 rounded-full bg-[#F27D26]/70 blur-[0.5px]"
        />
        <motion.div
          style={{
            y: shouldReduceMotion ? 0 : particle2Y,
            x: shouldReduceMotion ? 0 : particleMouseX,
            marginTop: shouldReduceMotion ? 0 : particleMouseY,
          }}
          className="absolute top-2/3 right-1/3 w-1.5 h-1.5 rounded-full bg-white/40 blur-[0.5px]"
        />
        <motion.div
          style={{
            y: shouldReduceMotion ? 0 : particle3Y,
            x: shouldReduceMotion ? 0 : particleMouseX,
            marginTop: shouldReduceMotion ? 0 : particleMouseY,
          }}
          className="absolute top-1/2 right-1/4 w-1 h-1 rounded-full bg-[#E4E3E0]/50 blur-[0.5px]"
        />
      </div>

      {/* ========================================================================= */}
      {/* FOREGROUND CONTENT LAYER (Crisp, High-Contrast, Fully Interactive)        */}
      {/* ========================================================================= */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Eyebrow Tag */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mb-6">
          <p className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26] animate-pulse" />
            <span>Creative Studio &amp; Tech Lab</span>
          </p>

          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#141414] border border-white/10 text-white/50 text-[11px] font-mono">
            <Sparkles className="w-3 h-3 text-[#F27D26]" />
            <span>Since {siteConfig.sinceYear}</span>
          </span>
        </div>

        {/* Primary Hero Layout: Two Columns on Large Screens */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Column 1: Copy, H1 & Action Triggers */}
          <div className="lg:col-span-7 space-y-6 text-center sm:text-left">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tighter text-[#F5F5F0] leading-[1.08]">
              <span className="font-extrabold text-white">Web Development Agency in Kolkata</span> <br className="hidden sm:inline" />
              <span className="text-white/80 font-normal">&amp; Full-Service </span>
              <span className="font-serif italic font-normal text-[#F27D26]">Marketing Agency in Kolkata</span>
            </h1>

            <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-2xl font-normal">
              PostersCraft is a premier <strong className="text-white font-medium">web development agency in Kolkata</strong> and results-driven <strong className="text-white font-medium">marketing agency in Kolkata</strong>. As a leading <strong className="text-white font-medium">marketing agency</strong> and custom <strong className="text-white font-medium">web development</strong> company, we engineer high-performance web applications (React, Next.js, TypeScript), drive scalable SEO growth, and craft cinematic video campaigns.
            </p>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-3 py-2 max-w-lg">
              <div className="p-4 rounded-2xl bg-[#141414] border border-white/10">
                <div className="text-xl sm:text-2xl font-bold font-mono text-[#F5F5F0]">100+</div>
                <div className="text-[10px] uppercase tracking-wider text-white/50 mt-0.5">Verified Clients</div>
              </div>
              <div className="p-4 rounded-2xl bg-[#141414] border border-white/10">
                <div className="text-xl sm:text-2xl font-bold font-mono text-[#F27D26]">₹70L+</div>
                <div className="text-[10px] uppercase tracking-wider text-white/50 mt-0.5">Ad Spend Tested</div>
              </div>
              <div className="p-4 rounded-2xl bg-[#141414] border border-white/10">
                <div className="text-xl sm:text-2xl font-bold font-mono text-[#E4E3E0]">1,200</div>
                <div className="text-[10px] uppercase tracking-wider text-white/50 mt-0.5">Sq.Ft. Studio Floor</div>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <Link
                href={ROUTES.CONTACT}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest text-black bg-[#E4E3E0] hover:bg-white shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Start Project Brief</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href={ROUTES.PORTFOLIO}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest text-white/80 bg-transparent hover:bg-white/5 border border-white/20 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Layers className="w-4 h-4 text-[#F27D26]" />
                <span>Selected Works</span>
              </Link>
            </div>

            {/* Verified Trust Anchors */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-4 text-xs text-white/50">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#F27D26]" />
                100% Code &amp; IP Ownership
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#E4E3E0]" />
                Sub-Second Core Web Vitals
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-white/70" />
                Dedicated Post-Production Bay
              </span>
            </div>
          </div>

          {/* Column 2: Interactive IDE Studio Showcase */}
          <div className="lg:col-span-5">
            <div className="studio-ide-window rounded-2xl border border-white/10 bg-[#111111]/95 shadow-2xl overflow-hidden backdrop-blur-md">
              {/* Window Titlebar */}
              <div className="h-10 px-4 bg-[#0A0A0A] border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                </div>

                <div className="flex items-center gap-1.5 text-xs font-mono text-white/60">
                  <Terminal className="w-3.5 h-3.5 text-[#F27D26]" />
                  <span>PostersCraft_Studio.tsx</span>
                </div>

                {/* Device Switcher */}
                <div className="flex items-center space-x-1 bg-[#1A1A1A] rounded-lg p-0.5 border border-white/5">
                  <button
                    type="button"
                    onClick={() => setActiveDevice('desktop')}
                    aria-label="Desktop Preview Mode"
                    className={`p-1 rounded cursor-pointer ${activeDevice === 'desktop' ? 'bg-white/10 text-white' : 'text-white/40'}`}
                  >
                    <Laptop className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveDevice('tablet')}
                    aria-label="Tablet Preview Mode"
                    className={`p-1 rounded cursor-pointer ${activeDevice === 'tablet' ? 'bg-white/10 text-white' : 'text-white/40'}`}
                  >
                    <Tablet className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveDevice('mobile')}
                    aria-label="Mobile Preview Mode"
                    className={`p-1 rounded cursor-pointer ${activeDevice === 'mobile' ? 'bg-white/10 text-white' : 'text-white/40'}`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* IDE Code & Capabilities Panel */}
              <div className="p-5 font-mono text-xs space-y-4">
                <div className="text-white/40 flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-[#F27D26] font-semibold">// Live Studio Specs:</span>
                  <span className="text-white/40">Kolkata Node</span>
                </div>

                <div className="space-y-1.5 text-white/70">
                  <p>
                    <span className="text-[#F27D26]">const</span>{' '}
                    <span className="text-white font-semibold">studioConfig</span> = &#123;
                  </p>
                  <p className="pl-4">
                    <span className="text-white/40">foundingYear:</span>{' '}
                    <span className="text-[#E4E3E0]">2019</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-white/40">coreStack:</span> [
                    <span className="text-white">&apos;React 19&apos;</span>,{' '}
                    <span className="text-white">&apos;Next.js&apos;</span>,{' '}
                    <span className="text-white">&apos;Flutter&apos;</span>],
                  </p>
                  <p className="pl-4">
                    <span className="text-white/40">editingSuite:</span>{' '}
                    <span className="text-[#E4E3E0]">&apos;DaVinci Resolve Studio 4K&apos;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-white/40">managedAdSpend:</span>{' '}
                    <span className="text-[#F27D26]">&apos;₹70,00,000+&apos;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-white/40">studioFloor:</span>{' '}
                    <span className="text-white">&apos;1,200 sq.ft Baguiati&apos;</span>
                  </p>
                  <p>&#125;;</p>
                </div>

                {/* Simulated Terminal Command Box */}
                <div className="mt-4 p-3 rounded-xl bg-[#0A0A0A] border border-white/10 text-xs">
                  <div className="flex items-center gap-2 text-white/60 mb-1">
                    <span className="text-[#F27D26]">$</span>
                    <span>posterscraft deploy --optimize=all</span>
                  </div>
                  <div className="text-white/80 text-[11px] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F27D26]" />
                    <span>Build succeeded in 840ms. Zero layout shifts.</span>
                  </div>
                </div>

                {/* Quick Service Links */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <Link
                    href={ROUTES.WEB_DEV}
                    className="p-2.5 rounded-xl bg-[#1A1A1A] hover:bg-[#222222] border border-white/5 text-white/70 hover:text-white text-[11px] flex items-center justify-between transition-colors"
                  >
                    <span>Web Development</span>
                    <span className="text-[#F27D26] font-mono">→</span>
                  </Link>
                  <Link
                    href={ROUTES.VIDEO_EDITING}
                    className="p-2.5 rounded-xl bg-[#1A1A1A] hover:bg-[#222222] border border-white/5 text-white/70 hover:text-white text-[11px] flex items-center justify-between transition-colors"
                  >
                    <span>Video &amp; Reels</span>
                    <span className="text-[#F27D26] font-mono">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
