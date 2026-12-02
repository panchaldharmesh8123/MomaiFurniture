import React, { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import beforeImage from "../assets/before.png";
import afterImage from "../assets/after.png";

export default function BeforeAfterSlider({ lang }) {
  const [sliderPos, setSliderPos] = useState(50);

  const handleSliderMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pos = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(pos);
  };

  const handleTouchMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const touch = e.touches[0];
    const x = touch.clientX - rect.left;
    const pos = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(pos);
  };

  return (
    <section className="py-14 bg-white border-b border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 border border-brand-300 text-brand-800 text-xs font-semibold mb-3">
            <ArrowLeftRight className="w-3.5 h-3.5 text-brand-600" />
            <span>Transformation Showcase</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            {lang === "gu"
              ? "વર્કશોપ કારીગરી થી લક્ઝરી ઘરનું નિર્માણ"
              : "From Raw Carpentry to Finished Luxury"}
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            {lang === "gu"
              ? "સ્લાઇડરને ડાબે-જમણે ખેંચીને જુઓ કાચું લાકડું કેવી રીતે આલીશાન ઇન્ટિરિયરમાં ફેરવાય છે."
              : "Drag the slider to compare raw teak workshop craftsmanship vs installed luxury."}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div
            className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-soft-lg border border-slate-200 cursor-ew-resize select-none"
            onMouseMove={handleSliderMove}
            onTouchMove={handleTouchMove}
          >
            <img
              src={afterImage}
              alt="Finished Luxury Interior"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-emerald-600/90 text-white text-xs font-bold px-3 py-1 rounded-lg backdrop-blur-sm shadow-sm">
              {lang === "gu"
                ? "પૂર્ણ થયેલ ઇન્ટિરિયર (After)"
                : "Finished Luxury Interior (After)"}
            </div>

            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: sliderPos + "%" }}
            >
              <img
                src={beforeImage}
                alt="Raw Workshop Carpentry"
                className="absolute inset-0 w-full h-full object-cover max-w-none"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div className="absolute top-4 left-4 bg-slate-900/90 text-white text-xs font-bold px-3 py-1 rounded-lg backdrop-blur-sm shadow-sm">
                {lang === "gu"
                  ? "વર્કશોપ કામ (Before)"
                  : "Raw Workshop Carpentry (Before)"}
              </div>
            </div>

            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl z-20"
              style={{ left: sliderPos + "%" }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-brand-600 text-white flex items-center justify-center shadow-lg border-2 border-white cursor-pointer">
                <ArrowLeftRight className="w-4 h-4 font-bold" />
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-slate-500 mt-3">
            👆{" "}
            {lang === "gu"
              ? "સ્લાઇડરને ડાબે-જમણે ખેંચીને જુઓ"
              : "Drag slider left & right to compare transformation"}
          </p>
        </div>
      </div>
    </section>
  );
}
