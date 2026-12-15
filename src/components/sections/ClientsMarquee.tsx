import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clientsData } from '../../content/clients';
import { ExternalLink, Star, Quote, CheckCircle2 } from 'lucide-react';

export const ClientsMarquee: React.FC = () => {
  const [activeClientIndex, setActiveClientIndex] = useState<number>(0);

  const activeClient = clientsData[activeClientIndex];

  return (
    <section className="py-20 sm:py-28 bg-[#F6F3EC] border-b border-[#D8D2C5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-[#D9381E] text-xs font-bold uppercase tracking-[0.3em] mb-3">
            Client Network
          </p>
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#141311]">
            Trusted by Forward-Thinking <span className="font-serif italic text-[#D9381E]">Brands</span>
          </h2>
          <p className="mt-3 text-sm text-[#524E46]">
            From regional real estate pioneers to high-growth YouTube creators and luxury fashion boutiques.
          </p>
        </div>

        {/* Client Selector Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-10">
          {clientsData.slice(0, 10).map((client, idx) => {
            const isSelected = activeClientIndex === idx;

            return (
              <button
                key={client.name}
                type="button"
                onClick={() => setActiveClientIndex(idx)}
                className={`p-4 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#EDE8DC] border-[#D8D2C5] shadow-xl'
                    : 'bg-white border-[#D8D2C5] hover:border-[#B9B1A1] hover:bg-[#F6F3EC]'
                }`}
              >
                <div>
                  <span className="text-[10px] font-mono text-[#736D63] block">0{idx + 1}</span>
                  <span
                    className={`text-xs font-bold font-sans block mt-1 truncate ${
                      isSelected ? 'text-[#141311]' : 'text-[#524E46]'
                    }`}
                  >
                    {client.name}
                  </span>
                </div>
                <span className="text-[10px] text-[#736D63] truncate block mt-2 font-mono">
                  {client.industry.split('&')[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Client Spotlight Showcase with Framer Motion Transition */}
        <AnimatePresence mode="wait">
          {activeClient && (
            <motion.div
              key={activeClient.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="interactive-card rounded-2xl bg-white border border-[#D8D2C5] p-6 sm:p-9 relative overflow-hidden"
              data-cursor="view"
              data-cursor-label="STUDY"
            >
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#D9381E]/5 rounded-full blur-3xl pointer-events-none" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Client Metrics & Details */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-[#D9381E] uppercase tracking-wider font-semibold">
                      Client Case Study
                    </span>
                    <span className="text-[#736D63]">•</span>
                    <span className="text-xs text-[#736D63]">{activeClient.industry}</span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#141311] flex items-center gap-2">
                    <span>{activeClient.name}</span>
                    {activeClient.website && (
                      <a
                        href={activeClient.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#736D63] hover:text-[#141311] text-sm p-1"
                        aria-label={`Visit official website for ${activeClient.name}`}
                        title={`Visit official website for ${activeClient.name}`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </h3>

                  {/* Delivered Services */}
                  <div>
                    <span className="text-[10px] font-mono text-[#736D63] uppercase tracking-widest block mb-2">
                      Scope Delivered:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeClient.services.map((s) => (
                        <span
                          key={s}
                          className="text-xs font-mono px-3 py-1 rounded-full bg-[#EDE8DC] text-[#524E46] border border-[#E6E0D3]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Measurable Metric */}
                  {activeClient.metrics && (
                    <div className="p-4 rounded-xl bg-[#F6F3EC] border border-[#D8D2C5] text-xs">
                      <span className="text-[10px] font-mono text-[#D9381E] block mb-1 uppercase tracking-widest">
                        MEASURABLE IMPACT
                      </span>
                      <span className="font-bold text-[#141311] text-sm">{activeClient.metrics}</span>
                    </div>
                  )}
                </div>

                {/* Verified Client Feedback Quote */}
                <div className="lg:col-span-7 bg-[#EDE8DC] border border-[#D8D2C5] rounded-2xl p-7 relative">
                  <Quote className="w-8 h-8 text-[#D8D2C5] absolute top-5 right-5" />

                  <div className="flex items-center gap-1 mb-4 text-[#D9381E]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#D9381E]" />
                    ))}
                  </div>

                  <p className="text-sm sm:text-base text-[#141311] font-serif italic leading-relaxed mb-6">
                    &ldquo;{activeClient.testimonial?.quote || 'Partnered with PostersCraft for digital engineering and brand growth.'}&rdquo;
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-[#D8D2C5]">
                    <div>
                      <div className="text-sm font-bold text-[#141311]">
                        {activeClient.testimonial?.author || activeClient.name}
                      </div>
                      <div className="text-xs text-[#D9381E] font-mono mt-0.5">
                        {activeClient.testimonial?.role || activeClient.industry}
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs text-[#E4E3E0] font-mono">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D9381E]" />
                      Verified Client
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
