import React from 'react';
import { siteConfig } from '../config/site';
import { ProjectBriefForm } from '../components/sections/ProjectBriefForm';
import { CTASection } from '../components/sections/CTASection';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  return (
    <div className="py-12 space-y-20">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
        <p className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] mb-4">
          Direct Contact
        </p>
        <h1 className="text-3xl sm:text-6xl font-light text-[#F5F5F0] tracking-tight">
          Let&apos;s Build Something <span className="font-serif italic text-white">Extraordinary</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-white/60 max-w-3xl leading-relaxed">
          Reach out for project consultations, technical audits, or to schedule a studio session at
          our 1,200 sq.ft. facility in Baguiati, Kolkata.
        </p>
      </section>

      {/* Contact Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Phone */}
          <div className="p-6 rounded-2xl bg-[#141414] border border-white/10 space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#1F1F1F] text-[#F27D26] flex items-center justify-center border border-white/10">
              <Phone className="w-5 h-5" />
            </div>
            <span className="text-xs font-mono text-white/40 uppercase tracking-widest block font-bold">
              Phone Support
            </span>
            <a
              href={siteConfig.contact.phoneLink}
              className="text-base font-bold text-white hover:text-[#F27D26] transition-colors block font-mono"
            >
              {siteConfig.contact.phoneFormatted}
            </a>
            <p className="text-xs text-white/50">Available Mon - Sat, 10am - 8pm IST</p>
          </div>

          {/* WhatsApp */}
          <div className="p-6 rounded-2xl bg-[#141414] border border-white/10 space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#1F1F1F] text-[#25D366] flex items-center justify-center border border-white/10">
              <MessageCircle className="w-5 h-5" />
            </div>
            <span className="text-xs font-mono text-white/40 uppercase tracking-widest block font-bold">
              WhatsApp Chat
            </span>
            <a
              href={siteConfig.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base font-bold text-[#E4E3E0] hover:text-white transition-colors block"
            >
              Chat on WhatsApp →
            </a>
            <p className="text-xs text-white/50">Instant routing to engineering lead</p>
          </div>

          {/* Email */}
          <div className="p-6 rounded-2xl bg-[#141414] border border-white/10 space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#1F1F1F] text-[#F27D26] flex items-center justify-center border border-white/10">
              <Mail className="w-5 h-5" />
            </div>
            <span className="text-xs font-mono text-white/40 uppercase tracking-widest block font-bold">
              Official Email
            </span>
            <a
              href={siteConfig.contact.emailLink}
              className="text-base font-bold text-white hover:text-[#F27D26] transition-colors block truncate"
            >
              {siteConfig.contact.email}
            </a>
            <p className="text-xs text-white/50">Response within 4 hours</p>
          </div>

          {/* Studio Hours */}
          <div className="p-6 rounded-2xl bg-[#141414] border border-white/10 space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#1F1F1F] text-[#E4E3E0] flex items-center justify-center border border-white/10">
              <Clock className="w-5 h-5" />
            </div>
            <span className="text-xs font-mono text-white/40 uppercase tracking-widest block font-bold">
              Working Hours
            </span>
            <div className="text-base font-bold text-white font-mono">10:00 - 19:30</div>
            <p className="text-xs text-white/50">Monday through Saturday</p>
          </div>
        </div>
      </section>

      {/* Main Interactive Form & Location Details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Brief Form */}
          <div className="lg:col-span-7">
            <ProjectBriefForm />
          </div>

          {/* Location Map Visual & Visit Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-3xl bg-[#141414] border border-white/10 space-y-6">
              <h3 className="text-xl font-bold text-[#F5F5F0] flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#F27D26]" />
                <span>Our Physical Addresses in Kolkata</span>
              </h3>

              {/* Location 1: Headquarters */}
              <div className="p-5 rounded-2xl bg-[#0A0A0A] border border-white/10 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-[#F27D26] uppercase tracking-wider">
                    Headquarters &amp; Accounts
                  </span>
                  <span className="text-[10px] text-white/40 font-mono">Madhyamgram</span>
                </div>
                <div className="text-sm font-semibold text-white">PostersCraft Digital Studio</div>
                <p className="text-xs text-white/50 leading-relaxed">
                  South Bankimpally, Madhyamgram, Kolkata, West Bengal - 700129, India
                </p>
              </div>

              {/* Location 2: Baguiati Studio */}
              <div className="p-5 rounded-2xl bg-[#0A0A0A] border border-white/10 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-[#E4E3E0] uppercase tracking-wider">
                    1,200 Sq.Ft. Production Floor
                  </span>
                  <span className="text-[10px] text-[#F27D26] font-mono">Baguiati VIP Rd</span>
                </div>
                <div className="text-sm font-semibold text-white">PostersCraft Creative Studio</div>
                <p className="text-xs text-white/50 leading-relaxed">
                  Baguiati Main Road (near VIP Road), Kolkata, West Bengal - 700059, India
                </p>
                <div className="text-[11px] text-white/40 pt-1">
                  Equipped with Godox/Aputure lighting grid, motorized backdrops, soundproof podcast suite.
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#1A1A1A] border border-white/10 text-xs text-white/70 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#F27D26]" />
                <span>
                  All client meetings at our Baguiati studio or Madhyamgram office require a prior
                  confirmed booking or appointment.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <CTASection />
    </div>
  );
};
