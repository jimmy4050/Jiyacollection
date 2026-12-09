import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BRAND_INFO, HERO_IMAGE, buildWhatsAppUrl } from '../data/collections';
import { BoutiqueImage } from './BoutiqueVisuals';

export function Hero() {
  return (
    <section
      id="home"
      className="relative w-full min-h-[78vh] lg:min-h-[85vh] flex items-center overflow-hidden bg-[#292329]"
    >
      {/* Full-bleed Fashion Photography */}
      <div className="absolute inset-0">
        <BoutiqueImage
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          motifKey="zari-festive"
          fallbackTitle={BRAND_INFO.name}
          fallbackSubtitle={BRAND_INFO.tagline}
          eager
          className="w-full h-full object-cover object-center lg:object-[65%_25%]"
        />
        {/* Measured scrim for WCAG AA+ contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#292329]/90 via-[#541B3B]/65 to-[#292329]/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#292329]/60 via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Editorial Copy */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm tracking-[0.18em] uppercase text-[#C9A45C] font-medium mb-4">
            Surat, Gujarat <span aria-hidden="true">·</span> Women&apos;s Ethnic &amp; Contemporary Fashion
          </p>

          <h1
            className="font-serif text-[#FFFDF8] font-semibold leading-[1.08] tracking-tight"
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4.25rem)',
              textWrap: 'balance',
            }}
          >
            Discover Elegance.{' '}
            <span className="italic font-medium text-[#F4EDE5]">Celebrate You.</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#F4EDE5]/92 leading-relaxed max-w-xl">
            Explore beautiful ethnic wear designed to make every moment special.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#collections"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#C9A45C] text-[#292329] hover:bg-[#d6b36c] text-xs sm:text-sm font-semibold tracking-[0.07em] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFDF8]"
            >
              <span>EXPLORE COLLECTION</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={buildWhatsAppUrl(
                'Hello Jiya Collection, I would like to know more about your latest ethnic fashion collections.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg border border-[#FFFDF8]/70 bg-[#541B3B]/45 backdrop-blur-xs text-[#FFFDF8] hover:bg-[#541B3B]/75 hover:border-[#C9A45C] text-xs sm:text-sm font-semibold tracking-[0.07em] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A45C]"
            >
              <MessageCircle className="w-4 h-4 text-[#C9A45C] shrink-0" aria-hidden="true" />
              <span>CHAT ON WHATSAPP</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
