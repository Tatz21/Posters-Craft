import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  ChevronDown,
  ArrowRight,
  Code,
  Smartphone,
  TrendingUp,
  Video,
  Building2,
  Palette,
} from 'lucide-react';

export const Header: React.FC = () => {
  const { currentPath } = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const serviceHighlights = [
    {
      label: 'Web Engineering',
      desc: 'React, Next.js & custom full-stack systems',
      href: ROUTES.WEB_DEV,
      icon: Code,
    },
    {
      label: 'Mobile App Architecture',
      desc: 'Android, iOS & cross-platform builds',
      href: ROUTES.MOBILE_DEV,
      icon: Smartphone,
    },
    {
      label: 'Performance & SEO',
      desc: 'Technical SEO, Meta & Google Ads',
      href: ROUTES.SEO_MARKETING,
      icon: TrendingUp,
    },
    {
      label: 'Brand & Poster Craft',
      desc: 'Identity systems, packaging & print',
      href: ROUTES.BRANDING,
      icon: Palette,
    },
    {
      label: 'Video & Reels Production',
      desc: '4K edits, commercial shoots & grading',
      href: ROUTES.VIDEO_EDITING,
      icon: Video,
    },
    {
      label: 'Baguiati Studio Rental',
      desc: '1,200 sq.ft. cyclorama & lighting floor',
      href: ROUTES.STUDIO,
      icon: Building2,
    },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 border-b backdrop-blur-md bg-[var(--bg-header)] ${
        scrolled
          ? 'border-[var(--border-strong)] shadow-[0_4px_20px_-8px_rgba(20,19,17,0.12)]'
          : 'border-[var(--border-color)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px]">
          {/* Left: Brand Masthead */}
          <Link
            href={ROUTES.HOME}
            className="group focus:outline-none flex items-center"
            aria-label="PostersCraft Home"
          >
            <Logo size="md" />
          </Link>

          {/* Center: Editorial Navigation */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1">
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
                      className={`px-3.5 py-2 rounded-lg text-sm font-medium inline-flex items-center gap-1 transition-colors ${
                        isActive
                          ? 'text-[var(--accent-vermilion)] font-semibold'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isServicesDropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </Link>

                    <AnimatePresence>
                      {isServicesDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.16 }}
                          className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[540px]"
                        >
                          <div className="bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-2xl p-4 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.28)]">
                            <div className="grid grid-cols-2 gap-2">
                              {serviceHighlights.map((srv) => {
                                const Icon = srv.icon;
                                return (
                                  <Link
                                    key={srv.href}
                                    href={srv.href}
                                    onClick={() => setIsServicesDropdownOpen(false)}
                                    className="group flex items-start gap-3 p-3 rounded-xl hover:bg-[var(--bg-paper-alt)] transition-colors"
                                  >
                                    <div className="w-8 h-8 rounded-lg bg-[var(--bg-paper-alt)] group-hover:bg-[var(--accent-vermilion)] text-[var(--text-primary)] group-hover:text-[#F6F3EC] flex items-center justify-center flex-shrink-0 transition-colors">
                                      <Icon className="w-4 h-4" />
                                    </div>
                                    <div>
                                      <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-vermilion)] transition-colors">
                                        {srv.label}
                                      </div>
                                      <div className="text-xs text-[var(--text-muted)] leading-snug mt-0.5">
                                        {srv.desc}
                                      </div>
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>
                            <div className="mt-3 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between px-2">
                              <span className="text-xs text-[var(--text-muted)]">
                                Full-stack engineering &amp; creative production in Kolkata
                              </span>
                              <Link
                                href={ROUTES.SERVICES}
                                onClick={() => setIsServicesDropdownOpen(false)}
                                className="text-xs font-semibold text-[var(--accent-vermilion)] hover:underline inline-flex items-center gap-1"
                              >
                                All Services <ArrowRight className="w-3.5 h-3.5" />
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
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[var(--accent-vermilion)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Theme Toggle + Direct Call + Primary CTA */}
          <div className="flex items-center gap-2.5">
            <ThemeToggle />

            <a
              href={siteConfig.contact.phoneLink}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-primary)] transition-colors tabular-nums"
              aria-label={`Call ${siteConfig.contact.phoneFormatted}`}
            >
              <PhoneCall className="w-3.5 h-3.5 text-[var(--accent-vermilion)]" />
              <span>{siteConfig.contact.phoneFormatted}</span>
            </a>

            <Link
              href={ROUTES.CONTACT}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--accent-vermilion)] hover:bg-[var(--accent-vermilion-hover)] text-[#F6F3EC] text-xs font-semibold tracking-wide transition-colors"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              className="lg:hidden w-10 h-10 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] flex items-center justify-center text-[var(--text-primary)]"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-[#D8D2C5] bg-[#F6F3EC] overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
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
                    className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                      isActive
                        ? 'bg-[#EDE8DC] text-[#D9381E] font-semibold'
                        : 'text-[#141311] hover:bg-[#EDE8DC]/60'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-3 border-t border-[#D8D2C5] flex flex-col gap-2">
                <Link
                  href={ROUTES.CONTACT}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full py-3 rounded-lg bg-[#D9381E] text-[#F6F3EC] text-sm font-semibold text-center"
                >
                  Start a Project
                </Link>
                <a
                  href={siteConfig.contact.phoneLink}
                  className="w-full py-2.5 rounded-lg border border-[#D8D2C5] bg-white text-[#141311] text-xs font-medium text-center tabular-nums"
                >
                  Call {siteConfig.contact.phoneFormatted}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
