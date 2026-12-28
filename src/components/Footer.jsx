import React from 'react';
import { ArrowUp, Star, Instagram, Facebook } from 'lucide-react';
import { businessInfo } from '../data/turnkeyData';
import { buildDirectEmailHref } from '../utils/contactHelpers';
import BrandLogo from './BrandLogo';

export default function Footer({ t, lang }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#FAF8F5] border-t border-stone-200 pt-12 pb-20 md:pb-10 text-xs text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-stone-200">
          <div className="md:col-span-5 space-y-3">
            <div className="space-y-1">
              <BrandLogo size="lg" />
              <span className="text-xs text-slate-600 font-medium block pt-1">
                {businessInfo.founder} • {lang === 'gu' ? '૨૦૦૧ થી' : businessInfo.since}
              </span>
            </div>
            <p className="text-slate-500 leading-relaxed max-w-sm">
              {t.footer.desc}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={businessInfo.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-brand-600"
              >
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span>
                  {businessInfo.googleRating} ★ Google Business ({businessInfo.googleReviewCount}{' '}
                  {t.footer.reviewsSuffix})
                </span>
              </a>

              <div className="inline-flex items-center gap-2">
                <a
                  href={businessInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="p-1.5 rounded-lg bg-white border border-stone-200 text-navy-900 hover:border-brand-300 hover:text-brand-600 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
                <a
                  href={businessInfo.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="p-1.5 rounded-lg bg-white border border-stone-200 text-navy-900 hover:border-brand-300 hover:text-brand-600 transition-colors"
                >
                  <Facebook className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2">
            <h4 className="font-bold text-navy-900 uppercase tracking-wider text-[11px]">
              {t.footer.navHeading}
            </h4>
            <ul className="space-y-1.5">
              <li><a href="#services" className="hover:text-navy-900">{t.nav.services}</a></li>
              <li><a href="#pricing" className="hover:text-navy-900">{t.nav.pricing}</a></li>
              <li><a href="#projects" className="hover:text-navy-900">{t.nav.projects}</a></li>
              <li><a href="#reviews" className="hover:text-navy-900">{t.nav.reviews}</a></li>
              <li><a href="#contact" className="hover:text-navy-900">{t.nav.contact}</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2">
            <h4 className="font-bold text-navy-900 uppercase tracking-wider text-[11px]">
              {t.footer.contactHeading}
            </h4>
            <p className="font-semibold text-navy-900">{businessInfo.brandName}</p>
            <p>{lang === 'gu' ? businessInfo.addressGu : businessInfo.addressEn}</p>
            <p>
              {t.footer.phonePrefix}{' '}
              <a
                href={businessInfo.phoneHref}
                className="font-semibold text-navy-900 hover:text-brand-600"
              >
                {businessInfo.phone}
              </a>{' '}
              <span className="text-slate-500">({businessInfo.phoneLocal})</span>
            </p>
            <p>
              {t.footer.emailPrefix}{' '}
              <a
                href={buildDirectEmailHref(
                  'Inquiry — DharmAakar Build & Interiors',
                  'Hello DharmAakar Build & Interiors Team,\n\nI would like to inquire about furniture or interior work.'
                )}
                className="font-medium text-navy-900 hover:text-brand-600"
              >
                {businessInfo.email}
              </a>
            </p>
            <p className="text-slate-500 pt-1">
              <strong className="text-navy-900">{t.footer.paymentsPrefix}</strong>{' '}
              {lang === 'gu' ? businessInfo.paymentMethodsGu : businessInfo.paymentMethodsEn}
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
            <span>{t.footer.topBtn}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
