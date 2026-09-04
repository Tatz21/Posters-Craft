import React, { useState, useEffect } from 'react';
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

interface LayoutProps {
  children: React.ReactNode;
  showCTA?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, showCTA = true }) => {
  const { currentPath } = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  // Synchronize SEO & Schema for current route
  const currentSeo = useSeo(currentPath);

  // Desktop sidebar auto-open, responsive close on mobile
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setIsSidebarOpen(true);
      } else {
        setIsSidebarOpen(false);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Keyboard shortcut (Ctrl+B / Cmd+B) to toggle IDE explorer sidebar
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setIsSidebarOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-[#F5F5F0] font-sans selection:bg-[#F27D26]/30 selection:text-[#F5F5F0] transition-colors">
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

      {/* Route-Specific Schema (Articles, Services, Breadcrumbs) */}
      {currentSeo?.schema && (
        <script
          type="application/ld+json"
          id="posterscraft-route-schema"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(currentSeo.schema) }}
        />
      )}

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

      {/* Status Bar */}
      <StatusBar />

      {/* Mobile Bottom Navigation */}
      <MobileNav />

      {/* Floating Call & WhatsApp Buttons */}
      <FloatingActions />
    </div>
  );
};
