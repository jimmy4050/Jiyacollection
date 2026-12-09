import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, MessageCircle, Ruler, X } from 'lucide-react';
import {
  DRESS_MATERIAL_MEASUREMENTS,
  FitPreference,
  KURTI_SIZE_CHART,
  KurtiSizeRow,
  MeasurementUnit,
  ProductItem,
  SAREE_MEASUREMENTS,
  SizeGuideTabId,
  buildProductWhatsAppUrl,
  buildWhatsAppUrl,
  formatInchMeasurement,
  formatRangeMeasurement,
} from '../data/collections';

interface SizeGuideModalProps {
  isOpen: boolean;
  initialTab: SizeGuideTabId;
  product?: ProductItem | null;
  openedFromQuickView?: boolean;
  selectedSize?: string;
  onSelectSize: (sizeLabel: string) => void;
  onBackToQuickView?: () => void;
  onClose: () => void;
}

const TABS: { id: SizeGuideTabId; label: string }[] = [
  { id: 'kurtis', label: 'Kurtis & Stitched Sets' },
  { id: 'sarees', label: 'Sarees' },
  { id: 'dress-materials', label: 'Dress Materials' },
];

function KurtiMeasureDiagram() {
  return (
    <svg
      viewBox="0 0 220 200"
      className="w-full max-w-[200px] h-auto mx-auto text-[#541B3B]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Kurti Silhouette */}
      <path
        d="M84 26C92 34 128 34 136 26L158 38L178 86L156 94L148 64L156 174H64L72 64L64 94L42 86L62 38L84 26Z"
        fill="#FFFDF8"
        stroke="#541B3B"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Neckline Detail */}
      <path d="M96 30V54" stroke="#C9A45C" strokeWidth="1.4" strokeLinecap="round" />
      {/* Bust Line */}
      <line x1="72" y1="68" x2="148" y2="68" stroke="#C9A45C" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="110" y="64" textAnchor="middle" fill="#722C4B" fontSize="9" fontWeight="600">
        BUST
      </text>
      {/* Waist Line */}
      <line x1="70" y1="96" x2="150" y2="96" stroke="#C9A45C" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="110" y="92" textAnchor="middle" fill="#722C4B" fontSize="9" fontWeight="600">
        WAIST
      </text>
      {/* Hip Line */}
      <line x1="67" y1="126" x2="153" y2="126" stroke="#C9A45C" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="110" y="122" textAnchor="middle" fill="#722C4B" fontSize="9" fontWeight="600">
        HIP
      </text>
      {/* Length Arrow */}
      <line x1="194" y1="28" x2="194" y2="174" stroke="#722C4B" strokeWidth="1.2" />
      <path d="M190 34L194 28L198 34M190 168L194 174L198 168" stroke="#722C4B" strokeWidth="1.2" />
      <text
        x="205"
        y="104"
        textAnchor="middle"
        fill="#541B3B"
        fontSize="8.5"
        fontWeight="600"
        transform="rotate(-90 205 104)"
      >
        LENGTH
      </text>
    </svg>
  );
}

function SareeDrapeDiagram() {
  return (
    <svg
      viewBox="0 0 260 150"
      className="w-full max-w-[240px] h-auto mx-auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Saree Main Drape */}
      <rect x="18" y="28" width="166" height="92" rx="6" fill="#FFFDF8" stroke="#541B3B" strokeWidth="1.6" />
      {/* Zari Pallu Strip */}
      <rect x="148" y="28" width="36" height="92" rx="4" fill="#541B3B" fillOpacity="0.1" stroke="#C9A45C" strokeWidth="1.3" />
      {/* Border */}
      <line x1="18" y1="108" x2="184" y2="108" stroke="#C9A45C" strokeWidth="2" />
      {/* Blouse Piece */}
      <rect x="196" y="40" width="46" height="80" rx="5" fill="#F4EDE5" stroke="#722C4B" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="84" y="72" textAnchor="middle" fill="#541B3B" fontSize="10" fontWeight="600">
        SAREE BODY
      </text>
      <text x="84" y="86" textAnchor="middle" fill="#722C4B" fontSize="9">
        5.5 Meters
      </text>
      <text x="219" y="76" textAnchor="middle" fill="#541B3B" fontSize="8.5" fontWeight="600">
        BLOUSE
      </text>
      <text x="219" y="89" textAnchor="middle" fill="#722C4B" fontSize="8.5">
        0.80 m
      </text>
      {/* Width Dimension */}
      <text x="101" y="136" textAnchor="middle" fill="#5E525A" fontSize="9">
        Width (Height): 44–45 in
      </text>
    </svg>
  );
}

