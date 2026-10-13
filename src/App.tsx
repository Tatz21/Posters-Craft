import React, { useEffect, Suspense, lazy } from 'react';
import { RouterProvider, useRouter } from './lib/router';
import { ThemeProvider } from './lib/theme';
import { ToastProvider } from './components/ui/Toast';
import { Layout } from './components/layout/Layout';
import { ROUTES } from './lib/links';
import { getServiceBySlug } from './content/services';
import { motion, AnimatePresence } from 'framer-motion';

// HomePage is loaded immediately for optimal First Contentful Paint
import { HomePage } from './pages/HomePage';

// Route-level code splitting for all secondary pages to minimize unused JavaScript
const ServicesIndexPage = lazy(() =>
  import('./pages/ServicesIndexPage').then((m) => ({ default: m.ServicesIndexPage }))
);
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const StudioPage = lazy(() =>
  import('./pages/StudioPage').then((m) => ({ default: m.StudioPage }))
);
const PortfolioPage = lazy(() =>
  import('./pages/PortfolioPage').then((m) => ({ default: m.PortfolioPage }))
);
const ClientsPage = lazy(() =>
  import('./pages/ClientsPage').then((m) => ({ default: m.ClientsPage }))
);
const CaseStudiesPage = lazy(() =>
  import('./pages/CaseStudiesPage').then((m) => ({ default: m.CaseStudiesPage }))
);
const PricingPage = lazy(() =>
  import('./pages/PricingPage').then((m) => ({ default: m.PricingPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const BlogPage = lazy(() =>
  import('./pages/BlogPage').then((m) => ({ default: m.BlogPage }))
);
const FaqPage = lazy(() =>
  import('./pages/FaqPage').then((m) => ({ default: m.FaqPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const LegalPage = lazy(() =>
  import('./pages/LegalPage').then((m) => ({ default: m.LegalPage }))
);
const LocationsIndexPage = lazy(() =>
  import('./pages/LocationsIndexPage').then((m) => ({ default: m.LocationsIndexPage }))
);
const LocationDetailPage = lazy(() =>
  import('./pages/LocationDetailPage').then((m) => ({ default: m.LocationDetailPage }))
);
const MachineFileViewerPage = lazy(() =>
  import('./pages/MachineFileViewerPage').then((m) => ({ default: m.MachineFileViewerPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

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

      // Search Console Query & Canonical Aliases (Instant resolution)
      case '/digital-marketing-agency-barasat':
      case '/digital-marketing-agency-in-barasat':
        return <LocationDetailPage slug="barasat" />;

      case '/postercraft':
      case '/posters-craft':
        return <HomePage />;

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
    // Run SEO audit only in development mode during idle time to avoid long main-thread tasks
    if (typeof window !== 'undefined' && Boolean((import.meta as unknown as { env?: { DEV?: boolean } }).env?.DEV)) {
      const runDeferred = () => {
        import('./lib/seo-audit')
          .then(({ runSeoAudit }) => {
            runSeoAudit(false);
          })
          .catch(() => {});
      };

      if ('requestIdleCallback' in window) {
        (window as unknown as { requestIdleCallback: (cb: () => void) => void }).requestIdleCallback(runDeferred);
      } else {
        setTimeout(runDeferred, 2000);
      }
    }
  }, []);

  return (
    <Layout>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={normalizedPath}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="w-full"
        >
          <Suspense
            fallback={
              <div
                className="min-h-[80vh] flex items-center justify-center py-20"
                aria-busy="true"
                aria-label="Loading page content"
              >
                <div className="w-8 h-8 rounded-full border-2 border-[#F27D26] border-t-transparent animate-spin" />
              </div>
            }
          >
            {renderRoute()}
          </Suspense>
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
