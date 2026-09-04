import { useEffect, useMemo } from 'react';
import { RouteSeoConfig, seoRouteMap } from '../config/seo';
import { generateBreadcrumbSchema } from './schema';
import { BreadcrumbItem } from '../types';

export interface SeoResult {
  config: RouteSeoConfig;
  breadcrumbs: BreadcrumbItem[];
  schema?: object;
}

export function useSeo(
  routeOrConfig: string | RouteSeoConfig,
  extraSchema?: object | object[]
): SeoResult {
  const config: RouteSeoConfig = useMemo(() => {
    if (typeof routeOrConfig === 'string') {
      const normalized = routeOrConfig.length > 1 && routeOrConfig.endsWith('/')
        ? routeOrConfig.slice(0, -1)
        : routeOrConfig;
      return (
        seoRouteMap[normalized] ||
        seoRouteMap['/'] || {
          title: 'PostersCraft - Web Development, App Development & Digital Marketing Studio',
          metaTitle: 'PostersCraft - Web Development, App Development & Digital Marketing Studio',
          metaDescription: 'PostersCraft specializes in web development, mobile app development, SEO optimization, and creative production in Kolkata.',
          h1: 'Full-Stack Digital Engineering & Creative Production Studio',
          canonical: 'https://posterscraft.com/',
          keywords: 'web development, mobile app development, SEO, Kolkata',
          schemaType: 'WebSite',
          breadcrumbs: [{ name: 'Home', item: 'https://posterscraft.com/' }],
        }
      );
    }
    return routeOrConfig;
  }, [routeOrConfig]);

  useEffect(() => {
    // 1. Update document title
    document.title = config.title;

    // 2. Helper to set or create meta tags
    const setMetaTag = (selector: string, attribute: string, value: string) => {
      let element = document.querySelector(selector) as HTMLMetaElement | null;
      if (!element) {
        element = document.createElement('meta');
        const [attrName] = selector.replace(/[\[\]']/g, '').split('=');
        element.setAttribute(attrName, attribute);
        document.head.appendChild(element);
      }
      element.setAttribute('content', value);
    };

    // Standard meta tags
    setMetaTag('meta[name="description"]', 'description', config.metaDescription);
    setMetaTag('meta[name="keywords"]', 'keywords', config.keywords);

    // Open Graph
    setMetaTag('meta[property="og:title"]', 'og:title', config.metaTitle);
    setMetaTag('meta[property="og:description"]', 'og:description', config.metaDescription);
    setMetaTag('meta[property="og:url"]', 'og:url', config.canonical);

    // Twitter Card
    setMetaTag('meta[name="twitter:title"]', 'twitter:title', config.metaTitle);
    setMetaTag('meta[name="twitter:description"]', 'twitter:description', config.metaDescription);
    setMetaTag('meta[name="twitter:url"]', 'twitter:url', config.canonical);

    // 3. Update canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', config.canonical);

    // 4. Inject Breadcrumb & page-specific JSON-LD schemas
    const scriptId = 'dynamic-page-schema';
    let scriptElement = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.id = scriptId;
      scriptElement.type = 'application/ld+json';
      document.head.appendChild(scriptElement);
    }

    const schemas: object[] = [];
    if (config.breadcrumbs && config.breadcrumbs.length > 0) {
      schemas.push(generateBreadcrumbSchema(config.breadcrumbs));
    }
    if (extraSchema) {
      if (Array.isArray(extraSchema)) {
        schemas.push(...extraSchema);
      } else {
        schemas.push(extraSchema);
      }
    }

    scriptElement.textContent = JSON.stringify(schemas.length === 1 ? schemas[0] : schemas, null, 2);
  }, [config, extraSchema]);

  const schema = useMemo(() => {
    const schemas: object[] = [];
    if (config.breadcrumbs && config.breadcrumbs.length > 0) {
      schemas.push(generateBreadcrumbSchema(config.breadcrumbs));
    }
    if (extraSchema) {
      if (Array.isArray(extraSchema)) {
        schemas.push(...extraSchema);
      } else {
        schemas.push(extraSchema);
      }
    }
    return schemas.length === 1 ? schemas[0] : schemas.length > 1 ? schemas : undefined;
  }, [config, extraSchema]);

  return {
    config,
    breadcrumbs: config.breadcrumbs || [],
    schema,
  };
}
