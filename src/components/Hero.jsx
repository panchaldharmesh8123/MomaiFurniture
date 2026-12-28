import React, { useState, useEffect } from 'react';
import { Phone, Mail, MessageCircle, Star, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { businessInfo, heroSlides } from '../data/turnkeyData';
import { buildDirectEmailHref } from '../utils/contactHelpers';

export default function Hero({ t, lang }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  const whatsappUrl = `https://wa.me/${businessInfo.phoneRaw}?text=${encodeURIComponent(
    'Hello Hasmukhbhai (DharmAakar Build & Interiors), I would like to request a quote for furniture / interior work at my home (With Material or Labour-Only).'
  )}`;

  const emailUrl = buildDirectEmailHref(
    'Furniture & Interior Work Inquiry — DharmAakar Build & Interiors',
    'Hello DharmAakar Build & Interiors Team,\n\nI would like to inquire about home interior / carpentry work (Turnkey With Material or Labour-Only: Furniture / POP Ceiling / Electrical / Plumbing / Aluminium & PVC).\n\nProperty / Work Needed:\nLocation in Ahmedabad:\nPhone Number:'
  );

  return (
    <section
      id="home"
      className="relative bg-[#FAF8F5] pt-10 pb-14 sm:pt-14 sm:pb-20 overflow-hidden"
    >
      {/* Soft architectural warmth glow */}
      <div className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-brand-200/35 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6 animate-fade-slide-up">
            {/* Google Business Verified Trust Pill */}
            <a
              href={businessInfo.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-stone-200 shadow-soft text-xs font-medium text-navy-900 hover:border-brand-300 transition-colors"
            >
              <span className="flex items-center justify-center w-4 h-4 rounded-full bg-blue-50 text-blue-600 font-bold text-[10px]">
                G
              </span>
              <span className="flex items-center gap-1">
                <span>{t.hero.googleBadge}</span>
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 inline" />
              </span>
            </a>

            {/* Editorial Headline */}
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[52px] font-bold text-navy-900 tracking-tight leading-[1.13]">
              {t.hero.headline}
            </h1>

            {/* Clear Business Motive Subheadline */}
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
              {t.hero.subheadline}
            </p>

            {/* Primary Inquiry Buttons: WhatsApp, Call, Email */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.hero.ctaWhatsapp}</span>
              </a>

              <a
                href={businessInfo.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-stone-100 text-navy-900 border border-stone-300 text-sm font-semibold shadow-sm hover:-translate-y-0.5 transition-all"
              >
                <Phone className="w-4 h-4 text-brand-500" />
                <span>{t.hero.ctaCall}</span>
              </a>

              <a
                href={emailUrl}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-stone-100 text-navy-900 border border-stone-200 text-sm font-semibold shadow-sm hover:-translate-y-0.5 transition-all"
              >
                <Mail className="w-4 h-4 text-brand-500" />
                <span>{t.hero.ctaEmail}</span>
              </a>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{t.hero.trustLine}</span>
            </div>
          </div>

          {/* Right Real Completed Work Showcase Carousel */}
          <div className="lg:col-span-5 animate-fade-slide-up max-w-[460px] w-full mx-auto lg:ml-auto" style={{ animationDelay: '120ms' }}>
            <div className="relative rounded-3xl overflow-hidden bg-white p-2.5 shadow-soft-lg border border-stone-200/80">
              <div className="relative aspect-[4/5] max-h-[500px] w-full rounded-2xl overflow-hidden bg-stone-100">
                {heroSlides.map((slide, idx) => (
                  <div
                    key={`${slide.image}-${idx}`}
                    className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                      currentSlide === idx
                        ? 'opacity-100'
                        : 'opacity-0 pointer-events-none'
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={lang === 'gu' ? slide.labelGu : slide.labelEn}
                      className="w-full h-full object-cover"
                      loading={idx === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                ))}

                {/* Subtle dark bottom scrim for readable overlay text */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy-950/65 via-navy-950/20 to-transparent" />

                {/* Soft bottom-left architectural badge */}
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-3 pointer-events-none">
                  <div className="bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-soft border border-white/80 min-w-0">
                    <span className="text-xs font-semibold text-navy-900 block">
                      {t.hero.floatingPill}
                    </span>
                    <span className="text-[11px] text-slate-600 block truncate">
                      {lang === 'gu'
                        ? heroSlides[currentSlide].labelGu
                        : heroSlides[currentSlide].labelEn}
                    </span>
                  </div>

                  {/* Slide Controls */}
                  <div className="flex items-center gap-1.5 pointer-events-auto">
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1))
                      }
                      className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-navy-900 flex items-center justify-center shadow-sm transition-transform hover:scale-105"
                      aria-label="Previous interior photo"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
                      className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-navy-900 flex items-center justify-center shadow-sm transition-transform hover:scale-105"
                      aria-label="Next interior photo"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Clean Minimal Slide Indicators */}
              <div className="flex items-center justify-center gap-1.5 pt-3 pb-1">
                {heroSlides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      currentSlide === idx ? 'w-7 bg-brand-500' : 'w-2 bg-stone-300 hover:bg-stone-400'
                    }`}
                    aria-label={`View slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
