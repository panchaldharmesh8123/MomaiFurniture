import React from 'react';
import { Star, Quote, ShieldCheck } from 'lucide-react';
import { clientReviews } from '../data/ratesData';

export default function Testimonials({ lang }) {
  return (
    <section className="py-14 bg-surface-100 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold mb-3">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span>4.9 / 5.0 Rating Across 1,200+ Homes</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            {lang === 'gu' ? 'અમારા ખુશ ગ્રાહકોના અભિપ્રાય' : 'Words of Trust & Satisfaction'}
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            {lang === 'gu' 
              ? 'અમદાવાદ અને ગુજરાતભરમાંથી અમારા ગ્રાહકો મોમાઈ ફર્નિચર વિશે શું કહે છે તે વાંચો.'
              : 'Read genuine verified feedback from homeowners in Ahmedabad, Gandhinagar, and across Gujarat.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {clientReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-2xl p-6 shadow-soft border border-slate-200 flex flex-col justify-between relative group hover:shadow-soft-lg transition-all"
            >
              <Quote className="absolute top-5 right-5 w-8 h-8 text-slate-200 pointer-events-none" />

              <div>
                <div className="flex items-center space-x-1 mb-3">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  ))}
                  <span className="text-xs font-bold text-slate-800 ml-1">5.0</span>
                </div>

                <p className="text-xs text-slate-700 italic leading-relaxed mb-4">
                  "{lang === 'gu' ? rev.commentGu : rev.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center space-x-3">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-10 h-10 rounded-full object-cover border border-slate-200"
                />
                <div>
                  <div className="font-bold text-xs text-slate-900 flex items-center gap-1">
                    <span>{rev.name}</span>
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 inline" />
                  </div>
                  <div className="text-[10px] text-slate-500">{rev.location}</div>
                  <div className="text-[10px] font-semibold text-brand-700">{rev.project}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
