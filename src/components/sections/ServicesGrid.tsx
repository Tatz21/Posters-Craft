import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { servicesData } from '../../content/services';
import { ServiceItem } from '../../types';
import { Link, useRouter } from '../../lib/router';
import { getServiceRoute } from '../../lib/links';
import { GradientCard } from '../ui/gradient-card';
import { HoverViewModal } from '../ui/HoverViewModal';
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

const getServiceGradient = (service: ServiceItem, index: number): 'orange' | 'purple' | 'green' | 'blue' | 'gray' => {
  const cat = service.category.toLowerCase();
  const slug = service.slug.toLowerCase();
  if (cat.includes('engineering') || slug.includes('ai') || slug.includes('web')) return 'purple';
  if (slug.includes('mobile') || slug.includes('app')) return 'blue';
  if (cat.includes('creative') || cat.includes('studio') || cat.includes('video') || slug.includes('brand')) return 'orange';
  if (cat.includes('growth') || slug.includes('seo') || slug.includes('ads') || slug.includes('marketing')) return 'green';
  const cycle: ('orange' | 'purple' | 'green' | 'blue' | 'gray')[] = ['purple', 'blue', 'orange', 'green', 'gray'];
  return cycle[index % cycle.length];
};

export const ServicesGrid: React.FC<ServicesGridProps> = ({ limit, showCategoryFilter = true }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const router = useRouter();

  const categories = ['All', 'Engineering', 'Growth', 'Creative', 'Video', 'Production', 'Studio'];

  const filteredServices = servicesData.filter((service) => {
    if (selectedCategory === 'All') return true;
    return service.category === selectedCategory;
  });

  const displayedServices = limit ? filteredServices.slice(0, limit) : filteredServices;

  return (
    <section id="services" className="py-20 sm:py-28 bg-[#0A0A0A] border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="max-w-2xl">
            <p className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] mb-3">
              Core Capabilities &amp; Disciplines
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-[#F5F5F0]">
              Full-Spectrum <span className="font-serif italic text-white font-normal">Agency Services</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/60 leading-relaxed">
              From web engineering and mobile app architecture to 4K video reels and professional studio bookings, PostersCraft executes every layer of your digital presence.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-white/40">Filter by category:</span>
          </div>
        </div>

        {/* Category Pill Filters */}
        {showCategoryFilter && (
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-mono whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#E4E3E0] text-black font-bold shadow-md'
                    : 'bg-[#141414] text-white/65 hover:text-white hover:bg-[#1C1C1C] border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Boxed Capabilities Grid with Vibrant Gradients & Built-in Hover View */}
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
          {displayedServices.map((service, idx) => {
            const Icon = iconMap[service.iconName] || Globe;
            const route = getServiceRoute(service.slug);
            const gradient = getServiceGradient(service, idx);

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
                  gradient={gradient}
                  hoverViewText="Hover View"
                  onHoverView={() => setSelectedService(service)}
                  onClick={() => router.push(route)}
                  className="p-7"
                >
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      {/* Top Bar: Icon + File Tab */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-11 h-11 rounded-xl bg-white/80 border border-black/10 flex items-center justify-center text-neutral-900 shadow-sm group-hover:scale-105 transition-transform">
                          <Icon className="w-5 h-5 text-neutral-900" />
                        </div>

                        <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white/70 text-neutral-800 border border-black/10 font-medium">
                          {service.fileTab}
                        </span>
                      </div>

                      {/* Title & Short Description */}
                      <h3 className="text-lg sm:text-xl font-bold text-neutral-900 mb-2 group-hover:text-black transition-colors">
                        <Link href={route} className="focus:outline-none hover:underline">
                          {service.name}
                        </Link>
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed mb-5 line-clamp-3">
                        {service.shortDesc}
                      </p>

                      {/* Key Deliverables Preview */}
                      <div className="space-y-1.5 mb-5 border-t border-black/10 pt-3.5">
                        <span className="text-[9px] font-mono text-neutral-800 uppercase tracking-widest block font-bold">
                          Key Deliverables:
                        </span>
                        {service.deliverables.slice(0, 3).map((item, dIdx) => (
                          <div key={dIdx} className="flex items-center gap-2 text-xs text-neutral-800">
                            <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 flex-shrink-0" />
                            <span className="truncate">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Card Footer: Turnaround + Price + Deep Link */}
                    <div className="pt-3.5 border-t border-black/10 flex items-center justify-between mt-auto">
                      <div className="flex flex-col">
                        <span className="text-[9px] text-neutral-600 uppercase font-mono tracking-wider">Turnaround</span>
                        <span className="text-xs font-semibold text-neutral-900 flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3 text-neutral-700" />
                          {service.turnaround}
                        </span>
                      </div>

                      <div className="flex flex-col text-right">
                        <span className="text-[9px] text-neutral-600 uppercase font-mono tracking-wider">Starting At</span>
                        <span className="text-xs font-bold text-neutral-900 font-mono mt-0.5">
                          {service.startingPrice}
                        </span>
                      </div>

                      <Link
                        href={route}
                        className="w-8 h-8 rounded-full bg-neutral-900 text-white hover:bg-black flex items-center justify-center transition-all group-hover:scale-105 shadow-sm"
                        aria-label={`Explore ${service.name}`}
                        onClick={(e) => e.stopPropagation()}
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

      {/* Hover View Modal for Selected Service */}
      {selectedService && (
        <HoverViewModal
          isOpen={!!selectedService}
          onClose={() => setSelectedService(null)}
          data={{
            title: selectedService.name,
            badgeText: `${selectedService.category} • ${selectedService.turnaround}`,
            badgeColor: '#F27D26',
            description: selectedService.fullDesc || selectedService.shortDesc,
            ctaText: `Explore ${selectedService.name} Service`,
            ctaHref: getServiceRoute(selectedService.slug),
            metrics: `Starting at ${selectedService.startingPrice}`,
            highlights: selectedService.deliverables,
            gradient: getServiceGradient(selectedService, 0),
          }}
        />
      )}
    </section>
  );
};

export default ServicesGrid;
