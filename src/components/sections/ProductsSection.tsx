import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GradientCard } from '../ui/gradient-card';
import { HoverViewModal } from '../ui/HoverViewModal';
import { ArrowUpRight, Cpu, Terminal } from 'lucide-react';

export interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  badgeText: string;
  badgeColor: string;
  ctaText: string;
  ctaHref: string;
  gradient: 'orange' | 'gray' | 'purple' | 'green' | 'blue';
  status: 'live' | 'beta' | 'in-house';
  external: boolean;
  metrics?: string;
  highlights: string[];
}

export const PRODUCTS_LIST: ProductItem[] = [
  {
    id: 'repo-readme-bot',
    name: 'Repo Readme Bot',
    tagline: 'Autonomous AI GitHub Documentation Engine',
    description: 'Transform complex code repositories into comprehensive, production-ready READMEs in seconds. Features automated AST file parsing, tech stack badges, install guides, and instant Markdown export.',
    badgeText: 'AI Developer Tool • Live',
    badgeColor: '#10B981', // Emerald
    ctaText: 'Launch Repo Readme Bot',
    ctaHref: 'https://repo-readme-bot.mondaldebdip007.workers.dev/',
    gradient: 'purple',
    status: 'live',
    external: true,
    metrics: 'Live Web App • Free to Use',
    highlights: [
      'Instant GitHub URL sync with autonomous file tree parsing',
      'One-click Markdown generation with tech stack Shields.io badges',
      'Automatic architecture summaries and code contribution guidelines',
      'Formatted live preview with instant clipboard copying',
    ],
  },
  {
    id: 'favigenerator',
    name: 'FaviGenerator',
    tagline: 'Multi-Platform Favicon & Web Manifest Generator',
    description: 'Instant client-side icon and asset generation suite. Transforms SVG, PNG, and brand logos into production-grade multi-resolution .ico bundles, Apple touch icons, Android Chrome manifests, and ready-to-paste HTML meta tags.',
    badgeText: 'Creator Tool • Live',
    badgeColor: '#3B82F6', // Blue
    ctaText: 'Launch FaviGenerator',
    ctaHref: 'https://favigenerator.vercel.app/',
    gradient: 'blue',
    status: 'live',
    external: true,
    metrics: 'Active Web App • Free to Use',
    highlights: [
      'Instant conversion of PNG, JPG, and SVG to standard .ico and .png packages',
      'Auto-generates 16x16, 32x32, 48x48, 180x180 Apple touch & 512x512 PWA icons',
      'One-click site.webmanifest and HTML meta tag generator ready to paste',
      '100% private client-side canvas processing in browser with zero latency',
    ],
  },
  {
    id: 'posterscraft-qr-generator',
    name: 'PostersCraft QR Generator',
    tagline: 'Custom Branded QR Code & Vector Generator',
    description: 'High-precision custom QR code generator engine with instant client-side vector exports. Generate branded dynamic and static QR codes for URLs, vCards, Wi-Fi, UPI payments, and WhatsApp with custom palettes, logo embedding, and SVG/PNG downloads.',
    badgeText: 'Creator Tool • Live',
    badgeColor: '#F27D26', // Brand Orange
    ctaText: 'Launch QR Generator',
    ctaHref: 'https://posterscraft-qr-generator.vercel.app/',
    gradient: 'orange',
    status: 'live',
    external: true,
    metrics: 'Active Web Tool • Free to Use',
    highlights: [
      'Generate QR codes for URLs, Wi-Fi, vCard contacts, UPI digital payments & WhatsApp',
      'Custom brand logo embedding with adjustable error correction and eye styling',
      'Lossless SVG vector and high-resolution print-ready PNG exports with custom palettes',
      '100% private, instant client-side rendering with zero server tracking or latency',
    ],
  },
  {
    id: 'lumina-studio-os',
    name: 'Lumina Studio OS',
    tagline: 'Kolkata Studio Hardware & Booking Controller',
    description: 'Our proprietary studio management platform for Baguiati production space. Automates Godox/Aputure lighting scene presets, motorized chroma backdrops, and calendar reservations with instant deposit payments.',
    badgeText: 'Creator Platform • Proprietary',
    badgeColor: '#F27D26', // Brand Orange
    ctaText: 'Book Studio Slot',
    ctaHref: '/studio-booking',
    gradient: 'orange',
    status: 'live',
    external: false,
    metrics: '1,200 Sq.Ft. Production Space',
    highlights: [
      'Live calendar sync with real-time slot reservation system',
      'Godox & Aputure DMX ambient lighting preset orchestration',
      'Instant UPI, card, and corporate invoice deposit payments',
      'Automated gear checklist verification for cameras and cinema lenses',
    ],
  },
  {
    id: 'rankcraft-seo',
    name: 'RankCraft Analytics',
    tagline: 'Search Engineering & Technical Audit Engine',
    description: 'Real-time search engine positioning dashboard, Core Web Vitals monitor, and automated Kolkata geo-targeting citation engine. Designed specifically for competitive Indian business niches.',
    badgeText: 'Search SaaS • Live Retainers',
    badgeColor: '#10B981', // Emerald
    ctaText: 'Explore SEO Marketing',
    ctaHref: '/seo-marketing',
    gradient: 'green',
    status: 'live',
    external: false,
    metrics: 'Top 3 Google Positions Across 40+ Clients',
    highlights: [
      'Daily Google SERP tracker with regional ranking variance',
      'Automated Lighthouse and Core Web Vitals performance alerts',
      'Local schema markup validator and Kolkata citation auditor',
      'AI keyword gap analyzer comparing local competitor backlink profiles',
    ],
  },
  {
    id: 'adcraft-engine',
    name: 'AdCraft Creative Suite',
    tagline: 'High-Velocity Paid Media Synthesizer',
    description: 'Automated Meta and Google Ads creative variation generator. Produces conversion-optimized copywriting, multi-aspect ratio video framings (9:16, 1:1, 16:9), and direct-response design variants.',
    badgeText: 'Growth Tech • In-House',
    badgeColor: '#3B82F6', // Blue
    ctaText: 'Explore Ad Creatives',
    ctaHref: '/ad-creatives',
    gradient: 'gray',
    status: 'live',
    external: false,
    metrics: '4.2x Average Client ROAS',
    highlights: [
      'Multi-ratio video framing engine for Reels, Feed, and YouTube',
      'Conversion-tested direct response hooks and caption variations',
      'Dynamic creative testing asset exporter ready for Ads Manager',
      'A/B test performance tracker linked directly to Meta Graph API',
    ],
  },
];

