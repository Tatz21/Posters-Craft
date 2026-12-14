import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GradientCard } from '../components/ui/gradient-card';
import { HoverViewModal, HoverViewData } from '../components/ui/HoverViewModal';
import { servicesData } from '../content/services';
import { getServiceRoute } from '../lib/links';
import { useRouter } from '../lib/router';
import {
  ExternalLink,
  Sparkles,
  Terminal,
  Cpu,
  CheckCircle2,
  ArrowRight,
  Globe,
  Smartphone,
  Video,
  Palette,
  TrendingUp,
  Megaphone,
  Layers,
  Camera,
  Calendar,
  Layers3,
  Clock,
  IndianRupee,
} from 'lucide-react';

interface UnifiedProductCard {
  id: string;
  name: string;
  category: 'Engineering & Dev' | 'Growth & Marketing' | 'Creative & Studio' | 'In-House Software';
  badgeText: string;
  badgeColor: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  gradient: 'orange' | 'gray' | 'purple' | 'green' | 'blue';
  isExternal: boolean;
  deliverables?: string[];
  metrics?: string;
}

export const ProductsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedModalData, setSelectedModalData] = useState<HoverViewData | null>(null);
  const router = useRouter();

  // In-House Software Products
  const softwareProducts: UnifiedProductCard[] = [
    {
      id: 'repo-readme-bot',
      name: 'Repo Readme Bot',
      category: 'In-House Software',
      badgeText: 'AI Developer Tool • Live',
      badgeColor: '#10B981',
      description: 'Autonomous AI GitHub Documentation Engine. Parses AST repositories, extracts tech stacks, detects project structure, and generates production-ready markdown READMEs in seconds.',
      ctaText: 'Launch Repo Readme Bot',
      ctaHref: 'https://repo-readme-bot.mondaldebdip007.workers.dev/',
      gradient: 'purple',
      isExternal: true,
      metrics: 'Active Web Application • Free',
      deliverables: [
        'Instant GitHub URL sync with autonomous file tree parsing',
        'Auto-generated Shields.io tech badges and architecture guides',
        'Formatted markdown export with one-click clipboard copying',
        'Custom installation, testing, and contribution templates',
      ],
    },
    {
      id: 'favigenerator',
      name: 'FaviGenerator',
      category: 'In-House Software',
      badgeText: 'Creator Tool • Live',
      badgeColor: '#3B82F6',
      description: 'Multi-Platform Favicon & Web Manifest Generator. Transforms brand images, icons, and SVGs into complete favicon bundles (.ico, 16px to 512px PNGs), Apple touch icons, and PWA manifests with zero latency.',
      ctaText: 'Launch FaviGenerator',
      ctaHref: 'https://favigenerator.vercel.app/',
      gradient: 'blue',
      isExternal: true,
      metrics: 'Active Web Tool • Free',
      deliverables: [
        'Instant multi-resolution .ico package compilation (16px, 32px, 48px)',
        'Apple Touch Icon (180x180) & Android Chrome (192x192, 512x512) exports',
        'Automatic site.webmanifest generation with PWA compliance',
        '100% client-side instant canvas processing with ZIP download',
      ],
    },
    {
      id: 'posterscraft-qr-generator',
      name: 'PostersCraft QR Generator',
      category: 'In-House Software',
      badgeText: 'Creator Tool • Live',
      badgeColor: '#F27D26',
      description: 'Custom Branded QR Code & Vector Generator. High-precision vector engine for generating branded QR codes for URLs, Wi-Fi networks, vCards, UPI digital payments, and WhatsApp with custom palettes, logo embeds, and lossless SVG/PNG exports.',
      ctaText: 'Launch QR Generator',
      ctaHref: 'https://posterscraft-qr-generator.vercel.app/',
      gradient: 'orange',
      isExternal: true,
      metrics: 'Active Web Tool • Free',
      deliverables: [
        'Multi-format QR code generator (URL, Wi-Fi, vCard, UPI payments, WhatsApp)',
        'Custom brand logo embedding, error correction levels, and eye customization',
        'Lossless SVG vector and ultra high-resolution PNG exports for print and web',
        '100% private, instant client-side rendering with zero telemetry',
      ],
    },
    {
      id: 'lumina-studio-os',
      name: 'Lumina Studio OS',
      category: 'In-House Software',
      badgeText: 'Creator Platform • Proprietary',
      badgeColor: '#F27D26',
      description: 'Proprietary studio management platform for our 1,200 sq.ft. Baguiati creative space. Automates Godox/Aputure lighting scene presets, motorized chroma backdrops, and calendar reservations.',
      ctaText: 'Book Studio Slot',
      ctaHref: '/studio-booking',
      gradient: 'orange',
      isExternal: false,
      metrics: '1,200 Sq.Ft. Facility • Kolkata',
      deliverables: [
        'Real-time slot reservation and payment sync',
        'Godox & Aputure DMX scene lighting automation',
        'Motorized paper & chroma backdrop controls',
        'Instant digital contract and corporate invoice issuance',
      ],
    },
    {
      id: 'rankcraft-analytics',
      name: 'RankCraft Analytics',
      category: 'In-House Software',
      badgeText: 'Search SaaS • Retainers',
      badgeColor: '#10B981',
      description: 'Search engineering and technical audit engine. Monitors real-time Google search positions, Core Web Vitals health, and regional Kolkata geo-targeting citations for Indian enterprises.',
      ctaText: 'Explore SEO Marketing',
      ctaHref: '/seo-marketing',
      gradient: 'green',
      isExternal: false,
      metrics: 'Top 3 Google Positions • 40+ Clients',
      deliverables: [
        'Daily regional Google SERP rank tracking',
        'Automated Lighthouse and Core Web Vitals telemetry',
        'Kolkata geo-citation verification and NAP auditing',
        'Competitor keyword gap analysis and backlink monitoring',
      ],
    },
    {
      id: 'adcraft-engine',
      name: 'AdCraft Creative Suite',
      category: 'In-House Software',
      badgeText: 'Growth Tech • In-House',
      badgeColor: '#3B82F6',
      description: 'High-velocity Meta and Google Ads creative variation generator. Produces conversion-tested direct response hooks, multi-aspect ratio video crops, and dynamic ad copy variations.',
      ctaText: 'Explore Ad Creatives',
      ctaHref: '/ad-creatives',
      gradient: 'gray',
      isExternal: false,
      metrics: '4.2x Average Client ROAS',
      deliverables: [
        'Automated 9:16 Reels and 1:1 Feed aspect framing',
        'Direct-response copy variations optimized for CTR',
        'Dynamic creative testing exporter for Ads Manager',
        'Live performance telemetry hooked to Meta Graph API',
      ],
    },
  ];

  // Transform agency services into unified product/service cards
  const agencyServiceProducts: UnifiedProductCard[] = [
    {
      id: 'web-development',
      name: 'Web Development',
      category: 'Engineering & Dev',
      badgeText: 'Custom Next.js & React',
      badgeColor: '#8B5CF6',
      description: 'Full-stack engineering of ultra-fast corporate websites, headless e-commerce platforms, and scalable web apps built with Next.js, React 19, and TypeScript.',
      ctaText: 'Explore Web Development',
      ctaHref: '/web-development',
      gradient: 'purple',
      isExternal: false,
      metrics: 'Starting at ₹15,000 • 2-4 Wks',
      deliverables: [
        'Custom Responsive UI / UX Architecture',
        'Sub-second Core Web Vitals & 95+ PageSpeed',
        'Full Technical SEO & Structured Data Markup',
        '100% Intellectual Property & Source Code Ownership',
      ],
    },
    {
      id: 'mobile-app-development',
      name: 'Mobile App Development',
      category: 'Engineering & Dev',
      badgeText: 'Flutter & React Native',
      badgeColor: '#3B82F6',
      description: 'Cross-platform mobile applications for iOS and Android delivering 60fps native feel from a unified codebase. Built with offline data sync, push notifications, and payment gateways.',
      ctaText: 'Explore Mobile Apps',
      ctaHref: '/mobile-app-development',
      gradient: 'blue',
      isExternal: false,
      metrics: 'Starting at ₹30,000 • 4-8 Wks',
      deliverables: [
        'Native iOS & Android Production Builds',
        'App Store & Play Store Submissions',
        'Offline Local Storage & Cloud Sync',
        'In-App Purchase & Razorpay / Stripe SDKs',
      ],
    },
    {
      id: 'video-editing-production',
      name: '4K Video Editing & Reels',
      category: 'Creative & Studio',
      badgeText: 'DaVinci Resolve & Motion',
      badgeColor: '#F27D26',
      description: 'High-velocity short-form video production, YouTube documentary editing, podcast multicam cuts, and commercial TVCs color-graded with precision.',
      ctaText: 'Explore Video Production',
      ctaHref: '/video-editing',
      gradient: 'orange',
      isExternal: false,
      metrics: 'Starting at ₹5,000 • 48-72 Hrs',
      deliverables: [
        'Multi-Cam 4K Sequencing & Color Grading',
        'Dynamic Sound Design & Audio Normalization',
        'Custom Motion Graphics & Viral Subtitles',
        'Vertical 9:16 Cuts for Reels, Shorts & TikTok',
      ],
    },
    {
      id: 'brand-identity-design',
      name: 'Brand Identity & Systems',
      category: 'Creative & Studio',
      badgeText: 'Visual Identity & Systems',
      badgeColor: '#F27D26',
      description: 'Comprehensive brand strategy, geometric vector logo suites, typography hierarchies, and complete design guidelines built for scaling modern companies.',
      ctaText: 'Explore Branding',
      ctaHref: '/branding',
      gradient: 'orange',
      isExternal: false,
      metrics: 'Starting at ₹12,000 • 1-3 Wks',
      deliverables: [
        'Primary & Secondary Vector Logo Marks',
        'Typography Pairing & Color Hierarchy System',
        'Brand Guidelines PDF & Asset Toolkits',
        'Corporate Stationery & Social Templates',
      ],
    },
    {
      id: 'seo-marketing',
      name: 'SEO & Growth Engineering',
      category: 'Growth & Marketing',
      badgeText: 'SERP Dominance & Schema',
      badgeColor: '#10B981',
      description: 'Data-driven technical search engine optimization engineered to dominate competitive commercial keywords in Kolkata, West Bengal, and international markets.',
      ctaText: 'Explore SEO Retainers',
      ctaHref: '/seo-marketing',
      gradient: 'green',
      isExternal: false,
      metrics: 'Starting at ₹18,000/mo • Retainer',
      deliverables: [
        'Technical Core Web Vitals & Crawl Audits',
        'High-Intent Commercial Keyword Roadmaps',
        'Rich Snippets JSON-LD Schema Architecture',
        'High-Authority Niche Backlink Acquisition',
      ],
    },
    {
      id: 'social-media-campaigns',
      name: 'Social Media Growth Retainers',
      category: 'Growth & Marketing',
      badgeText: 'Organic & Paid Reach',
      badgeColor: '#8B5CF6',
      description: 'End-to-end social media management across Instagram, LinkedIn, and YouTube. Daily content calendars, viral carousel designs, and active community management.',
      ctaText: 'Explore Social Campaigns',
      ctaHref: '/social-campaigns',
      gradient: 'purple',
      isExternal: false,
      metrics: 'Starting at ₹15,000/mo • Monthly',
      deliverables: [
        'Monthly Content Calendar & Caption Copywriting',
        'High-Engagement Carousel & Infographic Assets',
        'Community Moderation & Comment Engagement',
        'Weekly Performance & Growth Analytics Reports',
      ],
    },
    {
      id: 'ad-creatives-growth',
      name: 'Paid Ads Creative Suite',
      category: 'Growth & Marketing',
      badgeText: 'Meta & Google Ads',
      badgeColor: '#10B981',
      description: 'Direct-response paid advertising campaigns on Meta Ads (Facebook/Instagram) and Google Performance Max. Creative testing frameworks that lower customer acquisition costs.',
      ctaText: 'Explore Ad Creatives',
      ctaHref: '/ad-creatives',
      gradient: 'green',
      isExternal: false,
      metrics: 'Starting at ₹10,000 • 1-2 Wks',
      deliverables: [
        'Direct-Response Copywriting & Angles',
        'Multi-Ratio High-Impact Visual Banners',
        'Video Hooks & 3-Second Retention Edits',
        'Full Campaign Architecture & Retargeting Setup',
      ],
    },
    {
      id: 'ui-ux-design',
      name: 'UI / UX Design Architecture',
      category: 'Engineering & Dev',
      badgeText: 'Figma Design Systems',
      badgeColor: '#64748B',
      description: 'Human-centered digital product design from wireframing to high-fidelity clickable Figma prototypes. Built with atomic components, WCAG AA accessibility, and design tokens.',
      ctaText: 'Explore UI/UX Design',
      ctaHref: '/ui-ux-design',
      gradient: 'gray',
      isExternal: false,
      metrics: 'Starting at ₹15,000 • 2-4 Wks',
      deliverables: [
        'User Journey Mapping & Information Architecture',
        'Interactive Figma Clickable Prototypes',
        'Comprehensive Atomic Design Token System',
        'Developer-Ready Hand-off Specifications',
      ],
    },
    {
      id: 'studio-space-booking',
      name: 'Baguiati Studio Rental',
      category: 'Creative & Studio',
      badgeText: '1,200 Sq.Ft. Production Space',
      badgeColor: '#F27D26',
      description: 'Professional shooting floor located in Baguiati, Kolkata. Equipped with Godox/Aputure strobe grids, motorized multi-color backdrops, chroma key wall, and podcast booth.',
      ctaText: 'Reserve Studio Slot',
      ctaHref: '/studio-booking',
      gradient: 'orange',
      isExternal: false,
      metrics: 'Starting at ₹1,500/hr • Flexible',
      deliverables: [
        '1,200 Sq. Ft. Climate-Controlled Shooting Floor',
        'Motorized Paper Rolls & Chroma Green Wall',
        'Aputure & Godox Studio Continuous / Strobe Grid',
        'Acoustically Treated Shure SM7B Podcast Suite',
      ],
    },
    {
      id: 'corporate-event-management',
      name: 'Event Staging & Production',
      category: 'Creative & Studio',
      badgeText: 'Live AV & Staging',
      badgeColor: '#3B82F6',
      description: 'Full-service technical event production for corporate conferences, brand launches, and exhibitions in Kolkata. LED walls, stage lighting, sound engineering, and multi-cam broadcast.',
      ctaText: 'Explore Event Production',
      ctaHref: '/event-management',
      gradient: 'blue',
      isExternal: false,
      metrics: 'Custom Quotes • Turnkey',
      deliverables: [
        'Stage Design, Trussing & High-Res LED Walls',
        'Line-Array Sound Engineering & Wireless Mics',
        'Multi-Camera 4K Live Broadcast & Recording',
        'Full Technical Crew & Stage Direction',
      ],
    },
  ];

  // Combined catalog
  const allItems = [...softwareProducts, ...agencyServiceProducts];

  const categories = [
    'All',
    'Engineering & Dev',
    'Growth & Marketing',
    'Creative & Studio',
    'In-House Software',
  ];

  const filteredItems = allItems.filter((item) => {
    if (activeCategory === 'All') return true;
    return item.category === activeCategory;
  });

  const handleOpenHoverView = (item: UnifiedProductCard) => {
    setSelectedModalData({
      title: item.name,
      badgeText: item.badgeText,
      badgeColor: item.badgeColor,
      description: item.description,
      ctaText: item.ctaText,
      ctaHref: item.ctaHref,
      gradient: item.gradient,
      highlights: item.deliverables,
      metrics: item.metrics,
      isExternal: item.isExternal,
    });
  };

  const handleCardClick = (item: UnifiedProductCard) => {
    if (item.isExternal) {
      window.open(item.ctaHref, '_blank', 'noopener,noreferrer');
    } else {
      router.push(item.ctaHref);
    }
  };

  return (
    <div className="space-y-0 min-h-screen bg-[#0A0A0A]">
      {/* Hero Header */}
      <section className="pt-24 pb-16 sm:pt-32 sm:pb-20 bg-gradient-to-b from-[#121212] to-[#0A0A0A] border-b border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F27D26]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#10B981]/10 border border-[#10B981]/20 text-[#10B981] text-xs font-mono font-medium tracking-wide mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>DIGITAL SERVICES &amp; IN-HOUSE SOFTWARE CATALOG</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-[#F5F5F0] tracking-tight">
              PostersCraft <br />
              <span className="font-serif italic font-normal text-white">Products &amp; Capabilities</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/70 leading-relaxed max-w-2xl">
              Discover our comprehensive engineering capabilities, creative production disciplines, and independent in-house developer tools engineered in Kolkata.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="https://repo-readme-bot.mondaldebdip007.workers.dev/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Launch Repo Readme Bot (opens in new tab)"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#10B981] hover:bg-[#059669] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-emerald-500/20"
              >
                <span>Featured Tool: Repo Readme Bot</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href="https://posterscraft-qr-generator.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Launch PostersCraft QR Generator (opens in new tab)"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F27D26] hover:bg-[#e06810] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-orange-500/20"
              >
                <span>New: QR Generator</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href="#catalog-grid"
                aria-label={`Browse all ${allItems.length} offerings in catalog`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A1A1A] hover:bg-[#252525] border border-white/10 text-white/80 hover:text-white font-bold text-xs uppercase tracking-wider transition-colors"
              >
                <span>Browse All {allItems.length} Offerings</span>
                <ArrowRight className="w-4 h-4 text-[#F27D26]" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Primary Spotlight on Repo Readme Bot */}
      <section className="py-16 sm:py-20 bg-[#0C0C0C] border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#161616] via-[#121212] to-[#181818] p-8 sm:p-12 lg:p-14 relative overflow-hidden">
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#10B981]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/30 text-xs font-mono mb-4">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>AUTONOMOUS AI TOOL • FREE TO USE</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-bold text-[#F5F5F0] tracking-tight">
                  Repo Readme Bot
                </h2>
                <p className="mt-4 text-sm sm:text-base text-white/70 leading-relaxed">
                  Autonomous AI GitHub Documentation Engine. Repo Readme Bot reads codebases, inspects packages, identifies system architecture, and generates beautifully formatted markdown READMEs with Shields.io badges in seconds.
                </p>

                <div className="mt-6 space-y-2.5">
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white/80">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] flex-shrink-0" />
                    <span>Instant GitHub URL sync with autonomous file tree parsing</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white/80">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] flex-shrink-0" />
                    <span>Live rendered Markdown editor with one-click clipboard copying</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white/80">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] flex-shrink-0" />
                    <span>Automatic tech stack detection, license badges, and contributing guides</span>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="https://repo-readme-bot.mondaldebdip007.workers.dev/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit repo-readme-bot.mondaldebdip007.workers.dev in a new tab"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#10B981] hover:bg-[#059669] text-white font-bold text-xs uppercase tracking-widest transition-all shadow-lg group"
                  >
                    <span>Visit repo-readme-bot.mondaldebdip007.workers.dev</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleOpenHoverView(softwareProducts[0])}
                    aria-label="Open quick overview modal for Repo Readme Bot"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-widest transition-colors"
                  >
                    Quick Hover View
                  </button>
                </div>
              </div>

              {/* Graphic Card Preview using GradientCard without photos */}
              <div className="h-full min-h-[340px]">
                <GradientCard
                  badgeText="AI Developer Tool • Live"
                  badgeColor="#10B981"
                  title="Repo Readme Bot"
                  description="Generate comprehensive, clean, and beautiful GitHub READMEs with automated AST file parsing and shields badges."
                  ctaText="Launch Application"
                  ctaHref="https://repo-readme-bot.mondaldebdip007.workers.dev/"
                  gradient="purple"
                  className="h-full"
                  hoverViewText="Hover View"
                  onHoverView={() => handleOpenHoverView(softwareProducts[0])}
                >
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-neutral-800 backdrop-blur-md w-fit border border-black/10">
                        <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                        <span>AI Developer Tool • Live</span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold mb-2 tracking-tight text-neutral-900">
                        Repo Readme Bot
                      </h3>
                      <p className="text-neutral-700 text-sm leading-relaxed mb-4">
                        Generate comprehensive, clean, and beautiful GitHub READMEs effortlessly using autonomous code parsing.
                      </p>

                      <div className="space-y-1.5 border-t border-black/10 pt-3">
                        <div className="flex items-center gap-2 text-xs text-neutral-800">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                          <span>One-click GitHub URL generation</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-neutral-800">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                          <span>Interactive Markdown editor</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-3 border-t border-black/10 flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-neutral-900">
                        repo-readme-bot.mondaldebdip007.workers.dev
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-900 group-hover:underline">
                        Launch <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </GradientCard>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Grid Section with Category Tabs */}
      <section id="catalog-grid" className="py-20 sm:py-28 bg-[#0A0A0A] border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div>
              <p className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] mb-2.5">
                Full-Spectrum Portfolio
              </p>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#F5F5F0]">
                Digital Services &amp; <span className="font-serif italic text-white font-normal">Products Grid</span>
              </h2>
              <p className="mt-2 text-sm sm:text-base text-white/60 max-w-2xl">
                Interact with any card to experience responsive 3D tilt physics. Click any service card to view its dedicated service page or explore technical specifications.
              </p>
            </div>

            <span className="text-xs font-mono text-white/40">
              Showing {filteredItems.length} of {allItems.length} items
            </span>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-mono whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? 'bg-[#E4E3E0] text-black font-bold shadow-md'
                    : 'bg-[#141414] text-white/65 hover:text-white hover:bg-[#1C1C1C] border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* The Gradient Card Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            <AnimatePresence>
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="h-full min-h-[380px]"
                >
                  <GradientCard
                    gradient={item.gradient}
                    hoverViewText="Hover View"
                    onHoverView={() => handleOpenHoverView(item)}
                    onClick={() => handleCardClick(item)}
                    className="p-7 sm:p-8"
                  >
                    <div className="flex flex-col h-full justify-between">
                      <div>
                        {/* Top Badge & Category */}
                        <div className="flex items-center justify-between mb-4">
                          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-neutral-800 backdrop-blur-md border border-black/10">
                            <span
                              className="h-2 w-2 rounded-full flex-shrink-0"
                              style={{ backgroundColor: item.badgeColor }}
                            />
                            <span>{item.badgeText}</span>
                          </div>

                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/60 text-neutral-700 border border-black/10">
                            {item.category}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-2 tracking-tight group-hover:text-black transition-colors">
                          {item.name}
                        </h3>

                        {/* Description */}
                        <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed mb-5 line-clamp-3">
                          {item.description}
                        </p>

                        {/* Key Highlights / Deliverables */}
                        {item.deliverables && (
                          <div className="space-y-1.5 mb-5 border-t border-black/10 pt-3.5">
                            <span className="text-[9px] font-mono text-neutral-800 uppercase tracking-widest block font-bold">
                              Key Highlights:
                            </span>
                            {item.deliverables.slice(0, 3).map((d, dIdx) => (
                              <div key={dIdx} className="flex items-center gap-2 text-xs text-neutral-800">
                                <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 flex-shrink-0" />
                                <span className="truncate">{d}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Card Footer: Turnaround / Price + CTA Link */}
                      <div className="pt-3.5 border-t border-black/10 flex items-center justify-between mt-auto">
                        <div className="flex flex-col">
                          {item.metrics ? (
                            <span className="text-[11px] font-mono font-bold text-neutral-900">
                              {item.metrics}
                            </span>
                          ) : (
                            <span className="text-[11px] font-mono text-neutral-600">
                              Available Now
                            </span>
                          )}
                        </div>

                        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-900 hover:text-black group-hover:underline">
                          <span>{item.isExternal ? 'Launch Tool' : 'View Service'}</span>
                          {item.isExternal ? (
                            <ExternalLink className="w-3.5 h-3.5" />
                          ) : (
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                          )}
                        </div>
                      </div>
                    </div>
                  </GradientCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Inquiry / Commission Section */}
      <section className="py-16 sm:py-20 bg-[#101010] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/10 bg-[#161616] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h3 className="text-2xl sm:text-3xl font-light text-[#F5F5F0]">
                Have a project or need custom software engineered?
              </h3>
              <p className="mt-2 text-sm sm:text-base text-white/60">
                PostersCraft partners with ambitious startups and businesses to build custom web apps, mobile solutions, and internal automation tools.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="/contact"
                className="px-7 py-3.5 rounded-full bg-[#E4E3E0] hover:bg-white text-black font-bold text-xs uppercase tracking-widest transition-all shadow-md"
              >
                Start a Conversation
              </a>
              <a
                href="/pricing"
                className="px-6 py-3.5 rounded-full bg-[#202020] hover:bg-[#282828] text-white/80 hover:text-white font-bold text-xs uppercase tracking-widest border border-white/10 transition-colors"
              >
                View Pricing Packages
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Hover View Modal */}
      {selectedModalData && (
        <HoverViewModal
          isOpen={!!selectedModalData}
          onClose={() => setSelectedModalData(null)}
          data={selectedModalData}
        />
      )}
    </div>
  );
};

export default ProductsPage;
