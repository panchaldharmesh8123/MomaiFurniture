import React, { useState } from 'react';
import { 
  Building, 
  Home, 
  Castle, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  MessageCircle, 
  Zap, 
  ArrowRight,
  ShieldCheck,
  Layers
} from 'lucide-react';
import { homePackagesData } from '../data/packagesData';

export default function HomePackagesSection({ t, lang }) {
  const [priceMode, setPriceMode] = useState('withMaterial'); // 'withMaterial' | 'labourOnly'
  const [activePackageTab, setActivePackageTab] = useState('2bhk');

  const pkgT = t?.packages || {};
  const currentPackage = homePackagesData.find(p => p.id === activePackageTab) || homePackagesData[1];

  const handleInquirePackage = (pkg, mode) => {
    const pkgTitle = lang === 'gu' ? pkg.titleGu : pkg.titleEn;
    const modeText = mode === 'withMaterial' ? 'With Material (મટીરીયલ સાથે)' : 'Labour Only (મટીરીયલ વગર)';
    const priceText = mode === 'withMaterial' 
      ? 'Standard: ' + pkg.withMaterial.standardPrice + ' | Premium: ' + pkg.withMaterial.premiumPrice 
      : 'Labour: ' + pkg.labourOnly.priceDisplay;

    const msg = "Hello Hasmukhbhai (Momai Furniture) 🙏,\n\nI am interested in this Home Interior Package:\n🏠 Package: " + pkgTitle + "\n📋 Option: " + modeText + "\n💰 Estimated Budget: " + priceText + "\n\nPlease let me know when we can discuss this project or arrange a site measurement visit in Ahmedabad.";
    window.open("https://wa.me/919879661139?text=" + encodeURIComponent(msg), '_blank');
  };

  return (
    <section id="packages" className="py-16 bg-gradient-to-b from-white via-surface-100 to-white border-b border-slate-200 relative overflow-hidden">
      
      {/* Decorative Subtle Background Shapes */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-brand-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-100 border border-brand-300 text-brand-800 text-xs font-semibold mb-3">
            <Sparkles className="w-4 h-4 text-brand-600 animate-spin" style={{ animationDuration: '6s' }} />
            <span>{pkgT.badge || "Transparent Budget Guide"}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            {pkgT.title || "1, 2, 3 BHK & Bungalow Interior Packages"}
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            {pkgT.subtitle || "Compare transparent budgets with Material vs Labour Only for complete home furniture in Ahmedabad."}
          </p>
        </div>

        {/* Animated Toggle: [With Material] vs [Labour Only] */}
        <div className="flex justify-center mb-10">
          <div className="bg-slate-200/80 p-1.5 rounded-2xl flex items-center shadow-inner max-w-md w-full border border-slate-300">
            <button
              onClick={() => setPriceMode('withMaterial')}
              className={'flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center justify-center gap-1.5 ' + (
                priceMode === 'withMaterial'
                  ? 'bg-brand-600 text-white shadow-md scale-[1.02]'
                  : 'text-slate-700 hover:text-slate-900'
              )}
            >
              <Layers className="w-4 h-4" />
              <span>{pkgT.toggleMaterial || "With Material (મટીરીયલ સાથે)"}</span>
            </button>

            <button
              onClick={() => setPriceMode('labourOnly')}
              className={'flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center justify-center gap-1.5 ' + (
                priceMode === 'labourOnly'
                  ? 'bg-slate-900 text-white shadow-md scale-[1.02]'
                  : 'text-slate-700 hover:text-slate-900'
              )}
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>{pkgT.toggleLabour || "Labour Only (મટીરીયલ વગર)"}</span>
            </button>
          </div>
        </div>

        {/* Home Type Tabs (1BHK, 2BHK, 3BHK, Bungalow) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10 max-w-4xl mx-auto">
          {homePackagesData.map((pkg) => (
            <button
              key={pkg.id}
              onClick={() => setActivePackageTab(pkg.id)}
              className={'p-3.5 sm:p-4 rounded-2xl text-left border transition-all duration-300 relative ' + (
                activePackageTab === pkg.id
                  ? 'bg-white border-brand-500 shadow-soft-lg ring-2 ring-brand-500/20 scale-[1.03]'
                  : 'bg-white/80 hover:bg-white border-slate-200 text-slate-700 hover:shadow-soft'
              )}
            >
              {pkg.popular && (
                <span className="absolute -top-2.5 right-3 bg-amber-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-sm">
                  {pkg.badge}
                </span>
              )}
              <div className="flex items-center gap-2 mb-1">
                {pkg.id === '1bhk' && <Home className="w-4 h-4 text-brand-600" />}
                {pkg.id === '2bhk' && <Building className="w-4 h-4 text-brand-600" />}
                {pkg.id === '3bhk' && <Building className="w-4 h-4 text-brand-600" />}
                {pkg.id === 'bungalow' && <Castle className="w-4 h-4 text-brand-600" />}
                <span className="font-serif font-bold text-sm sm:text-base text-slate-900">
                  {pkg.id.toUpperCase()}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 line-clamp-1">
                {lang === 'gu' ? pkg.tagGu : pkg.tagEn}
              </p>
            </button>
          ))}
        </div>

        {/* Active Package Showcase Card with Smooth Transitions */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-soft-lg max-w-5xl mx-auto animate-fade-in">
          
          {/* Top Bar inside Card */}
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 text-brand-800 text-xs font-bold mb-2">
                <span>{lang === 'gu' ? currentPackage.tagGu : currentPackage.tagEn}</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-900">
                {lang === 'gu' ? currentPackage.titleGu : currentPackage.titleEn}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
                {lang === 'gu' ? currentPackage.idealForGu : currentPackage.idealForEn}
              </p>
            </div>

            <div className="flex items-center gap-2 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-700">
              <Clock className="w-4 h-4 text-brand-600" />
              <span className="font-bold">
                {pkgT.timeline || "Timeframe:"} {priceMode === 'withMaterial' ? currentPackage.withMaterial.timeframeGu : currentPackage.labourOnly.timeframeGu}
              </span>
            </div>
          </div>

          {/* Pricing Grid */}
          <div className="py-6 border-b border-slate-100">
            {priceMode === 'withMaterial' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Standard Package */}
                <div className="p-5 rounded-2xl bg-surface-100 border border-slate-200 space-y-2 hover:border-brand-300 transition-colors">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Standard Package</span>
                    <span className="text-[11px] text-slate-500 font-medium">Commercial Marine Ply</span>
                  </div>
                  <div className="font-serif text-2xl sm:text-3xl font-black text-slate-900">
                    {currentPackage.withMaterial.standardPrice}
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Commercial Plywood + 0.8mm Mica + Soft-Close Hardware + Onsite Installation.
                  </p>
                </div>

                {/* Premium Package */}
                <div className="p-5 rounded-2xl bg-brand-50/70 border-2 border-brand-400 space-y-2 relative shadow-soft">
                  <span className="absolute -top-3 right-4 bg-brand-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-sm">
                    Recommended ★
                  </span>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-800">Premium Luxury Package</span>
                    <span className="text-[11px] text-brand-700 font-bold">Century/Gurjan BWP</span>
                  </div>
                  <div className="font-serif text-2xl sm:text-3xl font-black text-brand-800">
                    {currentPackage.withMaterial.premiumPrice}
                  </div>
                  <p className="text-[11px] text-brand-900/80 leading-relaxed">
                    Century/Gurjan BWP Marine Ply + 1.5mm Acrylic/Teak Veneer + Hettich/Ebco Tandem + 10-Yr Warranty.
                  </p>
                </div>

              </div>
            ) : (
              /* Pure Labour Rate Card Display */
              <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-3 shadow-soft">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    ફક્ત મજૂરી દર (Carpentry Labour Only)
                  </span>
                  <span className="text-xs text-slate-300">૧૦+ કારીગરોની ટીમ</span>
                </div>
                <div className="font-serif text-3xl sm:text-4xl font-black text-white">
                  {currentPackage.labourOnly.priceDisplay}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {pkgT.labourNote || "* મટીરીયલ ગ્રાહકનું રહેશે. અમારી ૧૦+ અનુભવી કારીગરોની ટીમ દ્વારા સાઇટ પર જઈને આર્કિટેક્ટ્સના પ્લાન મુજબ પરફેક્ટ ફિટિંગ અને ફાઇન ફિનિશિંગ."}
                </p>
              </div>
            )}
          </div>

          {/* Scope of Work Checklist */}
          <div className="pt-6 space-y-4">
            <h4 className="font-serif font-bold text-base sm:text-lg text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>{pkgT.whatsIncluded || "What's Included in Package:"}</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {currentPackage.includes.map((inc, i) => (
                <div 
                  key={i} 
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-800 font-medium hover:bg-brand-50/50 hover:border-brand-200 transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>{lang === 'gu' ? inc.itemGu : inc.itemEn}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Action */}
          <div className="pt-8 mt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-slate-500">
              📍 Free measurement & 2D/3D layout consultation across Ahmedabad & Gujarat.
            </div>

            <button
              onClick={() => handleInquirePackage(currentPackage, priceMode)}
              className="py-3.5 px-6 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-2xl shadow-soft hover:shadow-soft-lg transition-all flex items-center gap-2 text-xs sm:text-sm cursor-pointer group"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{pkgT.inquirePackageBtn || "Get Custom Quotation on WhatsApp"}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
