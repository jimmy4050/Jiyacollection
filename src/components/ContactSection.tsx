import React from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO, buildWhatsAppUrl } from '../data/collections';

export function ContactSection() {
  return (
    <section id="contact" className="py-12 sm:py-16 lg:py-24 bg-[#FFFDF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 sm:mb-12">
          <p className="text-xs uppercase tracking-[0.18em] text-[#722C4B] font-semibold mb-2">
            Connect With Us
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#541B3B] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Contact {BRAND_INFO.displayName}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5E525A]">
            Reach out directly via phone, WhatsApp, or email for fabric enquiries and orders.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Location */}
          <div className="rounded-2xl p-6 bg-[#F4EDE5]/65 border border-[#541B3B]/10 flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#541B3B] text-[#C9A45C] flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-[#722C4B] font-semibold">
                Location
              </p>
              <p className="mt-1 font-serif text-2xl font-semibold text-[#292329]">
                {BRAND_INFO.location}
              </p>
              <p className="mt-1 text-xs text-[#5E525A]">
                Curated Surat ethnic &amp; contemporary fashion
              </p>
            </div>
          </div>

          {/* Mobile */}
          <a
            href={BRAND_INFO.phoneHref}
            className="group rounded-2xl p-6 bg-[#F4EDE5]/65 border border-[#541B3B]/10 hover:border-[#C9A45C] transition-colors flex items-start gap-4"
          >
            <div className="w-11 h-11 rounded-xl bg-[#541B3B] text-[#C9A45C] flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-[#722C4B] font-semibold">
                Mobile
              </p>
              <p className="mt-1 font-serif text-2xl font-semibold text-[#292329] group-hover:text-[#541B3B] tabular-nums">
                {BRAND_INFO.phoneDisplay}
              </p>
              <p className="mt-1 text-xs text-[#5E525A]">
                Tap to call directly for styling assistance
              </p>
            </div>
          </a>

          {/* Email */}
          <a
            href={BRAND_INFO.emailHref}
            className="group rounded-2xl p-6 bg-[#F4EDE5]/65 border border-[#541B3B]/10 hover:border-[#C9A45C] transition-colors flex items-start gap-4"
          >
            <div className="w-11 h-11 rounded-xl bg-[#541B3B] text-[#C9A45C] flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.12em] text-[#722C4B] font-semibold">
                Email
              </p>
              <p className="mt-1 font-serif text-xl font-semibold text-[#292329] group-hover:text-[#541B3B] break-all">
                {BRAND_INFO.email}
              </p>
              <p className="mt-1 text-xs text-[#5E525A]">
                Write to us for catalogue &amp; collection enquiries
              </p>
            </div>
          </a>

          {/* WhatsApp */}
          <a
            href={buildWhatsAppUrl(
              'Hello Jiya Collection, I would like to connect regarding your outfits.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl p-6 bg-[#F4EDE5]/65 border border-[#541B3B]/10 hover:border-[#C9A45C] transition-colors flex items-start gap-4"
          >
            <div className="w-11 h-11 rounded-xl bg-[#541B3B] text-[#C9A45C] flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-[#722C4B] font-semibold">
                WhatsApp
              </p>
              <p className="mt-1 font-serif text-2xl font-semibold text-[#292329] group-hover:text-[#541B3B]">
                Chat with Us
              </p>
              <p className="mt-1 text-xs text-[#5E525A]">
                Instant messaging for outfit details &amp; orders
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
