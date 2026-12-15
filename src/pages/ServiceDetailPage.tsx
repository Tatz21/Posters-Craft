import React, { useState, useEffect } from 'react';
import { servicesData, getServiceBySlug } from '../content/services';
import { ProjectBriefForm } from '../components/sections/ProjectBriefForm';
import { CTASection } from '../components/sections/CTASection';
import { ServiceDetailSkeleton } from '../components/ui/Skeleton';
import { FaqAccordion, AccordionFaqItem } from '../components/faq/FaqAccordion';
import { ReadingProgressBar } from '../components/ui/ReadingProgressBar';
import { Link, useRouter } from '../lib/router';
import { getServiceRoute, ROUTES } from '../lib/links';
import {
  CheckCircle2,
  Clock,
  IndianRupee,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  Code2,
  Search,
} from 'lucide-react';

interface ServiceDetailPageProps {
  slug?: string;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ slug: propSlug }) => {
  const { currentPath } = useRouter();

  // Extract slug from prop or currentPath (e.g. "/services/seo-marketing" or "/seo-marketing" -> "seo-marketing")
  const cleanPath = currentPath.replace(/^\//, '').split('?')[0].split('#')[0];
  const pathSlug = cleanPath.startsWith('services/')
    ? cleanPath.replace(/^services\//, '')
    : cleanPath.split('/')[0];
  const derivedSlug = propSlug || pathSlug;
  const service = getServiceBySlug(derivedSlug) || servicesData[0];
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Elegant micro-transition skeleton when service changes
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 280);
    return () => clearTimeout(timer);
  }, [derivedSlug]);

  // Related services
  const relatedServices = servicesData
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);

  if (isLoading) {
    return <ServiceDetailSkeleton />;
  }

  return (
    <div className="py-12 space-y-20">
      {/* Subtle Top Reading Progress Bar for Long-Form Service Breakdown */}
      <ReadingProgressBar showBadge={true} label={`Reading ${service.name}`} />

      {/* Service Header / Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-[#D8D2C5] p-6 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D9381E]/5 rounded-full blur-3xl pointer-events-none" />

          {/* Eyebrow info */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="px-3.5 py-1 rounded-full bg-[#EDE8DC] border border-[#D8D2C5] text-[#D9381E] text-xs font-mono font-bold">
              {service.fileTab}
            </span>
            <span className="text-[#736D63] text-xs font-mono">•</span>
            <span className="px-3.5 py-1 rounded-full bg-[#EDE8DC] text-[#524E46] text-xs font-mono border border-[#E6E0D3]">
              Category: {service.category}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <h1 className="text-3xl sm:text-5xl font-light text-[#141311] tracking-tight leading-tight">
                {service.h1 || service.name}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-[#141311] font-serif italic">
                {service.title}
              </p>
              <p className="text-sm sm:text-base text-[#524E46] leading-relaxed max-w-2xl">
                {service.fullDesc}
              </p>
            </div>

            {/* Quick Specs Box */}
            <div className="lg:col-span-4 p-6 rounded-2xl bg-[#F6F3EC] border border-[#D8D2C5] space-y-4">
              <div>
                <span className="text-[10px] font-mono uppercase text-[#736D63] block font-bold tracking-widest">
                  Starting Investment
                </span>
                <span className="text-2xl font-bold font-mono text-[#D9381E]">
                  {service.startingPrice}
                </span>
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase text-[#736D63] block font-bold tracking-widest">
                  Standard Turnaround
                </span>
                <span className="text-sm font-semibold text-[#141311] flex items-center gap-1.5 mt-0.5">
                  <Clock className="w-4 h-4 text-[#D9381E]" />
                  {service.turnaround}
                </span>
              </div>

              {service.stats && service.stats.length > 0 && (
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#736D63] block font-bold tracking-widest">
                    Key Metric
                  </span>
                  <span className="text-sm font-bold text-[#E4E3E0] font-mono">
                    {service.stats[0].value} — {service.stats[0].label}
                  </span>
                </div>
              )}

              <div className="pt-2 border-t border-[#D8D2C5] space-y-2">
                <a
                  href="#brief-form"
                  className="w-full py-3 px-4 rounded-full bg-[#D9381E] hover:bg-[#B82B14] text-[#F6F3EC] font-bold text-xs uppercase tracking-widest text-center block shadow-md transition-all"
                >
                  Configure Project Brief ↓
                </a>

                <button
                  type="button"
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent('open-seo-inspector'));
                  }}
                  className="w-full py-2 px-3 rounded-full bg-[#EDE8DC] hover:bg-[#EDE8DC] border border-[#D8D2C5] text-[#524E46] hover:text-[#141311] font-mono text-[11px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5 text-[#D9381E]" />
                  <span>Inspect Service SEO &amp; Schema</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables & Tooling Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Deliverables */}
          <div className="p-7 sm:p-9 rounded-3xl bg-white border border-[#D8D2C5]">
            <h2 className="text-xl font-bold text-[#141311] mb-6 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#D9381E]" />
              <span>What We Deliver</span>
            </h2>
            <ul className="space-y-3.5">
              {service.deliverables.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#524E46]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D9381E] mt-2 flex-shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Stack / Production Tools */}
          <div className="p-7 sm:p-9 rounded-3xl bg-white border border-[#D8D2C5]">
            <h2 className="text-xl font-bold text-[#141311] mb-6 flex items-center gap-2">
              <Code2 className="w-5 h-5 text-[#E4E3E0]" />
              <span>Tooling &amp; Infrastructure</span>
            </h2>
            <div className="flex flex-wrap gap-2 mb-6">
              {service.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-full bg-[#EDE8DC] border border-[#D8D2C5] text-xs font-mono text-[#141311]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="p-5 rounded-2xl bg-[#F6F3EC] border border-[#D8D2C5] text-xs text-[#524E46] leading-relaxed">
              <span className="text-[#D9381E] font-mono font-bold block mb-1">
                // Studio Guarantee:
              </span>
              All deliverables undergo rigorous internal QA, responsiveness checks, and client staging
              reviews before final signoff. Complete source files and intellectual property are handed over directly.
            </div>
          </div>
        </div>
      </section>

      {/* Service Specific FAQs */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-[#D9381E] text-xs font-bold uppercase tracking-[0.3em] mb-2">
              Common Queries
            </p>
            <h2 className="text-2xl sm:text-4xl font-light text-[#141311] tracking-tight">
              Frequently Asked <span className="font-serif italic text-[#D9381E]">Questions</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#524E46] mt-1">
              Common questions regarding our {service.name} workflow.
            </p>
          </div>

          <FaqAccordion
            items={service.faqs.map((faq, idx) => ({
              id: `${service.slug}-faq-${idx}`,
              question: faq.question,
              answer: faq.answer,
              category: service.name,
            }))}
            allowMultiple={false}
            defaultOpenId={`${service.slug}-faq-0`}
            showControls={false}
          />
        </section>
      )}

      {/* Project Brief Form Pre-Selected */}
      <section id="brief-form" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <ProjectBriefForm defaultService={service.name} />
      </section>

      {/* Related Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-[#D8D2C5]">
        <h2 className="text-xl font-light text-[#141311] mb-6">
          Explore Complementary <span className="font-serif italic text-[#D9381E]">Services</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedServices.map((rel) => (
            <Link
              key={rel.slug}
              href={getServiceRoute(rel.slug)}
              className="p-6 rounded-2xl bg-white border border-[#D8D2C5] hover:border-[#D8D2C5] transition-all flex flex-col justify-between group"
            >
              <div>
                <span className="text-[10px] font-mono text-[#D9381E] block mb-1 font-bold">
                  {rel.fileTab}
                </span>
                <h3 className="font-bold text-[#141311] group-hover:text-[#141311] transition-colors text-base">
                  {rel.name}
                </h3>
                <p className="text-xs text-[#736D63] mt-1.5 leading-relaxed">{rel.shortDesc}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#D8D2C5] flex items-center justify-between text-xs text-[#524E46]">
                <span className="font-mono text-[#D9381E]">Starts {rel.startingPrice}</span>
                <ArrowRight className="w-4 h-4 text-[#141311] group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <CTASection />
    </div>
  );
};