function DressMaterialDiagram() {
  return (
    <svg
      viewBox="0 0 260 150"
      className="w-full max-w-[240px] h-auto mx-auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="16" y="26" width="70" height="98" rx="6" fill="#541B3B" fillOpacity="0.08" stroke="#541B3B" strokeWidth="1.5" />
      <text x="51" y="72" textAnchor="middle" fill="#541B3B" fontSize="9.5" fontWeight="600">
        TOP CUT
      </text>
      <text x="51" y="86" textAnchor="middle" fill="#722C4B" fontSize="8.5">
        2.25–2.5 m
      </text>

      <rect x="95" y="26" width="70" height="98" rx="6" fill="#F4EDE5" stroke="#722C4B" strokeWidth="1.5" />
      <text x="130" y="72" textAnchor="middle" fill="#541B3B" fontSize="9.5" fontWeight="600">
        BOTTOM
      </text>
      <text x="130" y="86" textAnchor="middle" fill="#722C4B" fontSize="8.5">
        2.0–2.5 m
      </text>

      <rect x="174" y="26" width="70" height="98" rx="6" fill="#FFFDF8" stroke="#C9A45C" strokeWidth="1.6" />
      <text x="209" y="72" textAnchor="middle" fill="#541B3B" fontSize="9.5" fontWeight="600">
        DUPATTA
      </text>
      <text x="209" y="86" textAnchor="middle" fill="#722C4B" fontSize="8.5">
        2.25 m
      </text>

      <text x="130" y="140" textAnchor="middle" fill="#5E525A" fontSize="9">
        Fabric Width (Panna): 42–44 in
      </text>
    </svg>
  );
}

