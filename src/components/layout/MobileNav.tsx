import React, { useState } from 'react';
import { Link, useRouter } from '../../lib/router';
import { ROUTES } from '../../lib/links';
import { siteConfig } from '../../config/site';
import { ThemeToggle } from '../../lib/theme';
import {
  Home,
  Grid,
  Video,
  Briefcase,
  Layers,
  X,
  PhoneCall,
  MessageSquare,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Tag,
  Info,
  HelpCircle,
} from 'lucide-react';

export const MobileNav: React.FC = () => {
  const { currentPath } = useRouter();
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  // 4 Primary PWA Bottom Dock Navigation Items + 1 More Menu trigger
  const primaryTabs = [
    { label: 'Home', href: ROUTES.HOME, icon: Home },
    { label: 'Services', href: ROUTES.SERVICES, icon: Grid },
    { label: 'Studio', href: ROUTES.STUDIO, icon: Video },
    { label: 'Works', href: ROUTES.PORTFOLIO, icon: Briefcase },
  ];

  return (
    <>
      {/* Native PWA Bottom App Dock */}
      <nav
        aria-label="PWA Bottom Navigation Bar"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-xl border-t border-white/10 px-3 py-1.5 pb-2 transition-all duration-300"
        style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}
      >
        <div className="flex items-center justify-around max-w-md mx-auto">
          {primaryTabs.map((tab) => {
            const isActive =
              tab.href === ROUTES.HOME
                ? currentPath === ROUTES.HOME
                : currentPath.startsWith(tab.href);
            const Icon = tab.icon;

            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`relative flex flex-col items-center justify-center py-1 px-3 rounded-xl min-w-[56px] transition-all duration-200 active:scale-95 ${
                  isActive ? 'text-[#F27D26]' : 'text-white/50 hover:text-white/80'
                }`}
              >
                {isActive && (
                  <span className="absolute -top-1 w-6 h-0.5 rounded-full bg-[#F27D26] shadow-[0_0_8px_#F27D26]" />
                )}
                <Icon
                  className={`w-5 h-5 mb-1 transition-transform ${
                    isActive ? 'scale-110 stroke-[2.2]' : 'stroke-[1.8]'
                  }`}
                />
                <span className={`text-[10px] tracking-tight ${isActive ? 'font-bold' : 'font-medium'}`}>
                  {tab.label}
                </span>
              </Link>
            );
          })}

          {/* 5th Tab: More / Action Sheet Trigger */}
          <button
            type="button"
            onClick={() => setIsSheetOpen(true)}
            aria-label="Open More Actions Menu"
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl min-w-[56px] transition-all duration-200 active:scale-95 ${
              isSheetOpen ? 'text-[#F27D26]' : 'text-white/50 hover:text-white/80'
            }`}
          >
            <Layers className="w-5 h-5 mb-1 stroke-[1.8]" />
            <span className="text-[10px] font-medium tracking-tight">More</span>
          </button>
        </div>
      </nav>

      {/* PWA Native Bottom Sheet Drawer */}
      {isSheetOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end">
          {/* Backdrop overlay */}
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={() => setIsSheetOpen(false)}
          />

          {/* Bottom Sheet Modal Container */}
          <div
            className="relative z-10 w-full max-h-[85vh] bg-[#111111] border-t border-white/10 rounded-t-3xl shadow-2xl p-5 overflow-y-auto animate-in slide-in-from-bottom duration-250 space-y-5"
            style={{ paddingBottom: 'max(2rem, env(safe-area-inset-bottom))' }}
          >
            {/* Sheet Handle */}
            <div className="w-12 h-1.5 bg-white/20 rounded-full mx-auto" />

            {/* Sheet Header */}
            <div className="flex items-center justify-between pt-1">
              <div>
                <h3 className="text-base font-bold text-[#F5F5F0]">Quick Navigation</h3>
                <p className="text-xs text-white/50">PostersCraft Creative Studio &amp; Lab</p>
              </div>
              <button
                type="button"
                onClick={() => setIsSheetOpen(false)}
                aria-label="Close navigation sheet"
                className="p-1.5 rounded-full bg-white/5 text-white/70 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Action Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href={ROUTES.CONTACT}
                onClick={() => setIsSheetOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-gradient-to-br from-[#F27D26]/20 to-transparent border border-[#F27D26]/30 text-white"
              >
                <div className="w-8 h-8 rounded-xl bg-[#F27D26] text-black flex items-center justify-center font-bold">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold leading-tight">Start Brief</span>
                  <span className="text-[10px] text-white/60">Configure Project</span>
                </div>
              </Link>

              <a
                href={siteConfig.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsSheetOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-white"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-500 text-black flex items-center justify-center font-bold">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold leading-tight">WhatsApp</span>
                  <span className="text-[10px] text-white/60">Direct Chat</span>
                </div>
              </a>
            </div>

            {/* Secondary Destinations List */}
            <div className="space-y-1 bg-[#161616] rounded-2xl p-2 border border-white/5">
              <Link
                href={ROUTES.PRICING}
                onClick={() => setIsSheetOpen(false)}
                className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 text-xs text-white/80 hover:text-white"
              >
                <div className="flex items-center gap-2.5">
                  <Tag className="w-4 h-4 text-[#F27D26]" />
                  <span>Pricing Packages</span>
                </div>
                <ChevronRight className="w-4 h-4 text-white/30" />
              </Link>

              <Link
                href={ROUTES.ABOUT}
                onClick={() => setIsSheetOpen(false)}
                className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 text-xs text-white/80 hover:text-white"
              >
                <div className="flex items-center gap-2.5">
                  <Info className="w-4 h-4 text-[#F27D26]" />
                  <span>About Studio &amp; Team</span>
                </div>
                <ChevronRight className="w-4 h-4 text-white/30" />
              </Link>

              <Link
                href={ROUTES.CASE_STUDIES}
                onClick={() => setIsSheetOpen(false)}
                className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 text-xs text-white/80 hover:text-white"
              >
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#F27D26]" />
                  <span>Verified Case Studies</span>
                </div>
                <ChevronRight className="w-4 h-4 text-white/30" />
              </Link>

              <Link
                href={ROUTES.FAQ}
                onClick={() => setIsSheetOpen(false)}
                className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 text-xs text-white/80 hover:text-white"
              >
                <div className="flex items-center gap-2.5">
                  <HelpCircle className="w-4 h-4 text-[#F27D26]" />
                  <span>Frequently Asked Questions</span>
                </div>
                <ChevronRight className="w-4 h-4 text-white/30" />
              </Link>
            </div>

            {/* Direct Call footer */}
            <div className="pt-2 flex items-center justify-between border-t border-white/10 text-xs">
              <a
                href={siteConfig.contact.phoneLink}
                className="flex items-center gap-2 text-[#F27D26] font-medium"
              >
                <PhoneCall className="w-4 h-4" />
                <span>{siteConfig.contact.phoneFormatted}</span>
              </a>
              <span className="text-white/40 text-[11px] font-mono">PostersCraft IDE</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MobileNav;
