import React, { useState } from 'react';
import { 
  ChefHat, 
  Flame, 
  Armchair, 
  Bed, 
  Wrench, 
  Building2, 
  FileDown, 
  Sparkles, 
  Check, 
  ArrowRight,
  Clock,
  ShieldCheck,
  Award
} from 'lucide-react';
import { ratesGuide } from '../data/ratesData';

export default function ServicesSection({ t, lang }) {
  const [showRatesModal, setShowRatesModal] = useState(false);

  const services = [
    {
      icon: <ChefHat className="w-7 h-7 text-gold-500" />,
      title: lang === 'gu' ? "મોડ્યુલર કિચન ક્રાફ્ટિંગ" : "Bespoke Modular Kitchens",
      desc: lang === 'gu' 
        ? "એક્રેલિક, વિનિયર અને મેટ ફિનિશ શટર સાથે વોટરપ્રૂફ મરીન પ્લાયવુડ કિચન."
        : "Hydraulic soft-close drawers, acrylic/PU shutters, quartz tops, and personalized spatial layout.",
      rate: "Starting ₹1,200 / sq.ft",
    },
    {
      icon: <Flame className="w-7 h-7 text-gold-500" />,
      title: lang === 'gu' ? "સાગવાન મંદિર અને કોતરણી" : "Solid Teak Mandir & CNC Art",
      desc: lang === 'gu' 
        ? "શુદ્ધ સાગવાન વુડમાં ભવ્ય શિખર, ઘંટડી, આકૃતિ કોતરણી અને આધુનિક એલઈડી લાઇટિંગ."
        : "100% genuine CP Teak wood, intricate traditional jaali carving, brass bell inlays, and backlit lighting.",
      rate: "Custom Pieces ₹30,000+",
    },
    {
      icon: <Armchair className="w-7 h-7 text-gold-500" />,
      title: lang === 'gu' ? "કસ્ટમ લિવિંગ રૂમ સોફા સેટ" : "Luxury Living Room Sofas",
      desc: lang === 'gu' 
        ? "L-શેપ, 3+2+1 સોફા, રીક્લાઇનર અને સેન્ટર ટેબલ ગ્રાહકના રૂમની સાઇઝ મુજબ."
        : "High-density Sleepwell 40D memory foam, solid teak frames, and premium stain-resistant upholstery.",
      rate: "Starting ₹850 / running ft",
    },
    {
      icon: <Bed className="w-7 h-7 text-gold-500" />,
      title: lang === 'gu' ? "બેડરૂમ સ્યુટ અને સ્લાઇડિંગ કબાટ" : "Master Bedrooms & Wardrobes",
      desc: lang === 'gu' 
        ? "હાઇડ્રોલિક કિંગ બેડ, ફ્લોર-ટુ-સીલિંગ સ્લાઇડિંગ વોર્ડરોબ અને સાઇડ ટેબલ."
        : "Heavy gas-lift storage beds, floor-to-ceiling tinted glass sliding wardrobes, and acoustic headboards.",
      rate: "Starting ₹1,150 / sq.ft",
    },
    {
      icon: <Building2 className="w-7 h-7 text-gold-500" />,
      title: lang === 'gu' ? "સંપૂર્ણ બંગલો અને ઓફિસ ઇન્ટિરિયર" : "Full Home & Commercial Interior",
      desc: lang === 'gu' 
        ? "2BHK/3BHK ફ્લેટ, બંગલો અને કોમર્શિયલ ઓફિસ માટે કમ્પ્લીટ વુડન વર્ક."
        : "Complete turnkey woodwork, acoustic louvers, executive desks, conference tables, and reception counters.",
      rate: "Turnkey Packages Available",
    },
    {
      icon: <Wrench className="w-7 h-7 text-gold-500" />,
      title: lang === 'gu' ? "ફર્નિચર રીસ્ટોરેશન અને પોલીશ" : "Restoration & Melamine/PU Polish",
      desc: lang === 'gu' 
        ? "જૂના એન્ટિક ફર્નિચરનું સમારકામ, નવી ગાદી અને પ્રીમિયમ ઇટાલિયન પીયુ પોલીશિંગ."
        : "Breathing new life into heritage wooden pieces with scratch repair, re-upholstery, and high-gloss PU finish.",
      rate: "On-Inspection Estimate",
    },
  ];

  return (
    <section id="services" className="py-20 bg-wood-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/20 border border-gold-600/30 text-wood-800 text-xs sm:text-sm font-semibold mb-3">
            <Award className="w-4 h-4 text-gold-600" />
            <span>25+ Years Experience</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-wood-950">
            {t.services.title}
          </h2>
          <p className="mt-3 text-wood-700 text-sm sm:text-base">
            {t.services.subtitle}
          </p>

          {/* Download Rates CTA */}
          <div className="mt-6">
            <button
              onClick={() => setShowRatesModal(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-wood-900 hover:bg-wood-800 text-gold-300 font-bold text-xs sm:text-sm shadow-md transition-all border border-gold-500/30"
            >
              <FileDown className="w-4 h-4 text-gold-400" />
              <span>{t.services.downloadRates}</span>
            </button>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((srv, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-8 shadow-luxury hover:shadow-luxury-hover transition-all duration-300 border border-wood-200 flex flex-col justify-between group"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-wood-900 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-md">
                  {srv.icon}
                </div>
                <h3 className="font-serif text-xl font-bold text-wood-950 mb-3">
                  {srv.title}
                </h3>
                <p className="text-sm text-wood-600 leading-relaxed">
                  {srv.desc}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-wood-100 flex justify-between items-center">
                <span className="text-xs font-bold text-gold-700">{srv.rate}</span>
                <a
                  href={"https://wa.me/919879661139?text=" + encodeURIComponent("Hello Momai Furniture, I want to inquire about " + srv.title)}
                  target="_blank"
                  rel="noreferrer"
                  className="text-wood-900 group-hover:text-gold-600 text-xs font-bold flex items-center gap-1"
                >
                  <span>Inquire</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* 4-Step Perfection Process */}
        <div className="bg-wood-950 text-white rounded-3xl p-8 sm:p-12 shadow-luxury border border-gold-500/30">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-widest text-gold-400 font-bold">Guaranteed Perfection</span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
              {t.services.processTitle}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-wood-900/80 border border-wood-800">
              <div className="font-serif text-3xl font-black text-gold-400 mb-2">01</div>
              <h4 className="font-bold text-sm text-white mb-1.5">{t.services.step1Title}</h4>
              <p className="text-xs text-wood-300 leading-relaxed">{t.services.step1Desc}</p>
            </div>

            <div className="p-5 rounded-2xl bg-wood-900/80 border border-wood-800">
              <div className="font-serif text-3xl font-black text-gold-400 mb-2">02</div>
              <h4 className="font-bold text-sm text-white mb-1.5">{t.services.step2Title}</h4>
              <p className="text-xs text-wood-300 leading-relaxed">{t.services.step2Desc}</p>
            </div>

            <div className="p-5 rounded-2xl bg-wood-900/80 border border-wood-800">
              <div className="font-serif text-3xl font-black text-gold-400 mb-2">03</div>
              <h4 className="font-bold text-sm text-white mb-1.5">{t.services.step3Title}</h4>
              <p className="text-xs text-wood-300 leading-relaxed">{t.services.step3Desc}</p>
            </div>

            <div className="p-5 rounded-2xl bg-wood-900/80 border border-wood-800">
              <div className="font-serif text-3xl font-black text-gold-400 mb-2">04</div>
              <h4 className="font-bold text-sm text-white mb-1.5">{t.services.step4Title}</h4>
              <p className="text-xs text-wood-300 leading-relaxed">{t.services.step4Desc}</p>
            </div>
          </div>
        </div>

      </div>

      {/* Rates Modal */}
      {showRatesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-wood-950/80 backdrop-blur-md animate-fade-in">
          <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-gold-500/30 max-h-[90vh] flex flex-col">
            
            <div className="p-6 bg-wood-900 text-white flex justify-between items-center">
              <div>
                <span className="text-xs text-gold-400 font-bold uppercase tracking-wider">Momai Furniture Official</span>
                <h3 className="font-serif text-2xl font-bold text-white mt-0.5">Rate Card & SQFT Guide (2026)</h3>
              </div>
              <button
                onClick={() => setShowRatesModal(false)}
                className="p-2 rounded-full bg-wood-800 text-wood-300 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <div className="divide-y divide-wood-200">
                {ratesGuide.map((item, i) => (
                  <div key={i} className="py-4 space-y-2">
                    <div className="font-bold text-base text-wood-950">{item.category}</div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                      <div className="p-2.5 bg-wood-50 rounded-xl">
                        <span className="text-wood-500 block">Commercial Grade:</span>
                        <span className="font-bold text-wood-900">{item.standardRate}</span>
                      </div>
                      <div className="p-2.5 bg-gold-50 rounded-xl border border-gold-200">
                        <span className="text-gold-700 block font-semibold">Premium Gurjan/Acrylic:</span>
                        <span className="font-bold text-wood-950">{item.premiumRate}</span>
                      </div>
                      <div className="p-2.5 bg-wood-900 text-white rounded-xl">
                        <span className="text-gold-300 block">Solid Teak / PU Polish:</span>
                        <span className="font-bold text-gold-400">{item.luxuryRate}</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-wood-500">
                      Materials: {item.materials}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-wood-100 border-t border-wood-200 flex justify-between items-center">
              <span className="text-xs text-wood-600">Free site measurement in Ahmedabad</span>
              <a
                href="https://wa.me/919879661139?text=Hello%20Hasmukhbhai%2C%20please%20send%20me%20your%20full%20PDF%20rate%20card."
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl text-xs"
              >
                Request Custom PDF Quote
              </a>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
