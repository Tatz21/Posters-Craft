import React from 'react';
import { ServicesGrid } from '../components/sections/ServicesGrid';
import { CTASection } from '../components/sections/CTASection';
import { LocationHubGrid } from '../components/locations/LocationHubGrid';
import { WEST_BENGAL_CITY_NAMES } from '../config/keywords';
import { servicesData } from '../content/services';
import { Link } from '../lib/router';
import { getServiceRoute } from '../lib/links';
import { Check, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export const ServicesIndexPage: React.FC = () => {
  return (
    <div className="py-12 space-y-20">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
        <p className="text-[#D9381E] text-xs font-bold uppercase tracking-[0.3em] mb-4">
          Capabilities Directory
        </p>
        <h1 className="text-3xl sm:text-6xl font-light text-[#141311] tracking-tight">
          Comprehensive Digital &amp; <span className="font-serif italic text-[#D9381E]">Production Services</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#524E46] max-w-3xl leading-relaxed">
          PostersCraft provides end-to-end capabilities spanning modern software engineering, native
          mobile applications, DaVinci 4K video editing, high-converting performance marketing,
          turnkey event management, and our physical 1,200 sq.ft. studio in Baguiati, Kolkata.
        </p>
      </div>

      {/* Full Services Grid with Category Filter */}
      <ServicesGrid showCategoryFilter={true} />

      {/* Capabilities Comparison & Execution Standards */}
      <section className="py-16 bg-[#EDE8DC] border-y border-[#D8D2C5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[#D9381E] text-xs font-bold uppercase tracking-[0.3em] mb-2">
              Quality Assurance
            </p>
            <h2 className="text-2xl sm:text-4xl font-light tracking-tight text-[#141311]">
              The PostersCraft <span className="font-serif italic text-[#D9381E]">Quality Standard</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#524E46] mt-2">
              Every deliverable across every service tier follows our strict production guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-2xl bg-white border border-[#D8D2C5]">
              <div className="w-10 h-10 rounded-full bg-[#EDE8DC] text-[#D9381E] flex items-center justify-center font-mono font-bold text-xs mb-4 border border-[#D8D2C5]">
                01
              </div>
              <h3 className="text-lg font-bold text-[#141311] mb-2">100% IP &amp; Code Ownership</h3>
              <p className="text-xs sm:text-sm text-[#524E46] leading-relaxed">
                All source code, Figma design systems, video timelines, and vector assets belong 100%
                to the client upon project completion. No proprietary lock-in.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-[#D8D2C5]">
              <div className="w-10 h-10 rounded-full bg-[#EDE8DC] text-[#E4E3E0] flex items-center justify-center font-mono font-bold text-xs mb-4 border border-[#D8D2C5]">
                02
              </div>
              <h3 className="text-lg font-bold text-[#141311] mb-2">Sub-Second Performance</h3>
              <p className="text-xs sm:text-sm text-[#524E46] leading-relaxed">
                We engineer with Next.js, React 19, and optimized asset pipelines to guarantee 95+
                PageSpeed scores and sub-second Largest Contentful Paint (LCP).
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-[#D8D2C5]">
              <div className="w-10 h-10 rounded-full bg-[#EDE8DC] text-[#D9381E] flex items-center justify-center font-mono font-bold text-xs mb-4 border border-[#D8D2C5]">
                03
              </div>
              <h3 className="text-lg font-bold text-[#141311] mb-2">Frame-Accurate Collaboration</h3>
              <p className="text-xs sm:text-sm text-[#524E46] leading-relaxed">
                Video and creative projects use Frame.io and Figma staging for timestamped,
                transparent review iterations with 24-48 hour turnaround.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Service Hubs Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <LocationHubGrid
          id="services-location-hubs"
          cities={WEST_BENGAL_CITY_NAMES}
          title="Regional Service Delivery Hubs"
          subtitle="Explore dedicated digital marketing, website development, and mobile app engineering teams for key business districts."
          badge="Local Service Presence"
          variant="cards"
          columns={4}
          limit={8}
          showViewAllLink={true}
        />
      </section>

      {/* Bottom CTA */}
      <CTASection
        title="Ready to discuss your project requirements?"
        subtitle="Choose any service above or speak directly with our engineering and creative leads."
      />
    </div>
  );
};
