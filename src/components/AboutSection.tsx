import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ABOUT_IMAGE, BRAND_INFO } from '../data/collections';
import { BoutiqueImage } from './BoutiqueVisuals';

export function AboutSection() {
  return (
    <section id="about" className="py-12 sm:py-16 lg:py-24 bg-[#FFFDF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-stretch">
          {/* Editorial Portrait */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[3/4] sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[440px] rounded-2xl overflow-hidden bg-[#F4EDE5] border border-[#541B3B]/12">
              <BoutiqueImage
                src={ABOUT_IMAGE.src}
                alt={ABOUT_IMAGE.alt}
                motifKey="zari-festive"
                fallbackTitle={BRAND_INFO.displayName}
                fallbackSubtitle={BRAND_INFO.tagline}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Story Content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.18em] text-[#722C4B] font-semibold mb-3">
              Our Story <span aria-hidden="true">·</span> {BRAND_INFO.location}
            </p>

            <h2
              className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#541B3B] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Welcome to Jiya Collection
            </h2>

            <div className="mt-6 space-y-4 text-base text-[#292329]/90 leading-[1.7] max-w-[65ch]">
              <p>
                Jiya Collection is your destination for elegant women&apos;s fashion and beautiful ethnic wear.
              </p>
              <p>
                Based in Surat, Gujarat, we bring together traditional elegance and modern fashion through our carefully selected collections of sarees, dress materials, designer kurtis, kurti sets, western wear and festive outfits.
              </p>
              <p>
                Our vision is to make every woman feel confident, beautiful and special with fashionable clothing at affordable prices.
              </p>
              <p>
                From everyday elegance to special celebrations, discover styles that express your personality.
              </p>
              <p>
                At Jiya Collection, we believe every woman deserves to feel beautiful.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#541B3B]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="font-serif italic text-2xl font-medium text-[#722C4B]">
                Be Elegant... Be You...
              </p>

              <a
                href="#collections"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#541B3B] hover:text-[#722C4B] transition-colors whitespace-nowrap"
              >
                <span>Discover Our Collections</span>
                <ArrowRight className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
