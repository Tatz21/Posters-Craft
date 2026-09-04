import React, { useState } from 'react';
import { faqsData } from '../content/faqs';
import { CTASection } from '../components/sections/CTASection';
import { Search, ChevronDown, ChevronUp, HelpCircle, Sparkles } from 'lucide-react';

export const FaqPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqsData[0]?.id || null);

  const categories = ['All', 'General', 'Studio', 'Technical', 'Process', 'Pricing'];

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const filteredFaqs = faqsData.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="py-12 space-y-20">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
        <p className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] mb-4">
          Knowledge Base
        </p>
        <h1 className="text-3xl sm:text-6xl font-light text-[#F5F5F0] tracking-tight">
          Frequently Asked <span className="font-serif italic text-white">Questions</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-white/60 max-w-3xl leading-relaxed">
          Everything you need to know about PostersCraft services, intellectual property ownership,
          studio bookings at Baguiati, payment milestones, and turnarounds.
        </p>
      </section>

      {/* Filter and Search Bar */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#E4E3E0] text-black shadow-md'
                    : 'bg-[#141414] text-white/60 hover:text-white hover:bg-[#1A1A1A] border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#141414] border border-white/10 focus:border-white/30 rounded-full text-xs text-[#F5F5F0] placeholder-white/40 focus:outline-none"
            />
          </div>
        </div>

        {/* FAQs Accordion */}
        <div className="space-y-3 pt-2">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 bg-[#141414] rounded-3xl border border-white/10">
              <p className="text-white/40 text-xs font-mono">No matching questions found.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-2 text-[#F27D26] text-xs hover:underline font-mono"
              >
                Reset Search
              </button>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;

              return (
                <div
                  key={faq.id}
                  className="rounded-2xl bg-[#141414] border border-white/10 transition-colors overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none hover:bg-white/5"
                  >
                    <span className="font-semibold text-[#F5F5F0] text-sm sm:text-base flex items-center gap-3">
                      <span className="text-[#F27D26] font-mono text-xs px-2.5 py-0.5 rounded-full bg-[#1F1F1F] border border-white/5">
                        {faq.category}
                      </span>
                      <span>{faq.question}</span>
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#F27D26] flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-white/40 flex-shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-white/70 leading-relaxed border-t border-white/10 bg-[#0A0A0A]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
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
