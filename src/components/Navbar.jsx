import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X } from 'lucide-react';
import { businessInfo } from '../data/turnkeyData';
import BrandLogo from './BrandLogo';

export default function Navbar({ lang, setLang, t }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const updateActive = () => {
      setIsScrolled(window.scrollY > 18);

      if (window.scrollY < 100) {
        setActiveSection('home');
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveSection('contact');
        return;
      }

      const ids = ['home', 'services', 'pricing', 'projects', 'reviews', 'contact'];
      let current = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('hashchange', updateActive);
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('hashchange', updateActive);
    };
  }, []);

  const navLinks = [
    { id: 'services', href: '#services', label: t.nav.services },
    { id: 'pricing', href: '#pricing', label: t.nav.pricing },
    { id: 'projects', href: '#projects', label: t.nav.projects },
    { id: 'reviews', href: '#reviews', label: t.nav.reviews },
    { id: 'contact', href: '#contact', label: t.nav.contact },
  ];

  const whatsappUrl = `https://wa.me/${businessInfo.phoneRaw}?text=${encodeURIComponent(
    'Hello Hasmukhbhai (DharmAakar Build & Interiors), I would like a quote for furniture / interior work (With Material or Labour-Only).'
  )}`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-soft py-2.5'
          : 'bg-[#FAF8F5]/90 backdrop-blur-sm border-b border-stone-200/70 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a href="#home" className="shrink-0" aria-label="DharmAakar Build & Interiors Home">
          <BrandLogo />
        </a>

        {/* Clean Center Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.label}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'text-navy-900 bg-stone-200/70 font-semibold'
                    : 'text-slate-600 hover:text-navy-900 hover:bg-stone-100'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'gu' : 'en')}
            className="px-3 py-1.5 rounded-full border border-stone-200 bg-white hover:bg-stone-100 text-xs font-semibold text-navy-900 transition-colors"
            title="Switch Language"
          >
            <span className={lang === 'en' ? 'text-navy-900 font-bold' : 'text-slate-400'}>EN</span>
            <span className="mx-1.5 text-stone-300">|</span>
            <span className={lang === 'gu' ? 'text-navy-900 font-bold' : 'text-slate-400'}>GU</span>
          </button>

          <a
            href={businessInfo.phoneHref}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-navy-900 hover:bg-stone-100 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-brand-500" />
            <span>{businessInfo.phone}</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold shadow-sm hover:shadow transition-all"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>{t.nav.whatsappQuote}</span>
          </a>
        </div>

        {/* Mobile & Tablet Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'gu' : 'en')}
            className="md:hidden px-2.5 py-1.5 rounded-lg border border-stone-200 bg-white text-[11px] font-bold text-navy-900"
          >
            {lang === 'en' ? 'GU' : 'EN'}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-navy-900 hover:bg-stone-100 transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-stone-200 px-4 py-4 space-y-1.5 shadow-soft-lg animate-modal-in">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-navy-900 hover:bg-stone-100 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 grid grid-cols-2 md:hidden gap-2.5 border-t border-stone-100">
            <a
              href={businessInfo.phoneHref}
              className="py-2.5 rounded-xl border border-stone-200 text-navy-900 text-xs font-semibold flex items-center justify-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-brand-500" />
              <span>{businessInfo.phone}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{t.nav.whatsappQuote}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
