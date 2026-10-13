/**
 * Master Keyword & Location Taxonomy for PostersCraft
 * Encompassing Kolkata, West Bengal Cities, Indian States, and National Search Terminology.
 */

export interface LocationData {
  slug: string;
  name: string;
  type: 'city' | 'state';
  state: string;
  description: string;
  metaDescription: string;
  primaryFocus: string;
  distanceFromStudio?: string;
  landmarks?: string[];
  keywords: string[];
  services: {
    digitalMarketingAgency: string;
    digitalMarketingCompany: string;
    seoCompany: string;
    websiteDevelopmentCompany: string;
    webDevelopmentAgency: string;
    appDevelopmentCompany: string;
    mobileAppDevelopmentAgency: string;
    ecommerceDevelopmentCompany: string;
  };
  faqs: { question: string; answer: string }[];
}

export const KOLKATA_MARKETING_KEYWORDS = {
  primary: [
    'best marketing agency in Kolkata',
    'best digital marketing agency in Kolkata',
    'best digital marketing company in Kolkata',
    'digital marketing agency Kolkata',
    'digital marketing company Kolkata',
    'marketing agency in Kolkata',
    'marketing company in Kolkata',
    'online marketing agency Kolkata',
    'internet marketing agency Kolkata',
    'digital marketing services Kolkata',
    'digital marketing company near me',
    'marketing agency near me',
    'top digital marketing agency Kolkata',
    'leading digital marketing company Kolkata',
    'professional digital marketing agency Kolkata',
    'affordable digital marketing agency Kolkata',
    'affordable digital marketing company Kolkata',
    'full service digital marketing agency Kolkata',
    'performance marketing agency Kolkata',
    'growth marketing agency Kolkata',
    'digital marketing consultant Kolkata',
    'digital marketing experts Kolkata',
  ],
  seo: [
    'best SEO company in Kolkata',
    'best SEO agency in Kolkata',
    'SEO company Kolkata',
    'SEO agency Kolkata',
    'SEO services Kolkata',
    'local SEO company Kolkata',
    'local SEO agency Kolkata',
    'affordable SEO company Kolkata',
    'professional SEO agency Kolkata',
    'SEO consultant Kolkata',
    'SEO experts Kolkata',
    'technical SEO agency Kolkata',
    'ecommerce SEO agency Kolkata',
  ],
  socialMedia: [
    'social media marketing agency Kolkata',
    'social media marketing company Kolkata',
    'social media agency Kolkata',
    'Instagram marketing agency Kolkata',
    'Facebook marketing agency Kolkata',
    'social media management company Kolkata',
    'influencer marketing agency Kolkata',
    'content marketing agency Kolkata',
  ],
  paidAdvertising: [
    'Google Ads agency Kolkata',
    'Google Ads company Kolkata',
    'PPC agency Kolkata',
    'PPC company Kolkata',
    'Meta Ads agency Kolkata',
    'Facebook Ads agency Kolkata',
    'performance marketing company Kolkata',
    'paid advertising agency Kolkata',
  ],
};

export const KOLKATA_WEB_DEV_KEYWORDS = {
  main: [
    'best website development agency in Kolkata',
    'best website development company in Kolkata',
    'best web development company in Kolkata',
    'best web development agency in Kolkata',
    'website development company Kolkata',
    'website development agency Kolkata',
    'web development company Kolkata',
    'web development agency Kolkata',
    'website design company Kolkata',
    'website design agency Kolkata',
    'web design company Kolkata',
    'web design agency Kolkata',
    'website developer Kolkata',
    'web developer Kolkata',
    'professional website development Kolkata',
    'affordable website development Kolkata',
    'website development services Kolkata',
    'custom website development Kolkata',
    'custom web development Kolkata',
    'corporate website development Kolkata',
  ],
  ecommerce: [
    'ecommerce website development company Kolkata',
    'ecommerce website development agency Kolkata',
    'ecommerce web development Kolkata',
    'ecommerce website designer Kolkata',
    'online store development company Kolkata',
    'Shopify development company Kolkata',
    'Shopify website developer Kolkata',
    'WooCommerce development company Kolkata',
    'WooCommerce developer Kolkata',
    'Magento development company Kolkata',
  ],
  techSpecific: [
    'React development company Kolkata',
    'React website development Kolkata',
    'Next.js development company Kolkata',
    'Node.js development company Kolkata',
    'Laravel development company Kolkata',
    'PHP development company Kolkata',
    'WordPress development company Kolkata',
    'WordPress website design Kolkata',
    'custom software development company Kolkata',
  ],
};

