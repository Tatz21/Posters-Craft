import React, { useState, useEffect, lazy, Suspense } from 'react';
import { useRouter } from '../../lib/router';
import { useSeo } from '../../lib/seo';
import { Header } from './Header';
import { Footer } from './Footer';
import { MobileNav } from './MobileNav';
import { FloatingActions } from './FloatingActions';
import { Breadcrumbs } from '../breadcrumbs/Breadcrumbs';
import { generateLocalBusinessSchema } from '../../lib/schema';
import { ScrollProgressBar } from '../ui/ScrollProgressBar';
import { CustomCursor } from '../ui/CustomCursor';
import { ReactiveBackground } from '../ui/ReactiveBackground';

const SeoMetadataInspector = lazy(() =>
  import('../seo/SeoMetadataInspector').then((m) => ({ default: m.SeoMetadataInspector }))
);

interface LayoutProps {
  children: React.ReactNode;
  showCTA?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { currentPath } = useRouter();
  const [isSeoInspectorOpen, setIsSeoInspectorOpen] = useState<boolean>(false);

  // Synchronize SEO & Schema for current route
  const currentSeo = useSeo(currentPath);

  // Keyboard shortcut: Ctrl+Shift+S / Alt+S to toggle SEO metadata inspector
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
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
    <div className="relative min-h-screen flex flex-col bg-transparent text-[var(--text-primary)] selection:bg-[var(--accent-vermilion)] selection:text-[#F6F3EC]">
      {/* Soothing Theme-Aware Reactive Background */}
      <ReactiveBackground />

      {/* Viewport Top Horizontal Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Precision Theme-Aware Studio Cursor */}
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

      {/* Primary Editorial Atelier Header */}
      <Header />

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 flex flex-col justify-between focus:outline-none">
        <div>
          {currentSeo?.breadcrumbs && currentSeo.breadcrumbs.length > 1 && (
            <div className="border-b border-[#D8D2C5] bg-[#EDE8DC]/70">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <Breadcrumbs items={currentSeo.breadcrumbs} />
              </div>
            </div>
          )}

          <div className="pb-16 lg:pb-0">{children}</div>
        </div>

        <Footer />
      </main>

      {/* Mobile Bottom App Dock */}
      <MobileNav />

      {/* Floating Quick-Contact Actions */}
      <FloatingActions />

      {/* On-Demand SEO Inspector Modal (Alt+S) */}
      {isSeoInspectorOpen && (
        <Suspense fallback={null}>
          <SeoMetadataInspector isOpen={isSeoInspectorOpen} onClose={() => setIsSeoInspectorOpen(false)} />
        </Suspense>
      )}
    </div>
  );
};
