import React from 'react';
import { Phone, Mail, MapPin, ArrowUp } from 'lucide-react';

export default function Footer({ t, lang }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-50 text-slate-600 pt-12 pb-24 lg:pb-8 border-t border-slate-200 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-slate-200">
          
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center space-x-3">
              <img
                src="/logo.png"
                alt="Momai Furniture Logo"
                className="h-12 w-auto object-contain"
              />
              <div>
                <span className="font-serif font-bold text-lg text-slate-900 block leading-none">
                  {lang === 'gu' ? 'મોમાઈ ફર્નિચર' : 'MOMAI FURNITURE'}
                </span>
                <span className="text-[10px] text-slate-500">
                  {lang === 'gu' ? 'ગુણવત્તા • વિશ્વાસ • ૨૫+ વર્ષનો અનુભવ' : 'Quality • Comfort • Home'}
                </span>
              </div>
            </div>
            <p className="text-slate-500 leading-relaxed">
              Interior & Carpentry Specialist • Residential & Commercial Projects in Ahmedabad & Gujarat.
            </p>
            <p className="text-slate-800 font-bold">
              Panchal Hasmukhbhai D. (+91 98796 61139)
            </p>
          </div>

          <div className="lg:col-span-3 space-y-2">
            <h4 className="font-bold text-slate-900 uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-1.5">
              <li><a href="#home" className="hover:text-slate-900">Home</a></li>
              <li><a href="#work" className="hover:text-slate-900 text-brand-700 font-semibold">Our Work (Photo Gallery)</a></li>
              <li><a href="#packages" className="hover:text-slate-900 text-brand-700 font-semibold">1, 2, 3 BHK Packages</a></li>
              <li><a href="#estimator" className="hover:text-slate-900">Cost Calculator</a></li>
              <li><a href="#about" className="hover:text-slate-900">About Us</a></li>
              <li><a href="#contact" className="hover:text-slate-900">Contact Us</a></li>
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-2">
            <h4 className="font-bold text-slate-900 uppercase tracking-wider">Workshop Location</h4>
            <p className="text-slate-600">
              Chandlodia, Ahmedabad, Gujarat 382481, India
            </p>
            <p className="text-slate-600">
              Phone: <a href="tel:+919879661139" className="text-brand-700 font-bold">+91 98796 61139</a>
            </p>
            <p className="text-slate-600">
              Email: <a href="mailto:hasmukhbhaipanchal221277@gmail.com" className="text-slate-700">hasmukhbhaipanchal221277@gmail.com</a>
            </p>
          </div>

        </div>

        <div className="pt-6 flex flex-wrap justify-between items-center gap-4 text-slate-500">
          <div>
            © {new Date().getFullYear()} Momai Furniture. All rights reserved. • Ahmedabad, Gujarat
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-slate-700 hover:text-slate-900 font-bold cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
