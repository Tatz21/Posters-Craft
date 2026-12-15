import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clientsData } from '../../content/clients';
import { Link } from '../../lib/router';
import { ROUTES } from '../../lib/links';
import {
  Star,
  ChevronLeft,
  ChevronRight,
  Quote,
  TrendingUp,
  CheckCircle2,
  ExternalLink,
  Pause,
  Play,
  ArrowRight,
  ShieldCheck,
  Building2,
  Award,
} from 'lucide-react';

export interface TestimonialItem {
  id: string;
  clientName: string;
  industry: string;
  category: 'All' | 'Real Estate & Travel' | 'Tech & Enterprise' | 'Creative & Media' | 'E-Commerce';
  services: string[];
  quote: string;
  author: string;
  role: string;
  rating: number;
  metrics: string;
  metricHighlight?: string;
  website?: string;
  location?: string;
}

export const TESTIMONIALS_LIST: TestimonialItem[] = [
  {
    id: 'phoenix-real-esthetic',
    clientName: 'Phoenix Real Esthetic',
    industry: 'Real Estate & Luxury Properties',
    category: 'Real Estate & Travel',
    services: ['Web Development', 'SEO Optimization', 'Lead Gen Funnels'],
    quote:
      'PostersCraft completely transformed our digital property search experience. The speed of our new portal and the automated WhatsApp inquiry system boosted our high-value client bookings dramatically. They are our permanent engineering partners.',
    author: 'Rajiv Sharma',
    role: 'Managing Director',
    rating: 5,
    metrics: '180% Increase in qualified buyer leads within 90 days',
    metricHighlight: '+180% Qualified Leads',
    website: 'https://phoenixrealesthetic.com',
    location: 'Kolkata, WB',
  },
  {
    id: 'phoenix-travelopedia',
    clientName: 'Phoenix Travelopedia',
    industry: 'Travel & International Tourism',
    category: 'Real Estate & Travel',
    services: ['Custom Next.js Booking Platform', 'Travel Itinerary Builder', 'SEO'],
    quote:
      'Their technical execution was extraordinary. The customized travel itinerary builder made booking complex international vacation packages simple for our clients. Mobile bounce rates plummeted immediately upon launch.',
    author: 'Sunita Majumdar',
    role: 'Head of Operations',
    rating: 5,
    metrics: '0.9s PageSpeed LCP across all mobile device tests',
    metricHighlight: '0.9s Mobile LCP',
    website: 'https://phoenixtravelopedia.com',
    location: 'Salt Lake, Kolkata',
  },
  {
    id: 'efiling-infotech',
    clientName: 'EFiling Infotech',
    industry: 'Enterprise IT & Software Services',
    category: 'Tech & Enterprise',
    services: ['Corporate Web Development', 'Brand Architecture', 'Technical SEO'],
    quote:
      'We needed a technology partner that understood modern software architecture deeply. PostersCraft delivered an enterprise-grade website that communicates our credibility clearly to international prospects.',
    author: 'Debashis Mukherjee',
    role: 'Chief Technology Officer',
    rating: 5,
    metrics: 'Ranked #1 for regional enterprise IT compliance keywords',
    metricHighlight: '#1 Google Rank',
    website: 'https://efilinginfotech.in',
    location: 'New Town, Kolkata',
  },
  {
    id: 'lumina-studio',
    clientName: 'Lumina Studio',
    industry: 'Creative Photography & Media House',
    category: 'Creative & Media',
    services: ['Mobile App Development', 'Studio Booking Platform', 'Video Post-Production'],
    quote:
      'The Flutter mobile app and on-site Baguiati studio workflow they set up completely streamlined our photoshoot booking and photo delivery process. Our clients love the instant preview and download speeds.',
    author: 'Arjun Sen',
    role: 'Creative Studio Director',
    rating: 5,
    metrics: '10,000+ app bookings handled seamlessly with zero downtime',
    metricHighlight: '10,000+ App Bookings',
    website: 'https://www.luminastudio.in/',
    location: 'Baguiati, Kolkata',
  },
  {
    id: 'the-timeliners-kolkata',
    clientName: 'The Timeliners Kolkata',
    industry: 'Cinematic Wedding & Commercial Film',
    category: 'Creative & Media',
    services: ['Video Editing', 'DaVinci Resolve Color Grading', 'Viral Reels Strategy'],
    quote:
      'The color grading, audio mixing, and pacing from PostersCraft editing team gave our wedding films an unmistakably cinematic feel that our couples fall in love with. Our social reach expanded tenfold.',
    author: 'Rounak Roy',
    role: 'Lead Cinematographer',
    rating: 5,
    metrics: 'Over 2.4 Million cumulative views across Instagram Reels & YouTube',
    metricHighlight: '2.4M+ Viral Views',
    website: 'https://www.thetimelinerskolkata.com/',
    location: 'South Kolkata',
  },
  {
    id: 'vastraa-studio',
    clientName: 'Vastraa Studio',
    industry: 'Fashion & Luxury E-Commerce',
    category: 'E-Commerce',
    services: ['Headless E-Commerce Store', 'Studio Product Shoots', 'Performance Meta Ads'],
    quote:
      'From organizing lighting in their studio to engineering our high-velocity online storefront, PostersCraft delivered a complete, high-converting digital presence that scaled our direct-to-consumer sales nationwide.',
    author: 'Pooja Agarwal',
    role: 'Founder & Head Designer',
    rating: 5,
    metrics: '+240% online checkout conversion increase with sub-second page loads',
    metricHighlight: '+240% Checkout Conversion',
    website: 'https://posterscraft.com/portfolio#vastraa',
    location: 'Park Street, Kolkata',
  },
  {
    id: 'pulse-fitness',
    clientName: 'Pulse Fitness & Crossfit',
    industry: 'Health, Wellness & Athletics',
    category: 'All',
    services: ['Lead Generation Funnels', 'High-Converting Landing Pages', 'Video Ads'],
    quote:
      'PostersCraft executed our launch campaign with precision. The dynamic video teasers and multi-step WhatsApp membership funnel filled our premier cohort within 3 weeks of opening our doors.',
    author: 'Vikramaditya Bose',
    role: 'Founder & Head Coach',
    rating: 5,
    metrics: 'Filled 120 annual memberships in 21 days with 5.2x ad spend return',
    metricHighlight: '5.2x Return on Ad Spend',
    website: 'https://posterscraft.com/portfolio#pulse',
    location: 'Madhyamgram, WB',
  },
];

