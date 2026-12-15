import React, { useEffect } from 'react';
import { Link } from '../lib/router';
import { ROUTES } from '../lib/links';
import { Terminal, Home, Layers, Camera, MapPin, Mail, Compass, ExternalLink } from 'lucide-react';
import { seoManager } from '../lib/seo-manager';

export const NotFoundPage: React.FC = () => {
  useEffect(() => {
    // Enforce 404 SEO directives in DOM: noindex, nofollow to prevent indexing broken URLs in GSC
    document.title = '404 - Page Not Found | PostersCraft';

    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', 'noindex, nofollow');

    let googlebotMeta = document.querySelector('meta[name="googlebot"]');
    if (!googlebotMeta) {
      googlebotMeta = document.createElement('meta');
      googlebotMeta.setAttribute('name', 'googlebot');
      document.head.appendChild(googlebotMeta);
    }
    googlebotMeta.setAttribute('content', 'noindex, nofollow');

    return () => {
      // Cleanup: will be overwritten on next route navigation by seoManager
    };
  }, []);

  return (
    <div className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
      <div className="w-16 h-16 rounded-2xl bg-[#EDE8DC] border border-[#D8D2C5] text-[#D9381E] mx-auto flex items-center justify-center shadow-lg shadow-black/40">
        <Terminal className="w-8 h-8" />
      </div>

      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 font-mono text-xs uppercase tracking-widest font-semibold">
          <span>HTTP Status 404</span>
          <span>•</span>
          <span>Endpoint Refactored</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-light text-[#141311] tracking-tight">
          Resource Not Found in <span className="font-serif italic text-[#D9381E]">Directory</span>
        </h1>
        <p className="text-sm text-[#524E46] max-w-lg mx-auto leading-relaxed">
          The requested URL does not match an active route on PostersCraft. If you were following a legacy link, our routing engine has normalized URL structures to eliminate duplicate paths.
        </p>
      </div>

      {/* Main navigation recommendations */}
      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
        <Link
          href={ROUTES.HOME}
          className="px-6 py-3 rounded-full bg-[#D9381E] hover:bg-[#B82B14] text-[#F6F3EC] font-bold text-xs uppercase tracking-widest flex items-center gap-2 shadow-md transition-all cursor-pointer"
        >
          <Home className="w-4 h-4" />
          <span>PostersCraft Home</span>
        </Link>

        <Link
          href={ROUTES.SERVICES}
          className="px-6 py-3 rounded-full bg-white hover:bg-[#EDE8DC] text-[#141311] hover:text-[#141311] font-bold text-xs uppercase tracking-wider border border-[#D8D2C5] transition-colors flex items-center gap-2 cursor-pointer"
        >
          <Layers className="w-4 h-4 text-[#D9381E]" />
          <span>Browse All Services</span>
        </Link>

        <Link
          href="/locations/barasat"
          className="px-6 py-3 rounded-full bg-white hover:bg-[#EDE8DC] text-[#141311] hover:text-[#141311] font-bold text-xs uppercase tracking-wider border border-[#D8D2C5] transition-colors flex items-center gap-2 cursor-pointer"
        >
          <MapPin className="w-4 h-4 text-emerald-400" />
          <span>Barasat Local Hub</span>
        </Link>

        <Link
          href={ROUTES.STUDIO}
          className="px-6 py-3 rounded-full bg-white hover:bg-[#EDE8DC] text-[#141311] hover:text-[#141311] font-bold text-xs uppercase tracking-wider border border-[#D8D2C5] transition-colors flex items-center gap-2 cursor-pointer"
        >
          <Camera className="w-4 h-4 text-[#E4E3E0]" />
          <span>Baguiati Studio</span>
        </Link>

        <Link
          href={ROUTES.CONTACT}
          className="px-6 py-3 rounded-full bg-white hover:bg-[#EDE8DC] text-[#141311] hover:text-[#141311] font-bold text-xs uppercase tracking-wider border border-[#D8D2C5] transition-colors flex items-center gap-2 cursor-pointer"
        >
          <Mail className="w-4 h-4 text-blue-400" />
          <span>Contact Team</span>
        </Link>
      </div>

      {/* Helpful Directory Guide */}
      <div className="mt-12 p-6 rounded-2xl bg-[#EDE8DC] border border-[#D8D2C5] text-left max-w-2xl mx-auto space-y-4">
        <div className="flex items-center gap-2 text-[#141311] text-xs font-mono uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4 text-[#D9381E]" />
          <span>Quick Directory Index</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <Link
            href="/services/web-development"
            className="p-3 rounded-xl bg-[#EDE8DC] hover:bg-[#EDE8DC] border border-[#E6E0D3] text-[#141311] hover:text-[#141311] transition-colors flex items-center justify-between"
          >
            <span>Web Development (Kolkata)</span>
            <span className="text-[#D9381E] font-mono text-[10px]">→</span>
          </Link>
          <Link
            href="/services/seo-marketing"
            className="p-3 rounded-xl bg-[#EDE8DC] hover:bg-[#EDE8DC] border border-[#E6E0D3] text-[#141311] hover:text-[#141311] transition-colors flex items-center justify-between"
          >
            <span>SEO &amp; Growth Marketing</span>
            <span className="text-[#D9381E] font-mono text-[10px]">→</span>
          </Link>
          <Link
            href="/services/mobile-app-development"
            className="p-3 rounded-xl bg-[#EDE8DC] hover:bg-[#EDE8DC] border border-[#E6E0D3] text-[#141311] hover:text-[#141311] transition-colors flex items-center justify-between"
          >
            <span>Mobile App Development</span>
            <span className="text-[#D9381E] font-mono text-[10px]">→</span>
          </Link>
          <Link
            href="/services/video-editing"
            className="p-3 rounded-xl bg-[#EDE8DC] hover:bg-[#EDE8DC] border border-[#E6E0D3] text-[#141311] hover:text-[#141311] transition-colors flex items-center justify-between"
          >
            <span>Video Editing Suite</span>
            <span className="text-[#D9381E] font-mono text-[10px]">→</span>
          </Link>
        </div>

        <div className="pt-2 text-[11px] text-[#736D63] flex items-center justify-between">
          <span>Search Console Status: Noindex 404 Guard Active</span>
          <a
            href="/sitemap.xml"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#524E46] hover:text-[#D9381E] flex items-center gap-1 font-mono transition-colors"
          >
            <span>View sitemap.xml</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};
