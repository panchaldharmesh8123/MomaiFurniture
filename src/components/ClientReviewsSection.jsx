import React, { useState } from 'react';
import { Star, ExternalLink, Pause, Play } from 'lucide-react';
import Reveal from './Reveal';
import { clientStarReviews, businessInfo } from '../data/turnkeyData';

export default function ClientReviewsSection({ t }) {
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate list once so translate3d(-50%, 0, 0) loops seamlessly without any jump
  const marqueeItems = [...clientStarReviews, ...clientStarReviews];

  return (
    <section id="reviews" className="py-14 sm:py-20 bg-white border-t border-stone-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-500 block mb-2">
                {t.starReviews.eyebrow}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight leading-tight">
                {t.starReviews.title}
              </h2>
              <p className="mt-2.5 text-slate-600 text-sm sm:text-base leading-relaxed">
                {t.starReviews.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FAF8F5] hover:bg-stone-100 border border-stone-200 text-xs font-semibold text-navy-900 transition-colors"
                aria-label={isPaused ? 'Resume auto slide' : 'Pause auto slide'}
              >
                {isPaused ? <Play className="w-3.5 h-3.5 text-brand-600" /> : <Pause className="w-3.5 h-3.5 text-brand-600" />}
                <span>{isPaused ? t.starReviews.playLabel : t.starReviews.pauseLabel}</span>
              </button>

              <a
                href={businessInfo.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#FAF8F5] border border-stone-200 shadow-soft hover:border-brand-300 transition-all"
              >
                <span className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 font-bold text-sm flex items-center justify-center shrink-0">
                  G
                </span>
                <div className="text-left">
                  <div className="flex items-center gap-1 text-xs font-bold text-navy-900">
                    <span>{businessInfo.googleRating}</span>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-amber-500 fill-amber-500" />
                      ))}
                    </div>
                    <span className="text-slate-400 font-normal">
                      ({businessInfo.googleReviewCount} {t.starReviews.reviewsWord})
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500 flex items-center gap-1">
                    <span>{t.starReviews.googleBtn}</span>
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </a>
            </div>
          </div>
        </Reveal>

        {/* Horizontal Auto-Sliding Star Rating Strip */}
        <div className="relative overflow-hidden py-2">
          {/* Soft edge fade gradients */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-16 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-16 bg-gradient-to-l from-white to-transparent z-10" />

          <div
            className={`animate-marquee-slide ${isPaused ? 'is-paused' : ''}`}
            aria-label="Client star ratings auto-sliding strip"
          >
            {marqueeItems.map((rev, idx) => {
              const initial = rev.clientName.trim().charAt(0).toUpperCase();
              return (
                <div key={`${rev.id}-${idx}`} className="pr-4 shrink-0">
                  <div className="w-[235px] sm:w-[265px] rounded-2xl bg-[#FAF8F5] border border-stone-200/90 px-4 py-4 shadow-soft hover:border-brand-300 transition-colors flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-brand-100 border border-brand-200 text-brand-700 font-serif font-bold text-lg flex items-center justify-center shrink-0">
                      {initial}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="font-serif text-base font-bold text-navy-900 truncate">
                        {rev.clientName}
                      </div>

                      <div className="flex items-center gap-1.5 mt-1">
                        <div className="flex items-center gap-0.5" aria-label={`${rev.stars} out of 5 stars`}>
                          {[...Array(rev.stars)].map((_, sIdx) => (
                            <Star
                              key={sIdx}
                              className="w-3.5 h-3.5 text-amber-500 fill-amber-500"
                            />
                          ))}
                        </div>
                        <span className="text-xs font-bold text-navy-900">{rev.rating}</span>
                      </div>

                      <div className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-500">
                        <span className="w-3.5 h-3.5 rounded-full bg-blue-50 text-blue-600 font-bold text-[9px] flex items-center justify-center">
                          G
                        </span>
                        <span>{t.starReviews.googleSource}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
