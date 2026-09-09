import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { servicesData } from '../../content/services';
import { Link } from '../../lib/router';
import { getServiceRoute } from '../../lib/links';
import { GradientCard } from '../ui/gradient-card';
import {
  Globe,
  Smartphone,
  TrendingUp,
  Palette,
  Clapperboard,
  Sparkles,
  Shapes,
  Share2,
  Calendar,
  Camera,
  ArrowRight,
  Clock,
  IndianRupee,
} from 'lucide-react';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Globe,
  Smartphone,
  TrendingUp,
  Palette,
  Clapperboard,
  Sparkles,
  Shapes,
  Share2,
  Calendar,
  Camera,
};

interface ServicesGridProps {
  limit?: number;
  showCategoryFilter?: boolean;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ limit, showCategoryFilter = true }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Engineering', 'Growth', 'Creative', 'Video', 'Production', 'Studio'];

  const filteredServices = servicesData.filter((service) => {
    if (selectedCategory === 'All') return true;
    return service.category === selectedCategory;
  });

  const displayedServices = limit ? filteredServices.slice(0, limit) : filteredServices;

  return (
    <section id="services-section" className="py-16 sm:py-24 bg-[#0A0A0A] border-b border-white/10 relative transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <p className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] mb-2.5">
            Capabilities &amp; Disciplines
          </p>
          <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-[#F5F5F0]">
            Web Development &amp; <span className="font-serif italic text-white">Marketing Agency Capabilities</span>
          </h2>
          <p className="mt-3.5 text-xs sm:text-sm text-white/60 leading-relaxed max-w-2xl mx-auto">
            As a top-rated <strong className="text-white/80 font-normal">web development agency in Kolkata</strong> and full-service <strong className="text-white/80 font-normal">marketing agency in Kolkata</strong>, our studio delivers custom <strong className="text-white/80 font-normal">web development</strong>, mobile apps, and growth-focused <strong className="text-white/80 font-normal">marketing agency</strong> campaigns with proven ROI.
          </p>
        </div>

        {/* Category Filter Pills: Responsive and touch-friendly */}
        {showCategoryFilter && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#E4E3E0] text-black shadow-md scale-105'
                    : 'bg-[#141414] text-white/65 hover:text-white hover:bg-[#1C1C1C] border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Boxed Capabilities Grid Using GradientCard with Framer Motion Reveal-on-Scroll */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.07,
                delayChildren: 0.05,
              },
            },
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {displayedServices.map((service) => {
            const Icon = iconMap[service.iconName] || Globe;
            const route = getServiceRoute(service.slug);

            return (
              <motion.div
                key={service.slug}
                variants={{
                  hidden: { opacity: 0, y: 28, scale: 0.98 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      type: 'spring',
                      stiffness: 280,
                      damping: 24,
                    },
                  },
                }}
                className="service-card h-full"
                data-cursor="view"
                data-cursor-label="EXPLORE"
              >
                <GradientCard
                  containerClassName="h-full"
                  className="bg-[#111111]"
                  glowColor="rgba(242, 125, 38, 0.14)"
                >
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      {/* Top Bar: Icon + File Tab */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#F27D26] group-hover:scale-105 transition-transform">
                          <Icon className="w-5 h-5" />
                        </div>

                        <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#1A1A1A] text-white/50 border border-white/5">
                          {service.fileTab}
                        </span>
                      </div>

                      {/* Title & Short Description */}
                      <h3 className="text-lg sm:text-xl font-bold text-[#F5F5F0] mb-2 group-hover:text-white transition-colors">
                        <Link href={route} className="focus:outline-none hover:text-[#F27D26] transition-colors">
                          {service.name}
                        </Link>
                      </h3>
                      <p className="text-xs sm:text-sm text-white/60 leading-relaxed mb-5 line-clamp-3">
                        {service.shortDesc}
                      </p>

                      {/* Key Deliverables Preview */}
                      <div className="space-y-1.5 mb-5 border-t border-white/10 pt-3.5">
                        <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest block font-bold">
                          Key Deliverables:
                        </span>
                        {service.deliverables.slice(0, 3).map((item, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs text-white/70">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26] flex-shrink-0" />
                            <span className="truncate">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Card Footer: Turnaround + Price + Deep Link */}
                    <div className="pt-3.5 border-t border-white/10 flex items-center justify-between mt-auto">
                      <div className="flex flex-col">
                        <span className="text-[9px] text-white/40 uppercase font-mono tracking-wider">Turnaround</span>
                        <span className="text-xs font-semibold text-white/80 flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3 text-[#E4E3E0]" />
                          {service.turnaround}
                        </span>
                      </div>

                      <div className="flex flex-col text-right">
                        <span className="text-[9px] text-white/40 uppercase font-mono tracking-wider">Starting At</span>
                        <span className="text-xs font-bold text-[#F27D26] font-mono mt-0.5">
                          {service.startingPrice}
                        </span>
                      </div>

                      <Link
                        href={route}
                        className="w-8 h-8 rounded-full bg-[#1F1F1F] border border-white/10 text-white/70 hover:text-black hover:bg-[#E4E3E0] flex items-center justify-center transition-all group-hover:scale-105"
                        aria-label={`Explore ${service.name}`}
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </GradientCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* View All Services Footer Button if Limited */}
        {limit && (
          <div className="mt-12 sm:mt-14 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#141414] hover:bg-[#202020] text-white/90 hover:text-white font-bold text-xs uppercase tracking-widest border border-white/10 transition-colors shadow-lg"
            >
              <span>View All 10 Services in Full Detail</span>
              <ArrowRight className="w-4 h-4 text-[#F27D26]" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default ServicesGrid;
