import React, { useState } from 'react';
import { siteConfig } from '../config/site';
import { ProjectBriefForm } from '../components/sections/ProjectBriefForm';
import { CTASection } from '../components/sections/CTASection';
import {
  Camera,
  MapPin,
  Clock,
  CheckCircle2,
  Mic,
  Lightbulb,
  Palette,
  ShieldCheck,
  Calendar,
  Phone,
  MessageCircle,
  Users,
} from 'lucide-react';

export const StudioPage: React.FC = () => {
  const [selectedSlotType, setSelectedSlotType] = useState<'half' | 'full' | 'podcast'>('half');

  const studioSpecs = [
    {
      title: '1,200 Sq.Ft. Production Floor',
      desc: 'Generous column-free shooting space with 11ft high ceiling and dark-mode ambient room lighting.',
      icon: Camera,
    },
    {
      title: 'Motorized Backdrop System',
      desc: 'Seamless 9ft paper rolls in Arctic White, Deep Black, Fashion Grey, Pastel Pink, and Sky Blue.',
      icon: Palette,
    },
    {
      title: 'Continuous & Strobe Lighting Grid',
      desc: 'Godox SL200W, Aputure Amaran 200d, Godox AD600 Pro strobes, 120cm octaboxes, lanterns, and C-stands.',
      icon: Lightbulb,
    },
    {
      title: 'Acoustic Podcast & Voiceover Suite',
      desc: 'Sound-dampened audio corner equipped with dual Shure SM7B microphones, Cloudlifters, and Focusrite Scarlett.',
      icon: Mic,
    },
    {
      title: 'Chroma Key Green Screen',
      desc: 'Evenly-lit seamless green cyclorama backdrop perfect for VFX, virtual production, and live streaming.',
      icon: ShieldCheck,
    },
    {
      title: 'Client Lounge & Vanity Station',
      desc: 'Private air-conditioned makeup vanity with Hollywood daylight bulbs, garment steamer, and high-speed fiber Wi-Fi.',
      icon: Users,
    },
  ];

  const packages = [
    {
      id: 'half',
      name: 'Half-Day Shoot Slot',
      duration: '4 Hours',
      price: '₹5,000',
      desc: 'Ideal for e-commerce catalog shoots, portrait sessions, and short-form video reels.',
      features: [
        '4 Hours Floor Access',
        '2 Godox/Aputure Lights Included',
        'Choice of 1 Paper Backdrop Roll',
        'Private Makeup Vanity',
        'Studio Assistant on Site',
      ],
    },
    {
      id: 'full',
      name: 'Full-Day Commercial Slot',
      duration: '8 Hours',
      price: '₹9,000',
      popular: true,
      desc: 'Perfect for commercial brand campaigns, fashion lookbooks, and intensive video productions.',
      features: [
        '8 Hours Floor Access',
        'Full Lighting Grid (4+ Lights & Modifiers)',
        'Access to All Paper & Green Backdrops',
        'Private Makeup Vanity & Steamer',
        'Dedicated Assistant & Tech Support',
        'Client Lounge & High-Speed Fiber Wi-Fi',
      ],
    },
    {
      id: 'podcast',
      name: 'Podcast & Audio Session',
      duration: '3 Hours',
      price: '₹4,000',
      desc: 'Configured for high-fidelity multi-mic interview recordings and video podcast production.',
      features: [
        '3 Hours Acoustic Suite Access',
        '2x Shure SM7B + Boom Arms',
        'Focusrite 4K Audio Interface',
        'Multi-Cam 4K Camera Rigging Options',
        'Studio Sound Engineer on Hand',
      ],
    },
  ];

  return (
    <div className="py-12 space-y-20">
      {/* Studio Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-[#D8D2C5] p-6 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D9381E]/5 rounded-full blur-3xl pointer-events-none" />

          <p className="text-[#D9381E] text-xs font-bold uppercase tracking-[0.3em] mb-4">
            Baguiati VIP Road Creative Studio
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <h1 className="text-3xl sm:text-5xl font-light text-[#141311] tracking-tight leading-tight">
                Kolkata&apos;s 1,200 Sq.Ft. <span className="font-serif italic text-[#D9381E]">Production Studio &amp; Podcast Lab</span>
              </h1>
              <p className="text-base sm:text-lg text-[#524E46] leading-relaxed max-w-2xl">
                A dedicated, sound-treated creative facility designed for professional photographers,
                filmmakers, D2C brands, and content creators. Book hourly or full-day slots with
                professional lighting and equipment included.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-[#524E46]">
                <span className="flex items-center gap-1.5 text-[#141311]">
                  <MapPin className="w-4 h-4 text-[#D9381E]" />
                  Baguiati Main Rd (near VIP Road), Kolkata 700059
                </span>
                <span className="flex items-center gap-1.5 text-[#141311]">
                  <Clock className="w-4 h-4 text-[#D9381E]" />
                  Open Mon - Sun: 9:00 AM - 9:00 PM
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 p-6 rounded-2xl bg-[#F6F3EC] border border-[#D8D2C5] space-y-4">
              <span className="text-xs font-mono text-[#D9381E] uppercase tracking-widest block font-bold">
                Instant Slot Reservation
              </span>
              <p className="text-xs text-[#736D63] leading-relaxed">
                Check available dates with our studio coordinator via WhatsApp or phone call.
              </p>

              <div className="space-y-2.5">
                <a
                  href={`https://wa.me/918981104129?text=${encodeURIComponent('Hi PostersCraft, I would like to check studio slot availability at Baguiati.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-full bg-[#D9381E] hover:bg-[#B82B14] text-[#F6F3EC] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
                >
                  <MessageCircle className="w-4 h-4 text-black" />
                  <span>Check Dates on WhatsApp</span>
                </a>

                <a
                  href={siteConfig.contact.phoneLink}
                  className="w-full py-3 px-4 rounded-full bg-[#EDE8DC] hover:bg-[#E6E0D3] text-[#141311] text-xs font-mono flex items-center justify-center gap-2 border border-[#D8D2C5]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D9381E]" />
                  <span>Call {siteConfig.contact.phoneFormatted}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Facilities & Amenities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-[#D9381E] text-xs font-bold uppercase tracking-[0.3em] mb-2">
            Facility Architecture
          </p>
          <h2 className="text-2xl sm:text-4xl font-light tracking-tight text-[#141311]">
            Built for Flawless <span className="font-serif italic text-[#D9381E]">Media Production</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#524E46] mt-2">
            Every square foot is engineered for seamless photography, videography, and livestreaming.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {studioSpecs.map((spec) => {
            const Icon = spec.icon;
            return (
              <div
                key={spec.title}
                className="p-6 rounded-2xl bg-white border border-[#D8D2C5] hover:border-[#B9B1A1] transition-all space-y-3"
              >
                <div className="w-10 h-10 rounded-full bg-[#EDE8DC] border border-[#D8D2C5] flex items-center justify-center text-[#D9381E]">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-[#141311] text-base">{spec.title}</h3>
                <p className="text-xs text-[#524E46] leading-relaxed">{spec.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-[#D9381E] text-xs font-bold uppercase tracking-[0.3em] mb-2">
            Rental Rates
          </p>
          <h2 className="text-2xl sm:text-4xl font-light tracking-tight text-[#141311]">
            Transparent <span className="font-serif italic text-[#D9381E]">Rental Pricing</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#524E46] mt-2">
            No surprise add-ons. Standard lighting, backdrops, and an on-site technician are always included.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl p-7 sm:p-9 flex flex-col justify-between border transition-all ${
                pkg.popular
                  ? 'bg-[#171717] border-[#D8D2C5] shadow-2xl relative'
                  : 'bg-white border-[#D8D2C5]'
              }`}
            >
              {pkg.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#141311] text-[#F6F3EC] text-[10px] font-bold font-mono uppercase tracking-widest">
                  Most Popular
                </span>
              )}

              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-[#141311] text-lg">{pkg.name}</h3>
                  <span className="text-xs font-mono text-[#524E46] bg-[#EDE8DC] px-2.5 py-0.5 rounded-full border border-[#E6E0D3]">
                    {pkg.duration}
                  </span>
                </div>
                <p className="text-xs text-[#736D63] mb-6">{pkg.desc}</p>

                <div className="mb-6">
                  <span className="text-3xl font-bold font-mono text-[#D9381E]">{pkg.price}</span>
                  <span className="text-xs text-[#736D63] font-mono ml-1.5">/ session</span>
                </div>

                <ul className="space-y-3 mb-8 border-t border-[#D8D2C5] pt-4">
                  {pkg.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-xs text-[#524E46]">
                      <CheckCircle2 className="w-4 h-4 text-[#D9381E] flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={`https://wa.me/918981104129?text=${encodeURIComponent(`Hi PostersCraft, I would like to reserve the ${pkg.name} (${pkg.price}) at Baguiati Studio.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-3.5 rounded-full font-bold text-xs uppercase tracking-widest text-center transition-all ${
                  pkg.popular
                    ? 'bg-[#D9381E] hover:bg-[#B82B14] text-[#F6F3EC] shadow-lg'
                    : 'bg-[#EDE8DC] hover:bg-[#E6E0D3] text-[#141311] border border-[#D8D2C5]'
                }`}
              >
                Reserve This Slot →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Brief Form Pre-Selected for Studio Booking */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ProjectBriefForm defaultService="Studio Booking (Baguiati)" />
      </section>

      {/* Bottom CTA */}
      <CTASection
        title="Need a custom multi-day studio schedule or production crew?"
        subtitle="We can provide complete camera kits (Sony FX3, A7IV), gimbal operators, hair/makeup artists, and post-production editors."
      />
    </div>
  );
};
