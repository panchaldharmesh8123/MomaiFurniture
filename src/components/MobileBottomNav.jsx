import React from 'react';
import { Home, Camera, Building, Calculator, MessageCircle, Phone } from 'lucide-react';

export default function MobileBottomNav({ t }) {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-1.5 shadow-lg">
      <div className="grid grid-cols-5 gap-1 text-center">
        <a
          href="#home"
          className="flex flex-col items-center justify-center py-1 text-brand-700 font-bold"
        >
          <Home className="w-4 h-4" />
          <span className="text-[10px] mt-0.5">{t.nav.home}</span>
        </a>

        <a
          href="#work"
          className="flex flex-col items-center justify-center py-1 text-slate-600 hover:text-slate-900"
        >
          <Camera className="w-4 h-4" />
          <span className="text-[10px] mt-0.5 font-medium">Work</span>
        </a>

        <a
          href="#packages"
          className="flex flex-col items-center justify-center py-1 text-brand-600 font-bold"
        >
          <Building className="w-4 h-4" />
          <span className="text-[10px] mt-0.5">1-2-3 BHK</span>
        </a>

        <a
          href="https://wa.me/919879661139"
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center py-1 text-emerald-600 font-medium"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="text-[10px] mt-0.5">WhatsApp</span>
        </a>

        <a
          href="tel:+919879661139"
          className="flex flex-col items-center justify-center py-1 text-slate-600 hover:text-slate-900"
        >
          <Phone className="w-4 h-4" />
          <span className="text-[10px] mt-0.5 font-medium">Call</span>
        </a>
      </div>
    </div>
  );
}
