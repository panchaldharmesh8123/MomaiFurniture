import React from 'react';
import { ArrowUp, Star } from 'lucide-react';
import { businessInfo } from '../data/turnkeyData';
import { buildDirectEmailHref, isMobileDevice } from '../utils/contactHelpers';

export default function Footer({ t, lang }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#FAF8F5] border-t border-stone-200 pt-12 pb-24 md:pb-10 text-xs text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-stone-200">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Momai Furniture Logo"
                className="h-11 w-auto object-contain"
              />
              <div>
                <span className="font-serif font-bold text-lg text-navy-900 block leading-none">
                  {businessInfo.brandName}
                </span>
                <span className="text-[11px] text-brand-600 font-medium block mt-1">
                  {businessInfo.founder}
                </span>
              </div>
            </div>
            <p className="text-slate-500 leading-relaxed max-w-sm">
              {t.footer.desc}
            </p>
            <a
              href={businessInfo.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-brand-600"
            >
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>
                {businessInfo.googleRating} ★ Google Business ({businessInfo.googleReviewCount} Reviews)
              </span>
            </a>
          </div>

          <div className="md:col-span-3 space-y-2">
            <h4 className="font-bold text-navy-900 uppercase tracking-wider text-[11px]">
              Navigation
            </h4>
            <ul className="space-y-1.5">
              <li><a href="#services" className="hover:text-navy-900">{t.nav.services}</a></li>
              <li><a href="#pricing" className="hover:text-navy-900">{t.nav.pricing}</a></li>
              <li><a href="#projects" className="hover:text-navy-900">{t.nav.projects}</a></li>
              <li><a href="#contact" className="hover:text-navy-900">{t.nav.contact}</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2">
            <h4 className="font-bold text-navy-900 uppercase tracking-wider text-[11px]">
              Contact &amp; Studio
            </h4>
            <p>{lang === 'gu' ? businessInfo.addressGu : businessInfo.addressEn}</p>
            <p>
              Phone:{' '}
              <a
                href={businessInfo.phoneHref}
                className="font-semibold text-navy-900 hover:text-brand-600"
              >
                {businessInfo.phone}
              </a>
            </p>
            <p>
              Email:{' '}
              <a
                href={buildDirectEmailHref('Inquiry — Momai Furniture', 'Hello Momai Furniture Team,\n\nI would like to inquire about furniture or interior work.')}
                target={isMobileDevice() ? undefined : '_blank'}
                rel={isMobileDevice() ? undefined : 'noopener noreferrer'}
                className="font-medium text-navy-900 hover:text-brand-600"
              >
                {businessInfo.email}
              </a>
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} {businessInfo.brandName}. {t.footer.rights}
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 text-navy-900 font-semibold hover:text-brand-600 transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
