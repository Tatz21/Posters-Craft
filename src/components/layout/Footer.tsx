import React from 'react';
import { Link } from '../../lib/router';
import { siteConfig } from '../../config/site';
import { footerSections } from '../../config/navigation';
import { ROUTES } from '../../lib/links';
import { Logo } from '../ui/Logo';
import { Phone, Mail, MapPin, ExternalLink, Shield, Award } from 'lucide-react';

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#171614] text-[#BEB8AA] border-t border-[#2D2A26] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-5">
            <Link href={ROUTES.HOME} className="inline-block group focus:outline-none" aria-label="PostersCraft Home">
              <Logo size="lg" variant="dark" />
            </Link>

            <p className="text-sm text-[#BEB8AA] leading-relaxed max-w-sm">
              Kolkata&apos;s print-inspired digital engineering and creative production studio since 2019.
              Custom web apps, mobile software, 4K film production, and measurable growth marketing.
            </p>

            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#211F1C] border border-white/10 text-xs font-mono text-[#F6F3EC] tabular-nums">
                <Award className="w-3.5 h-3.5 text-[#D9381E]" />
                Since {siteConfig.sinceYear}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#211F1C] border border-white/10 text-xs font-mono text-[#F6F3EC] tabular-nums">
                <Shield className="w-3.5 h-3.5 text-[#D9381E]" />
                100+ Verified Clients
              </span>
            </div>

            <div className="pt-1 space-y-2 text-xs max-w-sm">
              <a
                href={siteConfig.contact.phoneLink}
                aria-label={`Call PostersCraft studio directly at ${siteConfig.contact.phoneFormatted}`}
                className="min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#211F1C] hover:bg-[#2B2824] border border-white/10 flex items-center gap-2.5 text-[#F6F3EC] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D9381E] flex-shrink-0" />
                <span className="font-mono font-medium tabular-nums">{siteConfig.contact.phoneFormatted}</span>
              </a>
              <a
                href={siteConfig.contact.emailLink}
                aria-label={`Send an email inquiry to ${siteConfig.contact.email}`}
                className="min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#211F1C] hover:bg-[#2B2824] border border-white/10 flex items-center gap-2.5 text-[#F6F3EC] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#D9381E] flex-shrink-0" />
                <span className="font-medium">{siteConfig.contact.email}</span>
              </a>
            </div>
          </div>

          {/* Core Services */}
          <div>
            <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#F6F3EC] mb-4">
              Core Services
            </h3>
            <ul className="space-y-1 text-sm">
              {footerSections.services.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="py-1.5 text-[#BEB8AA] hover:text-[#F6F3EC] transition-colors inline-flex items-center w-full text-xs sm:text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Work */}
          <div>
            <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#F6F3EC] mb-4">
              Company &amp; Work
            </h3>
            <ul className="space-y-1 text-sm">
              {footerSections.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="py-1.5 text-[#BEB8AA] hover:text-[#F6F3EC] transition-colors inline-flex items-center w-full text-xs sm:text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations & Network */}
          <div>
            <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#F6F3EC] mb-4">
              Our Locations
            </h3>
            <div className="space-y-4 text-xs">
              <div className="space-y-1">
                <span className="font-semibold text-[#F6F3EC] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D9381E] flex-shrink-0" />
                  Headquarters
                </span>
                <p className="text-[#BEB8AA] leading-relaxed pl-5">
                  South Bankimpally, Madhyamgram, Kolkata, West Bengal - 700129
                </p>
              </div>

              <div className="space-y-1">
                <span className="font-semibold text-[#F6F3EC] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D9381E] flex-shrink-0" />
                  Production Studio
                </span>
                <p className="text-[#BEB8AA] leading-relaxed pl-5">
                  Baguiati Main Rd (near VIP Rd), Kolkata - 700059 (1,200 sq.ft. Floor)
                </p>
              </div>

              <div className="pt-1 space-y-2.5">
                <span className="text-[11px] font-mono font-semibold text-[#F6F3EC] uppercase tracking-wider block">
                  Regional Hubs
                </span>
                <div className="flex flex-wrap gap-1.5 text-xs">
                  {['kolkata', 'howrah', 'siliguri', 'durgapur', 'new-town', 'asansol', 'barasat'].map(
                    (city) => (
                      <Link
                        key={city}
                        href={`/locations/${city}`}
                        className="px-2.5 py-1.5 rounded-md bg-[#211F1C] hover:bg-[#D9381E] border border-white/10 text-xs font-medium text-[#F6F3EC] transition-colors capitalize"
                      >
                        {city.replace('-', ' ')}
                      </Link>
                    )
                  )}
                </div>
                <Link
                  href={ROUTES.LOCATIONS}
                  className="inline-flex items-center text-xs text-[#F6F3EC] hover:text-[#D9381E] underline font-medium"
                >
                  View All 20 WB Cities &amp; 30 States →
                </Link>
              </div>

              <div className="pt-2 space-y-2">
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit PostersCraft official Instagram profile (@posterscraft_official)"
                  className="min-h-[40px] px-3 py-2 rounded-lg bg-[#211F1C] hover:bg-[#2B2824] border border-white/10 text-xs font-medium text-[#F6F3EC] transition-colors flex items-center gap-2.5"
                >
                  <InstagramIcon className="w-4 h-4 text-[#D9381E] flex-shrink-0" />
                  <span>@posterscraft_official</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#BEB8AA] ml-auto" />
                </a>
                <a
                  href={siteConfig.socials.luminaStudio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] px-3 py-2 rounded-lg bg-[#211F1C] hover:bg-[#2B2824] border border-white/10 text-xs font-medium text-[#F6F3EC] transition-colors flex items-center gap-2.5"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#D9381E] flex-shrink-0" />
                  <span>Lumina Studio</span>
                </a>
                <a
                  href={siteConfig.socials.theTimeliners}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] px-3 py-2 rounded-lg bg-[#211F1C] hover:bg-[#2B2824] border border-white/10 text-xs font-medium text-[#F6F3EC] transition-colors flex items-center gap-2.5"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#D9381E] flex-shrink-0" />
                  <span>The Timeliners Kolkata</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Machine Links */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#BEB8AA] gap-4">
          <span>© {new Date().getFullYear()} PostersCraft Studio. All rights reserved.</span>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            {footerSections.legal.map((item) => {
              const isFile = item.href.endsWith('.xml') || item.href.endsWith('.txt');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  target={isFile ? '_blank' : undefined}
                  rel={isFile ? 'noopener noreferrer' : undefined}
                  className="py-1.5 text-[#BEB8AA] hover:text-[#F6F3EC] transition-colors inline-flex items-center gap-1 font-medium"
                >
                  <span>{item.label}</span>
                  {isFile && <ExternalLink className="w-3 h-3" />}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};
