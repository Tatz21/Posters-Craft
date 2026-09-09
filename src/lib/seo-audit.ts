import { ROUTES } from './links';
import { seoRouteMap, RouteSeoConfig } from '../config/seo';
import { LOCAL_BUSINESS_BASE_DATA } from './schema';

export interface RouteAuditIssue {
  type: 'error' | 'warning' | 'info';
  field: string;
  message: string;
}

export interface KeywordCheckResult {
  keyword: string;
  inMetaTitle: boolean;
  inMetaDescription: boolean;
  inH1: boolean;
  occurrencesInBody: number;
  passed: boolean;
}

export interface RouteKeywordAudit {
  targetKeywords: string[];
  results: KeywordCheckResult[];
  overallPassed: boolean;
}

export interface RouteAuditResult {
  route: string;
  passed: boolean;
  issues: RouteAuditIssue[];
  config?: RouteSeoConfig;
  keywordAudit?: RouteKeywordAudit;
}

export interface SeoAuditReport {
  timestamp: string;
  totalRoutesChecked: number;
  totalPassed: number;
  totalWarnings: number;
  totalErrors: number;
  duplicateIssues: { field: string; value: string; routes: string[] }[];
  results: Record<string, RouteAuditResult>;
}

export interface DomAuditResult {
  url: string;
  title: string | null;
  description: string | null;
  canonical: string | null;
  h1Count: number;
  h1Texts: string[];
  ogTags: Record<string, string | null>;
  twitterTags: Record<string, string | null>;
  jsonLdCount: number;
  jsonLdValid: boolean;
  jsonLdErrors: string[];
  issues: RouteAuditIssue[];
  keywordAudit?: RouteKeywordAudit;
}

/**
 * Validates a single route's SEO configuration against best practices.
 */
export function auditRouteConfig(route: string, config?: RouteSeoConfig): RouteAuditResult {
  const issues: RouteAuditIssue[] = [];

  if (!config) {
    issues.push({
      type: 'error',
      field: 'routeConfig',
      message: `No SEO configuration entry found in seoRouteMap for route: ${route}`,
    });
    return { route, passed: false, issues };
  }

  // 1. Title validation
  if (!config.title || config.title.trim() === '') {
    issues.push({ type: 'error', field: 'title', message: 'Missing document title' });
  } else if (config.title.length < 20) {
    issues.push({
      type: 'warning',
      field: 'title',
      message: `Title is very short (${config.title.length} chars). Recommend 30-65 chars for optimal SERP display.`,
    });
  } else if (config.title.length > 70) {
    issues.push({
      type: 'warning',
      field: 'title',
      message: `Title is long (${config.title.length} chars). It may be truncated in Google search results.`,
    });
  }

  // 2. Meta Description validation
  if (!config.metaDescription || config.metaDescription.trim() === '') {
    issues.push({ type: 'error', field: 'metaDescription', message: 'Missing meta description' });
  } else if (config.metaDescription.length < 60) {
    issues.push({
      type: 'warning',
      field: 'metaDescription',
      message: `Meta description is too short (${config.metaDescription.length} chars). Optimal length is 70-160 chars.`,
    });
  } else if (config.metaDescription.length > 165) {
    issues.push({
      type: 'warning',
      field: 'metaDescription',
      message: `Meta description is long (${config.metaDescription.length} chars). Google snippet may truncate after ~160 chars.`,
    });
  }

  // 3. Primary H1 tag
  if (!config.h1 || config.h1.trim() === '') {
    issues.push({ type: 'error', field: 'h1', message: 'Missing primary H1 heading text' });
  }

  // 4. Canonical URL validation
  if (!config.canonical || config.canonical.trim() === '') {
    issues.push({ type: 'error', field: 'canonical', message: 'Missing canonical URL link' });
  } else if (!config.canonical.startsWith('https://posterscraft.com')) {
    issues.push({
      type: 'error',
      field: 'canonical',
      message: `Canonical URL (${config.canonical}) does not match production domain https://posterscraft.com`,
    });
  }

  // 5. Keywords
  if (!config.keywords || config.keywords.trim() === '') {
    issues.push({
      type: 'info',
      field: 'keywords',
      message: 'No meta keywords defined for secondary crawler discovery',
    });
  }

  // 6. Breadcrumbs
  if (!config.breadcrumbs || config.breadcrumbs.length === 0) {
    issues.push({
      type: 'warning',
      field: 'breadcrumbs',
      message: 'No breadcrumb hierarchy defined for structured navigation schema',
    });
  }

  // 7. Keyword validation
  let keywordAudit: RouteKeywordAudit | undefined;
  if (config.targetKeywords && config.targetKeywords.length > 0) {
    keywordAudit = auditKeywordsForConfig(config, config.targetKeywords);
    keywordAudit.results.forEach((r) => {
      if (!r.inMetaTitle) {
        issues.push({
          type: 'warning',
          field: 'targetKeywords',
          message: `Target keyword "${r.keyword}" missing from Meta Title`,
        });
      }
      if (!r.inMetaDescription) {
        issues.push({
          type: 'warning',
          field: 'targetKeywords',
          message: `Target keyword "${r.keyword}" missing from Meta Description`,
        });
      }
      if (!r.inH1) {
        issues.push({
          type: 'warning',
          field: 'targetKeywords',
          message: `Target keyword "${r.keyword}" missing from H1 Heading`,
        });
      }
    });
  }

  const hasErrors = issues.some((i) => i.type === 'error');

  return {
    route,
    passed: !hasErrors,
    issues,
    config,
    keywordAudit,
  };
}

