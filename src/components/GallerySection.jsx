import React, { useState, useMemo } from 'react';
import { Search, Tag, Eye, MessageCircle, X } from 'lucide-react';
import { furnitureData, productCategories } from '../data/furnitureData';

export default function GallerySection({ t, lang }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [unitFilter, setUnitFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('default');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    let items = furnitureData.filter((item) => {
      const matchCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchUnit = unitFilter === 'all' || item.labourUnit === unitFilter;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch = 
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.titleGu.includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.descriptionGu.includes(q) ||
        item.tags.some(tag => tag.toLowerCase().includes(q));

      return matchCategory && matchUnit && matchSearch;
    });

    if (sortOrder === 'low-high') {
      items = [...items].sort((a, b) => a.labourRate - b.labourRate);
    } else if (sortOrder === 'high-low') {
      items = [...items].sort((a, b) => b.labourRate - a.labourRate);
    }

    return items;
  }, [activeCategory, unitFilter, sortOrder, searchQuery]);

  const handleOpenWhatsApp = (product) => {
    const title = lang === 'gu' ? product.titleGu : product.title;
    const msg = "Hello Hasmukhbhai (Momai Furniture) 🙏,\n\nI am interested in this design from your website gallery:\n🛋️ Item: " + title + "\n💰 Labour Rate: " + product.labourRateDisplay + "\n📦 Material Approx: " + product.materialEstimate + "\n\nPlease share more details.";
    window.open("https://wa.me/919879661139?text=" + encodeURIComponent(msg), '_blank');
  };

  return (
    <section id="gallery" className="py-14 bg-surface-100 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 border border-brand-300 text-brand-800 text-xs font-semibold mb-3">
            <Tag className="w-3.5 h-3.5 text-brand-600" />
            <span>Rate-Wise Catalog</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            {t.filter.title}
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            {t.filter.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none sm:justify-center">
          {productCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={'px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ' + (
                activeCategory === cat.id
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              )}
            >
              {lang === 'gu' ? cat.labelGu : cat.labelEn}
            </button>
          ))}
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 mb-8 space-y-3 sm:space-y-0 sm:flex sm:items-center sm:justify-between sm:gap-4 shadow-soft">
          <div className="flex items-center gap-1.5 text-xs">
            <span className="font-semibold text-slate-500 mr-1">Unit:</span>
            {['all', 'Sq.ft', 'Pc', 'Rft'].map((u) => (
              <button
                key={u}
                onClick={() => setUnitFilter(u)}
                className={'px-2.5 py-1 rounded-lg font-semibold transition-colors ' + (
                  unitFilter === u ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                )}
              >
                {u === 'all' ? 'All Units' : u}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-60">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder={t.filter.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-300 text-xs font-semibold text-slate-700"
            >
              <option value="default">Default Sort</option>
              <option value="low-high">Rate: Low to High</option>
              <option value="high-low">Rate: High to Low</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-soft-lg hover:border-slate-300 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-blue-700 text-white text-xs font-bold px-3 py-1 rounded-lg shadow-md">
                  {product.labourRateDisplay}
                </div>
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md text-slate-800 text-[11px] font-semibold px-2.5 py-0.5 rounded-md shadow-sm">
                  {product.categoryLabel}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-serif font-bold text-base sm:text-lg text-slate-900 group-hover:text-brand-700 transition-colors">
                    {lang === 'gu' ? product.titleGu : product.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                    {lang === 'gu' ? product.descriptionGu : product.description}
                  </p>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Labour Rate:</span>
                    <span className="font-bold text-blue-700">{product.labourRateDisplay}</span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-500">Material Approx:</span>
                    <span className="font-medium text-slate-700">{product.materialEstimate}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="py-2 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold text-center transition-colors flex items-center justify-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Details</span>
                  </button>

                  <button
                    onClick={() => handleOpenWhatsApp(product)}
                    className="py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold text-center transition-colors flex items-center justify-center gap-1 shadow-sm"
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

      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col">
            <div className="p-4 sm:p-5 bg-slate-900 text-white flex justify-between items-center">
              <div>
                <span className="text-xs text-blue-400 font-bold uppercase tracking-wider">
                  {selectedProduct.categoryLabel}
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-white mt-0.5">
                  {lang === 'gu' ? selectedProduct.titleGu : selectedProduct.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProduct(null)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <div className="aspect-[16/10] rounded-xl overflow-hidden">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h4 className="font-bold text-sm text-slate-900 mb-1">Description</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {lang === 'gu' ? selectedProduct.descriptionGu : selectedProduct.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
                <div>
                  <span className="text-slate-500 block">Official Labour Rate:</span>
                  <span className="font-bold text-blue-700 text-sm">{selectedProduct.labourRateDisplay}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Finished Material Guide:</span>
                  <span className="font-bold text-slate-900">{selectedProduct.materialEstimate}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Hardware / Channels:</span>
                  <span className="font-medium text-slate-700">{selectedProduct.hardware}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Service Area:</span>
                  <span className="font-semibold text-emerald-700">Ahmedabad & Gujarat Onsite</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
              <button
                onClick={() => setSelectedProduct(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100"
              >
                Close
              </button>
              <button
                onClick={() => handleOpenWhatsApp(selectedProduct)}
                className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5 hover:bg-emerald-500"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Inquire on WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
