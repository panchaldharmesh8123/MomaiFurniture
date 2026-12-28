import React, { useEffect, useState } from 'react';
import { Layers, FolderKanban, BadgeIndianRupee, MessageCircle, Phone } from 'lucide-react';
import { businessInfo } from '../data/turnkeyData';

export default function MobileBottomNav({ t }) {
  const [hasNetlifyBadge, setHasNetlifyBadge] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const checkBadge = () => {
      setHasNetlifyBadge(Boolean(document.getElementById('nl-badge-frame')));
    };

    checkBadge();
    const observer = new MutationObserver(checkBadge);
    observer.observe(document.body, { childList: true, subtree: false });
    const timer = setTimeout(checkBadge, 2500);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const updateActive = () => {
      if (window.scrollY < 100) {
        setActiveSection('home');
        return;
      }
      const ids = ['home', 'services', 'pricing', 'projects', 'reviews', 'contact'];
      let current = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };
    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  const whatsappUrl = `https://wa.me/${businessInfo.phoneRaw}?text=${encodeURIComponent(
    'Hello Hasmukhbhai (DharmAakar Build & Interiors), I would like to inquire about furniture or interior work.'
  )}`;

  return (
    <div
      className={`md:hidden fixed z-40 bg-white/95 backdrop-blur-md border-stone-200 px-2 py-1.5 shadow-soft-lg transition-all duration-200 ${
        hasNetlifyBadge
          ? 'bottom-[66px] left-2 right-2 rounded-2xl border'
          : 'bottom-0 left-0 right-0 border-t'
      }`}
    >
      <div className="grid grid-cols-5 gap-1 text-center">
        <a
          href="#services"
          className={`flex flex-col items-center justify-center py-1 transition-colors ${
            activeSection === 'services'
              ? 'text-brand-600 font-semibold'
              : 'text-slate-600 hover:text-navy-900 font-medium'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span className="text-[10px] mt-0.5">{t.nav.services}</span>
        </a>

        <a
          href="#pricing"
          className={`flex flex-col items-center justify-center py-1 transition-colors ${
            activeSection === 'pricing'
              ? 'text-brand-600 font-semibold'
              : 'text-slate-600 hover:text-navy-900 font-medium'
          }`}
        >
          <BadgeIndianRupee className="w-4 h-4" />
          <span className="text-[10px] mt-0.5">{t.nav.pricing}</span>
        </a>

        <a
          href="#projects"
          className={`flex flex-col items-center justify-center py-1 transition-colors ${
            activeSection === 'projects'
              ? 'text-brand-600 font-semibold'
              : 'text-slate-600 hover:text-navy-900 font-medium'
          }`}
        >
          <FolderKanban className="w-4 h-4" />
          <span className="text-[10px] mt-0.5">{t.nav.projects}</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1 text-emerald-700 font-semibold"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="text-[10px] mt-0.5">WhatsApp</span>
        </a>

        <a
          href={businessInfo.phoneHref}
          className="flex flex-col items-center justify-center py-1 text-navy-900 font-medium"
        >
          <Phone className="w-4 h-4" />
          <span className="text-[10px] mt-0.5">{t.nav.call}</span>
        </a>
      </div>
    </div>
  );
}