/**
 * Evaluates whether target keywords exist in Meta Title, Meta Description, and H1 Heading
 */
export function auditKeywordsForConfig(config: RouteSeoConfig, targetKeywords?: string[]): RouteKeywordAudit {
  const keywordsToCheck =
    targetKeywords && targetKeywords.length > 0
      ? targetKeywords
      : config.targetKeywords && config.targetKeywords.length > 0
      ? config.targetKeywords
      : ['web development agency in kolkata', 'marketing agency in kolkata', 'marketing agency', 'web development'];

  const titleText = `${config.title || ''} ${config.metaTitle || ''}`.toLowerCase();
  const descText = (config.metaDescription || '').toLowerCase();
  const h1Text = (config.h1 || '').toLowerCase();

  const results: KeywordCheckResult[] = keywordsToCheck.map((kw) => {
    const lowerKw = kw.toLowerCase().trim();
    const inMetaTitle = titleText.includes(lowerKw);
    const inMetaDescription = descText.includes(lowerKw);
    const inH1 = h1Text.includes(lowerKw);

    return {
      keyword: kw,
      inMetaTitle,
      inMetaDescription,
      inH1,
      occurrencesInBody: 0,
      passed: inMetaTitle && inMetaDescription && inH1,
    };
  });

  return {
    targetKeywords: keywordsToCheck,
    results,
    overallPassed: results.every((r) => r.passed),
  };
}

/**
 * Validates live DOM for target keywords across Meta Title, Meta Description, H1 Heading,
 * and Keyword Occurrences throughout page content.
 */
export function auditDomKeywords(targetKeywords?: string[]): RouteKeywordAudit {
  if (typeof document === 'undefined') {
    return { targetKeywords: targetKeywords || [], results: [], overallPassed: false };
  }

  const defaultKeywords = [
    'web development agency in kolkata',
    'marketing agency in kolkata',
    'marketing agency',
    'web development',
  ];

  const keywordsToCheck = targetKeywords && targetKeywords.length > 0 ? targetKeywords : defaultKeywords;

  const docTitle = (document.title || '').toLowerCase();
  const ogTitle = (document.querySelector('meta[property="og:title"]')?.getAttribute('content') || '').toLowerCase();
  const fullTitle = `${docTitle} ${ogTitle}`;

  const metaDesc = (document.querySelector('meta[name="description"]')?.getAttribute('content') || '').toLowerCase();
  const ogDesc = (document.querySelector('meta[property="og:description"]')?.getAttribute('content') || '').toLowerCase();
  const fullDesc = `${metaDesc} ${ogDesc}`;

  const h1Elements = Array.from(document.querySelectorAll('h1'));
  const allH1Text = h1Elements.map((el) => el.textContent || '').join(' ').toLowerCase();

  const bodyText = (document.body ? document.body.innerText || '' : '').toLowerCase();

  const results: KeywordCheckResult[] = keywordsToCheck.map((kw) => {
    const lowerKw = kw.toLowerCase().trim();
    const inMetaTitle = fullTitle.includes(lowerKw);
    const inMetaDescription = fullDesc.includes(lowerKw);
    const inH1 = allH1Text.includes(lowerKw);

    let occurrences = 0;
    if (lowerKw.length > 0 && bodyText.length > 0) {
      let pos = 0;
      while ((pos = bodyText.indexOf(lowerKw, pos)) !== -1) {
        occurrences++;
        pos += lowerKw.length;
      }
    }

    return {
      keyword: kw,
      inMetaTitle,
      inMetaDescription,
      inH1,
      occurrencesInBody: occurrences,
      passed: inMetaTitle && inMetaDescription && inH1 && occurrences >= 1,
    };
  });

  return {
    targetKeywords: keywordsToCheck,
    results,
    overallPassed: results.every((r) => r.passed),
  };
}

