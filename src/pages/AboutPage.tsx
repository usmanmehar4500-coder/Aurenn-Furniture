import React from 'react';
import { useShop } from '../context/ShopContext';
import { IMAGES } from '../data/images';
import { ArrowRight, Compass, Feather, Trees, Sparkles } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { setCurrentPage } = useShop();

  return (
    <div id="about-page" className="w-full">
      {/* Editorial Hero Header */}
      <section className="relative w-full py-20 sm:py-28 bg-[#EFEAE2] border-b border-[#252321]/5 text-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#806B59] block mb-3">
            OUR ESSENCE & STORY
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#1C1A18] font-normal leading-[1.1] mb-6">
            Furniture Conceived for Human Stillness
          </h1>
          <p className="text-base sm:text-lg text-[#806B59] leading-relaxed font-normal max-w-2xl mx-auto">
            Auren Living was founded on the quiet belief that the spaces we inhabit directly shape our daily tranquility, creativity, and connection.
          </p>
        </div>
      </section>

      {/* Large Lifestyle Visual */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-12 mb-20">
        <div className="aspect-[16/9] sm:aspect-[21/9] rounded-lg sm:rounded-xl overflow-hidden shadow-lg bg-[#EFEAE2]">
          <img
            src={IMAGES.aboutStudio}
            alt="Auren Living design atelier and architectural showcase"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Brand Story Narrative (Split Columns) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#806B59] block mb-2">
              THE MANIFESTO
            </span>
            <h2 className="font-serif text-3xl text-[#1C1A18] leading-tight font-normal">
              Rejecting Fast Trends for Enduring Proportion
            </h2>
          </div>

          <div className="md:col-span-7 space-y-5 text-sm sm:text-base text-[#1C1A18]/80 leading-relaxed font-normal">
            <p>
              In an era dominated by seasonal turnover and synthetic composites, Auren Living was born from an intentional pause. We asked: What does it mean to create a piece of furniture that you will cherish thirty years from now?
            </p>
            <p>
              We collaborate exclusively with master craftsmen and generational workshops across Northern and Southern Europe. Each dining table, credenza, and armchair is constructed from solid hardwood timbers, hand-selected Belgian linens, and unhurried natural finishes that celebrate grain, texture, and organic imperfection.
            </p>
            <p>
              Rather than overwhelming a room, our designs exist in calm harmony with natural daylight and the rhythm of domestic life.
            </p>
          </div>
        </div>
      </section>

      {/* Materials & Craftsmanship Section */}
      <section className="bg-[#EFEAE2]/60 py-20 sm:py-28 border-y border-[#252321]/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#806B59] block mb-2">
              HONEST ORIGINS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#252321] font-normal">
              Material Integrity Above All
            </h2>
            <p className="text-sm text-[#806B59] mt-3 font-normal">
              We never conceal inferior substrates under plastic veneers. Every surface is authentic, tactile, and repairable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#FFFFFF] p-8 rounded-lg border border-[#252321]/8 shadow-xs">
              <Trees className="w-6 h-6 text-[#806B59] mb-4 stroke-[1.6]" />
              <h3 className="font-serif text-xl text-[#252321] mb-2 font-medium">FSC European Oak</h3>
              <p className="text-xs text-[#806B59] leading-relaxed">
                Slow-growth White Oak and Beech harvested under strict certified replanting regimens. Finished exclusively with breathable plant-based oils that let wood breathe.
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-8 rounded-lg border border-[#252321]/8 shadow-xs">
              <Feather className="w-6 h-6 text-[#806B59] mb-4 stroke-[1.6]" />
              <h3 className="font-serif text-xl text-[#252321] mb-2 font-medium">Belgian Flax & Bouclé</h3>
              <p className="text-xs text-[#806B59] leading-relaxed">
                Woven by heritage mills without hazardous PFAS chemicals or halogenated flame retardants. Soft to the hand, naturally hypoallergenic, and deeply resilient.
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-8 rounded-lg border border-[#252321]/8 shadow-xs">
              <Sparkles className="w-6 h-6 text-[#806B59] mb-4 stroke-[1.6]" />
              <h3 className="font-serif text-xl text-[#252321] mb-2 font-medium">Roman Travertine</h3>
              <p className="text-xs text-[#806B59] leading-relaxed">
                Honed from ancient Italian mineral quarries. Each slab displays unique natural voids, crystalline formations, and warm oatmeal hues shaped over geological millennia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA to Shop */}
      <section className="py-20 text-center max-w-2xl mx-auto px-4">
        <h3 className="font-serif text-2xl sm:text-3xl text-[#252321] mb-4 font-normal">
          Experience the Difference in Your Home
        </h3>
        <p className="text-sm text-[#806B59] mb-8">
          Browse our collections and bring lasting architectural warmth into your everyday environment.
        </p>
        <button
          onClick={() => setCurrentPage('shop')}
          className="bg-[#252321] hover:bg-[#3E3834] text-[#F7F4EF] px-8 py-3.5 rounded-[3px] text-xs uppercase font-medium tracking-[0.16em] inline-flex items-center gap-2"
        >
          <span>Explore All Furniture</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </section>
    </div>
  );
};
