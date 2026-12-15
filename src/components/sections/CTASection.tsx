import React from 'react';
import { Link } from '../../lib/router';
import { ROUTES } from '../../lib/links';
import { siteConfig } from '../../config/site';
import { MessageSquare, Phone, ArrowRight, MapPin } from 'lucide-react';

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
    <section className="py-16 sm:py-24 bg-[#171614] text-[#F6F3EC] border-t border-[#2D2A26]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="rounded-2xl bg-[#211F1C] border border-white/15 p-8 sm:p-14">
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F6F3EC] max-w-2xl mx-auto leading-tight">
            {title}
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#BEB8AA] max-w-xl mx-auto leading-relaxed">
            {subtitle}
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href={ROUTES.CONTACT}
              className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-[#D9381E] hover:bg-[#B82B14] text-[#F6F3EC] font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{buttonText}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={siteConfig.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-transparent hover:bg-white/10 text-[#F6F3EC] font-semibold text-sm border border-white/20 transition-colors inline-flex items-center justify-center"
            >
              WhatsApp Direct
            </a>

            <a
              href={siteConfig.contact.phoneLink}
              className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-transparent hover:bg-white/10 text-[#F6F3EC] font-mono text-xs border border-white/20 transition-colors inline-flex items-center justify-center gap-2 tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#D9381E]" />
              <span>{siteConfig.contact.phoneFormatted}</span>
            </a>
          </div>

          <div className="mt-9 pt-6 border-t border-white/10 flex items-center justify-center gap-2 text-xs text-[#BEB8AA] font-mono">
            <MapPin className="w-3.5 h-3.5 text-[#D9381E]" />
            <span>Baguiati VIP Road Studio &amp; Madhyamgram Headquarters, Kolkata</span>
          </div>
        </div>
      </div>
    </section>
  );
};
