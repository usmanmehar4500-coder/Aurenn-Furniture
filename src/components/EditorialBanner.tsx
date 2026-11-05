import React from 'react';
import { useShop } from '../context/ShopContext';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/images';

export const EditorialBanner: React.FC = () => {
  const { setCurrentPage, setSelectedRoomFilter } = useShop();

  const handleExplore = () => {
    setSelectedRoomFilter('living-room');
    setCurrentPage('shop');
  };

  const handleOurStory = () => {
    setCurrentPage('about');
  };

  return (
    <section id="editorial-lifestyle-banner" className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-[#EFEAE2] rounded-lg sm:rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(28,26,24,0.05)] grid grid-cols-1 lg:grid-cols-12 items-center border border-[#1C1A18]/6">
        
        {/* Left Editorial Text Area (5 cols) */}
        <div className="lg:col-span-5 p-8 sm:p-12 lg:p-16 flex flex-col justify-center text-left">
          <span className="text-[10.5px] font-semibold tracking-[0.25em] uppercase text-[#9E8265] block mb-3">
            ATELIER CRAFTSMANSHIP
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#1C1A18] font-normal leading-[1.12] mb-5 tracking-tight">
            The Art of Architectural Restraint
          </h2>

          <p className="text-sm sm:text-base text-[#1C1A18]/80 leading-relaxed font-normal mb-8 max-w-md">
            We reject the disposable in favor of forms that gather patina and purpose. Every joint is mortise-and-tenon engineered, each fabric chosen for tactile warmth, and every stone slab hand-honed by European craftsmen.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              onClick={handleExplore}
              className="inline-flex items-center justify-center gap-2.5 bg-[#1C1A18] text-[#FBF9F5] hover:bg-[#3E3834] px-7 py-3.5 rounded-[3px] text-xs font-medium tracking-[0.16em] uppercase transition-all duration-200 transform hover:-translate-y-0.5 shadow-sm"
            >
              <span>EXPLORE LIVING</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={handleOurStory}
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-[3px] text-xs font-medium tracking-[0.16em] uppercase text-[#1C1A18] hover:text-[#9E8265] transition-colors"
            >
              <span>Our Philosophy</span>
            </button>
          </div>
        </div>

        {/* Right Lifestyle Image (7 cols) */}
        <div className="lg:col-span-7 h-[360px] sm:h-[460px] lg:h-[560px] relative overflow-hidden">
          <img
            src={IMAGES.editorialLounge}
            alt="Auren Living – Sculptural lounge chair and travertine table in tranquil morning light"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover object-center transform scale-100 hover:scale-105 transition-transform duration-1000 ease-out"
          />
          <div className="absolute inset-0 bg-[#1C1A18]/5 pointer-events-none" />
        </div>

      </div>
    </section>
  );
};
