import React, { useState } from 'react';
import { servicesData } from '../../content/services';
import { ServiceItem } from '../../types';
import { Link, useRouter } from '../../lib/router';
import { getServiceRoute } from '../../lib/links';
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
  Eye,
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

export const ServicesGrid: React.FC<ServicesGridProps> = ({
  limit,
  showCategoryFilter = true,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const { navigate } = useRouter();

  const categories = ['All', 'Engineering', 'Growth', 'Creative', 'Video', 'Production', 'Studio'];

  const filteredServices = servicesData.filter((service) => {
    if (selectedCategory === 'All') return true;
    return service.category === selectedCategory;
  });

  const displayedServices = limit ? filteredServices.slice(0, limit) : filteredServices;

  return (
    <section id="services" className="py-16 sm:py-24 bg-transparent border-b border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#141311] leading-tight">
              Full-Spectrum{' '}
              <span className="font-serif italic font-normal text-[#D9381E]">
                Agency Services
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#524E46] leading-relaxed">
              From web engineering and mobile app architecture to 4K video reels and professional
              studio bookings, PostersCraft executes every layer of your digital presence.
            </p>
          </div>

          {limit && (
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#D9381E] hover:text-[#B82B14] transition-colors flex-shrink-0"
            >
              <span>Explore All {servicesData.length} Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* Category Pill Filters */}
        {showCategoryFilter && (
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#141311] text-[#F6F3EC]'
                    : 'bg-white text-[#524E46] hover:text-[#141311] border border-[#D8D2C5]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Architectural Specimen Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedServices.map((service) => {
            const Icon = iconMap[service.iconName] || Globe;
            const serviceRoute = getServiceRoute(service.slug);

            return (
              <article
                key={service.slug}
                className="paper-sheet paper-sheet-hover p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-10 h-10 rounded-lg bg-[#EDE8DC] text-[#141311] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#D9381E]" />
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-[#F6F3EC] border border-[#D8D2C5] text-[11px] font-mono font-medium text-[#524E46]">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#141311] leading-snug">
                    <Link
                      href={serviceRoute}
                      className="hover:text-[#D9381E] transition-colors"
                    >
                      {service.name}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm text-[#524E46] leading-relaxed line-clamp-3">
                    {service.shortDesc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E6E0D3] space-y-4">
                  <div className="flex items-center justify-between text-xs text-[#524E46] tabular-nums">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#141311]">
                      <IndianRupee className="w-3.5 h-3.5 text-[#D9381E]" />
                      {service.startingPrice.replace('₹', '')}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[#736D63]">
                      <Clock className="w-3.5 h-3.5" />
                      {service.turnaround}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <Link
                      href={serviceRoute}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141311] hover:text-[#D9381E] transition-colors"
                    >
                      <span>View Scope</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[var(--bg-main)] hover:bg-[var(--bg-surface-variant)] border border-[var(--border-color)] text-xs font-medium text-[var(--text-primary)] transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5 text-[var(--accent-vermilion)]" />
                      <span>Quick Spec</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Service Quick Spec Modal */}
      {selectedService && (
        <HoverViewModal
          isOpen={!!selectedService}
          onClose={() => setSelectedService(null)}
          data={{
            title: selectedService.name,
            badgeText: selectedService.category,
            description: selectedService.fullDesc,
            ctaText: `Open ${selectedService.name} Page`,
            ctaHref: getServiceRoute(selectedService.slug),
            highlights: selectedService.deliverables?.slice(0, 5),
            metrics: `${selectedService.startingPrice} · ${selectedService.turnaround}`,
          }}
        />
      )}
    </section>
  );
};
