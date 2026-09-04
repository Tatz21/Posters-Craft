export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  badge?: string;
  fileType?: string;
  category?: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  iconName: string;
  turnaround: string;
  startingPrice: string;
  heroBadge: string;
  fileTab: string;
  deliverables: string[];
  offerings: {
    title: string;
    description: string;
    iconName?: string;
    details?: string[];
  }[];
  techStack: string[];
  processSteps: {
    step: string;
    title: string;
    description: string;
  }[];
  pricingTiers?: {
    name: string;
    price: string;
    period?: string;
    popular?: boolean;
    description: string;
    features: string[];
  }[];
  stats?: {
    value: string;
    label: string;
  }[];
  faqs?: {
    question: string;
    answer: string;
  }[];
}

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  category: 'Web Development' | 'Mobile Apps' | 'Video & Reels' | 'Branding & Design' | 'Marketing & SEO';
  description: string;
  deliverables: string[];
  tags: string[];
  url?: string;
  stats?: {
    metric: string;
    label: string;
  };
  featured?: boolean;
  aspect?: string;
  colorGradient: string;
}

export interface ClientItem {
  name: string;
  website: string;
  industry: string;
  services: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
    rating: number;
  };
  metrics?: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  client: string;
  industry: string;
  timeline: string;
  challenge: string;
  strategy: string;
  solution: string;
  deliverables: string[];
  results: {
    metric: string;
    label: string;
  }[];
  techStack: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: {
    name: string;
    role: string;
  };
  publishedDate: string;
  readTime: string;
  tags: string[];
  content: string[];
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface PricingPlan {
  id: string;
  serviceCategory: string;
  name: string;
  price: string;
  period?: string;
  popular?: boolean;
  description: string;
  features: string[];
  turnaround: string;
  ctaText: string;
}

export interface BreadcrumbItem {
  name: string;
  item: string;
}

export interface ProjectBriefInput {
  projectType: string;
  budget: string;
  timeline: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
}