/**
 * Iterates through all defined application routes and checks for critical metadata,
 * headings, canonicals, and structured data, logging missing fields to console.
 */
export function runSeoAudit(verbose: boolean = true): SeoAuditReport {
  const routesToCheck = Array.from(new Set(Object.values(ROUTES)));
  const results: Record<string, RouteAuditResult> = {};
  let totalErrors = 0;
  let totalWarnings = 0;
  let totalPassed = 0;

  // Uniqueness tracking maps across all routes
  const titleMap = new Map<string, string[]>();
  const descMap = new Map<string, string[]>();
  const h1Map = new Map<string, string[]>();
  const canonMap = new Map<string, string[]>();

  routesToCheck.forEach((route) => {
    const config = seoRouteMap[route];
    const audit = auditRouteConfig(route, config);

    // Track fields for cross-route duplicate verification
    if (config?.title) {
      const existing = titleMap.get(config.title) || [];
      if (!existing.includes(route)) existing.push(route);
      titleMap.set(config.title, existing);
    }
    if (config?.metaDescription) {
      const existing = descMap.get(config.metaDescription) || [];
      if (!existing.includes(route)) existing.push(route);
      descMap.set(config.metaDescription, existing);
    }
    if (config?.h1) {
      const existing = h1Map.get(config.h1) || [];
      if (!existing.includes(route)) existing.push(route);
      h1Map.set(config.h1, existing);
    }
    if (config?.canonical) {
      const existing = canonMap.get(config.canonical) || [];
      if (!existing.includes(route)) existing.push(route);
      canonMap.set(config.canonical, existing);
    }

    results[route] = audit;
  });

  // Verify uniqueness and attach duplicate errors to affected routes
  const duplicateIssues: { field: string; value: string; routes: string[] }[] = [];

  const checkDuplicates = (map: Map<string, string[]>, fieldName: string) => {
    map.forEach((routes, val) => {
      const uniqueRoutes = Array.from(new Set(routes));
      if (uniqueRoutes.length > 1) {
        duplicateIssues.push({ field: fieldName, value: val, routes: uniqueRoutes });
        uniqueRoutes.forEach((r) => {
          results[r].issues.push({
            type: 'error',
            field: fieldName,
            message: `Duplicate ${fieldName} detected: shared between [${uniqueRoutes.join(', ')}]`,
          });
          results[r].passed = false;
        });
      }
    });
  };

  checkDuplicates(titleMap, 'title');
  checkDuplicates(descMap, 'metaDescription');
  checkDuplicates(h1Map, 'h1');
  checkDuplicates(canonMap, 'canonical');

  // Recalculate totals after uniqueness audit
  routesToCheck.forEach((route) => {
    const audit = results[route];
    const errorCount = audit.issues.filter((i) => i.type === 'error').length;
    const warningCount = audit.issues.filter((i) => i.type === 'warning').length;
    totalErrors += errorCount;
    totalWarnings += warningCount;
    if (audit.passed) totalPassed++;
  });

  const report: SeoAuditReport = {
    timestamp: new Date().toISOString(),
    totalRoutesChecked: routesToCheck.length,
    totalPassed,
    totalWarnings,
    totalErrors,
    duplicateIssues,
    results,
  };

  if (verbose && typeof console !== 'undefined') {
    const headerStyle =
      'background: #111111; color: #F27D26; font-weight: bold; font-size: 12px; padding: 4px 8px; border-radius: 4px;';
    const passBadge = 'color: #10b981; font-weight: bold;';
    const warnBadge = 'color: #f59e0b; font-weight: bold;';
    const errBadge = 'color: #ef4444; font-weight: bold;';

    console.groupCollapsed(`%c[SEO AUDIT] PostersCraft Route Coverage & Uniqueness Report (${totalPassed}/${routesToCheck.length} Clean)`, headerStyle);
    console.log(`Routes Audited: ${routesToCheck.length} | Errors: ${totalErrors} | Warnings: ${totalWarnings} | Duplicate Fields: ${duplicateIssues.length}`);

    if (duplicateIssues.length > 0) {
      console.group('%cDuplicate Fields Detected Across Routes:', errBadge);
      duplicateIssues.forEach((dup) => {
        console.error(`[DUPLICATE ${dup.field.toUpperCase()}] "${dup.value.slice(0, 50)}..." on routes:`, dup.routes);
      });
      console.groupEnd();
    }

    Object.entries(results).forEach(([route, res]) => {
      if (res.issues.length === 0) {
        console.log(`%c✔ ${route}`, passBadge, `(${res.config?.title.slice(0, 45)}...)`);
      } else {
        const hasErr = res.issues.some((i) => i.type === 'error');
        const badge = hasErr ? errBadge : warnBadge;
        console.groupCollapsed(`%c${hasErr ? '✖' : '⚠'} ${route}`, badge);
        res.issues.forEach((iss) => {
          if (iss.type === 'error') console.error(`[${iss.field}] ${iss.message}`);
          else if (iss.type === 'warning') console.warn(`[${iss.field}] ${iss.message}`);
          else console.info(`[${iss.field}] ${iss.message}`);
        });
        console.groupEnd();
      }
    });

    console.groupEnd();
  }

  return report;
}

