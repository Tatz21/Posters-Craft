import { servicesData } from '../content/services';
import { WEST_BENGAL_CITY_NAMES, INDIAN_STATE_NAMES } from '../config/keywords';

export interface SitemapEntry {
  url: string;
  lastmod: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
}

/**
 * Returns a comprehensive list of all indexed routes across PostersCraft,
 * including root pages, all specialized services, and all regional location hubs.
 */
export function getAllSitemapUrls(baseUrl: string = 'https://posterscraft.com'): SitemapEntry[] {
  const domain = baseUrl.replace(/\/$/, '');
  const today = new Date().toISOString().split('T')[0];

  const entries: SitemapEntry[] = [
    // 1. Core Primary Studio Pages
    { url: `${domain}/`, lastmod: today, changefreq: 'daily', priority: 1.0 },
    { url: `${domain}/services`, lastmod: today, changefreq: 'weekly', priority: 0.95 },
    { url: `${domain}/products`, lastmod: today, changefreq: 'weekly', priority: 0.9 },
    { url: `${domain}/locations`, lastmod: today, changefreq: 'weekly', priority: 0.95 },
    { url: `${domain}/pricing`, lastmod: today, changefreq: 'weekly', priority: 0.85 },
    { url: `${domain}/portfolio`, lastmod: today, changefreq: 'weekly', priority: 0.85 },
    { url: `${domain}/case-studies`, lastmod: today, changefreq: 'weekly', priority: 0.85 },
    { url: `${domain}/studio`, lastmod: today, changefreq: 'weekly', priority: 0.8 },
    { url: `${domain}/clients`, lastmod: today, changefreq: 'monthly', priority: 0.8 },
    { url: `${domain}/about`, lastmod: today, changefreq: 'monthly', priority: 0.8 },
    { url: `${domain}/blog`, lastmod: today, changefreq: 'weekly', priority: 0.8 },
    { url: `${domain}/faq`, lastmod: today, changefreq: 'weekly', priority: 0.75 },
    { url: `${domain}/contact`, lastmod: today, changefreq: 'monthly', priority: 0.85 },

    // 2. Legal & Compliance Pages
    { url: `${domain}/privacy-policy`, lastmod: today, changefreq: 'yearly', priority: 0.5 },
    { url: `${domain}/terms`, lastmod: today, changefreq: 'yearly', priority: 0.5 },
    { url: `${domain}/refund-policy`, lastmod: today, changefreq: 'yearly', priority: 0.5 },
  ];

  // 3. Core Specialized Services (Direct Canonical URLs)
  servicesData.forEach((service) => {
    // Direct canonical path
    entries.push({
      url: `${domain}/${service.slug}`,
      lastmod: today,
      changefreq: 'weekly',
      priority: 0.9,
    });
    // Nested path
    entries.push({
      url: `${domain}/services/${service.slug}`,
      lastmod: today,
      changefreq: 'weekly',
      priority: 0.85,
    });
  });

  // 4. West Bengal City Location Hubs (High Priority Regional SEO)
  WEST_BENGAL_CITY_NAMES.forEach((cityName) => {
    const slug = cityName.toLowerCase().replace(/\s+/g, '-');
    entries.push({
      url: `${domain}/locations/${slug}`,
      lastmod: today,
      changefreq: 'weekly',
      priority: slug === 'kolkata' ? 0.95 : 0.85,
    });
  });

  // 5. National State & UT Location Hubs
  INDIAN_STATE_NAMES.forEach((stateName) => {
    const slug = stateName.toLowerCase().replace(/\s+/g, '-');
    entries.push({
      url: `${domain}/locations/${slug}`,
      lastmod: today,
      changefreq: 'monthly',
      priority: 0.75,
    });
  });

  return entries;
}

/**
 * Generates a valid, dynamic XML Sitemap containing all service and location routes.
 */
export function generateSitemapXml(baseUrl: string = 'https://posterscraft.com'): string {
  const entries = getAllSitemapUrls(baseUrl);

  const xmlEntries = entries
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(entry.url)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority.toFixed(2)}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlEntries}
</urlset>`;
}

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
