import React, { useState } from 'react';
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

  return (
    <section className="relative overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-white/10 bg-[#0A0A0A]">
      {/* Background Subtle Grid & Elegant Ambient Glow */}
      <div className="hero-grid-pattern absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#F27D26]/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-40 right-10 w-[450px] h-[300px] bg-white/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tighter text-[#F5F5F0] leading-[1.05]">
              We Engineer <br className="hidden sm:inline" />
              <span className="font-serif italic font-normal text-white">Visual Identities</span> <br />
              <span className="font-extrabold">&amp; High-Performance Web.</span>
            </h1>

            <p className="text-sm sm:text-base text-white/65 leading-relaxed max-w-2xl font-normal">
              PostersCraft is a creative technology and production studio in Kolkata. We blend
              modern software engineering (React, Next.js, Flutter) with cinema-grade video editing,
              high-converting paid media, and complete brand identity design.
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
                className="w-full sm:w-auto px-7 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest text-black bg-[#E4E3E0] hover:bg-white shadow-xl transition-all flex items-center justify-center gap-2"
              >
                <span>Start Project Brief</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href={ROUTES.PORTFOLIO}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest text-white/80 bg-transparent hover:bg-white/5 border border-white/20 transition-colors flex items-center justify-center gap-2"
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
                    className={`p-1 rounded ${activeDevice === 'desktop' ? 'bg-white/10 text-white' : 'text-white/40'}`}
                  >
                    <Laptop className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveDevice('tablet')}
                    aria-label="Tablet Preview Mode"
                    className={`p-1 rounded ${activeDevice === 'tablet' ? 'bg-white/10 text-white' : 'text-white/40'}`}
                  >
                    <Tablet className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveDevice('mobile')}
                    aria-label="Mobile Preview Mode"
                    className={`p-1 rounded ${activeDevice === 'mobile' ? 'bg-white/10 text-white' : 'text-white/40'}`}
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
