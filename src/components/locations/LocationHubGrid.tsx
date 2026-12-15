import React, { useMemo } from 'react';
import { Link } from '../../lib/router';
import { getLocationRoute, ROUTES } from '../../lib/links';
import {
  LocationData,
  getLocationBySlug,
  generateCityData,
  WEST_BENGAL_CITY_NAMES,
} from '../../config/keywords';
import {
  MapPin,
  ArrowRight,
  Sparkles,
  Building2,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Globe2,
} from 'lucide-react';

export interface LocationHubItem {
  name: string;
  slug: string;
  path: string;
  state: string;
  type: 'city' | 'state';
  description: string;
  primaryFocus: string;
  distanceFromStudio?: string;
  landmarks?: string[];
  topServices: string[];
  keywords: string[];
  anchorText: string;
}

export interface GenerateLocationHubOptions {
  stateName?: string;
  excludeCity?: string;
  limit?: number;
  featuredOnly?: boolean;
}

/**
 * Helper function to dynamically process a list of cities into structured,
 * crawl-optimized location hub card items linked to LocationDetailPage.
 *
 * @param cityList - Array of city or territory names (e.g. WEST_BENGAL_CITY_NAMES)
 * @param options - Filtering and layout configuration options
 * @returns Array of structured LocationHubItem objects
 */
export function generateLocationHubCards(
  cityList: string[] | readonly string[] = WEST_BENGAL_CITY_NAMES,
  options: GenerateLocationHubOptions = {}
): LocationHubItem[] {
  const { excludeCity, limit, stateName = 'West Bengal' } = options;

  const normalizedExclude = excludeCity?.toLowerCase().trim();

  const items: LocationHubItem[] = cityList
    .filter((city) => {
      if (!city) return false;
      if (normalizedExclude && city.toLowerCase().trim() === normalizedExclude) {
        return false;
      }
      return true;
    })
    .map((city) => {
      const slug = city.toLowerCase().trim().replace(/\s+/g, '-');
      const found: LocationData | undefined = getLocationBySlug(slug);
      const data: LocationData = found || generateCityData(city);

      const topServices = [
        data.services.digitalMarketingAgency,
        data.services.websiteDevelopmentCompany,
        data.services.appDevelopmentCompany,
      ];

      return {
        name: data.name,
        slug: data.slug,
        path: getLocationRoute(data.slug),
        state: data.state || stateName,
        type: data.type,
        description: data.description,
        primaryFocus: data.primaryFocus,
        distanceFromStudio: data.distanceFromStudio,
        landmarks: data.landmarks,
        topServices,
        keywords: data.keywords.slice(0, 6),
        anchorText: `${data.services.digitalMarketingAgency} & ${data.services.websiteDevelopmentCompany}`,
      };
    });

  return typeof limit === 'number' && limit > 0 ? items.slice(0, limit) : items;
}

export interface LocationHubGridProps {
  id?: string;
  cities?: string[] | readonly string[];
  title?: string;
  subtitle?: string;
  badge?: string;
  variant?: 'cards' | 'compact' | 'pills' | 'dense-index';
  columns?: 2 | 3 | 4;
  excludeCity?: string;
  limit?: number;
  showServices?: boolean;
  showDistance?: boolean;
  showViewAllLink?: boolean;
  className?: string;
}

/**
 * Dynamic Location Hub Grid component.
 * Renders an accessible, crawl-efficient grid of regional hubs targeting high-value
 * keywords (Digital Marketing Agency, Web Development Company, App Development Agency)
 * with direct linkages to LocationDetailPage.
 */