export function SizeGuideModal({
  isOpen,
  initialTab,
  product,
  openedFromQuickView = false,
  selectedSize,
  onSelectSize,
  onBackToQuickView,
  onClose,
}: SizeGuideModalProps) {
  const [activeTab, setActiveTab] = useState<SizeGuideTabId>(initialTab);
  const [unit, setUnit] = useState<MeasurementUnit>('in');

  // Interactive Size Finder state stored internally in inches for precision
  const [bustIn, setBustIn] = useState<number>(38);
  const [waistIn, setWaistIn] = useState<number>(32);
  const [hipIn, setHipIn] = useState<number>(40);
  const [fitPreference, setFitPreference] = useState<FitPreference>('tailored');
  const [finderTouched, setFinderTouched] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const finderRecommendation = useMemo<{
    matchedRow: KurtiSizeRow | null;
    exceedsMax: boolean;
  }>(() => {
    const ease = fitPreference === 'relaxed' ? 1 : 0;
    const targetBust = bustIn + ease;
    const targetWaist = waistIn + ease;
    const targetHip = hipIn + ease;

    const match = KURTI_SIZE_CHART.find(
      (row) =>
        row.bustIn >= targetBust &&
        row.waistIn >= targetWaist &&
        row.hipIn >= targetHip
    );

    if (!match) {
      return { matchedRow: null, exceedsMax: true };
    }
    return { matchedRow: match, exceedsMax: false };
  }, [bustIn, waistIn, hipIn, fitPreference]);

  if (!isOpen) return null;

  const activeKurtiSize = selectedSize?.startsWith('S') ||
    selectedSize?.startsWith('M') ||
    selectedSize?.startsWith('L') ||
    selectedSize?.startsWith('X') ||
    selectedSize?.startsWith('3XL')
    ? selectedSize
    : undefined;

  const handleAdjustMeasurement = (
    setter: React.Dispatch<React.SetStateAction<number>>,
    deltaIn: number,
    minIn: number,
    maxIn: number
  ) => {
    setFinderTouched(true);
    setter((prev) => {
      const next = Math.min(maxIn, Math.max(minIn, prev + deltaIn));
      return next;
    });
  };

  const handleApplyFinderRecommendation = () => {
    if (finderRecommendation.matchedRow) {
      const row = finderRecommendation.matchedRow;
      const label = `${row.size} (${formatInchMeasurement(row.bustIn, unit)} bust)`;
      onSelectSize(label);
    } else {
      onSelectSize('Custom / Above 3XL');
    }
  };

  const handleSelectRow = (row: KurtiSizeRow) => {
    const label = `${row.size} (${formatInchMeasurement(row.bustIn, unit)} bust)`;
    onSelectSize(label);
  };

  const displayMeasurementValue = (inches: number) =>
    unit === 'in' ? `${inches}"` : `${Math.round(inches * 2.54)} cm`;

  const resolvedSizeLabel =
    selectedSize ||
    (activeTab === 'kurtis' && finderTouched && finderRecommendation.matchedRow
      ? `${finderRecommendation.matchedRow.size} (${formatInchMeasurement(
          finderRecommendation.matchedRow.bustIn,
          unit
        )} bust)`
      : activeTab === 'sarees'
      ? 'Standard 5.5m Drape + 0.8m Blouse'
      : activeTab === 'dress-materials'
      ? 'Unstitched 3-Piece Set'
      : undefined);

  const whatsAppHref = product
    ? buildProductWhatsAppUrl(product.name, resolvedSizeLabel)
    : buildWhatsAppUrl(
        `Hello Jiya Collection, I checked the ${
          activeTab === 'sarees'
            ? 'Sarees'
            : activeTab === 'dress-materials'
            ? 'Dress Materials'
            : 'Kurtis & Stitched Sets'
        } size guide${
          resolvedSizeLabel ? ` (${resolvedSizeLabel})` : ''
        } and would like to enquire about available styles.`
      );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5 bg-[#292329]/75 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-guide-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92dvh] flex flex-col rounded-2xl bg-[#FFFDF8] border border-[#541B3B]/15 shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="px-4 sm:px-7 py-4 sm:py-5 border-b border-[#541B3B]/12 bg-[#FFFDF8] flex items-start justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#722C4B] font-semibold uppercase tracking-[0.15em]">
              <Ruler className="w-3.5 h-3.5 text-[#C9A45C] shrink-0" aria-hidden="true" />
              <span>Jiya Collection Fit Reference</span>
            </div>

            <h2
              id="size-guide-title"
              className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#541B3B] leading-tight"
            >
              Clothing Size &amp; Measurement Guide
            </h2>

            {product && (
              <p className="mt-1 text-xs sm:text-sm text-[#5E525A]">
                Viewing fit guide for <strong className="font-semibold text-[#292329]">{product.name}</strong>{' '}
                <span aria-hidden="true">·</span> {product.categoryLabel}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {openedFromQuickView && onBackToQuickView && (
              <button
                type="button"
                onClick={onBackToQuickView}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#541B3B]/20 text-xs font-medium text-[#541B3B] hover:bg-[#F4EDE5] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Back to Product</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close size guide"
              className="w-10 h-10 rounded-lg bg-[#F4EDE5] text-[#292329] hover:bg-[#eadfd3] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#541B3B]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Garment Category Tabs & Unit Toggle Bar */}
        <div className="px-4 sm:px-7 py-3 bg-[#F4EDE5]/65 border-b border-[#541B3B]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div
            role="tablist"
            aria-label="Garment size categories"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#541B3B] text-[#FFFDF8] shadow-xs'
                      : 'bg-[#FFFDF8] text-[#292329] border border-[#541B3B]/12 hover:border-[#541B3B]/35'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Inches / Centimeters Switch */}
          <div
            className="inline-flex items-center self-start sm:self-auto p-1 rounded-lg bg-[#FFFDF8] border border-[#541B3B]/15 shrink-0"
            role="group"
            aria-label="Measurement unit"
          >
            <button
              type="button"
              onClick={() => setUnit('in')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                unit === 'in'
                  ? 'bg-[#541B3B] text-[#FFFDF8]'
                  : 'text-[#5E525A] hover:text-[#292329]'
              }`}
            >
              Inches (in)
            </button>
            <button
              type="button"
              onClick={() => setUnit('cm')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                unit === 'cm'
                  ? 'bg-[#541B3B] text-[#FFFDF8]'
                  : 'text-[#5E525A] hover:text-[#292329]'
              }`}
            >
              Centimeters (cm)
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-7 space-y-6">
          {activeTab === 'kurtis' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Interactive Size Finder + Silhouette Diagram */}
              <div className="lg:col-span-5 space-y-5">
                <div className="rounded-xl p-4 sm:p-5 bg-[#F4EDE5]/70 border border-[#541B3B]/12">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="font-serif text-xl font-semibold text-[#541B3B]">
                      Interactive Size Finder
                    </h3>
                    <span className="text-[11px] uppercase tracking-wider text-[#722C4B] font-medium">
                      S – 3XL
                    </span>
                  </div>
                  <p className="text-xs text-[#5E525A] leading-relaxed mb-4">
                    Adjust your body measurements below to find your recommended kurti or stitched set size.
                  </p>

                  {/* Steppers for Bust, Waist, Hip */}
                  <div className="space-y-3">
                    {[
                      {
                        label: 'Bust',
                        val: bustIn,
                        setter: setBustIn,
                        min: 32,
                        max: 50,
                      },
                      {
                        label: 'Waist',
                        val: waistIn,
                        setter: setWaistIn,
                        min: 26,
                        max: 44,
                      },
                      {
                        label: 'Hip',
                        val: hipIn,
                        setter: setHipIn,
                        min: 34,
                        max: 52,
                      },
                    ].map((field) => (
                      <div
                        key={field.label}
                        className="flex items-center justify-between gap-3 bg-[#FFFDF8] rounded-lg px-3 py-2 border border-[#541B3B]/10"
                      >
                        <span className="text-xs sm:text-sm font-medium text-[#292329]">
                          {field.label}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              handleAdjustMeasurement(
                                field.setter,
                                -1,
                                field.min,
                                field.max
                              )
                            }
                            aria-label={`Decrease ${field.label}`}
                            className="w-8 h-8 rounded-md bg-[#F4EDE5] hover:bg-[#eadfd3] text-[#541B3B] font-semibold flex items-center justify-center transition-colors cursor-pointer"
                          >
                            −
                          </button>
                          <span className="w-16 text-center text-sm font-semibold text-[#292329] tabular-nums">
                            {displayMeasurementValue(field.val)}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              handleAdjustMeasurement(
                                field.setter,
                                1,
                                field.min,
                                field.max
                              )
                            }
                            aria-label={`Increase ${field.label}`}
                            className="w-8 h-8 rounded-md bg-[#F4EDE5] hover:bg-[#eadfd3] text-[#541B3B] font-semibold flex items-center justify-center transition-colors cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Fit Preference */}
                  <div className="mt-4">
                    <span className="block text-xs font-medium text-[#5E525A] mb-2">
                      Fit Preference
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setFinderTouched(true);
                          setFitPreference('tailored');
                        }}
                        className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                          fitPreference === 'tailored'
                            ? 'bg-[#541B3B] text-[#FFFDF8]'
                            : 'bg-[#FFFDF8] text-[#292329] border border-[#541B3B]/15'
                        }`}
                      >
                        Tailored Fit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setFinderTouched(true);
                          setFitPreference('relaxed');
                        }}
                        className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                          fitPreference === 'relaxed'
                            ? 'bg-[#541B3B] text-[#FFFDF8]'
                            : 'bg-[#FFFDF8] text-[#292329] border border-[#541B3B]/15'
                        }`}
                      >
                        Relaxed Comfort
                      </button>
                    </div>
                  </div>

                  {/* Finder Result Callout */}
                  <div className="mt-4 rounded-xl p-3.5 bg-[#FFFDF8] border border-[#C9A45C]/60 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#722C4B] font-semibold">
                        Recommended Size
                      </p>
                      {finderRecommendation.matchedRow ? (
                        <p className="font-serif text-xl font-semibold text-[#541B3B]">
                          Size {finderRecommendation.matchedRow.size}{' '}
                          <span className="text-sm font-sans font-normal text-[#5E525A] tabular-nums">
                            ({formatInchMeasurement(finderRecommendation.matchedRow.bustIn, unit)} bust)
                          </span>
                        </p>
                      ) : (
                        <p className="font-serif text-lg font-semibold text-[#541B3B]">
                          Custom Fit / Dress Material
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleApplyFinderRecommendation}
                      className="px-3.5 py-2 rounded-lg bg-[#C9A45C] text-[#292329] hover:bg-[#b89249] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                    >
                      Select Size
                    </button>
                  </div>
                </div>

                {/* Silhouette Diagram */}
                <div className="rounded-xl p-4 bg-[#F4EDE5]/40 border border-[#541B3B]/10 text-center">
                  <KurtiMeasureDiagram />
                  <p className="mt-2 text-xs text-[#5E525A]">
                    Measure around the fullest part of your bust, natural waist, and hip with a relaxed tape.
                  </p>
                </div>
              </div>

              {/* Right: S to 3XL Chart */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#541B3B]">
                    Kurti &amp; Stitched Set Size Chart
                  </h3>
                  <span className="text-xs text-[#5E525A]">
                    Tap any row to select your size
                  </span>
                </div>

                <div className="rounded-xl border border-[#541B3B]/12 overflow-x-auto bg-[#FFFDF8]">
                  <table className="w-full text-left border-collapse min-w-[460px]">
                    <thead>
                      <tr className="bg-[#541B3B] text-[#FFFDF8] text-xs uppercase tracking-wider">
                        <th className="sticky left-0 bg-[#541B3B] py-3 px-4 font-semibold">
                          Size
                        </th>
                        <th className="py-3 px-3.5 font-semibold">Bust</th>
                        <th className="py-3 px-3.5 font-semibold">Waist</th>
                        <th className="py-3 px-3.5 font-semibold">Hip</th>
                        <th className="py-3 px-3.5 font-semibold">Shoulder</th>
                        <th className="py-3 px-4 font-semibold">Length</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#541B3B]/10 text-sm tabular-nums">
                      {KURTI_SIZE_CHART.map((row) => {
                        const isRecommended =
                          finderTouched &&
                          finderRecommendation.matchedRow?.size === row.size;
                        const isSelected = activeKurtiSize?.startsWith(
                          `${row.size} `
                        );

                        return (
                          <tr
                            key={row.size}
                            onClick={() => handleSelectRow(row)}
                            className={`cursor-pointer transition-colors ${
                              isSelected
                                ? 'bg-[#C9A45C]/25 text-[#292329] font-semibold'
                                : isRecommended
                                ? 'bg-[#F4EDE5] text-[#292329]'
                                : 'hover:bg-[#F4EDE5]/55 text-[#292329]'
                            }`}
                          >
                            <td
                              className={`sticky left-0 py-3.5 px-4 font-semibold text-[#541B3B] ${
                                isSelected
                                  ? 'bg-[#efe2c2]'
                                  : isRecommended
                                  ? 'bg-[#F4EDE5]'
                                  : 'bg-[#FFFDF8]'
                              }`}
                            >
                              <div className="flex items-center gap-1.5 whitespace-nowrap">
                                <span>{row.size}</span>
                                {isSelected && (
                                  <Check className="w-3.5 h-3.5 text-[#541B3B]" aria-hidden="true" />
                                )}
                              </div>
                            </td>
                            <td className="py-3.5 px-3.5">
                              {formatInchMeasurement(row.bustIn, unit)}
                            </td>
                            <td className="py-3.5 px-3.5">
                              {formatInchMeasurement(row.waistIn, unit)}
                            </td>
                            <td className="py-3.5 px-3.5">
                              {formatInchMeasurement(row.hipIn, unit)}
                            </td>
                            <td className="py-3.5 px-3.5">
                              {formatInchMeasurement(row.shoulderIn, unit)}
                            </td>
                            <td className="py-3.5 px-4">
                              {formatInchMeasurement(row.lengthIn, unit)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="rounded-xl p-4 bg-[#F4EDE5]/50 border border-[#541B3B]/10 text-xs sm:text-sm text-[#5E525A] space-y-1.5 leading-relaxed">
                  <p>
                    <strong className="text-[#292329]">Between two sizes?</strong> Choose the larger size for comfortable ease across festive embroidery, Anarkalis, and pure cotton fabrics.
                  </p>
                  <p>
                    <strong className="text-[#292329]">Western Tops &amp; Co-ord Sets:</strong> Follow the same bust and waist tier (`S`–`3XL`); reach out on WhatsApp for exact garment measurements of a specific style.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'sarees' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-5 rounded-xl p-5 bg-[#F4EDE5]/60 border border-[#541B3B]/12 text-center space-y-4">
                <SareeDrapeDiagram />
                <div className="text-left space-y-2 text-xs sm:text-sm text-[#5E525A] leading-relaxed">
                  <p className="font-serif text-lg font-semibold text-[#541B3B]">
                    Draping &amp; Blouse Notes
                  </p>
                  <p>
                    All sarees are free-size drapes tailored to fit gracefully across petite to tall silhouettes.
                  </p>
                  <p>
                    Unstitched matching blouse fabric (`0.80 m`) is included so your tailor can craft your exact neckline, sleeve, and bust fit up to <strong className="text-[#292329]">46&quot;</strong>.
                  </p>
                </div>
              </div>

              <div className="md:col-span-7 space-y-4">
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#541B3B]">
                  Standard Saree &amp; Blouse Dimensions
                </h3>

                <div className="space-y-3">
                  {SAREE_MEASUREMENTS.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl p-4 bg-[#FFFDF8] border border-[#541B3B]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <h4 className="font-serif text-xl font-semibold text-[#292329]">
                          {item.label}
                        </h4>
                        <p className="mt-1 text-xs sm:text-sm text-[#5E525A]">
                          {item.note}
                        </p>
                      </div>
                      <div className="text-left sm:text-right shrink-0 tabular-nums">
                        {item.metersText && (
                          <p className="text-sm font-semibold text-[#541B3B]">
                            {item.metersText}
                          </p>
                        )}
                        <p className="text-xs text-[#722C4B] font-medium">
                          {formatRangeMeasurement(item.minIn, item.maxIn, unit)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    'Standard 5.5m Drape + 0.8m Blouse',
                    'Petite Drape Guidance',
                    'Plus-Size Blouse Fit Query',
                  ].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => onSelectSize(option)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        selectedSize === option
                          ? 'bg-[#541B3B] text-[#FFFDF8]'
                          : 'bg-[#F4EDE5] text-[#292329] hover:bg-[#eadfd3]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'dress-materials' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-5 rounded-xl p-5 bg-[#F4EDE5]/60 border border-[#541B3B]/12 text-center space-y-4">
                <DressMaterialDiagram />
                <div className="text-left space-y-2 text-xs sm:text-sm text-[#5E525A] leading-relaxed">
                  <p className="font-serif text-lg font-semibold text-[#541B3B]">
                    Custom Tailoring Flexibility
                  </p>
                  <p>
                    Unstitched three-piece dress materials are generously cut so you can stitch them to your preferred kurta length, sleeve pattern, and salwar or palazzo fit.
                  </p>
                  <p>
                    Ideal for every silhouette up to <strong className="text-[#292329]">3XL and custom sizes</strong>.
                  </p>
                </div>
              </div>

              <div className="md:col-span-7 space-y-4">
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#541B3B]">
                  Unstitched Suit Fabric Cut Specifications
                </h3>

                <div className="space-y-3">
                  {DRESS_MATERIAL_MEASUREMENTS.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl p-4 bg-[#FFFDF8] border border-[#541B3B]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <h4 className="font-serif text-xl font-semibold text-[#292329]">
                          {item.label}
                        </h4>
                        <p className="mt-1 text-xs sm:text-sm text-[#5E525A]">
                          {item.note}
                        </p>
                      </div>
                      <div className="text-left sm:text-right shrink-0 tabular-nums">
                        {item.metersText && (
                          <p className="text-sm font-semibold text-[#541B3B]">
                            {item.metersText}
                          </p>
                        )}
                        <p className="text-xs text-[#722C4B] font-medium">
                          {formatRangeMeasurement(item.minIn, item.maxIn, unit)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    'Unstitched 3-Piece Set',
                    'Custom Stitching up to 3XL+',
                  ].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => onSelectSize(option)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        selectedSize === option
                          ? 'bg-[#541B3B] text-[#FFFDF8]'
                          : 'bg-[#F4EDE5] text-[#292329] hover:bg-[#eadfd3]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Modal Footer CTA */}
        <div className="px-4 sm:px-7 py-4 border-t border-[#541B3B]/12 bg-[#FFFDF8] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="text-xs sm:text-sm text-[#5E525A]">
            {resolvedSizeLabel ? (
              <span>
                Selected Fit:{' '}
                <strong className="font-semibold text-[#541B3B]">
                  {resolvedSizeLabel}
                </strong>
              </span>
            ) : (
              <span>Select a size or tab above to include it in your enquiry.</span>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            {openedFromQuickView && onBackToQuickView && (
              <button
                type="button"
                onClick={onBackToQuickView}
                className="sm:hidden inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#541B3B]/20 text-xs font-semibold text-[#541B3B] hover:bg-[#F4EDE5] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Back to Product</span>
              </button>
            )}

            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#C9A45C] text-[#292329] hover:bg-[#b89249] text-xs font-semibold uppercase tracking-[0.07em] transition-colors whitespace-nowrap shadow-xs"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {resolvedSizeLabel
                  ? `Enquire on WhatsApp (${resolvedSizeLabel.split(' (')[0]})`
                  : 'Enquire on WhatsApp'}
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
