import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Copy,
  Check,
  ThumbsUp,
  ThumbsDown,
  Sparkles,
  Maximize2,
  Minimize2,
  Share2,
} from 'lucide-react';
import { useToast } from '../ui/Toast';

export interface AccordionFaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface FaqAccordionProps {
  items: AccordionFaqItem[];
  allowMultiple?: boolean;
  defaultOpenId?: string | null;
  searchQuery?: string;
  showControls?: boolean;
  className?: string;
}

// Subtle text highlighter for search matches
const HighlightMatch: React.FC<{ text: string; query?: string }> = ({ text, query }) => {
  if (!query || query.trim() === '') {
    return <span>{text}</span>;
  }

  const trimmed = query.trim();
  const regex = new RegExp(`(${trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);

  return (
    <span>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <mark
            key={i}
            className="bg-[#F27D26]/25 text-[#F27D26] px-1 py-0.5 rounded font-semibold"
          >
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </span>
  );
};

export const FaqAccordion: React.FC<FaqAccordionProps> = ({
  items,
  allowMultiple = false,
  defaultOpenId = items[0]?.id || null,
  searchQuery = '',
  showControls = true,
  className = '',
}) => {
  const { toast } = useToast();
  const [multipleMode, setMultipleMode] = useState<boolean>(allowMultiple);
  const [openIds, setOpenIds] = useState<Set<string>>(() => {
    const initial = new Set<string>();
    if (defaultOpenId) initial.add(defaultOpenId);
    return initial;
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Record<string, 'yes' | 'no'>>({});

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        if (!multipleMode) {
          next.clear();
        }
        next.add(id);
      }
      return next;
    });
  };

  const expandAll = () => {
    setMultipleMode(true);
    setOpenIds(new Set(items.map((item) => item.id)));
  };

  const collapseAll = () => {
    setOpenIds(new Set());
  };

  const handleCopyLink = (id: string, question: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.hash = `faq-${id}`;
      navigator.clipboard.writeText(url.toString());
      setCopiedId(id);
      toast({
        title: 'Direct Link Copied',
        description: `Link to "${question.slice(0, 45)}..." copied to clipboard.`,
        type: 'success',
      });
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleFeedback = (id: string, vote: 'yes' | 'no', e: React.MouseEvent) => {
    e.stopPropagation();
    setFeedback((prev) => ({ ...prev, [id]: vote }));
    toast({
      title: vote === 'yes' ? 'Thank you!' : 'Feedback Recorded',
      description:
        vote === 'yes'
          ? 'Glad this answer was helpful for your project.'
          : 'We will improve this explanation in our knowledge base.',
      type: vote === 'yes' ? 'success' : 'info',
    });
  };

  const allOpen = items.length > 0 && items.every((item) => openIds.has(item.id));
  const noneOpen = openIds.size === 0;

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Top utility action bar */}
      {showControls && items.length > 1 && (
        <div className="flex items-center justify-between gap-3 px-1 py-1 text-xs text-white/50 border-b border-white/5 pb-3">
          <div className="flex items-center gap-2 font-mono">
            <span className="text-white/40">Showing</span>
            <span className="text-[#F27D26] font-bold">{items.length}</span>
            <span>questions</span>
            {openIds.size > 0 && (
              <span className="hidden sm:inline text-white/30">
                • {openIds.size} open
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Toggle Multiple Open Mode */}
            <button
              type="button"
              onClick={() => {
                setMultipleMode((prev) => {
                  const next = !prev;
                  if (!next && openIds.size > 1) {
                    // keep only first open item in single mode
                    const first = Array.from(openIds)[0];
                    setOpenIds(new Set(first ? [first] : []));
                  }
                  return next;
                });
              }}
              title="Toggle single or multiple question expansion"
              className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-mono transition-colors ${
                multipleMode
                  ? 'border-[#F27D26]/40 bg-[#F27D26]/10 text-[#F27D26]'
                  : 'border-white/10 bg-white/5 text-white/60 hover:text-white'
              }`}
            >
              <span>Multi-view:</span>
              <span className="font-semibold">{multipleMode ? 'On' : 'Off'}</span>
            </button>

            {/* Quick Expand/Collapse All */}
            {allOpen ? (
              <button
                type="button"
                onClick={collapseAll}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-colors cursor-pointer text-[11px]"
              >
                <Minimize2 className="w-3 h-3 text-[#F27D26]" />
                <span>Collapse All</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={expandAll}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-colors cursor-pointer text-[11px]"
              >
                <Maximize2 className="w-3 h-3 text-[#F27D26]" />
                <span>Expand All</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Accordion Items List */}
      <div className="space-y-3">
        {items.map((item, index) => {
          const isOpen = openIds.has(item.id);
          const isCopied = copiedId === item.id;
          const userVote = feedback[item.id];
          const itemNumber = (index + 1).toString().padStart(2, '0');

          return (
            <motion.div
              key={item.id}
              id={`faq-${item.id}`}
              layout="position"
              transition={{ layout: { duration: 0.25, ease: 'easeOut' } }}
              className={`relative rounded-2xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? 'bg-[#141414] border-[#F27D26]/40 shadow-[0_8px_24px_rgba(0,0,0,0.4),0_0_20px_rgba(242,125,38,0.06)]'
                  : 'bg-[#111111] border-white/10 hover:border-white/20 hover:bg-[#131313]'
              }`}
            >
              {/* Left edge active indicator */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ scaleY: 0, opacity: 0 }}
                    animate={{ scaleY: 1, opacity: 1 }}
                    exit={{ scaleY: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    className="absolute left-0 top-0 bottom-0 w-1 bg-[#F27D26] origin-top"
                  />
                )}
              </AnimatePresence>

              {/* Accordion Header Bar */}
              <div
                onClick={(e) => {
                  if (!(e.target as HTMLElement).closest('[data-copy-button]')) {
                    toggleItem(item.id);
                  }
                }}
                className="w-full px-5 py-4 sm:px-6 sm:py-5 text-left flex items-start sm:items-center justify-between gap-4 rounded-2xl cursor-pointer select-none group"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleItem(item.id);
                  }}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  id={`faq-trigger-${item.id}`}
                  className="flex items-start sm:items-center gap-3.5 flex-1 min-w-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D26]/60 rounded-lg cursor-pointer"
                >
                  {/* Question Index Badge */}
                  <span
                    className={`font-mono text-xs font-semibold px-2 py-0.5 rounded-md flex-shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#F27D26]/20 text-[#F27D26] border border-[#F27D26]/30'
                        : 'bg-white/5 text-white/40 border border-white/10 group-hover:text-white/70'
                    }`}
                  >
                    {itemNumber}
                  </span>

                  {/* Optional Category Pill */}
                  {item.category && (
                    <span className="hidden sm:inline-block font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/50 flex-shrink-0">
                      {item.category}
                    </span>
                  )}

                  {/* Question Heading */}
                  <span
                    className={`text-sm sm:text-base font-medium tracking-tight transition-colors leading-snug flex-1 ${
                      isOpen
                        ? 'text-[#F5F5F0] font-semibold'
                        : 'text-white/80 group-hover:text-white'
                    }`}
                  >
                    <HighlightMatch text={item.question} query={searchQuery} />
                  </span>
                </button>

                {/* Right controls: Share & Smooth Animated Rotating Chevron */}
                <div className="flex items-center gap-2 flex-shrink-0 ml-2 mt-0.5 sm:mt-0">
                  <button
                    type="button"
                    data-copy-button="true"
                    onClick={(e) => handleCopyLink(item.id, item.question, e)}
                    title="Copy direct question link"
                    className="opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity p-1.5 rounded hover:bg-white/10 text-white/40 hover:text-white cursor-pointer"
                    aria-label="Copy link to question"
                  >
                    {isCopied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <div
                    aria-hidden="true"
                    className="cursor-pointer"
                  >
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className={`w-7 h-7 rounded-full flex items-center justify-center border transition-colors ${
                        isOpen
                          ? 'bg-[#F27D26]/10 border-[#F27D26]/40 text-[#F27D26]'
                          : 'bg-white/5 border-white/10 text-white/40 group-hover:text-white group-hover:border-white/20'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Smooth Animated Collapsible Content */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${item.id}`}
                    key={`content-${item.id}`}
                    initial="collapsed"
                    animate="open"
                    exit="collapsed"
                    variants={{
                      open: {
                        opacity: 1,
                        height: 'auto',
                        transition: {
                          height: {
                            duration: 0.32,
                            ease: [0.04, 0.62, 0.23, 0.98],
                          },
                          opacity: { duration: 0.25, delay: 0.05, ease: 'easeIn' },
                        },
                      },
                      collapsed: {
                        opacity: 0,
                        height: 0,
                        transition: {
                          height: {
                            duration: 0.28,
                            ease: [0.04, 0.62, 0.23, 0.98],
                          },
                          opacity: { duration: 0.15, ease: 'easeOut' },
                        },
                      },
                    }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 sm:px-6 pb-5 pt-1 sm:pb-6 text-xs sm:text-sm text-white/70 leading-relaxed border-t border-white/10 bg-[#0C0C0C]/90">
                      {/* Answer paragraph */}
                      <p className="font-normal text-white/75 sm:pl-10">
                        <HighlightMatch text={item.answer} query={searchQuery} />
                      </p>

                      {/* Footer micro-actions: Feedback helpfulness & Direct Link */}
                      <div className="mt-4 pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-3 text-[11px] text-white/40 sm:pl-10">
                        <div className="flex items-center gap-2">
                          <span>Was this helpful?</span>
                          <button
                            type="button"
                            onClick={(e) => handleFeedback(item.id, 'yes', e)}
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border transition-colors ${
                              userVote === 'yes'
                                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 font-semibold'
                                : 'bg-white/5 border-white/10 hover:bg-white/10 text-white/60 hover:text-white'
                            }`}
                          >
                            <ThumbsUp className="w-3 h-3" />
                            <span>Yes</span>
                          </button>
                          <button
                            type="button"
                            onClick={(e) => handleFeedback(item.id, 'no', e)}
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border transition-colors ${
                              userVote === 'no'
                                ? 'bg-rose-500/10 border-rose-500/30 text-rose-400 font-semibold'
                                : 'bg-white/5 border-white/10 hover:bg-white/10 text-white/60 hover:text-white'
                            }`}
                          >
                            <ThumbsDown className="w-3 h-3" />
                            <span>No</span>
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => handleCopyLink(item.id, item.question, e)}
                          className="flex items-center gap-1 text-white/40 hover:text-[#F27D26] transition-colors"
                        >
                          <Share2 className="w-3 h-3" />
                          <span>Share Question</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
