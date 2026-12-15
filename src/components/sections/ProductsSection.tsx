import React, { useState } from 'react';
import { HoverViewModal } from '../ui/HoverViewModal';
import { Link } from '../../lib/router';
import { ArrowUpRight, ArrowRight, Eye, Terminal } from 'lucide-react';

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
    description:
      'Transform complex code repositories into comprehensive, production-ready READMEs in seconds. Features automated AST file parsing, tech stack badges, install guides, and instant Markdown export.',
    badgeText: 'AI Developer Tool • Live',
    badgeColor: '#177245',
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
    description:
      'Instant client-side icon and asset generation suite. Transforms SVG, PNG, and brand logos into production-grade multi-resolution .ico bundles, Apple touch icons, Android Chrome manifests, and ready-to-paste HTML meta tags.',
    badgeText: 'Creator Tool • Live',
    badgeColor: '#1B4DFF',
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
    description:
      'High-precision custom QR code generator engine with instant client-side vector exports. Generate branded dynamic and static QR codes for URLs, vCards, Wi-Fi, UPI payments, and WhatsApp with custom palettes, logo embedding, and SVG/PNG downloads.',
    badgeText: 'Creator Tool • Live',
    badgeColor: '#D9381E',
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
    description:
      'Our proprietary studio management platform for Baguiati production space. Automates Godox/Aputure lighting scene presets, motorized chroma backdrops, and calendar reservations with instant deposit payments.',
    badgeText: 'Creator Platform • Proprietary',
    badgeColor: '#D9381E',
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
    description:
      'Real-time search engine positioning dashboard, Core Web Vitals monitor, and automated Kolkata geo-targeting citation engine. Designed specifically for competitive Indian business niches.',
    badgeText: 'Search SaaS • Live Retainers',
    badgeColor: '#177245',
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
    description:
      'Automated Meta and Google Ads creative variation generator. Produces conversion-optimized copywriting, multi-aspect ratio video framings (9:16, 1:1, 16:9), and direct-response design variants.',
    badgeText: 'Growth Tech • In-House',
    badgeColor: '#1B4DFF',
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

  return (
    <section
      id={id}
      className="py-16 sm:py-24 bg-[var(--bg-paper-alt)]/75 backdrop-blur-[1px] border-b border-[var(--border-color)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[var(--text-primary)] tracking-tight leading-tight">
              {title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {subtitle}
            </p>
          </div>

          <a
            href="https://repo-readme-bot.mondaldebdip007.workers.dev/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit featured tool: Repo Readme Bot (opens in new tab)"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--bg-surface)] hover:border-[var(--border-strong)] border border-[var(--border-color)] text-xs font-mono font-medium text-[var(--text-primary)] transition-colors flex-shrink-0"
          >
            <span>Featured: Repo Readme Bot</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent-vermilion)]" />
          </a>
        </div>

        {/* Product Specimen Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <article
              key={product.id}
              data-cursor="card"
              data-cursor-label="INSPECT"
              className="paper-sheet paper-sheet-hover p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[var(--bg-main)] border border-[var(--border-color)] text-[11px] font-mono font-medium text-[var(--text-secondary)]">
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: product.badgeColor }}
                    />
                    {product.badgeText}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[var(--text-primary)] leading-snug">
                  {product.name}
                </h3>
                <p className="text-xs font-medium text-[var(--accent-vermilion)] mt-1">
                  {product.tagline}
                </p>

                <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] space-y-4">
                {product.metrics && (
                  <div className="text-xs font-mono text-[var(--text-muted)] tabular-nums">
                    {product.metrics}
                  </div>
                )}

                <div className="flex items-center justify-between gap-2">
                  {product.external ? (
                    <a
                      href={product.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-vermilion)] transition-colors"
                    >
                      <span>{product.ctaText}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <Link
                      href={product.ctaHref}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-vermilion)] transition-colors"
                    >
                      <span>{product.ctaText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[var(--bg-main)] hover:bg-[var(--bg-surface-variant)] border border-[var(--border-color)] text-xs font-medium text-[var(--text-primary)] transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5 text-[var(--accent-vermilion)]" />
                    <span>Details</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Custom Software Banner */}
        <div className="mt-12 paper-sheet p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-11 h-11 rounded-lg bg-[var(--bg-paper-alt)] border border-[var(--border-color)] flex items-center justify-center text-[var(--accent-vermilion)] flex-shrink-0">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
                Need a custom tool or automated internal platform?
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5">
                We engineer tailored AI bots, internal dashboards, and API tools for growing businesses.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="flex-shrink-0 px-5 py-3 rounded-lg bg-[var(--accent-vermilion)] hover:bg-[var(--accent-vermilion-hover)] text-[#F6F3EC] font-semibold text-xs tracking-wide transition-colors"
          >
            Commission a Product
          </Link>
        </div>
      </div>

      {/* Product Detail Modal */}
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
            highlights: selectedProduct.highlights,
            metrics: selectedProduct.metrics,
            isExternal: selectedProduct.external,
          }}
        />
      )}
    </section>
  );
};
