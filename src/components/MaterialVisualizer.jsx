import React, { useState } from 'react';
import { Palette, Sun, Moon, Sparkles } from 'lucide-react';

export default function MaterialVisualizer({ t, lang }) {
  const [selectedWood, setSelectedWood] = useState('teak');
  const [selectedFabric, setSelectedFabric] = useState('cream');
  const [lighting, setLighting] = useState('warm');

  const customizerT = t?.customizer || {};

  const woodOptions = [
    { id: 'teak', name: customizerT.woodTeak || "Natural Burma Teak", color: '#9B5B2E', texture: 'Natural Grain' },
    { id: 'walnut', name: customizerT.woodWalnut || "Rich American Walnut", color: '#4A2E1B', texture: 'Deep Rich' },
    { id: 'oak', name: customizerT.woodOak || "Golden Honey Oak", color: '#C89D66', texture: 'Golden Honey' },
    { id: 'charcoal', name: customizerT.woodCharcoal || "Matte Charcoal PU", color: '#2A2A2A', texture: 'Matte PU Polish' },
  ];

  const fabricOptions = [
    { id: 'cream', name: customizerT.fabricCream || "Bouclé Ivory Cream", color: '#F4F0E8' },
    { id: 'emerald', name: customizerT.fabricEmerald || "Royal Emerald Velvet", color: '#1B4D3E' },
    { id: 'cognac', name: customizerT.fabricCognac || "Cognac Tan Leatherette", color: '#A0522D' },
    { id: 'slate', name: customizerT.fabricSlate || "Platinum Slate Gray", color: '#5A6268' },
  ];

  const scenes = {
    teak: {
      cream: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&auto=format&fit=crop&q=80",
      emerald: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&auto=format&fit=crop&q=80",
      cognac: "https://images.unsplash.com/photo-1540518614846-7ede433c4550?w=1200&auto=format&fit=crop&q=80",
      slate: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1200&auto=format&fit=crop&q=80",
    },
    walnut: {
      cream: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&auto=format&fit=crop&q=80",
      emerald: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&auto=format&fit=crop&q=80",
      cognac: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=1200&auto=format&fit=crop&q=80",
      slate: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&auto=format&fit=crop&q=80",
    },
    oak: {
      cream: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=1200&auto=format&fit=crop&q=80",
      emerald: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&auto=format&fit=crop&q=80",
      cognac: "https://images.unsplash.com/photo-1540518614846-7ede433c4550?w=1200&auto=format&fit=crop&q=80",
      slate: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&auto=format&fit=crop&q=80",
    },
    charcoal: {
      cream: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80",
      emerald: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&auto=format&fit=crop&q=80",
      cognac: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=1200&auto=format&fit=crop&q=80",
      slate: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&auto=format&fit=crop&q=80",
    }
  };

  const currentImage = scenes[selectedWood]?.[selectedFabric] || scenes.teak.cream;

  return (
    <section id="customizer" className="py-14 bg-surface-100 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 border border-brand-300 text-brand-800 text-xs font-semibold mb-3">
            <Palette className="w-4 h-4 text-brand-600" />
            <span>Interactive Visualizer</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            {customizerT.title || "Interactive 3D Room & Material Visualizer"}
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            {customizerT.subtitle || "Customize wood finishes, fabric tones, and lighting atmospheres in real-time."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden shadow-soft-lg border border-slate-200 bg-white">
              <div className={'relative aspect-[4/3] w-full overflow-hidden transition-all duration-500 ' + (
                lighting === 'warm' ? 'brightness-105 sepia-[0.1]' : lighting === 'day' ? 'brightness-100' : 'brightness-90 contrast-110'
              )}>
                <img
                  src={currentImage}
                  alt="Customized Furniture Preview"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap justify-between items-center gap-2 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border border-slate-200 text-xs shadow-md">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-4 h-4 rounded-full border border-slate-300" 
                    style={{ backgroundColor: woodOptions.find(w => w.id === selectedWood)?.color }} 
                  />
                  <span className="font-bold text-slate-900">
                    {woodOptions.find(w => w.id === selectedWood)?.name}
                  </span>
                  <span className="text-slate-400">•</span>
                  <div 
                    className="w-4 h-4 rounded-full border border-slate-300" 
                    style={{ backgroundColor: fabricOptions.find(f => f.id === selectedFabric)?.color }} 
                  />
                  <span className="text-slate-700">
                    {fabricOptions.find(f => f.id === selectedFabric)?.name}
                  </span>
                </div>

                <a
                  href={"https://wa.me/919879661139?text=" + encodeURIComponent("Hello Momai Furniture, I customized this look: " + woodOptions.find(w => w.id === selectedWood)?.name + " with " + fabricOptions.find(f => f.id === selectedFabric)?.name)}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-brand-600 hover:bg-brand-700 text-white font-bold px-3 py-1.5 rounded-xl text-xs transition-colors"
                >
                  Order Look ↗
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-soft">
              <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5">
                {customizerT.finish || "Wood Finish"}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {woodOptions.map((wood) => (
                  <button
                    key={wood.id}
                    onClick={() => setSelectedWood(wood.id)}
                    className={'p-2.5 rounded-xl text-left border flex items-center gap-2.5 transition-all ' + (
                      selectedWood === wood.id
                        ? 'bg-brand-50 border-brand-500 text-brand-900 font-bold ring-2 ring-brand-500/20'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    )}
                  >
                    <div 
                      className="w-5 h-5 rounded-md flex-shrink-0 border border-slate-300 shadow-inner" 
                      style={{ backgroundColor: wood.color }} 
                    />
                    <div className="text-xs">
                      <div>{wood.name}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-soft">
              <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5">
                {customizerT.fabric || "Upholstery & Fabric"}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {fabricOptions.map((fabric) => (
                  <button
                    key={fabric.id}
                    onClick={() => setSelectedFabric(fabric.id)}
                    className={'p-2.5 rounded-xl text-left border flex items-center gap-2.5 transition-all ' + (
                      selectedFabric === fabric.id
                        ? 'bg-brand-50 border-brand-500 text-brand-900 font-bold ring-2 ring-brand-500/20'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    )}
                  >
                    <div 
                      className="w-5 h-5 rounded-md flex-shrink-0 border border-slate-300 shadow-inner" 
                      style={{ backgroundColor: fabric.color }} 
                    />
                    <div className="text-xs">
                      <div>{fabric.name}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-soft">
              <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5">
                {customizerT.lighting || "Lighting Ambience"}
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setLighting('warm')}
                  className={'py-2 px-2 rounded-xl text-xs font-semibold border flex flex-col items-center gap-1 ' + (
                    lighting === 'warm' ? 'bg-amber-50 border-amber-400 text-amber-900 font-bold' : 'bg-slate-50 border-slate-200 text-slate-600'
                  )}
                >
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                  <span>Warm</span>
                </button>
                <button
                  onClick={() => setLighting('day')}
                  className={'py-2 px-2 rounded-xl text-xs font-semibold border flex flex-col items-center gap-1 ' + (
                    lighting === 'day' ? 'bg-blue-50 border-blue-400 text-blue-900 font-bold' : 'bg-slate-50 border-slate-200 text-slate-600'
                  )}
                >
                  <Sun className="w-3.5 h-3.5 text-blue-500" />
                  <span>Daylight</span>
                </button>
                <button
                  onClick={() => setLighting('moody')}
                  className={'py-2 px-2 rounded-xl text-xs font-semibold border flex flex-col items-center gap-1 ' + (
                    lighting === 'moody' ? 'bg-indigo-50 border-indigo-400 text-indigo-900 font-bold' : 'bg-slate-50 border-slate-200 text-slate-600'
                  )}
                >
                  <Moon className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Ambient</span>
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
