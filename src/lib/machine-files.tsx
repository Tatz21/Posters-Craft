import React, { useState } from 'react';
import { Copy, Check, Download, ArrowLeft } from 'lucide-react';
import { Link } from './router';
import { ROUTES } from './links';

/**
 * Dynamic generator for /robots.txt
 */
export function getRobotsTxt(baseUrl: string = 'https://posterscraft.com'): string {
  const domain = baseUrl.replace(/\/$/, '');
  return `# PostersCraft Robots Directive
# Studio: PostersCraft - Web Development, Mobile Apps, SEO & Creative Production
# Location: Kolkata, West Bengal, India

User-agent: *
Allow: /
Allow: /services
Allow: /services/*
Allow: /locations
Allow: /locations/*
Allow: /web-development
Allow: /mobile-app-development
Allow: /seo-marketing
Allow: /creative-production
Allow: /video-editing
Allow: /ad-creatives
Allow: /branding
Allow: /social-campaigns
Allow: /event-management
Allow: /studio-booking
Allow: /studio
Allow: /portfolio
Allow: /clients
Allow: /case-studies
Allow: /pricing
Allow: /about
Allow: /blog
Allow: /faq
Allow: /contact
Allow: /privacy-policy
Allow: /terms
Allow: /refund-policy
Allow: /llms.txt
Disallow: /api/
Disallow: /admin/
Disallow: /cdn-cgi/

# Search Engine Crawlers
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Slurp
Allow: /

# AI Crawlers & Indexers
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: Google-Extended
Allow: /

# Canonical Sitemap Declaration
Sitemap: ${domain}/sitemap.xml
`;
}

/**
 * Dynamic generator for /llms.txt
 */
