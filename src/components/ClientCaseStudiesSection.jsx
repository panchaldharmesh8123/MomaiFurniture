import React, { useState } from 'react';
import {
  Star,
  ArrowRight,
  X,
  MapPin,
  CheckCircle2,
  MessageCircle,
  Mail,
  Phone,
  Maximize2,
  ExternalLink,
} from 'lucide-react';
import Reveal from './Reveal';
import { clientCaseStudies, businessInfo } from '../data/turnkeyData';
import { buildDirectEmailHref, isMobileDevice } from '../utils/contactHelpers';

export default function ClientCaseStudiesSection({ t, lang }) {
  const [selectedClient, setSelectedClient] = useState(null);
  const [activePhoto, setActivePhoto] = useState(null);

  const openClientModal = (client) => {
    setSelectedClient(client);
    setActivePhoto(null);
  };

  const closeClientModal = () => {
    setSelectedClient(null);
    setActivePhoto(null);
  };

  const getWhatsAppSimilarUrl = (client) => {
    const msg = `Hello Hasmukhbhai (DharmAakar Build & Interiors),\n\nI saw the *${client.projectTitleEn}* (${client.location}) on your website and would like to inquire about similar turnkey work for my home.`;
    return `https://wa.me/${businessInfo.phoneRaw}?text=${encodeURIComponent(msg)}`;
  };

  const getEmailSimilarUrl = (client) => {
    const subject = `Inquiry Similar to ${client.clientName}'s ${client.projectTitleEn}`;
    const body = `Hello DharmAakar Build & Interiors,\n\nI saw ${client.clientName}'s review (${client.location}) on your website. I would like to discuss similar work for my home.\n\nMy Name:\nPhone:\nLocation:`;
    return buildDirectEmailHref(subject, body);
  };
  const mobileEmail = isMobileDevice();

  return (
    <section id="projects" className="py-16 sm:py-24 bg-[#FAF8F5] border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Google Business Verification */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-500 block mb-2.5">
                {t.caseStudies.eyebrow}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-navy-900 tracking-tight leading-tight">
                {t.caseStudies.title}
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                {t.caseStudies.subtitle}
              </p>
            </div>

            <a
              href={businessInfo.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-stone-200 shadow-soft hover:border-brand-300 transition-all shrink-0 self-start lg:self-auto"
            >
              <span className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 font-bold text-sm flex items-center justify-center">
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
                    ({businessInfo.googleReviewCount} Reviews)
                  </span>
                </div>
                <span className="text-[11px] text-slate-500 flex items-center gap-1">
                  <span>{t.caseStudies.googleBtn}</span>
                  <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </a>
          </div>
        </Reveal>

        {/* Clickable Client Project & Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {clientCaseStudies.map((client, index) => {
            const title = lang === 'gu' ? client.projectTitleGu : client.projectTitleEn;
            const review = lang === 'gu' ? client.reviewGu : client.reviewEn;

            return (
              <Reveal key={client.id} delay={index * 80}>
                <button
                  type="button"
                  onClick={() => openClientModal(client)}
                  className="w-full text-left bg-white rounded-3xl p-5 sm:p-6 border border-stone-200/90 shadow-soft hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between h-full"
                >
                  <div>
                    {/* Top Row: Thumbnail + Client Info + Google Stars */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-stone-100 shrink-0 relative">
                        <img
                          src={client.coverImage}
                          alt={`${client.clientName} - ${client.projectTitleEn}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <span className="absolute bottom-1.5 right-1.5 bg-white/95 text-navy-900 text-[10px] font-bold px-1.5 py-0.5 rounded-md shadow-sm">
                          {client.photos.length} Photos
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <div className="inline-flex items-center gap-1 text-xs font-bold text-navy-900">
                            <span className="w-4 h-4 rounded-full bg-blue-50 text-blue-600 text-[10px] flex items-center justify-center">
                              G
                            </span>
                            <span>{client.rating}</span>
                            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                          </div>
                          <span className="text-[11px] font-medium text-brand-600 bg-brand-50 px-2.5 py-0.5 rounded-full border border-brand-200/60">
                            {client.tierUsed.split(' ')[0]}
                          </span>
                        </div>

                        <h3 className="font-serif text-lg sm:text-xl font-bold text-navy-900 group-hover:text-brand-600 transition-colors truncate">
                          {client.clientName} — {title}
                        </h3>
                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                          <span>{client.location}</span>
                          <span className="mx-1 text-stone-300">•</span>
                          <span>{client.date}</span>
                        </p>
                      </div>
                    </div>

                    {/* Client Google Review Quote */}
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3 mb-4">
                      "{review}"
                    </p>
                  </div>

                  {/* Bottom Services Tags + View Work CTA */}
                  <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {client.servicesDone.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full bg-stone-50 border border-stone-200/70 text-[11px] font-medium text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 group-hover:text-brand-700 shrink-0">
                      <span>{t.caseStudies.viewWorkLink}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Client Case Study & Photo Inspection Modal */}
      {selectedClient && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/50 backdrop-blur-sm"
          onClick={closeClientModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedClient.clientName} project details`}
            className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-stone-200 flex flex-col animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 py-5 border-b border-stone-200 flex items-start justify-between gap-4 bg-[#FAF8F5]">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white border border-stone-200 text-xs font-bold text-navy-900">
                    <span className="text-blue-600">G</span>
                    <span>{selectedClient.rating}</span>
                    <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                    <span className="text-slate-400 font-normal ml-0.5">Google Review</span>
                  </span>
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-brand-500" />
                    {selectedClient.location}
                  </span>
                  <span className="text-xs font-semibold text-brand-600 bg-brand-50 px-2.5 py-0.5 rounded-full">
                    {selectedClient.tierUsed}
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900">
                  {selectedClient.clientName} —{' '}
                  {lang === 'gu'
                    ? selectedClient.projectTitleGu
                    : selectedClient.projectTitleEn}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeClientModal}
                className="p-2 rounded-full bg-white border border-stone-200 text-slate-500 hover:text-navy-900 hover:bg-stone-100 transition-colors shrink-0"
                aria-label="Close project details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              {/* Review Highlight */}
              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-stone-200/80 text-sm text-slate-700 italic leading-relaxed">
                "{lang === 'gu' ? selectedClient.reviewGu : selectedClient.reviewEn}"
              </div>

              {/* Executed Turnkey Scope Tags + Area Details */}
              <div>
                <h4 className="font-serif text-lg font-bold text-navy-900 mb-3">
                  {t.caseStudies.modalScopeTitle}
                </h4>
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedClient.servicesDone.map((srv) => (
                    <span
                      key={srv}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-xs font-semibold text-brand-800"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-600" />
                      <span>{srv}</span>
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedClient.scopeSummary.map((item) => (
                    <div
                      key={item.area}
                      className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/70"
                    >
                      <div className="text-xs font-bold text-navy-900 mb-1">{item.area}</div>
                      <p className="text-xs text-slate-600 leading-relaxed">{item.work}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Multi-Photo Gallery (or Enlarged Photo View) */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-serif text-lg font-bold text-navy-900">
                    {t.caseStudies.modalPhotosTitle} ({selectedClient.photos.length})
                  </h4>
                  {activePhoto && (
                    <button
                      type="button"
                      onClick={() => setActivePhoto(null)}
                      className="text-xs font-semibold text-brand-600 hover:underline"
                    >
                      ← Back to all {selectedClient.photos.length} photos
                    </button>
                  )}
                </div>

                {activePhoto ? (
                  <div className="rounded-2xl overflow-hidden border border-stone-200 bg-[#FAF8F5] animate-modal-in">
                    <img
                      src={activePhoto.url}
                      alt={activePhoto.caption}
                      className="w-full max-h-[520px] object-contain mx-auto"
                    />
                    <div className="px-4 py-2.5 bg-white text-xs font-medium text-navy-900 border-t border-stone-200">
                      {activePhoto.caption}
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {selectedClient.photos.map((photo) => (
                      <button
                        key={photo.caption}
                        type="button"
                        onClick={() => setActivePhoto(photo)}
                        className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 text-left"
                      >
                        <img
                          src={photo.url}
                          alt={photo.caption}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent flex items-end justify-between p-2.5">
                          <span className="text-white text-[11px] font-medium drop-shadow-sm line-clamp-2">
                            {photo.caption}
                          </span>
                          <span className="w-7 h-7 rounded-full bg-white/90 text-navy-900 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                            <Maximize2 className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer CTAs */}
            <div className="px-6 py-4 bg-[#FAF8F5] border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={getEmailSimilarUrl(selectedClient)}
                  target={mobileEmail ? undefined : '_blank'}
                  rel={mobileEmail ? undefined : 'noopener noreferrer'}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-stone-100 border border-stone-300 text-xs font-semibold text-navy-900 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-brand-500" />
                  <span>{t.caseStudies.modalEmailQuote}</span>
                </a>
                <a
                  href={businessInfo.phoneHref}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-stone-100 border border-stone-300 text-xs font-semibold text-navy-900 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-brand-500" />
                  <span>{t.caseStudies.modalCallQuote}</span>
                </a>
              </div>

              <a
                href={getWhatsAppSimilarUrl(selectedClient)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.caseStudies.modalAskSimilar}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
