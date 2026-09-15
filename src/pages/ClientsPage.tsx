import React from 'react';
import { motion } from 'framer-motion';
import { ClientsMarquee } from '../components/sections/ClientsMarquee';
import { clientsData } from '../content/clients';
import { CTASection } from '../components/sections/CTASection';
import { Star, CheckCircle2, Quote, ExternalLink, ShieldCheck } from 'lucide-react';

export const ClientsPage: React.FC = () => {
  return (
    <div className="py-12 space-y-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
        <p className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] mb-4">
          Verified Client Network
        </p>
        <h1 className="text-3xl sm:text-6xl font-light text-[#F5F5F0] tracking-tight">
          Client Partnerships &amp; <span className="font-serif italic text-white">Testimonials</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-white/60 max-w-3xl leading-relaxed">
          Over 100+ brands have trusted PostersCraft since 2019 to design, build, and scale their digital
          platforms. Here is the verified feedback from founders, marketing leads, and directors.
        </p>
      </div>

      {/* Interactive Showcase */}
      <ClientsMarquee />

      {/* Full Testimonial Cards Grid with Reveal-On-Scroll Animations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-light text-[#F5F5F0] mb-8">
          All Client <span className="font-serif italic text-white">Reviews</span>
        </h2>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.08,
                delayChildren: 0.05,
              },
            },
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {clientsData.map((client, idx) => (
            <motion.div
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 26, scale: 0.98 },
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
              className="interactive-card p-7 rounded-3xl bg-[#141414] border border-white/10 flex flex-col justify-between hover:border-white/20 transition-all hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              data-cursor="view"
              data-cursor-label="REVIEW"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-[#F27D26] font-bold uppercase tracking-wider truncate">
                    {client.name}
                  </span>
                  <div className="flex items-center gap-0.5 text-[#F27D26]">
                    {[...Array(client.testimonial.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#F27D26]" />
                    ))}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-white/70 italic leading-relaxed mb-6">
                  &ldquo;{client.testimonial.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-[#F5F5F0]">
                      {client.testimonial.author}
                    </div>
                    <div className="text-[11px] text-white/50 font-mono">
                      {client.testimonial.role}
                    </div>
                  </div>

                  {client.website && (
                    <a
                      href={client.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-w-[44px] min-h-[44px] p-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-neutral-300 hover:text-[#F27D26] hover:bg-white/10 transition-colors inline-flex items-center justify-center"
                      aria-label={`Visit official website for ${client.name} in a new tab`}
                      title={`Visit official website for ${client.name}`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>

                {client.metrics && (
                  <div className="mt-3 pt-2 text-[11px] font-mono text-[#F27D26] flex items-center gap-1 border-t border-white/5">
                    <CheckCircle2 className="w-3 h-3 flex-shrink-0" />
                    <span className="truncate">{client.metrics}</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Bottom CTA */}
      <CTASection />
    </div>
  );
};
