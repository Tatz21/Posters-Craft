import { NavItem } from '../types';
import { ROUTES } from '../lib/links';

export const mainNavItems: NavItem[] = [
  { label: 'Home', href: ROUTES.HOME },
  { label: 'Services', href: ROUTES.SERVICES },
  { label: 'Products', href: ROUTES.PRODUCTS },
  { label: 'Studio', href: ROUTES.STUDIO },
  { label: 'Portfolio', href: ROUTES.PORTFOLIO },
  { label: 'Clients', href: ROUTES.CLIENTS },
  { label: 'Pricing', href: ROUTES.PRICING },
  { label: 'About', href: ROUTES.ABOUT },
  { label: 'Contact', href: ROUTES.CONTACT },
];

export const sidebarStructure = [
  {
    group: 'WORKSPACE',
    items: [
      { label: 'home.tsx', href: ROUTES.HOME, fileType: 'tsx', icon: 'Code2' },
      { label: 'products.ai', href: ROUTES.PRODUCTS, fileType: 'ai', icon: 'Cpu' },
      { label: 'services.xml', href: ROUTES.SERVICES, fileType: 'xml', icon: 'FolderTree' },
      { label: 'studio.tsx', href: ROUTES.STUDIO, fileType: 'tsx', icon: 'Video' },
      { label: 'portfolio.md', href: ROUTES.PORTFOLIO, fileType: 'md', icon: 'Layers' },
      { label: 'clients.yaml', href: ROUTES.CLIENTS, fileType: 'yaml', icon: 'Users' },
      { label: 'pricing.json', href: ROUTES.PRICING, fileType: 'json', icon: 'IndianRupee' },
    ],
  },
  {
    group: 'SERVICES',
    items: [
      { label: 'web-dev.ts', href: ROUTES.WEB_DEV, fileType: 'ts', icon: 'Globe' },
      { label: 'mobile-app.kt', href: ROUTES.MOBILE_DEV, fileType: 'kt', icon: 'Smartphone' },
      { label: 'seo-marketing.sql', href: ROUTES.SEO_MARKETING, fileType: 'sql', icon: 'TrendingUp' },
      { label: 'creative-prod.fig', href: ROUTES.CREATIVE_PRODUCTION, fileType: 'fig', icon: 'Palette' },
      { label: 'video-editing.prproj', href: ROUTES.VIDEO_EDITING, fileType: 'prproj', icon: 'Clapperboard' },
      { label: 'ad-creatives.meta', href: ROUTES.AD_CREATIVES, fileType: 'meta', icon: 'Sparkles' },
      { label: 'branding.svg', href: ROUTES.BRANDING, fileType: 'svg', icon: 'Shapes' },
      { label: 'social-campaigns.feed', href: ROUTES.SOCIAL_CAMPAIGNS, fileType: 'feed', icon: 'Share2' },
      { label: 'event-management.cal', href: ROUTES.EVENT_MANAGEMENT, fileType: 'cal', icon: 'Calendar' },
      { label: 'studio-booking.slot', href: ROUTES.STUDIO_BOOKING, fileType: 'slot', icon: 'Camera' },
    ],
  },
  {
    group: 'COMPANY & INSIGHTS',
    items: [
      { label: 'about.mdx', href: ROUTES.ABOUT, fileType: 'mdx', icon: 'Info' },
      { label: 'case-studies.log', href: ROUTES.CASE_STUDIES, fileType: 'log', icon: 'FileText' },
      { label: 'blog.rss', href: ROUTES.BLOG, fileType: 'rss', icon: 'BookOpen' },
      { label: 'locations.geo', href: ROUTES.LOCATIONS, fileType: 'geo', icon: 'MapPin' },
      { label: 'faq.txt', href: ROUTES.FAQ, fileType: 'txt', icon: 'HelpCircle' },
      { label: 'contact.sh', href: ROUTES.CONTACT, fileType: 'sh', icon: 'Mail' },
    ],
  },
];

export const mobileNavItems: NavItem[] = [
  { label: 'Home', href: ROUTES.HOME, icon: 'Home' },
  { label: 'Services', href: ROUTES.SERVICES, icon: 'Grid' },
  { label: 'Studio', href: ROUTES.STUDIO, icon: 'Video' },
  { label: 'Portfolio', href: ROUTES.PORTFOLIO, icon: 'Briefcase' },
  { label: 'Clients', href: ROUTES.CLIENTS, icon: 'Users' },
  { label: 'Pricing', href: ROUTES.PRICING, icon: 'Tag' },
  { label: 'Contact', href: ROUTES.CONTACT, icon: 'MessageSquare' },
];

export const footerSections = {
  services: [
    { label: 'Web Development', href: ROUTES.WEB_DEV },
    { label: 'Mobile App Development', href: ROUTES.MOBILE_DEV },
    { label: 'SEO & Growth Marketing', href: ROUTES.SEO_MARKETING },
    { label: 'Video & Reels Editing', href: ROUTES.VIDEO_EDITING },
    { label: 'Creative Production', href: ROUTES.CREATIVE_PRODUCTION },
    { label: 'Ad Creatives Design', href: ROUTES.AD_CREATIVES },
    { label: 'Brand Identity Systems', href: ROUTES.BRANDING },
    { label: 'Social Media Campaigns', href: ROUTES.SOCIAL_CAMPAIGNS },
    { label: 'Event Management', href: ROUTES.EVENT_MANAGEMENT },
    { label: 'Studio Space Booking', href: ROUTES.STUDIO_BOOKING },
  ],
  company: [
    { label: 'Our Products & Labs', href: ROUTES.PRODUCTS },
    { label: 'About PostersCraft', href: ROUTES.ABOUT },
    { label: 'Our Baguiati Studio', href: ROUTES.STUDIO },
    { label: 'Client Success Stories', href: ROUTES.CLIENTS },
    { label: 'Case Studies', href: ROUTES.CASE_STUDIES },
    { label: 'Engineering & Creative Blog', href: ROUTES.BLOG },
    { label: 'Transparent Pricing', href: ROUTES.PRICING },
    { label: 'Frequently Asked Questions', href: ROUTES.FAQ },
    { label: 'Locations & Regional Hubs', href: ROUTES.LOCATIONS },
    { label: 'Contact Us', href: ROUTES.CONTACT },
  ],
  legal: [
    { label: 'Privacy Policy', href: ROUTES.PRIVACY },
    { label: 'Terms of Service', href: ROUTES.TERMS },
    { label: 'Refund Policy', href: ROUTES.REFUND },
    { label: 'Sitemap XML', href: '/sitemap.xml' },
    { label: 'Robots TXT', href: '/robots.txt' },
    { label: 'LLMs Machine TXT', href: '/llms.txt' },
  ],
};
