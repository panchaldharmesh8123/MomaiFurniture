import React, { useState, useMemo } from 'react';
import { Camera, Search, Eye, MessageCircle, X, MapPin, Maximize2, Sparkles, CheckCircle2 } from 'lucide-react';
import { projectsGallery, projectCategoryTabs } from '../data/projectsData';

export default function WorkGallerySection({ t, lang }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    return projectsGallery.filter((item) => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch = 
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.titleGu.includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.locationGu.includes(q) ||
        item.specs.toLowerCase().includes(q);

      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleInquireProject = (project) => {
    const title = lang === 'gu' ? project.titleGu : project.title;
    const msg = "Hello Hasmukhbhai (Momai Furniture) 🙏,\n\nI am interested in this completed work from your portfolio:\n🖼️ Project: " + title + " (" + project.categoryLabel + ")\n📍 Location: " + (lang === 'gu' ? project.locationGu : project.location) + "\n\nCould you please provide more details or an estimate for my house in Ahmedabad?";
    window.open("https://wa.me/919879661139?text=" + encodeURIComponent(msg), '_blank');
  };

  return (
    <section id="work" className="py-16 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-100 border border-brand-300 text-brand-800 text-xs font-semibold mb-3">
            <Camera className="w-4 h-4 text-brand-600" />
            <span>{t.work.badge}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">
            {t.work.title}
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            {t.work.subtitle}
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none sm:justify-center">
          {projectCategoryTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ' + (
                activeCategory === tab.id
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
              )}
            >
              {lang === 'gu' ? tab.labelGu : tab.labelEn}
            </button>
          ))}
        </div>

        {/* Search Filter Bar */}
        <div className="max-w-xl mx-auto mb-10">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder={t.work.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500 shadow-soft"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Photo Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 hover:shadow-soft-lg hover:border-brand-300 transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Image Container with Zoom overlay */}
              <div className="relative aspect-[16/11] overflow-hidden bg-slate-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500"
                  loading="lazy"
                />
                
                {/* Category Pill */}
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-slate-900 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  {project.categoryLabel}
                </div>

                {/* Location Badge */}
                <div className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur-md text-white text-[11px] font-medium px-2.5 py-1 rounded-lg flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-brand-400 flex-shrink-0" />
                  <span>{lang === 'gu' ? project.locationGu : project.location}</span>
                </div>

                {/* Quick Zoom Action */}
                <button
                  onClick={() => setSelectedProject(project)}
                  className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold text-xs gap-1.5 backdrop-blur-[1px]"
                >
                  <div className="p-2.5 bg-white text-slate-900 rounded-full shadow-lg flex items-center gap-1 hover:scale-110 transition-transform">
                    <Maximize2 className="w-4 h-4 text-brand-600" />
                    <span>{t.work.viewProject}</span>
                  </div>
                </button>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-serif font-bold text-base sm:text-lg text-slate-900 group-hover:text-brand-700 transition-colors">
                    {lang === 'gu' ? project.titleGu : project.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {project.specs}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold text-center transition-colors flex items-center justify-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Photo</span>
                  </button>

                  <button
                    onClick={() => handleInquireProject(project)}
                    className="py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold text-center transition-colors flex items-center justify-center gap-1 shadow-sm"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>

      {/* High-Res Photo Lightbox Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-200 max-h-[92vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="p-4 sm:p-5 bg-slate-900 text-white flex justify-between items-center">
              <div>
                <span className="text-xs text-brand-400 font-bold uppercase tracking-wider">
                  {selectedProject.categoryLabel}
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-white mt-0.5">
                  {lang === 'gu' ? selectedProject.titleGu : selectedProject.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Image */}
            <div className="p-6 overflow-y-auto space-y-4">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden shadow-md">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-slate-700">
                  <MapPin className="w-4 h-4 text-brand-600 flex-shrink-0" />
                  <span className="font-bold">Project Location:</span>
                  <span>{lang === 'gu' ? selectedProject.locationGu : selectedProject.location}</span>
                </div>
                <div className="flex items-start gap-2 text-slate-700">
                  <Sparkles className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Specifications & Materials:</span>
                    <p className="text-slate-600 mt-0.5">{selectedProject.specs}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100"
              >
                Close
              </button>
              <button
                onClick={() => handleInquireProject(selectedProject)}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 hover:bg-emerald-500 shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.work.inquireWhatsapp}</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
