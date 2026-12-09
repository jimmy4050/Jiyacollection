import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  CategoryFilterId,
  NEW_ARRIVALS,
  buildProductWhatsAppUrl,
} from '../data/collections';
import { BoutiqueImage } from './BoutiqueVisuals';

interface NewArrivalsProps {
  onSelectCategory: (categoryId: CategoryFilterId) => void;
}

export function NewArrivals({ onSelectCategory }: NewArrivalsProps) {
  const handleSelect = (categoryId: Exclude<CategoryFilterId, 'all'>) => {
    onSelectCategory(categoryId);
    const section = document.getElementById('collections');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="new-arrivals" className="py-12 sm:py-16 lg:py-24 bg-[#F4EDE5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#722C4B] font-semibold mb-2">
              Season&apos;s Edit
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#541B3B] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Fresh Styles. New Elegance.
            </h2>
          </div>

          <a
            href="#collections"
            onClick={() => onSelectCategory('all')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#541B3B] text-[#FFFDF8] hover:bg-[#722C4B] text-xs font-semibold uppercase tracking-[0.07em] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>Explore Latest Collection</span>
            <ArrowRight className="w-4 h-4 text-[#C9A45C] shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {NEW_ARRIVALS.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#541B3B] shadow-xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
            >
              <BoutiqueImage
                src={item.imageSrc}
                alt={item.imageAlt || item.title}
                motifKey={item.motifKey}
                fallbackTitle={item.title}
                fallbackSubtitle={item.subtitle}
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
              />

              <div
                className="absolute inset-0 bg-gradient-to-t from-[#292329]/90 via-[#292329]/25 to-transparent"
                aria-hidden="true"
              />

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-col gap-3">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#FFFDF8] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#F4EDE5]/90">
                    {item.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#FFFDF8]/20">
                  <button
                    type="button"
                    onClick={() => handleSelect(item.categoryId)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.07em] text-[#C9A45C] hover:text-[#FFFDF8] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Browse Styles</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <a
                    href={buildProductWhatsAppUrl(item.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FFFDF8] hover:text-[#C9A45C] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Enquire</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
