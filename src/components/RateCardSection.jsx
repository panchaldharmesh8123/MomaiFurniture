import React, { useState, useMemo } from 'react';
import { FileSpreadsheet, Search, MessageCircle, Info } from 'lucide-react';
import { officialRateCard } from '../data/rateCardData';

export default function RateCardSection({ t, lang }) {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('default');

  const filteredRates = useMemo(() => {
    let items = officialRateCard.filter((item) => {
      const matchPart = 
        activeTab === 'all' || 
        (activeTab === 'part1' && item.part === 1) || 
        (activeTab === 'part2' && item.part === 2);

      const q = searchQuery.toLowerCase().trim();
      const matchSearch = 
        !q ||
        item.itemEn.toLowerCase().includes(q) ||
        item.itemGu.includes(q) ||
        item.descEn.toLowerCase().includes(q) ||
        item.descGu.includes(q);

      return matchPart && matchSearch;
    });

    if (sortOrder === 'low-high') {
      items = [...items].sort((a, b) => a.rate - b.rate);
    } else if (sortOrder === 'high-low') {
      items = [...items].sort((a, b) => b.rate - a.rate);
    }

    return items;
  }, [activeTab, searchQuery, sortOrder]);

  const handleInquireRate = (item) => {
    const itemName = lang === 'gu' ? item.itemGu : item.itemEn;
    const msg = "Hello Hasmukhbhai (Momai Furniture) 🙏,\n\nI am inquiring about this rate from your Official Labour Rate Card:\n📌 Item #" + item.id + ": " + itemName + "\n💰 Labour Rate: " + item.rateDisplay + "\n\nPlease let me know when we can discuss this project in Ahmedabad.";
    window.open("https://wa.me/919879661139?text=" + encodeURIComponent(msg), '_blank');
  };

  return (
    <section id="rate-card" className="py-14 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold mb-3">
            <FileSpreadsheet className="w-4 h-4 text-blue-600" />
            <span>{t.rateCard.badge}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            {t.rateCard.title}
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            {t.rateCard.subtitle}
          </p>
        </div>

        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 mb-8 space-y-3 sm:space-y-0 sm:flex sm:items-center sm:justify-between sm:gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            <button
              onClick={() => setActiveTab('all')}
              className={'px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ' + (
                activeTab === 'all' ? 'bg-slate-900 text-white shadow-sm' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              )}
            >
              {t.rateCard.all} (21)
            </button>
            <button
              onClick={() => setActiveTab('part1')}
              className={'px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ' + (
                activeTab === 'part1' ? 'bg-slate-900 text-white shadow-sm' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              )}
            >
              {t.rateCard.part1} (1-11)
            </button>
            <button
              onClick={() => setActiveTab('part2')}
              className={'px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ' + (
                activeTab === 'part2' ? 'bg-slate-900 text-white shadow-sm' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              )}
            >
              {t.rateCard.part2} (12-21)
            </button>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder={t.rateCard.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs font-semibold text-slate-700 focus:outline-none"
            >
              <option value="default">{t.rateCard.sortDefault}</option>
              <option value="low-high">{t.rateCard.sortLowHigh}</option>
              <option value="high-low">{t.rateCard.sortHighLow}</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {filteredRates.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-brand-400 hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between group"
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center border border-slate-200">
                    {item.id}
                  </span>
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-slate-900 group-hover:text-brand-700 transition-colors">
                      {lang === 'gu' ? item.itemGu : item.itemEn}
                    </h3>
                    <span className="text-[11px] text-slate-500 block">
                      {lang === 'gu' ? item.itemEn : item.itemGu}
                    </span>
                  </div>
                </div>

                {item.popular && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-bold border border-amber-200">
                    Popular
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-600 line-clamp-2 mb-4">
                {lang === 'gu' ? item.descGu : item.descEn}
              </p>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-semibold">Labour Rate</span>
                  <div className="font-serif font-black text-lg text-blue-700">
                    {item.rateDisplay}
                  </div>
                </div>

                <button
                  onClick={() => handleInquireRate(item)}
                  className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 hover:border-emerald-600 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Inquire</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 text-amber-900 text-xs leading-relaxed flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">{t.rateCard.disclaimer}</p>
            <p className="mt-1 text-[11px] text-amber-800">
              સાઇટ વિઝિટ અને ચોક્કસ માપ માટે સીધો સંપર્ક કરો: <strong>પંચાલ હસમુખભાઈ ડી. (+91 98796 61139)</strong>, ચાંદલોડિયા, અમદાવાદ.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
