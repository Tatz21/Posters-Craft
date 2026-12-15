import React from 'react';
import { PortfolioSection } from '../components/sections/PortfolioSection';
import { CTASection } from '../components/sections/CTASection';

export const PortfolioPage: React.FC = () => {
  return (
    <div className="py-12 space-y-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
        <p className="text-[#D9381E] text-xs font-bold uppercase tracking-[0.3em] mb-4">
          Production Archive
        </p>
        <h1 className="text-3xl sm:text-6xl font-light text-[#141311] tracking-tight">
          Client Deployments &amp; <span className="font-serif italic text-[#D9381E]">Case Portfolio</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#524E46] max-w-3xl leading-relaxed">
          Explore our real client work across web platforms, mobile software, viral YouTube &amp;
          Reel editing, brand identity systems, and performance marketing campaigns.
        </p>
      </div>

      {/* Comprehensive Filterable Portfolio */}
      <PortfolioSection showSearch={true} />

      {/* Bottom CTA */}
      <CTASection
        title="Ready to build your next flagship product?"
        subtitle="Tell us your timeline and target deliverables to receive an exact estimate and architectural roadmap."
      />
    </div>
  );
};
