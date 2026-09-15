import React, { useState, useEffect } from 'react';
import { siteConfig } from '../../config/site';
import { MessageCircle, Phone, ArrowUp } from 'lucide-react';

export const FloatingActions: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setShowScrollTop(window.scrollY > 300);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-16 lg:bottom-10 right-4 z-40 flex flex-col items-center space-y-2.5">
      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top of page"
          className="w-10 h-10 rounded-full bg-[#141414]/90 text-white/70 hover:text-white hover:bg-[#202020] border border-white/10 shadow-xl flex items-center justify-center transition-all animate-in fade-in zoom-in duration-200"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Direct Phone Call */}
      <a
        href={siteConfig.contact.phoneLink}
        aria-label="Call PostersCraft"
        className="w-11 h-11 rounded-full bg-[#1A1A1A] hover:bg-[#262626] border border-white/20 text-white shadow-xl flex items-center justify-center transition-transform hover:scale-105"
        title="Call +91 8981104129"
      >
        <Phone className="w-5 h-5 text-[#F27D26]" />
      </a>

      {/* WhatsApp Chat Button */}
      <a
        href={siteConfig.contact.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with PostersCraft on WhatsApp"
        className="w-12 h-12 rounded-full bg-[#F27D26] hover:bg-[#ff8e3d] text-white shadow-xl shadow-[#F27D26]/30 flex items-center justify-center transition-transform hover:scale-110"
        title="Instant WhatsApp Support"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
};
