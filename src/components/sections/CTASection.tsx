import React from 'react';
import { Link } from '../../lib/router';
import { ROUTES } from '../../lib/links';
import { siteConfig } from '../../config/site';
import { MessageSquare, Phone, ArrowRight, MapPin, Sparkles } from 'lucide-react';

export const CTASection: React.FC<{
  title?: string;
  subtitle?: string;
  buttonText?: string;
}> = ({
  title = 'Ready to Build or Scale Your Digital Product?',
  subtitle = 'Get a comprehensive project estimate, review our code architectures, or schedule an in-person session at our Baguiati production studio.',
  buttonText = 'Start Your Project Brief',
}) => {
  return (
    <section className="py-20 sm:py-28 bg-[#0A0A0A] relative border-t border-white/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="rounded-3xl bg-[#141414] border border-white/10 p-8 sm:p-16 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#F27D26]/5 rounded-full blur-3xl pointer-events-none" />

          <p className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] mb-4">
            Kolkata Studio &amp; Global Engineering
          </p>

          <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-[#F5F5F0] max-w-2xl mx-auto">
            {title}
          </h2>

          <p className="mt-4 text-sm sm:text-base text-white/60 max-w-xl mx-auto leading-relaxed">
            {subtitle}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href={ROUTES.CONTACT}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#E4E3E0] hover:bg-white text-black font-bold text-xs uppercase tracking-widest shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{buttonText}</span>
              <ArrowRight className="w-4 h-4 ml-0.5" />
            </Link>

            <a
              href={siteConfig.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-4 rounded-full bg-[#1F1F1F] hover:bg-[#282828] text-white font-bold text-xs uppercase tracking-wider border border-white/10 transition-all flex items-center justify-center gap-2"
            >
              <span>WhatsApp Direct</span>
            </a>

            <a
              href={siteConfig.contact.phoneLink}
              className="w-full sm:w-auto px-6 py-4 rounded-full bg-[#1F1F1F] hover:bg-[#282828] text-white/80 hover:text-white font-mono text-xs border border-white/10 transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#F27D26]" />
              <span>{siteConfig.contact.phoneFormatted}</span>
            </a>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-center gap-2 text-xs text-white/40 font-mono">
            <MapPin className="w-3.5 h-3.5 text-[#F27D26]" />
            <span>Baguiati VIP Road Studio &amp; Madhyamgram Headquarters, Kolkata</span>
          </div>
        </div>
      </div>
    </section>
  );
};
