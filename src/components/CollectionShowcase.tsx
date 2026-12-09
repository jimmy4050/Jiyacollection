import React, { useEffect, useMemo, useState } from 'react';
import { Eye, MessageCircle, Phone, Ruler, X } from 'lucide-react';
import {
  BRAND_INFO,
  CategoryFilterId,
  FILTER_TABS,
  PRODUCTS,
  ProductItem,
  SizeGuideTabId,
  buildProductWhatsAppUrl,
  getSizeGuideTabForCategory,
} from '../data/collections';
import { BoutiqueImage } from './BoutiqueVisuals';
import { SizeGuideModal } from './SizeGuideModal';

interface CollectionShowcaseProps {
  activeCategory: CategoryFilterId;
  onSelectCategory: (categoryId: CategoryFilterId) => void;
}

interface SizeGuideState {
  isOpen: boolean;
  tab: SizeGuideTabId;
  product: ProductItem | null;
  fromQuickView: boolean;
}

export function CollectionShowcase({
  activeCategory,
  onSelectCategory,
}: CollectionShowcaseProps) {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [selectedSizesByProduct, setSelectedSizesByProduct] = useState<
    Record<string, string>
  >({});
  const [globalSelectedSize, setGlobalSelectedSize] = useState<string | undefined>(
    undefined
  );
  const [sizeGuide, setSizeGuide] = useState<SizeGuideState>({
    isOpen: false,
    tab: 'kurtis',
    product: null,
    fromQuickView: false,
  });

  useEffect(() => {
    if (!selectedProduct) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProduct(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProduct]);

  const openSizeGuideFromHeader = () => {
    setSizeGuide({
      isOpen: true,
      tab: getSizeGuideTabForCategory(activeCategory),
      product: null,
      fromQuickView: false,
    });
  };

  const openSizeGuideFromCard = (product: ProductItem) => {
    setSizeGuide({
      isOpen: true,
      tab: getSizeGuideTabForCategory(product.categoryId),
      product,
      fromQuickView: false,
    });
  };

  const openSizeGuideFromQuickView = (product: ProductItem) => {
    setSelectedProduct(null);
    setSizeGuide({
      isOpen: true,
      tab: getSizeGuideTabForCategory(product.categoryId),
      product,
      fromQuickView: true,
    });
  };

  const handleSelectSize = (sizeLabel: string) => {
    if (sizeGuide.product) {
      const productId = sizeGuide.product.id;
      setSelectedSizesByProduct((prev) => ({
        ...prev,
        [productId]: sizeLabel,
      }));
    } else {
      setGlobalSelectedSize(sizeLabel);
    }
  };

  const handleBackToQuickView = () => {
    const product = sizeGuide.product;
    setSizeGuide((prev) => ({ ...prev, isOpen: false }));
    if (product) {
      setSelectedProduct(product);
    }
  };

  const activeSizeGuideSelection = sizeGuide.product
    ? selectedSizesByProduct[sizeGuide.product.id]
    : globalSelectedSize;

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') {
      return PRODUCTS;
    }
    return PRODUCTS.filter((product) => product.categoryId === activeCategory);
  }, [activeCategory]);

  return (
    <section id="collections" className="py-12 sm:py-16 lg:py-24 bg-[#FFFDF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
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

          <button
            type="button"
            onClick={openSizeGuideFromHeader}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#F4EDE5] border border-[#541B3B]/20 text-[#541B3B] hover:bg-[#eadfd3] hover:border-[#541B3B]/40 text-xs font-semibold uppercase tracking-[0.07em] transition-colors whitespace-nowrap shrink-0 self-start md:self-end cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#541B3B]"
          >
            <Ruler className="w-4 h-4 text-[#722C4B] shrink-0" aria-hidden="true" />
            <span>Size Guide &amp; Fit Finder</span>
          </button>
        </div>

        {/* Category Filter Tabs: horizontal swipe on mobile, wrapped row on tablet/desktop */}
        <div
          role="tablist"
          aria-label="Filter collections by category"
          className="mt-6 sm:mt-8 -mx-4 px-4 sm:mx-0 sm:px-0 flex items-center md:flex-wrap gap-2 overflow-x-auto no-scrollbar pb-2 md:pb-0"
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
                className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#541B3B] ${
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

        {/* Product Showcase Grid: 1-col mobile, 2-col tablet, 3-col desktop */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {filteredProducts.map((product) => {
            const chosenSize = selectedSizesByProduct[product.id];
            return (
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

                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#722C4B] font-medium">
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

                    {chosenSize && (
                      <p className="mt-2.5 text-xs font-medium text-[#541B3B]">
                        Selected fit: <span className="font-semibold">{chosenSize}</span>
                      </p>
                    )}
                  </div>

                  <div className="mt-5 sm:mt-6 pt-4 border-t border-[#541B3B]/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                    <a
                      href={buildProductWhatsAppUrl(product.name, chosenSize)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 sm:py-2.5 rounded-lg bg-[#541B3B] text-[#FFFDF8] hover:bg-[#722C4B] text-xs font-semibold tracking-[0.06em] uppercase transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#541B3B]"
                    >
                      <MessageCircle className="w-4 h-4 text-[#C9A45C] shrink-0" aria-hidden="true" />
                      <span>
                        {chosenSize
                          ? `Enquire (${chosenSize.split(' (')[0]})`
                          : 'Enquire on WhatsApp'}
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={() => openSizeGuideFromCard(product)}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[#541B3B]/20 bg-[#F4EDE5]/65 text-[#541B3B] hover:bg-[#F4EDE5] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#541B3B]"
                      aria-label={`Open size guide for ${product.name}`}
                    >
                      <Ruler className="w-3.5 h-3.5 text-[#722C4B] shrink-0" aria-hidden="true" />
                      <span>Size Guide</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Product Lookbook Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#292329]/70 backdrop-blur-xs overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto md:overflow-hidden rounded-2xl bg-[#FFFDF8] border border-[#541B3B]/15 shadow-xl grid grid-cols-1 md:grid-cols-2 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
              className="sticky md:absolute top-3 right-3 ml-auto mr-3 mt-3 md:m-0 z-10 w-10 h-10 rounded-lg bg-[#FFFDF8]/95 text-[#292329] hover:bg-[#F4EDE5] shadow-xs flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#541B3B]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="aspect-[4/3] sm:aspect-[3/4] md:aspect-auto md:h-full bg-[#F4EDE5] -mt-13 md:mt-0">
              <BoutiqueImage
                src={selectedProduct.imageSrc}
                alt={selectedProduct.imageAlt || selectedProduct.name}
                motifKey={selectedProduct.motifKey}
                fallbackTitle={selectedProduct.name}
                fallbackSubtitle={selectedProduct.fabricNote}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="p-5 sm:p-7 lg:p-8 flex flex-col justify-between md:overflow-y-auto">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#722C4B] font-semibold">
                  {selectedProduct.categoryLabel}
                </p>
                <h3
                  id="modal-product-title"
                  className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#541B3B]"
                >
                  {selectedProduct.name}
                </h3>

                <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#292329] leading-relaxed">
                  {selectedProduct.description}
                </p>

                <dl className="mt-5 sm:mt-6 space-y-3 pt-4 border-t border-[#541B3B]/12 text-sm">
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
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#5E525A]">
                        Selected Size / Fit
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#541B3B]">
                        {selectedSizesByProduct[selectedProduct.id] ||
                          'Check chart or find your fit'}
                      </dd>
                    </div>
                    <button
                      type="button"
                      onClick={() => openSizeGuideFromQuickView(selectedProduct)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#F4EDE5] text-[#541B3B] hover:bg-[#eadfd3] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Ruler className="w-3.5 h-3.5 text-[#722C4B]" aria-hidden="true" />
                      <span>Size Guide</span>
                    </button>
                  </div>
                </dl>
              </div>

              <div className="mt-6 sm:mt-8 space-y-3">
                <a
                  href={buildProductWhatsAppUrl(
                    selectedProduct.name,
                    selectedSizesByProduct[selectedProduct.id]
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#C9A45C] text-[#292329] hover:bg-[#b89249] text-xs font-semibold uppercase tracking-[0.07em] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {selectedSizesByProduct[selectedProduct.id]
                      ? `Enquire Now (${selectedSizesByProduct[selectedProduct.id].split(' (')[0]})`
                      : 'Enquire Now on WhatsApp'}
                  </span>
                </a>

                <a
                  href={BRAND_INFO.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-lg border border-[#541B3B]/25 text-[#541B3B] hover:bg-[#F4EDE5] text-xs font-semibold uppercase tracking-[0.06em] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Call {BRAND_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <SizeGuideModal
        isOpen={sizeGuide.isOpen}
        initialTab={sizeGuide.tab}
        product={sizeGuide.product}
        openedFromQuickView={sizeGuide.fromQuickView}
        selectedSize={activeSizeGuideSelection}
        onSelectSize={handleSelectSize}
        onBackToQuickView={handleBackToQuickView}
        onClose={() => setSizeGuide((prev) => ({ ...prev, isOpen: false }))}
      />
    </section>
  );
}
