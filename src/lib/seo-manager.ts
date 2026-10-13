import {
  seoConfig,
  SeoConfigFile,
  ServiceSeoConfig,
  RouteSeoConfig,
  ServiceSeoTemplateConfig,
} from '../config/seo';
import { BreadcrumbItem } from '../types';
import { servicesData, getServiceBySlug } from '../content/services';
import { LOCAL_BUSINESS_BASE_DATA } from './schema';
import { getLocationBySlug } from '../config/keywords';

/**
 * Returns the primary location-based keyword for a given service and location name.
 * e.g., 'best digital marketing agency in Kolkata', 'best web development agency in Siliguri'
 */
export function getServicePrimaryLocationKeyword(
  serviceSlug: string,
  locationName: string = 'Kolkata'
): string {
  const loc = locationName || 'Kolkata';
  switch (serviceSlug) {
    case 'seo-marketing':
      return `best digital marketing agency in ${loc}`;
    case 'web-development':
      return `best web development agency in ${loc}`;
    case 'mobile-app-development':
      return `best mobile app development company in ${loc}`;
    case 'creative-production':
      return `best creative agency in ${loc}`;
    case 'video-editing':
      return `best video editing agency in ${loc}`;
    case 'ad-creatives':
      return `best digital marketing and ad creative agency in ${loc}`;
    case 'branding':
      return `best branding agency in ${loc}`;
    case 'social-campaigns':
      return `best social media marketing agency in ${loc}`;
    case 'event-management':
      return `best event management company in ${loc}`;
    case 'studio-booking':
      return `best photo and video studio space in ${loc}`;
    default:
      return `best digital marketing agency in ${loc}`;
  }
}

export interface DynamicSeoContext {
  serviceName?: string;
  name?: string;
  serviceTitle?: string;
  title?: string;
  category?: string;
  startingPrice?: string;
  turnaround?: string;
  h1?: string;
  shortDesc?: string;
  fullDesc?: string;
  slug?: string;
  city?: string;
  locality?: string;
  state?: string;
  country?: string;
  siteName?: string;
  [key: string]: string | undefined;
}

export interface CrawlabilityAnalysis {
  titleLength: number;
  titleStatus: 'optimal' | 'warning' | 'error';
  titleRecommendation?: string;
  descLength: number;
  descStatus: 'optimal' | 'warning' | 'error';
  descRecommendation?: string;
  hasCanonical: boolean;
  isCanonicalSecure: boolean;
  hasRobots: boolean;
  robotsDirective: string;
  hasJsonLd: boolean;
  jsonLdSchemas: string[];
  score: number; // 0 to 100
  issues: { type: 'error' | 'warning' | 'info'; message: string }[];
}

export interface ResolvedSeoMetadata {
  route: string;
  slug?: string;
  isServicePage: boolean;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  canonical: string;
  keywords: string;
  robots: string;
  googlebot: string;
  og: {
    title: string;
    description: string;
    url: string;
    type: string;
    image: string;
    siteName: string;
    locale: string;
  };
  twitter: {
    card: 'summary_large_image' | 'summary';
    title: string;
    description: string;
    image: string;
    creator: string;
  };
  breadcrumbs: BreadcrumbItem[];
  jsonLd: object[];
  crawlability: CrawlabilityAnalysis;
}

type SeoChangeListener = () => void;

/**
 * Centralized SEO Metadata Manager
 * Manages configuration, dynamic variable interpolation, canonicalization,
 * Google-compliant structured data generation, and DOM synchronization.
 */
export class SeoMetadataManager {
  private config: SeoConfigFile;
  private overrides: {
    serviceTemplates?: Partial<ServiceSeoTemplateConfig>;
    services?: Record<string, Partial<ServiceSeoConfig>>;
    routes?: Record<string, Partial<RouteSeoConfig>>;
  } = {};
  private listeners: Set<SeoChangeListener> = new Set();

  constructor(initialConfig: SeoConfigFile = seoConfig) {
    this.config = JSON.parse(JSON.stringify(initialConfig));
  }