export const KOLKATA_APP_DEV_KEYWORDS = {
  primary: [
    'best app development agency in Kolkata',
    'best app development company in Kolkata',
    'mobile app development company Kolkata',
    'mobile app development agency Kolkata',
    'app development company Kolkata',
    'app development agency Kolkata',
    'mobile application development Kolkata',
    'app developers Kolkata',
    'mobile app developers Kolkata',
    'professional app development company Kolkata',
    'affordable app development company Kolkata',
    'custom app development Kolkata',
    'application development company Kolkata',
  ],
  android: [
    'Android app development company Kolkata',
    'Android app development agency Kolkata',
    'Android app developers Kolkata',
    'Android application development Kolkata',
  ],
  ios: [
    'iOS app development company Kolkata',
    'iOS app development agency Kolkata',
    'iPhone app development company Kolkata',
    'iOS developers Kolkata',
  ],
  crossPlatform: [
    'Flutter app development company Kolkata',
    'Flutter app developers Kolkata',
    'React Native app development company Kolkata',
    'React Native developers Kolkata',
    'cross platform app development Kolkata',
  ],
  specialized: [
    'ecommerce app development Kolkata',
    'fintech app development Kolkata',
    'healthcare app development Kolkata',
    'education app development Kolkata',
    'food delivery app development Kolkata',
    'taxi app development Kolkata',
    'booking app development Kolkata',
    'CRM development company Kolkata',
    'SaaS development company Kolkata',
  ],
};

export const WEST_BENGAL_KEYWORDS = {
  marketing: [
    'best marketing agency in West Bengal',
    'best digital marketing agency in West Bengal',
    'digital marketing company West Bengal',
    'digital marketing agency West Bengal',
    'SEO company West Bengal',
    'SEO agency West Bengal',
    'social media marketing agency West Bengal',
    'performance marketing agency West Bengal',
    'Google Ads agency West Bengal',
  ],
  website: [
    'best website development company in West Bengal',
    'best web development company in West Bengal',
    'website development agency West Bengal',
    'web development agency West Bengal',
    'website design company West Bengal',
    'ecommerce website development West Bengal',
    'custom website development West Bengal',
  ],
  app: [
    'best app development company in West Bengal',
    'best mobile app development company West Bengal',
    'app development agency West Bengal',
    'mobile app developers West Bengal',
    'Android app development company West Bengal',
    'iOS app development company West Bengal',
    'Flutter app development company West Bengal',
  ],
};

export const ALL_INDIA_KEYWORDS = {
  marketing: [
    'best marketing agency in India',
    'best digital marketing agency in India',
    'best digital marketing company in India',
    'digital marketing agency India',
    'digital marketing company India',
    'top digital marketing agency India',
    'leading digital marketing company India',
    'digital marketing services India',
    'online marketing agency India',
    'internet marketing company India',
    'performance marketing agency India',
    'growth marketing agency India',
    'SEO agency India',
    'SEO company India',
    'social media marketing agency India',
    'Google Ads agency India',
    'PPC agency India',
    'content marketing agency India',
    'influencer marketing agency India',
    'branding agency India',
    'full service digital marketing agency India',
  ],
  website: [
    'best website development company in India',
    'best website development agency in India',
    'best web development company in India',
    'best web development agency in India',
    'website development company India',
    'website development agency India',
    'web development company India',
    'web development agency India',
    'website design company India',
    'website design agency India',
    'custom web development company India',
    'custom website development India',
    'ecommerce website development company India',
    'ecommerce web development company India',
    'Shopify development company India',
    'WooCommerce development company India',
    'WordPress development company India',
    'React development company India',
    'Next.js development company India',
    'Laravel development company India',
    'Node.js development company India',
  ],
  app: [
    'best app development company in India',
    'best app development agency in India',
    'best mobile app development company in India',
    'mobile app development agency India',
    'mobile app developers India',
    'app developers India',
    'application development company India',
    'custom app development company India',
    'Android app development company India',
    'iOS app development company India',
    'Flutter app development company India',
    'Flutter app developers India',
    'React Native app development company India',
    'cross platform app development India',
    'ecommerce app development company India',
    'SaaS app development company India',
    'fintech app development company India',
    'healthcare app development company India',
    'education app development company India',
  ],
};

