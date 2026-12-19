import React, { useState } from 'react';
import { MessageCircle, Mail, Phone, Table, Hammer, Info } from 'lucide-react';
import Reveal from './Reveal';
import { itemWiseRateComparison, materialGradeLegend, businessInfo } from '../data/turnkeyData';
import { officialRateCard } from '../data/rateCardData';
import { buildDirectEmailHref } from '../utils/contactHelpers';

export default function PricingTiersSection({ t, lang }) {
  const [viewMode, setViewMode] = useState('material'); // 'material' | 'labour'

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

  const quickWhatsApp = `https://wa.me/${businessInfo.phoneRaw}?text=${encodeURIComponent(
    'Hello Hasmukhbhai (DharmAakar Build & Interiors), I have home furniture / interior requirements (With Material or Labour-Only) and would like an estimate.'
  )}`;

  const quickEmailUrl = buildDirectEmailHref(
    'Furniture & Interior Rate Estimate — DharmAakar Build & Interiors',
    'Hello DharmAakar Build & Interiors Team,\n\nI would like to know the exact Ahmedabad estimate for my home (With Material or Labour-Only).\n\nWork Type:\nLocation:\nPhone Number:'
  );

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-white border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-9">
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

        {/* Clean 2-Tab Rate List Switcher */}
        <Reveal delay={70}>
          <div className="flex justify-center mb-8">
            <div className="inline-flex flex-wrap justify-center p-1 rounded-xl bg-stone-100 border border-stone-200 gap-1">
              <button
                type="button"
                onClick={() => setViewMode('material')}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  viewMode === 'material'
                    ? 'bg-white text-navy-900 shadow-sm'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                <Table className="w-4 h-4 text-brand-500" />
                <span>{t.pricing.viewMaterialList}</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('labour')}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  viewMode === 'labour'
                    ? 'bg-white text-navy-900 shadow-sm'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                <Hammer className="w-4 h-4 text-brand-500" />
                <span>{t.pricing.viewLabour}</span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Tab 1: With Material Estimated Rate List (Low / High / Premium) */}
        {viewMode === 'material' && (
          <div className="max-w-6xl mx-auto space-y-5 animate-fade-slide-up">
            {/* Compact 3-Grade Material Guide Pills */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {materialGradeLegend.map((grade) => (
                <div
                  key={grade.id}
                  className={`p-3.5 rounded-2xl border text-left ${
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

            {/* Mobile Card Rows (Zero Horizontal Overflow / Unclipped Ask Buttons) */}
            <div className="md:hidden space-y-3">
              {itemWiseRateComparison.map((row) => (
                <div
                  key={row.workEn}
                  className="bg-white rounded-2xl p-4 border border-stone-200 shadow-soft space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-navy-900 leading-snug">
                        {lang === 'gu' ? row.workGu : row.workEn}
                      </h3>
                      <span className="text-[11px] text-slate-500">Unit: {row.unit}</span>
                    </div>
                    <a
                      href={createMaterialItemWhatsApp(row)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-700 text-emerald-700 hover:text-white border border-emerald-200 text-xs font-semibold shrink-0 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Ask</span>
                    </a>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-stone-100 text-[11px]">
                    <div className="bg-[#FAF8F5] p-2 rounded-xl">
                      <span className="text-slate-500 block">Low</span>
                      <span className="font-semibold text-navy-900">{row.low}</span>
                    </div>
                    <div className="bg-brand-50/70 p-2 rounded-xl border border-brand-200/60">
                      <span className="text-brand-700 block font-medium">High</span>
                      <span className="font-bold text-brand-800">{row.high}</span>
                    </div>
                    <div className="bg-[#FAF8F5] p-2 rounded-xl">
                      <span className="text-slate-500 block">Premium</span>
                      <span className="font-bold text-navy-900">{row.premium}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Clean Estimated Rate Table */}
            <div className="hidden md:block bg-[#FAF8F5] rounded-3xl border border-stone-200 shadow-soft overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white border-b border-stone-200 text-xs uppercase tracking-wider text-slate-500">
                      <th className="py-4 px-5 font-bold text-navy-900">Work Category</th>
                      <th className="py-4 px-3 font-semibold">Unit</th>
                      <th className="py-4 px-4 font-semibold text-slate-700">Low Material (Est.)</th>
                      <th className="py-4 px-4 font-bold text-brand-700 bg-brand-50/50">High Material (Est.)</th>
                      <th className="py-4 px-4 font-bold text-navy-900">Premium Material (Est.)</th>
                      <th className="py-4 px-4 font-semibold text-right">Ask</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200/70 text-xs sm:text-sm bg-white">
                    {itemWiseRateComparison.map((row) => (
                      <tr key={row.workEn} className="hover:bg-[#FAF8F5] transition-colors">
                        <td className="py-3.5 px-5 font-semibold text-navy-900">
                          {lang === 'gu' ? row.workGu : row.workEn}
                        </td>
                        <td className="py-3.5 px-3 text-slate-500 whitespace-nowrap">{row.unit}</td>
                        <td className="py-3.5 px-4 font-medium text-slate-700 whitespace-nowrap">{row.low}</td>
                        <td className="py-3.5 px-4 font-bold text-brand-700 bg-brand-50/30 whitespace-nowrap">{row.high}</td>
                        <td className="py-3.5 px-4 font-bold text-navy-900 whitespace-nowrap">{row.premium}</td>
                        <td className="py-3.5 px-4 text-right">
                          <a
                            href={createMaterialItemWhatsApp(row)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-700 text-emerald-700 hover:text-white border border-emerald-200 text-[11px] font-semibold transition-colors"
                          >
                            <MessageCircle className="w-3 h-3" />
                            <span>Ask</span>
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-stone-200 text-xs text-slate-700 flex items-start gap-3">
              <Info className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
              <p className="font-medium leading-relaxed">{t.pricing.materialEstimateNote}</p>
            </div>
          </div>
        )}

        {/* Tab 2: Official 21-Item Basic Labour Rate Card (Without Material) */}
        {viewMode === 'labour' && (
          <div className="max-w-5xl mx-auto space-y-4 animate-fade-slide-up">
            <div className="bg-[#FAF8F5] rounded-3xl border border-stone-200 shadow-soft overflow-hidden">
              <div className="px-5 sm:px-6 py-4 bg-white border-b border-stone-200 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-navy-900">
                    {t.pricing.labourCardTitle}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    ફર્નિચર અને કાર્પેન્ટ્રી લેબર રેટ • Material provided by client
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-xs font-bold text-brand-700">
                  21 Standard Rates
                </span>
              </div>

              {/* Mobile Clean Stacked List (390px: zero clipping, full unclipped Ask button) */}
              <div className="md:hidden divide-y divide-stone-200/80 bg-white">
                {officialRateCard.map((item) => (
                  <div
                    key={item.id}
                    className="px-4 py-3.5 flex items-center justify-between gap-3"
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
                        <span>Ask</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-stone-100/80 border-b border-stone-200 text-xs uppercase tracking-wider text-slate-600">
                      <th className="py-3.5 px-4 font-bold text-navy-900 w-12">#</th>
                      <th className="py-3.5 px-4 font-bold text-navy-900">Item Description / વિગત</th>
                      <th className="py-3.5 px-4 font-bold text-brand-700">Labour Rate / દર</th>
                      <th className="py-3.5 px-4 font-semibold text-right">Inquire</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200/70 text-xs sm:text-sm bg-white">
                    {officialRateCard.map((item) => (
                      <tr key={item.id} className="hover:bg-[#FAF8F5] transition-colors">
                        <td className="py-3 px-4 font-semibold text-slate-400">{item.id}</td>
                        <td className="py-3 px-4">
                          <span className="font-semibold text-navy-900">
                            {lang === 'gu' ? item.itemGu : item.itemEn}
                          </span>
                          <span className="text-slate-400 text-xs ml-2">
                            ({lang === 'gu' ? item.itemEn : item.itemGu})
                          </span>
                        </td>
                        <td className="py-3 px-4 font-bold text-brand-700 whitespace-nowrap">
                          {item.rateDisplay}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <a
                            href={createLabourItemWhatsApp(item)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-700 text-emerald-700 hover:text-white border border-emerald-200 text-[11px] font-semibold transition-colors"
                          >
                            <MessageCircle className="w-3 h-3" />
                            <span>Ask</span>
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-brand-50/70 border border-brand-200/80 text-xs text-navy-900 flex items-start gap-3">
              <Info className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-semibold">{t.pricing.labourNote1}</p>
                <p className="text-slate-600">{t.pricing.labourNote2}</p>
              </div>
            </div>
          </div>
        )}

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
    </section>
  );
}
