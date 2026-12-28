import React, { useState } from 'react';
import {
  Sparkles,
  FileImage,
  Wand2,
  Hammer,
  MessageCircle,
  Phone,
  ArrowRight,
} from 'lucide-react';
import Reveal from './Reveal';
import { businessInfo } from '../data/turnkeyData';

export default function AiFloorPlanSection({ t, lang }) {
  const [selectedPlanIdx, setSelectedPlanIdx] = useState(0);
  const selectedPlan = t.aiDesign.planTypes[selectedPlanIdx] || t.aiDesign.planTypes[0];

  const whatsappUrl = `https://wa.me/${businessInfo.phoneRaw}?text=${encodeURIComponent(
    `Hello Hasmukhbhai (DharmAakar Build & Interiors),\n\nI want to share my *${selectedPlan}* to see AI 3D interior design concepts before starting work (Turnkey or Labour-Only). Please let me know how to send the plan.`
  )}`;

  const steps = [
    {
      icon: FileImage,
      title: t.aiDesign.step1Title,
      desc: t.aiDesign.step1Desc,
    },
    {
      icon: Wand2,
      title: t.aiDesign.step2Title,
      desc: t.aiDesign.step2Desc,
    },
    {
      icon: Hammer,
      title: t.aiDesign.step3Title,
      desc: t.aiDesign.step3Desc,
    },
  ];

  return (
    <section
      id="ai-design"
      className="py-16 sm:py-20 bg-[#F4F0E9]/60 border-t border-stone-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: AI Floor-Plan to 3D Workflow & Plan Selector */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal>
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-600 bg-white border border-brand-200 px-3 py-1 rounded-full mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-brand-500" />
                  <span>{t.aiDesign.eyebrow}</span>
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight leading-tight">
                  {t.aiDesign.title}
                </h2>
                <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                  {t.aiDesign.subtitle}
                </p>
              </div>
            </Reveal>

            {/* 3 Clear Steps */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {steps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <Reveal key={step.title} delay={idx * 60}>
                    <div className="h-full bg-white rounded-2xl p-4 border border-stone-200/90 shadow-soft">
                      <div className="w-9 h-9 rounded-xl bg-brand-50 border border-brand-200/70 flex items-center justify-center text-brand-600 mb-3">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-serif text-base font-bold text-navy-900 leading-snug">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            {/* Interactive Property Selector + Direct WhatsApp Floor Plan CTA */}
            <Reveal delay={100}>
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200 shadow-soft space-y-3.5">
                <div className="text-xs font-bold text-navy-900">
                  {t.aiDesign.ctaTitle}
                </div>
                <div className="flex flex-wrap gap-2">
                  {t.aiDesign.planTypes.map((planLabel, idx) => (
                    <button
                      key={planLabel}
                      type="button"
                      onClick={() => setSelectedPlanIdx(idx)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        selectedPlanIdx === idx
                          ? 'bg-navy-900 text-white shadow-sm'
                          : 'bg-[#FAF8F5] text-slate-600 border border-stone-200 hover:border-brand-300'
                      }`}
                    >
                      {planLabel}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.aiDesign.ctaBtn}</span>
                  </a>

                  <a
                    href={businessInfo.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#FAF8F5] hover:bg-stone-100 border border-stone-200 text-navy-900 text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <Phone className="w-4 h-4 text-brand-500" />
                    <span>{t.aiDesign.callBtn}</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Visual 2D Floor Plan -> Real Site Execution Card */}
          <div className="lg:col-span-5">
            <Reveal delay={80}>
              <div className="bg-white rounded-3xl p-4 sm:p-5 border border-stone-200 shadow-soft-lg space-y-4">
                {/* Top: Clean 2D Architectural Blueprint Diagram */}
                <div className="relative rounded-2xl bg-[#182946] p-4 border border-navy-800 overflow-hidden">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider bg-white/95 text-navy-900 px-2.5 py-1 rounded-full mb-2">
                    {t.aiDesign.previewLeftBadge}
                  </span>
                  <svg
                    viewBox="0 0 360 155"
                    className="w-full h-auto"
                    role="img"
                    aria-label={
                      lang === 'gu'
                        ? '2D ફ્લોર પ્લાન લેઆઉટ ઉદાહરણ'
                        : '2D Floor Plan Architectural Blueprint'
                    }
                  >
                    <defs>
                      <pattern id="bpGrid" width="18" height="18" patternUnits="userSpaceOnUse">
                        <path
                          d="M 18 0 L 0 0 0 18"
                          fill="none"
                          stroke="rgba(255,255,255,0.08)"
                          strokeWidth="0.7"
                        />
                      </pattern>
                    </defs>
                    <rect width="360" height="155" rx="8" fill="url(#bpGrid)" />
                    {/* Outer walls */}
                    <rect
                      x="18"
                      y="14"
                      width="324"
                      height="126"
                      fill="none"
                      stroke="#DFC7A5"
                      strokeWidth="2.2"
                    />
                    {/* Room partitions */}
                    <line x1="148" y1="14" x2="148" y2="140" stroke="#DFC7A5" strokeWidth="1.6" />
                    <line x1="252" y1="14" x2="252" y2="140" stroke="#DFC7A5" strokeWidth="1.6" />
                    <line x1="148" y1="80" x2="252" y2="80" stroke="#DFC7A5" strokeWidth="1.4" />
                    {/* Furniture outlines */}
                    <rect x="28" y="26" width="52" height="18" rx="2" fill="rgba(223,199,165,0.18)" stroke="#C49F6E" strokeWidth="1" />
                    <rect x="28" y="114" width="60" height="12" rx="2" fill="rgba(223,199,165,0.18)" stroke="#C49F6E" strokeWidth="1" />
                    <rect x="268" y="26" width="54" height="44" rx="2" fill="rgba(223,199,165,0.18)" stroke="#C49F6E" strokeWidth="1" />
                    <rect x="160" y="24" width="76" height="12" rx="2" fill="rgba(223,199,165,0.18)" stroke="#C49F6E" strokeWidth="1" />
                    {/* Labels */}
                    <text x="83" y="76" fill="#FAF8F5" fontSize="10" fontWeight="600" textAnchor="middle">
                      LIVING &amp; TV UNIT
                    </text>
                    <text x="200" y="56" fill="#FAF8F5" fontSize="9.5" fontWeight="600" textAnchor="middle">
                      KITCHEN
                    </text>
                    <text x="200" y="114" fill="#FAF8F5" fontSize="9.5" fontWeight="600" textAnchor="middle">
                      MANDIR
                    </text>
                    <text x="296" y="102" fill="#FAF8F5" fontSize="9.5" fontWeight="600" textAnchor="middle">
                      MASTER BED
                    </text>
                  </svg>
                </div>

                {/* Flow Divider */}
                <div className="flex items-center justify-center gap-2 text-xs font-bold text-brand-700">
                  <Wand2 className="w-3.5 h-3.5 text-brand-500" />
                  <span>
                    {lang === 'gu'
                      ? 'AI 3D ડિઝાઇન → સાઇટ પર કામ'
                      : 'AI 3D Concept → On-Site Execution'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-brand-500" />
                </div>

                {/* Bottom: Real Site Execution Photo */}
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-stone-100 border border-stone-200">
                  <img
                    src="/projects/naresh-pritmani/photo-14.jpg"
                    alt="Completed TV Unit & Fluted Wall Execution from 3D Concept"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy-950/70 to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[11px] font-bold bg-white/95 text-navy-900 px-3 py-1 rounded-full shadow-sm">
                    {t.aiDesign.previewRightBadge}
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
