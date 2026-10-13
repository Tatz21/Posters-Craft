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
      <div className="w-16 h-16 rounded-2xl bg-[#1F1F1F] border border-white/10 text-[#F27D26] mx-auto flex items-center justify-center shadow-lg shadow-black/40">
        <Terminal className="w-8 h-8" />
      </div>

      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 font-mono text-xs uppercase tracking-widest font-semibold">
          <span>HTTP Status 404</span>
          <span>•</span>
          <span>Endpoint Refactored</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-light text-[#F5F5F0] tracking-tight">
          Resource Not Found in <span className="font-serif italic text-[#F27D26]">Directory</span>
        </h1>
        <p className="text-sm text-white/60 max-w-lg mx-auto leading-relaxed">
          The requested URL does not match an active route on PostersCraft. If you were following a legacy link, our routing engine has normalized URL structures to eliminate duplicate paths.
        </p>
      </div>

      {/* Main navigation recommendations */}
      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
        <Link
          href={ROUTES.HOME}
          className="px-6 py-3 rounded-full bg-[#E4E3E0] hover:bg-white text-black font-bold text-xs uppercase tracking-widest flex items-center gap-2 shadow-md transition-all cursor-pointer"
        >
          <Home className="w-4 h-4" />
          <span>PostersCraft Home</span>
        </Link>

        <Link
          href={ROUTES.SERVICES}
          className="px-6 py-3 rounded-full bg-[#141414] hover:bg-[#1F1F1F] text-white/80 hover:text-white font-bold text-xs uppercase tracking-wider border border-white/10 transition-colors flex items-center gap-2 cursor-pointer"
        >
          <Layers className="w-4 h-4 text-[#F27D26]" />
          <span>Browse All Services</span>
        </Link>

        <Link
          href="/locations/barasat"
          className="px-6 py-3 rounded-full bg-[#141414] hover:bg-[#1F1F1F] text-white/80 hover:text-white font-bold text-xs uppercase tracking-wider border border-white/10 transition-colors flex items-center gap-2 cursor-pointer"
        >
          <MapPin className="w-4 h-4 text-emerald-400" />
          <span>Barasat Local Hub</span>
        </Link>

        <Link
          href={ROUTES.STUDIO}
          className="px-6 py-3 rounded-full bg-[#141414] hover:bg-[#1F1F1F] text-white/80 hover:text-white font-bold text-xs uppercase tracking-wider border border-white/10 transition-colors flex items-center gap-2 cursor-pointer"
        >
          <Camera className="w-4 h-4 text-[#E4E3E0]" />
          <span>Baguiati Studio</span>
        </Link>

        <Link
          href={ROUTES.CONTACT}
          className="px-6 py-3 rounded-full bg-[#141414] hover:bg-[#1F1F1F] text-white/80 hover:text-white font-bold text-xs uppercase tracking-wider border border-white/10 transition-colors flex items-center gap-2 cursor-pointer"
        >
          <Mail className="w-4 h-4 text-blue-400" />
          <span>Contact Team</span>
        </Link>
      </div>

      {/* Helpful Directory Guide */}
      <div className="mt-12 p-6 rounded-2xl bg-[#121212] border border-white/10 text-left max-w-2xl mx-auto space-y-4">
        <div className="flex items-center gap-2 text-white/80 text-xs font-mono uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4 text-[#F27D26]" />
          <span>Quick Directory Index</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <Link
            href="/services/web-development"
            className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-white/80 hover:text-white transition-colors flex items-center justify-between"
          >
            <span>Web Development (Kolkata)</span>
            <span className="text-[#F27D26] font-mono text-[10px]">→</span>
          </Link>
          <Link
            href="/services/seo-marketing"
            className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-white/80 hover:text-white transition-colors flex items-center justify-between"
          >
            <span>SEO &amp; Growth Marketing</span>
            <span className="text-[#F27D26] font-mono text-[10px]">→</span>
          </Link>
          <Link
            href="/services/mobile-app-development"
            className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-white/80 hover:text-white transition-colors flex items-center justify-between"
          >
            <span>Mobile App Development</span>
            <span className="text-[#F27D26] font-mono text-[10px]">→</span>
          </Link>
          <Link
            href="/services/video-editing"
            className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-white/80 hover:text-white transition-colors flex items-center justify-between"
          >
            <span>Video Editing Suite</span>
            <span className="text-[#F27D26] font-mono text-[10px]">→</span>
          </Link>
        </div>

        <div className="pt-2 text-[11px] text-white/40 flex items-center justify-between">
          <span>Search Console Status: Noindex 404 Guard Active</span>
          <a
            href="/sitemap.xml"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-[#F27D26] flex items-center gap-1 font-mono transition-colors"
          >
            <span>View sitemap.xml</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};