export const WEST_BENGAL_CITY_NAMES = [
  'Kolkata',
  'Howrah',
  'Siliguri',
  'Durgapur',
  'Asansol',
  'Bidhannagar',
  'New Town',
  'Rajarhat',
  'Kharagpur',
  'Bardhaman',
  'Berhampore',
  'Malda',
  'Haldia',
  'Darjeeling',
  'Jalpaiguri',
  'Chandannagar',
  'Serampore',
  'Hooghly',
  'Barasat',
  'Kalyani',
] as const;

export const INDIAN_STATE_NAMES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Delhi',
  'Jammu and Kashmir',
] as const;

export const generateCityData = (city: string): LocationData => {
  const slug = city.toLowerCase().replace(/\s+/g, '-');
  return {
    slug,
    name: city,
    type: 'city',
    state: 'West Bengal',
    description: `PostersCraft is the leading digital marketing agency, website development company, and mobile app engineering studio serving businesses in ${city}, West Bengal.`,
    metaDescription: `Looking for the best digital marketing agency in ${city}? PostersCraft delivers high-converting SEO, custom web development, mobile apps, and ecommerce solutions.`,
    primaryFocus: 'Digital Marketing, Custom Web & Mobile App Engineering',
    services: {
      digitalMarketingAgency: `Best Digital Marketing Agency in ${city}`,
      digitalMarketingCompany: `Digital Marketing Company in ${city}`,
      seoCompany: `SEO Company in ${city}`,
      websiteDevelopmentCompany: `Website Development Company in ${city}`,
      webDevelopmentAgency: `Web Development Agency in ${city}`,
      appDevelopmentCompany: `App Development Company in ${city}`,
      mobileAppDevelopmentAgency: `Mobile App Development Agency in ${city}`,
      ecommerceDevelopmentCompany: `Ecommerce Development Company in ${city}`,
    },
    keywords: [
      `Best Digital Marketing Agency in ${city}`,
      `Digital Marketing Company in ${city}`,
      `SEO Company in ${city}`,
      `Website Development Company in ${city}`,
      `Web Development Agency in ${city}`,
      `App Development Company in ${city}`,
      `Mobile App Development Agency in ${city}`,
      `Ecommerce Development Company in ${city}`,
      `web designer ${city}`,
      `SEO services ${city}`,
      `Flutter app developers ${city}`,
      `Shopify developer ${city}`,
    ],
    faqs: [
      {
        question: `Why is PostersCraft the best digital marketing agency in ${city}?`,
        answer: `PostersCraft combines data-driven performance marketing (over ₹70L+ ad spend managed) with technical SEO, custom creative production, and transparent reporting tailored for businesses in ${city}.`,
      },
      {
        question: `How does your website development company serve clients in ${city}?`,
        answer: `We develop lightning-fast, custom websites using React, Next.js, and WordPress with sub-second loading speed, full mobile responsiveness, 100% source code ownership, and dedicated client support.`,
      },
      {
        question: `Can you build mobile apps for iOS and Android in ${city}?`,
        answer: `Yes, our mobile app development agency builds cross-platform Flutter and React Native applications, as well as native iOS and Android apps with secure cloud backends.`,
      },
      {
        question: `How do I start a project with PostersCraft in ${city}?`,
        answer: `You can submit a project brief through our online portal, chat with our engineering leads directly on WhatsApp (+91 8981104129), or schedule an in-person session at our Baguiati production studio.`,
      },
    ],
  };
};

