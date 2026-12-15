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
  ChevronRight,
  ShieldCheck,
  Tag,
  Info,
  HelpCircle,
} from 'lucide-react';

export const MobileNav: React.FC = () => {
  const { currentPath } = useRouter();
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const primaryTabs = [
    { label: 'Home', href: ROUTES.HOME, icon: Home },
    { label: 'Services', href: ROUTES.SERVICES, icon: Grid },
    { label: 'Studio', href: ROUTES.STUDIO, icon: Video },
    { label: 'Works', href: ROUTES.PORTFOLIO, icon: Briefcase },
  ];

  return (
    <>
      <nav
        aria-label="Mobile Bottom Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[var(--bg-header)] backdrop-blur-md border-t border-[var(--border-color)] px-3 py-1.5 pb-2"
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
                className={`relative flex flex-col items-center justify-center py-1 px-3 rounded-lg min-w-[56px] transition-colors ${
                  isActive ? 'text-[#D9381E]' : 'text-[#524E46] hover:text-[#141311]'
                }`}
              >
                {isActive && (
                  <span className="absolute -top-1.5 w-6 h-0.5 rounded-full bg-[#D9381E]" />
                )}
                <Icon className="w-5 h-5 mb-0.5" />
                <span className={`text-[10px] ${isActive ? 'font-bold' : 'font-medium'}`}>
                  {tab.label}
                </span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setIsSheetOpen(true)}
            aria-label="Open More Actions Menu"
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-lg min-w-[56px] transition-colors ${
              isSheetOpen ? 'text-[#D9381E]' : 'text-[#524E46] hover:text-[#141311]'
            }`}
          >
            <Layers className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-medium">More</span>
          </button>
        </div>
      </nav>

      {isSheetOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end">
          <div
            className="absolute inset-0 bg-[#141311]/60 backdrop-blur-xs"
            onClick={() => setIsSheetOpen(false)}
          />
          <div className="relative bg-[#F6F3EC] border-t border-[#D8D2C5] rounded-t-2xl p-6 pb-8 space-y-5 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
              <div>
                <h3 className="text-base font-display font-bold text-[var(--text-primary)]">
                  PostersCraft Directory
                </h3>
                <p className="text-xs text-[var(--text-muted)]">Explore all studio pages &amp; quick contact</p>
              </div>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <button
                  type="button"
                  onClick={() => setIsSheetOpen(false)}
                  aria-label="Close Menu"
                  className="w-9 h-9 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] flex items-center justify-center text-[var(--text-primary)]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                { label: 'Products', href: ROUTES.PRODUCTS, icon: Layers },
                { label: 'Pricing', href: ROUTES.PRICING, icon: Tag },
                { label: 'Case Studies', href: ROUTES.CASE_STUDIES, icon: ShieldCheck },
                { label: 'About Studio', href: ROUTES.ABOUT, icon: Info },
                { label: 'FAQ', href: ROUTES.FAQ, icon: HelpCircle },
                { label: 'Contact', href: ROUTES.CONTACT, icon: MessageSquare },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsSheetOpen(false)}
                    className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#D8D2C5] text-sm font-medium text-[#141311]"
                  >
                    <span className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-[#D9381E]" />
                      {item.label}
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#736D63]" />
                  </Link>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <a
                href={siteConfig.contact.phoneLink}
                className="py-3 rounded-lg border border-[#D8D2C5] bg-white text-[#141311] text-xs font-semibold flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-[#D9381E]" />
                Call Studio
              </a>
              <a
                href={siteConfig.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 rounded-lg bg-[#D9381E] text-[#F6F3EC] text-xs font-semibold flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
