import React from 'react';
import { siteConfig } from '../config/site';
import { CTASection } from '../components/sections/CTASection';
import {
  MapPin,
  Calendar,
  ShieldCheck,
  Code2,
  Camera,
  Users,
  Award,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="py-12 space-y-20">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
        <p className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] mb-4">
          Studio Origins
        </p>
        <h1 className="text-3xl sm:text-6xl font-light text-[#F5F5F0] tracking-tight">
          Where Creative Production <span className="font-serif italic text-white">Meets Software Engineering</span>
        </h1>
        <p className="mt-5 text-base sm:text-lg text-white/60 max-w-3xl leading-relaxed">
          Founded in 2019 in Kolkata, PostersCraft began with a simple belief: Digital products must
          look visually stunning and perform with uncompromising engineering speed.
        </p>
      </section>

      {/* Story & Philosophy */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6 text-sm text-white/70 leading-relaxed">
            <h2 className="text-2xl sm:text-4xl font-light tracking-tight text-[#F5F5F0]">
              From Local Print Pioneers to <span className="font-serif italic text-white">Full-Stack Tech Studio</span>
            </h2>
            <p>
              In our early years, PostersCraft made a name for itself delivering high-precision visual
              posters, branding identity kits, and marketing collateral for businesses across West Bengal.
              As our clients grew, their digital demands evolved into custom web portals, cross-platform
              mobile apps, and cinematic video post-production.
            </p>
            <p>
              Instead of outsourcing or relying on sluggish WordPress templates, we invested heavily in
              modern full-stack engineering—adopting React, TypeScript, Next.js, and DaVinci Resolve
              Studio as our core toolsets.
            </p>
            <p>
              Today, PostersCraft operates as a multi-disciplinary studio: our administrative headquarters
              is in South Bankimpally, Madhyamgram, and our dedicated 1,200 sq.ft. production floor and
              color-grading suite is located on Baguiati Main Road near VIP Road.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-5 rounded-2xl bg-[#141414] border border-white/10">
                <div className="text-3xl font-bold font-mono text-[#F27D26]">2019</div>
                <div className="text-xs text-white/50 mt-1">Founded in Kolkata</div>
              </div>
              <div className="p-5 rounded-2xl bg-[#141414] border border-white/10">
                <div className="text-3xl font-bold font-mono text-[#E4E3E0]">100+</div>
                <div className="text-xs text-white/50 mt-1">Clients Served</div>
              </div>
              <div className="p-5 rounded-2xl bg-[#141414] border border-white/10">
                <div className="text-3xl font-bold font-mono text-[#F27D26]">1,200</div>
                <div className="text-xs text-white/50 mt-1">Sq.Ft. Baguiati Studio</div>
              </div>
            </div>
          </div>

          {/* Physical Locations Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-7 rounded-3xl bg-[#141414] border border-white/10 space-y-6">
              <h3 className="text-lg font-bold text-[#F5F5F0] flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#F27D26]" />
                <span>Our Physical Locations</span>
              </h3>

              <div className="space-y-4 text-xs">
                <div className="p-4 rounded-2xl bg-[#0A0A0A] border border-white/10 space-y-1">
                  <div className="font-bold text-[#F27D26] font-mono uppercase tracking-wider">
                    1. Administrative Headquarters
                  </div>
                  <div className="text-white font-medium">South Bankimpally, Madhyamgram</div>
                  <div className="text-white/50">Kolkata, West Bengal - 700129, India</div>
                </div>

                <div className="p-4 rounded-2xl bg-[#0A0A0A] border border-white/10 space-y-1">
                  <div className="font-bold text-[#E4E3E0] font-mono uppercase tracking-wider">
                    2. Production Floor &amp; Editing Lab
                  </div>
                  <div className="text-white font-medium">Baguiati Main Rd (near VIP Rd)</div>
                  <div className="text-white/50">Kolkata, West Bengal - 700059, India</div>
                  <div className="text-[11px] text-[#F27D26] pt-1">
                    1,200 Sq.Ft. Floor • Motorized Paper Backdrops • Lighting Grid
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 text-xs text-white/50">
                <span className="text-white font-semibold block mb-1">Visiting Hours:</span>
                Monday to Saturday: 10:00 AM - 7:30 PM (Prior appointment recommended).
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] mb-2">
            Standards &amp; Integrity
          </p>
          <h2 className="text-2xl sm:text-4xl font-light tracking-tight text-[#F5F5F0]">
            Our Operational <span className="font-serif italic text-white">Principles</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-7 rounded-2xl bg-[#141414] border border-white/10 space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#1F1F1F] text-[#F27D26] flex items-center justify-center border border-white/10">
              <Code2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#F5F5F0] text-base">Clean Code, Zero Bloat</h3>
            <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
              We never use bloated third-party page builders. Everything is hand-crafted with
              TypeScript, semantic HTML, and strict component architectures.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-[#141414] border border-white/10 space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#1F1F1F] text-[#E4E3E0] flex items-center justify-center border border-white/10">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#F5F5F0] text-base">Complete IP Handover</h3>
            <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
              You own your code repositories, design files, domains, and analytics accounts 100%. We
              never lock our clients into proprietary contracts.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-[#141414] border border-white/10 space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#1F1F1F] text-[#F27D26] flex items-center justify-center border border-white/10">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#F5F5F0] text-base">Scientific Growth</h3>
            <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
              Every marketing rupee spent is audited with server-side tracking, transparent dashboards,
              and ruthless conversion-rate optimization.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <CTASection />
    </div>
  );
};
