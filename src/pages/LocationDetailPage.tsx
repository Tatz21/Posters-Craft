import React, { useEffect } from 'react';
import { Link } from '../lib/router';
import { ROUTES, getLocationRoute } from '../lib/links';
import {
  LocationData,
  getLocationBySlug,
  WEST_BENGAL_CITY_NAMES,
  INDIAN_STATE_NAMES,
} from '../config/keywords';
import { LocationHubGrid } from '../components/locations/LocationHubGrid';
import { ProjectBriefForm } from '../components/sections/ProjectBriefForm';
import { CTASection } from '../components/sections/CTASection';
import { siteConfig } from '../config/site';
import {
  MapPin,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Code2,
  Smartphone,
  ShoppingCart,
  Search,
  ChevronRight,
  HelpCircle,
  Phone,
  MessageCircle,
  Layers,
  Award,
  Globe2,
} from 'lucide-react';

interface LocationDetailPageProps {
  slug: string;
}

export const LocationDetailPage: React.FC<LocationDetailPageProps> = ({ slug }) => {
  const location: LocationData | undefined = getLocationBySlug(slug);

  useEffect(() => {
    if (!location) return;

    const canonicalUrl = `https://posterscraft.com/locations/${slug}`;
    const pageTitle = `${location.services.digitalMarketingAgency} & ${location.services.websiteDevelopmentCompany} | PostersCraft`;
    document.title = pageTitle;

    // Update canonical link tag
    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    // Update meta description dynamically
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', location.metaDescription);

    // Update og:url and og:title
    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', pageTitle);

    // Dynamic JSON-LD Structured Data Schema for Local SEO & AI Search Engines
    const schemaScriptId = `schema-location-${slug}`;
    let schemaScript = document.getElementById(schemaScriptId) as HTMLScriptElement | null;
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.id = schemaScriptId;
      schemaScript.type = 'application/ld+json';
      document.head.appendChild(schemaScript);
    }

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['LocalBusiness', 'ProfessionalService'],
          '@id': `https://posterscraft.com/locations/${slug}#service`,
          name: `PostersCraft - ${location.name}`,
          legalName: 'PostersCraft Digital Studio',
          alternateName: ['postercraft', 'Posters Craft', 'PostersCraft Studio'],
          description: location.description,
          url: canonicalUrl,
          telephone: siteConfig.contact.phone,
          email: siteConfig.contact.email,
          priceRange: '₹₹',
          areaServed: {
            '@type': location.type === 'city' ? 'City' : 'State',
            name: location.name,
          },
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'South Bankimpally, Madhyamgram & Baguiati VIP Road',
            addressLocality: 'Kolkata',
            addressRegion: 'West Bengal',
            postalCode: '700129',
            addressCountry: 'IN',
          },
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `Digital Engineering & Marketing Services in ${location.name}`,
            itemListElement: [
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: location.services.digitalMarketingAgency,
                  description: `Performance marketing, Google Ads, and social media campaigns for businesses in ${location.name}.`,
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: location.services.websiteDevelopmentCompany,
                  description: `Custom React, Next.js, and WordPress website development in ${location.name}.`,
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: location.services.appDevelopmentCompany,
                  description: `Cross-platform Flutter and React Native mobile application engineering for ${location.name}.`,
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: location.services.seoCompany,
                  description: `Rank #1 on Google with high-impact technical and local SEO in ${location.name}.`,
                },
              },
            ],
          },
        },
        {
          '@type': 'FAQPage',
          '@id': `https://posterscraft.com/locations/${slug}#faq`,
          mainEntity: location.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://posterscraft.com/',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Locations',
              item: 'https://posterscraft.com/locations',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: location.name,
              item: `https://posterscraft.com/locations/${slug}`,
            },
          ],
        },
      ],
    };

    schemaScript.text = JSON.stringify(jsonLd);

    return () => {
      const el = document.getElementById(schemaScriptId);
      if (el) el.remove();
    };
  }, [location, slug]);

  if (!location) {
    return (
      <div className="py-24 max-w-4xl mx-auto px-4 text-center space-y-6">
        <h1 className="text-3xl font-light text-[#141311]">Location Hub Not Found</h1>
        <p className="text-[#524E46]">
          The requested regional service page does not exist. Browse our regional directory.
        </p>
        <Link
          href={ROUTES.LOCATIONS}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#141311] text-[#F6F3EC] font-bold text-xs uppercase tracking-wider"
        >
          <span>View All Locations</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const serviceCards = [
    {
      title: location.services.digitalMarketingAgency,
      subtitle: location.services.digitalMarketingCompany,
      description: `Drive measurable client acquisitions in ${location.name} with ROI-driven performance marketing, Meta Ads, and data-backed growth strategies.`,
      icon: TrendingUp,
      accent: '#D9381E',
      badge: 'High ROI Growth',
      tags: ['Google Ads', 'Meta Ads', 'Lead Generation', 'Funnel Design'],
    },
    {
      title: location.services.seoCompany,
      subtitle: `SEO Agency & Organic Visibility in ${location.name}`,
      description: `Dominate Google search results and AI search engines (Perplexity, ChatGPT, SGE) for high-intent keywords across ${location.name}.`,
      icon: Search,
      accent: '#E4E3E0',
      badge: 'Page 1 Rankings',
      tags: ['Technical SEO', 'Keyword Strategy', 'Local Citations', 'Schema Markup'],
    },
    {
      title: location.services.websiteDevelopmentCompany,
      subtitle: location.services.webDevelopmentAgency,
      description: `Bespoke websites built with modern React, Next.js, and TypeScript. Lightning-fast performance (<1s loading) with 100% intellectual property ownership.`,
      icon: Code2,
      accent: '#D9381E',
      badge: 'Modern Tech Stack',
      tags: ['React', 'Next.js', 'WordPress', 'TypeScript', 'Node.js'],
    },
    {
      title: location.services.appDevelopmentCompany,
      subtitle: location.services.mobileAppDevelopmentAgency,
      description: `Cross-platform Flutter and React Native mobile applications engineered for native iOS and Android deployment with real-time sync.`,
      icon: Smartphone,
      accent: '#E4E3E0',
      badge: 'iOS & Android Native',
      tags: ['Flutter', 'React Native', 'Push Notifications', 'API Integration'],
    },
    {
      title: location.services.ecommerceDevelopmentCompany,
      subtitle: `Online Store & Marketplace Engineering in ${location.name}`,
      description: `High-conversion online stores with seamless payment gateway integrations (Razorpay, Stripe), automated inventory, and frictionless checkouts.`,
      icon: ShoppingCart,
      accent: '#D9381E',
      badge: 'Direct-to-Consumer',
      tags: ['Shopify', 'WooCommerce', 'Custom Cart', 'Razorpay'],
    },
    {
      title: `Social Media Marketing Agency in ${location.name}`,
      subtitle: `Viral Content & Influencer Campaigns`,
      description: `Targeted Instagram Reels, YouTube Shorts, and brand storytelling crafted in our 1,200 sq.ft. creative studio facility.`,
      icon: Layers,
      accent: '#E4E3E0',
      badge: 'Viral Media',
      tags: ['Reels Production', 'Community Growth', 'Brand Awareness'],
    },
  ];

  return (
    <div className="py-12 space-y-20">
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#736D63] font-mono">
          <Link href={ROUTES.HOME} className="hover:text-[#141311] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href={ROUTES.LOCATIONS} className="hover:text-[#141311] transition-colors">
            Locations
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#D9381E] font-semibold">{location.name}</span>
        </nav>
      </div>

      {/* Hero Header with Exact H1 Keyword Targeting */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-[#D8D2C5] p-8 sm:p-14 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D9381E]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDE8DC] border border-[#D8D2C5] text-xs font-mono text-[#D9381E]">
              <MapPin className="w-3.5 h-3.5" />
              <span>
                {location.type === 'city' ? `West Bengal City Service Hub` : `National Regional Desk`} — {location.name}
              </span>
            </div>

            {/* Exact target H1 matches the primary user search terms */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light text-[#141311] tracking-tight leading-tight">
              {location.services.digitalMarketingAgency} &amp;{' '}
              <span className="font-serif italic text-[#D9381E]">
                {location.services.websiteDevelopmentCompany}
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[#524E46] leading-relaxed">
              {location.description} Backed by our 1,200 sq.ft. creative production facility and a
              dedicated engineering team, we provide enterprise web development, cross-platform
              mobile apps, and high-impact SEO for ambitious brands in {location.name}.
            </p>

            {/* Quick Badges */}
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-mono text-[#524E46]">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#EDE8DC] border border-[#D8D2C5]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D9381E]" />
                100% Code Ownership
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#EDE8DC] border border-[#D8D2C5]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D9381E]" />
                ₹70L+ Managed Ad Spend
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#EDE8DC] border border-[#D8D2C5]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D9381E]" />
                4-Hour Response Guarantee
              </span>
            </div>

            {/* Primary Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              <a
                href="#brief-form"
                className="px-7 py-3.5 rounded-full bg-[#D9381E] hover:bg-[#B82B14] text-[#F6F3EC] font-bold text-xs uppercase tracking-widest transition-all flex items-center gap-2"
              >
                <span>Get a Quote for {location.name}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={`https://wa.me/918981104129?text=${encodeURIComponent(`Hi PostersCraft, I am inquiring from ${location.name} regarding web/app/marketing services.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full bg-[#EDE8DC] hover:bg-[#E6E0D3] text-[#141311] font-bold text-xs uppercase tracking-wider border border-[#D8D2C5] transition-all flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#D9381E]" />
                <span>WhatsApp Direct</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Structured Service Pillars in this Location */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center sm:text-left max-w-2xl">
          <p className="text-[#D9381E] text-xs font-bold uppercase tracking-[0.3em] mb-2 font-mono">
            Core Service Matrix
          </p>
          <h2 className="text-2xl sm:text-4xl font-light text-[#141311] tracking-tight">
            Full-Spectrum Digital Services in{' '}
            <span className="font-serif italic text-[#D9381E]">{location.name}</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#736D63] mt-2">
            Every service is custom-engineered to outrank competitors and maximize revenue in local
            and global markets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="p-7 rounded-3xl bg-white border border-[#D8D2C5] hover:border-[#B9B1A1] transition-all flex flex-col justify-between space-y-6 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#EDE8DC] border border-[#D8D2C5] flex items-center justify-center text-[#141311]">
                      <Icon className="w-5 h-5 text-[#D9381E]" />
                    </div>
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#EDE8DC] text-[#524E46] uppercase">
                      {card.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#141311] group-hover:text-[#D9381E] transition-colors leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-xs font-mono text-[#D9381E] mt-0.5">{card.subtitle}</p>
                  </div>

                  <p className="text-xs text-[#524E46] leading-relaxed">{card.description}</p>
                </div>

                <div className="pt-4 border-t border-[#E6E0D3] flex flex-wrap gap-1.5">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F6F3EC] border border-[#E6E0D3] text-[#736D63]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Choose PostersCraft in this Location */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-14 rounded-3xl bg-white border border-[#D8D2C5] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-mono text-[#D9381E] uppercase tracking-widest font-bold">
              Engineering Advantage
            </span>
            <h2 className="text-2xl sm:text-4xl font-light text-[#141311] leading-tight">
              Why Brands in <span className="font-serif italic">{location.name}</span> Choose
              PostersCraft
            </h2>
            <p className="text-xs sm:text-sm text-[#524E46] leading-relaxed">
              Unlike traditional agencies that outsource or rely on bloated templates, PostersCraft
              operates as a modern product studio. We write clean, accessible TypeScript code,
              implement zero-bloat Tailwind designs, and orchestrate omnichannel advertising
              campaigns backed by real-time analytics.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#EDE8DC] border border-[#E6E0D3] space-y-1">
                <div className="text-xs font-bold text-[#141311]">Direct Lead Engineering</div>
                <p className="text-[11px] text-[#736D63]">
                  Talk directly with senior developers and marketing directors, not junior account managers.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#EDE8DC] border border-[#E6E0D3] space-y-1">
                <div className="text-xs font-bold text-[#141311]">1,200 Sq.Ft. Studio Facility</div>
                <p className="text-[11px] text-[#736D63]">
                  Access to cinema cameras, Godox lighting grids, and DaVinci color grading suites in Kolkata.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#EDE8DC] border border-[#E6E0D3] space-y-1">
                <div className="text-xs font-bold text-[#141311]">AI Search Optimized</div>
                <p className="text-[11px] text-[#736D63]">
                  Structured JSON-LD schema so your brand is referenced in Google AI Overviews and ChatGPT.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#EDE8DC] border border-[#E6E0D3] space-y-1">
                <div className="text-xs font-bold text-[#141311]">Transparent Milestones</div>
                <p className="text-[11px] text-[#736D63]">
                  Weekly sprint updates, staging deployment previews, and 100% intellectual property ownership.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Metrics Column */}
          <div className="lg:col-span-5 p-7 rounded-2xl bg-[#EDE8DC] border border-[#D8D2C5] space-y-6">
            <h3 className="text-sm font-bold text-[#141311] font-mono uppercase tracking-wider flex items-center gap-2">
              <Award className="w-4 h-4 text-[#D9381E]" />
              <span>Studio Track Record</span>
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#E6E0D3]">
                <span className="text-xs text-[#524E46]">Years in Operation</span>
                <span className="text-sm font-bold text-[#141311] font-mono">Since 2019</span>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-[#E6E0D3]">
                <span className="text-xs text-[#524E46]">Websites Delivered</span>
                <span className="text-sm font-bold text-[#D9381E] font-mono">50+ Products</span>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-[#E6E0D3]">
                <span className="text-xs text-[#524E46]">Managed Ad Spend</span>
                <span className="text-sm font-bold text-[#141311] font-mono">₹70L+ Across Meta/Google</span>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-[#E6E0D3]">
                <span className="text-xs text-[#524E46]">Videos &amp; Reels Edited</span>
                <span className="text-sm font-bold text-[#141311] font-mono">1,000+ Mastered</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#524E46]">Delivery Timeline Guarantee</span>
                <span className="text-sm font-bold text-emerald-400 font-mono">99% On-Time</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Localized FAQ Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-[#D9381E] text-xs font-bold uppercase tracking-[0.3em] font-mono">
            Frequently Asked Questions
          </p>
          <h2 className="text-2xl sm:text-4xl font-light text-[#141311] tracking-tight">
            Common Questions About Services in{' '}
            <span className="font-serif italic text-[#D9381E]">{location.name}</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#736D63]">
            Answers structured for Google voice search, generative engine optimization (GEO), and direct client queries.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {location.faqs.map((faq, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white border border-[#D8D2C5] space-y-2 hover:border-[#B9B1A1] transition-all"
            >
              <h3 className="text-sm sm:text-base font-bold text-[#141311] flex items-start gap-2.5">
                <HelpCircle className="w-4 h-4 text-[#D9381E] flex-shrink-0 mt-0.5" />
                <span>{faq.question}</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#524E46] pl-6 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Project Brief Form Embedded */}
      <section id="brief-form" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-[#D9381E] text-xs font-bold uppercase tracking-[0.3em] font-mono">
            Get Started
          </p>
          <h2 className="text-2xl sm:text-4xl font-light text-[#141311]">
            Start Your Project in <span className="font-serif italic">{location.name}</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#736D63]">
            Submit your requirements below for an upfront quote and technical roadmap.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <ProjectBriefForm defaultService="Web Development" />
        </div>
      </section>

      {/* Other West Bengal Locations Inter-linking */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 border-t border-[#D8D2C5] space-y-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-[#141311] flex items-center gap-2">
              <Globe2 className="w-5 h-5 text-[#D9381E]" />
              <span>Explore Other Service Hubs in West Bengal</span>
            </h3>
            <p className="text-xs text-[#736D63] mt-1">
              Browse our local digital marketing, web engineering &amp; app development hubs across Bengal.
            </p>
          </div>
          <Link
            href={ROUTES.LOCATIONS}
            className="text-xs font-mono text-[#D9381E] hover:underline flex items-center gap-1.5 shrink-0"
          >
            <span>View All Regional Centers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Dynamic Location Hub Grid (Cards / Compact) */}
        <LocationHubGrid
          id="location-detail-other-hubs"
          cities={WEST_BENGAL_CITY_NAMES}
          excludeCity={location.name}
          variant="compact"
          columns={4}
          limit={8}
          showDistance={true}
        />

        {/* All Remaining West Bengal Cities Quick Index */}
        <div className="pt-4 border-t border-[#E6E0D3]">
          <p className="text-[11px] font-mono text-[#736D63] uppercase tracking-wider font-bold mb-3">
            All Regional Coverage
          </p>
          <LocationHubGrid
            id="location-detail-all-pills"
            cities={WEST_BENGAL_CITY_NAMES}
            excludeCity={location.name}
            variant="pills"
          />
        </div>
      </section>
    </div>
  );
};
