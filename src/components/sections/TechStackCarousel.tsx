import React, { useState } from 'react';
import { Code2, Smartphone, Video, Palette, TrendingUp } from 'lucide-react';

interface TechCategory {
  title: string;
  shortTitle: string;
  icon: React.FC<{ className?: string }>;
  tools: { name: string; tag: string; desc: string }[];
}

const techCategories: TechCategory[] = [
  {
    title: 'Frontend & Web Engineering',
    shortTitle: 'Web & Frontend',
    icon: Code2,
    tools: [
      { name: 'React 19', tag: 'Core Framework', desc: 'Component architecture with latest concurrent hooks' },
      { name: 'Next.js', tag: 'SSR & SSG', desc: 'Hybrid rendering with edge streaming & static generation' },
      { name: 'TypeScript', tag: 'Type Safety', desc: 'Strict compile-time verification & zero runtime bugs' },
      { name: 'Tailwind CSS v4', tag: 'Styling', desc: 'Ultra-lean utility design tokens & responsive CSS' },
      { name: 'Node.js', tag: 'Backend Runtime', desc: 'High-throughput microservices & asynchronous API I/O' },
      { name: 'PostgreSQL', tag: 'Database', desc: 'Reliable relational persistence & complex indexing' },
    ],
  },
  {
    title: 'Cross-Platform Mobile',
    shortTitle: 'Mobile Apps',
    icon: Smartphone,
    tools: [
      { name: 'Flutter', tag: 'Google SDK', desc: '60fps compiled native code for iOS & Android' },
      { name: 'React Native', tag: 'Hybrid Mobile', desc: 'JavaScript bridges with native OS component bindings' },
      { name: 'Expo', tag: 'EAS Tooling', desc: 'Over-the-air updates & streamlined store submission' },
      { name: 'Firebase', tag: 'Cloud Mobile', desc: 'Push notifications, crashlytics & offline syncing' },
    ],
  },
  {
    title: 'Post-Production & Video',
    shortTitle: 'Video & Motion',
    icon: Video,
    tools: [
      { name: 'DaVinci Resolve Studio', tag: 'Color Grading', desc: 'Hardware-calibrated node-based 4K film mastering' },
      { name: 'Adobe Premiere Pro', tag: 'Editorial NLE', desc: 'Multi-cam synchronization & narrative pacing' },
      { name: 'After Effects', tag: 'Motion Graphics', desc: 'Kinetic typography, 3D tracking & visual effects' },
      { name: 'iZotope RX', tag: 'Audio Restoration', desc: 'Spectral de-noise, de-click & master vocal clarity' },
    ],
  },
  {
    title: 'Visual Identity & Creative',
    shortTitle: 'Design & Brand',
    icon: Palette,
    tools: [
      { name: 'Figma', tag: 'UI / UX Design', desc: 'Responsive auto-layouts, atomic design systems & prototypes' },
      { name: 'Adobe Illustrator', tag: 'Vector Branding', desc: 'Mathematical logo geometry & infinite print scalability' },
      { name: 'Adobe Photoshop', tag: 'Compositing', desc: 'High-end frequency separation & commercial photo retouching' },
      { name: 'Cinema 4D', tag: '3D Renders', desc: 'Photorealistic product animations & dynamic simulations' },
    ],
  },
  {
    title: 'Growth, SEO & Paid Media',
    shortTitle: 'Growth & SEO',
    icon: TrendingUp,
    tools: [
      { name: 'Google Search Console', tag: 'Search Health', desc: 'Indexation monitoring & structured data validation' },
      { name: 'Ahrefs / SEMrush', tag: 'Keyword Intelligence', desc: 'Backlink auditing & high-intent SERP gap analysis' },
      { name: 'Meta Ads Manager', tag: 'Paid Acquisition', desc: 'CAPI server-side event tracking & dynamic product ads' },
      { name: 'Google Tag Manager', tag: 'Attribution', desc: 'Accurate event pipelines with zero code bloat' },
    ],
  },
];

export const TechStackCarousel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);

  return (
    <section className="py-16 sm:py-24 bg-[#EDE8DC] border-b border-[#D8D2C5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#141311]">
            Engineered with Modern,{' '}
            <span className="font-serif italic font-normal text-[#D9381E]">Production Tooling</span>
          </h2>
          <p className="mt-3 text-sm text-[#524E46]">
            We avoid outdated legacy stacks. Every system is built on proven, fast technologies.
          </p>
        </div>

        {/* Responsive Segmented Tags Bar: Clean wrap on mobile, no clipped edges */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-10">
          {techCategories.map((cat, idx) => {
            const Icon = cat.icon;
            const isActive = activeTab === idx;

            return (
              <button
                key={cat.title}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#141311] text-[#F6F3EC]'
                    : 'bg-white text-[#524E46] hover:text-[#141311] border border-[#D8D2C5]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#D9381E]' : 'text-[#736D63]'}`} />
                <span className="inline sm:hidden whitespace-nowrap">{cat.shortTitle}</span>
                <span className="hidden sm:inline whitespace-nowrap">{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Header */}
        <div className="flex items-center justify-between mb-4 px-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#D9381E]" />
            <span className="text-xs sm:text-sm font-semibold text-[#141311]">
              {techCategories[activeTab].title}
            </span>
          </div>
          <span className="text-xs font-mono text-[#736D63] tabular-nums">
            {techCategories[activeTab].tools.length} Production Tools
          </span>
        </div>

        {/* Active Tab Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {techCategories[activeTab].tools.map((tool) => (
            <div
              key={tool.name}
              className="paper-sheet paper-sheet-hover p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-display font-bold text-[#141311] text-base">{tool.name}</span>
                  <span className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-md bg-[#F6F3EC] text-[#D9381E] border border-[#D8D2C5]">
                    {tool.tag}
                  </span>
                </div>
                <p className="text-xs text-[#524E46] leading-relaxed">{tool.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
