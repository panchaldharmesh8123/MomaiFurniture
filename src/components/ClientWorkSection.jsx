import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Mail,
  Phone,
  Camera,
  ArrowRight,
  Star,
  Quote,
} from 'lucide-react';
import Reveal from './Reveal';
import { clientWorkGalleries, businessInfo } from '../data/turnkeyData';
import { buildDirectEmailHref } from '../utils/contactHelpers';

export default function ClientWorkSection({ t, lang }) {
  const [selectedClient, setSelectedClient] = useState(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);

  const openClientPopup = (client) => {
    setSelectedClient(client);
    setActivePhotoIndex(null);
  };

  const closeClientPopup = () => {
    setSelectedClient(null);
    setActivePhotoIndex(null);
  };

  useEffect(() => {
    if (!selectedClient) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (activePhotoIndex !== null) {
          setActivePhotoIndex(null);
        } else {
          closeClientPopup();
        }
      } else if (activePhotoIndex !== null && e.key === 'ArrowRight') {
        setActivePhotoIndex((prev) => (prev + 1) % selectedClient.photos.length);
      } else if (activePhotoIndex !== null && e.key === 'ArrowLeft') {
        setActivePhotoIndex((prev) =>
          prev === 0 ? selectedClient.photos.length - 1 : prev - 1
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedClient, activePhotoIndex]);

  const getWhatsAppUrl = (client, photoCaption) => {
    const detail = photoCaption ? ` (${photoCaption})` : '';
    const msg = `Hello Hasmukhbhai (DharmAakar Build & Interiors),\n\nI saw the site work photos for *${client.clientName}*${detail} on your website and would like a quote for similar work at my home.`;
    return `https://wa.me/${businessInfo.phoneRaw}?text=${encodeURIComponent(msg)}`;
  };

  const getEmailUrl = (client) => {
    return buildDirectEmailHref(
      `Work Inquiry Similar to ${client.clientName}'s Home`,
      `Hello DharmAakar Build & Interiors,\n\nI saw ${client.clientName}'s work photos on your website and would like a quote for similar work.\n\nMy Name:\nPhone:\nLocation:`
    );
  };

  // Use a balanced 2-column centered layout when 2 clients exist, and 3-column for 3+
  const gridColsClass =
    clientWorkGalleries.length === 2
      ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-6'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5';

  return (
    <section id="projects" className="py-14 sm:py-20 bg-[#FAF8F5] border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-500 block mb-2">
              {t.clientWork.eyebrow}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight leading-tight">
              {t.clientWork.title}
            </h2>
            <p className="mt-2.5 text-slate-600 text-sm sm:text-base leading-relaxed">
              {t.clientWork.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Compact Clickable Client Cards */}
        <div className={`grid ${gridColsClass}`}>
          {clientWorkGalleries.map((client, idx) => {
            const hasReview = Boolean(client.reviewEn || client.reviewGu);
            const displayLocation =
              lang === 'gu' && client.locationGu ? client.locationGu : client.location;

            return (
              <Reveal key={client.id} delay={idx * 70}>
                <button
                  type="button"
                  onClick={() => openClientPopup(client)}
                  className="w-full h-full text-left bg-white rounded-3xl overflow-hidden border border-stone-200/90 shadow-soft hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
                >
                  {/* Compact Cover Thumbnail */}
                  <div className="relative aspect-[16/10] w-full bg-stone-100 overflow-hidden">
                    <img
                      src={client.coverImage || client.photos[0]?.url}
                      alt={`${client.clientName} site work`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 bg-white/95 backdrop-blur-sm text-navy-900 text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
                      <Camera className="w-3.5 h-3.5 text-brand-600" />
                      <span>
                        {client.photos.length} {t.clientWork.photosLabel}
                      </span>
                    </span>
                  </div>

                  {/* Clean Stacked Client Name + Bottom CTA Row (No cramped 3-line wrapping) */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
                    <div>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-navy-900 group-hover:text-brand-600 transition-colors leading-snug">
                        {client.clientName}
                      </h3>
                      {displayLocation && (
                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                          <MapPin className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                          <span>{displayLocation}</span>
                        </p>
                      )}
                    </div>

                    <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                      {hasReview && client.rating ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-navy-900">
                          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                          <span>{client.rating}</span>
                        </span>
                      ) : (
                        <span className="text-xs text-slate-500 font-medium">
                          {client.photos.length} {t.clientWork.photosLabel}
                        </span>
                      )}

                      <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 group-hover:text-brand-700 bg-brand-50 px-3 py-1.5 rounded-full border border-brand-200/70">
                        <span>
                          {hasReview
                            ? t.clientWork.viewPhotosReviewBtn
                            : t.clientWork.viewPhotosBtn}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Client Photos & Review Popup Modal */}
      {selectedClient && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-navy-950/65 backdrop-blur-sm"
          onClick={closeClientPopup}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedClient.clientName} work photos and review`}
            className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-stone-200 flex flex-col animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Popup Header */}
            <div className="px-5 sm:px-6 py-4 border-b border-stone-200 flex items-center justify-between gap-4 bg-[#FAF8F5]">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-0.5">
                  {(selectedClient.location || selectedClient.locationGu) && (
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-500" />
                      {lang === 'gu' && selectedClient.locationGu
                        ? selectedClient.locationGu
                        : selectedClient.location}
                    </span>
                  )}
                  <span className="text-xs font-semibold text-brand-700 bg-brand-50 px-2.5 py-0.5 rounded-full border border-brand-200/70">
                    {selectedClient.photos.length} {t.clientWork.photosLabel}
                  </span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-navy-900 truncate">
                  {selectedClient.clientName}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeClientPopup}
                className="p-2 rounded-full bg-white border border-stone-200 text-slate-500 hover:text-navy-900 hover:bg-stone-100 transition-colors shrink-0"
                aria-label="Close popup"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Popup Scrollable Body: Photos First, Client Review at Last */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-serif text-lg font-bold text-navy-900">
                    {t.clientWork.modalPhotosTitle} ({selectedClient.photos.length})
                  </h4>
                  {activePhotoIndex !== null && (
                    <button
                      type="button"
                      onClick={() => setActivePhotoIndex(null)}
                      className="text-xs font-semibold text-brand-600 hover:underline"
                    >
                      {t.clientWork.backToAllPrefix} {selectedClient.photos.length}{' '}
                      {t.clientWork.photosWord}
                    </button>
                  )}
                </div>

                {activePhotoIndex !== null ? (
                  <div className="rounded-2xl overflow-hidden border border-stone-200 bg-[#FAF8F5] animate-modal-in">
                    <div className="relative flex items-center justify-center bg-stone-100 p-2 sm:p-4">
                      <img
                        src={selectedClient.photos[activePhotoIndex].url}
                        alt={selectedClient.photos[activePhotoIndex].caption}
                        className="w-full max-h-[54vh] object-contain mx-auto rounded-lg"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setActivePhotoIndex((prev) =>
                            prev === 0 ? selectedClient.photos.length - 1 : prev - 1
                          )
                        }
                        className="absolute left-3 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-navy-900 shadow-soft flex items-center justify-center transition-transform hover:scale-105"
                        aria-label="Previous photo"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setActivePhotoIndex(
                            (prev) => (prev + 1) % selectedClient.photos.length
                          )
                        }
                        className="absolute right-3 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-navy-900 shadow-soft flex items-center justify-center transition-transform hover:scale-105"
                        aria-label="Next photo"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="px-4 py-2.5 bg-white text-xs font-medium text-navy-900 border-t border-stone-200 flex items-center justify-between gap-2">
                      <span>{selectedClient.photos[activePhotoIndex].caption}</span>
                      <span className="text-slate-400 font-semibold shrink-0">
                        {activePhotoIndex + 1} / {selectedClient.photos.length}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {selectedClient.photos.map((photo, idx) => (
                      <button
                        key={photo.url}
                        type="button"
                        onClick={() => setActivePhotoIndex(idx)}
                        className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 text-left"
                      >
                        <img
                          src={photo.url}
                          alt={`${selectedClient.clientName} - ${photo.caption}`}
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

              {/* Client Review at the Bottom of the Popup */}
              {(selectedClient.reviewEn || selectedClient.reviewGu) && (
                <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF8F5] border border-stone-200/90">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2">
                      <Quote className="w-4 h-4 text-brand-500" />
                      <h4 className="font-serif text-base font-bold text-navy-900">
                        {t.clientWork.modalReviewTitle} — {selectedClient.clientName}
                      </h4>
                    </div>

                    {selectedClient.rating && (
                      <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-stone-200 text-xs font-bold text-navy-900">
                        <span className="text-blue-600">G</span>
                        <span>{selectedClient.rating}</span>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, sIdx) => (
                            <Star
                              key={sIdx}
                              className="w-3 h-3 text-amber-500 fill-amber-500"
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                    "{lang === 'gu' ? selectedClient.reviewGu : selectedClient.reviewEn}"
                  </p>
                </div>
              )}
            </div>

            {/* Popup Footer CTAs */}
            <div className="px-5 sm:px-6 py-3.5 bg-[#FAF8F5] border-t border-stone-200 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={getEmailUrl(selectedClient)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-300 text-xs font-semibold text-navy-900 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-brand-500" />
                  <span>{t.clientWork.modalEmailQuote}</span>
                </a>
                <a
                  href={businessInfo.phoneHref}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-300 text-xs font-semibold text-navy-900 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-brand-500" />
                  <span>{t.clientWork.modalCallQuote}</span>
                </a>
              </div>

              <a
                href={getWhatsAppUrl(
                  selectedClient,
                  activePhotoIndex !== null
                    ? selectedClient.photos[activePhotoIndex].caption
                    : undefined
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.clientWork.askSimilar}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
