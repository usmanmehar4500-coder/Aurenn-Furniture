import React from 'react';
import { useShop } from '../context/ShopContext';
import { Box, Sparkles, Check, ArrowRight } from 'lucide-react';

export const MaterialBar: React.FC = () => {
  const { setCurrentPage } = useShop();

  const materials = [
    {
      id: 'mat-oak',
      name: 'European White Oak',
      origin: 'Slow-Grown Northern European Timber',
      desc: 'FSC-certified timber hand-finished with organic matte wax oils to preserve the raw tactile grain.',
      swatches: ['Natural White Oak', 'Smoked Oak', 'Ebonized Black'],
      color: '#D8C5A5',
    },
    {
      id: 'mat-travertine',
      name: 'Roman Travertine',
      origin: 'Tivoli Quarry, Central Italy',
      desc: 'Unfilled and honed architectural stone with warm neutral veining, sealed with non-reflective botanical balm.',
      swatches: ['Honed Warm Cream', 'Nero Veined'],
      color: '#E7DDD0',
    },
    {
      id: 'mat-boucle',
      name: 'Italian Mill Bouclé',
      origin: 'Biella Wool Guild, Italy',
      desc: 'Heavyweight blend of natural virgin wool and cotton looping for architectural softness and resilience.',
      swatches: ['Ivory Wool', 'Oatmeal Tweed', 'Charcoal'],
      color: '#F3EFEA',
    },
    {
      id: 'mat-leather',
      name: 'Saddlery Leather',
      origin: 'Santa Croce sull’Arno, Tuscany',
      desc: 'Full-aniline top-grain hides drum-dyed with vegetable tannins that evolve a rich natural patina over decades.',
      swatches: ['Cognac Saddle', 'Espresso Black'],
      color: '#8F5734',
    },
  ];

  const handleRequestSampleBox = () => {
    setCurrentPage('contact');
  };

  return (
    <section id="tactile-materials-section" className="py-20 sm:py-28 bg-[#EFEAE2]/50 border-t border-[#1C1A18]/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <span className="text-[10.5px] font-semibold tracking-[0.25em] uppercase text-[#9E8265] block mb-2">
              MATERIAL AUTHENTICITY
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1A18] tracking-tight font-normal">
              Raw Elements & Tactile Finishes
            </h2>
            <p className="text-sm sm:text-base text-[#806B59] mt-2.5 font-normal max-w-xl leading-relaxed">
              We select materials that honor the passage of time—yielding textures that become more characterful and soulful with every year of use.
            </p>
          </div>

          <button
            onClick={handleRequestSampleBox}
            className="inline-flex items-center gap-2.5 bg-[#1C1A18] hover:bg-[#3E3834] text-[#FBF9F5] px-6 py-3.5 rounded-[3px] text-xs uppercase font-medium tracking-[0.16em] transition-all self-start md:self-end shadow-xs"
          >
            <Box className="w-3.5 h-3.5 text-[#D9CDBE]" />
            <span>Request Swatch Box</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 4 Materials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {materials.map((mat) => (
            <div
              key={mat.id}
              className="bg-[#FFFFFF] p-6 rounded-lg border border-[#1C1A18]/8 shadow-[0_2px_14px_rgba(28,26,24,0.03)] flex flex-col justify-between hover:shadow-[0_12px_28px_rgba(28,26,24,0.06)] transition-all duration-300 transform hover:-translate-y-1"
            >
              <div>
                {/* Visual Swatch Pill */}
                <div className="flex items-center justify-between mb-5">
                  <div
                    className="w-10 h-10 rounded-full border border-[#1C1A18]/15 shadow-inner"
                    style={{ backgroundColor: mat.color }}
                  />
                  <span className="text-[9.5px] font-mono uppercase tracking-widest text-[#806B59] bg-[#EFEAE2] px-2 py-1 rounded-[2px]">
                    AUTHENTIC
                  </span>
                </div>

                <h3 className="font-serif text-xl text-[#1C1A18] font-normal tracking-tight">
                  {mat.name}
                </h3>
                <span className="text-[11px] text-[#9E8265] font-medium tracking-wide block mt-1">
                  {mat.origin}
                </span>

                <p className="text-xs text-[#806B59] mt-3 leading-relaxed font-normal">
                  {mat.desc}
                </p>
              </div>

              {/* Finishes List */}
              <div className="pt-5 mt-5 border-t border-[#1C1A18]/8">
                <span className="text-[10px] uppercase tracking-wider text-[#806B59] font-medium block mb-2">
                  Atelier Variants:
                </span>
                <div className="space-y-1">
                  {mat.swatches.map((s, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-[#1C1A18]/80 font-normal">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9E8265]" />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Complimentary Swatch Box Banner */}
        <div className="mt-10 sm:mt-14 p-6 sm:p-8 bg-[#F5F1EB] rounded-lg border border-[#1C1A18]/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#FFFFFF] flex items-center justify-center text-[#806B59] shrink-0 border border-[#1C1A18]/10">
              <Sparkles className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div>
              <h4 className="font-serif text-base sm:text-lg text-[#1C1A18] font-normal">
                Complimentary Architect & Designer Swatch Box
              </h4>
              <p className="text-xs sm:text-[13px] text-[#806B59] mt-0.5">
                Curated sample kit delivered directly to your studio or residence with express courier tracking.
              </p>
            </div>
          </div>

          <button
            onClick={handleRequestSampleBox}
            className="w-full sm:w-auto px-6 py-3 bg-[#FFFFFF] hover:bg-[#1C1A18] hover:text-[#FBF9F5] text-[#1C1A18] border border-[#1C1A18]/20 rounded-[3px] text-xs uppercase font-medium tracking-[0.16em] transition-colors shrink-0"
          >
            Order Sample Kit
          </button>
        </div>

      </div>
    </section>
  );
};
