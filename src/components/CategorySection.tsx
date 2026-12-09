import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES, CategoryFilterId } from '../data/collections';
import { BoutiqueImage } from './BoutiqueVisuals';

interface CategorySectionProps {
  onSelectCategory: (categoryId: CategoryFilterId) => void;
}

export function CategorySection({ onSelectCategory }: CategorySectionProps) {
  const handleExplore = (categoryId: Exclude<CategoryFilterId, 'all'>) => {
    onSelectCategory(categoryId);
    const section = document.getElementById('collections');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="categories" className="py-12 sm:py-16 lg:py-24 bg-[#F4EDE5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#722C4B] font-semibold mb-2">
              Curated Wardrobe
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#541B3B] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Shop By Category
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5E525A] max-w-md">
            Thoughtfully curated silhouettes spanning timeless Indian weaves and modern ready-to-wear ensembles.
          </p>
        </div>

        {/* Balanced grid: 1-col mobile, 2-col tablet (with 7th card horizontal feature), 12-col desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-7">
          {CATEGORIES.map((category, index) => {
            const isSeventh = index === 6;
            const colSpanClass = isSeventh
              ? 'sm:col-span-2 lg:col-span-3'
              : index < 3
                ? 'lg:col-span-4'
                : 'lg:col-span-3';

            return (
              <article
                key={category.id}
                className={`group rounded-2xl overflow-hidden bg-[#FFFDF8] border border-[#541B3B]/10 shadow-xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 flex flex-col ${
                  isSeventh ? 'sm:flex-row lg:flex-col' : ''
                } ${colSpanClass}`}
              >
                <div
                  className={`relative aspect-[3/4] overflow-hidden bg-[#EFE4D6] ${
                    isSeventh ? 'sm:w-1/2 lg:w-full sm:aspect-[4/3] lg:aspect-[3/4] shrink-0' : ''
                  }`}
                >
                  <BoutiqueImage
                    src={category.imageSrc}
                    alt={category.imageAlt || category.title}
                    motifKey={category.motifKey}
                    fallbackTitle={category.title}
                    fallbackSubtitle={category.craftNote}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <p className="text-xs text-[#722C4B] tracking-wide mb-1.5">
                      {category.craftNote}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#292329] leading-snug">
                      {category.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#5E525A] leading-relaxed">
                      {category.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#541B3B]/10">
                    <button
                      type="button"
                      onClick={() => handleExplore(category.id)}
                      className="inline-flex items-center gap-2 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#541B3B] hover:text-[#722C4B] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#541B3B]"
                    >
                      <span>Explore Collection</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
