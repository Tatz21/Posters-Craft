import React, { useState } from 'react';
import { siteConfig } from '../../config/site';
import { useToast } from '../ui/Toast';
import {
  Send,
  CheckCircle2,
  Copy,
  Check,
  Sparkles,
  MessageCircle,
  HelpCircle,
  Loader2,
  AlertCircle,
  Mail,
} from 'lucide-react';

export const ProjectBriefForm: React.FC<{ defaultService?: string }> = ({
  defaultService = 'Web Development',
}) => {
  const [selectedService, setSelectedService] = useState<string>(defaultService);
  const [budget, setBudget] = useState<string>('₹35,000 - ₹75,000');
  const [timeline, setTimeline] = useState<string>('2 - 4 Weeks');
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [company, setCompany] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const { toast } = useToast();

  const availableServices = [
    'Web Development',
    'Mobile App Development',
    'SEO & Growth Marketing',
    'Video & Reels Editing',
    'Creative & Poster Production',
    'Brand Identity Systems',
    'Social Media Campaigns',
    'Event Management',
    'Studio Booking (Baguiati)',
  ];

  const budgetTiers = [
    '₹15,000 - ₹35,000 (Starter)',
    '₹35,000 - ₹75,000 (Growth Platform)',
    '₹75,000 - ₹1.5L+ (Enterprise / Full App)',
    'Retainer (Monthly)',
  ];

  const timelines = ['Urgent (< 2 Weeks)', '2 - 4 Weeks', '1 - 2 Months', 'Flexible Planning'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          company,
          service: selectedService,
          budget,
          timeline,
          notes,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to dispatch email via Resend.');
      }

      setIsSubmitted(true);
      toast({
        type: 'success',
        title: 'Project Brief Dispatched via Resend!',
        description: `Thank you, ${fullName || 'Client'}. Your inquiry was received and routed to PostersCraft engineering. We will follow up within 4 hours.`,
        duration: 7000,
        action: {
          label: 'WhatsApp Quick Chat',
          href: `https://wa.me/918981104129?text=${generateWhatsAppMessage()}`,
        },
      });
    } catch (err: unknown) {
      console.error('Submission error:', err);
      const msg = err instanceof Error ? err.message : 'Transmission failure';
      setSubmissionError(msg);
      toast({
        type: 'error',
        title: 'Delivery Notice',
        description: `${msg}. You can still route your brief immediately via WhatsApp or Email.`,
        duration: 8000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const generateWhatsAppMessage = () => {
    const text = `*New Project Inquiry via PostersCraft Website*
• *Name:* ${fullName || 'Not provided'}
• *Company:* ${company || 'N/A'}
• *Phone:* ${phone || 'N/A'}
• *Email:* ${email || 'N/A'}
• *Service:* ${selectedService}
• *Budget:* ${budget}
• *Timeline:* ${timeline}
• *Brief Notes:* ${notes || 'Looking to discuss requirements.'}`;

    return encodeURIComponent(text);
  };

  const copyBriefToClipboard = () => {
    const text = `PostersCraft Project Inquiry:
Client: ${fullName} (${company})
Contact: ${phone} / ${email}
Service: ${selectedService}
Budget: ${budget}
Timeline: ${timeline}
Notes: ${notes}`;

    navigator.clipboard.writeText(text);
    setIsCopied(true);
    toast({
      type: 'info',
      title: 'Copied to Clipboard',
      description: 'Project brief formatted and ready to paste into chat or email.',
      duration: 3500,
    });
    setTimeout(() => setIsCopied(false), 2500);
  };

  return (
    <div className="rounded-3xl bg-white border border-[#D8D2C5] p-6 sm:p-12 shadow-2xl relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D9381E]/5 rounded-full blur-3xl pointer-events-none" />

      {isSubmitted ? (
        <div className="text-center py-12 space-y-6 animate-in zoom-in-95 duration-200">
          <div className="w-16 h-16 rounded-full bg-[#EDE8DC] border border-[#D8D2C5] text-[#D9381E] mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2 max-w-md mx-auto">
            <h3 className="text-2xl font-bold text-[#141311]">Project Brief Received!</h3>
            <p className="text-sm text-[#524E46] leading-relaxed">
              Thank you, <span className="text-[#141311] font-semibold">{fullName}</span>. Our
              technical lead will review your requirements and reach out within 4 business hours.
            </p>
          </div>

          {/* Direct Instant WhatsApp Routing */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={`https://wa.me/918981104129?text=${generateWhatsAppMessage()}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#EDE8DC] hover:bg-[#E6E0D3] text-[#F6F3EC] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-[#D8D2C5]"
            >
              <MessageCircle className="w-4 h-4 text-[#D9381E]" />
              <span>Send Instantly on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={copyBriefToClipboard}
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#EDE8DC] hover:bg-[#E6E0D3] text-[#524E46] hover:text-[#141311] text-xs font-bold uppercase tracking-wider border border-[#D8D2C5] flex items-center justify-center gap-2"
            >
              {isCopied ? <Check className="w-4 h-4 text-[#D9381E]" /> : <Copy className="w-4 h-4" />}
              <span>{isCopied ? 'Copied Brief' : 'Copy Brief Summary'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsSubmitted(false)}
            className="text-xs text-[#D9381E] hover:underline font-mono pt-4 block mx-auto uppercase tracking-wider"
          >
            ← Submit Another Project Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Header */}
          <div className="border-b border-[#D8D2C5] pb-6">
            <p className="text-[#D9381E] text-xs font-bold uppercase tracking-[0.3em] mb-2">
              Project Brief Builder
            </p>
            <h3 className="text-2xl sm:text-4xl font-light tracking-tight text-[#141311]">
              Start Your <span className="font-serif italic text-[#D9381E]">Project Brief</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#524E46] mt-2">
              Select your required capabilities and estimate your project with transparent pricing.
            </p>
          </div>

          {/* 1. Service Selection */}
          <div className="space-y-3" role="group" aria-labelledby="brief-service-heading">
            <span id="brief-service-heading" className="block text-xs font-mono uppercase tracking-[0.15em] text-[#D9381E] font-bold">
              1. Select Primary Service or Capability:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {availableServices.map((srv) => (
                <button
                  key={srv}
                  type="button"
                  onClick={() => setSelectedService(srv)}
                  aria-pressed={selectedService === srv}
                  className={`p-3.5 rounded-2xl text-left text-xs font-medium border transition-all ${
                    selectedService === srv
                      ? 'bg-[#E4E3E0] border-transparent text-black font-bold shadow-md'
                      : 'bg-[#F6F3EC] border-[#D8D2C5] text-[#524E46] hover:text-[#141311] hover:bg-[#F6F3EC]'
                  }`}
                >
                  {srv}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Budget & Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="brief-budget-select" className="block text-xs font-mono uppercase tracking-[0.15em] text-[#D9381E] font-bold">
                2. Target Budget Range:
              </label>
              <select
                id="brief-budget-select"
                aria-label="Target Budget Range"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#F6F3EC] border border-[#D8D2C5] focus:border-[#D9381E] text-xs sm:text-sm text-[#141311] focus:outline-none font-mono"
              >
                {budgetTiers.map((tier) => (
                  <option key={tier} value={tier} className="bg-white text-[#141311]">
                    {tier}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="brief-timeline-select" className="block text-xs font-mono uppercase tracking-[0.15em] text-[#D9381E] font-bold">
                3. Expected Timeline:
              </label>
              <select
                id="brief-timeline-select"
                aria-label="Expected Timeline"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#F6F3EC] border border-[#D8D2C5] focus:border-[#D9381E] text-xs sm:text-sm text-[#141311] focus:outline-none font-mono"
              >
                {timelines.map((time) => (
                  <option key={time} value={time} className="bg-white text-[#141311]">
                    {time}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 3. Contact Details */}
          <div className="space-y-4 pt-2">
            <span className="block text-xs font-mono uppercase tracking-[0.15em] text-[#D9381E] font-bold">
              4. Contact &amp; Business Information:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="brief-full-name" className="sr-only">
                  Your Full Name
                </label>
                <input
                  id="brief-full-name"
                  type="text"
                  required
                  autoComplete="name"
                  aria-label="Your Full Name"
                  placeholder="Your Full Name *"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#F6F3EC] border border-[#D8D2C5] focus:border-[#D9381E] text-xs sm:text-sm text-[#141311] placeholder-[#736D63] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="brief-email" className="sr-only">
                  Official Email Address
                </label>
                <input
                  id="brief-email"
                  type="email"
                  required
                  autoComplete="email"
                  aria-label="Official Email Address"
                  placeholder="Official Email Address *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#F6F3EC] border border-[#D8D2C5] focus:border-[#D9381E] text-xs sm:text-sm text-[#141311] placeholder-[#736D63] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="brief-phone" className="sr-only">
                  Phone / WhatsApp Number
                </label>
                <input
                  id="brief-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  aria-label="Phone or WhatsApp Number"
                  placeholder="Phone / WhatsApp Number *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#F6F3EC] border border-[#D8D2C5] focus:border-[#D9381E] text-xs sm:text-sm text-[#141311] placeholder-[#736D63] focus:outline-none font-mono"
                />
              </div>

              <div>
                <label htmlFor="brief-company" className="sr-only">
                  Brand / Company Name
                </label>
                <input
                  id="brief-company"
                  type="text"
                  autoComplete="organization"
                  aria-label="Brand or Company Name"
                  placeholder="Brand / Company Name"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#F6F3EC] border border-[#D8D2C5] focus:border-[#D9381E] text-xs sm:text-sm text-[#141311] placeholder-[#736D63] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="brief-notes" className="sr-only">
                Project Goals and Notes
              </label>
              <textarea
                id="brief-notes"
                rows={3}
                aria-label="Project Goals and Notes"
                placeholder="Tell us about your project goals, references, or existing site..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#F6F3EC] border border-[#D8D2C5] focus:border-[#D9381E] text-xs sm:text-sm text-[#141311] placeholder-[#736D63] focus:outline-none resize-y"
              />
            </div>

            {submissionError && (
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs space-y-2">
                <div className="flex items-center gap-2 font-semibold">
                  <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>Notice: {submissionError}</span>
                </div>
                <p className="text-[#524E46]">
                  You can also dispatch your brief directly via{' '}
                  <a
                    href={`https://wa.me/918981104129?text=${generateWhatsAppMessage()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D9381E] underline font-semibold hover:text-[#141311]"
                  >
                    WhatsApp Chat
                  </a>{' '}
                  or email{' '}
                  <a
                    href={`mailto:contact@posterscraft.com?subject=Project Inquiry: ${encodeURIComponent(fullName || 'Client')} (${encodeURIComponent(selectedService)})&body=${encodeURIComponent(`Client: ${fullName}\nPhone: ${phone}\nCompany: ${company}\nService: ${selectedService}\nBudget: ${budget}\nTimeline: ${timeline}\nNotes: ${notes}`)}`}
                    className="text-[#D9381E] underline font-semibold hover:text-[#141311]"
                  >
                    contact@posterscraft.com
                  </a>.
                </p>
              </div>
            )}
          </div>

          {/* Submit Action */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-[#736D63] font-mono flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D9381E]" />
              <span>Response within 4 business hours guaranteed</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#D9381E] hover:bg-[#B82B14] disabled:bg-[#EDE8DC] disabled:cursor-not-allowed text-[#F6F3EC] font-bold text-xs uppercase tracking-widest shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-black" />
                  <span>Dispatching via Resend...</span>
                </>
              ) : (
                <>
                  <span>Submit Project Brief</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
