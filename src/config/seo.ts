import { BreadcrumbItem } from '../types';
import { ROUTES } from '../lib/links';

/**
 * Global Site Metadata Configuration
 */
export interface SiteMetadataConfig {
  siteName: string;
  siteUrl: string;
  titleSeparator: string;
  defaultTitle: string;
  defaultMetaDescription: string;
  defaultKeywords: string;
  defaultOgImage: string;
  defaultOgType: string;
  twitterHandle: string;
  locale: string;
  robots: string;
  googlebot: string;
  contact: {
    telephone: string;
    email: string;
    city: string;
    locality: string;
    state: string;
    country: string;
  };
}

/**
 * Service Page Dynamic SEO Template Configuration
 * Allows configuring dynamic title and meta description patterns
 * using tokens like {serviceName}, {title}, {category}, {startingPrice}, {turnaround}, {city}.
 */
export interface ServiceSeoTemplateConfig {
  /** e.g. "{serviceName} Services | {city} | PostersCraft" */
  titleTemplate: string;
  /** e.g. "{serviceName} | {category} Studio Kolkata | PostersCraft" */
  metaTitleTemplate: string;
  /** e.g. "{shortDesc} Starting at {startingPrice}. Turnaround: {turnaround}. Full source code ownership & support in Kolkata." */
  metaDescriptionTemplate: string;
  canonicalPattern: string; // e.g. "https://posterscraft.com/{slug}"
  keywordsTemplate: string; // e.g. "{serviceName}, {serviceName} Kolkata, {category} studio, PostersCraft"
  robots: string;
  ogType: string;
  twitterCard: 'summary_large_image' | 'summary';
}

/**
 * Individual Service SEO Definition
 */
export interface ServiceSeoConfig {
  slug: string;
  name: string;
  serviceTitle: string;
  category: string;
  startingPrice: string;
  turnaround: string;
  /** Explicit title override, or falls back to template interpolation */
  title?: string;
  /** Explicit meta title override */
  metaTitle?: string;
  /** Explicit meta description override (optimal: 140-160 chars) */
  metaDescription?: string;
  /** Primary H1 text on page */
  h1: string;
  /** Canonical link URL */
  canonical: string;
  /** Comma-separated search keywords */
  keywords: string;
  /** Target search intent keywords for audit */
  targetKeywords: string[];
  /** Open Graph & Social sharing settings */
  ogImage?: string;
  /** Dedicated breadcrumb navigation items */
  breadcrumbs: BreadcrumbItem[];
  /** Service FAQs for structured data FAQPage rich snippet */
  faqs?: { question: string; answer: string }[];
}

/**
 * General Route SEO Definition
 */
export interface RouteSeoConfig {
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  canonical: string;
  keywords: string;
  targetKeywords?: string[];
  schemaType: 'WebSite' | 'Organization' | 'Service' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'FAQPage' | 'WebPage';
  breadcrumbs: BreadcrumbItem[];
  robots?: string;
  googlebot?: string;
  ogImage?: string;
  ogType?: string;
  twitterCard?: 'summary_large_image' | 'summary';
  serviceSlug?: string;
}

/**
 * Root Centralized SEO Configuration
 */
export interface SeoConfigFile {
  site: SiteMetadataConfig;
  serviceTemplates: ServiceSeoTemplateConfig;
  services: Record<string, ServiceSeoConfig>;
  routes: Record<string, RouteSeoConfig>;
  crawlabilityRules: {
    minTitleLength: number;
    maxTitleLength: number;
    minDescLength: number;
    maxDescLength: number;
    requireCanonical: boolean;
    requireRobots: boolean;
    requireSchema: boolean;
  };
}

/**
 * Centralized SEO Configuration Object
 * Easily updated to modify dynamic page titles, descriptions, and crawlability directives across the entire site.
 */