export const generateStateData = (state: string): LocationData => {
  const slug = state.toLowerCase().replace(/\s+/g, '-');
  return {
    slug,
    name: state,
    type: 'state',
    state,
    description: `PostersCraft is a premier digital engineering and performance marketing studio delivering enterprise web development, mobile apps, and SEO solutions across ${state}, India.`,
    metaDescription: `Best digital marketing agency, website development company, and app development company in ${state}. Discover high-performance engineering & growth marketing with PostersCraft.`,
    primaryFocus: 'Enterprise Digital Marketing, Custom Software & App Engineering',
    services: {
      digitalMarketingAgency: `Best Digital Marketing Agency in ${state}`,
      digitalMarketingCompany: `Digital Marketing Company in ${state}`,
      seoCompany: `SEO Agency & Company in ${state}`,
      websiteDevelopmentCompany: `Best Website Development Company in ${state}`,
      webDevelopmentAgency: `Web Development Agency in ${state}`,
      appDevelopmentCompany: `Best App Development Company in ${state}`,
      mobileAppDevelopmentAgency: `Mobile App Development Agency in ${state}`,
      ecommerceDevelopmentCompany: `Ecommerce Website & App Development in ${state}`,
    },
    keywords: [
      `best digital marketing agency in ${state}`,
      `best website development company in ${state}`,
      `best app development company in ${state}`,
      `digital marketing company ${state}`,
      `web development agency ${state}`,
      `mobile app developers ${state}`,
      `SEO company ${state}`,
      `software development ${state}`,
    ],
    faqs: [
      {
        question: `How does PostersCraft deliver digital marketing and web development services in ${state}?`,
        answer: `PostersCraft operates with an agile remote and on-ground deployment model, servicing high-growth startups and established enterprises across ${state} with dedicated project leads and daily progress tracking.`,
      },
      {
        question: `What technologies do your web and app developers in ${state} use?`,
        answer: `Our engineering stack includes React, Next.js, TypeScript, Node.js, Flutter, React Native, Python, PostgreSQL, and AWS/Cloudflare edge architectures.`,
      },
    ],
  };
};

// Pre-generated map of 20 West Bengal cities
export const WEST_BENGAL_LOCATIONS: Record<string, LocationData> = WEST_BENGAL_CITY_NAMES.reduce(
  (acc, city) => {
    const data = generateCityData(city);
    acc[data.slug] = data;
    return acc;
  },
  {} as Record<string, LocationData>
);

// High-priority local landing profile for Barasat (Targeting GSC query: "digital marketing agency in barasat")
if (WEST_BENGAL_LOCATIONS['barasat']) {
  WEST_BENGAL_LOCATIONS['barasat'] = {
    ...WEST_BENGAL_LOCATIONS['barasat'],
    description:
      'PostersCraft is the leading digital marketing agency in Barasat and premier website development company in Barasat, North 24 Parganas. Located adjacent to Barasat in Madhyamgram & VIP Road, we scale businesses with high-converting Google Ads, Meta campaigns, technical SEO, and custom web engineering.',
    metaDescription:
      'Best digital marketing agency in Barasat & website development company in Barasat. High-ROI SEO, Google Ads, Meta campaigns, and React web apps by PostersCraft.',
    services: {
      digitalMarketingAgency: 'Best Digital Marketing Agency in Barasat',
      digitalMarketingCompany: 'Digital Marketing Company in Barasat',
      seoCompany: 'Top SEO Company in Barasat & North 24 Parganas',
      websiteDevelopmentCompany: 'Best Website Development Company in Barasat',
      webDevelopmentAgency: 'Web Development Agency in Barasat',
      appDevelopmentCompany: 'Mobile App Development Company in Barasat',
      mobileAppDevelopmentAgency: 'App Development Agency in Barasat',
      ecommerceDevelopmentCompany: 'Ecommerce Web & App Development in Barasat',
    },
    keywords: [
      'digital marketing agency in barasat',
      'best digital marketing agency in barasat',
      'digital marketing company in barasat',
      'digital marketing in barasat',
      'seo agency in barasat',
      'website development company in barasat',
      'web development agency in barasat',
      'social media marketing in barasat',
      'google ads agency barasat',
      'web designer in barasat',
      'app development company in barasat',
      'Champadali Barasat marketing agency',
      'Colony More Barasat web development',
    ],
  };
}

// Pre-generated map of 30 Indian states & UTs
export const INDIAN_STATE_LOCATIONS: Record<string, LocationData> = INDIAN_STATE_NAMES.reduce(
  (acc, state) => {
    const data = generateStateData(state);
    acc[data.slug] = data;
    return acc;
  },
  {} as Record<string, LocationData>
);

export const ALL_LOCATIONS = {
  ...WEST_BENGAL_LOCATIONS,
  ...INDIAN_STATE_LOCATIONS,
};

export const getLocationBySlug = (slug: string): LocationData | undefined => {
  const normalized = slug.toLowerCase().trim();
  return ALL_LOCATIONS[normalized];
};
