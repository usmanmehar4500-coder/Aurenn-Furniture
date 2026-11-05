import React from 'react';
import { useShop } from '../context/ShopContext';
import { ArrowRight, Compass } from 'lucide-react';
import { IMAGES } from '../data/images';

export const Hero: React.FC = () => {
  const { setCurrentPage, setSelectedRoomFilter } = useShop();

  const handleExploreCollection = () => {
    setSelectedRoomFilter('all');
    setCurrentPage('shop');
  };

  const handleDiscoverStory = () => {
    setCurrentPage('about');
  };

  return (
    <section id="hero-section" className="relative w-full overflow-hidden px-4 sm:px-6 lg:px-8 pt-3 pb-8 sm:pb-14">
      <div className="max-w-7xl mx-auto">
        {/* Full-Width Luxury Living-Room Hero Container */}
        <div className="relative rounded-lg sm:rounded-2xl overflow-hidden shadow-[0_12px_40px_rgba(28,26,24,0.08)] min-h-[560px] sm:min-h-[620px] lg:min-h-[680px] flex items-center">
          
          {/* Background Image with Slow Parallax/Zoom */}
          <div className="absolute inset-0 w-full h-full">
            <img 
              src={IMAGES.heroInterior}
              alt="Auren Living – Architectural luxury living room with curved Italian bouclé sofa and natural European oak furniture"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transform scale-100 transition-transform duration-1000 ease-out hover:scale-[1.02]"
              loading="eager"
            />
          </div>

          {/* Luxury Editorial Light Reflection & Gradient Veil */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FBF9F5]/95 via-[#FBF9F5]/80 to-transparent sm:via-[#FBF9F5]/65 w-full sm:w-4/5 lg:w-3/5" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FBF9F5]/70 via-transparent to-transparent sm:hidden" />
          <div className="absolute inset-0 bg-[#1C1A18]/5 pointer-events-none" />

          {/* Floating Subtle Ambient Dust Reflections */}
          <div className="absolute top-1/4 right-1/4 w-32 h-32 rounded-full bg-[#EFEAE2]/30 blur-2xl pointer-events-none animate-pulse duration-1000" />

          {/* Hero Content Box */}
          <div className="relative z-10 p-6 sm:p-12 lg:p-16 max-w-xl text-left">
            
            {/* Small uppercase eyebrow */}
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-8 h-[1px] bg-[#9E8265]" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#9E8265]">
                AUREN LIVING · ATELIER EDITION
              </span>
            </div>

            {/* Headline required: "Designed for the Way You Live" */}
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#1C1A18] font-normal leading-[1.08] tracking-[-0.01em] mb-4 sm:mb-5">
              Designed for the Way You Live
            </h1>

            {/* Short Craftsmanship-focused Description */}
            <p className="text-sm sm:text-base lg:text-[17px] text-[#1C1A18]/80 leading-relaxed max-w-lg mb-8 font-normal">
              Honoring architectural proportions, tactile Italian bouclé, and sustainable European hardwoods. Bespoke furniture crafted with unhurried care for enduring, tranquil spaces.
            </p>

            {/* Dual CTAs required: "Explore Collection" and "Discover Our Story" */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                id="hero-explore-collection-btn"
                onClick={handleExploreCollection}
                className="inline-flex items-center justify-center gap-2.5 bg-[#1C1A18] text-[#FBF9F5] hover:bg-[#3E3834] px-8 py-3.5 rounded-[3px] text-xs font-medium tracking-[0.16em] uppercase transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
              >
                <span>EXPLORE COLLECTION</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                id="hero-discover-story-btn"
                onClick={handleDiscoverStory}
                className="inline-flex items-center justify-center gap-2 bg-[#FBF9F5]/90 backdrop-blur-sm text-[#1C1A18] border border-[#1C1A18]/25 hover:bg-[#1C1A18] hover:text-[#FBF9F5] hover:border-[#1C1A18] px-8 py-3.5 rounded-[3px] text-xs font-medium tracking-[0.16em] uppercase transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>DISCOVER OUR STORY</span>
              </button>
            </div>

            {/* Architectural Trust Points (Unboxed metadata) */}
            <div className="mt-10 pt-6 border-t border-[#1C1A18]/10 hidden sm:flex items-center gap-6 text-[11px] text-[#806B59] uppercase tracking-wider">
              <span>European FSC Solid Woods</span>
              <span className="text-[#B8A99A]">·</span>
              <span>Italian Mill Bouclé</span>
              <span className="text-[#B8A99A]">·</span>
              <span>Bespoke Commissions</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
