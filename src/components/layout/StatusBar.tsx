import React from 'react';
import { GitBranch, CheckCircle2, ShieldCheck, MapPin, Search } from 'lucide-react';
import { Link } from '../../lib/router';
import { ROUTES } from '../../lib/links';

interface StatusBarProps {
  onOpenSeoInspector?: () => void;
}

export const StatusBar: React.FC<StatusBarProps> = ({ onOpenSeoInspector }) => {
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

        {/* SEO Manager Status Badge / Button */}
        {onOpenSeoInspector && (
          <button
            onClick={onOpenSeoInspector}
            title="Open Centralized SEO Metadata Manager (Ctrl+Shift+S)"
            className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 transition-colors cursor-pointer"
          >
            <Search className="w-3 h-3" />
            <span className="font-semibold">SEO: 100% Crawlable</span>
          </button>
        )}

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
        <span className="flex items-center gap-1 text-[#10b981]">
          <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
          <span>Live Indexing</span>
        </span>
      </div>
    </footer>
  );
};
