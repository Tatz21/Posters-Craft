import React, { useState, useEffect } from 'react';
import { useRouter } from '../lib/router';
import { ROUTES } from '../lib/links';
import { ShieldCheck, FileText, RefreshCcw, CheckCircle2, Download, Copy, AlertCircle } from 'lucide-react';

interface LegalPageProps {
  initialTab?: 'privacy' | 'terms' | 'refund';
}

// Fallback legal policies guaranteed to render if text files are missing or network fails
const FALLBACK_LEGAL_DATA = {
  privacy: {
    title: 'Privacy Policy & Data Security Protocols',
    subtitle: 'PostersCraft Privacy Policy & Data Protocols',
    lastUpdated: 'August 2026',
    jurisdiction: 'Kolkata, West Bengal, India',
    sections: [
      {
        heading: '1. Information We Collect',
        content: `PostersCraft ("we", "our", or "studio") values your privacy. When you submit a project brief, contact our team, or reserve studio facilities, we collect information including your full name, official email address, phone/WhatsApp number, company name, and project scope details. We never sell, rent, or trade your contact information to third-party marketing companies.`,
      },
      {
        heading: '2. Use of Information',
        content: `We use collected data solely to review project requirements, prepare detailed architecture scopes and estimates, communicate project milestones, issue GST-compliant invoices, and provide ongoing technical support.`,
      },
      {
        heading: '3. Data Security & Storage',
        content: `We implement enterprise-grade encryption and access controls. All client credentials, server tokens, and private repositories are stored in encrypted vaults and deleted upon project handover per client instruction.`,
      },
      {
        heading: '4. Cookies & Web Analytics',
        content: `Our website utilizes anonymous, privacy-focused telemetry to benchmark page load performance and user navigation flows without storing invasive third-party tracking cookies or personal fingerprinting.`,
      },
      {
        heading: '5. Contact & Data Controller',
        content: `For any inquiries regarding data protection or to request deletion of your contact records, contact our privacy compliance team at contact@posterscraft.com or call +91 8981104129.`,
      },
    ],
  },
  terms: {
    title: 'Terms of Service & Collaboration Guidelines',
    subtitle: 'Terms of Service & Collaboration Guidelines',
    lastUpdated: 'August 2026',
    jurisdiction: 'Kolkata, West Bengal, India',
    sections: [
      {
        heading: '1. Agreement & Collaboration Scope',
        content: `By accessing PostersCraft digital platforms, commissioning software engineering services, booking marketing campaigns, or renting our Baguiati studio space, you agree to these Terms of Service and our project milestones.`,
      },
      {
        heading: '2. Intellectual Property & 100% Code Ownership',
        content: `Upon final settlement of project milestone invoices, all custom source code, application architectures, visual branding assets, and commercial video deliverables belong 100% to the client. PostersCraft retains the right to display non-confidential screenshots in our public portfolio unless protected under an executed Non-Disclosure Agreement (NDA).`,
      },
      {
        heading: '3. Milestone Deliverables & Revision Rounds',
        content: `Each engagement includes up to three (3) structured revision rounds per milestone stage within the agreed Statement of Work (SOW). Out-of-scope feature requests or architectural pivots are estimated and billed at our standard sprint rates.`,
      },
      {
        heading: '4. Studio Facility Bookings (Baguiati, Kolkata)',
        content: `Our 1,200 sq.ft. production space and equipment rentals must be scheduled in advance. Clients are responsible for reasonable care of studio lighting and audio gear during their booking slot.`,
      },
      {
        heading: '5. Governing Law & Dispute Resolution',
        content: `These terms are governed in accordance with the laws of India. Any legal disputes arising out of contracts or services will be settled exclusively within the jurisdiction of courts in Kolkata, West Bengal.`,
      },
    ],
  },
  refund: {
    title: 'Refund & Cancellation Policy',
    subtitle: 'Refund Policy & Studio Booking Terms',
    lastUpdated: 'August 2026',
    jurisdiction: 'Kolkata, West Bengal, India',
    sections: [
      {
        heading: '1. Project Milestone Deposits',
        content: `Initial milestone deposits (typically 40%) cover preliminary architectural wireframing, technical planning, and dedicated engineering sprint allocation. Deposits are non-refundable once development or design sprints have begun. If a project is cancelled prior to any sprint work commencing, deposits are refunded minus a 10% administrative processing fee.`,
      },
      {
        heading: '2. Ongoing Milestone Stages',
        content: `Payments for approved milestone deliverables (e.g. Phase 1 UI/UX approval, Phase 2 Beta release) are non-refundable once the deliverable code has been demonstrated and approved.`,
      },
      {
        heading: '3. Baguiati Studio Space Bookings',
        content: `Studio rental cancellations made at least 48 hours prior to the scheduled shoot time qualify for a 100% reschedule credit or full refund. Cancellations made with less than 24 hours notice forfeit the booking deposit due to reserved technical crew and studio blocking.`,
      },
    ],
  },
};

