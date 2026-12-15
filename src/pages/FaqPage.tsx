import React, { useState, useEffect } from 'react';
import { faqsData } from '../content/faqs';
import { CTASection } from '../components/sections/CTASection';
import { FaqAccordion } from '../components/faq/FaqAccordion';
import { Search, HelpCircle, X, Sparkles, MessageCircleQuestion } from 'lucide-react';

export const FaqPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [defaultOpenId, setDefaultOpenId] = useState<string | null>(null);

  const categories = ['All', 'General', 'Studio', 'Technical', 'Process', 'Pricing'];

  // Check URL hash on mount to see if user deep-linked to a question (e.g. #faq-payment-milestones)
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const hashId = window.location.hash.replace(/^#faq-/, '').replace(/^#/, '');
      const matched = faqsData.find((f) => f.id === hashId);
      if (matched) {
        setDefaultOpenId(matched.id);
        if (matched.category) {
          setSelectedCategory('All');
        }
        // Smooth scroll to the target element
        setTimeout(() => {
          const el = document.getElementById(`faq-${matched.id}`);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 300);
      }
    } else {
      setDefaultOpenId(faqsData[0]?.id || null);
    }
  }, []);

  const filteredFaqs = faqsData.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryCount = (cat: string) => {
    if (cat === 'All') return faqsData.length;
    return faqsData.filter((f) => f.category === cat).length;
  };

  return (
    <div className="py-12 space-y-16">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
        <div className="flex items-center justify-center sm:justify-start gap-2 mb-4">
          <MessageCircleQuestion className="w-4 h-4 text-[#D9381E]" />
          <p className="text-[#D9381E] text-xs font-mono font-bold uppercase tracking-[0.25em]">
            Studio Knowledge Base
          </p>
        </div>
        <h1 className="text-3xl sm:text-6xl font-light text-[#141311] tracking-tight">
          Frequently Asked <span className="font-serif italic text-[#D9381E]">Questions</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#524E46] max-w-3xl leading-relaxed">
          Everything you need to know about PostersCraft services, intellectual property ownership,
          studio bookings at Baguiati, transparent payment milestones, and turnarounds.
        </p>
      </section>

      {/* Filter and Search Bar */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-hide">
            {categories.map((cat) => {
              const count = getCategoryCount(cat);
              const isSelected = selectedCategory === cat;

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                    isSelected
                      ? 'bg-[#141311] text-[#F6F3EC] shadow-md'
                      : 'bg-white text-[#524E46] hover:text-[#141311] hover:bg-[#EDE8DC] border border-[#D8D2C5]'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.2 rounded-full ${
                      isSelected
                        ? 'bg-white/20 text-current font-bold'
                        : 'bg-[#EDE8DC] text-[#736D63]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <label htmlFor="faq-search-input" className="sr-only">
              Search frequently asked questions or keywords
            </label>
            <Search className="w-4 h-4 text-[#736D63] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="faq-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search questions or keywords"
              placeholder="Search questions or keywords..."
              className="w-full pl-10 pr-9 py-2.5 bg-white border border-[#D8D2C5] focus:border-[#D9381E]/50 rounded-full text-xs text-[#141311] placeholder-[#736D63] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#736D63] hover:text-[#141311] p-0.5"
                aria-label="Clear FAQ search"
                title="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Smooth Animated FAQ Accordion */}
        <div className="pt-2">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-16 px-6 bg-white rounded-3xl border border-[#D8D2C5] space-y-3">
              <HelpCircle className="w-8 h-8 text-[#736D63] mx-auto" />
              <h3 className="text-sm font-semibold text-[#141311]">No matching questions found</h3>
              <p className="text-[#736D63] text-xs max-w-sm mx-auto">
                We couldn&apos;t find any questions matching &ldquo;{searchQuery}&rdquo;. Try another term or
                contact our studio team directly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D9381E] hover:bg-[#B82B14] text-[#F6F3EC] font-bold text-xs uppercase tracking-wider transition-all shadow cursor-pointer mt-2"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <FaqAccordion
              items={filteredFaqs}
              searchQuery={searchQuery}
              defaultOpenId={defaultOpenId || filteredFaqs[0]?.id}
              allowMultiple={false}
              showControls={true}
            />
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <CTASection
        title="Have a question that isn't answered here?"
        subtitle="Speak directly with our engineering or studio team via WhatsApp or telephone."
      />
    </div>
  );
};
