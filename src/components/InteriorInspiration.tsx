import { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { INSPIRATION_GALLERY, GalleryItem } from '../data/furnitureData';

export default function InteriorInspiration() {
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);

  return (
    <section className="py-24 sm:py-36 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Editorial Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <span className="text-xs uppercase tracking-[0.25em] font-medium text-[#A38A6D] block mb-2">
            Architectural Context
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#222120] font-normal tracking-tight mb-4">
            Spaces That Inspire
          </h2>
          <p className="text-sm sm:text-base text-[#222120]/75 font-light leading-relaxed">
            Realized residences celebrating natural daylight, architectural stillness, and purposeful furniture placement.
          </p>
        </div>

        {/* Asymmetrical Editorial Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Main Large Feature */}
          <div
            onClick={() => setActiveLightboxItem(INSPIRATION_GALLERY[0])}
            className="md:col-span-8 group relative aspect-[16/10] overflow-hidden bg-[#E8E2D8] cursor-pointer"
          >
            <img
              src={INSPIRATION_GALLERY[0].image}
              alt={INSPIRATION_GALLERY[0].title}
              className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-104"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#151312]/80 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
            
            <div className="absolute inset-x-6 bottom-6 flex items-end justify-between text-white">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal">
                  {INSPIRATION_GALLERY[0].title}
                </h3>
                <p className="text-xs text-white/80 font-light tracking-wide mt-1">
                  {INSPIRATION_GALLERY[0].subtitle}
                </p>
              </div>
              <div className="p-2 rounded-full border border-white/40 text-white group-hover:bg-white group-hover:text-[#151312] transition-colors">
                <Maximize2 className="w-3.5 h-3.5 stroke-[1.5]" />
              </div>
            </div>
          </div>

          {/* Right Column Portrait Feature */}
          <div
            onClick={() => setActiveLightboxItem(INSPIRATION_GALLERY[1])}
            className="md:col-span-4 group relative aspect-[3/4] md:aspect-auto overflow-hidden bg-[#E8E2D8] cursor-pointer"
          >
            <img
              src={INSPIRATION_GALLERY[1].image}
              alt={INSPIRATION_GALLERY[1].title}
              className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-104"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#151312]/80 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
            
            <div className="absolute inset-x-6 bottom-6 text-white">
              <h3 className="font-serif text-xl sm:text-2xl font-normal">
                {INSPIRATION_GALLERY[1].title}
              </h3>
              <p className="text-xs text-white/80 font-light tracking-wide mt-1">
                {INSPIRATION_GALLERY[1].subtitle}
              </p>
            </div>
          </div>

          {/* Bottom Row - 3 Balanced Gallery Cards */}
          <div
            onClick={() => setActiveLightboxItem(INSPIRATION_GALLERY[2])}
            className="md:col-span-4 group relative aspect-[4/3] overflow-hidden bg-[#E8E2D8] cursor-pointer"
          >
            <img
              src={INSPIRATION_GALLERY[2].image}
              alt={INSPIRATION_GALLERY[2].title}
              className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-104"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#151312]/75 via-transparent to-transparent" />
            <div className="absolute inset-x-5 bottom-5 text-white">
              <h3 className="font-serif text-lg font-normal">
                {INSPIRATION_GALLERY[2].title}
              </h3>
              <p className="text-[11px] text-white/80 font-light tracking-wide mt-0.5">
                {INSPIRATION_GALLERY[2].subtitle}
              </p>
            </div>
          </div>

          <div
            onClick={() => setActiveLightboxItem(INSPIRATION_GALLERY[3])}
            className="md:col-span-4 group relative aspect-[4/3] overflow-hidden bg-[#E8E2D8] cursor-pointer"
          >
            <img
              src={INSPIRATION_GALLERY[3].image}
              alt={INSPIRATION_GALLERY[3].title}
              className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-104"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#151312]/75 via-transparent to-transparent" />
            <div className="absolute inset-x-5 bottom-5 text-white">
              <h3 className="font-serif text-lg font-normal">
                {INSPIRATION_GALLERY[3].title}
              </h3>
              <p className="text-[11px] text-white/80 font-light tracking-wide mt-0.5">
                {INSPIRATION_GALLERY[3].subtitle}
              </p>
            </div>
          </div>

          <div
            onClick={() => setActiveLightboxItem(INSPIRATION_GALLERY[4])}
            className="md:col-span-4 group relative aspect-[4/3] overflow-hidden bg-[#E8E2D8] cursor-pointer"
          >
            <img
              src={INSPIRATION_GALLERY[4].image}
              alt={INSPIRATION_GALLERY[4].title}
              className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-104"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#151312]/75 via-transparent to-transparent" />
            <div className="absolute inset-x-5 bottom-5 text-white">
              <h3 className="font-serif text-lg font-normal">
                {INSPIRATION_GALLERY[4].title}
              </h3>
              <p className="text-[11px] text-white/80 font-light tracking-wide mt-0.5">
                {INSPIRATION_GALLERY[4].subtitle}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* In-Page Editorial Lightbox Modal (stays on same page) */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-[#151312]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveLightboxItem(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#FAF8F5] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveLightboxItem(null)}
              aria-label="Close viewer"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#151312]/70 text-white hover:bg-[#151312] transition-colors"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#E8E2D8]">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#FAF8F5]">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#A38A6D] font-medium block mb-1">
                  Architectural Residence Study
                </span>
                <h3 className="font-serif text-2xl text-[#222120] font-normal">
                  {activeLightboxItem.title}
                </h3>
                <p className="text-xs text-[#222120]/70 font-light mt-1">
                  {activeLightboxItem.subtitle}
                </p>
              </div>
              <button
                onClick={() => setActiveLightboxItem(null)}
                className="px-5 py-2.5 bg-[#222120] text-white text-xs uppercase tracking-wider font-medium hover:bg-[#151312] transition-colors self-start sm:self-auto"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