interface ProductsSectionProps {
  title?: string;
  subtitle?: string;
  id?: string;
  limit?: number;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  title = 'Our Products & In-House Software',
  subtitle = 'In addition to custom client engineering, PostersCraft builds and ships specialized developer tools, creator utilities, and growth platforms.',
  id = 'products',
  limit,
}) => {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const products = limit ? PRODUCTS_LIST.slice(0, limit) : PRODUCTS_LIST;

  const handleOpenHoverView = (product: ProductItem) => {
    setSelectedProduct(product);
  };

  return (
    <section id={id} className="py-20 sm:py-28 bg-[#0C0C0C] border-b border-white/10 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#F27D26]/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F27D26]/10 border border-[#F27D26]/20 text-[#F27D26] text-xs font-mono font-medium tracking-wide mb-3.5">
              <Cpu className="w-3.5 h-3.5" />
              <span>LABS &amp; IN-HOUSE PRODUCTS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#F5F5F0] tracking-tight">
              {title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/60 leading-relaxed">
              {subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://repo-readme-bot.mondaldebdip007.workers.dev/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit featured tool: Repo Readme Bot (opens in new tab)"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1A1A1A] hover:bg-[#252525] border border-white/10 text-xs font-mono text-white/80 hover:text-white transition-all shadow-sm group"
            >
              <span>Featured: Repo Readme Bot</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#10B981] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* Gradient Cards Showcase with 3D tilt & scale hover animation (without photos) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
          {products.map((product) => (
            <div key={product.id} className="h-full">
              <GradientCard
                badgeText={product.badgeText}
                badgeColor={product.badgeColor}
                title={product.name}
                description={product.description}
                ctaText={product.ctaText}
                ctaHref={product.ctaHref}
                gradient={product.gradient}
                className="h-full min-h-[320px]"
                hoverViewText="Hover View"
                onHoverView={() => handleOpenHoverView(product)}
              />
            </div>
          ))}
        </div>

        {/* Interactive Bottom Banner for Custom Software Inquiries */}
        <div className="mt-14 rounded-2xl border border-white/10 bg-[#141414] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#F27D26]/10 border border-[#F27D26]/30 flex items-center justify-center text-[#F27D26] flex-shrink-0">
              <Terminal className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-semibold text-[#F5F5F0]">Need a custom tool or automated internal platform?</h4>
              <p className="text-xs sm:text-sm text-white/60">We engineer tailored AI bots, internal dashboards, and API tools for growing businesses.</p>
            </div>
          </div>

          <a
            href="/contact"
            className="flex-shrink-0 px-6 py-3 rounded-full bg-[#E4E3E0] hover:bg-white text-black font-bold text-xs uppercase tracking-wider transition-all shadow-md"
          >
            Commission a Product
          </a>
        </div>
      </div>

      {/* Hover View Modal */}
      {selectedProduct && (
        <HoverViewModal
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          data={{
            title: selectedProduct.name,
            badgeText: selectedProduct.badgeText,
            badgeColor: selectedProduct.badgeColor,
            description: selectedProduct.description,
            ctaText: selectedProduct.ctaText,
            ctaHref: selectedProduct.ctaHref,
            gradient: selectedProduct.gradient,
            metrics: selectedProduct.metrics,
            highlights: selectedProduct.highlights,
            isExternal: selectedProduct.external,
          }}
        />
      )}
    </section>
  );
};

export default ProductsSection;
