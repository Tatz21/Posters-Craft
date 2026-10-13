import React from 'react';
import { Link } from '../../lib/router';
import { siteConfig } from '../../config/site';
import { footerSections } from '../../config/navigation';
import { ROUTES } from '../../lib/links';
import { Logo } from '../ui/Logo';
import {
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  Instagram,
  Terminal,
  Shield,
  Heart,
} from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#070707] border-t border-white/10 text-neutral-300 font-sans pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href={ROUTES.HOME} className="inline-block group focus:outline-none" aria-label="PostersCraft Home">
              <Logo size="lg" />
            </Link>

            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-sm">
              Creative digital engineering &amp; media production studio founded in 2019. We craft
              high-performance web apps, native mobile software, cinematic video edits, and ROI-driven marketing campaigns.
            </p>

            {/* Verified Studio Badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#141414] border border-white/10 text-xs font-mono text-[#F27D26]">
                <Terminal className="w-3.5 h-3.5 flex-shrink-0" />
                Since {siteConfig.sinceYear}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#141414] border border-white/10 text-xs font-mono text-neutral-200">
                <Shield className="w-3.5 h-3.5 text-[#E4E3E0] flex-shrink-0" />
                100+ Verified Clients
              </span>
            </div>

            {/* Direct Contact List */}
            <div className="pt-2 space-y-2 text-xs">
              <a
                href={siteConfig.contact.phoneLink}
                aria-label={`Call PostersCraft studio directly at ${siteConfig.contact.phoneFormatted}`}
                className="min-h-[44px] px-3 py-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 flex items-center gap-2.5 text-neutral-200 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#F27D26] flex-shrink-0" />
                <span className="font-mono font-medium">{siteConfig.contact.phoneFormatted}</span>
              </a>
              <a
                href={siteConfig.contact.emailLink}
                aria-label={`Send an email inquiry to ${siteConfig.contact.email}`}
                className="min-h-[44px] px-3 py-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 flex items-center gap-2.5 text-neutral-200 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#F27D26] flex-shrink-0" />
                <span className="font-medium">{siteConfig.contact.email}</span>
              </a>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#F5F5F0] mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26]"></span>
              Core Services
            </h3>
            <ul className="space-y-1 text-xs sm:text-sm">
              {footerSections.services.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="min-h-[36px] py-1.5 text-neutral-300 hover:text-white transition-colors inline-flex items-center w-full text-xs sm:text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Company & Studio */}
          <div>
            <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#F5F5F0] mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E4E3E0]"></span>
              Company &amp; Work
            </h3>
            <ul className="space-y-1 text-xs sm:text-sm">
              {footerSections.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="min-h-[36px] py-1.5 text-neutral-300 hover:text-white transition-colors inline-flex items-center w-full text-xs sm:text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Locations & Associated Studios */}
          <div>
            <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#F5F5F0] mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26]"></span>
              Our Locations
            </h3>
            <div className="space-y-4 text-xs">
              <div className="space-y-1">
                <span className="font-semibold text-neutral-200 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#F27D26] flex-shrink-0" />
                  Headquarters:
                </span>
                <p className="text-neutral-300 leading-relaxed pl-5">
                  South Bankimpally, Madhyamgram, Kolkata, West Bengal - 700129
                </p>
              </div>

              <div className="space-y-1">
                <span className="font-semibold text-neutral-200 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#F27D26] flex-shrink-0" />
                  Production Studio:
                </span>
                <p className="text-neutral-300 leading-relaxed pl-5">
                  Baguiati Main Rd (near VIP Rd), Kolkata - 700059 (1,200 sq.ft. Floor)
                </p>
              </div>

              {/* West Bengal Hubs */}
              <div className="pt-2 space-y-3">
                <span className="text-xs font-mono font-bold text-neutral-100 uppercase tracking-wider block">
                  REGIONAL SERVICE HUBS:
                </span>
                <div className="flex flex-wrap gap-2.5 text-xs">
                  <Link
                    href="/locations/kolkata"
                    className="min-h-[48px] px-4 py-3 rounded-lg bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-xs font-mono font-medium text-neutral-200 hover:text-[#F27D26] transition-colors inline-flex items-center justify-center focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                  >
                    Kolkata
                  </Link>
                  <Link
                    href="/locations/howrah"
                    className="min-h-[48px] px-4 py-3 rounded-lg bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-xs font-mono font-medium text-neutral-200 hover:text-[#F27D26] transition-colors inline-flex items-center justify-center focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                  >
                    Howrah
                  </Link>
                  <Link
                    href="/locations/siliguri"
                    className="min-h-[48px] px-4 py-3 rounded-lg bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-xs font-mono font-medium text-neutral-200 hover:text-[#F27D26] transition-colors inline-flex items-center justify-center focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                  >
                    Siliguri
                  </Link>
                  <Link
                    href="/locations/durgapur"
                    className="min-h-[48px] px-4 py-3 rounded-lg bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-xs font-mono font-medium text-neutral-200 hover:text-[#F27D26] transition-colors inline-flex items-center justify-center focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                  >
                    Durgapur
                  </Link>
                  <Link
                    href="/locations/new-town"
                    className="min-h-[48px] px-4 py-3 rounded-lg bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-xs font-mono font-medium text-neutral-200 hover:text-[#F27D26] transition-colors inline-flex items-center justify-center focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                  >
                    New Town
                  </Link>
                  <Link
                    href="/locations/asansol"
                    className="min-h-[48px] px-4 py-3 rounded-lg bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-xs font-mono font-medium text-neutral-200 hover:text-[#F27D26] transition-colors inline-flex items-center justify-center focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                  >
                    Asansol
                  </Link>
                  <Link
                    href="/locations/barasat"
                    className="min-h-[48px] px-4 py-3 rounded-lg bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-xs font-mono font-medium text-neutral-200 hover:text-[#F27D26] transition-colors inline-flex items-center justify-center focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                  >
                    Barasat
                  </Link>
                </div>
                <Link
                  href={ROUTES.LOCATIONS}
                  className="min-h-[48px] py-3 inline-flex items-center text-xs text-[#F27D26] hover:underline font-mono font-bold focus:outline-none"
                >
                  View All 20 WB Cities &amp; 30 States →
                </Link>
              </div>

              <div className="pt-2">
                <span className="text-xs font-mono font-bold text-neutral-100 uppercase tracking-wider block mb-3">
                  OFFICIAL NETWORK:
                </span>
                <div className="flex flex-col space-y-3">
                  <a
                    href={siteConfig.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit PostersCraft official Instagram profile (@posterscraft_official)"
                    title="PostersCraft Instagram (@posterscraft_official)"
                    className="min-h-[48px] px-4 py-3 rounded-lg bg-white/[0.05] hover:bg-white/[0.10] border border-white/10 text-xs font-semibold text-neutral-200 hover:text-white transition-colors flex items-center gap-3 focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                  >
                    <Instagram className="w-4 h-4 text-[#F27D26] flex-shrink-0" />
                    <span>Instagram @posterscraft_official</span>
                    <ExternalLink className="w-3.5 h-3.5 text-neutral-400 ml-auto" />
                  </a>
                  <a
                    href={siteConfig.socials.luminaStudio}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Lumina Studio official partner website"
                    title="Lumina Studio Official Website"
                    className="min-h-[48px] px-4 py-3 rounded-lg bg-white/[0.05] hover:bg-white/[0.10] border border-white/10 text-xs font-semibold text-neutral-200 hover:text-white transition-colors flex items-center gap-3 focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                  >
                    <ExternalLink className="w-4 h-4 text-[#F27D26] flex-shrink-0" />
                    <span>Lumina Studio</span>
                    <ExternalLink className="w-3.5 h-3.5 text-neutral-400 ml-auto" />
                  </a>
                  <a
                    href={siteConfig.socials.theTimeliners}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit The Timeliners Kolkata photography partner website"
                    title="The Timeliners Kolkata Official Website"
                    className="min-h-[48px] px-4 py-3 rounded-lg bg-white/[0.05] hover:bg-white/[0.10] border border-white/10 text-xs font-semibold text-neutral-200 hover:text-white transition-colors flex items-center gap-3 focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                  >
                    <ExternalLink className="w-4 h-4 text-[#F27D26] flex-shrink-0" />
                    <span>The Timeliners Kolkata</span>
                    <ExternalLink className="w-3.5 h-3.5 text-neutral-400 ml-auto" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-200 gap-4">
          <div className="flex items-center gap-2">
            <span className="font-medium text-neutral-200">© {new Date().getFullYear()} PostersCraft Studio. All rights reserved.</span>
          </div>

          {/* Technical and Machine Links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs">
            {footerSections.legal.map((item) => {
              const isFile = item.href.endsWith('.xml') || item.href.endsWith('.txt');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  target={isFile ? '_blank' : undefined}
                  rel={isFile ? 'noopener noreferrer' : undefined}
                  className="min-h-[48px] py-3 px-2 text-neutral-200 hover:text-white transition-colors inline-flex items-center gap-1.5 font-medium focus:outline-none focus:underline"
                >
                  <span>{item.label}</span>
                  {isFile && <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};
