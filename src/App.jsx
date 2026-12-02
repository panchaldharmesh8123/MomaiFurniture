import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkGallerySection from './components/WorkGallerySection';
import HomePackagesSection from './components/HomePackagesSection';
import CostEstimator from './components/CostEstimator';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import AboutSection from './components/AboutSection';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import MobileBottomNav from './components/MobileBottomNav';
import Footer from './components/Footer';
import { translations } from './data/translations';

export default function App() {
  const [lang, setLang] = useState('gu');
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-surface-50 text-slate-900 flex flex-col font-sans antialiased">
      <Navbar lang={lang} setLang={setLang} t={t} />
      
      <main className="flex-grow">
        <Hero t={t} lang={lang} />
        <WorkGallerySection t={t} lang={lang} />
        <HomePackagesSection t={t} lang={lang} />
        <CostEstimator t={t} lang={lang} />
        <BeforeAfterSlider lang={lang} />
        <AboutSection t={t} lang={lang} />
        <Testimonials lang={lang} />
        <ContactSection t={t} lang={lang} />
      </main>

      <Footer t={t} lang={lang} />
      <MobileBottomNav t={t} />
    </div>
  );
}
