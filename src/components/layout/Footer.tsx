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
    <footer className="bg-[#070707] border-t border-white/10 text-white/50 font-sans pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href={ROUTES.HOME} className="inline-block group focus:outline-none">
              <Logo size="lg" />
            </Link>

            <p className="text-xs sm:text-sm text-white/60 leading-relaxed max-w-sm">
              Creative digital engineering &amp; media production studio founded in 2019. We craft
              high-performance web apps, native mobile software, cinematic video edits, and ROI-driven marketing campaigns.
            </p>

            {/* Verified Studio Badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#141414] border border-white/10 text-[11px] font-mono text-[#F27D26]">
                <Terminal className="w-3 h-3" />
                Since {siteConfig.sinceYear}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#141414] border border-white/10 text-[11px] font-mono text-white/70">
                <Shield className="w-3 h-3 text-[#E4E3E0]" />
                100+ Verified Clients
              </span>
            </div>

            {/* Direct Contact List */}
            <div className="pt-2 space-y-2 text-xs">
              <a
                href={siteConfig.contact.phoneLink}
                className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#F27D26] flex-shrink-0" />
                <span className="font-mono">{siteConfig.contact.phoneFormatted}</span>
              </a>
              <a
                href={siteConfig.contact.emailLink}
                className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#F27D26] flex-shrink-0" />
                <span>{siteConfig.contact.email}</span>
              </a>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#F5F5F0] mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26]"></span>
              Core Services
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {footerSections.services.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/60 hover:text-white transition-colors block text-xs sm:text-sm"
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
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {footerSections.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/60 hover:text-white transition-colors block text-xs sm:text-sm"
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
                <span className="font-semibold text-white/80 flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-[#F27D26]" />
                  Headquarters:
                </span>
                <p className="text-white/50 leading-relaxed">
                  South Bankimpally, Madhyamgram, Kolkata, West Bengal - 700129
                </p>
              </div>

              <div className="space-y-1">
                <span className="font-semibold text-white/80 flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-[#F27D26]" />
                  Production Studio:
                </span>
                <p className="text-white/50 leading-relaxed">
                  Baguiati Main Rd (near VIP Rd), Kolkata - 700059 (1,200 sq.ft. Floor)
                </p>
              </div>

              {/* West Bengal Hubs */}
              <div className="pt-1 space-y-1.5">
                <span className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] block">
                  Regional Service Hubs:
                </span>
                <div className="flex flex-wrap gap-x-2 gap-y-1 text-[11px] text-white/60">
                  <Link href="/locations/kolkata" className="hover:text-[#F27D26] transition-colors">Kolkata</Link>
                  <span>•</span>
                  <Link href="/locations/howrah" className="hover:text-[#F27D26] transition-colors">Howrah</Link>
                  <span>•</span>
                  <Link href="/locations/siliguri" className="hover:text-[#F27D26] transition-colors">Siliguri</Link>
                  <span>•</span>
                  <Link href="/locations/durgapur" className="hover:text-[#F27D26] transition-colors">Durgapur</Link>
                  <span>•</span>
                  <Link href="/locations/new-town" className="hover:text-[#F27D26] transition-colors">New Town</Link>
                  <span>•</span>
                  <Link href="/locations/asansol" className="hover:text-[#F27D26] transition-colors">Asansol</Link>
                </div>
                <Link
                  href={ROUTES.LOCATIONS}
                  className="text-xs text-[#F27D26] hover:underline font-mono font-bold block pt-1"
                >
                  View All 20 WB Cities &amp; 30 States →
                </Link>
              </div>

              <div className="pt-2">
                <span className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] block mb-2">
                  Official Network:
                </span>
                <div className="flex flex-col space-y-1 text-white/50">
                  <a
                    href={siteConfig.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit PostersCraft official Instagram profile (@posterscraft_official)"
                    title="PostersCraft Instagram (@posterscraft_official)"
                    className="hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <Instagram className="w-3.5 h-3.5 text-[#F27D26]" />
                    <span>Instagram @posterscraft_official</span>
                  </a>
                  <a
                    href={siteConfig.socials.luminaStudio}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Lumina Studio official partner website"
                    title="Lumina Studio Official Website"
                    className="hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3 h-3 text-white/60" />
                    <span>Lumina Studio</span>
                  </a>
                  <a
                    href={siteConfig.socials.theTimeliners}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit The Timeliners Kolkata photography partner website"
                    title="The Timeliners Kolkata Official Website"
                    className="hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3 h-3 text-white/60" />
                    <span>The Timeliners Kolkata</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-white/40 gap-4">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} PostersCraft Studio. All rights reserved.</span>
          </div>

          {/* Technical and Machine Links */}
          <div className="flex flex-wrap items-center gap-4 text-xs">
            {footerSections.legal.map((item) => {
              const isFile = item.href.endsWith('.xml') || item.href.endsWith('.txt');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  target={isFile ? '_blank' : undefined}
                  rel={isFile ? 'noopener noreferrer' : undefined}
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>{item.label}</span>
                  {isFile && <ExternalLink className="w-2.5 h-2.5 text-white/40" />}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};
