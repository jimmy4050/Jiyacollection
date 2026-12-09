import React, { useState } from 'react';
import { TextileMotifKey } from '../data/collections';

export function LotusMotif({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 5C22.4 10.2 24 14.8 24 19C24 23.2 22.2 26.8 20 29C17.8 26.8 16 23.2 16 19C16 14.8 17.6 10.2 20 5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M15.2 25.5C11.4 23.8 8.6 19.6 8.2 13.5C12.2 14.8 15.1 17.5 16.5 20.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.8 25.5C28.6 23.8 31.4 19.6 31.8 13.5C27.8 14.8 24.9 17.5 23.5 20.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 28.5C13.5 30.8 16.8 31.8 20 31.8C23.2 31.8 26.5 30.8 29.5 28.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="20" cy="34.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

interface TextileMotifCanvasProps {
  motifKey: TextileMotifKey;
  title: string;
  subtitle?: string;
}

const MOTIF_PALETTES: Record<
  TextileMotifKey,
  { bg: string; pattern: string; accent: string; ink: string; weaveLabel: string }
> = {
  bandhani: {
    bg: '#541B3B',
    pattern: '#C9A45C',
    accent: '#FFFDF8',
    ink: '#FFFDF8',
    weaveLabel: 'Traditional Bandhani & Heritage Print',
  },
  'zari-festive': {
    bg: '#722C4B',
    pattern: '#C9A45C',
    accent: '#F4EDE5',
    ink: '#FFFDF8',
    weaveLabel: 'Zari Woven Heritage Border',
  },
  'party-shimmer': {
    bg: '#292329',
    pattern: '#C9A45C',
    accent: '#722C4B',
    ink: '#FFFDF8',
    weaveLabel: 'Evening Georgette & Subtle Shimmer',
  },
  'cotton-block': {
    bg: '#F4EDE5',
    pattern: '#541B3B',
    accent: '#C9A45C',
    ink: '#292329',
    weaveLabel: 'Hand-Inspired Botanical Block Print',
  },
  'printed-chanderi': {
    bg: '#EFE4D6',
    pattern: '#722C4B',
    accent: '#C9A45C',
    ink: '#292329',
    weaveLabel: 'Artisanal Printed Suit Set',
  },
  'cotton-kurti': {
    bg: '#FFFDF8',
    pattern: '#541B3B',
    accent: '#C9A45C',
    ink: '#292329',
    weaveLabel: 'Combed Cotton Daily Weave',
  },
  'rayon-embroidered': {
    bg: '#541B3B',
    pattern: '#F4EDE5',
    accent: '#C9A45C',
    ink: '#FFFDF8',
    weaveLabel: 'Fine Threadwork & Fluid Rayon',
  },
  'daily-linen': {
    bg: '#F4EDE5',
    pattern: '#722C4B',
    accent: '#C9A45C',
    ink: '#292329',
    weaveLabel: 'Breathable Everyday Tailoring',
  },
  'floral-western': {
    bg: '#F7EFE7',
    pattern: '#722C4B',
    accent: '#C9A45C',
    ink: '#292329',
    weaveLabel: 'Botanical Contemporary Silhouette',
  },
  'kurti-dupatta-set': {
    bg: '#541B3B',
    pattern: '#C9A45C',
    accent: '#FFFDF8',
    ink: '#FFFDF8',
    weaveLabel: 'Coordinated Three-Piece Ensemble',
  },
  'atelier-coord': {
    bg: '#292329',
    pattern: '#C9A45C',
    accent: '#F4EDE5',
    ink: '#FFFDF8',
    weaveLabel: 'Tailored Two-Piece Co-ord Edit',
  },
  'atelier-kurti-set': {
    bg: '#722C4B',
    pattern: '#FFFDF8',
    accent: '#C9A45C',
    ink: '#FFFDF8',
    weaveLabel: 'Curated Kurti, Bottom & Dupatta',
  },
};

export function TextileMotifCanvas({ motifKey, title, subtitle }: TextileMotifCanvasProps) {
  const theme = MOTIF_PALETTES[motifKey];
  const patternId = `motif-${motifKey}`;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-6 overflow-hidden select-none"
      style={{ backgroundColor: theme.bg, color: theme.ink }}
    >
      <svg
        className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id={patternId} width="56" height="56" patternUnits="userSpaceOnUse">
            {motifKey === 'bandhani' || motifKey === 'party-shimmer' ? (
              <>
                <circle cx="14" cy="14" r="2.2" fill={theme.pattern} />
                <circle cx="42" cy="42" r="2.2" fill={theme.pattern} />
                <path
                  d="M28 6L35 13L28 20L21 13Z"
                  fill="none"
                  stroke={theme.accent}
                  strokeWidth="1"
                />
                <circle cx="28" cy="13" r="1.2" fill={theme.pattern} />
              </>
            ) : motifKey === 'cotton-block' ||
              motifKey === 'floral-western' ||
              motifKey === 'printed-chanderi' ? (
              <>
                <path
                  d="M28 10C31 16 31 22 28 28C25 22 25 16 28 10Z"
                  fill="none"
                  stroke={theme.pattern}
                  strokeWidth="1.2"
                />
                <path
                  d="M19 19C25 22 31 22 37 19C31 16 25 16 19 19Z"
                  fill="none"
                  stroke={theme.pattern}
                  strokeWidth="1.2"
                />
                <circle cx="28" cy="19" r="2" fill={theme.accent} />
                <circle cx="8" cy="44" r="1.5" fill={theme.accent} />
                <circle cx="48" cy="44" r="1.5" fill={theme.accent} />
              </>
            ) : (
              <>
                <path
                  d="M0 28L28 0L56 28L28 56Z"
                  fill="none"
                  stroke={theme.pattern}
                  strokeWidth="1"
                />
                <path
                  d="M14 28L28 14L42 28L28 42Z"
                  fill="none"
                  stroke={theme.accent}
                  strokeWidth="0.9"
                />
                <circle cx="28" cy="28" r="2" fill={theme.pattern} />
              </>
            )}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      {/* Inner heritage filigree frame */}
      <div
        className="relative z-10 w-full h-full border flex flex-col justify-between p-5"
        style={{ borderColor: `${theme.accent}44` }}
      >
        <div className="flex items-center justify-between">
          <span
            className="text-[11px] uppercase tracking-[0.2em] font-medium"
            style={{ color: theme.accent }}
          >
            Jiya Atelier
          </span>
          <LotusMotif className="w-6 h-6 opacity-90" />
        </div>

        <div className="my-auto py-4 text-center">
          <div
            className="w-12 h-px mx-auto mb-4"
            style={{ backgroundColor: theme.accent }}
          />
          <p className="font-serif text-2xl sm:text-[26px] font-semibold leading-snug tracking-tight">
            {title}
          </p>
          {subtitle && (
            <p className="mt-2 text-xs tracking-wide opacity-80">{subtitle}</p>
          )}
          <div
            className="w-12 h-px mx-auto mt-4"
            style={{ backgroundColor: theme.accent }}
          />
        </div>

        <div className="text-center">
          <span className="text-[11px] tracking-[0.14em] uppercase opacity-75">
            {theme.weaveLabel}
          </span>
        </div>
      </div>
    </div>
  );
}

interface BoutiqueImageProps {
  src?: string;
  alt: string;
  motifKey: TextileMotifKey;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
  eager?: boolean;
}

export function BoutiqueImage({
  src,
  alt,
  motifKey,
  fallbackTitle,
  fallbackSubtitle,
  className = 'w-full h-full object-cover',
  eager = false,
}: BoutiqueImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <TextileMotifCanvas
        motifKey={motifKey}
        title={fallbackTitle}
        subtitle={fallbackSubtitle}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
