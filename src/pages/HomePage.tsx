import React from 'react';
import { motion } from 'framer-motion';
import { HeroSection } from '../components/hero/HeroSection';
import { ServicesGrid } from '../components/sections/ServicesGrid';
import { ProductsSection } from '../components/sections/ProductsSection';
import { TechStackCarousel } from '../components/sections/TechStackCarousel';
import { PortfolioSection } from '../components/sections/PortfolioSection';
import { Testimonials } from '../components/sections/Testimonials';
import { ClientsMarquee } from '../components/sections/ClientsMarquee';
import { ProjectBriefForm } from '../components/sections/ProjectBriefForm';
import { CTASection } from '../components/sections/CTASection';
import { Link } from '../lib/router';
import { ROUTES } from '../lib/links';
import { siteConfig } from '../config/site';
import {
  Camera,
  MapPin,
  Clock,
  ShieldCheck,
  Zap,
  ArrowRight,
  Code2,
  CheckCircle2,
} from 'lucide-react';

const sectionVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const HomePage: React.FC = () => {
  return (
    <div className="space-y-0 overflow-hidden">
      {/* 1. Hero Section (Immediate Entrance) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <HeroSection />
      </motion.div>

      {/* 2. Core Services Grid */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-70px' }}
        variants={sectionVariants}
      >
        <ServicesGrid limit={6} showCategoryFilter={false} />
      </motion.div>

      {/* 3. Our In-House Products & Software Showcase */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-70px' }}
        variants={sectionVariants}
      >
        <ProductsSection id="products" />
      </motion.div>

      {/* 4. Dedicated Studio Spotlight Banner */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-70px' }}
        variants={sectionVariants}
        className="py-16 bg-[#0E0E0E] border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-white/10 bg-[#141414] p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl text-center lg:text-left">
              <p className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em]">
                1,200 Sq.Ft. Baguiati Production Studio
              </p>
              <h2 className="text-2xl sm:text-4xl font-light text-[#F5F5F0] tracking-tight">
                Book Kolkata&apos;s Dedicated <span className="font-serif italic text-white">Creative &amp; Chroma Space</span>
              </h2>
              <p className="text-sm text-white/60 leading-relaxed">
                Equipped with motorized color paper backdrops, Godox &amp; Aputure continuous &amp; strobe lighting,
                acoustic green screen wall, client vanity, and an on-site technician.
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 text-xs text-white/40 font-mono">
                <span className="flex items-center gap-1.5 text-white/70">
                  <MapPin className="w-3.5 h-3.5 text-[#F27D26]" />
                  Baguiati Main Rd (near VIP Rd)
                </span>
                <span className="flex items-center gap-1.5 text-white/70">
                  <Clock className="w-3.5 h-3.5 text-[#F27D26]" />
                  Starts at ₹5,000 / Half-Day
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <Link
                href={ROUTES.STUDIO}
                className="px-6 py-3.5 rounded-full bg-[#E4E3E0] hover:bg-white text-black font-bold text-xs uppercase tracking-widest text-center shadow-lg transition-all"
              >
                Explore Studio &amp; Floorplan
              </Link>
              <Link
                href={ROUTES.STUDIO_BOOKING}
                className="px-6 py-3.5 rounded-full bg-[#1F1F1F] hover:bg-[#282828] text-white/80 hover:text-white font-bold text-xs uppercase tracking-wider text-center border border-white/10 transition-colors"
              >
                Instant Slot Reservation
              </Link>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 4. Tech Stack Architecture Carousel */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-70px' }}
        variants={sectionVariants}
      >
        <TechStackCarousel />
      </motion.div>

      {/* 5. Portfolio Deployments */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-70px' }}
        variants={sectionVariants}
      >
        <PortfolioSection limit={6} showSearch={false} />
      </motion.div>

      {/* 6. Testimonials - Carousel of Client Success Stories */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-70px' }}
        variants={sectionVariants}
      >
        <Testimonials id="testimonials" />
      </motion.div>

      {/* 7. Clients Network & Verified Case Outcomes */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-70px' }}
        variants={sectionVariants}
      >
        <ClientsMarquee />
      </motion.div>

      {/* 7. Interactive Project Brief Builder Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-70px' }}
        variants={sectionVariants}
        className="py-20 sm:py-28 bg-[#0A0A0A] border-b border-white/10"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectBriefForm />
        </div>
      </motion.section>

      {/* 8. Call To Action Footer Banner */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-70px' }}
        variants={sectionVariants}
      >
        <CTASection />
      </motion.div>
    </div>
  );
};
