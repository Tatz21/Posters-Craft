import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Sparkles, CheckCircle2, ArrowRight, Copy, Check } from 'lucide-react';

export interface HoverViewData {
  title: string;
  badgeText?: string;
  badgeColor?: string;
  description: string;
  ctaText?: string;
  ctaHref?: string;
  imageUrl?: string;
  gradient?: 'orange' | 'gray' | 'purple' | 'green' | 'blue';
  highlights?: string[];
  metrics?: string;
  isExternal?: boolean;
}

interface HoverViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: HoverViewData | null;
}

export const HoverViewModal: React.FC<HoverViewModalProps> = ({
  isOpen,
  onClose,
  data,
}) => {
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!data) return null;

  const handleCopyLink = () => {
    if (data.ctaHref) {
      const fullUrl = data.ctaHref.startsWith('http')
        ? data.ctaHref
        : `${window.location.origin}${data.ctaHref}`;
      navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const gradientClasses = {
    orange: 'from-orange-500/20 via-amber-500/10 to-transparent border-orange-500/30',
    purple: 'from-purple-500/20 via-indigo-500/10 to-transparent border-purple-500/30',
    green: 'from-emerald-500/20 via-teal-500/10 to-transparent border-emerald-500/30',
    gray: 'from-slate-500/20 via-zinc-500/10 to-transparent border-slate-500/30',
    blue: 'from-blue-500/20 via-cyan-500/10 to-transparent border-blue-500/30',
  }[data.gradient || 'gray'];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl max-h-[90vh] flex flex-col bg-white border border-[#D8D2C5] rounded-3xl shadow-2xl overflow-hidden z-10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header with gradient ambiance */}
            <div className={`p-6 sm:p-8 bg-gradient-to-br ${gradientClasses} border-b border-[#D8D2C5] relative`}>
              <div className="flex items-center justify-between gap-4">
                {/* Badge */}
                {data.badgeText && (
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#EDE8DC] px-3 py-1 text-xs font-mono font-medium text-[#141311] backdrop-blur-md border border-[#D8D2C5]">
                    <span
                      className="h-2 w-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: data.badgeColor || '#D9381E' }}
                    />
                    <span>{data.badgeText}</span>
                  </div>
                )}

                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-full bg-[#EDE8DC] hover:bg-[#E6E0D3] text-[#524E46] hover:text-[#141311] flex items-center justify-center transition-colors ml-auto"
                  aria-label="Close hover view"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#141311] mt-4 tracking-tight">
                {data.title}
              </h3>
              {data.metrics && (
                <p className="text-xs font-mono text-[#D9381E] mt-1 font-semibold uppercase tracking-wider">
                  {data.metrics}
                </p>
              )}
            </div>

            {/* Content Body */}
            <div className="p-6 sm:p-8 space-y-6 overflow-y-auto">
              <p className="text-sm sm:text-base text-[#141311] leading-relaxed">
                {data.description}
              </p>

              {/* Highlights */}
              {data.highlights && data.highlights.length > 0 && (
                <div className="space-y-2.5 pt-2">
                  <h4 className="text-xs font-mono text-[#736D63] uppercase tracking-wider font-bold">
                    Key Features &amp; Specifications
                  </h4>
                  <div className="space-y-2">
                    {data.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#141311]">
                        <CheckCircle2 className="w-4 h-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* URL preview if external */}
              {data.ctaHref && data.ctaHref.startsWith('http') && (
                <div className="p-4 rounded-xl bg-black/40 border border-[#D8D2C5] flex items-center justify-between gap-4">
                  <div className="truncate">
                    <span className="text-[10px] font-mono text-[#736D63] block">Target Application URL:</span>
                    <span className="text-xs font-mono text-[#10B981] truncate">{data.ctaHref}</span>
                  </div>
                  <button
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EDE8DC] hover:bg-[#E6E0D3] text-xs text-[#141311] transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Modal Actions Footer */}
            <div className="p-4 sm:p-6 bg-[#EDE8DC] border-t border-[#D8D2C5] flex items-center justify-between gap-3">
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-full text-xs font-mono text-[#524E46] hover:text-[#141311] transition-colors"
              >
                Close Preview
              </button>

              {data.ctaHref && (
                <a
                  href={data.ctaHref}
                  target={data.ctaHref.startsWith('http') ? '_blank' : undefined}
                  rel={data.ctaHref.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#D9381E] hover:bg-[#B82B14] text-[#F6F3EC] font-bold text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-orange-500/25 group"
                  onClick={onClose}
                >
                  <span>{data.ctaText || 'Launch Application'}</span>
                  {data.ctaHref.startsWith('http') ? (
                    <ExternalLink className="w-3.5 h-3.5" />
                  ) : (
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  )}
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default HoverViewModal;
