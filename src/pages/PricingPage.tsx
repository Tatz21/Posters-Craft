import React, { useState } from 'react';
import { pricingPlansData } from '../content/pricing';
import { ProjectBriefForm } from '../components/sections/ProjectBriefForm';
import { CTASection } from '../components/sections/CTASection';
import { CheckCircle2, Clock, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

export const PricingPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Web Development', 'Video Editing', 'SEO & Marketing', 'Studio Booking'];

  const filteredPlans = pricingPlansData.filter((plan) => {
    if (selectedCategory === 'All') return true;
    return plan.serviceCategory === selectedCategory;
  });

  return (
    <div className="py-12 space-y-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
        <p className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] mb-4">
          Pricing Structure
        </p>
        <h1 className="text-3xl sm:text-6xl font-light text-[#F5F5F0] tracking-tight">
          Transparent, Fixed &amp; <span className="font-serif italic text-white">Predictable Investment</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-white/60 max-w-3xl leading-relaxed">
          No hidden hourly charges or surprises. All projects include strict milestones, complete
          intellectual property ownership, and 30-day post-launch support.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-[#E4E3E0] text-black shadow-md'
                  : 'bg-[#141414] text-white/60 hover:text-white hover:bg-[#1A1A1A] border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-3xl p-7 sm:p-9 flex flex-col justify-between border transition-all ${
                plan.popular
                  ? 'bg-[#171717] border-white/30 shadow-2xl relative'
                  : 'bg-[#141414] border-white/10'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#E4E3E0] text-black text-[10px] font-mono uppercase tracking-widest font-bold">
                  Most Popular Choice
                </span>
              )}

              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-[#F27D26] uppercase tracking-wider font-bold">
                    {plan.serviceCategory}
                  </span>
                  <span className="text-[11px] font-mono text-white/60 flex items-center gap-1 bg-[#1F1F1F] px-2.5 py-1 rounded-full border border-white/5">
                    <Clock className="w-3 h-3 text-[#F27D26]" />
                    {plan.turnaround}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#F5F5F0] mb-2">{plan.name}</h3>
                <p className="text-xs text-white/50 mb-6 leading-relaxed">{plan.description}</p>

                <div className="mb-6">
                  <span className="text-3xl sm:text-4xl font-bold font-mono text-[#F27D26]">
                    {plan.price}
                  </span>
                  <span className="text-xs text-white/40 font-mono ml-2">/ {plan.period}</span>
                </div>

                <div className="space-y-3 mb-8 border-t border-white/10 pt-4">
                  <span className="text-[10px] font-mono uppercase text-white/40 block font-bold tracking-widest">
                    What&apos;s Included:
                  </span>
                  {plan.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-white/70">
                      <CheckCircle2 className="w-4 h-4 text-[#F27D26] flex-shrink-0 mt-0.5" />
                      <span className="leading-tight">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="#brief-form"
                className={`w-full py-3.5 rounded-full text-xs font-bold uppercase tracking-widest text-center transition-all flex items-center justify-center gap-2 ${
                  plan.popular
                    ? 'bg-[#E4E3E0] hover:bg-white text-black shadow-md'
                    : 'bg-[#1F1F1F] hover:bg-[#282828] text-white border border-white/10'
                }`}
              >
                <span>{plan.ctaText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Project Brief Builder */}
      <section id="brief-form" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <ProjectBriefForm />
      </section>

      {/* Bottom CTA */}
      <CTASection />
    </div>
  );
};
