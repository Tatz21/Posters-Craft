import React from 'react';
import { caseStudiesData } from '../content/caseStudies';
import { CTASection } from '../components/sections/CTASection';
import {
  CheckCircle2,
  Clock,
  TrendingUp,
  Zap,
  ArrowRight,
  Code2,
  Quote,
} from 'lucide-react';

export const CaseStudiesPage: React.FC = () => {
  return (
    <div className="py-12 space-y-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
        <p className="text-[#D9381E] text-xs font-bold uppercase tracking-[0.3em] mb-4">
          Engineering Case Studies
        </p>
        <h1 className="text-3xl sm:text-6xl font-light text-[#141311] tracking-tight">
          In-Depth Case Studies &amp; <span className="font-serif italic text-[#D9381E]">Performance Audits</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#524E46] max-w-3xl leading-relaxed">
          Deep-dives into how we solve architectural bottlenecks, reduce acquisition costs, and produce
          high-retention video content for our commercial clients.
        </p>
      </div>

      {/* Case Studies Detailed Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {caseStudiesData.map((study) => (
          <article
            key={study.id}
            className="rounded-3xl bg-white border border-[#D8D2C5] p-7 sm:p-11 shadow-2xl space-y-8"
          >
            {/* Top Meta Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8D2C5] pb-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-[#D9381E] font-bold uppercase tracking-wider">
                  {study.client}
                </span>
                <span className="text-[#736D63]">•</span>
                <span className="text-xs text-[#524E46]">{study.industry}</span>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-mono text-[#524E46]">
                <Clock className="w-3.5 h-3.5 text-[#D9381E]" />
                <span>Timeline: {study.timeline}</span>
              </div>
            </div>

            {/* Title */}
            <h2 className="text-2xl sm:text-3xl font-bold text-[#141311] leading-snug">
              {study.title}
            </h2>

            {/* Measurable Results Banner */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {study.results.map((res, i) => (
                <div key={i} className="p-5 rounded-2xl bg-[#F6F3EC] border border-[#D8D2C5]">
                  <div className="text-2xl sm:text-3xl font-bold font-mono text-[#D9381E]">
                    {res.metric}
                  </div>
                  <div className="text-xs text-[#736D63] mt-1">{res.label}</div>
                </div>
              ))}
            </div>

            {/* Challenge & Strategy */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="p-6 rounded-2xl bg-[#F6F3EC] border border-[#D8D2C5] space-y-2">
                <h3 className="text-xs font-mono font-bold text-rose-400 uppercase tracking-widest">
                  The Challenge
                </h3>
                <p className="text-xs sm:text-sm text-[#524E46] leading-relaxed">
                  {study.challenge}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F6F3EC] border border-[#D8D2C5] space-y-2">
                <h3 className="text-xs font-mono font-bold text-[#E4E3E0] uppercase tracking-widest">
                  The Strategy
                </h3>
                <p className="text-xs sm:text-sm text-[#524E46] leading-relaxed">
                  {study.strategy}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F6F3EC] border border-[#D8D2C5] space-y-2">
                <h3 className="text-xs font-mono font-bold text-[#D9381E] uppercase tracking-widest">
                  The Solution
                </h3>
                <p className="text-xs sm:text-sm text-[#524E46] leading-relaxed">
                  {study.solution}
                </p>
              </div>
            </div>

            {/* Deliverables & Stack */}
            <div className="pt-2 border-t border-[#D8D2C5] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-mono text-[#736D63] uppercase tracking-widest block mb-2 font-bold">
                  Technologies Deployed:
                </span>
                <div className="flex flex-wrap gap-2">
                  {study.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-3 py-1 rounded-full bg-[#EDE8DC] text-[#141311] border border-[#D8D2C5]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {study.testimonial && (
                <div className="max-w-md p-5 rounded-2xl bg-[#F6F3EC] border border-[#D8D2C5] text-xs text-[#524E46] italic">
                  &ldquo;{study.testimonial.quote}&rdquo;
                  <div className="mt-2 text-[11px] text-[#D9381E] font-mono font-bold not-italic">
                    — {study.testimonial.author}, {study.testimonial.role}
                  </div>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Bottom CTA */}
      <CTASection
        title="Want similar measurable results for your business?"
        subtitle="Book a technical discovery call to evaluate your architecture, marketing funnel, or video pipeline."
      />
    </div>
  );
};

