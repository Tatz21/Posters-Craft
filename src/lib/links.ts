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
  
  // Dedicated Service Routes
  WEB_DEV: '/web-development',
  MOBILE_DEV: '/mobile-app-development',
  SEO_MARKETING: '/seo-marketing',
  CREATIVE_PROD: '/creative-production',
  CREATIVE_PRODUCTION: '/creative-production',
  VIDEO_EDITING: '/video-editing',
  AD_CREATIVES: '/ad-creatives',
  BRANDING: '/branding',
  BRAND_IDENTITY: '/branding',
  SOCIAL_CAMPAIGNS: '/social-campaigns',
  EVENT_MGMT: '/event-management',
  EVENT_MANAGEMENT: '/event-management',
  STUDIO_BOOKING: '/studio-booking',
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
