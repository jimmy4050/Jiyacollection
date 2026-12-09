import React, { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CategorySection } from './components/CategorySection';
import { CollectionShowcase } from './components/CollectionShowcase';
import { ContactSection } from './components/ContactSection';
import { FashionGallery } from './components/FashionGallery';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NewArrivals } from './components/NewArrivals';
import { WhatsAppBanner } from './components/WhatsAppBanner';
import { WhyChooseUs } from './components/WhyChooseUs';
import { CategoryFilterId } from './data/collections';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilterId>('all');

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF8] text-[#292329] overflow-x-clip">
      <Header />
      <main className="flex-1">
        <Hero />
        <CategorySection onSelectCategory={setActiveCategory} />
        <CollectionShowcase
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
        <NewArrivals onSelectCategory={setActiveCategory} />
        <WhyChooseUs />
        <AboutSection />
        <FashionGallery />
        <WhatsAppBanner />
        <ContactSection />
      </main>
      <Footer onSelectCategory={setActiveCategory} />
      <FloatingWhatsApp />
    </div>
  );
}
