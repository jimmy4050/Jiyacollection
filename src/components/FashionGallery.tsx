import React from 'react';
import { GALLERY_ITEMS } from '../data/collections';
import { BoutiqueImage } from './BoutiqueVisuals';

export function FashionGallery() {
  return (
    <section id="gallery" className="py-18 lg:py-24 bg-[#F4EDE5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#722C4B] font-semibold mb-2">
              Lookbook &amp; Styling
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#541B3B] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Get Inspired. Stay Stylish.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5E525A] max-w-md">
            Editorial silhouettes and timeless Indian weaves curated for celebrations, workdays, and modern evenings.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              className={`group relative rounded-2xl overflow-hidden bg-[#FFFDF8] border border-[#541B3B]/10 shadow-xs ${
                idx === 1 ? 'sm:aspect-[4/3] lg:aspect-[3/4]' : 'aspect-[3/4]'
              }`}
            >
              <BoutiqueImage
                src={item.imageSrc}
                alt={item.imageAlt || item.label}
                motifKey={item.motifKey}
                fallbackTitle={item.label}
                fallbackSubtitle={item.caption}
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
              />

              <div
                className="absolute inset-0 bg-gradient-to-t from-[#292329]/85 via-[#292329]/15 to-transparent opacity-90 transition-opacity duration-200"
                aria-hidden="true"
              />

              <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="font-serif text-2xl font-semibold text-[#FFFDF8]">
                  {item.label}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#F4EDE5]/90">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