export function getLlmsTxt(baseUrl: string = 'https://posterscraft.com'): string {
  const domain = baseUrl.replace(/\/$/, '');
  return `# PostersCraft

> Web Development, App Development, SEO, Creative Production & Digital Marketing Studio based in Kolkata, India.

PostersCraft is a premier full-service creative technology, full-stack software development, and performance digital marketing studio founded in 2019. We specialize in engineering high-performance modern web applications (React, Next.js, Node.js, TypeScript), cross-platform and native mobile applications (Flutter, React Native, iOS, Android), search engine optimization (SEO), data-driven advertising campaigns (₹1Cr+ managed across Meta & Google Ads), commercial video production and editing (YouTube 4K, Instagram Reels, commercial films), visual brand identity design, event production, and our 1,200 sq.ft. creative production studio space located on VIP Road, Baguiati, Kolkata.

## Website
- Primary URL: ${domain}/

## Core Pages
- [Homepage](${domain}/): Studio showcase, core agency capabilities, client marquee, interactive project brief calculator
- [Services Directory](${domain}/services): Full catalog of software engineering, digital marketing, and creative production capabilities
- [In-House Products & Labs](${domain}/products): Autonomous developer utilities, AI tools, and studio software
- [Studio Facilities](${domain}/studio): 1,200 sq.ft. post-production, multi-cam shooting bays, DaVinci Resolve grading suite in Baguiati, Kolkata
- [Portfolio & Works](${domain}/portfolio): Curated showcase of web apps, mobile apps, e-commerce stores, video projects, and branding
- [Clients & Partners](${domain}/clients): 100+ businesses served across India, UAE, and international markets
- [Case Studies](${domain}/case-studies): Measurable client outcomes, ROI metrics, architectural transformations
- [Pricing & Packages](${domain}/pricing): Transparent tiered packages with turnaround times and milestone schedules
- [About PostersCraft](${domain}/about): Agency history since 2019, engineering benchmarks, Kolkata headquarters
- [Blog & Insights](${domain}/blog): Technical articles, SEO breakdowns, video editing workflows, and design systems
- [FAQ](${domain}/faq): Answers to common questions regarding timelines, IP ownership, payments, and revisions
- [Contact & Project Brief](${domain}/contact): Project intake brief, estimate calculator, office locations, WhatsApp & phone

## In-House Products & Developer Tools
- [PostersCraft QR Generator](https://posterscraft-qr-generator.vercel.app/): Professional high-resolution custom QR code generator with brand styling, color gradients, center logos, and vector SVG/PNG export
- [Repo Readme Bot](https://repo-readme-bot.mondaldebdip007.workers.dev/): Autonomous AI GitHub documentation engine that analyzes repositories and generates production-ready READMEs with Shields.io badges
- [FaviGenerator](https://favigenerator.vercel.app/): Instant favicon generation suite creating .ico bundles, Apple touch icons, and web app manifests from any image
- [Lumina Studio OS](https://luminastudio.in): Automated booking, client proofing, and asset management operating system for photography and production studios

## Specialized Services
- [Web Development](${domain}/web-development): Best Web Development Agency in Kolkata: Custom React/Next.js, Headless CMS, E-commerce, High-speed APIs
- [Mobile App Development](${domain}/mobile-app-development): Best Mobile App Development Company in Kolkata: Cross-platform Flutter & React Native, Native iOS/Android
- [SEO & Performance Marketing](${domain}/seo-marketing): Best Digital Marketing Agency in Kolkata: Technical audits, On-page/Off-page SEO, Google Ads, Meta Ads
- [Creative Production](${domain}/creative-production): Poster design, packaging, 3D motion graphics, commercial photography
- [Video Editing](${domain}/video-editing): YouTube 4K mastering, viral Instagram Reels/Shorts, color grading
- [Ad Creatives](${domain}/ad-creatives): High-converting display, carousel, and video ad creatives for paid media
- [Brand Identity](${domain}/branding): Brand guidelines, logo systems, typography, color palettes, stationery
- [Social Campaigns](${domain}/social-campaigns): 30-day content calendars, community management, influencer outreach
- [Event Management](${domain}/event-management): Corporate conferences, product launches, exhibitions, wedding productions
- [Studio Booking](${domain}/studio-booking): Hourly/daily studio rental with lighting, backdrops, and cinema gear in Baguiati
- [Regional Service Directory](${domain}/locations): Dedicated location hubs across 20 West Bengal cities and 30 Indian states

## City & Regional Hubs (West Bengal)
- [Kolkata](${domain}/locations/kolkata): Best Digital Marketing Agency, Web Development Company, App Development Agency in Kolkata
- [Howrah](${domain}/locations/howrah): Best Digital Marketing Agency, Web Development Company in Howrah
- [Siliguri](${domain}/locations/siliguri): Best Digital Marketing Agency, Web Development Company in Siliguri
- [Durgapur](${domain}/locations/durgapur): Best Digital Marketing Agency, Web Development Company in Durgapur
- [Asansol](${domain}/locations/asansol): Best Digital Marketing Agency, Web Development Company in Asansol
- [Bidhannagar (Salt Lake)](${domain}/locations/bidhannagar): Digital Marketing Company & App Developers in Bidhannagar
- [New Town](${domain}/locations/new-town): Enterprise Web Development & Performance Marketing in New Town
- [Rajarhat](${domain}/locations/rajarhat): Custom Software & Digital Marketing Agency in Rajarhat
- [Kharagpur](${domain}/locations/kharagpur): Website Development & Mobile Apps in Kharagpur
- [Bardhaman](${domain}/locations/bardhaman): Digital Marketing & Ecommerce Web Development in Bardhaman
- [All Locations Directory](${domain}/locations): Complete index of all 20 West Bengal city hubs and national Indian state coverage

## National Service Matrix (All India)
PostersCraft delivers remote and enterprise digital marketing, React/Next.js web development, and Flutter cross-platform mobile apps across all 28 Indian States, Delhi NCR, and Jammu & Kashmir.

## Verified Contact Information
- Telephone: +91 8981104129
- Email: contact@posterscraft.com
- Office Address 1: South Bankimpally, Madhyamgram, West Bengal, India
- Office Address 2 (Studio Location): VIP Road, Baguiati, Kolkata, West Bengal, India
- Official Socials:
  - Instagram: https://www.instagram.com/posterscraft_official/
  - Associated Studios: Lumina Studio (https://www.luminastudio.in/), The Timeliners Kolkata (https://www.thetimelinerskolkata.com/)

## Machine-Readable Endpoints
- [Sitemap XML](${domain}/sitemap.xml): Complete URL index of all pages, services, and location hubs
- [Robots Directives](${domain}/robots.txt): Search engine and AI crawler access rules
- [LLMs Text Context](${domain}/llms.txt): Core summary and markdown links
- [Full LLM Documentation](${domain}/llms-full.txt): Comprehensive plain-text documentation of services and technical capabilities
`;
}

export const robotsTxt = getRobotsTxt();
export const llmsTxt = getLlmsTxt();

interface MachineTextViewerProps {
  filename: 'robots.txt' | 'llms.txt' | string;
  content: string;
}

/**
 * Direct Text Viewer component for machine-readable files.
 * Renders raw text directly inside a clean terminal-style view to prevent 404 errors.
 */
export const MachineTextViewer: React.FC<MachineTextViewerProps> = ({ filename, content }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename.replace(/^\//, '');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#E4E3E0] flex flex-col font-mono text-xs selection:bg-[#F27D26]/30 selection:text-white">
      {/* Minimalistic toolbar */}
      <div className="bg-[#141414] border-b border-white/10 px-4 py-3 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <Link
            href={ROUTES.HOME}
            className="text-white/50 hover:text-white p-1 rounded transition-colors"
            title="Return to Home"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <span className="text-[#F27D26] font-bold tracking-wider uppercase text-[11px]">
            Raw Machine File:
          </span>
          <span className="text-white font-semibold">{filename}</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
            200 OK
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs flex items-center gap-1.5 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="px-3 py-1.5 rounded-lg bg-[#F27D26] hover:bg-[#ff8f3d] text-black font-semibold text-xs flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
          </button>
        </div>
      </div>

      {/* Raw file text output */}
      <pre className="flex-1 p-6 overflow-x-auto whitespace-pre-wrap leading-relaxed text-emerald-400/90 font-mono text-xs sm:text-sm bg-black/60">
        {content}
      </pre>
    </div>
  );
};
