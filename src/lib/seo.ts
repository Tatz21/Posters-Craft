import { useEffect, useState, useMemo } from 'react';
import { RouteSeoConfig } from '../config/seo';
import { BreadcrumbItem } from '../types';
import {
  seoManager,
  ResolvedSeoMetadata,
  CrawlabilityAnalysis,
  DynamicSeoContext,
} from './seo-manager';

export interface SeoResult {
  config: RouteSeoConfig;
  breadcrumbs: BreadcrumbItem[];
  schema?: object;
  metadata: ResolvedSeoMetadata;
  crawlability: CrawlabilityAnalysis;
}

/**
 * React hook to synchronize document title, meta description, canonical,
 * Open Graph, Twitter cards, and JSON-LD structured schemas using the centralized SEO Manager.
 */
export function useSeo(
  routeOrConfig: string | RouteSeoConfig,
  extraSchema?: object | object[],
  customContext?: DynamicSeoContext
): SeoResult {
  const [, setTick] = useState<number>(0);

  // Subscribe to dynamic SEO manager updates (e.g. from config changes, inspector edits)
  useEffect(() => {
    return seoManager.subscribe(() => {
      setTick((prev) => prev + 1);
    });
  }, []);

  // Compute resolved metadata
  const metadata: ResolvedSeoMetadata = useMemo(() => {
    if (typeof routeOrConfig === 'string') {
      return seoManager.getMetadataForRoute(routeOrConfig, customContext);
    }

    // Direct RouteSeoConfig object passed
    const route = routeOrConfig.canonical.replace(/^https?:\/\/[^\/]+/, '') || '/';
    return seoManager.getMetadataForRoute(route, customContext);
  }, [routeOrConfig, customContext]);

  // Merge any extra caller-provided schemas (e.g. BlogPost schema)
  const combinedJsonLd = useMemo(() => {
    const list = [...metadata.jsonLd];
    if (extraSchema) {
      if (Array.isArray(extraSchema)) {
        list.push(...extraSchema);
      } else {
        list.push(extraSchema);
      }
    }
    return list;
  }, [metadata.jsonLd, extraSchema]);

  // Sync to DOM on route change or metadata update
  useEffect(() => {
    const finalMetadata: ResolvedSeoMetadata = {
      ...metadata,
      jsonLd: combinedJsonLd,
    };
    seoManager.applyToDom(finalMetadata);
  }, [metadata, combinedJsonLd]);

  const config: RouteSeoConfig = useMemo(
    () => ({
      title: metadata.title,
      metaTitle: metadata.metaTitle,
      metaDescription: metadata.metaDescription,
      h1: metadata.h1,
      canonical: metadata.canonical,
      keywords: metadata.keywords,
      schemaType: metadata.isServicePage ? 'Service' : 'WebPage',
      breadcrumbs: metadata.breadcrumbs,
      robots: metadata.robots,
      googlebot: metadata.googlebot,
      ogImage: metadata.og.image,
      ogType: metadata.og.type,
      twitterCard: metadata.twitter.card,
      serviceSlug: metadata.slug,
    }),
    [metadata]
  );

  const schema = useMemo(() => {
    if (combinedJsonLd.length === 0) return undefined;
    return combinedJsonLd.length === 1 ? combinedJsonLd[0] : combinedJsonLd;
  }, [combinedJsonLd]);

  return {
    config,
    breadcrumbs: metadata.breadcrumbs,
    schema,
    metadata,
    crawlability: metadata.crawlability,
  };
}

export { seoManager };
export type { ResolvedSeoMetadata, CrawlabilityAnalysis, DynamicSeoContext };