/**
 * Validates the currently mounted browser DOM for actual live meta tags, headings,
 * canonical link, and JSON-LD structured script elements.
 */
export function auditCurrentPageDom(): DomAuditResult {
  if (typeof document === 'undefined') {
    return {
      url: '',
      title: null,
      description: null,
      canonical: null,
      h1Count: 0,
      h1Texts: [],
      ogTags: {},
      twitterTags: {},
      jsonLdCount: 0,
      jsonLdValid: true,
      jsonLdErrors: [],
      issues: [{ type: 'error', field: 'environment', message: 'DOM not accessible' }],
    };
  }

  const issues: RouteAuditIssue[] = [];

  // Title
  const title = document.title || null;
  if (!title) {
    issues.push({ type: 'error', field: 'title', message: 'document.title is empty or missing' });
  }

  // Meta description
  const descEl = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
  const description = descEl ? descEl.getAttribute('content') : null;
  if (!description) {
    issues.push({ type: 'error', field: 'meta[name="description"]', message: 'Meta description tag missing in DOM' });
  }

  // Canonical
  const canonEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  const canonical = canonEl ? canonEl.getAttribute('href') : null;
  if (!canonical) {
    issues.push({ type: 'error', field: 'canonical', message: 'Canonical link tag missing in DOM' });
  }

  // H1 headings
  const h1Elements = Array.from(document.querySelectorAll('h1'));
  const h1Count = h1Elements.length;
  const h1Texts = h1Elements.map((el) => el.textContent?.trim() || '');

  if (h1Count === 0) {
    issues.push({ type: 'error', field: 'h1', message: 'No <h1> heading found on current page' });
  } else if (h1Count > 1) {
    issues.push({
      type: 'warning',
      field: 'h1',
      message: `Multiple <h1> tags detected (${h1Count}). Single primary <h1> is recommended per page for SEO.`,
    });
  }

  // Open Graph
  const ogKeys = ['title', 'description', 'url', 'image', 'type'];
  const ogTags: Record<string, string | null> = {};
  ogKeys.forEach((key) => {
    const el = document.querySelector(`meta[property="og:${key}"]`);
    ogTags[key] = el ? el.getAttribute('content') : null;
    if (!ogTags[key]) {
      issues.push({ type: 'warning', field: `og:${key}`, message: `Missing OpenGraph property og:${key}` });
    }
  });

  // Twitter
  const twitterKeys = ['card', 'title', 'description', 'image'];
  const twitterTags: Record<string, string | null> = {};
  twitterKeys.forEach((key) => {
    const el = document.querySelector(`meta[name="twitter:${key}"]`);
    twitterTags[key] = el ? el.getAttribute('content') : null;
  });

  // JSON-LD scripts
  const jsonLdScripts = Array.from(document.querySelectorAll('script[type="application/ld+json"]'));
  const jsonLdCount = jsonLdScripts.length;
  const jsonLdErrors: string[] = [];

  if (jsonLdCount === 0) {
    issues.push({ type: 'warning', field: 'json-ld', message: 'No JSON-LD structured data script found in DOM' });
  } else {
    jsonLdScripts.forEach((script, idx) => {
      try {
        JSON.parse(script.textContent || '{}');
      } catch (err) {
        const msg = `JSON-LD script #${idx + 1} failed JSON parsing: ${err instanceof Error ? err.message : String(err)}`;
        jsonLdErrors.push(msg);
        issues.push({ type: 'error', field: `json-ld-${idx + 1}`, message: msg });
      }
    });
  }

  const keywordAudit = auditDomKeywords();
  keywordAudit.results.forEach((r) => {
    if (!r.inMetaTitle) {
      issues.push({
        type: 'warning',
        field: 'Keyword In Meta Title',
        message: `Keyword "${r.keyword}" is missing from Meta Title`,
      });
    }
    if (!r.inMetaDescription) {
      issues.push({
        type: 'warning',
        field: 'Keyword In Meta Description',
        message: `Keyword "${r.keyword}" is missing from Meta Description`,
      });
    }
    if (!r.inH1) {
      issues.push({
        type: 'warning',
        field: 'Keyword In H1 Heading',
        message: `Keyword "${r.keyword}" is missing from H1 Heading`,
      });
    }
    if (r.occurrencesInBody === 0) {
      issues.push({
        type: 'info',
        field: 'Keyword Occurrences',
        message: `Keyword "${r.keyword}" has 0 occurrences in visible page content`,
      });
    }
  });

  const result: DomAuditResult = {
    url: window.location.href,
    title,
    description,
    canonical,
    h1Count,
    h1Texts,
    ogTags,
    twitterTags,
    jsonLdCount,
    jsonLdValid: jsonLdErrors.length === 0,
    jsonLdErrors,
    issues,
    keywordAudit,
  };

  return result;
}