export const seoConfig: SeoConfigFile = {
  site: {
    siteName: 'PostersCraft',
    siteUrl: 'https://posterscraft.com',
    titleSeparator: '|',
    defaultTitle: 'PostersCraft | Web Development Agency in Kolkata & Marketing Agency',
    defaultMetaDescription:
      'PostersCraft is a leading web development agency in Kolkata and full-service marketing agency. We engineer custom web development, apps, and marketing campaigns.',
    defaultKeywords:
      'marketing agency, marketing agency in kolkata, web development agency in kolkata, web development, custom web development, digital marketing, React, Kolkata',
    defaultOgImage: 'https://posterscraft.com/og-image.jpg',
    defaultOgType: 'website',
    twitterHandle: '@posterscraft',
    locale: 'en_US',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
    googlebot: 'index, follow',
    contact: {
      telephone: '+91 8981104129',
      email: 'contact@posterscraft.com',
      city: 'Kolkata',
      locality: 'Madhyamgram & Baguiati',
      state: 'West Bengal',
      country: 'India',
    },
  },

  // Dynamic template used for generating dynamic page titles & meta descriptions for service pages
  serviceTemplates: {
    titleTemplate: '{name} Services | {city} | PostersCraft',
    metaTitleTemplate: '{name} Services | Professional Studio Kolkata | PostersCraft',
    metaDescriptionTemplate:
      '{name} by PostersCraft. Starts at {startingPrice} with {turnaround} turnaround. Custom development & production in {city}. 100% code ownership.',
    canonicalPattern: 'https://posterscraft.com/{slug}',
    keywordsTemplate:
      '{name}, {name} Kolkata, {category} services, {name} agency Kolkata, hire {name} developer, PostersCraft',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
    ogType: 'service',
    twitterCard: 'summary_large_image',
  },

  // Dedicated Service SEO Configurations (10 distinct core services)
  services: {
    'web-development': {
      slug: 'web-development',
      name: 'Web Development',
      serviceTitle: 'Web Development Agency in Kolkata - Custom Web Development',
      category: 'Engineering',
      startingPrice: '₹15,000',
      turnaround: '2 - 4 Weeks',
      title: 'Web Development Agency in Kolkata | Custom Websites & Web Apps | PostersCraft',
      metaTitle: 'Web Development Agency in Kolkata | PostersCraft Studio',
      metaDescription:
        'PostersCraft is the best web development agency in Kolkata. Expert custom web development with React & Next.js starting at ₹15,000 with 100% code ownership.',
      h1: 'Best Web Development Agency in Kolkata - Custom Web Development & Engineering',
      canonical: 'https://posterscraft.com/web-development',
      keywords:
        'best website development agency in Kolkata, best website development company in Kolkata, best web development company in Kolkata, best web development agency in Kolkata, website development company Kolkata, website development agency Kolkata, web development company Kolkata, web development agency Kolkata, website design company Kolkata, custom website development Kolkata, custom web development Kolkata, ecommerce website development company Kolkata, React development company Kolkata, Next.js development company Kolkata, Shopify development company Kolkata, WordPress development company Kolkata',
      targetKeywords: [
        'web development agency in kolkata',
        'web development',
        'best website development agency in kolkata',
        'website development company kolkata',
        'custom web development kolkata',
        'ecommerce website development company kolkata',
      ],
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Services', item: 'https://posterscraft.com/services' },
        { name: 'Web Development', item: 'https://posterscraft.com/web-development' },
      ],
      faqs: [
        {
          question: 'Why choose PostersCraft as your web development agency in Kolkata?',
          answer:
            'As an established web development agency in Kolkata, PostersCraft provides custom web development with clean TypeScript code, sub-second page loads, and 100% code ownership.',
        },
        {
          question: 'Will my website be mobile-friendly and fast?',
          answer:
            'Yes, every web development project we deliver follows a mobile-first architecture with responsive layouts and sub-second loading speeds.',
        },
        {
          question: 'Do I get complete ownership of the source code?',
          answer:
            'Absolutely. 100% of intellectual property, source repositories, assets, and deployment credentials are fully transferred to you upon launch.',
        },
      ],
    },
    'mobile-app-development': {
      slug: 'mobile-app-development',
      name: 'Mobile App Development',
      serviceTitle: 'Best Mobile App Development Company in Kolkata - Cross-Platform & Native Apps',
      category: 'Engineering',
      startingPrice: '₹35,000',
      turnaround: '4 - 8 Weeks',
      title: 'Best Mobile App Development Company in Kolkata | Flutter & React Native | PostersCraft',
      metaTitle: 'Best Mobile App Development Company in Kolkata | PostersCraft',
      metaDescription:
        'PostersCraft is the best mobile app development company in Kolkata. Native iOS and Android apps with Flutter and React Native starting at ₹35,000 with offline support.',
      h1: 'Best Mobile App Development Company in Kolkata - Cross-Platform & Native Apps',
      canonical: 'https://posterscraft.com/mobile-app-development',
      keywords:
        'best app development agency in Kolkata, best app development company in Kolkata, mobile app development company Kolkata, mobile app development agency Kolkata, app development company Kolkata, app developers Kolkata, Android app development company Kolkata, iOS app development company Kolkata, Flutter app development company Kolkata, React Native app development company Kolkata, cross platform app development Kolkata',
      targetKeywords: [
        'best app development agency in kolkata',
        'mobile app development company kolkata',
        'app development agency kolkata',
        'flutter app development company kolkata',
        'android app development company kolkata',
      ],
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Services', item: 'https://posterscraft.com/services' },
        { name: 'Mobile App Development', item: 'https://posterscraft.com/mobile-app-development' },
      ],
      faqs: [
        {
          question: 'Do you build for both iOS and Android?',
          answer:
            'Yes, we use Flutter and React Native to deploy native-performance applications to both Apple App Store and Google Play Store.',
        },
      ],
    },
    'seo-marketing': {
      slug: 'seo-marketing',
      name: 'SEO & Performance Marketing',
      serviceTitle: 'Best Digital Marketing Agency in Kolkata - SEO & Performance Marketing Agency',
      category: 'Growth',
      startingPrice: '₹12,000/mo',
      turnaround: 'Monthly Retainer',
      title: 'Best Digital Marketing Agency in Kolkata | SEO & Performance Marketing | PostersCraft',
      metaTitle: 'Best Digital Marketing Agency in Kolkata | Full-Service Marketing Agency',
      metaDescription:
        'PostersCraft is the best digital marketing agency in Kolkata. Data-driven SEO, Google Ads, and Meta campaigns to scale qualified leads and revenue.',
      h1: 'Best Digital Marketing Agency in Kolkata - SEO & Performance Marketing',
      canonical: 'https://posterscraft.com/seo-marketing',
      keywords:
        'best marketing agency in Kolkata, best digital marketing agency in Kolkata, best digital marketing company in Kolkata, digital marketing agency Kolkata, digital marketing company Kolkata, marketing agency in Kolkata, marketing company in Kolkata, best SEO company in Kolkata, best SEO agency in Kolkata, SEO services Kolkata, social media marketing agency Kolkata, Google Ads agency Kolkata, performance marketing agency Kolkata, full service digital marketing agency Kolkata',
      targetKeywords: [
        'marketing agency in kolkata',
        'marketing agency',
        'best digital marketing agency in kolkata',
        'best digital marketing company in kolkata',
        'digital marketing agency kolkata',
        'best seo company in kolkata',
      ],
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Services', item: 'https://posterscraft.com/services' },
        { name: 'SEO & Marketing', item: 'https://posterscraft.com/seo-marketing' },
      ],
      faqs: [
        {
          question: 'What makes PostersCraft the preferred marketing agency in Kolkata?',
          answer:
            'As a full-service marketing agency in Kolkata, PostersCraft blends deep technical SEO audits, high-intent Google Ads management, and viral social content to scale brand revenue.',
        },
        {
          question: 'How long does it take for your marketing agency campaigns to see SEO results?',
          answer:
            'Our marketing agency strategies typically produce measurable keyword ranking and organic traffic gains within 60 to 90 days.',
        },
      ],
    },
    'creative-production': {
      slug: 'creative-production',
      name: 'Creative Production',
      serviceTitle: 'High-Impact Creative Production & Visual Design',
      category: 'Creative',
      startingPrice: '₹8,000',
      turnaround: '3 - 7 Days',
      title: 'Creative Production & Graphic Design Services | PostersCraft',
      metaTitle: 'Creative Production | Graphic Design & Visuals | PostersCraft',
      metaDescription:
        'High-impact poster designs, social graphics, 3D motion visuals, and commercial product photography by PostersCraft creative studio. Fast delivery in Kolkata.',
      h1: 'High-Impact Creative Production & Visual Design',
      canonical: 'https://posterscraft.com/creative-production',
      keywords:
        'poster design Kolkata, product photography studio, banner design agency, commercial packaging Kolkata, graphic design studio',
      targetKeywords: ['poster design kolkata', 'graphic design studio kolkata', 'creative production baguiati'],
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Services', item: 'https://posterscraft.com/services' },
        { name: 'Creative Production', item: 'https://posterscraft.com/creative-production' },
      ],
      faqs: [
        {
          question: 'Do you provide print-ready and digital formats?',
          answer:
            'Yes, we provide CMYK 300 DPI vector print files (PDF, AI, EPS) and RGB web-optimized files (PNG, WEBP, SVG).',
        },
      ],
    },
    'video-editing': {
      slug: 'video-editing',
      name: 'Video Editing & Production',
      serviceTitle: 'Cinematic Video Editing, Reels Production & Grading',
      category: 'Production',
      startingPrice: '₹5,000',
      turnaround: '24 - 72 Hours',
      title: 'Video Editing & Reels Production Services | PostersCraft',
      metaTitle: 'Video Editing & Reels Production | PostersCraft Kolkata',
      metaDescription:
        'Professional video editing for YouTube, viral Instagram Reels, corporate films, and events. DaVinci Resolve color grading & sound design in Baguiati, Kolkata.',
      h1: 'Cinematic Video Editing, Reels Production & Color Grading',
      canonical: 'https://posterscraft.com/video-editing',
      keywords:
        'video editing services Kolkata, YouTube video editor, reels editing agency, wedding video editing Kolkata, DaVinci Resolve grading',
      targetKeywords: ['video editing kolkata', 'reels editor kolkata', 'youtube video editing studio'],
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Services', item: 'https://posterscraft.com/services' },
        { name: 'Video Editing', item: 'https://posterscraft.com/video-editing' },
      ],
      faqs: [
        {
          question: 'What video editing software does PostersCraft use?',
          answer:
            'We primarily work with DaVinci Resolve Studio for cinematic color grading and Adobe Premiere Pro & After Effects for motion graphics.',
        },
      ],
    },
    'ad-creatives': {
      slug: 'ad-creatives',
      name: 'Ad Creatives Design',
      serviceTitle: 'Performance Ad Creatives Engineered for Maximum ROAS',
      category: 'Growth',
      startingPrice: '₹6,000',
      turnaround: '3 - 5 Days',
      title: 'High-Converting Ad Creatives Design | PostersCraft',
      metaTitle: 'Ad Creatives Design | High CTR Meta & Google Ads | PostersCraft',
      metaDescription:
        'Stop the scroll with high-CTR performance ad creatives. Static, carousel, and video ads engineered for maximum ROAS on Meta & Google. Starts at ₹6,000.',
      h1: 'Performance Ad Creatives Engineered for Maximum ROAS',
      canonical: 'https://posterscraft.com/ad-creatives',
      keywords:
        'ad creative design, Facebook ad design agency, high CTR banner ads, carousel ad designs, Meta ad creatives Kolkata',
      targetKeywords: ['ad creatives design', 'meta ads design kolkata', 'high ctr creatives'],
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Services', item: 'https://posterscraft.com/services' },
        { name: 'Ad Creatives', item: 'https://posterscraft.com/ad-creatives' },
      ],
      faqs: [
        {
          question: 'What ad formats are included in an ad creative package?',
          answer:
            'We provide 1:1 square feed, 9:16 vertical stories/reels, and 16:9 landscape display formats ready for Meta and Google Ads.',
        },
      ],
    },
    'branding': {
      slug: 'branding',
      name: 'Brand Identity & Design',
      serviceTitle: 'Strategic Brand Identity & Distinctive Visual Systems',
      category: 'Design',
      startingPrice: '₹18,000',
      turnaround: '1 - 3 Weeks',
      title: 'Brand Identity & Logo Design Systems | PostersCraft Studio',
      metaTitle: 'Brand Identity & Logo Design | PostersCraft Kolkata',
      metaDescription:
        'Memorable logo marks, cohesive color palettes, typography pairings, packaging design, and complete brand style guides crafted by PostersCraft studio in Kolkata.',
      h1: 'Strategic Brand Identity & Distinctive Visual Systems',
      canonical: 'https://posterscraft.com/branding',
      keywords:
        'logo design Kolkata, brand identity studio, corporate branding Kolkata, brand style guide design, visual identity designer',
      targetKeywords: ['brand identity design kolkata', 'logo design agency', 'corporate branding services'],
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Services', item: 'https://posterscraft.com/services' },
        { name: 'Branding', item: 'https://posterscraft.com/branding' },
      ],
      faqs: [
        {
          question: 'What deliverables are included in brand identity?',
          answer:
            'You receive primary & secondary logo marks, brand guidelines book, typography scale, color codes, stationery kit, and social media templates.',
        },
      ],
    },
    'social-campaigns': {
      slug: 'social-campaigns',
      name: 'Social Media Campaigns',
      serviceTitle: 'Strategic Social Media Management & Campaign Execution',
      category: 'Growth',
      startingPrice: '₹14,000/mo',
      turnaround: 'Monthly Retainer',
      title: 'Social Media Management & Strategy | PostersCraft Kolkata',
      metaTitle: 'Social Media Management & Campaigns | PostersCraft',
      metaDescription:
        'Build engaged communities on Instagram, LinkedIn, and Facebook. 30-day content calendars, viral short-form video production, and influencer outreach in Kolkata.',
      h1: 'Strategic Social Media Management & Campaign Execution',
      canonical: 'https://posterscraft.com/social-campaigns',
      keywords:
        'social media management Kolkata, Instagram growth agency, influencer marketing Kolkata, social media strategy, SMM services',
      targetKeywords: ['social media management kolkata', 'instagram marketing agency', 'content calendar creation'],
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Services', item: 'https://posterscraft.com/services' },
        { name: 'Social Campaigns', item: 'https://posterscraft.com/social-campaigns' },
      ],
      faqs: [
        {
          question: 'Do you create both visual graphics and video reels?',
          answer:
            'Yes! Our monthly social media management includes both static carousel designs and edited video reels with copywriting and hashtag research.',
        },
      ],
    },
    'event-management': {
      slug: 'event-management',
      name: 'Event Management & Production',
      serviceTitle: 'Turnkey Event Management, Technical Staging & Production',
      category: 'Operations',
      startingPrice: '₹25,000',
      turnaround: 'Turnkey Execution',
      title: 'Event Management Services in Kolkata | PostersCraft Studio',
      metaTitle: 'Corporate & Social Event Management | PostersCraft Kolkata',
      metaDescription:
        'Turnkey event planning and execution in Kolkata. Corporate conferences, product reveals, exhibitions, weddings, stage fabrication, and AV tech coordination.',
      h1: 'Turnkey Event Management, Technical Staging & Production',
      canonical: 'https://posterscraft.com/event-management',
      keywords:
        'event management Kolkata, corporate event planner, wedding event management Kolkata, stage fabrication Kolkata, AV rental Kolkata',
      targetKeywords: ['event management kolkata', 'corporate event organizers', 'stage production kolkata'],
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Services', item: 'https://posterscraft.com/services' },
        { name: 'Event Management', item: 'https://posterscraft.com/event-management' },
      ],
      faqs: [
        {
          question: 'Can you handle technical stage setup and AV rentals?',
          answer:
            'Yes, we provide full sound engineering, LED wall backdrops, stage lighting, multi-cam recording, and live streaming capabilities.',
        },
      ],
    },
    'studio-booking': {
      slug: 'studio-booking',
      name: 'Studio Booking & Rental',
      serviceTitle: 'Professional Studio Space Booking & Equipment Rental',
      category: 'Studio',
      startingPrice: '₹1,500/hr',
      turnaround: 'Instant Booking',
      title: 'Studio Space & Camera Rental in Baguiati | PostersCraft',
      metaTitle: 'Studio Space & Equipment Rental | PostersCraft Baguiati',
      metaDescription:
        'Book our 1,200 sq.ft. creative studio in Baguiati, Kolkata. Hourly and daily slots for photography, chroma shoots, podcast recording, and cinema gear rentals.',
      h1: 'Professional Studio Space Booking & Equipment Rental',
      canonical: 'https://posterscraft.com/studio-booking',
      keywords:
        'studio rent Baguiati, photo studio hire Kolkata, green screen studio rental, video shoot space Kolkata, camera equipment hire',
      targetKeywords: ['studio rent baguiati', 'photography studio kolkata', 'podcast studio rental'],
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Services', item: 'https://posterscraft.com/services' },
        { name: 'Studio Booking', item: 'https://posterscraft.com/studio-booking' },
      ],
      faqs: [
        {
          question: 'What equipment is provided in the Baguiati studio rental?',
          answer:
            'The studio rental includes professional Godox lighting kits, motorized background backdrops (chroma green, black, white), wireless mics, and AC makeup area.',
        },
      ],
    },
  },

  // Standard static pages
  routes: {
    [ROUTES.HOME]: {
      title: 'PostersCraft | Web Development Agency in Kolkata & Marketing Agency',
      metaTitle: 'PostersCraft | Web Development Agency in Kolkata & Marketing Agency',
      metaDescription:
        'PostersCraft is a leading web development agency in Kolkata and full-service marketing agency in Kolkata. Expert web development, mobile apps, and growth marketing.',
      h1: 'Web Development Agency in Kolkata & Results-Driven Marketing Agency in Kolkata',
      canonical: 'https://posterscraft.com/',
      keywords:
        'web development agency in kolkata, marketing agency in kolkata, marketing agency, web development, custom web development, digital marketing agency, React developer Kolkata',
      targetKeywords: [
        'web development agency in kolkata',
        'marketing agency in kolkata',
        'marketing agency',
        'web development',
      ],
      schemaType: 'WebSite',
      breadcrumbs: [{ name: 'Home', item: 'https://posterscraft.com/' }],
    },
    [ROUTES.ABOUT]: {
      title: 'About PostersCraft | Web Development Agency in Kolkata & Marketing Agency',
      metaTitle: 'About PostersCraft | Web Development Agency & Marketing Agency',
      metaDescription:
        'Discover PostersCraft: leading web development agency in Kolkata and full-service marketing agency since 2019. We engineer custom web development and growth.',
      h1: 'Leading Web Development Agency in Kolkata & Full-Service Marketing Agency',
      canonical: 'https://posterscraft.com/about',
      keywords:
        'web development agency in kolkata, marketing agency in kolkata, marketing agency, web development, digital agency Kolkata, creative agency Madhyamgram',
      targetKeywords: [
        'web development agency in kolkata',
        'marketing agency in kolkata',
        'marketing agency',
        'web development',
      ],
      schemaType: 'AboutPage',
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'About', item: 'https://posterscraft.com/about' },
      ],
    },
    [ROUTES.SERVICES]: {
      title: 'Services | Web Development Agency in Kolkata & Marketing Agency | PostersCraft',
      metaTitle: 'Services | Web Development Agency & Marketing Agency in Kolkata',
      metaDescription:
        'Explore PostersCraft: top web development agency in Kolkata and premier marketing agency in Kolkata. Custom web development, mobile apps, SEO, and growth marketing.',
      h1: 'Web Development Agency & Full-Service Marketing Agency Services in Kolkata',
      canonical: 'https://posterscraft.com/services',
      keywords:
        'web development agency in kolkata, marketing agency in kolkata, marketing agency, web development, digital marketing agency Kolkata',
      targetKeywords: [
        'web development agency in kolkata',
        'marketing agency in kolkata',
        'marketing agency',
        'web development',
      ],
      schemaType: 'CollectionPage',
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Services', item: 'https://posterscraft.com/services' },
      ],
    },
    [ROUTES.PRODUCTS]: {
      title: 'Digital Products & Developer Tools | PostersCraft Studio',
      metaTitle: 'In-House Products & Developer Tools | PostersCraft',
      metaDescription:
        'Explore PostersCraft in-house software products, developer tools, and creator utilities, including PostersCraft QR Generator, Repo Readme Bot, FaviGenerator, and Lumina Studio OS.',
      h1: 'PostersCraft Products & Capabilities',
      canonical: 'https://posterscraft.com/products',
      keywords:
        'PostersCraft products, developer tools, PostersCraft QR Generator, QR code generator, FaviGenerator, favicon generator, Repo Readme Bot, Lumina Studio OS, software tools Kolkata, AI tools',
      schemaType: 'CollectionPage',
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Products', item: 'https://posterscraft.com/products' },
      ],
    },
    [ROUTES.STUDIO]: {
      title: 'Production Studio & Video Editing Suite Kolkata | PostersCraft',
      metaTitle: 'Our Studio | Video Editing & Production House | PostersCraft',
      metaDescription:
        'Visit PostersCraft state-of-the-art creative studio in Baguiati, Kolkata. 1,200 sq.ft. space equipped with 4K camera gear, professional lighting, and DaVinci Resolve grading suites.',
      h1: '1,200 Sq. Ft. Creative Studio & Post-Production House',
      canonical: 'https://posterscraft.com/studio',
      keywords:
        'video editing studio Kolkata, production studio Baguiati, chroma studio rent Kolkata, podcast recording Kolkata',
      schemaType: 'Organization',
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Studio', item: 'https://posterscraft.com/studio' },
      ],
    },
    [ROUTES.PORTFOLIO]: {
      title: 'Portfolio & Client Work | Web, Mobile & Video | PostersCraft',
      metaTitle: 'Portfolio | Web Development, Apps & Creative Work | PostersCraft',
      metaDescription:
        'Browse our track record of 50+ websites, mobile apps, viral video campaigns, and brand identities delivered for clients across India, UAE, and global markets.',
      h1: 'Selected Works, Engineered Systems & Creative Productions',
      canonical: 'https://posterscraft.com/portfolio',
      keywords:
        'PostersCraft portfolio, web design portfolio Kolkata, video editing portfolio, app projects',
      schemaType: 'CollectionPage',
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Portfolio', item: 'https://posterscraft.com/portfolio' },
      ],
    },
    [ROUTES.CLIENTS]: {
      title: 'Our Clients & Partners | 100+ Trusted Brands | PostersCraft',
      metaTitle: 'Our Clients | Trusted by 100+ Businesses | PostersCraft',
      metaDescription:
        'Trusted by 100+ ambitious businesses across e-commerce, real estate, travel, technology, and entertainment. See our authentic client partnerships.',
      h1: 'Trusted by 100+ Leading Brands & Growing Businesses',
      canonical: 'https://posterscraft.com/clients',
      keywords:
        'PostersCraft clients, client reviews, client testimonials, businesses trusted PostersCraft',
      schemaType: 'CollectionPage',
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Clients', item: 'https://posterscraft.com/clients' },
      ],
    },
    [ROUTES.CONTACT]: {
      title: 'Contact Us | Start Your Project Brief | PostersCraft Kolkata',
      metaTitle: 'Contact PostersCraft | Web & App Development Inquiries',
      metaDescription:
        'Get in touch with PostersCraft for web development, app development, video editing, and SEO marketing. Call +91 8981104129 or submit your project brief online.',
      h1: 'Let’s Build Something Exceptional Together',
      canonical: 'https://posterscraft.com/contact',
      keywords:
        'contact PostersCraft, hire web developer Kolkata, digital agency phone number, Madhyamgram digital studio',
      schemaType: 'ContactPage',
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Contact', item: 'https://posterscraft.com/contact' },
      ],
    },
    [ROUTES.CASE_STUDIES]: {
      title: 'Client Case Studies & Growth Outcomes | PostersCraft',
      metaTitle: 'Case Studies | Real Strategy & Measurable Results | PostersCraft',
      metaDescription:
        'Deep dives into our most impactful web engineering, SEO campaigns, and video production projects with before/after metrics and proven ROI.',
      h1: 'In-Depth Case Studies & Measurable Digital ROI',
      canonical: 'https://posterscraft.com/case-studies',
      keywords:
        'case studies digital marketing, web development case studies, SEO results Kolkata',
      schemaType: 'CollectionPage',
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Case Studies', item: 'https://posterscraft.com/case-studies' },
      ],
    },
    [ROUTES.BLOG]: {
      title: 'Engineering & Marketing Blog | Tutorials & Insights | PostersCraft',
      metaTitle: 'Engineering & Marketing Blog | PostersCraft Studio',
      metaDescription:
        'Expert tutorials, performance guides, design systems, and digital marketing strategies written by the senior engineers and creators at PostersCraft.',
      h1: 'Technical Insights, Engineering Practices & Creative Strategies',
      canonical: 'https://posterscraft.com/blog',
      keywords:
        'web dev blog, SEO tutorial Kolkata, video editing tips, tech insights PostersCraft',
      schemaType: 'CollectionPage',
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Blog', item: 'https://posterscraft.com/blog' },
      ],
    },
    [ROUTES.PRICING]: {
      title: 'Transparent Pricing & Project Packages | PostersCraft',
      metaTitle: 'Pricing Plans | Web Development, SEO & Video Editing | PostersCraft',
      metaDescription:
        'Clear, transparent pricing for website development, mobile apps, SEO marketing, brand identity, and video editing. No hidden fees, milestone-based payments.',
      h1: 'Transparent, Value-Driven Investment Packages',
      canonical: 'https://posterscraft.com/pricing',
      keywords:
        'web development pricing Kolkata, app development cost India, video editing rates, SEO package pricing',
      schemaType: 'CollectionPage',
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Pricing', item: 'https://posterscraft.com/pricing' },
      ],
    },
    [ROUTES.FAQ]: {
      title: 'Frequently Asked Questions (FAQ) | PostersCraft Studio',
      metaTitle: 'FAQ | Common Questions Answered | PostersCraft',
      metaDescription:
        'Find answers to common questions regarding PostersCraft project timelines, contract terms, technical stack, intellectual property rights, and payment milestones.',
      h1: 'Frequently Asked Questions & Studio Guidelines',
      canonical: 'https://posterscraft.com/faq',
      keywords:
        'PostersCraft FAQ, web agency questions, revision policy, payment terms digital agency',
      schemaType: 'FAQPage',
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'FAQ', item: 'https://posterscraft.com/faq' },
      ],
    },
    [ROUTES.LOCATIONS]: {
      title: 'Digital Marketing, Web & App Development Across India | PostersCraft Locations',
      metaTitle: 'Service Locations & Hubs in West Bengal & India | PostersCraft',
      metaDescription:
        'Browse PostersCraft digital marketing agency, website development company, and mobile app development hubs across 20 West Bengal cities and 30 Indian states.',
      h1: 'Digital Marketing, Web & App Development Across India',
      canonical: 'https://posterscraft.com/locations',
      keywords:
        'best digital marketing agency in Kolkata, website development company Kolkata, app development West Bengal, digital marketing agency near me, web development India',
      targetKeywords: [
        'digital marketing agency',
        'web development company',
        'app development company',
        'west bengal',
      ],
      schemaType: 'CollectionPage',
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Locations', item: 'https://posterscraft.com/locations' },
      ],
    },
    [ROUTES.PRIVACY]: {
      title: 'Privacy Policy & Data Security | PostersCraft Studio',
      metaTitle: 'Privacy Policy & Data Protocols | PostersCraft Studio',
      metaDescription:
        'Read PostersCraft privacy policy regarding client data handling, confidentiality protocols, and web analytics for our digital studio and production services.',
      h1: 'PostersCraft Privacy Policy & Data Protocols',
      canonical: 'https://posterscraft.com/privacy-policy',
      keywords:
        'privacy policy PostersCraft, data privacy digital studio, client confidentiality Kolkata, web development privacy',
      schemaType: 'WebPage',
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Privacy Policy', item: 'https://posterscraft.com/privacy-policy' },
      ],
    },
    [ROUTES.TERMS]: {
      title: 'Terms of Service & Collaboration | PostersCraft Studio',
      metaTitle: 'Terms of Service & Project Terms | PostersCraft Studio',
      metaDescription:
        'Understand PostersCraft terms of service, intellectual property ownership, milestone agreements, and client collaboration guidelines for all studio projects.',
      h1: 'Terms of Service & Project Collaboration Guidelines',
      canonical: 'https://posterscraft.com/terms',
      keywords:
        'terms of service PostersCraft, digital studio contract terms, IP ownership web development, client terms Kolkata',
      schemaType: 'WebPage',
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Terms of Service', item: 'https://posterscraft.com/terms' },
      ],
    },
    [ROUTES.REFUND]: {
      title: 'Refund & Cancellation Policy | PostersCraft Studio',
      metaTitle: 'Refund & Cancellation Policy | PostersCraft Studio',
      metaDescription:
        'Learn about PostersCraft project deposit refunds, milestone cancellation terms, and Baguiati studio space rental booking cancellation policies.',
      h1: 'Refund Policy & Studio Booking Cancellation Terms',
      canonical: 'https://posterscraft.com/refund-policy',
      keywords:
        'refund policy PostersCraft, cancellation policy studio booking, deposit refund terms Kolkata, studio rental refund',
      schemaType: 'WebPage',
      breadcrumbs: [
        { name: 'Home', item: 'https://posterscraft.com/' },
        { name: 'Refund Policy', item: 'https://posterscraft.com/refund-policy' },
      ],
    },
  },

  crawlabilityRules: {
    minTitleLength: 25,
    maxTitleLength: 68,
    minDescLength: 60,
    maxDescLength: 165,
    requireCanonical: true,
    requireRobots: true,
    requireSchema: true,
  },
};

