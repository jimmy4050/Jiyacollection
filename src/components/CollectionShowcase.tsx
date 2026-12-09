import React, { useMemo, useState } from 'react';
import { Eye, MessageCircle, Phone, X } from 'lucide-react';
import {
  BRAND_INFO,
  CategoryFilterId,
  FILTER_TABS,
  PRODUCTS,
  ProductItem,
  buildProductWhatsAppUrl,
} from '../data/collections';
import { BoutiqueImage } from './BoutiqueVisuals';

interface CollectionShowcaseProps {
  activeCategory: CategoryFilterId;
  onSelectCategory: (categoryId: CategoryFilterId) => void;
}

export function CollectionShowcase({
  activeCategory,
  onSelectCategory,
}: CollectionShowcaseProps) {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') {
      return PRODUCTS;
    }
    return PRODUCTS.filter((product) => product.categoryId === activeCategory);
  }, [activeCategory]);

  return (
    <section id="collections" className="py-18 lg:py-24 bg-[#FFFDF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.18em] text-[#722C4B] font-semibold mb-2">
            Signature Catalogue
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#541B3B] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Explore Our Collections
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#5E525A]">
            Handpicked styles to complement every occasion.
          </p>
          <p className="mt-2 text-xs text-[#5E525A]/85">
            Representative collection styles <span aria-hidden="true">·</span> Enquire on WhatsApp for latest colour options, fabrics, and availability.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter collections by category"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#541B3B] ${
                  isActive
                    ? 'bg-[#541B3B] text-[#FFFDF8] shadow-xs'
                    : 'bg-[#F4EDE5] text-[#292329] hover:bg-[#eadfd3]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Product Showcase Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group rounded-2xl overflow-hidden bg-[#FFFDF8] border border-[#541B3B]/12 shadow-xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 flex flex-col"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#F4EDE5]">
                <BoutiqueImage
                  src={product.imageSrc}
                  alt={product.imageAlt || product.name}
                  motifKey={product.motifKey}
                  fallbackTitle={product.name}
                  fallbackSubtitle={product.fabricNote}
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  aria-label={`View details for ${product.name}`}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#FFFDF8]/92 backdrop-blur-xs text-[#292329] hover:bg-[#FFFDF8] text-xs font-medium shadow-xs transition-opacity duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#541B3B]"
                >
                  <Eye className="w-3.5 h-3.5 text-[#541B3B]" aria-hidden="true" />
                  <span>Quick View</span>
                </button>
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#722C4B] font-medium">
                    <span>{product.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#5E525A]">{product.occasion}</span>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#292329] leading-snug">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-sm text-[#5E525A] leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#541B3B]/10 flex items-center justify-between gap-3">
                  <a
                    href={buildProductWhatsAppUrl(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#541B3B] text-[#FFFDF8] hover:bg-[#722C4B] text-xs font-semibold tracking-[0.06em] uppercase transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#541B3B]"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C9A45C] shrink-0" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Product Lookbook Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#292329]/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl overflow-hidden bg-[#FFFDF8] border border-[#541B3B]/15 shadow-xl grid grid-cols-1 md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-lg bg-[#FFFDF8]/90 text-[#292329] hover:bg-[#F4EDE5] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#541B3B]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="aspect-[3/4] bg-[#F4EDE5]">
              <BoutiqueImage
                src={selectedProduct.imageSrc}
                alt={selectedProduct.imageAlt || selectedProduct.name}
                motifKey={selectedProduct.motifKey}
                fallbackTitle={selectedProduct.name}
                fallbackSubtitle={selectedProduct.fabricNote}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#722C4B] font-semibold">
                  {selectedProduct.categoryLabel}
                </p>
                <h3
                  id="modal-product-title"
                  className="mt-2 font-serif text-3xl font-semibold text-[#541B3B]"
                >
                  {selectedProduct.name}
                </h3>

                <p className="mt-4 text-sm sm:text-base text-[#292329] leading-relaxed">
                  {selectedProduct.description}
                </p>

                <dl className="mt-6 space-y-3 pt-4 border-t border-[#541B3B]/12 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#5E525A]">
                      Fabric &amp; Craft Note
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#292329]">
                      {selectedProduct.fabricNote}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#5E525A]">
                      Ideal Occasion
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#292329]">
                      {selectedProduct.occasion}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 space-y-3">
                <a
                  href={buildProductWhatsAppUrl(selectedProduct.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#C9A45C] text-[#292329] hover:bg-[#b89249] text-xs font-semibold uppercase tracking-[0.07em] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Enquire Now on WhatsApp</span>
                </a>

                <a
                  href={BRAND_INFO.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-[#541B3B]/25 text-[#541B3B] hover:bg-[#F4EDE5] text-xs font-semibold uppercase tracking-[0.06em] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Call {BRAND_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