// Attach to window in development for immediate browser console debugging
if (typeof window !== 'undefined') {
  (window as unknown as {
    runSeoAudit: typeof runSeoAudit;
    auditCurrentPageDom: typeof auditCurrentPageDom;
    auditDomKeywords: typeof auditDomKeywords;
    auditKeywordsForConfig: typeof auditKeywordsForConfig;
  }).runSeoAudit = runSeoAudit;
  (window as unknown as {
    runSeoAudit: typeof runSeoAudit;
    auditCurrentPageDom: typeof auditCurrentPageDom;
    auditDomKeywords: typeof auditDomKeywords;
    auditKeywordsForConfig: typeof auditKeywordsForConfig;
  }).auditCurrentPageDom = auditCurrentPageDom;
  (window as unknown as {
    runSeoAudit: typeof runSeoAudit;
    auditCurrentPageDom: typeof auditCurrentPageDom;
    auditDomKeywords: typeof auditDomKeywords;
    auditKeywordsForConfig: typeof auditKeywordsForConfig;
  }).auditDomKeywords = auditDomKeywords;
  (window as unknown as {
    runSeoAudit: typeof runSeoAudit;
    auditCurrentPageDom: typeof auditCurrentPageDom;
    auditDomKeywords: typeof auditDomKeywords;
    auditKeywordsForConfig: typeof auditKeywordsForConfig;
  }).auditKeywordsForConfig = auditKeywordsForConfig;
}

export default runSeoAudit;
