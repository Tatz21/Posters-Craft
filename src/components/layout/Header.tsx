import React, { useState } from 'react';
import { Link, useRouter } from '../../lib/router';
import { mainNavItems } from '../../config/navigation';
import { siteConfig } from '../../config/site';
import { ROUTES } from '../../lib/links';
import { Logo } from '../ui/Logo';
import { ThemeToggle } from '../../lib/theme';
import {
  Menu,
  X,
  PhoneCall,
  MessageSquare,
  Terminal,
  ChevronDown,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface HeaderProps {
  onToggleSidebar?: () => void;
  isSidebarOpen?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onToggleSidebar, isSidebarOpen }) => {
  const { currentPath } = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Left: Sidebar Toggle + Brand Logo */}
          <div className="flex items-center gap-3">
            {onToggleSidebar && (
              <button
                type="button"
                onClick={onToggleSidebar}
                aria-label={isSidebarOpen ? 'Collapse Explorer Sidebar' : 'Expand Explorer Sidebar'}
                className="hidden xl:flex items-center justify-center w-9 h-9 rounded-xl bg-[#141414] hover:bg-[#1f1f1f] text-white/70 hover:text-white border border-white/10 transition-all"
                title="Toggle Explorer Sidebar (Ctrl+B)"
              >
                <Terminal className="w-4 h-4 text-[#F27D26]" />
              </button>
            )}

            <Link href={ROUTES.HOME} className="group focus:outline-none flex items-center">
              <Logo size="md" />
            </Link>
          </div>

          {/* Center: Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center space-x-1">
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
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                        isActive
                          ? 'text-[#F5F5F0] bg-white/10 shadow-sm'
                          : 'text-white/65 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${
                          isServicesDropdownOpen ? 'rotate-180 text-[#F27D26]' : ''
                        }`}
                      />
                    </Link>

                    {/* Services Dropdown Menu */}
                    {isServicesDropdownOpen && (
                      <div className="absolute top-full left-0 w-72 pt-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                        <div className="bg-[#121212] border border-white/10 rounded-2xl shadow-2xl p-2.5 text-xs space-y-1 backdrop-blur-xl">
                          <Link
                            href={ROUTES.WEB_DEV}
                            className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-white/5 text-white/80 hover:text-white transition-colors group/item"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26]" />
                              <span>Web Development</span>
                            </div>
                            <span className="text-[10px] font-mono text-white/40 group-hover/item:text-white/70">.web</span>
                          </Link>
                          <Link
                            href={ROUTES.MOBILE_DEV}
                            className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-white/5 text-white/80 hover:text-white transition-colors group/item"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26]" />
                              <span>Mobile App Development</span>
                            </div>
                            <span className="text-[10px] font-mono text-white/40 group-hover/item:text-white/70">.app</span>
                          </Link>
                          <Link
                            href={ROUTES.SEO_MARKETING}
                            className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-white/5 text-white/80 hover:text-white transition-colors group/item"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26]" />
                              <span>SEO &amp; Growth Marketing</span>
                            </div>
                            <span className="text-[10px] font-mono text-white/40 group-hover/item:text-white/70">.seo</span>
                          </Link>
                          <Link
                            href={ROUTES.VIDEO_EDITING}
                            className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-white/5 text-white/80 hover:text-white transition-colors group/item"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26]" />
                              <span>Video &amp; Reels Editing</span>
                            </div>
                            <span className="text-[10px] font-mono text-white/40 group-hover/item:text-white/70">.edit</span>
                          </Link>
                          <Link
                            href={ROUTES.STUDIO_BOOKING}
                            className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-white/5 text-white/80 hover:text-white transition-colors group/item"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26]" />
                              <span>Studio Space Booking</span>
                            </div>
                            <span className="text-[10px] font-mono text-white/40 group-hover/item:text-white/70">.slot</span>
                          </Link>
                          <div className="pt-1.5 mt-1 border-t border-white/10">
                            <Link
                              href={ROUTES.SERVICES}
                              className="flex items-center justify-center gap-1.5 py-2 px-3 text-center text-[#F27D26] hover:text-[#ff8e3d] font-bold text-[11px] uppercase tracking-wider rounded-lg hover:bg-white/5 transition-colors"
                            >
                              <span>Explore All 10 Disciplines</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                    isActive
                      ? 'text-[#F5F5F0] bg-white/10 shadow-sm'
                      : 'text-white/65 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Theme Toggle, Sleek Direct Line, and Start Project */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Dark/Light Theme Toggle Button */}
            <ThemeToggle />

            {/* Redesigned Sleek Studio Call Trigger (No more school-like number box) */}
            <a
              href={siteConfig.contact.phoneLink}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium text-white/80 hover:text-white bg-[#141414] hover:bg-[#1E1E1E] border border-white/10 hover:border-white/20 transition-all shadow-sm group"
              title={`Direct Studio Line: ${siteConfig.contact.phoneFormatted}`}
            >
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <PhoneCall className="w-3.5 h-3.5 text-[#F27D26] group-hover:scale-110 transition-transform" />
              <span className="text-[11px] tracking-wide">Direct Line</span>
            </a>

            {/* Executive Start Project Pill */}
            <Link
              href={ROUTES.CONTACT}
              className="relative inline-flex items-center justify-center px-4 py-2 sm:px-5 sm:py-2.5 text-xs font-bold uppercase tracking-widest text-black bg-[#E4E3E0] hover:bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 focus:outline-none"
            >
              <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
              <span>Start Brief</span>
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 focus:outline-none transition-colors ml-1"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0A0A0A] px-4 pt-3 pb-6 space-y-4 animate-in fade-in slide-in-from-top-2 duration-150">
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
                      ? 'text-[#F27D26] bg-white/5 font-bold'
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26]" />}
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            <div className="flex items-center justify-between px-2 py-1 text-xs text-white/60">
              <span>Appearance</span>
              <ThemeToggle showLabel />
            </div>

            <a
              href={siteConfig.contact.phoneLink}
              className="flex items-center justify-center gap-2 py-2.5 text-xs text-white/90 bg-[#141414] border border-white/10 rounded-full font-medium"
            >
              <PhoneCall className="w-4 h-4 text-[#F27D26]" />
              <span>Call Studio ({siteConfig.contact.phoneFormatted})</span>
            </a>

            <a
              href={siteConfig.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 text-xs text-white bg-[#F27D26] hover:bg-[#ff8e3d] rounded-full font-bold uppercase tracking-wider transition-colors shadow-lg"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>WhatsApp Consultation</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
