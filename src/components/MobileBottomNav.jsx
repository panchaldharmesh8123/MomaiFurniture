import React from 'react';
import { Layers, FolderKanban, BadgeIndianRupee, MessageCircle, Phone } from 'lucide-react';
import { businessInfo } from '../data/turnkeyData';

export default function MobileBottomNav({ t }) {
  const whatsappUrl = `https://wa.me/${businessInfo.phoneRaw}?text=${encodeURIComponent(
    'Hello Hasmukhbhai (DharmAakar Build & Interiors), I would like to inquire about furniture or interior work.'
  )}`;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 px-2 py-1.5 shadow-soft-lg">
      <div className="grid grid-cols-5 gap-1 text-center">
        <a
          href="#services"
          className="flex flex-col items-center justify-center py-1 text-slate-600 hover:text-navy-900"
        >
          <Layers className="w-4 h-4" />
          <span className="text-[10px] mt-0.5 font-medium">{t.nav.services}</span>
        </a>

        <a
          href="#projects"
          className="flex flex-col items-center justify-center py-1 text-slate-600 hover:text-navy-900"
        >
          <FolderKanban className="w-4 h-4" />
          <span className="text-[10px] mt-0.5 font-medium">{t.nav.projects}</span>
        </a>

        <a
          href="#pricing"
          className="flex flex-col items-center justify-center py-1 text-brand-600 font-semibold"
        >
          <BadgeIndianRupee className="w-4 h-4" />
          <span className="text-[10px] mt-0.5">{t.nav.pricing}</span>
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