export const LocationHubGrid: React.FC<LocationHubGridProps> = ({
  id = 'location-hub-grid',
  cities = WEST_BENGAL_CITY_NAMES,
  title,
  subtitle,
  badge = 'Regional Service Centers',
  variant = 'cards',
  columns = 4,
  excludeCity,
  limit,
  showServices = true,
  showDistance = true,
  showViewAllLink = false,
  className = '',
}) => {
  const hubItems = useMemo(() => {
    return generateLocationHubCards(cities, { excludeCity, limit });
  }, [cities, excludeCity, limit]);

  const columnClass =
    columns === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : columns === 3
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  if (hubItems.length === 0) {
    return null;
  }

  // Variant: Pills / Minimal Tags
  if (variant === 'pills') {
    return (
      <div id={id} className={`space-y-4 ${className}`}>
        {title && (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-[#141311] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#D9381E]" />
                <span>{title}</span>
              </h3>
              {subtitle && <p className="text-xs text-[#736D63] mt-0.5">{subtitle}</p>}
            </div>
            {showViewAllLink && (
              <Link
                id={`${id}-view-all-pills`}
                href={ROUTES.LOCATIONS}
                className="text-xs font-mono text-[#D9381E] hover:underline flex items-center gap-1 shrink-0"
              >
                <span>All Locations</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            )}
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {hubItems.map((hub) => (
            <Link
              key={hub.slug}
              id={`${id}-pill-${hub.slug}`}
              href={hub.path}
              title={`Digital Marketing Agency & Web Development in ${hub.name}`}
              className="px-3 py-1.5 rounded-xl bg-white hover:bg-[#1E1E1E] border border-[#D8D2C5] hover:border-[#D9381E]/40 text-xs text-[#524E46] hover:text-[#141311] transition-all font-mono flex items-center gap-1.5 group"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#D9381E]/60 group-hover:bg-[#D9381E]" />
              <span>{hub.name}</span>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  // Variant: Compact Grid
  if (variant === 'compact') {
    return (
      <div id={id} className={`space-y-6 ${className}`}>
        {(title || subtitle) && (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              {badge && (
                <span className="text-[10px] font-mono text-[#D9381E] uppercase tracking-[0.2em] font-bold block mb-1">
                  {badge}
                </span>
              )}
              {title && <h3 className="text-base sm:text-lg font-bold text-[#141311]">{title}</h3>}
              {subtitle && <p className="text-xs text-[#736D63] mt-1">{subtitle}</p>}
            </div>
            {showViewAllLink && (
              <Link
                id={`${id}-view-all-compact`}
                href={ROUTES.LOCATIONS}
                className="text-xs font-mono text-[#D9381E] hover:underline flex items-center gap-1 shrink-0 self-start sm:self-auto"
              >
                <span>View Full Index</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        )}

        <div className={`grid ${columnClass} gap-3`}>
          {hubItems.map((hub) => (
            <Link
              key={hub.slug}
              id={`${id}-compact-${hub.slug}`}
              href={hub.path}
              title={hub.anchorText}
              className="p-3.5 rounded-xl bg-white border border-[#D8D2C5] hover:border-[#D9381E]/50 transition-all group flex items-center justify-between hover:-translate-y-0.5"
            >
              <div className="min-w-0 pr-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-[#141311] group-hover:text-[#D9381E] transition-colors truncate">
                    {hub.name}
                  </span>
                  {hub.distanceFromStudio && showDistance && (
                    <span className="text-[10px] font-mono text-[#736D63] shrink-0">
                      • {hub.distanceFromStudio}
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-[#736D63] truncate mt-0.5">
                  Digital Marketing &amp; Web Dev
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#736D63] group-hover:text-[#D9381E] group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    );
  }

  // Default Variant: Rich SEO Cards Grid
  return (
    <div id={id} className={`space-y-8 ${className}`}>
      {(title || subtitle) && (
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            {badge && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#D8D2C5] text-xs font-mono text-[#D9381E]">
                <MapPin className="w-3 h-3" />
                <span>{badge}</span>
              </div>
            )}
            {title && (
              <h2 className="text-2xl sm:text-3xl font-light text-[#141311] tracking-tight">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-xs sm:text-sm text-[#524E46] leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>

          {showViewAllLink && (
            <Link
              id={`${id}-view-all`}
              href={ROUTES.LOCATIONS}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-[#EDE8DC] border border-[#D8D2C5] hover:border-[#D9381E]/40 text-xs font-mono text-[#D9381E] transition-all shrink-0 self-start sm:self-auto"
            >
              <span>Explore All {cities.length} Hubs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      )}

      {/* Structured Card Grid */}
      <div className={`grid ${columnClass} gap-4`}>
        {hubItems.map((hub) => (
          <article
            key={hub.slug}
            id={`${id}-card-${hub.slug}`}
            className="p-5 rounded-2xl bg-white border border-[#D8D2C5] hover:border-[#D9381E]/50 transition-all group flex flex-col justify-between space-y-4 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#D9381E]/5 relative"
          >
            <div className="space-y-2.5">
              {/* Header: Region & Arrow */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#D9381E] uppercase tracking-wider font-bold">
                  {hub.state}
                </span>
                <span className="text-[10px] font-mono text-[#736D63]">
                  {hub.distanceFromStudio && showDistance ? hub.distanceFromStudio : 'Service Hub'}
                </span>
              </div>

              {/* Title & Target Query Link */}
              <div>
                <h3 className="text-base font-bold text-[#141311] group-hover:text-[#D9381E] transition-colors">
                  <Link
                    id={`${id}-link-${hub.slug}`}
                    href={hub.path}
                    className="focus:outline-none"
                    title={hub.anchorText}
                  >
                    {hub.name}
                  </Link>
                </h3>
                <p className="text-xs text-[#736D63] mt-1 line-clamp-2 leading-relaxed">
                  Best Digital Marketing Agency, Web Development Company &amp; Mobile Apps in {hub.name}.
                </p>
              </div>
            </div>

            {/* Service Tags & CTA */}
            <div className="space-y-3 pt-3 border-t border-[#D8D2C5]">
              {showServices && (
                <div className="flex flex-wrap gap-1">
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#EDE8DC] text-[#524E46]">
                    SEO &amp; Ads
                  </span>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#EDE8DC] text-[#524E46]">
                    React Web
                  </span>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#EDE8DC] text-[#524E46]">
                    Flutter Apps
                  </span>
                </div>
              )}

              <Link
                href={hub.path}
                className="text-xs font-mono text-[#D9381E] flex items-center justify-between pt-1 group-hover:underline"
              >
                <span>View {hub.name} Services</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#736D63] group-hover:text-[#D9381E] group-hover:translate-x-1 transition-all" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

/**
 * Programmatic helper function to render a location hub grid in JSX
 * directly from any array of city names.
 */
export function renderLocationHubGrid(
  cities: string[] | readonly string[],
  options?: LocationHubGridProps
): React.ReactElement {
  return <LocationHubGrid cities={cities} {...options} />;
}
