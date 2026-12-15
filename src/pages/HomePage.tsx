import React, { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { HeroSection } from '../components/hero/HeroSection';
import { ServicesGrid } from '../components/sections/ServicesGrid';
import { Link } from '../lib/router';
import { ROUTES } from '../lib/links';
import { MapPin, Clock, ArrowRight } from 'lucide-react';

const ProductsSection = lazy(() =>
  import('../components/sections/ProductsSection').then((m) => ({ default: m.ProductsSection }))
);
const TechStackCarousel = lazy(() =>
  import('../components/sections/TechStackCarousel').then((m) => ({ default: m.TechStackCarousel }))
);
const PortfolioSection = lazy(() =>
  import('../components/sections/PortfolioSection').then((m) => ({ default: m.PortfolioSection }))
);
const Testimonials = lazy(() =>
  import('../components/sections/Testimonials').then((m) => ({ default: m.Testimonials }))
);
const ClientsMarquee = lazy(() =>
  import('../components/sections/ClientsMarquee').then((m) => ({ default: m.ClientsMarquee }))
);
const ProjectBriefForm = lazy(() =>
  import('../components/sections/ProjectBriefForm').then((m) => ({ default: m.ProjectBriefForm }))
);
const CTASection = lazy(() =>
  import('../components/sections/CTASection').then((m) => ({ default: m.CTASection }))
);

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export const HomePage: React.FC = () => {
  return (
    <div className="space-y-0 overflow-hidden">
      {/* 1. Editorial Masthead Hero & Live Studio Specimen */}
      <HeroSection />

      {/* 2. Core Services Grid */}
      <ServicesGrid limit={6} showCategoryFilter={false} />

      {/* 3. In-House Products & Software Showcase */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={sectionVariants}
      >
        <Suspense fallback={<div className="min-h-[640px] bg-[#EDE8DC] border-b border-[#D8D2C5]" />}>
          <ProductsSection id="products" />
        </Suspense>
      </motion.div>

      {/* 4. Darkroom Slate Contrast Band: Baguiati 1,200 Sq.Ft. Production Studio */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={sectionVariants}
        className="py-16 sm:py-20 bg-[#171614] text-[#F6F3EC] border-b border-[#2D2A26]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/15 bg-[#211F1C] p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#F6F3EC] tracking-tight leading-tight">
                Book Kolkata&apos;s 1,200 Sq.Ft.{' '}
                <span className="font-serif italic font-normal text-[#D9381E]">
                  Creative &amp; Chroma Space
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#BEB8AA] leading-relaxed">
                Equipped with motorized seamless paper backdrops, Godox &amp; Aputure continuous and
                strobe lighting, acoustic green screen wall, client vanity, and an on-site
                technician.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs text-[#BEB8AA] font-mono">
                <span className="flex items-center gap-1.5 text-[#F6F3EC]">
                  <MapPin className="w-3.5 h-3.5 text-[#D9381E]" />
                  Baguiati Main Rd (near VIP Rd)
                </span>
                <span className="flex items-center gap-1.5 text-[#F6F3EC] tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-[#D9381E]" />
                  Starts at ₹5,000 / Half-Day
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto flex-shrink-0">
              <Link
                href={ROUTES.STUDIO}
                className="px-6 py-3.5 rounded-lg bg-[#D9381E] hover:bg-[#B82B14] text-[#F6F3EC] font-semibold text-sm text-center inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Explore Studio &amp; Floorplan</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={ROUTES.STUDIO_BOOKING}
                className="px-6 py-3.5 rounded-lg bg-transparent hover:bg-white/10 text-[#F6F3EC] font-semibold text-sm text-center border border-white/20 transition-colors"
              >
                Book Shoot Slot
              </Link>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 5. Selected Portfolio Showcase */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={sectionVariants}
      >
        <Suspense fallback={<div className="min-h-[600px] bg-[#F6F3EC]" />}>
          <PortfolioSection limit={6} showSearch={false} />
        </Suspense>
      </motion.div>

      {/* 6. Engineering & Creative Tech Stack Carousel */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={sectionVariants}
      >
        <Suspense fallback={<div className="min-h-[320px] bg-[#EDE8DC]" />}>
          <TechStackCarousel />
        </Suspense>
      </motion.div>

      {/* 7. Client Brands & Interactive Marquee */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={sectionVariants}
      >
        <Suspense fallback={<div className="min-h-[360px] bg-[#F6F3EC]" />}>
          <ClientsMarquee />
        </Suspense>
      </motion.div>

      {/* 8. Client Testimonials */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={sectionVariants}
      >
        <Suspense fallback={<div className="min-h-[420px] bg-[#EDE8DC]" />}>
          <Testimonials />
        </Suspense>
      </motion.div>

      {/* 9. Interactive Project Brief Intake */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={sectionVariants}
      >
        <Suspense fallback={<div className="min-h-[480px] bg-[#F6F3EC]" />}>
          <ProjectBriefForm />
        </Suspense>
      </motion.div>

      {/* 10. Final Consultation CTA */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={sectionVariants}
      >
        <Suspense fallback={<div className="min-h-[280px] bg-[#171614]" />}>
          <CTASection />
        </Suspense>
      </motion.div>
    </div>
  );
};
