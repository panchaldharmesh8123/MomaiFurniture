import React from 'react';
import { Armchair, Layers, Lightbulb, Droplets, Grid, Compass, ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import { turnkeyServices, businessInfo } from '../data/turnkeyData';

const iconMap = {
  Armchair,
  Layers,
  Lightbulb,
  Droplets,
  Grid,
  Compass,
};

export default function TurnkeyServicesSection({ t, lang }) {
  return (
    <section id="services" className="py-16 sm:py-20 bg-[#FAF8F5] border-t border-stone-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-10 sm:mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-500 block mb-2.5">
              {t.services.eyebrow}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight">
              {t.services.title}
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              {t.services.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {turnkeyServices.map((service, index) => {
            const Icon = iconMap[service.iconName] || Armchair;
            const title = lang === 'gu' ? service.titleGu : service.titleEn;
            const desc = lang === 'gu' ? service.descGu : service.descEn;
            const waLink = `https://wa.me/${businessInfo.phoneRaw}?text=${encodeURIComponent(
              `Hello Hasmukhbhai (DharmAakar Build & Interiors), I want to inquire about ${service.titleEn} at my home.`
            )}`;

            return (
              <Reveal key={service.id} delay={index * 70}>
                <div className="h-full bg-white rounded-2xl p-6 border border-stone-200/90 shadow-soft hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-brand-50 border border-brand-200/60 flex items-center justify-center text-brand-600 group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-brand-600 p-1 transition-colors"
                        title={`Inquire about ${service.titleEn}`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>

                    <h3 className="font-serif text-xl font-bold text-navy-900 mb-2">
                      {title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      {desc}
                    </p>
                  </div>

                  <div className="pt-4 mt-5 border-t border-stone-100 flex flex-wrap gap-1.5">
                    {(lang === 'gu' && service.highlightsGu ? service.highlightsGu : service.highlights).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-stone-50 border border-stone-200/70 text-[11px] font-medium text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