  /**
   * Subscribe to SEO metadata configuration changes
   */
  public subscribe(listener: SeoChangeListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    this.listeners.forEach((listener) => {
      try {
        listener();
      } catch (err) {
        console.error('[SEO Manager] Error in listener', err);
      }
    });
  }

  /**
   * Get the current active configuration (including any runtime overrides)
   */
  public getConfig(): SeoConfigFile {
    return this.config;
  }

  /**
   * Update the dynamic service page title and meta description templates
   */
  public updateServiceTemplates(templates: Partial<ServiceSeoTemplateConfig>): void {
    this.config.serviceTemplates = {
      ...this.config.serviceTemplates,
      ...templates,
    };
    this.overrides.serviceTemplates = {
      ...this.overrides.serviceTemplates,
      ...templates,
    };
    this.notify();
  }

  /**
   * Dynamically update an individual service's SEO metadata
   */
  public updateServiceMetadata(slug: string, updates: Partial<ServiceSeoConfig>): void {
    if (this.config.services[slug]) {
      this.config.services[slug] = {
        ...this.config.services[slug],
        ...updates,
      };
      if (!this.overrides.services) this.overrides.services = {};
      this.overrides.services[slug] = {
        ...this.overrides.services[slug],
        ...updates,
      };
      this.notify();
    }
  }

  /**
   * Dynamically update a static route's SEO metadata
   */
  public updateRouteMetadata(route: string, updates: Partial<RouteSeoConfig>): void {
    if (this.config.routes[route]) {
      this.config.routes[route] = {
        ...this.config.routes[route],
        ...updates,
      };
      if (!this.overrides.routes) this.overrides.routes = {};
      this.overrides.routes[route] = {
        ...this.overrides.routes[route],
        ...updates,
      };
      this.notify();
    }
  }

  /**
   * Reset all runtime overrides back to initial config defaults
   */
  public resetOverrides(): void {
    this.config = JSON.parse(JSON.stringify(seoConfig));
    this.overrides = {};
    this.notify();
  }

