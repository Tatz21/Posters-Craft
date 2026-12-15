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
          setShowScrollTop(window.scrollY > 360);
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
    <div className="fixed bottom-20 lg:bottom-8 right-4 z-40 flex flex-col items-center space-y-2.5">
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top of page"
          className="w-10 h-10 rounded-full bg-white text-[#141311] hover:bg-[#EDE8DC] border border-[#D8D2C5] shadow-md flex items-center justify-center transition-colors"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <a
        href={siteConfig.contact.phoneLink}
        aria-label="Call PostersCraft"
        className="w-11 h-11 rounded-full bg-[#171614] hover:bg-[#2B2824] text-[#F6F3EC] shadow-md flex items-center justify-center transition-transform hover:scale-105"
        title="Call +91 8981104129"
      >
        <Phone className="w-4 h-4 text-[#D9381E]" />
      </a>

      <a
        href={siteConfig.contact.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with PostersCraft on WhatsApp"
        className="w-12 h-12 rounded-full bg-[#D9381E] hover:bg-[#B82B14] text-[#F6F3EC] shadow-lg flex items-center justify-center transition-transform hover:scale-105"
        title="Instant WhatsApp Support"
      >
        <MessageCircle className="w-5 h-5" />
      </a>
    </div>
  );
};