interface TestimonialsProps {
  id?: string;
  title?: string;
  subtitle?: string;
}

export const Testimonials: React.FC<TestimonialsProps> = ({
  id = 'testimonials',
  title,
  subtitle,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [direction, setDirection] = useState<number>(1);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);

  const categories = ['All', 'Real Estate & Travel', 'Tech & Enterprise', 'Creative & Media', 'E-Commerce'];

  const filteredItems = TESTIMONIALS_LIST.filter((item) => {
    if (selectedCategory === 'All') return true;
    return item.category === selectedCategory;
  });

  // Clamp current index if filtered array changes
  const activeIndex = currentIndex % filteredItems.length;
  const currentStory = filteredItems[activeIndex] || filteredItems[0];

  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % filteredItems.length);
  }, [filteredItems.length]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  }, [filteredItems.length]);

  // Auto-play timer (6 seconds)
  useEffect(() => {
    if (isPaused || filteredItems.length <= 1) return;

    autoPlayTimerRef.current = setInterval(() => {
      handleNext();
    }, 6500);

    return () => {
      if (autoPlayTimerRef.current) {
        clearInterval(autoPlayTimerRef.current);
      }
    };
  }, [isPaused, filteredItems.length, handleNext]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      handlePrev();
    }
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 40 : -40,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: 'spring' as const, stiffness: 350, damping: 30 },
        opacity: { duration: 0.35 },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -40 : 40,
      opacity: 0,
      transition: {
        x: { type: 'spring' as const, stiffness: 350, damping: 30 },
        opacity: { duration: 0.25 },
      },
    }),
  };

  return (
    <section
      id={id}
      className="py-20 sm:py-28 bg-[#F6F3EC] border-b border-[#D8D2C5] relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label="Client Success Stories Carousel"
    >
      {/* Ambient Studio Lighting Backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#D9381E]/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D9381E] animate-pulse" />
              <p className="text-[#D9381E] text-xs font-bold uppercase tracking-[0.3em]">
                Verified Client Stories
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#141311] tracking-tight">
              {title || (
                <>
                  Proven Results.{' '}
                  <span className="font-serif italic text-[#D9381E]">Lasting Partnerships.</span>
                </>
              )}
            </h2>
            <p className="text-sm sm:text-base text-[#524E46] leading-relaxed">
              {subtitle ||
                'Hear how our engineering team, creative production suite, and search specialists drive measurable ROI and accelerated growth for ambitious organizations.'}
            </p>
          </div>

          {/* Carousel Manual Controls & Auto-play status */}
          <div className="flex items-center gap-3 self-start md:self-end">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="p-2.5 rounded-full bg-white border border-[#D8D2C5] text-[#524E46] hover:text-[#141311] hover:border-[#B9B1A1] transition-all text-xs flex items-center justify-center"
              aria-label={isPaused ? 'Resume auto-play' : 'Pause auto-play'}
              title={isPaused ? 'Resume auto-play' : 'Pause auto-play'}
            >
              {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                className="p-3 rounded-full bg-white border border-[#D8D2C5] text-[#524E46] hover:text-[#141311] hover:border-[#D9381E]/60 hover:bg-[#EDE8DC] transition-all"
                aria-label="Previous client testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="p-3 rounded-full bg-white border border-[#D8D2C5] text-[#524E46] hover:text-[#141311] hover:border-[#D9381E]/60 hover:bg-[#EDE8DC] transition-all"
                aria-label="Next client testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setCurrentIndex(0);
              }}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-[#D9381E] text-[#F6F3EC]'
                  : 'bg-white text-[#524E46] hover:text-[#141311] hover:bg-[#EDE8DC] border border-[#D8D2C5]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Carousel Showcase Card */}
        <div className="relative min-h-[420px] sm:min-h-[380px] rounded-3xl bg-white border border-[#D8D2C5] p-6 sm:p-10 lg:p-12 shadow-2xl overflow-hidden flex flex-col justify-between">
          {/* Subtle Accent Glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#D9381E]/10 rounded-full blur-3xl pointer-events-none" />

          {/* Animated Slide Container */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentStory.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="space-y-8"
            >
              {/* Top Row: Client Info & Metric Badge */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D8D2C5] pb-6">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-xl sm:text-2xl font-bold text-[#141311]">
                      {currentStory.clientName}
                    </span>
                    {currentStory.website && (
                      <a
                        href={currentStory.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-w-[44px] min-h-[44px] p-2.5 rounded-lg bg-white/[0.05] border border-[#D8D2C5] hover:bg-[#EDE8DC] text-[#524E46] hover:text-[#D9381E] transition-colors inline-flex items-center justify-center"
                        aria-label={`Visit ${currentStory.clientName} website in a new tab`}
                        title={`Visit ${currentStory.clientName} website`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-[#524E46] font-mono">
                    <span>{currentStory.industry}</span>
                    {currentStory.location && (
                      <>
                        <span className="text-neutral-500">•</span>
                        <span>{currentStory.location}</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Outcome Metric Chip */}
                {currentStory.metricHighlight && (
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#10B981]/10 border border-[#10B981]/30 text-[#10B981] text-xs font-mono font-bold self-start sm:self-center">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>{currentStory.metricHighlight}</span>
                  </div>
                )}
              </div>

              {/* Central Testimonial Quote */}
              <div className="relative pl-6 sm:pl-8 border-l-2 border-[#D9381E]">
                <Quote className="absolute -top-3 -left-3.5 w-6 h-6 text-[#D9381E] fill-[#D9381E]/20" />
                <p className="text-lg sm:text-2xl font-serif italic text-[#141311] leading-relaxed">
                  &ldquo;{currentStory.quote}&rdquo;
                </p>
              </div>

              {/* Bottom Row: Author details, Stars, and Services provided */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-4">
                {/* Author Info & Star Rating */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#EDE8DC] border border-[#D8D2C5] flex items-center justify-center text-[#D9381E] font-bold font-mono text-base">
                    {currentStory.author.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#141311]">
                      {currentStory.author}
                    </div>
                    <div className="text-xs text-[#736D63]">
                      {currentStory.role}, {currentStory.clientName}
                    </div>
                    {/* Stars */}
                    <div className="flex items-center gap-1 mt-1 text-[#D9381E]">
                      {[...Array(currentStory.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#D9381E]" />
                      ))}
                      <span className="text-[10px] text-[#736D63] font-mono ml-1.5 font-medium">
                        Verified 5.0 Review
                      </span>
                    </div>
                  </div>
                </div>

                {/* Studio Services Applied */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] text-[#736D63] uppercase font-mono tracking-wider mr-1">
                    Services:
                  </span>
                  {currentStory.services.map((svc) => (
                    <span
                      key={svc}
                      className="text-[11px] font-mono px-3 py-1 rounded-full bg-[#EDE8DC] text-[#524E46] border border-[#E6E0D3]"
                    >
                      {svc}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Auto-play Visual Progress & Indicator Pips */}
          <div className="mt-8 pt-6 border-t border-[#D8D2C5] flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Slide Index Indicators */}
            <div className="flex items-center gap-2">
              {filteredItems.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setDirection(idx > activeIndex ? 1 : -1);
                      setCurrentIndex(idx);
                    }}
                    className="min-w-[36px] min-h-[44px] py-3 px-1 flex items-center justify-center focus:outline-none"
                    aria-label={`Go to slide ${idx + 1}: ${item.clientName}`}
                  >
                    <span
                      className={`h-2 rounded-full transition-all duration-300 block ${
                        isActive
                          ? 'w-8 bg-[#D9381E]'
                          : 'w-2.5 bg-[#EDE8DC] hover:bg-[#EDE8DC]'
                      }`}
                    />
                  </button>
                );
              })}
              <span className="text-xs font-mono text-[#524E46] ml-2">
                0{activeIndex + 1} / 0{filteredItems.length}
              </span>
            </div>

            {/* Quick Link to full client roster */}
            <div className="flex items-center gap-4 text-xs">
              <Link
                href={ROUTES.CLIENTS}
                className="min-h-[44px] inline-flex items-center gap-1.5 text-[#524E46] hover:text-[#141311] transition-colors"
              >
                <span>View all 100+ clients</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D9381E]" />
              </Link>
              <span className="text-neutral-500">•</span>
              <Link
                href={ROUTES.CASE_STUDIES}
                className="min-h-[44px] inline-flex items-center gap-1.5 text-[#524E46] hover:text-[#141311] transition-colors"
              >
                <span>In-depth case studies</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D9381E]" />
              </Link>
            </div>
          </div>
        </div>

        {/* High-Contrast Social Proof Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
          <div className="p-5 rounded-2xl bg-white border border-[#E6E0D3] text-center">
            <div className="text-2xl sm:text-3xl font-light font-mono text-[#141311]">100+</div>
            <div className="text-xs text-[#736D63] font-sans mt-1">Clients &amp; Partners</div>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-[#E6E0D3] text-center">
            <div className="text-2xl sm:text-3xl font-light font-mono text-[#10B981]">5.0★</div>
            <div className="text-xs text-[#736D63] font-sans mt-1">Average Client Rating</div>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-[#E6E0D3] text-center">
            <div className="text-2xl sm:text-3xl font-light font-mono text-[#D9381E]">50+</div>
            <div className="text-xs text-[#736D63] font-sans mt-1">Platforms &amp; Apps Shipped</div>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-[#E6E0D3] text-center">
            <div className="text-2xl sm:text-3xl font-light font-mono text-[#141311]">100%</div>
            <div className="text-xs text-[#736D63] font-sans mt-1">On-Time Milestones</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