  /**
   * Interpolates template tokens with values from context
   */
  public interpolate(template: string, context: DynamicSeoContext): string {
    if (!template) return '';
    return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, key) => {
      if (context[key] !== undefined && context[key] !== null) {
        return String(context[key]);
      }
      return match;
    });
  }

  /**
   * Extracts clean route path from current browser path or route string
   */
  public normalizeRoute(path: string): string {
    if (!path) return '/';
    const clean = path.split('?')[0].split('#')[0].trim();
    if (clean.length > 1 && clean.endsWith('/')) {
      return clean.slice(0, -1);
    }
    return clean || '/';
  }

  /**
   * Detects if a route corresponds to a dedicated service page
   */
  public resolveServiceSlug(route: string): string | null {
    const normalized = this.normalizeRoute(route);

    // Direct match with /services/:slug
    if (normalized.startsWith('/services/') && normalized !== '/services') {
      const slug = normalized.replace(/^\/services\//, '');
      if (this.config.services[slug] || getServiceBySlug(slug)) {
        return slug;
      }
    }

    // Direct root match: e.g. /web-development
    const directSlug = normalized.replace(/^\//, '');
    if (this.config.services[directSlug] || getServiceBySlug(directSlug)) {
      return directSlug;
    }

    return null;
  }

  /**
   * Get all registered services SEO configurations
   */
  public getAllServices(): ServiceSeoConfig[] {
    return Object.values(this.config.services);
  }

  /**
   * Resolves complete SEO metadata for any service by slug
   */
  public getMetadataForService(
    slug: string,
    customContext?: DynamicSeoContext
  ): ResolvedSeoMetadata {
    const serviceDef = this.config.services[slug];
    const serviceContent = getServiceBySlug(slug);

    const name = serviceDef?.name || serviceContent?.name || slug;
    const targetCity = customContext?.location || customContext?.city || this.config.site.contact.city || 'Kolkata';
    const primaryLocationKeyword = getServicePrimaryLocationKeyword(slug, targetCity);

    let serviceTitle = serviceDef?.serviceTitle || serviceContent?.title || `${name} Services`;
    const category = serviceDef?.category || serviceContent?.category || 'Engineering';
    const startingPrice = serviceDef?.startingPrice || serviceContent?.startingPrice || '₹10,000';
    const turnaround = serviceDef?.turnaround || serviceContent?.turnaround || '2 - 4 Weeks';
    let h1 = serviceDef?.h1 || serviceContent?.h1 || serviceTitle;
    const shortDesc = serviceContent?.shortDesc || '';
    const fullDesc = serviceContent?.fullDesc || '';
    const canonical = serviceDef?.canonical || `https://posterscraft.com/${slug}`;

    let title = serviceDef?.title;
    let metaTitle = serviceDef?.metaTitle;
    let metaDescription = serviceDef?.metaDescription;
    let keywords = serviceDef?.keywords;

    // Dynamically inject target location into primary keywords, H1, titles, and descriptions if non-default city is requested
    if (targetCity.toLowerCase() !== 'kolkata') {
      serviceTitle = serviceTitle.replace(/Kolkata/gi, targetCity);
      h1 = h1.replace(/Kolkata/gi, targetCity);
      if (title) title = title.replace(/Kolkata/gi, targetCity);
      if (metaTitle) metaTitle = metaTitle.replace(/Kolkata/gi, targetCity);
      if (metaDescription) metaDescription = metaDescription.replace(/Kolkata/gi, targetCity);
      if (keywords) keywords = keywords.replace(/Kolkata/gi, targetCity);
    }

    const context: DynamicSeoContext = {
      serviceName: name,
      name,
      serviceTitle,
      title: serviceTitle,
      category,
      startingPrice,
      turnaround,
      h1,
      shortDesc,
      fullDesc,
      slug,
      city: targetCity,
      location: targetCity,
      primaryLocationKeyword,
      locality: this.config.site.contact.locality,
      state: this.config.site.contact.state,
      country: this.config.site.contact.country,
      siteName: this.config.site.siteName,
      ...customContext,
    };

    // Determine final Title: explicit override > template interpolation > fallback
    if (!title) {
      title = this.interpolate(this.config.serviceTemplates.titleTemplate, context);
    }

    // Determine Meta Title
    if (!metaTitle) {
      metaTitle = this.interpolate(this.config.serviceTemplates.metaTitleTemplate, context);
    }

    // Determine Meta Description: explicit override > template interpolation > fallback
    if (!metaDescription) {
      metaDescription = this.interpolate(
        this.config.serviceTemplates.metaDescriptionTemplate,
        context
      );
    }

    // Keywords
    if (!keywords) {
      keywords = this.interpolate(this.config.serviceTemplates.keywordsTemplate, context);
    }

    // Breadcrumbs
    const breadcrumbs: BreadcrumbItem[] = serviceDef?.breadcrumbs || [
      { name: 'Home', item: 'https://posterscraft.com/' },
      { name: 'Services', item: 'https://posterscraft.com/services' },
      { name, item: canonical },
    ];

    // Structured Data: Service Schema + BreadcrumbList + FAQPage
    const jsonLd: object[] = [];

    // 1. Breadcrumb Schema
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: crumb.item,
      })),
    });

    // 2. Comprehensive Service Schema
    const serviceOfferings = serviceContent?.offerings?.map((o) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: o.title,
        description: o.description,
      },
    }));

    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${canonical}#service`,
      name,
      serviceType: category,
      description: metaDescription,
      provider: {
        '@type': 'LocalBusiness',
        name: this.config.site.siteName,
        url: this.config.site.siteUrl,
        telephone: this.config.site.contact.telephone,
        email: this.config.site.contact.email,
        address: LOCAL_BUSINESS_BASE_DATA.addresses,
        image: this.config.site.defaultOgImage,
      },
      areaServed: [
        { '@type': 'City', name: 'Kolkata' },
        { '@type': 'AdministrativeArea', name: 'West Bengal' },
        { '@type': 'Country', name: 'India' },
        { '@type': 'Country', name: 'United States' },
      ],
      offers: {
        '@type': 'Offer',
        price: startingPrice.replace(/[^0-9]/g, '') || '10000',
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        validFrom: '2024-01-01',
        url: canonical,
      },
      hasOfferCatalog: serviceOfferings && serviceOfferings.length > 0 ? {
        '@type': 'OfferCatalog',
        name: `${name} Service Catalog`,
        itemListElement: serviceOfferings,
      } : undefined,
    });

    // 3. FAQPage Schema
    const faqs = serviceDef?.faqs || serviceContent?.faqs;
    if (faqs && faqs.length > 0) {
      jsonLd.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    const crawlability = this.analyzeCrawlability({
      title,
      metaDescription,
      canonical,
      robots: this.config.serviceTemplates.robots,
      jsonLd,
    });

    return {
      route: `/${slug}`,
      slug,
      isServicePage: true,
      title,
      metaTitle,
      metaDescription,
      h1,
      canonical,
      keywords,
      robots: this.config.serviceTemplates.robots,
      googlebot: this.config.site.googlebot,
      og: {
        title: metaTitle || title,
        description: metaDescription,
        url: canonical,
        type: this.config.serviceTemplates.ogType,
        image: serviceDef?.ogImage || this.config.site.defaultOgImage,
        siteName: this.config.site.siteName,
        locale: this.config.site.locale,
      },
      twitter: {
        card: this.config.serviceTemplates.twitterCard,
        title: metaTitle || title,
        description: metaDescription,
        image: serviceDef?.ogImage || this.config.site.defaultOgImage,
        creator: this.config.site.twitterHandle,
      },
      breadcrumbs,
      jsonLd,
      crawlability,
    };
  }

  /**
   * Resolves complete SEO metadata for any arbitrary route path
   */
  public getMetadataForRoute(
    routePath: string,
    customContext?: DynamicSeoContext
  ): ResolvedSeoMetadata {
    const normalized = this.normalizeRoute(routePath);

    // Check if this route is a service page
    const serviceSlug = this.resolveServiceSlug(normalized);
    if (serviceSlug) {
      return this.getMetadataForService(serviceSlug, customContext);
    }

    // Check if this route is a location hub page: /locations/:slug or /location/:slug
    if (normalized.startsWith('/locations/') || normalized.startsWith('/location/')) {
      const locSlug = normalized.replace(/^\/locations?\//, '').trim();
      return this.getMetadataForLocation(locSlug, customContext);
    }

    // If route is not recognized in static routes, services, or locations, return proper 404 metadata
    if (!this.config.routes[normalized]) {
      if (normalized !== '/' && normalized !== '') {
        const canonical404 = `${this.config.site.siteUrl}${normalized}`;
        return {
          route: normalized,
          isServicePage: false,
          title: '404 - Page Not Found | PostersCraft',
          metaTitle: '404 - Page Not Found | PostersCraft',
          metaDescription:
            'The requested page could not be found on PostersCraft. Explore our web engineering, digital marketing, and creative production services.',
          h1: '404 - Page Not Found',
          canonical: canonical404,
          keywords: this.config.site.defaultKeywords,
          robots: 'noindex, nofollow',
          googlebot: 'noindex, nofollow',
          og: {
            title: '404 - Page Not Found | PostersCraft',
            description: 'The requested page could not be found on PostersCraft.',
            url: canonical404,
            type: 'website',
            image: this.config.site.defaultOgImage,
            siteName: this.config.site.siteName,
            locale: this.config.site.locale,
          },
          twitter: {
            card: 'summary',
            creator: this.config.site.twitterHandle,
            title: '404 - Page Not Found | PostersCraft',
            description: 'The requested page could not be found on PostersCraft.',
            image: this.config.site.defaultOgImage,
          },
          jsonLd: [],
          breadcrumbs: [
            { name: 'Home', item: `${this.config.site.siteUrl}/` },
            { name: '404 Not Found', item: canonical404 },
          ],
          crawlability: this.analyzeCrawlability({
            title: '404 - Page Not Found | PostersCraft',
            metaDescription:
              'The requested page could not be found on PostersCraft. Explore our web engineering, digital marketing, and creative production services.',
            canonical: canonical404,
            robots: 'noindex, nofollow',
            jsonLd: [],
          }),
        };
      }
    }

    // Standard static route lookup
    const routeConfig =
      this.config.routes[normalized] ||
      this.config.routes['/'] || {
        title: this.config.site.defaultTitle,
        metaTitle: this.config.site.defaultTitle,
        metaDescription: this.config.site.defaultMetaDescription,
        h1: 'Full-Stack Digital Engineering & Creative Production Studio',
        canonical: `${this.config.site.siteUrl}${normalized === '/' ? '' : normalized}`,
        keywords: this.config.site.defaultKeywords,
        schemaType: 'WebSite',
        breadcrumbs: [{ name: 'Home', item: `${this.config.site.siteUrl}/` }],
      };

    const breadcrumbs = routeConfig.breadcrumbs || [
      { name: 'Home', item: `${this.config.site.siteUrl}/` },
    ];

    const jsonLd: object[] = [];
    if (breadcrumbs.length > 0) {
      jsonLd.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: crumb.item,
        })),
      });
    }

    const crawlability = this.analyzeCrawlability({
      title: routeConfig.title,
      metaDescription: routeConfig.metaDescription,
      canonical: routeConfig.canonical,
      robots: routeConfig.robots || this.config.site.robots,
      jsonLd,
    });

    return {
      route: normalized,
      isServicePage: false,
      title: routeConfig.title,
      metaTitle: routeConfig.metaTitle,
      metaDescription: routeConfig.metaDescription,
      h1: routeConfig.h1,
      canonical: routeConfig.canonical,
      keywords: routeConfig.keywords,
      robots: routeConfig.robots || this.config.site.robots,
      googlebot: routeConfig.googlebot || this.config.site.googlebot,
      og: {
        title: routeConfig.metaTitle || routeConfig.title,
        description: routeConfig.metaDescription,
        url: routeConfig.canonical,
        type: routeConfig.ogType || this.config.site.defaultOgType,
        image: routeConfig.ogImage || this.config.site.defaultOgImage,
        siteName: this.config.site.siteName,
        locale: this.config.site.locale,
      },
      twitter: {
        card: routeConfig.twitterCard || 'summary_large_image',
        title: routeConfig.metaTitle || routeConfig.title,
        description: routeConfig.metaDescription,
        image: routeConfig.ogImage || this.config.site.defaultOgImage,
        creator: this.config.site.twitterHandle,
      },
      breadcrumbs,
      jsonLd,
      crawlability,
    };
  }

  /**
   * Resolves complete SEO metadata for any regional Location Hub (City or State)
   * Injecting primary location-based keywords into Title, H1, Meta Description, and JSON-LD.
   */
  public getMetadataForLocation(
    slug: string,
    customContext?: DynamicSeoContext
  ): ResolvedSeoMetadata {
    const loc = getLocationBySlug(slug);
    const name = loc?.name || slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

    const primaryKeyword = loc ? loc.services.digitalMarketingAgency : `Best Digital Marketing Agency in ${name}`;
    const secondaryKeyword = loc ? loc.services.websiteDevelopmentCompany : `Best Website Development Company in ${name}`;
    const h1 = `${primaryKeyword} & ${secondaryKeyword}`;
    const title = `${primaryKeyword} & ${secondaryKeyword} | PostersCraft`;
    const metaTitle = `${primaryKeyword} | PostersCraft ${name}`;
    const metaDescription =
      loc?.metaDescription ||
      `Looking for the best digital marketing agency in ${name} or top website development company in ${name}? PostersCraft delivers high-ROI SEO, custom web engineering, and mobile apps.`;
    const canonical = `https://posterscraft.com/locations/${slug}`;
    const keywords = loc
      ? loc.keywords.join(', ')
      : `${primaryKeyword}, ${secondaryKeyword}, digital marketing agency ${name}, website development company ${name}`;

    const breadcrumbs: BreadcrumbItem[] = [
      { name: 'Home', item: 'https://posterscraft.com/' },
      { name: 'Locations', item: 'https://posterscraft.com/locations' },
      { name, item: canonical },
    ];

    const jsonLd: object[] = [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: crumb.item,
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: `PostersCraft - ${name} Digital Marketing & Web Development Hub`,
        legalName: 'PostersCraft Digital Studio',
        alternateName: ['postercraft', 'Posters Craft', 'PostersCraft Studio'],
        url: canonical,
        telephone: this.config.site.contact.telephone,
        email: this.config.site.contact.email,
        description: metaDescription,
        address: LOCAL_BUSINESS_BASE_DATA.addresses,
        areaServed: {
          '@type': loc?.type === 'state' ? 'AdministrativeArea' : 'City',
          name,
        },
      },
    ];

    if (loc?.faqs && loc.faqs.length > 0) {
      jsonLd.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: loc.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    const crawlability = this.analyzeCrawlability({
      title,
      metaDescription,
      canonical,
      robots: 'index, follow, max-image-preview:large',
      jsonLd,
    });

    return {
      route: `/locations/${slug}`,
      slug,
      isServicePage: false,
      title,
      metaTitle,
      metaDescription,
      h1,
      canonical,
      keywords,
      robots: 'index, follow, max-image-preview:large',
      googlebot: this.config.site.googlebot,
      og: {
        title: metaTitle || title,
        description: metaDescription,
        url: canonical,
        type: 'website',
        image: this.config.site.defaultOgImage,
        siteName: this.config.site.siteName,
        locale: this.config.site.locale,
      },
      twitter: {
        card: 'summary_large_image',
        title: metaTitle || title,
        description: metaDescription,
        image: this.config.site.defaultOgImage,
        creator: this.config.site.twitterHandle,
      },
      breadcrumbs,
      jsonLd,
      crawlability,
    };
  }

  /**
   * Crawlability and Search Engine Readiness Analyzer
   */
  private analyzeCrawlability(params: {
    title: string;
    metaDescription: string;
    canonical: string;
    robots: string;
    jsonLd: object[];
  }): CrawlabilityAnalysis {
    const issues: { type: 'error' | 'warning' | 'info'; message: string }[] = [];
    let score = 100;

    // 1. Title Length
    const titleLength = params.title ? params.title.trim().length : 0;
    let titleStatus: 'optimal' | 'warning' | 'error' = 'optimal';
    let titleRecommendation: string | undefined;

    if (titleLength === 0) {
      titleStatus = 'error';
      score -= 30;
      issues.push({ type: 'error', message: 'Document title is missing' });
    } else if (titleLength < this.config.crawlabilityRules.minTitleLength) {
      titleStatus = 'warning';
      score -= 10;
      titleRecommendation = `Title is ${titleLength} chars. Ideal length is 35-65 chars for desktop & mobile SERPs.`;
      issues.push({ type: 'warning', message: titleRecommendation });
    } else if (titleLength > this.config.crawlabilityRules.maxTitleLength) {
      titleStatus = 'warning';
      score -= 5;
      titleRecommendation = `Title is ${titleLength} chars. Google snippets truncate after ~65 chars.`;
      issues.push({ type: 'warning', message: titleRecommendation });
    }

    // 2. Meta Description Length
    const descLength = params.metaDescription ? params.metaDescription.trim().length : 0;
    let descStatus: 'optimal' | 'warning' | 'error' = 'optimal';
    let descRecommendation: string | undefined;

    if (descLength === 0) {
      descStatus = 'error';
      score -= 30;
      issues.push({ type: 'error', message: 'Meta description tag is missing' });
    } else if (descLength < this.config.crawlabilityRules.minDescLength) {
      descStatus = 'warning';
      score -= 10;
      descRecommendation = `Meta description is ${descLength} chars. Optimal length is 120-160 chars for high CTR.`;
      issues.push({ type: 'warning', message: descRecommendation });
    } else if (descLength > this.config.crawlabilityRules.maxDescLength) {
      descStatus = 'warning';
      score -= 5;
      descRecommendation = `Meta description is ${descLength} chars. Snippets may be truncated after ~160 chars.`;
      issues.push({ type: 'warning', message: descRecommendation });
    }

    // 3. Canonical check
    const hasCanonical = Boolean(params.canonical && params.canonical.trim().length > 0);
    const isCanonicalSecure = Boolean(params.canonical && params.canonical.startsWith('https://'));
    if (!hasCanonical) {
      score -= 20;
      issues.push({ type: 'error', message: 'Canonical link is missing' });
    } else if (!isCanonicalSecure) {
      score -= 10;
      issues.push({ type: 'warning', message: 'Canonical link should use HTTPS protocol' });
    }

    // 4. Robots check
    const hasRobots = Boolean(params.robots && params.robots.includes('index'));
    if (!hasRobots) {
      score -= 20;
      issues.push({ type: 'error', message: 'Robots meta tag does not allow indexing' });
    }

    // 5. JSON-LD Schemas check
    const hasJsonLd = params.jsonLd && params.jsonLd.length > 0;
    const jsonLdSchemas: string[] = [];
    if (hasJsonLd) {
      params.jsonLd.forEach((item: any) => {
        if (item && item['@type']) {
          jsonLdSchemas.push(item['@type']);
        }
      });
    } else {
      score -= 10;
      issues.push({ type: 'warning', message: 'No structured JSON-LD schema generated for this route' });
    }

    return {
      titleLength,
      titleStatus,
      titleRecommendation,
      descLength,
      descStatus,
      descRecommendation,
      hasCanonical,
      isCanonicalSecure,
      hasRobots,
      robotsDirective: params.robots,
      hasJsonLd,
      jsonLdSchemas,
      score: Math.max(0, score),
      issues,
    };
  }

  /**
   * Applies the resolved SEO metadata cleanly to the live browser document DOM
   */
  public applyToDom(metadata: ResolvedSeoMetadata): void {
    if (typeof document === 'undefined') return;

    // 1. Title
    document.title = metadata.title;

    // 2. Helper to set or create meta tag
    const setMeta = (attributeName: string, attributeValue: string, content: string) => {
      let el = document.querySelector(`meta[${attributeName}="${attributeValue}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attributeName, attributeValue);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    // Standard meta tags
    setMeta('name', 'description', metadata.metaDescription);
    setMeta('name', 'keywords', metadata.keywords);
    setMeta('name', 'robots', metadata.robots);
    setMeta('name', 'googlebot', metadata.googlebot);

    // Open Graph
    setMeta('property', 'og:title', metadata.og.title);
    setMeta('property', 'og:description', metadata.og.description);
    setMeta('property', 'og:url', metadata.og.url);
    setMeta('property', 'og:type', metadata.og.type);
    setMeta('property', 'og:image', metadata.og.image);
    setMeta('property', 'og:site_name', metadata.og.siteName);
    setMeta('property', 'og:locale', metadata.og.locale);

    // Twitter
    setMeta('name', 'twitter:card', metadata.twitter.card);
    setMeta('name', 'twitter:title', metadata.twitter.title);
    setMeta('name', 'twitter:description', metadata.twitter.description);
    setMeta('name', 'twitter:image', metadata.twitter.image);
    setMeta('name', 'twitter:creator', metadata.twitter.creator);

    // 3. Canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', metadata.canonical);

    // 4. Structured Data (JSON-LD)
    const scriptId = 'posterscraft-seo-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    if (metadata.jsonLd && metadata.jsonLd.length > 0) {
      scriptEl.textContent = JSON.stringify(
        metadata.jsonLd.length === 1 ? metadata.jsonLd[0] : metadata.jsonLd,
        null,
        2
      );
    } else {
      scriptEl.textContent = '';
    }
  }
}

/**
 * Singleton instance of SeoMetadataManager
 */
export const seoManager = new SeoMetadataManager();

// Attach to window in development for immediate inspection/testing
if (typeof window !== 'undefined') {
  (window as unknown as { seoManager: SeoMetadataManager }).seoManager = seoManager;
}
