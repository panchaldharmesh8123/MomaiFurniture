import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Clock,
  ExternalLink,
} from "lucide-react";

export default function ContactSection({ t, lang }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    workType: "Kitchen Platform (Tandem)",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg =
      "Hello Hasmukhbhai (Momai Furniture) 🙏,\nName: " +
      formData.name +
      "\nPhone: " +
      formData.phone +
      "\nWork Type: " +
      formData.workType +
      "\nRequirements: " +
      formData.message;
    window.open(
      "https://wa.me/919879661139?text=" + encodeURIComponent(msg),
      "_blank",
    );
  };

  return (
    <section id="contact" className="py-14 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold mb-3">
            <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span>Direct Connect</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            {t.contact.title}
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-4">
            <h3 className="font-serif text-xl font-bold text-slate-900 border-b border-slate-200 pb-3">
              Momai Furniture Workshop
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 block">
                    Workshop Address:
                  </span>
                  <span className="text-slate-600">
                    Chandlodia, Ahmedabad, Gujarat 382481, India
                  </span>
                  <a
                    href="https://maps.google.com/?q=Chandlodia+Ahmedabad+Gujarat"
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 hover:underline flex items-center gap-1 mt-1 font-semibold"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 block">
                    Phone / WhatsApp:
                  </span>
                  <a
                    href="tel:+919879661139"
                    className="text-blue-700 font-bold text-sm block"
                  >
                    +91 98796 61139
                  </a>
                  <span className="text-[11px] text-slate-500">
                    (Panchal Hasmukhbhai D.)
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 block">Email:</span>
                  <a
                    href="mailto:hasmukhbhaipanchal221277@gmail.com"
                    className="text-slate-600 hover:text-slate-900"
                  >
                    hasmukhbhaipanchal221277@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 block">
                    Working Hours:
                  </span>
                  <span className="text-slate-600">
                    Monday - Sunday: 9:00 AM - 8:30 PM
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="https://wa.me/919879661139"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 text-xs shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp Directly</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-soft">
            <h3 className="font-serif text-xl font-bold text-slate-900 mb-1">
              Request a Site Visit / Measurement
            </h3>
            <p className="text-xs text-slate-500 mb-5">
              Fill details to send an instant pre-formatted WhatsApp message to
              Hasmukhbhai.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Your Mobile Number"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Select Work Category
                </label>
                <select
                  value={formData.workType}
                  onChange={(e) =>
                    setFormData({ ...formData, workType: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500"
                >
                  <option>Kitchen Platform (Tandem / Basket)</option>
                  <option>Wardrobe Cabinet & Framing</option>
                  <option>Double Bed with Hydraulic Storage</option>
                  <option>TV Unit & Media Console</option>
                  <option>Wall Paneling (Veneer / Laminate / PU)</option>
                  <option>Main Door Safety Jali</option>
                  <option>Sofa Frame & Handle Work</option>
                  <option>Full 2BHK/3BHK Flat / Bungalow Carpentry</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Notes / Scope Description
                </label>
                <textarea
                  rows="3"
                  placeholder="Describe your requirements (flat location in Ahmedabad, sizes, timeline)..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-soft flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Send WhatsApp Inquiry</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