export const LegalPage: React.FC<LegalPageProps> = ({ initialTab }) => {
  const { currentPath, navigate } = useRouter();

  // Determine active tab dynamically from route or props
  const isTerms =
    initialTab === 'terms' ||
    currentPath === ROUTES.TERMS ||
    currentPath === '/terms' ||
    currentPath === '/terms-of-service' ||
    currentPath === '/terms-and-conditions' ||
    currentPath === '/tos';

  const isRefund =
    initialTab === 'refund' ||
    currentPath === ROUTES.REFUND ||
    currentPath === '/refund' ||
    currentPath === '/refund-policy' ||
    currentPath === '/cancellation-policy';

  const activeTab: 'privacy' | 'terms' | 'refund' = isTerms
    ? 'terms'
    : isRefund
    ? 'refund'
    : 'privacy';

  // Dynamic content state
  const [dynamicText, setDynamicText] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'formatted' | 'raw'>('formatted');

  // Dynamically load external legal text files based on the requested route/tab
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setLoadError(false);

    const fileMap: Record<'privacy' | 'terms' | 'refund', string[]> = {
      privacy: ['/privacy-policy.txt', '/privacy.txt'],
      terms: ['/terms.txt', '/terms-of-service.txt'],
      refund: ['/refund-policy.txt', '/refund.txt'],
    };

    const targetFiles = fileMap[activeTab];

    // Attempt to fetch the primary text file
    const tryFetch = async () => {
      for (const fileUrl of targetFiles) {
        try {
          const res = await fetch(fileUrl);
          if (res.ok) {
            const text = await res.text();
            if (isMounted && text && text.trim().length > 0) {
              setDynamicText(text);
              setLoading(false);
              return;
            }
          }
        } catch {
          // Continue to next fallback file or default content
        }
      }

      // If text files are missing or network failed, fall back safely to default content
      if (isMounted) {
        setDynamicText(null);
        setLoadError(false); // Graceful fallback prevents any 404 or error banner
        setLoading(false);
      }
    };

    tryFetch();

    return () => {
      isMounted = false;
    };
  }, [activeTab]);

  const handleTabChange = (tab: 'privacy' | 'terms' | 'refund') => {
    if (tab === 'terms') navigate(ROUTES.TERMS);
    else if (tab === 'refund') navigate(ROUTES.REFUND);
    else navigate(ROUTES.PRIVACY);
  };

  const currentPolicy = FALLBACK_LEGAL_DATA[activeTab];

  const handleCopy = () => {
    const textToCopy =
      dynamicText ||
      `${currentPolicy.title}\nLast Updated: ${currentPolicy.lastUpdated}\n\n` +
        currentPolicy.sections.map((s) => `${s.heading}\n${s.content}`).join('\n\n');

    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleDownload = () => {
    const textToDownload =
      dynamicText ||
      `${currentPolicy.title}\nLast Updated: ${currentPolicy.lastUpdated}\n\n` +
        currentPolicy.sections.map((s) => `${s.heading}\n${s.content}`).join('\n\n');

    const blob = new Blob([textToDownload], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeTab}-policy.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Header */}
      <div className="text-center sm:text-left space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[#D9381E] text-xs font-mono font-bold uppercase tracking-[0.25em] px-3 py-1 rounded-full bg-[#D9381E]/10 border border-[#D9381E]/20">
            Compliance &amp; Legal Framework
          </span>
          <span className="text-[#736D63] text-xs font-mono flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            Verified Dynamic Route
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-light text-[#141311] tracking-tight">
          {activeTab === 'privacy' && (
            <>
              PostersCraft Privacy Policy &amp;{' '}
              <span className="font-serif italic text-[#D9381E]">Data Protocols</span>
            </>
          )}
          {activeTab === 'terms' && (
            <>
              Terms of Service &amp;{' '}
              <span className="font-serif italic text-[#D9381E]">Collaboration Guidelines</span>
            </>
          )}
          {activeTab === 'refund' && (
            <>
              Refund Policy &amp;{' '}
              <span className="font-serif italic text-[#D9381E]">Studio Booking Terms</span>
            </>
          )}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1 border-b border-[#D8D2C5] pb-6 text-xs text-[#736D63]">
          <p>
            Last updated: {currentPolicy.lastUpdated} • Governed under the jurisdiction of{' '}
            <strong className="text-[#141311]">{currentPolicy.jurisdiction}</strong>.
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="px-3 py-1.5 rounded-lg bg-[#EDE8DC] hover:bg-[#EDE8DC] border border-[#D8D2C5] text-[#141311] font-mono text-xs flex items-center gap-1.5 transition-colors"
              title="Copy policy to clipboard"
            >
              <Copy className="w-3.5 h-3.5 text-[#524E46]" />
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="px-3 py-1.5 rounded-lg bg-[#EDE8DC] hover:bg-[#EDE8DC] border border-[#D8D2C5] text-[#141311] font-mono text-xs flex items-center gap-1.5 transition-colors"
              title="Download text file"
            >
              <Download className="w-3.5 h-3.5 text-[#524E46]" />
              <span>Download .txt</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white border border-[#D8D2C5]">
          <button
            type="button"
            onClick={() => handleTabChange('privacy')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === 'privacy'
                ? 'bg-[#141311] text-[#F6F3EC] shadow-md'
                : 'text-[#524E46] hover:text-[#141311] hover:bg-[#EDE8DC]'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Privacy Policy</span>
          </button>
          <button
            type="button"
            onClick={() => handleTabChange('terms')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === 'terms'
                ? 'bg-[#141311] text-[#F6F3EC] shadow-md'
                : 'text-[#524E46] hover:text-[#141311] hover:bg-[#EDE8DC]'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Terms of Service</span>
          </button>
          <button
            type="button"
            onClick={() => handleTabChange('refund')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === 'refund'
                ? 'bg-[#141311] text-[#F6F3EC] shadow-md'
                : 'text-[#524E46] hover:text-[#141311] hover:bg-[#EDE8DC]'
            }`}
          >
            <RefreshCcw className="w-4 h-4" />
            <span>Refund &amp; Cancellation</span>
          </button>
        </div>

        {/* View Mode Switcher if dynamic text is available */}
        {dynamicText && (
          <div className="flex items-center gap-1 text-xs font-mono">
            <button
              type="button"
              onClick={() => setViewMode('formatted')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                viewMode === 'formatted'
                  ? 'bg-[#EDE8DC] text-[#141311] font-bold'
                  : 'text-[#736D63] hover:text-[#141311]'
              }`}
            >
              Structured View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('raw')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                viewMode === 'raw'
                  ? 'bg-[#EDE8DC] text-[#141311] font-bold'
                  : 'text-[#736D63] hover:text-[#141311]'
              }`}
            >
              Raw Text
            </button>
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#D8D2C5] text-sm text-[#524E46] space-y-8 leading-relaxed shadow-2xl">
        {loading ? (
          <div className="py-12 text-center space-y-3">
            <div className="w-8 h-8 border-2 border-[#D9381E] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs font-mono text-[#736D63]">Loading legal documentation...</p>
          </div>
        ) : viewMode === 'raw' && dynamicText ? (
          <pre className="p-6 rounded-2xl bg-black/50 border border-[#D8D2C5] text-xs font-mono text-emerald-400/90 whitespace-pre-wrap leading-relaxed overflow-x-auto">
            {dynamicText}
          </pre>
        ) : (
          <div className="space-y-8">
            {/* Introductory notice */}
            <div className="p-4 rounded-2xl bg-[#EDE8DC] border border-[#E6E0D3] text-xs text-[#524E46] flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-[#D9381E] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#141311]">Official Studio Policy</p>
                <p className="mt-0.5">
                  This legal policy applies to all web engineering contracts, performance marketing
                  campaigns, and creative media production contracted through PostersCraft Studio.
                </p>
              </div>
            </div>

            {/* Render structured policy sections */}
            <div className="space-y-6 divide-y divide-white/5">
              {currentPolicy.sections.map((section, idx) => (
                <div key={section.heading} className={idx > 0 ? 'pt-6 space-y-2' : 'space-y-2'}>
                  <h2 className="text-base sm:text-lg font-bold text-[#141311]">
                    {section.heading}
                  </h2>
                  <p className="text-[#524E46] leading-relaxed text-sm sm:text-base">
                    {section.content}
                  </p>
                </div>
              ))}
            </div>

            {/* Contact Footer in Policy */}
            <div className="pt-6 border-t border-[#D8D2C5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[#736D63]">
              <span>PostersCraft Studio • Madhyamgram &amp; Baguiati, Kolkata</span>
              <span>Inquiries: contact@posterscraft.com</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
