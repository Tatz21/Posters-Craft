import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useRouter } from '../../lib/router';
import { mainNavItems } from '../../config/navigation';
import { siteConfig } from '../../config/site';
import { ROUTES } from '../../lib/links';
import { Logo } from '../ui/Logo';
import { ThemeToggle, useTheme } from '../../lib/theme';
import {
  Menu,
  X,
  PhoneCall,
  MessageSquare,
  Terminal,
  ChevronDown,
  ArrowRight,
  Sparkles,
  Code,
  Smartphone,
  TrendingUp,
  Video,
  Building2,
  Send,
} from 'lucide-react';

interface HeaderProps {
  onToggleSidebar?: () => void;
  isSidebarOpen?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onToggleSidebar, isSidebarOpen }) => {
  const { currentPath } = useRouter();
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Monitor scroll for micro-adjusting header elevation
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isLight
          ? scrolled
            ? 'bg-[#FAFAF9]/95 backdrop-blur-xl border-b border-black/[0.08] shadow-[0_4px_20px_rgba(0,0,0,0.06)]'
            : 'bg-[#FAFAF9]/90 backdrop-blur-md border-b border-black/[0.05]'
          : scrolled
            ? 'bg-[#0A0A0A]/90 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_10px_30px_rgba(0,0,0,0.6)]'
            : 'bg-[#0A0A0A]/75 backdrop-blur-md border-b border-white/[0.05]'
      }`}
    >
      {/* Top Ambient Glow Line */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#F27D26]/40 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Left: Sidebar Toggle + Brand Logo */}
          <div className="flex items-center gap-3">
            {onToggleSidebar && (
              <button
                type="button"
                onClick={onToggleSidebar}
                aria-label={isSidebarOpen ? 'Collapse Explorer Sidebar' : 'Expand Explorer Sidebar'}
                className={`hidden xl:flex items-center justify-center w-9 h-9 rounded-xl border transition-all active:scale-95 ${
                  isLight
                    ? 'bg-white hover:bg-neutral-100 text-neutral-800 border-black/10 shadow-sm'
                    : 'bg-[#141414] hover:bg-[#1f1f1f] text-white/70 hover:text-white border-white/10'
                }`}
                title="Toggle Explorer Sidebar (Ctrl+B)"
                data-cursor="pointer"
              >
                <Terminal className="w-4 h-4 text-[#F27D26]" />
              </button>
            )}

            <Link href={ROUTES.HOME} className="group focus:outline-none flex items-center gap-3" data-cursor="pointer">
              <Logo size="md" />
              {/* Studio Live Badge */}
              <div className={`hidden 2xl:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono ${
                isLight
                  ? 'bg-emerald-50 border border-emerald-300/60 text-emerald-800 font-semibold'
                  : 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
              }`}>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>STUDIO OPEN</span>
              </div>
            </Link>
          </div>

          {/* Center: Beautiful Floating Desktop Navigation Dock */}
          <nav
            aria-label="Main Navigation"
            className={`hidden lg:flex items-center rounded-full p-1.5 backdrop-blur-lg transition-colors ${
              isLight
                ? 'bg-white/90 border border-black/[0.08] shadow-[0_2px_12px_rgba(0,0,0,0.06)]'
                : 'bg-[#121212]/80 border border-white/[0.08] shadow-[inset_0_1px_1px_rgba(255,255,255,0.06),0_8px_24px_rgba(0,0,0,0.4)]'
            }`}
          >
            {mainNavItems.map((item) => {
              const isActive =
                item.href === ROUTES.HOME
                  ? currentPath === ROUTES.HOME
                  : currentPath.startsWith(item.href);

              if (item.href === ROUTES.SERVICES) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setIsServicesDropdownOpen(true)}
                    onMouseLeave={() => setIsServicesDropdownOpen(false)}
                  >
                    <Link
                      href={item.href}
                      data-cursor="pointer"
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 ${
                        isActive
                          ? isLight
                            ? 'text-black bg-black/[0.07] shadow-sm font-bold'
                            : 'text-white bg-white/10 shadow-[0_2px_8px_rgba(0,0,0,0.4)]'
                          : isLight
                            ? 'text-neutral-600 hover:text-black hover:bg-black/[0.04]'
                            : 'text-white/65 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26]" />}
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${
                          isServicesDropdownOpen ? 'rotate-180 text-[#F27D26]' : ''
                        }`}
                      />
                    </Link>

                    {/* Services Dropdown Menu with Glassmorphism */}
                    <AnimatePresence>
                      {isServicesDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.18, ease: 'easeOut' }}
                          className="absolute top-full left-0 w-80 pt-2 z-50"
                        >
                          <div className={`rounded-2xl p-2.5 text-xs space-y-1 backdrop-blur-2xl ${
                            isLight
                              ? 'bg-white border border-black/10 shadow-[0_20px_50px_rgba(0,0,0,0.12)]'
                              : 'bg-[#0E0E0E]/95 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)]'
                          }`}>
                            <Link
                              href={ROUTES.WEB_DEV}
                              data-cursor="pointer"
                              className={`flex items-center justify-between px-3 py-2 rounded-xl transition-colors group/item ${
                                isLight
                                  ? 'hover:bg-neutral-100 text-neutral-800'
                                  : 'hover:bg-white/5 text-white/80 hover:text-white'
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-[#F27D26] group-hover/item:scale-105 transition-transform ${
                                  isLight ? 'bg-neutral-100' : 'bg-[#181818]'
                                }`}>
                                  <Code className="w-3.5 h-3.5" />
                                </div>
                                <span className="font-medium">Web Development</span>
                              </div>
                              <span className="text-[10px] font-mono text-[#F27D26]">.web</span>
                            </Link>

                            <Link
                              href={ROUTES.MOBILE_DEV}
                              data-cursor="pointer"
                              className={`flex items-center justify-between px-3 py-2 rounded-xl transition-colors group/item ${
                                isLight
                                  ? 'hover:bg-neutral-100 text-neutral-800'
                                  : 'hover:bg-white/5 text-white/80 hover:text-white'
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-[#F27D26] group-hover/item:scale-105 transition-transform ${
                                  isLight ? 'bg-neutral-100' : 'bg-[#181818]'
                                }`}>
                                  <Smartphone className="w-3.5 h-3.5" />
                                </div>
                                <span className="font-medium">Mobile App Development</span>
                              </div>
                              <span className="text-[10px] font-mono text-[#F27D26]">.app</span>
                            </Link>

                            <Link
                              href={ROUTES.SEO_MARKETING}
                              data-cursor="pointer"
                              className={`flex items-center justify-between px-3 py-2 rounded-xl transition-colors group/item ${
                                isLight
                                  ? 'hover:bg-neutral-100 text-neutral-800'
                                  : 'hover:bg-white/5 text-white/80 hover:text-white'
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-[#F27D26] group-hover/item:scale-105 transition-transform ${
                                  isLight ? 'bg-neutral-100' : 'bg-[#181818]'
                                }`}>
                                  <TrendingUp className="w-3.5 h-3.5" />
                                </div>
                                <span className="font-medium">SEO &amp; Growth Marketing</span>
                              </div>
                              <span className="text-[10px] font-mono text-[#F27D26]">.seo</span>
                            </Link>

                            <Link
                              href={ROUTES.VIDEO_EDITING}
                              data-cursor="pointer"
                              className={`flex items-center justify-between px-3 py-2 rounded-xl transition-colors group/item ${
                                isLight
                                  ? 'hover:bg-neutral-100 text-neutral-800'
                                  : 'hover:bg-white/5 text-white/80 hover:text-white'
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-[#F27D26] group-hover/item:scale-105 transition-transform ${
                                  isLight ? 'bg-neutral-100' : 'bg-[#181818]'
                                }`}>
                                  <Video className="w-3.5 h-3.5" />
                                </div>
                                <span className="font-medium">Video &amp; Reels Production</span>
                              </div>
                              <span className="text-[10px] font-mono text-[#F27D26]">.edit</span>
                            </Link>

                            <Link
                              href={ROUTES.STUDIO_BOOKING}
                              data-cursor="pointer"
                              className={`flex items-center justify-between px-3 py-2 rounded-xl transition-colors group/item ${
                                isLight
                                  ? 'hover:bg-neutral-100 text-neutral-800'
                                  : 'hover:bg-white/5 text-white/80 hover:text-white'
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-[#F27D26] group-hover/item:scale-105 transition-transform ${
                                  isLight ? 'bg-neutral-100' : 'bg-[#181818]'
                                }`}>
                                  <Building2 className="w-3.5 h-3.5" />
                                </div>
                                <span className="font-medium">Studio Space Booking</span>
                              </div>
                              <span className="text-[10px] font-mono text-[#F27D26]">.slot</span>
                            </Link>

                            <div className={`pt-2 mt-1 border-t ${isLight ? 'border-black/10' : 'border-white/10'}`}>
                              <Link
                                href={ROUTES.SERVICES}
                                data-cursor="pointer"
                                className={`flex items-center justify-center gap-1.5 py-2 px-3 text-center font-bold text-[11px] uppercase tracking-wider rounded-xl transition-colors ${
                                  isLight
                                    ? 'text-[#E06716] hover:bg-[#F27D26]/10'
                                    : 'text-[#F27D26] hover:text-[#ff8e3d] hover:bg-[#F27D26]/10'
                                }`}
                              >
                                <span>Explore All 10 Disciplines</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-cursor="pointer"
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 ${
                    isActive
                      ? isLight
                        ? 'text-black bg-black/[0.07] shadow-sm font-bold'
                        : 'text-white bg-white/10 shadow-[0_2px_8px_rgba(0,0,0,0.4)]'
                      : isLight
                        ? 'text-neutral-600 hover:text-black hover:bg-black/[0.04]'
                        : 'text-white/65 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26]" />}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right: Direct Line and Start Brief Button */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Sleek Direct Line Trigger */}
            <a
              href={siteConfig.contact.phoneLink}
              data-cursor="pointer"
              aria-label={`Call PostersCraft direct studio line: ${siteConfig.contact.phoneFormatted}`}
              className={`hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono transition-all shadow-sm group ${
                isLight
                  ? 'text-neutral-800 hover:text-black bg-white hover:bg-neutral-100 border border-black/10 hover:border-[#F27D26]/40'
                  : 'text-white/80 hover:text-white bg-[#141414] hover:bg-[#1E1E1E] border border-white/10 hover:border-[#F27D26]/40'
              }`}
              title={`Direct Studio Line: ${siteConfig.contact.phoneFormatted}`}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <PhoneCall className="w-3.5 h-3.5 text-[#F27D26] group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-sans tracking-wide">Direct Line</span>
            </a>

            {/* Aesthetic Start Project CTA */}
            <Link
              href={ROUTES.CONTACT}
              data-cursor="pointer"
              className={`relative group overflow-hidden inline-flex items-center justify-center px-4 py-2 sm:px-5 sm:py-2 text-xs font-bold uppercase tracking-widest rounded-full hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus:outline-none ${
                isLight
                  ? 'text-white bg-black hover:bg-neutral-800 shadow-[0_4px_16px_rgba(0,0,0,0.2)]'
                  : 'text-black bg-[#E4E3E0] hover:bg-white shadow-[0_4px_16px_rgba(0,0,0,0.4)] hover:shadow-[0_4px_20px_rgba(242,125,38,0.3)]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 mr-1.5 text-[#F27D26] group-hover:rotate-12 transition-transform" />
              <span>Start Brief</span>
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              id="mobile-menu-toggle-button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-xl focus:outline-none transition-colors ml-1 ${
                isLight
                  ? 'text-neutral-800 hover:text-black hover:bg-black/5'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-menu"
              data-cursor="pointer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Animated Dropdown Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className={`lg:hidden border-t backdrop-blur-2xl px-4 pt-3 pb-6 space-y-4 overflow-hidden ${
              isLight
                ? 'border-black/10 bg-white/98 text-black shadow-xl'
                : 'border-white/10 bg-[#0E0E0E]/98 text-white'
            }`}
          >
            <div className="grid grid-cols-2 gap-2">
              {mainNavItems.map((item) => {
                const isActive =
                  item.href === ROUTES.HOME
                    ? currentPath === ROUTES.HOME
                    : currentPath.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-between ${
                      isActive
                        ? 'text-[#F27D26] bg-[#F27D26]/10 font-bold border border-[#F27D26]/20'
                        : isLight
                          ? 'text-neutral-700 hover:text-black hover:bg-neutral-100'
                          : 'text-white/70 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26]" />}
                  </Link>
                );
              })}
            </div>

            <div className={`pt-3 border-t flex flex-col gap-2 ${isLight ? 'border-black/10' : 'border-white/10'}`}>
              <a
                href={siteConfig.contact.phoneLink}
                className={`flex items-center justify-center gap-2 py-2.5 text-xs rounded-full font-medium active:scale-[0.99] ${
                  isLight
                    ? 'text-neutral-900 bg-neutral-100 border border-black/10 hover:bg-neutral-200'
                    : 'text-white/90 bg-[#141414] border border-white/10 hover:bg-[#1f1f1f]'
                }`}
              >
                <PhoneCall className="w-4 h-4 text-[#F27D26]" />
                <span>Call Studio ({siteConfig.contact.phoneFormatted})</span>
              </a>

              <a
                href={siteConfig.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 text-xs text-white bg-gradient-to-r from-[#F27D26] to-[#ff8e3d] rounded-full font-bold uppercase tracking-wider transition-colors shadow-lg active:scale-[0.99]"
              >
                <Send className="w-3.5 h-3.5" />
                <span>WhatsApp Consultation</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
