import React, { useState, useEffect, lazy, Suspense } from 'react';
import { useRouter } from '../../lib/router';
import { useSeo } from '../../lib/seo';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { Footer } from './Footer';
import { StatusBar } from './StatusBar';
import { MobileNav } from './MobileNav';
import { FloatingActions } from './FloatingActions';
import { Breadcrumbs } from '../breadcrumbs/Breadcrumbs';
import { generateLocalBusinessSchema } from '../../lib/schema';
import { ScrollProgressBar } from '../ui/ScrollProgressBar';
import { CustomCursor } from '../ui/CustomCursor';

const SeoMetadataInspector = lazy(() =>
  import('../seo/SeoMetadataInspector').then((m) => ({ default: m.SeoMetadataInspector }))
);

interface LayoutProps {
  children: React.ReactNode;
  showCTA?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, showCTA = true }) => {
  const { currentPath } = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1280 : false
  );
  const [isSeoInspectorOpen, setIsSeoInspectorOpen] = useState<boolean>(false);

  // Synchronize SEO & Schema for current route
  const currentSeo = useSeo(currentPath);

  // Desktop sidebar auto-open, responsive close on mobile
  useEffect(() => {
    const handleResize = () => {
      const shouldBeOpen = window.innerWidth >= 1280;
      setIsSidebarOpen((prev) => (prev === shouldBeOpen ? prev : shouldBeOpen));
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Keyboard shortcuts:
  // - Ctrl+B / Cmd+B: toggle explorer sidebar
  // - Ctrl+Shift+S / Alt+S: toggle SEO metadata manager
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setIsSidebarOpen((prev) => !prev);
      } else if (
        ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 's') ||
        (e.altKey && e.key.toLowerCase() === 's')
      ) {
        e.preventDefault();
        setIsSeoInspectorOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Custom event listener so any button can open the SEO Inspector
  useEffect(() => {
    const handleOpenSeo = () => setIsSeoInspectorOpen(true);
    window.addEventListener('open-seo-inspector', handleOpenSeo);
    return () => window.removeEventListener('open-seo-inspector', handleOpenSeo);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-[#F5F5F0] font-sans selection:bg-[#F27D26]/30 selection:text-[#F5F5F0] transition-colors">
      {/* Viewport Top Horizontal Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Studio Minimalist Cursor Tracking Effect (Desktop / Mouse) */}
      <CustomCursor />

      {/* Consistent LocalBusiness Schema across all site pages */}
      <script
        type="application/ld+json"
        id="posterscraft-localbusiness-schema"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateLocalBusinessSchema({
              url: `https://posterscraft.com${currentPath}`,
            })
          ),
        }}
      />

      {/* Primary Top Header */}
      <Header
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
      />

      {/* Main Workspace Frame with IDE Sidebar */}
      <div className="flex-1 flex overflow-hidden">
        {/* IDE Code Explorer Sidebar */}
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto flex flex-col justify-between focus:outline-none bg-[#0A0A0A]">
          <div>
            {/* Breadcrumb strip if configured */}
            {currentSeo?.breadcrumbs && currentSeo.breadcrumbs.length > 1 && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-[#111111]/90 backdrop-blur-md">
                <Breadcrumbs items={currentSeo.breadcrumbs} />
              </div>
            )}

            {/* Page Content */}
            <div className="pb-16 lg:pb-0">{children}</div>
          </div>

          {/* Site-wide Footer */}
          <Footer />
        </main>
      </div>

      {/* Status Bar with SEO Manager trigger */}
      <StatusBar onOpenSeoInspector={() => setIsSeoInspectorOpen(true)} />

      {/* Mobile Bottom Navigation */}
      <MobileNav />

      {/* Floating Call & WhatsApp Buttons */}
      <FloatingActions />

      {/* Centralized SEO Metadata Manager & SERP Inspector Drawer */}
      {isSeoInspectorOpen && (
        <Suspense fallback={null}>
          <SeoMetadataInspector
            isOpen={isSeoInspectorOpen}
            onClose={() => setIsSeoInspectorOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
};
