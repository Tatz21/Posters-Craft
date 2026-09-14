import React, { useEffect } from 'react';
import { RouterProvider, useRouter } from './lib/router';
import { ThemeProvider } from './lib/theme';
import { ToastProvider } from './components/ui/Toast';
import { runSeoAudit } from './lib/seo-audit';
import { Layout } from './components/layout/Layout';
import { ROUTES } from './lib/links';
import { getServiceBySlug } from './content/services';
import { motion, AnimatePresence } from 'framer-motion';

// Page imports
import { HomePage } from './pages/HomePage';
import { ServicesIndexPage } from './pages/ServicesIndexPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ProductsPage } from './pages/ProductsPage';
import { StudioPage } from './pages/StudioPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ClientsPage } from './pages/ClientsPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { PricingPage } from './pages/PricingPage';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { LocationsIndexPage } from './pages/LocationsIndexPage';
import { LocationDetailPage } from './pages/LocationDetailPage';
import { MachineFileViewerPage } from './pages/MachineFileViewerPage';
import { NotFoundPage } from './pages/NotFoundPage';

const AppContent: React.FC = () => {
  const { currentPath } = useRouter();

  // Normalize path (strip query/hash and trailing slash, unless root)
  const pathWithoutQuery = currentPath.split('?')[0].split('#')[0];
  const normalizedPath =
    pathWithoutQuery.length > 1 && pathWithoutQuery.endsWith('/')
      ? pathWithoutQuery.slice(0, -1)
      : pathWithoutQuery;

  const renderRoute = () => {
    switch (normalizedPath) {
      case ROUTES.HOME:
        return <HomePage />;
      case ROUTES.SERVICES:
        return <ServicesIndexPage />;
      case ROUTES.PRODUCTS:
      case '/products':
        return <ProductsPage />;
      case ROUTES.STUDIO:
        return <StudioPage />;
      case ROUTES.PORTFOLIO:
        return <PortfolioPage />;
      case ROUTES.CLIENTS:
        return <ClientsPage />;
      case ROUTES.CASE_STUDIES:
        return <CaseStudiesPage />;
      case ROUTES.PRICING:
        return <PricingPage />;
      case ROUTES.ABOUT:
        return <AboutPage />;
      case ROUTES.BLOG:
        return <BlogPage />;
      case ROUTES.FAQ:
        return <FaqPage />;
      case ROUTES.CONTACT:
        return <ContactPage />;
      case ROUTES.LOCATIONS:
        return <LocationsIndexPage />;
      // Legal & Compliance Routes (with robust path aliases)
      case ROUTES.PRIVACY:
      case '/privacy':
      case '/privacy-policy':
        return <LegalPage initialTab="privacy" />;

      case ROUTES.TERMS:
      case '/terms':
      case '/terms-of-service':
      case '/terms-and-conditions':
      case '/tos':
        return <LegalPage initialTab="terms" />;

      case ROUTES.REFUND:
      case '/refund':
      case '/refund-policy':
      case '/cancellation-policy':
        return <LegalPage initialTab="refund" />;

      // SEO & Machine Readability Routes (In-App Viewers & Raw Access)
      case '/sitemap.xml':
      case '/sitemap':
        return <MachineFileViewerPage filePath="/sitemap.xml" />;

      case '/robots.txt':
      case '/robots':
        return <MachineFileViewerPage filePath="/robots.txt" />;

      case '/llms.txt':
      case '/llms':
      case '/llms-full.txt':
        return <MachineFileViewerPage filePath="/llms.txt" />;

      // 10 Dedicated Service Detail Pages
      case ROUTES.WEB_DEV:
        return <ServiceDetailPage slug="web-development" />;
      case ROUTES.MOBILE_DEV:
        return <ServiceDetailPage slug="mobile-app-development" />;
      case ROUTES.SEO_MARKETING:
        return <ServiceDetailPage slug="seo-marketing" />;
      case ROUTES.CREATIVE_PRODUCTION:
        return <ServiceDetailPage slug="creative-production" />;
      case ROUTES.VIDEO_EDITING:
        return <ServiceDetailPage slug="video-editing" />;
      case ROUTES.AD_CREATIVES:
        return <ServiceDetailPage slug="ad-creatives" />;
      case ROUTES.BRANDING:
        return <ServiceDetailPage slug="branding" />;
      case ROUTES.SOCIAL_CAMPAIGNS:
        return <ServiceDetailPage slug="social-campaigns" />;
      case ROUTES.EVENT_MANAGEMENT:
        return <ServiceDetailPage slug="event-management" />;
      case ROUTES.STUDIO_BOOKING:
        return <ServiceDetailPage slug="studio-booking" />;

      default:
        break;
    }

    // Dynamic resolution for location hubs (e.g. /locations/siliguri, /locations/howrah, /location/durgapur)
    if (normalizedPath.startsWith('/locations/') || normalizedPath.startsWith('/location/')) {
      const locSlug = normalizedPath.replace(/^\/locations?\//, '');
      return <LocationDetailPage slug={locSlug} />;
    }

    // Dynamic resolution for nested /services/:slug (e.g. /services/web-development, /services/seo-marketing)
    if (normalizedPath.startsWith('/services/') && normalizedPath !== '/services') {
      const nestedSlug = normalizedPath.replace(/^\/services\//, '');
      const matched = getServiceBySlug(nestedSlug);
      if (matched) {
        return <ServiceDetailPage slug={matched.slug} />;
      }
    }

    // Dynamic resolution for direct service slugs or aliases (e.g. /seo, /growth, /web)
    const directSlug = normalizedPath.replace(/^\//, '');
    const directMatched = getServiceBySlug(directSlug);
    if (directMatched) {
      return <ServiceDetailPage slug={directMatched.slug} />;
    }

    return <NotFoundPage />;
  };

  useEffect(() => {
    // Automated SEO validation script in dev mode
    if (typeof window !== 'undefined') {
      runSeoAudit(true);
    }
  }, []);

  return (
    <Layout>
      <AnimatePresence mode="wait">
        <motion.div
          key={normalizedPath}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="w-full"
        >
          {renderRoute()}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <ToastProvider>
          <AppContent />
        </ToastProvider>
      </RouterProvider>
    </ThemeProvider>
  );
}

