import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, Globe } from 'lucide-react';

export default function Navbar({ lang, setLang, t }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const sections = ['home', 'work', 'packages', 'estimator', 'about', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveNav(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: t.nav.home, id: 'home' },
    { href: '#work', label: t.nav.work, id: 'work' },
    { href: '#packages', label: t.nav.packages || "1,2,3 BHK Packages", id: 'packages', badge: 'Popular' },
    { href: '#estimator', label: t.nav.estimator, id: 'estimator' },
    { href: '#about', label: t.nav.about, id: 'about' },
    { href: '#contact', label: t.nav.contact, id: 'contact' },
  ];

  return (
    <header className={'sticky top-0 z-50 transition-all duration-200 ' + (
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200 py-2' 
        : 'bg-white/90 backdrop-blur-sm border-b border-slate-100 py-2.5'
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        
        {/* Official Brand Logo */}
        <a href="#home" className="flex items-center space-x-3 group">
          <img
            src="/logo.png"
            alt="Momai Furniture Logo"
            className="h-10 sm:h-12 w-auto object-contain transition-transform group-hover:scale-105"
          />
          <div className="hidden sm:block">
            <div className="font-serif font-extrabold text-lg sm:text-xl text-slate-900 tracking-tight leading-none">
              {lang === 'gu' ? 'મોમાઈ ફર્નિચર' : 'MOMAI FURNITURE'}
            </div>
            <p className="text-[10px] text-slate-500 font-medium tracking-wide mt-0.5">
              {lang === 'gu' ? 'ગુણવત્તા • વિશ્વાસ • ૨૫+ વર્ષનો અનુભવ' : 'Quality • Comfort • Home • Ahmedabad'}
            </p>
          </div>
        </a>

        {/* Center Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={'px-3 py-1.5 rounded-xl text-sm font-medium transition-all flex items-center gap-1.5 ' + (
                activeNav === link.id
                  ? 'text-brand-800 bg-brand-100/80 font-bold shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              )}
            >
              <span>{link.label}</span>
              {link.badge && (
                <span className="px-1.5 py-0.2 text-[9px] font-bold bg-amber-500 text-white rounded-full">
                  {link.badge}
                </span>
              )}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden sm:flex items-center space-x-2.5">
          <button
            onClick={() => setLang(lang === 'en' ? 'gu' : 'en')}
            className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            title="Change Language"
          >
            <Globe className="w-3.5 h-3.5 text-slate-500" />
            <span>{lang === 'en' ? 'ગુજરાતી' : 'English'}</span>
          </button>

          <a
            href="tel:+919879661139"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300 rounded-lg transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-brand-600" />
            <span>+91 98796 61139</span>
          </a>

          <a
            href="https://wa.me/919879661139?text=Hello%20Hasmukhbhai%20(Momai%20Furniture)%F0%9F%99%8F%2C%20I%20visited%20your%20website%20and%20would%20like%20to%20consult%20for%20custom%20furniture."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg shadow-sm transition-all"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <div className="flex lg:hidden items-center space-x-2">
          <button
            onClick={() => setLang(lang === 'en' ? 'gu' : 'en')}
            className="px-2 py-1 bg-slate-100 text-slate-800 rounded text-xs font-bold"
          >
            {lang === 'en' ? 'GU' : 'EN'}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-4 pt-3 pb-5 space-y-1.5 shadow-lg animate-fade-in">
          <div className="flex items-center justify-between py-2 mb-2 border-b border-slate-100 text-xs">
            <span className="text-slate-500">Panchal Hasmukhbhai D.</span>
            <a href="tel:+919879661139" className="font-bold text-brand-700">+91 98796 61139</a>
          </div>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => { setActiveNav(link.id); setMobileMenuOpen(false); }}
              className={'block px-3 py-2 rounded-lg text-sm font-medium ' + (
                activeNav === link.id ? 'bg-brand-100 text-brand-800 font-bold' : 'text-slate-700 hover:bg-slate-50'
              )}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 grid grid-cols-2 gap-2">
            <a
              href="tel:+919879661139"
              className="py-2.5 bg-slate-100 text-slate-800 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Now</span>
            </a>
            <a
              href="https://wa.me/919879661139"
              target="_blank"
              rel="noreferrer"
              className="py-2.5 bg-emerald-600 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
