export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  SERVICES: '/services',
  STUDIO: '/studio',
  PORTFOLIO: '/portfolio',
  CLIENTS: '/clients',
  CONTACT: '/contact',
  CASE_STUDIES: '/case-studies',
  BLOG: '/blog',
  PRICING: '/pricing',
  FAQ: '/faq',
  PRIVACY: '/privacy-policy',
  TERMS: '/terms',
  REFUND: '/refund-policy',
  LOCATIONS: '/locations',
  PRODUCTS: '/products',
  
  // Dedicated Service Routes (10 Distinct Core Services)
  WEB_DEV: '/web-development',
  MOBILE_DEV: '/mobile-app-development',
  SEO_MARKETING: '/seo-marketing',
  CREATIVE_PRODUCTION: '/creative-production',
  VIDEO_EDITING: '/video-editing',
  AD_CREATIVES: '/ad-creatives',
  BRANDING: '/branding',
  SOCIAL_CAMPAIGNS: '/social-campaigns',
  EVENT_MANAGEMENT: '/event-management',
  STUDIO_BOOKING: '/studio-booking',
} as const;

// Backwards-compatible route key aliases
export const ROUTE_ALIASES = {
  CREATIVE_PROD: ROUTES.CREATIVE_PRODUCTION,
  BRAND_IDENTITY: ROUTES.BRANDING,
  EVENT_MGMT: ROUTES.EVENT_MANAGEMENT,
} as const;

export type RouteKey = keyof typeof ROUTES;
export type AppRoute = (typeof ROUTES)[RouteKey];

export const getServiceRoute = (slug: string): string => {
  return `/${slug.replace(/^\//, '')}`;
};

export const getPortfolioRoute = (category?: string): string => {
  return category ? `${ROUTES.PORTFOLIO}?category=${encodeURIComponent(category)}` : ROUTES.PORTFOLIO;
};

export const getCaseStudyRoute = (slug?: string): string => {
  return slug ? `${ROUTES.CASE_STUDIES}#${slug}` : ROUTES.CASE_STUDIES;
};

export const getBlogRoute = (slug?: string): string => {
  return slug ? `${ROUTES.BLOG}#${slug}` : ROUTES.BLOG;
};

export const getLocationRoute = (slug: string): string => {
  return `/locations/${slug.replace(/^\//, '')}`;
};

