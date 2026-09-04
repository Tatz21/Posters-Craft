import { BlogPost } from '../types';

export const blogPostsData: BlogPost[] = [
  {
    id: 'nextjs-core-web-vitals-guide',
    slug: 'nextjs-core-web-vitals-guide',
    title: 'Optimizing Next.js for Sub-Second Core Web Vitals: A Practical Engineering Guide',
    excerpt: 'How we consistently achieve 95+ PageSpeed scores and sub-second Largest Contentful Paint (LCP) on modern production web applications.',
    category: 'Engineering',
    author: {
      name: 'PostersCraft Engineering Team',
      role: 'Full-Stack Architecture',
    },
    publishedDate: '2026-08-20',
    readTime: '6 min read',
    tags: ['Next.js', 'Core Web Vitals', 'Performance', 'React', 'TypeScript'],
    content: [
      'Core Web Vitals are no longer just performance benchmarks; they are primary ranking factors in Google search algorithm. In modern client-server web apps, achieving a Largest Contentful Paint (LCP) under 1.2 seconds requires disciplined engineering across font loading, image compression, and script execution.',
      'Key Optimization 1: Zero Render-Blocking Resources. When delivering fonts, preconnect to font servers and use modern font-display: swap. Pair system fonts for initial render to prevent Cumulative Layout Shift (CLS).',
      'Key Optimization 2: Modern Image Formats & Proper Aspect Ratios. Always serve WebP or AVIF with explicit width and height attributes. This prevents the browser layout engine from reflowing the page during image decoding.',
      'Key Optimization 3: Smart Code Splitting. Defer non-critical analytics, heatmaps, and chat widgets until after the page reaches Idle. At PostersCraft, we ensure our clients websites launch with sub-second performance out of the box.',
    ],
  },
  {
    id: 'scaling-meta-ads-roas-playbook',
    slug: 'scaling-meta-ads-roas-playbook',
    title: 'The ₹1 Crore Ad Spend Playbook: Creative Strategies that Beat Ad Fatigue',
    excerpt: 'Analyzing the visual patterns, copywriting structures, and testing frameworks that drive consistent 5x+ ROAS across Facebook and Instagram ads.',
    category: 'Marketing',
    author: {
      name: 'PostersCraft Growth Team',
      role: 'Performance Marketing',
    },
    publishedDate: '2026-08-12',
    readTime: '5 min read',
    tags: ['Meta Ads', 'ROAS', 'Performance Creative', 'Growth'],
    content: [
      'In today’s automated Meta Ads ecosystem, media buying hacks have taken a back seat to high-performing creative assets. Creative is now the primary lever for audience segmentation and algorithmic efficiency.',
      'Pattern Interrupts: The first 1.5 seconds of a video ad or the dominant focal point of a static image determine 80% of click-through performance. High visual contrast and unambiguous problem statements stop mindless scrolling.',
      'Message Hierarchy: Avoid overwhelming viewers with multiple offers. A winning ad focuses on one specific emotional pain point, demonstrates the immediate solution, and features a clear, low-friction call to action.',
      'Continuous Variation Testing: Test 3 distinct hooks against 2 visual styles every 10 days to stay ahead of creative fatigue and keep your acquisition costs low.',
    ],
  },
  {
    id: 'davinci-resolve-color-grading-workflow',
    slug: 'davinci-resolve-color-grading-workflow',
    title: 'Building a Broadcast-Grade Color Grading Pipeline in DaVinci Resolve',
    excerpt: 'A behind-the-scenes look at how our Baguiati post-production studio handles multi-camera color management for commercial films and wedding cinema.',
    category: 'Video Production',
    author: {
      name: 'PostersCraft Post-Production Team',
      role: 'Cinematography & Color',
    },
    publishedDate: '2026-07-28',
    readTime: '7 min read',
    tags: ['DaVinci Resolve', 'Color Grading', 'Video Editing', '4K Cinema'],
    content: [
      'Matching footage shot across different sensor architectures—such as Sony S-Log3 and Canon C-Log2—requires strict color management rather than haphazard creative adjustments.',
      'DaVinci YRGB Color Managed: By working in a unified wide gamut color space (such as DaVinci Wide Gamut / Intermediate), clips from different cameras are normalized automatically into a consistent tonal baseline.',
      'Skin Tone Protection: Using node trees with dedicated parallel mixers allows colorists to adjust atmospheric background tones while isolating and protecting natural skin tone vectors.',
      'Delivery Standards: Whether mastering for mobile OLED screens or high-brightness HDR displays, calibrated reference monitors and proper REC.709 gamma tags ensure your video looks identical everywhere.',
    ],
  },
];
