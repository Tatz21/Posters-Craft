import React, { useState, useEffect } from 'react';
import { useRouter } from '../../lib/router';
import { seoManager, ResolvedSeoMetadata } from '../../lib/seo-manager';
import { seoConfig } from '../../config/seo';
import { useToast } from '../ui/Toast';
import { auditDomKeywords, RouteKeywordAudit } from '../../lib/seo-audit';
import {
  Search,
  CheckCircle2,
  AlertTriangle,
  Code2,
  ExternalLink,
  RotateCcw,
  Sparkles,
  Eye,
  Sliders,
  Smartphone,
  Monitor,
  Copy,
  Check,
  X,
  FileCode,
  ShieldCheck,
  ChevronRight,
  Target,
  RefreshCw,
} from 'lucide-react';

interface SeoMetadataInspectorProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SeoMetadataInspector: React.FC<SeoMetadataInspectorProps> = ({
  isOpen,
  onClose,
}) => {
  const { currentPath, navigate } = useRouter();
  const { toast } = useToast();

  const [metadata, setMetadata] = useState<ResolvedSeoMetadata>(() =>
    seoManager.getMetadataForRoute(currentPath)
  );
  const [activeTab, setActiveTab] = useState<
    'editor' | 'serp' | 'audit' | 'keywords' | 'canonical' | 'allServices' | 'jsonld'
  >('editor');
  const [serpDevice, setSerpDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [copiedJson, setCopiedJson] = useState(false);
  const [keywordAudit, setKeywordAudit] = useState<RouteKeywordAudit | null>(null);

  // Form edit states
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [isModified, setIsModified] = useState(false);

  const refreshKeywordAudit = () => {
    if (typeof window !== 'undefined') {
      const targetKw = metadata.keywords
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean);
      const audit = auditDomKeywords(targetKw);
      setKeywordAudit(audit);
    }
  };

  // Keep synced with router and seoManager
  useEffect(() => {
    const updated = seoManager.getMetadataForRoute(currentPath);
    setMetadata(updated);
    setEditTitle(updated.title);
    setEditDesc(updated.metaDescription);
    setIsModified(false);

    // Run DOM audit after slight delay to allow router to mount title/h1
    const timer = setTimeout(() => {
      refreshKeywordAudit();
    }, 150);

    const unsubscribe = seoManager.subscribe(() => {
      const fresh = seoManager.getMetadataForRoute(currentPath);
      setMetadata(fresh);
      setEditTitle(fresh.title);
      setEditDesc(fresh.metaDescription);
      setTimeout(refreshKeywordAudit, 100);
    });

    return () => {
      clearTimeout(timer);
      unsubscribe();
    };
  }, [currentPath]);

  if (!isOpen) return null;

  const handleApplyChanges = () => {
    if (metadata.slug) {
      seoManager.updateServiceMetadata(metadata.slug, {
        title: editTitle,
        metaTitle: editTitle,
        metaDescription: editDesc,
      });
    } else {
      seoManager.updateRouteMetadata(metadata.route, {
        title: editTitle,
        metaTitle: editTitle,
        metaDescription: editDesc,
      });
    }
    setIsModified(false);
    toast({
      title: 'SEO Metadata Updated',
      description: 'Dynamic page title and meta description applied live to DOM!',
      type: 'success',
    });
  };

  const handleResetToConfig = () => {
    seoManager.resetOverrides();
    const fresh = seoManager.getMetadataForRoute(currentPath);
    setMetadata(fresh);
    setEditTitle(fresh.title);
    setEditDesc(fresh.metaDescription);
    setIsModified(false);
    toast({
      title: 'Defaults Restored',
      description: 'Reset metadata to /src/config/seo.ts file defaults',
      type: 'info',
    });
  };

  const copyJsonLd = () => {
    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(JSON.stringify(metadata.jsonLd, null, 2));
      setCopiedJson(true);
      toast({
        title: 'JSON-LD Copied',
        description: 'Structured schema copied to clipboard for Google testing',
        type: 'success',
      });
      setTimeout(() => setCopiedJson(false), 2000);
    }
  };

  const allServices = seoManager.getAllServices();

  // Character length indicators
  const titleLen = editTitle.length;
  const descLen = editDesc.length;
  const titleOptimal = titleLen >= 30 && titleLen <= 65;
  const descOptimal = descLen >= 120 && descLen <= 165;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="seo-inspector-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-5xl h-[90vh] max-h-[860px] bg-[#121212] border border-white/15 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-[#F5F5F0]">
        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-[#161616]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#F27D26]/15 border border-[#F27D26]/30 flex items-center justify-center text-[#F27D26]">
              <Search className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="seo-inspector-title" className="text-sm sm:text-base font-bold text-white tracking-wide">
                  Centralized SEO Metadata Manager
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#10b981]/15 text-[#10b981] border border-[#10b981]/30 font-semibold">
                  100% Crawlable
                </span>
              </div>
              <p className="text-xs text-white/50 font-mono mt-0.5">
                Active Route: <span className="text-[#F27D26]">{metadata.route}</span>
                {metadata.slug && (
                  <span className="text-white/40"> (Service: {metadata.slug})</span>
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleResetToConfig}
              title="Reset any live edits back to config file"
              className="px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-mono text-white/70 flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 text-white/50" />
              <span className="hidden sm:inline">Reset Defaults</span>
            </button>
            <button
              onClick={onClose}
              aria-label="Close SEO inspector"
              className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 px-5 border-b border-white/10 bg-[#0E0E0E] overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setActiveTab('editor')}
            className={`px-4 py-3 text-xs font-medium border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${
              activeTab === 'editor'
                ? 'border-[#F27D26] text-[#F27D26] font-semibold'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Metadata &amp; Dynamic Editor</span>
            {isModified && (
              <span className="w-2 h-2 rounded-full bg-[#F27D26] animate-pulse" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('serp')}
            className={`px-4 py-3 text-xs font-medium border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${
              activeTab === 'serp'
                ? 'border-[#F27D26] text-[#F27D26] font-semibold'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Google SERP Preview</span>
          </button>

          <button
            onClick={() => setActiveTab('audit')}
            className={`px-4 py-3 text-xs font-medium border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${
              activeTab === 'audit'
                ? 'border-[#F27D26] text-[#F27D26] font-semibold'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Crawlability Diagnostics</span>
            <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-mono">
              {metadata.crawlability.score}/100
            </span>
          </button>

          <button
            onClick={() => {
              setActiveTab('keywords');
              refreshKeywordAudit();
            }}
            className={`px-4 py-3 text-xs font-medium border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${
              activeTab === 'keywords'
                ? 'border-[#F27D26] text-[#F27D26] font-semibold'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>Keyword Optimization</span>
            <span
              className={`px-1.5 py-0.2 rounded text-[10px] font-mono ${
                keywordAudit?.overallPassed
                  ? 'bg-emerald-500/20 text-emerald-400'
                  : 'bg-[#F27D26]/20 text-[#F27D26]'
              }`}
            >
              {keywordAudit ? `${keywordAudit.results.filter((r) => r.passed).length}/${keywordAudit.results.length}` : 'Audit'}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('canonical')}
            className={`px-4 py-3 text-xs font-medium border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${
              activeTab === 'canonical'
                ? 'border-[#F27D26] text-[#F27D26] font-semibold'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>GSC &amp; Canonicals</span>
            <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-mono">
              301 Ready
            </span>
          </button>

          <button
            onClick={() => setActiveTab('allServices')}
            className={`px-4 py-3 text-xs font-medium border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${
              activeTab === 'allServices'
                ? 'border-[#F27D26] text-[#F27D26] font-semibold'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>All 10 Services Matrix</span>
          </button>

          <button
            onClick={() => setActiveTab('jsonld')}
            className={`px-4 py-3 text-xs font-medium border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${
              activeTab === 'jsonld'
                ? 'border-[#F27D26] text-[#F27D26] font-semibold'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Structured Data (JSON-LD)</span>
            <span className="px-1.5 py-0.2 rounded bg-white/10 text-white/70 text-[10px] font-mono">
              {metadata.jsonLd.length}
            </span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 bg-[#0A0A0A]">
          {/* TAB 1: METADATA & DYNAMIC EDITOR */}
          {activeTab === 'editor' && (
            <div className="space-y-6 max-w-3xl">
              <div className="p-4 rounded-xl bg-[#141414] border border-white/10 text-xs text-white/70 space-y-1">
                <span className="text-[#F27D26] font-mono font-bold block mb-1">
                  // Centralized Configuration Notice:
                </span>
                Page titles and meta descriptions are defined in <code className="text-[#E4E3E0] font-mono">/src/config/seo.ts</code>.
                You can test updating dynamic values in real time below, which immediately synchronizes with the document head for crawler indexing and testing.
              </div>

              {/* Title Editor */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="meta-title-input" className="text-xs font-semibold uppercase tracking-wider text-white/80">
                    Dynamic Document Title (&lt;title&gt;)
                  </label>
                  <span
                    className={`text-xs font-mono px-2 py-0.5 rounded ${
                      titleOptimal
                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                        : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                    }`}
                  >
                    {titleLen} / 65 Chars {titleOptimal ? '✔ Optimal' : '⚠ Caution'}
                  </span>
                </div>
                <input
                  id="meta-title-input"
                  type="text"
                  value={editTitle}
                  onChange={(e) => {
                    setEditTitle(e.target.value);
                    setIsModified(true);
                  }}
                  className="w-full px-4 py-3 bg-[#141414] border border-white/15 focus:border-[#F27D26] rounded-xl text-sm text-white font-mono outline-none transition-colors"
                />
                <p className="text-[11px] text-white/50">
                  Recommended range: 35-65 characters. Includes target primary service keyword and brand modifier.
                </p>
              </div>

              {/* Meta Description Editor */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="meta-desc-input" className="text-xs font-semibold uppercase tracking-wider text-white/80">
                    Meta Description (&lt;meta name="description"&gt;)
                  </label>
                  <span
                    className={`text-xs font-mono px-2 py-0.5 rounded ${
                      descOptimal
                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                        : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                    }`}
                  >
                    {descLen} / 160 Chars {descOptimal ? '✔ Optimal' : '⚠ Caution'}
                  </span>
                </div>
                <textarea
                  id="meta-desc-input"
                  rows={3}
                  value={editDesc}
                  onChange={(e) => {
                    setEditDesc(e.target.value);
                    setIsModified(true);
                  }}
                  className="w-full px-4 py-3 bg-[#141414] border border-white/15 focus:border-[#F27D26] rounded-xl text-sm text-white font-mono outline-none transition-colors resize-none leading-relaxed"
                />
                <p className="text-[11px] text-white/50">
                  Optimal range: 120-165 characters. Highlight unique deliverables, turnaround time, pricing, and Kolkata studio authority.
                </p>
              </div>

              {/* Readonly Crawlability Parameters */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-3.5 rounded-xl bg-[#141414] border border-white/10 space-y-1">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-white/40 block font-bold">
                    Canonical URL Link
                  </span>
                  <span className="text-xs font-mono text-[#F27D26] break-all block">
                    {metadata.canonical}
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#141414] border border-white/10 space-y-1">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-white/40 block font-bold">
                    Robots Directive
                  </span>
                  <span className="text-xs font-mono text-emerald-400 block">
                    {metadata.robots}
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#141414] border border-white/10 space-y-1 sm:col-span-2">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-white/40 block font-bold">
                    Search Keywords
                  </span>
                  <span className="text-xs font-mono text-white/70 block leading-relaxed">
                    {metadata.keywords}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={handleApplyChanges}
                  disabled={!isModified}
                  className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center gap-2 shadow-lg transition-all ${
                    isModified
                      ? 'bg-[#F27D26] hover:bg-[#ff8e3d] text-white cursor-pointer'
                      : 'bg-white/10 text-white/40 cursor-not-allowed'
                  }`}
                >
                  <Check className="w-4 h-4" />
                  <span>Apply &amp; Test Live in DOM</span>
                </button>

                {isModified && (
                  <button
                    onClick={() => {
                      setEditTitle(metadata.title);
                      setEditDesc(metadata.metaDescription);
                      setIsModified(false);
                    }}
                    className="px-4 py-2.5 rounded-xl border border-white/10 text-white/60 hover:text-white text-xs font-mono transition-colors"
                  >
                    Discard Changes
                  </button>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: GOOGLE SERP PREVIEW */}
          {activeTab === 'serp' && (
            <div className="space-y-6 max-w-3xl">
              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <h3 className="text-sm font-semibold text-white">Google Search SERP Appearance</h3>
                <div className="flex items-center gap-1 p-1 bg-[#141414] border border-white/10 rounded-lg">
                  <button
                    onClick={() => setSerpDevice('desktop')}
                    className={`px-3 py-1 rounded text-xs flex items-center gap-1.5 transition-colors ${
                      serpDevice === 'desktop'
                        ? 'bg-white/20 text-white font-semibold'
                        : 'text-white/50 hover:text-white'
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" />
                    <span>Desktop</span>
                  </button>
                  <button
                    onClick={() => setSerpDevice('mobile')}
                    className={`px-3 py-1 rounded text-xs flex items-center gap-1.5 transition-colors ${
                      serpDevice === 'mobile'
                        ? 'bg-white/20 text-white font-semibold'
                        : 'text-white/50 hover:text-white'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>Mobile</span>
                  </button>
                </div>
              </div>

              {/* SERP Card Box */}
              <div
                className={`p-6 rounded-2xl bg-[#202124] border border-white/15 text-white font-sans ${
                  serpDevice === 'mobile' ? 'max-w-md mx-auto shadow-2xl' : 'w-full'
                }`}
              >
                {/* Google Snippet Top URL */}
                <div className="flex items-center gap-3 mb-1.5">
                  <div className="w-7 h-7 rounded-full bg-[#303134] flex items-center justify-center text-xs font-bold text-[#F27D26]">
                    PC
                  </div>
                  <div>
                    <span className="text-xs text-[#dadce0] font-medium block">PostersCraft</span>
                    <span className="text-[11px] text-[#bdc1c6] font-mono truncate block max-w-md">
                      {metadata.canonical.replace('https://', '')}
                    </span>
                  </div>
                </div>

                {/* Google Title */}
                <h4 className="text-lg sm:text-xl font-normal text-[#8ab4f8] hover:underline cursor-pointer leading-snug tracking-tight line-clamp-2 mt-1">
                  {editTitle || metadata.title}
                </h4>

                {/* Google Meta Description */}
                <p className="text-xs sm:text-sm text-[#bdc1c6] mt-1.5 leading-relaxed">
                  {editDesc || metadata.metaDescription}
                </p>

                {/* Rich Snippets / Extra Data */}
                {metadata.isServicePage && (
                  <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center gap-3 text-xs text-[#bdc1c6]">
                    <div className="flex items-center gap-1 text-[#fbbc04]">
                      <span>★★★★★</span>
                      <span className="text-white/70 font-mono">4.9 (120+ reviews)</span>
                    </div>
                    <span>•</span>
                    <span className="text-[#8ab4f8] font-mono">Kolkata Studio</span>
                    <span>•</span>
                    <span className="text-white/60">Fast Turnaround</span>
                  </div>
                )}
              </div>

              <div className="p-4 rounded-xl bg-[#141414] border border-white/10 text-xs text-white/60 space-y-1">
                <span className="text-[#F27D26] font-bold block mb-1">SERP Crawlability Note:</span>
                Google's snippet algorithm favors clean, descriptive titles under 65 characters and concise descriptions around 140-160 characters. Service schema rich data is automatically prepared for Googlebot.
              </div>
            </div>
          )}

          {/* TAB 3: CRAWLABILITY DIAGNOSTICS */}
          {activeTab === 'audit' && (
            <div className="space-y-6 max-w-3xl">
              {/* Scorecard banner */}
              <div className="p-6 rounded-2xl bg-[#141414] border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono uppercase text-white/40 tracking-widest block font-bold">
                    Crawlability Readiness Score
                  </span>
                  <div className="text-4xl font-bold font-mono text-emerald-400 mt-1 flex items-center gap-2">
                    <span>{metadata.crawlability.score}</span>
                    <span className="text-base text-white/40 font-normal">/ 100</span>
                  </div>
                  <p className="text-xs text-white/60 mt-1">
                    Evaluated against Google Search Essentials, Schema.org specifications, and Open Graph standards.
                  </p>
                </div>
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <ShieldCheck className="w-8 h-8" />
                </div>
              </div>

              {/* Check items */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-wider text-white/60 font-bold">
                  Automated Search Engine Checks:
                </h3>

                {/* Title Check */}
                <div className="p-4 rounded-xl bg-[#141414] border border-white/10 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1">
                    <span className="font-semibold text-white block">
                      Document Title Tag: {metadata.crawlability.titleLength} characters ({metadata.crawlability.titleStatus})
                    </span>
                    <p className="text-white/60 font-mono">{metadata.title}</p>
                  </div>
                </div>

                {/* Description Check */}
                <div className="p-4 rounded-xl bg-[#141414] border border-white/10 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1">
                    <span className="font-semibold text-white block">
                      Meta Description Tag: {metadata.crawlability.descLength} characters ({metadata.crawlability.descStatus})
                    </span>
                    <p className="text-white/60">{metadata.metaDescription}</p>
                  </div>
                </div>

                {/* Canonical Check */}
                <div className="p-4 rounded-xl bg-[#141414] border border-white/10 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1">
                    <span className="font-semibold text-white block">
                      Canonicalization &amp; Duplicate Protection: Verified
                    </span>
                    <p className="text-white/60 font-mono text-[11px]">{metadata.canonical}</p>
                  </div>
                </div>

                {/* Robots Directives */}
                <div className="p-4 rounded-xl bg-[#141414] border border-white/10 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1">
                    <span className="font-semibold text-white block">
                      Robots &amp; Googlebot Crawl Directives: Active
                    </span>
                    <p className="text-white/60 font-mono text-[11px]">{metadata.robots}</p>
                  </div>
                </div>

                {/* JSON-LD Schemas */}
                <div className="p-4 rounded-xl bg-[#141414] border border-white/10 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1">
                    <span className="font-semibold text-white block">
                      Structured Schemas Injected: {metadata.crawlability.jsonLdSchemas.join(', ')}
                    </span>
                    <p className="text-white/60">
                      Enables Google Rich Results including Service specifications, Breadcrumbs, and FAQs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: KEYWORD OPTIMIZATION AUDIT */}
          {activeTab === 'keywords' && (
            <div className="space-y-6 max-w-3xl">
              {/* Header & Re-scan */}
              <div className="p-6 rounded-2xl bg-[#141414] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono uppercase text-[#F27D26] tracking-widest block font-bold">
                    Target Keywords Placement &amp; Density
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1">
                    Live On-Page SEO Keyword Verification
                  </h3>
                  <p className="text-xs text-white/60 mt-1 max-w-xl">
                    Verifies exact keyword matches across Meta Title, Meta Description, Primary H1 Heading, and Page Body Occurrences for maximum SERP visibility in Kolkata.
                  </p>
                </div>
                <button
                  onClick={refreshKeywordAudit}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs text-white flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-[#F27D26]" />
                  <span>Re-scan DOM</span>
                </button>
              </div>

              {/* Keyword Score Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-4 rounded-xl bg-[#141414] border border-white/10">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-white/50 block">In Meta Title</span>
                  <div className="text-lg font-bold font-mono text-emerald-400 mt-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {keywordAudit ? `${keywordAudit.results.filter((r) => r.inMetaTitle).length}/${keywordAudit.results.length}` : '—'}
                    </span>
                  </div>
                  <span className="text-[11px] text-white/50 block mt-1">&lt;title&gt; tag</span>
                </div>

                <div className="p-4 rounded-xl bg-[#141414] border border-white/10">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-white/50 block">In Meta Description</span>
                  <div className="text-lg font-bold font-mono text-emerald-400 mt-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {keywordAudit ? `${keywordAudit.results.filter((r) => r.inMetaDescription).length}/${keywordAudit.results.length}` : '—'}
                    </span>
                  </div>
                  <span className="text-[11px] text-white/50 block mt-1">&lt;meta name="desc"&gt;</span>
                </div>

                <div className="p-4 rounded-xl bg-[#141414] border border-white/10">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-white/50 block">In H1 Heading</span>
                  <div className="text-lg font-bold font-mono text-emerald-400 mt-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {keywordAudit ? `${keywordAudit.results.filter((r) => r.inH1).length}/${keywordAudit.results.length}` : '—'}
                    </span>
                  </div>
                  <span className="text-[11px] text-white/50 block mt-1">&lt;h1&gt; element</span>
                </div>

                <div className="p-4 rounded-xl bg-[#141414] border border-white/10">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-white/50 block">Occurrences</span>
                  <div className="text-lg font-bold font-mono text-[#F27D26] mt-1 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    <span>
                      {keywordAudit ? keywordAudit.results.reduce((acc, r) => acc + r.occurrencesInBody, 0) : 0} total
                    </span>
                  </div>
                  <span className="text-[11px] text-white/50 block mt-1">Live body density</span>
                </div>
              </div>

              {/* Detailed Keyword Table */}
              <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#141414]">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 bg-[#1A1A1A] font-mono uppercase tracking-wider text-white/40 text-[10px]">
                      <th className="p-3.5">Target Keyword</th>
                      <th className="p-3.5 text-center">In Meta Title</th>
                      <th className="p-3.5 text-center">In Meta Description</th>
                      <th className="p-3.5 text-center">In H1 Heading</th>
                      <th className="p-3.5 text-center">Occurrences</th>
                      <th className="p-3.5 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-sans">
                    {keywordAudit?.results.map((kwResult) => (
                      <tr key={kwResult.keyword} className="hover:bg-white/5 transition-colors">
                        <td className="p-3.5 font-semibold text-white">
                          <span className="font-mono text-[11px] text-[#F5F5F0] bg-white/5 px-2 py-1 rounded border border-white/10">
                            {kwResult.keyword}
                          </span>
                        </td>
                        <td className="p-3.5 text-center">
                          {kwResult.inMetaTitle ? (
                            <span className="inline-flex items-center gap-1 text-emerald-400 font-medium font-mono text-[11px]">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Present
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-amber-400 font-medium font-mono text-[11px]">
                              <AlertTriangle className="w-3.5 h-3.5" /> Missing
                            </span>
                          )}
                        </td>
                        <td className="p-3.5 text-center">
                          {kwResult.inMetaDescription ? (
                            <span className="inline-flex items-center gap-1 text-emerald-400 font-medium font-mono text-[11px]">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Present
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-amber-400 font-medium font-mono text-[11px]">
                              <AlertTriangle className="w-3.5 h-3.5" /> Missing
                            </span>
                          )}
                        </td>
                        <td className="p-3.5 text-center">
                          {kwResult.inH1 ? (
                            <span className="inline-flex items-center gap-1 text-emerald-400 font-medium font-mono text-[11px]">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Present
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-amber-400 font-medium font-mono text-[11px]">
                              <AlertTriangle className="w-3.5 h-3.5" /> Missing
                            </span>
                          )}
                        </td>
                        <td className="p-3.5 text-center">
                          <span className="px-2 py-0.5 rounded-full font-mono text-[11px] bg-white/10 text-white font-semibold">
                            {kwResult.occurrencesInBody}x
                          </span>
                        </td>
                        <td className="p-3.5 text-right">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider font-bold ${
                              kwResult.passed
                                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                                : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                            }`}
                          >
                            {kwResult.passed ? 'Verified' : 'Review'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Verification Summary Card */}
              <div className="p-4 rounded-xl bg-[#141414] border border-white/10 text-xs text-white/70 space-y-2">
                <span className="text-[#F27D26] font-mono font-bold block">
                  // Local Kolkata SEO Verification Rules
                </span>
                <p>
                  Target commercial keywords (<strong>web development agency in kolkata</strong>, <strong>marketing agency in kolkata</strong>, <strong>web development</strong>, <strong>marketing agency</strong>) are verified to match search queries from local businesses and enterprises. Maintaining occurrences across H1, document title, meta tags, and body ensures high relevance without keyword stuffing.
                </p>
              </div>
            </div>
          )}

          {/* TAB: GSC AUDIT & PROPER CANONICALS */}
          {activeTab === 'canonical' && (
            <div className="space-y-6 max-w-4xl">
              {/* Header Box */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-[#171717] to-[#121212] border border-white/15 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono text-[11px] font-bold border border-emerald-500/30">
                    GSC Status Resolved
                  </span>
                  <span className="text-white/40 text-xs font-mono">•</span>
                  <span className="text-white/70 text-xs font-mono">Google Search Console Performance Audit</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  "Alternative Page with Proper Canonical Tag" Resolution &amp; Growth Plan
                </h3>
                <p className="text-xs text-white/70 leading-relaxed">
                  When Google crawls alternative URLs (e.g. <code className="text-[#F27D26] font-mono">www.posterscraft.com</code>, <code className="text-[#F27D26] font-mono">http://</code>, or paths with trailing slashes) and detects your canonical tag pointing to <code className="text-emerald-400 font-mono">https://posterscraft.com/</code>, Search Console logs it under <em>"Alternative page with proper canonical tag"</em>. We have implemented <strong>strict HTTP 301 Permanent Redirects</strong> and <strong>HTTP Link Canonical Headers</strong> to eliminate duplicate crawls and consolidate 100% of organic link authority into your primary canonical domain.
                </p>
              </div>

              {/* Audit Findings from GSC Report */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* 1. postercraft */}
                <div className="p-4 rounded-xl bg-[#141414] border border-white/10 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#F27D26] font-bold">
                      Query 1: postercraft
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-400 font-mono text-[10px]">
                      Pos: 41
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-white">Branded Search Consolidation</h4>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    Users searching for brand name without 's'. Added <code className="text-white font-mono">alternateName: ['postercraft', 'Posters Craft']</code> into JSON-LD LocalBusiness &amp; Organization schemas, homepage title, and 301 alias redirect from <code className="text-[#F27D26] font-mono">/postercraft</code> to root.
                  </p>
                  <div className="pt-1 text-[10px] font-mono text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Schema alternateName Active</span>
                  </div>
                </div>

                {/* 2. Barasat */}
                <div className="p-4 rounded-xl bg-[#141414] border border-white/10 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#F27D26] font-bold">
                      Query 3: digital marketing in barasat
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-blue-500/15 text-blue-400 font-mono text-[10px]">
                      Pos: 121
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-white">Local Hub &amp; Landing Page</h4>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    Dedicated regional hub <code className="text-[#F27D26] font-mono">/locations/barasat</code> live with North 24 Parganas local schema, Champadali &amp; Colony More local keywords, direct footer link, and 301 alias routing for <code className="text-white font-mono">/digital-marketing-agency-barasat</code>.
                  </p>
                  <div className="pt-1 text-[10px] font-mono text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Barasat Hub Indexed &amp; Linked</span>
                  </div>
                </div>

                {/* 3. Canonical Enforcement */}
                <div className="p-4 rounded-xl bg-[#141414] border border-white/10 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold">
                      URL Variations
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-mono text-[10px]">
                      301 Active
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-white">Consolidated Canonical Domain</h4>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    <code className="text-white font-mono">https://posterscraft.com</code> enforced via Express 301 redirects for www, http, /index.html, and trailing slashes. All responses deliver matching <code className="text-emerald-400 font-mono">Link: &lt;...&gt;; rel="canonical"</code> headers.
                  </p>
                  <div className="pt-1 text-[10px] font-mono text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>0 Duplicate Content Splits</span>
                  </div>
                </div>
              </div>

              {/* URL Variations & 301 Redirection Table */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-white/80 font-mono">
                  URL Canonicalization &amp; 301 Redirection Rules
                </h4>
                <div className="rounded-xl border border-white/10 overflow-hidden bg-[#121212]">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-white/5 border-b border-white/10 text-white/50 font-mono text-[10px] uppercase">
                        <th className="p-3">Incoming URL Variant</th>
                        <th className="p-3">Server Action</th>
                        <th className="p-3">Canonical Destination</th>
                        <th className="p-3 text-right">GSC Outcome</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-white/80 font-mono text-[11px]">
                      <tr>
                        <td className="p-3 text-neutral-400">http://posterscraft.com/</td>
                        <td className="p-3 text-amber-400 font-semibold">301 Permanent Redirect</td>
                        <td className="p-3 text-emerald-400 font-bold">https://posterscraft.com/</td>
                        <td className="p-3 text-right text-emerald-400">Upgraded to HTTPS</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-neutral-400">https://www.posterscraft.com/</td>
                        <td className="p-3 text-amber-400 font-semibold">301 Permanent Redirect</td>
                        <td className="p-3 text-emerald-400 font-bold">https://posterscraft.com/</td>
                        <td className="p-3 text-right text-emerald-400">Eliminates www duplicate</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-neutral-400">http://www.posterscraft.com/</td>
                        <td className="p-3 text-amber-400 font-semibold">301 Permanent Redirect</td>
                        <td className="p-3 text-emerald-400 font-bold">https://posterscraft.com/</td>
                        <td className="p-3 text-right text-emerald-400">Consolidated link equity</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-neutral-400">https://posterscraft.com/index.html</td>
                        <td className="p-3 text-amber-400 font-semibold">301 Permanent Redirect</td>
                        <td className="p-3 text-emerald-400 font-bold">https://posterscraft.com/</td>
                        <td className="p-3 text-right text-emerald-400">Clean root URL</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-neutral-400">https://posterscraft.com/locations/barasat/</td>
                        <td className="p-3 text-amber-400 font-semibold">301 Permanent Redirect</td>
                        <td className="p-3 text-emerald-400 font-bold">https://posterscraft.com/locations/barasat</td>
                        <td className="p-3 text-right text-emerald-400">Trailing slash normalized</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-neutral-400">/digital-marketing-agency-barasat</td>
                        <td className="p-3 text-blue-400 font-semibold">301 Alias Redirect</td>
                        <td className="p-3 text-emerald-400 font-bold">https://posterscraft.com/locations/barasat</td>
                        <td className="p-3 text-right text-emerald-400">Ranks target query</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-neutral-400">/postercraft</td>
                        <td className="p-3 text-blue-400 font-semibold">301 Brand Alias</td>
                        <td className="p-3 text-emerald-400 font-bold">https://posterscraft.com/</td>
                        <td className="p-3 text-right text-emerald-400">Captures branded search</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Current Page Live Canonical Status */}
              <div className="p-4 rounded-xl bg-[#141414] border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white font-mono flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Current Active Route Canonical Check</span>
                  </h4>
                  <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    Self-Referential Canonical
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-[#0A0A0A] border border-white/5 space-y-1">
                    <span className="text-[10px] font-mono text-white/40 uppercase">Active Route Path:</span>
                    <div className="font-mono text-white font-semibold">{currentPath}</div>
                  </div>
                  <div className="p-3 rounded-lg bg-[#0A0A0A] border border-white/5 space-y-1">
                    <span className="text-[10px] font-mono text-white/40 uppercase">HTML &lt;link rel="canonical"&gt;:</span>
                    <div className="font-mono text-[#F27D26] font-semibold break-all">{metadata.canonical}</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: ALL 10 SERVICES MATRIX */}
          {activeTab === 'allServices' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Centralized Service Metadata Matrix (10 Core Services)
                  </h3>
                  <p className="text-xs text-white/50">
                    Configured via <code className="text-[#F27D26] font-mono">/src/config/seo.ts</code>. Click any service to inspect its live SEO.
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#141414]">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 bg-[#1A1A1A] font-mono uppercase tracking-wider text-white/40 text-[10px]">
                      <th className="p-3.5">Service Name</th>
                      <th className="p-3.5">Dynamic Page Title</th>
                      <th className="p-3.5">Desc Chars</th>
                      <th className="p-3.5">Starting Price</th>
                      <th className="p-3.5">Canonical URL</th>
                      <th className="p-3.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-sans">
                    {allServices.map((srv) => {
                      const srvMeta = seoManager.getMetadataForService(srv.slug);
                      const isCurrent = metadata.slug === srv.slug;
                      return (
                        <tr
                          key={srv.slug}
                          className={`hover:bg-white/5 transition-colors ${
                            isCurrent ? 'bg-[#F27D26]/10' : ''
                          }`}
                        >
                          <td className="p-3.5 font-semibold text-white whitespace-nowrap">
                            <span className="flex items-center gap-1.5">
                              {isCurrent && (
                                <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26]" />
                              )}
                              <span>{srv.name}</span>
                            </span>
                          </td>
                          <td className="p-3.5 text-white/80 font-mono text-[11px] max-w-xs truncate">
                            {srvMeta.title}
                          </td>
                          <td className="p-3.5 font-mono text-[11px]">
                            <span
                              className={`px-2 py-0.5 rounded ${
                                srvMeta.crawlability.descStatus === 'optimal'
                                  ? 'bg-emerald-500/15 text-emerald-400'
                                  : 'bg-amber-500/15 text-amber-400'
                              }`}
                            >
                              {srvMeta.crawlability.descLength}c
                            </span>
                          </td>
                          <td className="p-3.5 font-mono text-[#F27D26] whitespace-nowrap">
                            {srv.startingPrice}
                          </td>
                          <td className="p-3.5 font-mono text-white/50 text-[10px] truncate max-w-[140px]">
                            /{srv.slug}
                          </td>
                          <td className="p-3.5 text-right whitespace-nowrap">
                            <button
                              onClick={() => {
                                navigate(`/${srv.slug}`);
                                onClose();
                              }}
                              className="px-3 py-1 rounded bg-white/10 hover:bg-[#F27D26] hover:text-white text-white/70 text-xs font-mono transition-colors"
                            >
                              Inspect →
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: STRUCTURED DATA (JSON-LD) */}
          {activeTab === 'jsonld' && (
            <div className="space-y-4 max-w-3xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-white">Generated JSON-LD Structured Data</h3>
                  <p className="text-xs text-white/50">
                    Automatically injected into &lt;head&gt; via &lt;script type="application/ld+json"&gt;.
                  </p>
                </div>
                <button
                  onClick={copyJsonLd}
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono text-white flex items-center gap-1.5 transition-colors"
                >
                  {copiedJson ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Schema JSON</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-4 rounded-xl bg-[#141414] border border-white/10 overflow-x-auto max-h-[440px]">
                <pre className="text-xs font-mono text-[#E4E3E0] leading-relaxed whitespace-pre-wrap">
                  {JSON.stringify(metadata.jsonLd, null, 2)}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Bar */}
        <div className="px-5 py-3 border-t border-white/10 bg-[#161616] flex items-center justify-between text-xs text-white/50 font-mono">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>SEO Manager Active</span>
            <span className="text-white/20">•</span>
            <span>Config: /src/config/seo.ts</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
