import React from 'react';
import { Facebook, Instagram, MessageCircle } from 'lucide-react';
import {
  BRAND_INFO,
  CategoryFilterId,
  buildWhatsAppUrl,
} from '../data/collections';

interface FooterProps {
  onSelectCategory: (categoryId: CategoryFilterId) => void;
}

const FOOTER_COLLECTIONS: { label: string; id: Exclude<CategoryFilterId, 'all'> }[] = [
  { label: 'Sarees', id: 'sarees' },
  { label: 'Dress Materials', id: 'dress-materials' },
  { label: 'Kurtis', id: 'kurtis' },
  { label: 'Kurti Sets', id: 'kurti-sets' },
  { label: 'Western Wear', id: 'western-wear' },
  { label: 'Co-ord Sets', id: 'coord-sets' },
];

export function Footer({ onSelectCategory }: FooterProps) {
  const handleCollectionClick = (id: Exclude<CategoryFilterId, 'all'>) => {
    onSelectCategory(id);
    const el = document.getElementById('collections');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#541B3B] text-[#FFFDF8] border-t border-[#C9A45C]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-22 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3.5">
              <img
                src={BRAND_INFO.logoSrc}
                alt="Jiya Collection Emblem"
                className="w-14 h-14 rounded-full object-cover ring-1 ring-[#C9A45C]/60 shadow-sm shrink-0 bg-[#FFFDF8]"
              />
              <div>
                <span className="block font-serif text-2xl font-bold tracking-[0.06em] text-[#C9A45C] leading-tight">
                  {BRAND_INFO.name}
                </span>
                <p className="mt-0.5 font-serif italic text-base text-[#F4EDE5]">
                  &ldquo;{BRAND_INFO.tagline}&rdquo;
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-[#F4EDE5]/80 leading-relaxed">
              Women&apos;s clothing and ethnic fashion boutique in Surat, Gujarat, celebrating timeless elegance and everyday confidence.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Instagram (${BRAND_INFO.instagramHandle})`}
                aria-label={`Follow Jiya Collection on Instagram ${BRAND_INFO.instagramHandle}`}
                className="w-10 h-10 rounded-lg border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C] hover:bg-[#C9A45C] hover:text-[#292329] transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={BRAND_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Facebook (${BRAND_INFO.facebookHandle})`}
                aria-label={`Follow Jiya Collection on Facebook ${BRAND_INFO.facebookHandle}`}
                className="w-10 h-10 rounded-lg border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C] hover:bg-[#C9A45C] hover:text-[#292329] transition-colors"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                title="WhatsApp"
                aria-label="Chat with Jiya Collection on WhatsApp"
                className="w-10 h-10 rounded-lg border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C] hover:bg-[#C9A45C] hover:text-[#292329] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-xl font-semibold text-[#C9A45C] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F4EDE5]/85">
              <li>
                <a href="#home" className="hover:text-[#C9A45C] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#C9A45C] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-[#C9A45C] transition-colors">
                  Collections
                </a>
              </li>
              <li>
                <a href="#new-arrivals" className="hover:text-[#C9A45C] transition-colors">
                  New Arrivals
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#C9A45C] transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Our Collections */}
          <div>
            <h3 className="font-serif text-xl font-semibold text-[#C9A45C] mb-4">
              Our Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F4EDE5]/85">
              {FOOTER_COLLECTIONS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleCollectionClick(item.id)}
                    className="hover:text-[#C9A45C] transition-colors text-left cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-xl font-semibold text-[#C9A45C] mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-[#F4EDE5]/85">
              <li>
                <a
                  href={BRAND_INFO.phoneHref}
                  className="hover:text-[#C9A45C] transition-colors tabular-nums"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BRAND_INFO.emailHref}
                  className="hover:text-[#C9A45C] transition-colors break-all"
                >
                  {BRAND_INFO.email}
                </a>
              </li>
              <li>{BRAND_INFO.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#C9A45C]/25 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F4EDE5]/75">
          <p>© 2026 Jiya Collection. All Rights Reserved.</p>
          <p className="font-serif italic text-sm text-[#C9A45C]">
            {BRAND_INFO.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
