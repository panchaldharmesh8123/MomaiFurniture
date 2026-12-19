import React from 'react';

/**
 * Clean architectural monogram logo for DharmAakar Build & Interiors.
 */
export default function BrandLogo({ size = 'md' }) {
  const iconSize = size === 'lg' ? 'w-11 h-11' : 'w-10 h-10';

  return (
    <div className="inline-flex items-center gap-3 group">
      <div
        className={`${iconSize} rounded-xl bg-white border border-stone-200 shadow-sm flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-7"
          aria-hidden="true"
        >
          {/* Architectural roof & frame */}
          <path
            d="M6 16.5L20 6L34 16.5"
            stroke="#9C6F44"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 16.5V32H30.5V16.5"
            stroke="#182946"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Clean DA Monogram */}
          <path
            d="M14.5 27V19.5H17C19.2 19.5 20.5 20.9 20.5 23.25C20.5 25.6 19.2 27 17 27H14.5Z"
            stroke="#182946"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M22.2 27L24.8 19.5L27.4 27M23 24.8H26.6"
            stroke="#9C6F44"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="leading-tight">
        <span className="font-serif font-bold text-lg sm:text-xl text-navy-900 tracking-tight block">
          DharmAakar{' '}
          <span className="sr-only">Build &amp; Interiors</span>
        </span>
        <span
          aria-hidden="true"
          className="text-[10px] font-semibold tracking-[0.16em] uppercase text-brand-500 block mt-0.5"
        >
          Build &amp; Interiors
        </span>
      </div>
    </div>
  );
}
