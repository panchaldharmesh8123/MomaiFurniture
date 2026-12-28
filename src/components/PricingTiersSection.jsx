import React, { useState, useEffect } from 'react';
import {
  MessageCircle,
  Mail,
  Phone,
  Hammer,
  Info,
  Armchair,
  Layers,
  Lightbulb,
  Droplets,
  Grid,
  ArrowRight,
  X,
  Table,
} from 'lucide-react';
import Reveal from './Reveal';
import {
  itemWiseRateComparison,
  materialGradesByCategory,
  rateCategories,
  businessInfo,
} from '../data/turnkeyData';
import { officialRateCard } from '../data/rateCardData';
import { buildDirectEmailHref } from '../utils/contactHelpers';

const categoryIconMap = {
  Armchair,
  Layers,
  Lightbulb,
  Droplets,
  Grid,
  Hammer,
};

export default function PricingTiersSection({ t, lang }) {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [furnitureTab, setFurnitureTab] = useState('material'); // 'material' | 'labour' inside furniture popup

  const openCategoryPopup = (cat) => {
    setSelectedCategory(cat);
    setFurnitureTab(cat.mode === 'labour' ? 'labour' : 'material');
  };

  const closeCategoryPopup = () => {
    setSelectedCategory(null);
  };

  useEffect(() => {
    if (!selectedCategory) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeCategoryPopup();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCategory]);

  const createMaterialItemWhatsApp = (row) => {
    const work = lang === 'gu' ? row.workGu : row.workEn;
    const msg = `Hello Hasmukhbhai (DharmAakar Build & Interiors),\n\nI saw your estimated rate list and would like to inquire about:\n• Work: ${work}\n• Estimated Range: Low ${row.low} | High ${row.high} | Premium ${row.premium} (${row.unit})\n\nPlease share details or arrange a site visit in Ahmedabad.`;
    return `https://wa.me/${businessInfo.phoneRaw}?text=${encodeURIComponent(msg)}`;
  };

  const createLabourItemWhatsApp = (item) => {
    const name = lang === 'gu' ? item.itemGu : item.itemEn;
    const msg = `Hello Hasmukhbhai (DharmAakar Build & Interiors),\n\nI would like to inquire about your Basic Labour-Only rate:\n• Item #${item.id}: ${name}\n• Labour Rate: ${item.rateDisplay}\n\nPlease let me know availability for a site visit.`;
    return `https://wa.me/${businessInfo.phoneRaw}?text=${encodeURIComponent(msg)}`;
  };

  const getCategoryWhatsApp = (cat) => {
    const title = lang === 'gu' ? cat.titleGu : cat.titleEn;
    const msg = `Hello Hasmukhbhai (DharmAakar Build & Interiors),\n\nI checked the *${title}* rate card on your website and would like an estimate for my home in Ahmedabad.`;
    return `https://wa.me/${businessInfo.phoneRaw}?text=${encodeURIComponent(msg)}`;
  };

  const getCategoryEmailUrl = (cat) => {
    const title = cat ? (lang === 'gu' ? cat.titleGu : cat.titleEn) : 'Rate Estimate';
    return buildDirectEmailHref(
      `${title} Inquiry — DharmAakar Build & Interiors`,
      `Hello DharmAakar Build & Interiors Team,\n\nI checked the ${title} rate list on your website and would like an exact estimate.\n\nWork Model (With Material / Labour-Only):\nLocation:\nPhone Number:`
    );
  };

  const quickWhatsApp = `https://wa.me/${businessInfo.phoneRaw}?text=${encodeURIComponent(
    'Hello Hasmukhbhai (DharmAakar Build & Interiors), I have home furniture / interior requirements (With Material or Labour-Only) and would like an estimate.'
  )}`;

  const quickEmailUrl = buildDirectEmailHref(
    'Furniture & Interior Rate Estimate — DharmAakar Build & Interiors',
    'Hello DharmAakar Build & Interiors Team,\n\nI would like to know the exact Ahmedabad estimate for my home (With Material or Labour-Only).\n\nWork Type:\nLocation:\nPhone Number:'
  );

  const selectedMaterialRows =
    selectedCategory && selectedCategory.mode === 'material'
      ? itemWiseRateComparison.filter(
          (row) =>
            selectedCategory.categories.includes(row.category) ||
            (row.matchCategories &&
              row.matchCategories.some((m) => selectedCategory.categories.includes(m)))
        )
      : [];

  const activeGrades =
    (selectedCategory && materialGradesByCategory[selectedCategory.id]) ||
    materialGradesByCategory.furniture;

  const isShowingLabour =
    selectedCategory &&
    (selectedCategory.mode === 'labour' ||
      (selectedCategory.id === 'furniture' && furnitureTab === 'labour'));

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-white border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-500 block mb-2.5">
              {t.pricing.eyebrow}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-navy-900 tracking-tight leading-tight">
              {t.pricing.title}
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              {t.pricing.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Compact Category Rate Cards (Click any category to inspect rates in popup) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 max-w-6xl mx-auto">
          {rateCategories.map((cat, idx) => {
            const Icon = categoryIconMap[cat.iconName] || Armchair;
            const isLabourCard = cat.mode === 'labour';

            return (
              <Reveal key={cat.id} delay={idx * 60}>
                <button
                  type="button"
                  onClick={() => openCategoryPopup(cat)}
                  className={`w-full h-full text-left rounded-3xl p-5 sm:p-6 border transition-all duration-300 group flex flex-col justify-between ${
                    isLabourCard
                      ? 'bg-brand-50/50 border-brand-200 hover:border-brand-300 shadow-soft hover:shadow-card-hover'
                      : 'bg-[#FAF8F5] border-stone-200/90 shadow-soft hover:shadow-card-hover'
                  } hover:-translate-y-1`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div
                        className={`w-11 h-11 rounded-2xl border flex items-center justify-center transition-colors ${
                          isLabourCard
                            ? 'bg-white border-brand-200 text-brand-600 group-hover:bg-brand-600 group-hover:text-white'
                            : 'bg-white border-stone-200 text-brand-600 group-hover:bg-brand-500 group-hover:text-white group-hover:border-brand-500'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>

                      <span
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${
                          isLabourCard
                            ? 'bg-white text-brand-700 border-brand-200'
                            : 'bg-white text-slate-600 border-stone-200'
                        }`}
                      >
                        {lang === 'gu' ? cat.badgeGu : cat.badgeEn}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl font-bold text-navy-900 group-hover:text-brand-600 transition-colors">
                      {lang === 'gu' ? cat.titleGu : cat.titleEn}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {lang === 'gu' ? cat.summaryGu : cat.summaryEn}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-stone-200/70 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-navy-900">
                      {lang === 'gu' ? cat.startingGu : cat.startingEn}
                    </span>

                    <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 group-hover:text-brand-700 bg-white px-3 py-1.5 rounded-full border border-stone-200 group-hover:border-brand-300 shrink-0">
                      <span>{t.pricing.viewRatesBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Quick Connect Bar for Custom Estimate via WhatsApp, Email, Phone */}
        <Reveal delay={110}>
          <div className="max-w-4xl mx-auto mt-8 bg-[#FAF8F5] rounded-2xl border border-stone-200 px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs sm:text-sm font-medium text-slate-600 text-center sm:text-left">
              {t.pricing.quickBarText}
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={quickWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-50 border border-stone-200 hover:border-emerald-300 text-xs font-semibold text-emerald-700 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{t.pricing.whatsapp}</span>
              </a>
              <a
                href={quickEmailUrl}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-200 text-xs font-semibold text-navy-900 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-brand-500" />
                <span>{t.pricing.email}</span>
              </a>
              <a
                href={businessInfo.phoneHref}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-200 text-xs font-semibold text-navy-900 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-brand-500" />
                <span>{t.pricing.call}</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Category Rate List Popup Modal */}
      {selectedCategory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-navy-950/65 backdrop-blur-sm"
          onClick={closeCategoryPopup}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCategory.titleEn} estimated rates`}
            className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-stone-200 flex flex-col animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Popup Header */}
            <div className="px-5 sm:px-6 py-4 border-b border-stone-200 flex items-start justify-between gap-4 bg-[#FAF8F5]">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-[11px] font-bold text-brand-700 bg-brand-50 px-2.5 py-0.5 rounded-full border border-brand-200/70">
                    {lang === 'gu' ? selectedCategory.badgeGu : selectedCategory.badgeEn}
                  </span>
                  <span className="text-xs text-slate-500">
                    {lang === 'gu' ? selectedCategory.startingGu : selectedCategory.startingEn}
                  </span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-navy-900">
                  {lang === 'gu' ? selectedCategory.titleGu : selectedCategory.titleEn}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {lang === 'gu' ? selectedCategory.summaryGu : selectedCategory.summaryEn}
                </p>
              </div>

              <button
                type="button"
                onClick={closeCategoryPopup}
                className="p-2 rounded-full bg-white border border-stone-200 text-slate-500 hover:text-navy-900 hover:bg-stone-100 transition-colors shrink-0"
                aria-label="Close rate popup"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Optional Sub-Tabs inside Furniture Popup: With Material | Basic Labour (21 Items) */}
            {selectedCategory.id === 'furniture' && (
              <div className="px-5 sm:px-6 py-3 bg-white border-b border-stone-200 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setFurnitureTab('material')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                    furnitureTab === 'material'
                      ? 'bg-navy-900 text-white shadow-sm'
                      : 'bg-[#FAF8F5] text-slate-600 border border-stone-200 hover:text-navy-900'
                  }`}
                >
                  <Table className="w-3.5 h-3.5" />
                  <span>{t.pricing.viewMaterialList}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFurnitureTab('labour')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                    furnitureTab === 'labour'
                      ? 'bg-navy-900 text-white shadow-sm'
                      : 'bg-[#FAF8F5] text-slate-600 border border-stone-200 hover:text-navy-900'
                  }`}
                >
                  <Hammer className="w-3.5 h-3.5" />
                  <span>{t.pricing.viewLabour}</span>
                </button>
              </div>
            )}

            {/* Popup Scrollable Body */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
              {!isShowingLabour ? (
                <>
                  {/* Trade-Specific Material Grade Guide Pills */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                    {activeGrades.map((grade) => (
                      <div
                        key={grade.id}
                        className={`p-3 rounded-2xl border text-left ${
                          grade.id === 'high'
                            ? 'bg-brand-50/60 border-brand-200'
                            : 'bg-[#FAF8F5] border-stone-200'
                        }`}
                      >
                        <div className="text-xs font-bold text-navy-900">
                          {lang === 'gu' ? grade.titleGu : grade.titleEn}
                        </div>
                        <div className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                          {lang === 'gu' ? grade.specGu : grade.specEn}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Mobile Rate Cards inside Popup */}
                  <div className="md:hidden space-y-3">
                    {selectedMaterialRows.map((row) => (
                      <div
                        key={row.workEn}
                        className="bg-white rounded-2xl p-4 border border-stone-200 shadow-soft space-y-3"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="text-sm font-bold text-navy-900 leading-snug">
                              {lang === 'gu' ? row.workGu : row.workEn}
                            </h4>
                            <span className="text-[11px] text-slate-500">
                              {t.pricing.unitLabel} {row.unit}
                            </span>
                          </div>
                          <a
                            href={createMaterialItemWhatsApp(row)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-700 text-emerald-700 hover:text-white border border-emerald-200 text-xs font-semibold shrink-0 transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>{t.pricing.askBtn}</span>
                          </a>
                        </div>

                        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-stone-100 text-[11px]">
                          <div className="bg-[#FAF8F5] p-2 rounded-xl">
                            <span className="text-slate-500 block">{t.pricing.gradeLowLabel}</span>
                            <span className="font-semibold text-navy-900">{row.low}</span>
                          </div>
                          <div className="bg-brand-50/70 p-2 rounded-xl border border-brand-200/60">
                            <span className="text-brand-700 block font-medium">{t.pricing.gradeHighLabel}</span>
                            <span className="font-bold text-brand-800">{row.high}</span>
                          </div>
                          <div className="bg-[#FAF8F5] p-2 rounded-xl">
                            <span className="text-slate-500 block">{t.pricing.gradePremiumLabel}</span>
                            <span className="font-bold text-navy-900">{row.premium}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Desktop Table inside Popup */}
                  <div className="hidden md:block bg-[#FAF8F5] rounded-2xl border border-stone-200 overflow-hidden">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-white border-b border-stone-200 text-xs uppercase tracking-wider text-slate-500">
                          <th className="py-3.5 px-4 font-bold text-navy-900">{t.pricing.colWorkItem}</th>
                          <th className="py-3.5 px-3 font-semibold">{t.pricing.colUnit}</th>
                          <th className="py-3.5 px-3 font-semibold text-slate-700">{t.pricing.colLow}</th>
                          <th className="py-3.5 px-3 font-bold text-brand-700 bg-brand-50/50">{t.pricing.colHigh}</th>
                          <th className="py-3.5 px-3 font-bold text-navy-900">{t.pricing.colPremium}</th>
                          <th className="py-3.5 px-4 font-semibold text-right">{t.pricing.colAsk}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-200/70 text-xs sm:text-sm bg-white">
                        {selectedMaterialRows.map((row) => (
                          <tr key={row.workEn} className="hover:bg-[#FAF8F5] transition-colors">
                            <td className="py-3 px-4 font-semibold text-navy-900">
                              {lang === 'gu' ? row.workGu : row.workEn}
                            </td>
                            <td className="py-3 px-3 text-slate-500 whitespace-nowrap">{row.unit}</td>
                            <td className="py-3 px-3 font-medium text-slate-700 whitespace-nowrap">{row.low}</td>
                            <td className="py-3 px-3 font-bold text-brand-700 bg-brand-50/30 whitespace-nowrap">{row.high}</td>
                            <td className="py-3 px-3 font-bold text-navy-900 whitespace-nowrap">{row.premium}</td>
                            <td className="py-3 px-4 text-right">
                              <a
                                href={createMaterialItemWhatsApp(row)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-700 text-emerald-700 hover:text-white border border-emerald-200 text-[11px] font-semibold transition-colors"
                              >
                                <MessageCircle className="w-3 h-3" />
                                <span>{t.pricing.askBtn}</span>
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Estimate & Labour-Only Option Notes */}
                  <div className="space-y-2.5">
                    <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-stone-200 text-xs text-slate-700 flex items-start gap-2.5">
                      <Info className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                      <p className="font-medium leading-relaxed">{t.pricing.materialEstimateNote}</p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-brand-50/60 border border-brand-200/80 text-xs text-navy-900 flex items-start gap-2.5">
                      <Hammer className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                      <p className="font-medium leading-relaxed">{t.pricing.labourAvailableNote}</p>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* 21-Item Official Labour Rate Card Inside Popup */}
                  <div className="rounded-2xl border border-stone-200 overflow-hidden bg-white">
                    {/* Mobile Clean Stacked List */}
                    <div className="md:hidden divide-y divide-stone-200/80">
                      {officialRateCard.map((item) => (
                        <div
                          key={item.id}
                          className="px-4 py-3 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-[11px] font-bold text-slate-400 shrink-0">
                                #{item.id}
                              </span>
                              <span className="text-xs font-bold text-navy-900 leading-snug">
                                {lang === 'gu' ? item.itemGu : item.itemEn}
                              </span>
                            </div>
                            <span className="text-[11px] text-slate-500 block pl-5 mt-0.5">
                              {lang === 'gu' ? item.itemEn : item.itemGu}
                            </span>
                          </div>

                          <div className="flex flex-col items-end gap-1.5 shrink-0">
                            <span className="text-xs font-bold text-brand-700 whitespace-nowrap">
                              {item.rateDisplay}
                            </span>
                            <a
                              href={createLabourItemWhatsApp(item)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-700 text-emerald-700 hover:text-white border border-emerald-200 text-[11px] font-semibold transition-colors"
                            >
                              <MessageCircle className="w-3 h-3" />
                              <span>{t.pricing.askBtn}</span>
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Desktop Table */}
                    <div className="hidden md:block">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-stone-100/80 border-b border-stone-200 text-xs uppercase tracking-wider text-slate-600">
                            <th className="py-3 px-4 font-bold text-navy-900 w-12">#</th>
                            <th className="py-3 px-4 font-bold text-navy-900">{t.pricing.colDesc}</th>
                            <th className="py-3 px-4 font-bold text-brand-700">{t.pricing.colLabourRate}</th>
                            <th className="py-3 px-4 font-semibold text-right">{t.pricing.colInquire}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-200/70 text-xs sm:text-sm bg-white">
                          {officialRateCard.map((item) => (
                            <tr key={item.id} className="hover:bg-[#FAF8F5] transition-colors">
                              <td className="py-2.5 px-4 font-semibold text-slate-400">{item.id}</td>
                              <td className="py-2.5 px-4">
                                <span className="font-semibold text-navy-900">
                                  {lang === 'gu' ? item.itemGu : item.itemEn}
                                </span>{' '}
                                <span className="text-slate-400 text-xs ml-1">
                                  ({lang === 'gu' ? item.itemEn : item.itemGu})
                                </span>
                              </td>
                              <td className="py-2.5 px-4 font-bold text-brand-700 whitespace-nowrap">
                                {item.rateDisplay}
                              </td>
                              <td className="py-2.5 px-4 text-right">
                                <a
                                  href={createLabourItemWhatsApp(item)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-700 text-emerald-700 hover:text-white border border-emerald-200 text-[11px] font-semibold transition-colors"
                                >
                                  <MessageCircle className="w-3 h-3" />
                                  <span>{t.pricing.askBtn}</span>
                                </a>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-brand-50/70 border border-brand-200/80 text-xs text-navy-900 flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-semibold">{t.pricing.labourNote1}</p>
                      <p className="text-slate-600">{t.pricing.labourNote2}</p>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Popup Footer CTAs */}
            <div className="px-5 sm:px-6 py-3.5 bg-[#FAF8F5] border-t border-stone-200 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={getCategoryEmailUrl(selectedCategory)}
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
                  <span>{t.pricing.call}</span>
                </a>
              </div>

              <a
                href={getCategoryWhatsApp(selectedCategory)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.pricing.whatsapp}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
