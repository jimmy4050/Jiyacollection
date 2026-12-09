import React from 'react';
import { Award, Gem, HeartHandshake, TrendingUp } from 'lucide-react';

const PILLARS = [
  {
    number: '01',
    title: 'Latest Fashion Trends',
    description: 'Stay updated with beautiful and trending designs.',
    Icon: TrendingUp,
  },
  {
    number: '02',
    title: 'Quality Collections',
    description: 'Carefully selected styles and fabrics.',
    Icon: Gem,
  },
  {
    number: '03',
    title: 'Affordable Elegance',
    description: 'Fashion that combines style and value.',
    Icon: Award,
  },
  {
    number: '04',
    title: 'Personal Assistance',
    description: 'Connect directly with us for product enquiries and ordering.',
    Icon: HeartHandshake,
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-[#541B3B] text-[#FFFDF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 sm:mb-12">
          <p className="text-xs uppercase tracking-[0.18em] text-[#C9A45C] font-semibold mb-2">
            The Jiya Promise
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#FFFDF8] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Why Choose Jiya Collection
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-7">
          {PILLARS.map(({ number, title, description, Icon }) => (
            <div
              key={number}
              className="rounded-2xl p-6 sm:p-7 bg-[#722C4B]/45 border border-[#C9A45C]/25 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-[#C9A45C]/15 border border-[#C9A45C]/35 flex items-center justify-center text-[#C9A45C]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-serif text-xl text-[#C9A45C]/80 tabular-nums">
                    {number}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-[#FFFDF8] leading-snug">
                  {title}
                </h3>
                <p className="mt-2.5 text-sm text-[#F4EDE5]/85 leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
