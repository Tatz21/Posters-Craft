import { siteConfig } from '../config/site';
import { BreadcrumbItem, ServiceItem, BlogPost, FAQItem } from '../types';

export interface LocalBusinessSchemaOptions {
  url?: string;
  name?: string;
  description?: string;
  serviceTypes?: string[];
  additionalSameAs?: string[];
}

/**
 * Baseline data mirrors the canonical JSON-LD in index.html head
 * ensuring complete cross-page semantic consistency.
 */
export const LOCAL_BUSINESS_BASE_DATA = {
  name: 'PostersCraft',
  legalName: 'PostersCraft Digital Studio',
  alternateName: ['postercraft', 'Posters Craft', 'PostersCraft Studio', 'PostersCraft Agency'],
  url: 'https://posterscraft.com',
  logo: 'https://posterscraft.com/favicon.png',
  image: 'https://posterscraft.com/og-image.jpg',
  description:
    'Web development and digital marketing studio specializing in web development, mobile app development, SEO, creative production, and digital marketing.',
  addresses: [
    {
      '@type': 'PostalAddress',
      streetAddress: 'South Bankimpally',
      addressLocality: 'Madhyamgram',
      addressRegion: 'West Bengal',
      postalCode: '700129',
      addressCountry: 'IN',
    },
    {
      '@type': 'PostalAddress',
      streetAddress: 'Baguiati Main Rd (near VIP Rd)',
      addressLocality: 'Baguiati',
      addressRegion: 'West Bengal',
      postalCode: '700059',
      addressCountry: 'IN',
      name: 'Studio Location',
    },
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+91-8981104129',
    email: 'contact@posterscraft.com',
    contactType: 'Customer Service',
    availableLanguage: ['English', 'Hindi', 'Bengali'],
  },
  sameAs: [
    'https://www.luminastudio.in/',
    'https://www.thetimelinerskolkata.com/',
  ],
  areaServed: 'IN',
  serviceType: [
    'Web Development',
    'Mobile App Development',
    'SEO',
    'Digital Marketing',
    'Creative Production',
    'Branding',
    'Video Editing',
    'Studio Booking',
  ],
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 22.7001,
    longitude: 88.4533,
  },
  priceRange: '₹₹',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '10:00',
      closes: '20:00',
    },
  ],
} as const;

/**
 * Reusable utility to dynamically generate JSON-LD for the LocalBusiness entity
 * using the data from index.html head, with optional page-specific contextual parameters.
 */
export const generateLocalBusinessSchema = (options?: LocalBusinessSchemaOptions) => {
  const currentUrl = options?.url || LOCAL_BUSINESS_BASE_DATA.url;
  const currentName = options?.name || LOCAL_BUSINESS_BASE_DATA.name;
  const currentDesc = options?.description || LOCAL_BUSINESS_BASE_DATA.description;
  const serviceTypes = options?.serviceTypes || Array.from(LOCAL_BUSINESS_BASE_DATA.serviceType);
  const sameAsList = Array.from(
    new Set([
      ...LOCAL_BUSINESS_BASE_DATA.sameAs,
      siteConfig.socials.instagram,
      siteConfig.socials.github,
      ...(options?.additionalSameAs || []),
    ])
  );

  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': `${LOCAL_BUSINESS_BASE_DATA.url}#localbusiness`,
    name: currentName,
    legalName: LOCAL_BUSINESS_BASE_DATA.legalName,
    alternateName: LOCAL_BUSINESS_BASE_DATA.alternateName,
    url: currentUrl,
    logo: LOCAL_BUSINESS_BASE_DATA.logo,
    image: LOCAL_BUSINESS_BASE_DATA.image,
    description: currentDesc,
    telephone: LOCAL_BUSINESS_BASE_DATA.contactPoint.telephone,
    email: LOCAL_BUSINESS_BASE_DATA.contactPoint.email,
    priceRange: LOCAL_BUSINESS_BASE_DATA.priceRange,
    address: LOCAL_BUSINESS_BASE_DATA.addresses,
    geo: LOCAL_BUSINESS_BASE_DATA.geo,
    openingHoursSpecification: LOCAL_BUSINESS_BASE_DATA.openingHoursSpecification,
    contactPoint: LOCAL_BUSINESS_BASE_DATA.contactPoint,
    sameAs: sameAsList,
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    serviceType: serviceTypes,
  };
};

/**
 * Organization Schema generator (synchronous with LocalBusiness base)
 */
export const generateOrganizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: LOCAL_BUSINESS_BASE_DATA.name,
  url: LOCAL_BUSINESS_BASE_DATA.url,
  logo: LOCAL_BUSINESS_BASE_DATA.logo,
  description: LOCAL_BUSINESS_BASE_DATA.description,
  foundingDate: '2019',
  address: LOCAL_BUSINESS_BASE_DATA.addresses,
  contactPoint: LOCAL_BUSINESS_BASE_DATA.contactPoint,
  sameAs: Array.from(
    new Set([
      ...LOCAL_BUSINESS_BASE_DATA.sameAs,
      siteConfig.socials.instagram,
      siteConfig.socials.github,
    ])
  ),
});

/**
 * Utility to inject or update a JSON-LD structured script tag in document.head
 */
export const injectJsonLdSchema = (
  schema: object,
  scriptId: string = 'localbusiness-dynamic-schema'
): HTMLScriptElement | null => {
  if (typeof document === 'undefined') return null;

  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.text = JSON.stringify(schema, null, 2);
  return script;
};

export const generateBreadcrumbSchema = (breadcrumbs: BreadcrumbItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: breadcrumbs.map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.name,
    item: crumb.item,
  })),
});

export const generateServiceSchema = (service: ServiceItem) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: service.name,
  serviceType: service.category,
  provider: {
    '@type': 'Organization',
    name: LOCAL_BUSINESS_BASE_DATA.name,
    url: LOCAL_BUSINESS_BASE_DATA.url,
  },
  description: service.shortDesc,
  areaServed: 'IN',
  offers: {
    '@type': 'Offer',
    price: service.startingPrice.replace(/[^0-9]/g, '') || '5000',
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock',
  },
});

export const generateFaqSchema = (faqs: FAQItem[]) => ({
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

export const generateArticleSchema = (post: BlogPost) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: post.title,
  description: post.excerpt,
  image: `${LOCAL_BUSINESS_BASE_DATA.url}/og-image.jpg`,
  author: {
    '@type': 'Person',
    name: post.author.name,
    jobTitle: post.author.role,
  },
  publisher: {
    '@type': 'Organization',
    name: LOCAL_BUSINESS_BASE_DATA.name,
    logo: {
      '@type': 'ImageObject',
      url: LOCAL_BUSINESS_BASE_DATA.logo,
    },
  },
  datePublished: post.publishedDate,
  dateModified: post.publishedDate,
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': `${LOCAL_BUSINESS_BASE_DATA.url}/blog#${post.slug}`,
  },
});
