import React from "react";
import { Hammer, CheckCircle2 } from "lucide-react";
import { specialHighlights } from "../data/rateCardData";

export default function AboutSection({ t, lang }) {
  return (
    <section
      id="about"
      className="py-14 bg-surface-100 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 border border-brand-300 text-brand-800 text-xs font-semibold">
              <Hammer className="w-3.5 h-3.5 text-brand-600" />
              <span>Ahmedabad Master Craftsman</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
              {lang === "gu"
                ? "શ્રી પંચાલ હસમુખભાઈ ડી. - મોમાઈ ફર્નિચર"
                : "Panchal Hasmukhbhai D. - Momai Furniture"}
            </h2>

            <p className="text-slate-600 text-sm leading-relaxed">
              {lang === "gu"
                ? "૨૫+ વર્ષના અનુભવ સાથે મોમાઈ ફર્નિચર અમદાવાદ અને સમગ્ર ગુજરાતમાં રહેણાંક અને વ્યાવસાયિક ફર્નિચર કામ માટે વિશ્વાસપાત્ર નામ છે. અમારી ૧૦+ અનુભવી કારીગરોની ટીમ ગ્રાહકના સંતોષ અને ઉત્તમ ફિનિશિંગ માટે કટિબદ્ધ છે."
                : "With over 25+ years of master carpentry experience, Momai Furniture is a trusted interior & carpentry specialist in Ahmedabad. Supported by a team of 10+ seasoned woodworkers, we deliver punctual, high-precision furniture execution."}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {specialHighlights.map((hl, idx) => (
                <div
                  key={idx}
                  className="bg-white p-3 rounded-xl border border-slate-200 shadow-soft"
                >
                  <div className="font-bold text-xs text-slate-900 flex items-center gap-1.5 mb-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>{lang === "gu" ? hl.titleGu : hl.titleEn}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    {lang === "gu" ? hl.descGu : hl.descEn}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-soft-lg space-y-3">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100">
                <img
                  src="/logo.png"
                  alt="Momai Furniture Workshop"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="font-bold text-slate-900 text-sm">
                    10+ Team
                  </div>
                  <div className="text-[10px] text-slate-500">
                    Expert Craftsmen
                  </div>
                </div>
                <div className="p-2 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="font-bold text-slate-900 text-sm">
                    2D / 3D
                  </div>
                  <div className="text-[10px] text-slate-500">
                    Plan Precision
                  </div>
                </div>
                <div className="p-2 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="font-bold text-slate-900 text-sm">100%</div>
                  <div className="text-[10px] text-slate-500">
                    Site Specialist
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
