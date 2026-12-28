import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TurnkeyServicesSection from './components/TurnkeyServicesSection';
import AiFloorPlanSection from './components/AiFloorPlanSection';
import PricingTiersSection from './components/PricingTiersSection';
import ClientWorkSection from './components/ClientWorkSection';
import ClientReviewsSection from './components/ClientReviewsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import MobileBottomNav from './components/MobileBottomNav';
import { translations } from './data/translations';

export default function App() {
  // Default to clean English architectural tone; users can switch EN | GU anytime
  const [lang, setLang] = useState('en');
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-navy-900 flex flex-col font-sans antialiased">
      <Navbar lang={lang} setLang={setLang} t={t} />

      <main className="flex-grow">
        <Hero t={t} lang={lang} />
        <TurnkeyServicesSection t={t} lang={lang} />
        <AiFloorPlanSection t={t} lang={lang} />
        <PricingTiersSection t={t} lang={lang} />
        <ClientWorkSection t={t} lang={lang} />
        <ClientReviewsSection t={t} lang={lang} />
        <ContactSection t={t} lang={lang} />
      </main>

      <Footer t={t} lang={lang} />
      <MobileBottomNav t={t} />
    </div>
  );
}
