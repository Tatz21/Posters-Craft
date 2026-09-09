import React from 'react';
import { useRouter } from '../lib/router';
import { ROUTES } from '../lib/links';

interface LegalPageProps {
  initialTab?: 'privacy' | 'terms' | 'refund';
}

export const LegalPage: React.FC<LegalPageProps> = ({ initialTab }) => {
  const { currentPath, navigate } = useRouter();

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

  const handleTabChange = (tab: 'privacy' | 'terms' | 'refund') => {
    if (tab === 'terms') navigate(ROUTES.TERMS);
    else if (tab === 'refund') navigate(ROUTES.REFUND);
    else navigate(ROUTES.PRIVACY);
  };

  return (
    <div className="py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="text-center sm:text-left">
        <p className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] mb-4">
          Compliance Policy
        </p>
        <h1 className="text-3xl sm:text-5xl font-light text-[#F5F5F0] tracking-tight">
          {activeTab === 'privacy' && (
            <>PostersCraft Privacy Policy &amp; <span className="font-serif italic text-white">Data Protocols</span></>
          )}
          {activeTab === 'terms' && (
            <>Terms of Service &amp; <span className="font-serif italic text-white">Collaboration Guidelines</span></>
          )}
          {activeTab === 'refund' && (
            <>Refund Policy &amp; <span className="font-serif italic text-white">Studio Booking Terms</span></>
          )}
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-white/50">
          Last updated: August 2026 • Governed under the jurisdiction of Kolkata, West Bengal, India.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-4">
        <button
          type="button"
          onClick={() => handleTabChange('privacy')}
          className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
            activeTab === 'privacy'
              ? 'bg-[#E4E3E0] text-black shadow-md'
              : 'text-white/60 hover:text-white hover:bg-white/5'
          }`}
        >
          Privacy Policy
        </button>
        <button
          type="button"
          onClick={() => handleTabChange('terms')}
          className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
            activeTab === 'terms'
              ? 'bg-[#E4E3E0] text-black shadow-md'
              : 'text-white/60 hover:text-white hover:bg-white/5'
          }`}
        >
          Terms of Service
        </button>
        <button
          type="button"
          onClick={() => handleTabChange('refund')}
          className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
            activeTab === 'refund'
              ? 'bg-[#E4E3E0] text-black shadow-md'
              : 'text-white/60 hover:text-white hover:bg-white/5'
          }`}
        >
          Refund &amp; Cancellation
        </button>
      </div>

      {/* Content */}
      <div className="p-8 sm:p-12 rounded-3xl bg-[#141414] border border-white/10 text-sm text-white/70 space-y-6 leading-relaxed">
        {activeTab === 'privacy' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-[#F5F5F0]">1. Privacy Policy</h2>
            <p>
              PostersCraft (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;studio&rdquo;) is committed to
              protecting your privacy. This policy outlines our protocols regarding the collection,
              use, and disclosure of personal and corporate data when you interact with our website
              (https://posterscraft.com) or book our studio facilities.
            </p>
            <h3 className="text-base font-semibold text-[#F5F5F0]">Information We Collect</h3>
            <p>
              When you submit a project brief or schedule a studio session, we collect standard business
              contact details including your full name, official email address, telephone/WhatsApp
              number, company name, and project scope notes. We do not sell, rent, or trade your
              contact information with any third-party advertisers.
            </p>
            <h3 className="text-base font-semibold text-[#F5F5F0]">Data Security &amp; Analytics</h3>
            <p>
              We implement industry-standard encryption and security measures. We utilize anonymous,
              privacy-conscious web analytics to measure page load speeds and visitor journeys without
              storing invasive personal trackers.
            </p>
          </div>
        )}

        {activeTab === 'terms' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-[#F5F5F0]">2. Terms of Service</h2>
            <p>
              By accessing PostersCraft web applications, booking services, or engaging our studio
              team, you agree to comply with these terms.
            </p>
            <h3 className="text-base font-semibold text-[#F5F5F0]">Intellectual Property Ownership</h3>
            <p>
              Upon complete payment of project invoices, all custom software codebases, graphic
              assets, branding files, video renders, and project files created specifically for the
              client belong 100% to the client. PostersCraft retains the right to display non-confidential
              work samples in our public portfolio unless protected by a signed Non-Disclosure Agreement
              (NDA).
            </p>
            <h3 className="text-base font-semibold text-[#F5F5F0]">Client Collaboration &amp; Revisions</h3>
            <p>
              Projects include up to 3 structured rounds of feedback. Revisions must align with the
              agreed scope outlined in the initial statement of work. Subsequent scope expansions are
              billed at mutually agreed standard rates.
            </p>
          </div>
        )}

        {activeTab === 'refund' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-[#F5F5F0]">3. Refund &amp; Cancellation Policy</h2>
            <p>
              Because our digital engineering, marketing setups, and studio space bookings involve
              allocated engineering hours and exclusive facility locks, the following refund protocols apply:
            </p>
            <h3 className="text-base font-semibold text-[#F5F5F0]">Project Milestone Deposits</h3>
            <p>
              Initial project deposits (typically 40%) are non-refundable once architecture wireframes,
              design systems, or development sprints have commenced. If a project is cancelled prior
              to any work commencing, deposits are refunded minus a 10% administrative processing fee.
            </p>
            <h3 className="text-base font-semibold text-[#F5F5F0]">Baguiati Studio Space Bookings</h3>
            <p>
              Studio rental cancellations made at least 48 hours prior to the scheduled shoot time are
              eligible for a 100% reschedule credit or full refund. Cancellations made with less than
              24 hours notice forfeit the booking deposit due to reserved technician and floor blocking.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
