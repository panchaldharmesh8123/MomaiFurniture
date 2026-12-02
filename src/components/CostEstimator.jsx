import React, { useState } from "react";
import { Calculator, Send } from "lucide-react";
import { officialRateCard } from "../data/rateCardData";

export default function CostEstimator({ t, lang }) {
  const [selectedItemId, setSelectedItemId] = useState(1);
  const [quantity, setQuantity] = useState(80);
  const [includeMaterial, setIncludeMaterial] = useState(true);

  const selectedItem =
    officialRateCard.find((i) => i.id === Number(selectedItemId)) ||
    officialRateCard[0];

  const materialCostPerUnit = {
    "Sq.ft": 1000,
    Pc: 32000,
    Rft: 1100,
  };

  const labourTotal = selectedItem.rate * quantity;
  const materialTotal = includeMaterial
    ? (materialCostPerUnit[selectedItem.unit] || 800) * quantity
    : 0;
  const grandTotal = labourTotal + materialTotal;

  const handleWhatsAppQuote = () => {
    const itemName = lang === "gu" ? selectedItem.itemGu : selectedItem.itemEn;
    const msg =
      "Hello Hasmukhbhai (Momai Furniture) 🙏,\n\nI calculated a carpentry estimate on your website:\n📌 Item: #" +
      selectedItem.id +
      " " +
      itemName +
      "\n📏 Scope / Quantity: " +
      quantity +
      " " +
      selectedItem.unit +
      "\n💰 Labour Rate: " +
      selectedItem.rateDisplay +
      "\n💵 Estimated Labour Total: ₹" +
      labourTotal.toLocaleString("en-IN") +
      (includeMaterial
        ? "\n📦 Estimated Material + Labour Total: ₹" +
          grandTotal.toLocaleString("en-IN")
        : "") +
      "\n\nPlease let me know when we can arrange a free measurement visit in Ahmedabad.";
    window.open(
      "https://wa.me/919879661139?text=" + encodeURIComponent(msg),
      "_blank",
    );
  };

  return (
    <section
      id="estimator"
      className="py-14 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold mb-3">
            <Calculator className="w-4 h-4 text-blue-600" />
            <span>Instant Calculator</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            {t.estimator.title}
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            {t.estimator.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
              <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                {t.estimator.step1} (21 Official Items)
              </label>
              <select
                value={selectedItemId}
                onChange={(e) => {
                  const id = Number(e.target.value);
                  setSelectedItemId(id);
                  const item = officialRateCard.find((i) => i.id === id);
                  if (item?.unit === "Pc") setQuantity(1);
                  else if (item?.unit === "Rft") setQuantity(15);
                  else setQuantity(80);
                }}
                className="w-full p-3 rounded-xl bg-white border border-slate-300 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-blue-500"
              >
                {officialRateCard.map((item) => (
                  <option key={item.id} value={item.id}>
                    #{item.id} - {lang === "gu" ? item.itemGu : item.itemEn} (
                    {item.rateDisplay})
                  </option>
                ))}
              </select>
            </div>

            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  {t.estimator.step2}
                </label>
                <span className="text-sm font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200">
                  {quantity} {selectedItem.unit}
                </span>
              </div>
              <input
                type="range"
                min={selectedItem.unit === "Pc" ? 1 : 5}
                max={selectedItem.unit === "Pc" ? 10 : 300}
                step={selectedItem.unit === "Pc" ? 1 : 5}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeMaterial}
                  onChange={(e) => setIncludeMaterial(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                <div className="text-xs">
                  <span className="font-bold text-slate-900 block">
                    Include Raw Material Estimate (પ્લાયવુડ + લેમિનેટ +
                    હાર્ડવેર)
                  </span>
                  <span className="text-slate-500">
                    Uncheck to calculate pure labour cost only.
                  </span>
                </div>
              </label>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-soft-lg border border-slate-800 space-y-4">
              <div className="border-b border-slate-800 pb-3">
                <span className="text-[11px] text-blue-400 uppercase tracking-widest font-bold">
                  Calculation Summary
                </span>
                <h3 className="font-serif text-lg font-bold text-white mt-1">
                  {lang === "gu" ? selectedItem.itemGu : selectedItem.itemEn}
                </h3>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Labour Rate per {selectedItem.unit}:</span>
                  <span className="font-bold text-white">
                    {selectedItem.rateDisplay}
                  </span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Calculated Scope:</span>
                  <span className="font-bold text-white">
                    {quantity} {selectedItem.unit}
                  </span>
                </div>
                <div className="flex justify-between text-blue-300 pt-2 border-t border-slate-800">
                  <span className="font-semibold">Labour Total (મજૂરી):</span>
                  <span className="font-serif text-lg font-bold text-blue-400">
                    ₹{labourTotal.toLocaleString("en-IN")}
                  </span>
                </div>
                {includeMaterial && (
                  <div className="flex justify-between text-emerald-300 pt-1">
                    <span className="font-semibold">
                      Grand Total (Material + Labour):
                    </span>
                    <span className="font-serif text-xl font-black text-emerald-400">
                      ₹{grandTotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                )}
              </div>

              <button
                onClick={handleWhatsAppQuote}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{t.estimator.sendQuoteBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
