import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO, buildWhatsAppUrl } from '../data/collections';

export function WhatsAppBanner() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-[#541B3B] via-[#722C4B] to-[#541B3B] text-[#FFFDF8]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs uppercase tracking-[0.18em] text-[#C9A45C] font-semibold mb-3">
          Direct Boutique Assistance
        </p>

        <h2
          className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#FFFDF8] leading-tight"
          style={{ textWrap: 'balance' }}
        >
          Found Your Favourite Style?
        </h2>

        <p className="mt-4 text-sm sm:text-lg text-[#F4EDE5]/90 max-w-2xl mx-auto leading-relaxed">
          We would love to help you find the perfect outfit. Connect with Jiya Collection for product details, availability and orders.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto">
          <a
            href={buildWhatsAppUrl(
              'Hello Jiya Collection, I would like product details, availability, and ordering assistance.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-lg bg-[#C9A45C] text-[#292329] hover:bg-[#d6b36c] text-xs sm:text-sm font-semibold tracking-[0.07em] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shadow-sm"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>CHAT WITH US ON WHATSAPP</span>
          </a>

          <a
            href={BRAND_INFO.phoneHref}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-[#FFFDF8]/40 bg-[#FFFDF8]/10 hover:bg-[#FFFDF8]/20 text-sm font-medium text-[#FFFDF8] transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#C9A45C] shrink-0" aria-hidden="true" />
            <span>Call Now: {BRAND_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
