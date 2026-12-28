import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  FileImage,
  Wand2,
  Hammer,
  MessageCircle,
  Phone,
  ArrowRight,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Mail,
} from 'lucide-react';
import Reveal from './Reveal';
import { aiFloorPlanShowcase, businessInfo } from '../data/turnkeyData';
import { buildDirectEmailHref } from '../utils/contactHelpers';

const QUICK_OUTPUT_INDICES = [2, 3, 4, 5, 9]; // Colored 2D, 3D Cutaway, Living 3D, Kitchen 3D, Master Bed 3D

export default function AiFloorPlanSection({ t, lang }) {
  const [selectedPlanIdx, setSelectedPlanIdx] = useState(0);
  const [previewOutputIdx, setPreviewOutputIdx] = useState(3); // Default to 3D Axonometric Cutaway
  const [modalOpen, setModalOpen] = useState(false);
  const [activeSlideIdx, setActiveSlideIdx] = useState(null);

  const selectedPlan = t.aiDesign.planTypes[selectedPlanIdx] || t.aiDesign.planTypes[0];
  const originalPlan = aiFloorPlanShowcase[0];
  const currentOutput = aiFloorPlanShowcase[previewOutputIdx] || aiFloorPlanShowcase[3];

  const whatsappUrl = `https://wa.me/${businessInfo.phoneRaw}?text=${encodeURIComponent(
    `Hello Hasmukhbhai (DharmAakar Build & Interiors),\n\nI saw your AI Floor-Plan to 3D visualization sample on your website and want to share my *${selectedPlan}* before starting work (Turnkey or Labour-Only). Please let me know how to send the plan.`
  )}`;

  const emailUrl = buildDirectEmailHref(
    `AI Floor-Plan 3D Design Inquiry (${selectedPlan}) — DharmAakar Build & Interiors`,
    `Hello DharmAakar Build & Interiors Team,\n\nI saw your 2D Floor-Plan to 3D sample package and would like AI 3D concepts for my ${selectedPlan}.\n\nLocation in Ahmedabad:\nPhone Number:`
  );

  useEffect(() => {
    if (!modalOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (activeSlideIdx !== null) {
          setActiveSlideIdx(null);
        } else {
          setModalOpen(false);
        }
      } else if (activeSlideIdx !== null && e.key === 'ArrowRight') {
        setActiveSlideIdx((prev) => (prev + 1) % aiFloorPlanShowcase.length);
      } else if (activeSlideIdx !== null && e.key === 'ArrowLeft') {
        setActiveSlideIdx((prev) =>
          prev === 0 ? aiFloorPlanShowcase.length - 1 : prev - 1
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen, activeSlideIdx]);

  const openSamplePopup = (startIdx = null) => {
    setActiveSlideIdx(startIdx);
    setModalOpen(true);
  };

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
          <div className="lg:col-span-6 space-y-6">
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

          {/* Right: Real Uploaded 2D Floor Plan -> AI 3D Output Transformation Card */}
          <div className="lg:col-span-6">
            <Reveal delay={80}>
              <div className="bg-white rounded-3xl p-4 sm:p-5 border border-stone-200 shadow-soft-lg space-y-3.5">
                {/* Input: Real 2D Floor Plan Image */}
                <button
                  type="button"
                  onClick={() => openSamplePopup(0)}
                  className="w-full text-left group relative rounded-2xl bg-[#FAF8F5] border border-stone-200 overflow-hidden block"
                >
                  <div className="px-3.5 py-2 bg-white border-b border-stone-200 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-navy-900">
                      {t.aiDesign.previewLeftBadge}
                    </span>
                    <span className="text-[10px] font-semibold text-brand-600 inline-flex items-center gap-1">
                      <Maximize2 className="w-3 h-3" />
                      <span>718 Sq.Ft</span>
                    </span>
                  </div>
                  <div className="aspect-[16/9] bg-white p-2 flex items-center justify-center overflow-hidden">
                    <img
                      src={originalPlan.url}
                      alt={lang === 'gu' ? originalPlan.titleGu : originalPlan.titleEn}
                      className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                </button>

                {/* Output Mode Switcher Pills */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700">
                    <Wand2 className="w-3.5 h-3.5 text-brand-500" />
                    <span>{t.aiDesign.previewRightBadge}</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_OUTPUT_INDICES.map((idx) => {
                      const item = aiFloorPlanShowcase[idx];
                      const active = previewOutputIdx === idx;
                      const shortLabel =
                        idx === 2
                          ? '2D Color'
                          : idx === 3
                            ? '3D Cutaway'
                            : idx === 4
                              ? 'Living'
                              : idx === 5
                                ? 'Kitchen'
                                : 'Master Bed';
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setPreviewOutputIdx(idx)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                            active
                              ? 'bg-navy-900 text-white'
                              : 'bg-[#FAF8F5] text-slate-600 border border-stone-200 hover:border-brand-300'
                          }`}
                        >
                          {shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Output Frame: Selected AI 3D Render */}
                <button
                  type="button"
                  onClick={() => openSamplePopup(previewOutputIdx)}
                  className="w-full text-left group relative aspect-[16/10] rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 block"
                >
                  <img
                    src={currentOutput.url}
                    alt={lang === 'gu' ? currentOutput.titleGu : currentOutput.titleEn}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy-950/75 via-navy-950/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold bg-white/95 text-navy-900 px-3 py-1 rounded-full shadow-sm truncate">
                      {lang === 'gu' ? currentOutput.titleGu : currentOutput.titleEn}
                    </span>
                    <span className="w-7 h-7 rounded-full bg-white/95 text-navy-900 flex items-center justify-center shrink-0 shadow-sm">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>

                {/* Open Full 11-Visual Package Popup Button */}
                <button
                  type="button"
                  onClick={() => openSamplePopup(null)}
                  className="w-full py-2.5 px-4 rounded-xl bg-brand-50 hover:bg-brand-100 border border-brand-200 text-xs sm:text-sm font-bold text-brand-800 flex items-center justify-center gap-2 transition-colors"
                >
                  <span>{t.aiDesign.viewPackageBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Full 11-Visual AI Floor-Plan to 3D Sample Package Popup */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-navy-950/65 backdrop-blur-sm"
          onClick={() => {
            setModalOpen(false);
            setActiveSlideIdx(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t.aiDesign.modalTitle}
            className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-stone-200 flex flex-col animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-5 sm:px-6 py-4 border-b border-stone-200 flex items-start justify-between gap-4 bg-[#FAF8F5]">
              <div className="min-w-0">
                <div className="text-xs font-bold text-brand-600 uppercase tracking-wider mb-0.5">
                  {t.aiDesign.eyebrow}
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-navy-900">
                  {t.aiDesign.modalTitle}
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">{t.aiDesign.modalSubtitle}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  setActiveSlideIdx(null);
                }}
                className="p-2 rounded-full bg-white border border-stone-200 text-slate-500 hover:text-navy-900 hover:bg-stone-100 transition-colors shrink-0"
                aria-label="Close AI package modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body: Enlarged Viewer or 11-Visual Grid */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
              {activeSlideIdx !== null ? (
                <div className="space-y-3 animate-modal-in">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveSlideIdx(null)}
                      className="text-xs font-bold text-brand-600 hover:underline"
                    >
                      {t.aiDesign.backToGrid}
                    </button>
                    <span className="text-xs font-bold text-slate-500">
                      {activeSlideIdx + 1} / {aiFloorPlanShowcase.length}
                    </span>
                  </div>

                  <div className="rounded-2xl overflow-hidden border border-stone-200 bg-stone-100">
                    <div className="relative flex items-center justify-center p-2 sm:p-4">
                      <img
                        src={aiFloorPlanShowcase[activeSlideIdx].url}
                        alt={
                          lang === 'gu'
                            ? aiFloorPlanShowcase[activeSlideIdx].titleGu
                            : aiFloorPlanShowcase[activeSlideIdx].titleEn
                        }
                        className="w-full max-h-[58vh] object-contain rounded-lg"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setActiveSlideIdx((prev) =>
                            prev === 0 ? aiFloorPlanShowcase.length - 1 : prev - 1
                          )
                        }
                        className="absolute left-3 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-navy-900 shadow-soft flex items-center justify-center transition-transform hover:scale-105"
                        aria-label="Previous AI visual"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setActiveSlideIdx((prev) => (prev + 1) % aiFloorPlanShowcase.length)
                        }
                        className="absolute right-3 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-navy-900 shadow-soft flex items-center justify-center transition-transform hover:scale-105"
                        aria-label="Next AI visual"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="px-4 py-3 bg-white border-t border-stone-200 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-brand-600">
                        {lang === 'gu'
                          ? aiFloorPlanShowcase[activeSlideIdx].stepGu
                          : aiFloorPlanShowcase[activeSlideIdx].stepEn}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-navy-900">
                        {lang === 'gu'
                          ? aiFloorPlanShowcase[activeSlideIdx].titleGu
                          : aiFloorPlanShowcase[activeSlideIdx].titleEn}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                  {aiFloorPlanShowcase.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveSlideIdx(idx)}
                      className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 text-left"
                    >
                      <img
                        src={item.url}
                        alt={lang === 'gu' ? item.titleGu : item.titleEn}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <span className="absolute top-2 left-2 bg-white/95 text-navy-900 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                        {lang === 'gu' ? item.stepGu : item.stepEn}
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent flex items-end justify-between p-2.5">
                        <span className="text-white text-[11px] font-medium drop-shadow-sm line-clamp-2 pr-1">
                          {lang === 'gu' ? item.titleGu : item.titleEn}
                        </span>
                        <span className="w-7 h-7 rounded-full bg-white/90 text-navy-900 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                          <Maximize2 className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Footer CTAs */}
            <div className="px-5 sm:px-6 py-3.5 bg-[#FAF8F5] border-t border-stone-200 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={emailUrl}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-300 text-xs font-semibold text-navy-900 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-brand-500" />
                  <span>{t.pricing.email}</span>
                </a>
                <a
                  href={businessInfo.phoneHref}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-300 text-xs font-semibold text-navy-900 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-brand-500" />
                  <span>{t.aiDesign.callBtn}</span>
                </a>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.aiDesign.ctaBtn}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
