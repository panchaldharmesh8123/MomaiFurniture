import React, { useState, useEffect } from 'react';
import { ArrowRight, Phone, MessageCircle, ChevronLeft, ChevronRight, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Hero({ t, lang }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const backgroundSlides = [
    {
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&auto=format&fit=crop&q=85",
      badge: lang === 'gu' ? "સાગવાન મંદિર સ્પેશિયાલિસ્ટ" : "Solid Teak Mandir Specialist",
    },
    {
      image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1600&auto=format&fit=crop&q=85",
      badge: lang === 'gu' ? "મોડ્યુલર કિચન પ્લેટફોર્મ" : "Modular Kitchen Platform",
    },
    {
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1600&auto=format&fit=crop&q=85",
      badge: lang === 'gu' ? "હાઇડ્રોલિક બેડ અને વોર્ડરોબ" : "Hydraulic Beds & Wardrobes",
    },
    {
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1600&auto=format&fit=crop&q=85",
      badge: lang === 'gu' ? "લક્ઝરી સોફા અને લિવિંગ રૂમ" : "Luxury Living Room Sofas",
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % backgroundSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [backgroundSlides.length]);

  const slideData = t.hero.slides[currentSlide] || t.hero.slides[0];

  return (
    <section id="home" className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-900">
      
      {/* Background Image Carousel with Smooth Transitions */}
      {backgroundSlides.map((slide, idx) => (
        <div
          key={idx}
          className={'absolute inset-0 transition-all duration-1000 ease-in-out ' + (
            currentSlide === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
          )}
        >
          <img
            src={slide.image}
            alt={slide.badge}
            className="w-full h-full object-cover object-center"
          />
          {/* Light-friendly Gradient Overlay for maximum readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/75 to-slate-900/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />
        </div>
      ))}

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Text Box */}
          <div className="lg:col-span-8 text-left space-y-6">
            
            {/* Category Tag Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-slate-900 text-xs sm:text-sm font-bold shadow-md border border-slate-100">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-600 animate-pulse"></span>
              <span>{slideData.tag}</span>
              <span className="text-slate-400">•</span>
              <span className="text-brand-700 font-semibold">{t.hero.badge}</span>
            </div>

            {/* Dynamic Headline */}
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.16]">
              {slideData.title}
            </h1>

            {/* Subtitle */}
            <p className="text-slate-200 text-sm sm:text-lg leading-relaxed max-w-2xl font-normal drop-shadow-sm">
              {slideData.subtitle}
            </p>

            {/* Quality Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs sm:text-sm text-slate-100 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>૧૦+ અનુભવી કારીગરોની ટીમ</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>2D / 3D પ્લાન મુજબ પરફેક્ટ કામ</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>સાઇટ પર જઈને ફાઇન ફિનિશિંગ</span>
              </div>
            </div>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href="#work"
                className="px-6 py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm sm:text-base rounded-xl shadow-lg flex items-center gap-2 transition-all group cursor-pointer"
              >
                <span>{t.hero.exploreWorkBtn}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#estimator"
                className="px-5 py-3.5 bg-white/90 hover:bg-white text-slate-900 font-bold text-sm sm:text-base rounded-xl shadow-md border border-white/40 backdrop-blur-sm transition-all cursor-pointer"
              >
                <span>{t.hero.quoteBtn}</span>
              </a>

              <a
                href="https://wa.me/919879661139?text=Hello%20Hasmukhbhai%20(Momai%20Furniture)%F0%9F%99%8F%2C%20I%20am%20interested%20in%20custom%20furniture."
                target="_blank"
                rel="noreferrer"
                className="px-4 py-3 text-emerald-400 hover:text-emerald-300 font-bold text-sm flex items-center gap-1.5 underline-offset-4 hover:underline"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.hero.whatsappBtn} ↗</span>
              </a>
            </div>

          </div>

          {/* Right Floating Stats Panel */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-2xl border border-white/50 space-y-4 text-slate-900">
              
              <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-brand-600 font-bold">Ahmedabad, Gujarat</span>
                  <h3 className="font-serif text-lg font-bold text-slate-900">Momai Furniture</h3>
                </div>
                <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-xs">
                  25+
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="font-serif text-2xl font-black text-brand-700">{t.hero.stat1}</div>
                  <div className="text-[11px] text-slate-600 font-medium">{t.hero.stat1Sub}</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="font-serif text-2xl font-black text-brand-700">{t.hero.stat2}</div>
                  <div className="text-[11px] text-slate-600 font-medium">{t.hero.stat2Sub}</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="font-serif text-2xl font-black text-brand-700">{t.hero.stat3}</div>
                  <div className="text-[11px] text-slate-600 font-medium">{t.hero.stat3Sub}</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="font-serif text-2xl font-black text-brand-700">{t.hero.stat4}</div>
                  <div className="text-[11px] text-slate-600 font-medium">{t.hero.stat4Sub}</div>
                </div>
              </div>

              <div className="p-3 bg-brand-50 rounded-xl border border-brand-200 text-xs text-brand-900 font-medium flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-brand-600 flex-shrink-0" />
                <span>Panchal Hasmukhbhai D. (+91 98796 61139)</span>
              </div>

            </div>
          </div>

        </div>

        {/* Carousel Slider Controls */}
        <div className="flex justify-between items-center pt-10">
          <div className="flex items-center space-x-2">
            {backgroundSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={'h-2 rounded-full transition-all duration-300 ' + (
                  currentSlide === i ? 'w-8 bg-brand-400' : 'w-2.5 bg-white/40 hover:bg-white/70'
                )}
                aria-label={'Slide ' + (i + 1)}
              />
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentSlide((prev) => (prev === 0 ? backgroundSlides.length - 1 : prev - 1))}
              className="p-2 rounded-full bg-white/20 text-white hover:bg-white/40 backdrop-blur-sm transition-all"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % backgroundSlides.length)}
              className="p-2 rounded-full bg-white/20 text-white hover:bg-white/40 backdrop-blur-sm transition-all"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
