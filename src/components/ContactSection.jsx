import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Clock, ExternalLink, Instagram, Facebook, CreditCard } from 'lucide-react';
import Reveal from './Reveal';
import { businessInfo } from '../data/turnkeyData';
import { buildDirectEmailHref } from '../utils/contactHelpers';

export default function ContactSection({ t, lang }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    homeType: t.contact.homeTypes[0],
    tier: t.contact.workModels[0],
    notes: '',
  });

  // Sync select defaults cleanly when user switches EN <-> GU
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      homeType: t.contact.homeTypes.includes(prev.homeType)
        ? prev.homeType
        : t.contact.homeTypes[0],
      tier: t.contact.workModels.includes(prev.tier)
        ? prev.tier
        : t.contact.workModels[0],
    }));
  }, [lang, t]);

  const buildInquiryBody = () => {
    return (
      `Hello Hasmukhbhai (DharmAakar Build & Interiors),\n\n` +
      `Name: ${formData.name || 'Not provided'}\n` +
      `Phone: ${formData.phone || 'Not provided'}\n` +
      `Scope / Property: ${formData.homeType}\n` +
      `Work Model: ${formData.tier}\n` +
      `Requirements: ${formData.notes || 'Furniture / Interior work inquiry'}`
    );
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    window.open(
      `https://wa.me/${businessInfo.phoneRaw}?text=${encodeURIComponent(buildInquiryBody())}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const emailUrl = buildDirectEmailHref(
    `Furniture & Interior Inquiry from ${formData.name || 'Website Visitor'} (${formData.homeType})`,
    buildInquiryBody()
  );

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-500 block mb-2.5">
              {t.contact.eyebrow}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-navy-900 tracking-tight">
              {t.contact.title}
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              {t.contact.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
          {/* Left Direct Contact Card */}
          <Reveal className="lg:col-span-5 flex">
            <div className="w-full bg-[#FAF8F5] rounded-3xl p-7 border border-stone-200 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-brand-600 mb-1">
                  {businessInfo.brandName}
                </p>
                <h3 className="font-serif text-2xl font-bold text-navy-900 mb-1">
                  {businessInfo.founder}
                </h3>
                <p className="text-xs font-medium text-slate-500 mb-6">
                  {lang === 'gu'
                    ? '૨૦૦૧ થી • ૨૫+ વર્ષ • ૧૦+ કુશળ કારીગરોની ટીમ'
                    : `${businessInfo.experience} • ${businessInfo.teamSize}`}
                </p>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-brand-500 shrink-0 mt-1" />
                    <div>
                      <span className="text-slate-500 text-xs block">{t.contact.phoneLabelShort}</span>
                      <a
                        href={businessInfo.phoneHref}
                        className="font-bold text-navy-900 hover:text-brand-600 transition-colors"
                      >
                        {businessInfo.phone}
                      </a>
                      <span className="text-xs text-slate-500 ml-1.5">
                        ({businessInfo.phoneLocal})
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-brand-500 shrink-0 mt-1" />
                    <div className="min-w-0">
                      <span className="text-slate-500 text-xs block">{t.contact.emailLabelShort}</span>
                      <a
                        href={emailUrl}
                        className="font-semibold text-navy-900 hover:text-brand-600 transition-colors break-all"
                      >
                        {businessInfo.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-brand-500 shrink-0 mt-1" />
                    <div>
                      <span className="text-slate-500 text-xs block">{t.contact.serviceAreaLabel}</span>
                      <span className="text-navy-900 font-medium block">
                        {lang === 'gu' ? businessInfo.addressGu : businessInfo.addressEn}
                      </span>
                      <a
                        href={businessInfo.googleBusinessUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:underline mt-1"
                      >
                        <span>{t.contact.viewGbpBtn}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-brand-500 shrink-0 mt-1" />
                    <div>
                      <span className="text-slate-500 text-xs block">{t.contact.hoursLabel}</span>
                      <span className="text-navy-900 font-medium">
                        {lang === 'gu' ? businessInfo.hoursGu : businessInfo.hoursEn}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CreditCard className="w-4 h-4 text-brand-500 shrink-0 mt-1" />
                    <div>
                      <span className="text-slate-500 text-xs block">{t.contact.paymentLabel}</span>
                      <span className="text-navy-900 font-medium">
                        {lang === 'gu' ? businessInfo.paymentMethodsGu : businessInfo.paymentMethodsEn}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <a
                  href={businessInfo.phoneHref}
                  className="w-full py-3.5 px-4 rounded-xl bg-white hover:bg-stone-100 border border-stone-300 text-navy-900 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand-500" />
                  <span>{t.contact.callNow}</span>
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={businessInfo.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 rounded-xl bg-white hover:bg-stone-100 border border-stone-200 text-navy-900 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5 text-brand-500" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={businessInfo.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 rounded-xl bg-white hover:bg-stone-100 border border-stone-200 text-navy-900 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Facebook className="w-3.5 h-3.5 text-brand-500" />
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Inquiry Form: WhatsApp or Email */}
          <Reveal delay={100} className="lg:col-span-7 flex">
            <form
              onSubmit={handleWhatsAppSubmit}
              className="w-full bg-white rounded-3xl p-7 sm:p-8 border border-stone-200 shadow-soft space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <h3 className="font-serif text-2xl font-bold text-navy-900">
                  {t.contact.formTitle}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-navy-900 mb-1.5"
                    >
                      {t.contact.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={t.contact.namePlaceholder}
                      className="w-full h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-stone-200 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-brand-400"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-navy-900 mb-1.5"
                    >
                      {t.contact.phoneLabel}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder={t.contact.phonePlaceholder}
                      className="w-full h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-stone-200 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-brand-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-home-type"
                      className="block text-xs font-semibold text-navy-900 mb-1.5"
                    >
                      {t.contact.homeTypeLabel}
                    </label>
                    <select
                      id="contact-home-type"
                      value={formData.homeType}
                      onChange={(e) => setFormData({ ...formData, homeType: e.target.value })}
                      className="w-full h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-stone-200 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-brand-400"
                    >
                      {t.contact.homeTypes.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-work-model"
                      className="block text-xs font-semibold text-navy-900 mb-1.5"
                    >
                      {t.contact.tierLabel}
                    </label>
                    <select
                      id="contact-work-model"
                      value={formData.tier}
                      onChange={(e) => setFormData({ ...formData, tier: e.target.value })}
                      className="w-full h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-stone-200 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-brand-400"
                    >
                      {t.contact.workModels.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-xs font-semibold text-navy-900 mb-1.5"
                  >
                    {t.contact.notesLabel}
                  </label>
                  <textarea
                    id="contact-notes"
                    rows="3"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder={t.contact.notesPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-stone-200 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-brand-400 resize-none"
                  />
                </div>
              </div>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="submit"
                  className="py-3.5 px-5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold shadow-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.contact.sendWhatsapp}</span>
                </button>

                <a
                  href={emailUrl}
                  className="py-3.5 px-5 rounded-xl bg-navy-900 hover:bg-navy-950 text-white text-xs sm:text-sm font-semibold shadow-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>{t.contact.sendEmail}</span>
                </a>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
