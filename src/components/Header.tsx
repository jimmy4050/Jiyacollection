import React, { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BRAND_INFO, buildWhatsAppUrl } from '../data/collections';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Collections', href: '#collections' },
  { label: 'New Arrivals', href: '#new-arrivals' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact Us', href: '#contact' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFDF8]/95 backdrop-blur-md border-b border-[#541B3B]/12">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-[68px] sm:h-[76px] flex items-center justify-between gap-3 sm:gap-6">
        {/* Brand Emblem + Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#541B3B]"
          aria-label="Jiya Collection Home"
        >
          <img
            src={BRAND_INFO.logoSrc}
            alt="Jiya Collection Emblem"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover shadow-xs ring-1 ring-[#C9A45C]/50 transition-transform duration-200 group-hover:scale-105 shrink-0 bg-[#FFFDF8]"
          />
          <div className="flex flex-col leading-none min-w-0">
            <span className="font-serif text-lg sm:text-[22px] font-bold tracking-[0.05em] sm:tracking-[0.06em] text-[#541B3B] whitespace-nowrap truncate">
              {BRAND_INFO.name}
            </span>
            <span className="text-[10px] sm:text-[11px] italic font-serif tracking-wide text-[#722C4B] whitespace-nowrap mt-0.5 truncate">
              {BRAND_INFO.tagline}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-[#292329] hover:text-[#541B3B] transition-colors whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#C9A45C] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#541B3B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop & Tablet Primary CTA + Mobile/Tablet Hamburger */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href={buildWhatsAppUrl(
              'Hello Jiya Collection, I would like to explore your clothing collections.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-3.5 md:px-4 py-2.5 rounded-lg bg-[#C9A45C] text-[#292329] hover:bg-[#b89249] text-xs font-semibold tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#541B3B]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>SHOP ON WHATSAPP</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#541B3B]/15 text-[#541B3B] hover:bg-[#F4EDE5] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#541B3B]"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer Navigation */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#FFFDF8] border-t border-[#541B3B]/10 px-4 pt-3 pb-5 shadow-md max-h-[calc(100dvh-68px)] overflow-y-auto"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="px-3 py-3 rounded-lg text-base font-medium text-[#292329] hover:bg-[#F4EDE5] hover:text-[#541B3B] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-[#541B3B]/10 sm:hidden">
            <a
              href={buildWhatsAppUrl(
                'Hello Jiya Collection, I would like to explore your clothing collections.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#C9A45C] text-[#292329] hover:bg-[#b89249] text-sm font-semibold tracking-[0.05em] transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>SHOP ON WHATSAPP</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
