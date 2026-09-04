import React from 'react';
import { GitBranch, Wifi, CheckCircle2, ShieldCheck, MapPin } from 'lucide-react';
import { Link } from '../../lib/router';
import { ROUTES } from '../../lib/links';

export const StatusBar: React.FC = () => {
  return (
    <footer
      aria-label="IDE Status Bar"
      className="hidden sm:flex items-center justify-between h-7 px-3 bg-[#070707] border-t border-white/10 text-[11px] font-mono text-white/40 select-none z-30"
    >
      {/* Left items */}
      <div className="flex items-center space-x-4">
        <span className="flex items-center gap-1.5 text-[#F27D26]">
          <GitBranch className="w-3 h-3" />
          <span>main</span>
        </span>
        <span className="flex items-center gap-1.5 text-white/70">
          <CheckCircle2 className="w-3 h-3 text-[#E4E3E0]" />
          <span>0 Errors</span>
        </span>
        <span className="hidden md:flex items-center gap-1 text-white/30">
          <span>React 19</span>
          <span>•</span>
          <span>TypeScript 5.8</span>
          <span>•</span>
          <span>Tailwind v4</span>
        </span>
      </div>

      {/* Right items */}
      <div className="flex items-center space-x-4">
        <span className="flex items-center gap-1 text-white/50">
          <MapPin className="w-3 h-3 text-[#F27D26]" />
          <span>Madhyamgram &amp; Baguiati, Kolkata</span>
        </span>
        <span className="hidden lg:inline text-white/30">UTF-8</span>
        <Link
          href={ROUTES.FAQ}
          className="hover:text-white transition-colors flex items-center gap-1"
        >
          <ShieldCheck className="w-3 h-3 text-[#F27D26]" />
          <span>Verified Studio</span>
        </Link>
        <span className="flex items-center gap-1 text-[#F27D26]">
          <Wifi className="w-3 h-3 text-[#F27D26]" />
          <span>Live</span>
        </span>
      </div>
    </footer>
  );
};
