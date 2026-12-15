import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from '../../lib/router';
import { ROUTES } from '../../lib/links';
import { siteConfig } from '../../config/site';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Clapperboard,
  TrendingUp,
  MapPin,
  Clock,
} from 'lucide-react';

type PillarKey = 'engineering' | 'studio' | 'growth';

const PILLARS: Record<
  PillarKey,
  {
    label: string;
    icon: React.FC<{ className?: string }>;
    headline: string;
    summary: string;
    deliverables: string[];
    startingAt: string;
    turnaround: string;
    ctaLabel: string;
    ctaHref: string;
    accentColor: string;
  }
> = {
  engineering: {
    label: 'Web & Apps',
    icon: Code2,
    headline: 'Production React, Next.js & Mobile Systems',
    summary:
      'Custom-architected web applications, SaaS platforms, and native-grade mobile apps built for speed, Core Web Vitals, and full source-code ownership.',
    deliverables: [
      'Custom React / Next.js & TypeScript architecture',
      'REST / GraphQL APIs, payments & CRM integrations',
      'Technical SEO, schema & sub-second load budgets',
    ],
    startingAt: '₹25,000',
    turnaround: '2–4 Weeks',
    ctaLabel: 'Explore Web Engineering',
    ctaHref: ROUTES.WEB_DEV,
    accentColor: '#1B4DFF',
  },
  studio: {
    label: 'Production Studio',
    icon: Clapperboard,
    headline: '1,200 Sq.Ft. Baguiati Creative & Chroma Floor',
    summary:
      'A dedicated shoot floor on Baguiati Main Rd near VIP Rd with motorized paper backdrops, Godox & Aputure lighting, acoustic green screen, and on-site crew.',
    deliverables: [
      'Motorized seamless paper backdrops & cyclorama',
      '4K commercial reels, product shoots & color grading',
      'Client vanity room & on-site lighting technician',
    ],
    startingAt: '₹5,000 / Half-Day',
    turnaround: 'Instant Booking',
    ctaLabel: 'Inspect Studio & Floorplan',
    ctaHref: ROUTES.STUDIO,
    accentColor: '#D9381E',
  },
  growth: {
    label: 'Growth & SEO',
    icon: TrendingUp,
    headline: 'Search Authority & Performance Acquisition',
    summary:
      'Full-funnel Google & Meta Ads management paired with programmatic local SEO across Kolkata and India—backed by ₹70L+ in managed ad spend.',
    deliverables: [
      'Technical & local SEO with JSON-LD structured data',
      'Meta & Google Ads creative testing & ROAS tracking',
      'Brand identity, packaging & conversion landing pages',
    ],
    startingAt: '₹15,000 / mo',
    turnaround: '7-Day Launch',
    ctaLabel: 'Explore SEO & Growth',
    ctaHref: ROUTES.SEO_MARKETING,
    accentColor: '#177245',
  },
};

export const HeroSection: React.FC = () => {
  const [activePillar, setActivePillar] = useState<PillarKey>('engineering');
  const current = PILLARS[activePillar];
  const ActiveIcon = current.icon;

  return (
    <section
      aria-label="PostersCraft Studio Overview"
      className="bg-transparent border-b border-[var(--border-color)] pt-10 pb-14 sm:pt-16 sm:pb-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Masthead Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 7 Cols: Thesis Statement & Primary Actions */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-[#141311] leading-[1.04] tracking-[-0.03em] text-balance">
              Web Development, Film &amp;{' '}
              <span className="font-serif italic font-normal text-[#D9381E]">
                Marketing Agency
              </span>{' '}
              in Kolkata.
            </h1>

            <p className="text-base sm:text-lg text-[#524E46] leading-relaxed max-w-2xl">
              PostersCraft is a full-spectrum digital engineering and media production studio in
              Kolkata. From custom React platforms and mobile apps to 4K shoots in our 1,200 sq.ft.
              Baguiati studio, we ship work built to convert.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={ROUTES.CONTACT}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#D9381E] hover:bg-[#B82B14] text-[#F6F3EC] text-sm font-semibold transition-colors"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href={ROUTES.STUDIO}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-white hover:bg-[#EDE8DC] border border-[#D8D2C5] text-[#141311] text-sm font-semibold transition-colors"
              >
                <span>Book Baguiati Studio</span>
              </Link>

              <Link
                href={ROUTES.PORTFOLIO}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#524E46] hover:text-[#D9381E] underline transition-colors"
              >
                View Selected Work
              </Link>
            </div>

            {/* Physical Studio Coordinates Strip */}
            <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#736D63] border-t border-[#D8D2C5]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#D9381E]" />
                Madhyamgram HQ &amp; Baguiati Studio, Kolkata
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#D9381E]" />
                Mon–Sat · 10:00 – 20:00 IST
              </span>
            </div>
          </div>

          {/* Right 5 Cols: Interactive Studio Capability Specimen */}
          <div className="lg:col-span-5">
            <div className="paper-sheet overflow-hidden">
              {/* Specimen Switcher Tabs */}
              <div
                role="tablist"
                aria-label="Studio Disciplines"
                className="grid grid-cols-3 border-b border-[#D8D2C5] bg-[#EDE8DC]/60"
              >
                {(Object.keys(PILLARS) as PillarKey[]).map((key) => {
                  const item = PILLARS[key];
                  const Icon = item.icon;
                  const isActive = activePillar === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActivePillar(key)}
                      className={`py-3 px-2.5 text-xs font-semibold flex items-center justify-center gap-1.5 border-b-2 transition-colors ${
                        isActive
                          ? 'bg-white text-[#141311] border-[#D9381E]'
                          : 'text-[#524E46] hover:text-[#141311] border-transparent'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Specimen Body */}
              <div className="p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePillar}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-5"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center text-[#F6F3EC] flex-shrink-0"
                        style={{ backgroundColor: current.accentColor }}
                      >
                        <ActiveIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="font-display text-lg font-bold text-[#141311] leading-snug">
                          {current.headline}
                        </h2>
                      </div>
                    </div>

                    <p className="text-sm text-[#524E46] leading-relaxed">{current.summary}</p>

                    <ul className="space-y-2.5 pt-1">
                      {current.deliverables.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#141311]">
                          <CheckCircle2 className="w-4 h-4 text-[#D9381E] flex-shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Pricing & Turnaround Ledger */}
                    <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#E6E0D3]">
                      <div>
                        <div className="text-[11px] font-mono uppercase tracking-wider text-[#736D63]">
                          Starting At
                        </div>
                        <div className="text-base font-display font-bold text-[#141311] tabular-nums mt-0.5">
                          {current.startingAt}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] font-mono uppercase tracking-wider text-[#736D63]">
                          Turnaround
                        </div>
                        <div className="text-base font-display font-bold text-[#141311] tabular-nums mt-0.5">
                          {current.turnaround}
                        </div>
                      </div>
                    </div>

                    <Link
                      href={current.ctaHref}
                      className="w-full py-3 px-4 rounded-lg bg-[#141311] hover:bg-[#D9381E] text-[#F6F3EC] text-xs font-semibold flex items-center justify-between transition-colors"
                    >
                      <span>{current.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Studio Proof Ledger */}
        <div className="mt-12 pt-8 border-t border-[#D8D2C5] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {siteConfig.metrics.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="font-display text-2xl sm:text-[1.65rem] font-bold text-[#141311] tabular-nums leading-none">
                {metric.value}
              </div>
              <div className="text-xs text-[#524E46] font-medium">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