/**
 * Builds the comprehensive Route SEO Map for use by router, SEO audit, and legacy hooks.
 * Automatically enriches both direct paths (e.g. /web-development) and nested paths (/services/web-development).
 */
export const buildSeoRouteMap = (): Record<string, RouteSeoConfig> => {
  const map: Record<string, RouteSeoConfig> = { ...seoConfig.routes };

  // Map each service into the route map
  Object.values(seoConfig.services).forEach((service) => {
    const routeConfig: RouteSeoConfig = {
      title: service.title || `${service.name} Services | PostersCraft`,
      metaTitle: service.metaTitle || `${service.name} | PostersCraft Kolkata`,
      metaDescription:
        service.metaDescription ||
        `${service.name} services starting at ${service.startingPrice} by PostersCraft Kolkata.`,
      h1: service.h1,
      canonical: service.canonical,
      keywords: service.keywords,
      targetKeywords: service.targetKeywords || [],
      schemaType: 'Service',
      breadcrumbs: service.breadcrumbs,
      serviceSlug: service.slug,
      robots: seoConfig.site.robots,
      googlebot: seoConfig.site.googlebot,
    };

    // Direct service route: e.g. /web-development
    map[`/${service.slug}`] = routeConfig;

    // Nested service route: e.g. /services/web-development
    map[`/services/${service.slug}`] = {
      ...routeConfig,
      // Canonical stays pointing to primary canonical URL to prevent duplicate content
      canonical: service.canonical,
    };
  });

  // Legal route aliases
  if (map[ROUTES.PRIVACY]) {
    map['/privacy'] = map[ROUTES.PRIVACY];
  }
  if (map[ROUTES.TERMS]) {
    map['/terms-of-service'] = map[ROUTES.TERMS];
    map['/terms-and-conditions'] = map[ROUTES.TERMS];
    map['/tos'] = map[ROUTES.TERMS];
  }
  if (map[ROUTES.REFUND]) {
    map['/refund'] = map[ROUTES.REFUND];
  }

  return map;
};

/**
 * Backwards-compatible seoRouteMap export for existing consumers
 */
export const seoRouteMap: Record<string, RouteSeoConfig> = buildSeoRouteMap();
