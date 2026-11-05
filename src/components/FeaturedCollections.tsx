import React from 'react';
import { useShop } from '../context/ShopContext';
import { FEATURED_COLLECTIONS } from '../data/categories';
import { ArrowRight } from 'lucide-react';

export const FeaturedCollections: React.FC = () => {
  const { navigateToShopWithFilter } = useShop();

  return (
    <section id="featured-collections-section" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
        <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#806B59] block mb-2">
          CURATED EDITIONS
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#252321] tracking-tight font-normal">
          Featured Collections
        </h2>
        <p className="text-sm sm:text-base text-[#806B59] mt-2 font-normal">
          Distinctive aesthetic narratives united by honest materiality and enduring proportions.
        </p>
      </div>

      {/* 3 Large Collection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {FEATURED_COLLECTIONS.map((col) => (
          <div
            key={col.id}
            id={`collection-card-${col.id}`}
            onClick={() => navigateToShopWithFilter(col.room)}
            className="group relative cursor-pointer overflow-hidden rounded-lg sm:rounded-xl shadow-[0_4px_20px_rgba(37,35,33,0.06)] bg-[#EFEAE2] flex flex-col justify-end aspect-[4/5] p-6 sm:p-8 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl"
          >
            {/* Background Image */}
            <div className="absolute inset-0 w-full h-full overflow-hidden">
              <img
                src={col.image}
                alt={col.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#252321]/90 via-[#252321]/45 to-transparent transition-opacity duration-300 group-hover:opacity-95" />

            {/* Card Content */}
            <div className="relative z-10 text-left transition-transform duration-300 transform group-hover:-translate-y-1">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#D9CDBE] font-medium block mb-1.5">
                {col.subtitle}
              </span>
              <h3 className="font-serif text-2xl text-[#F7F4EF] font-normal tracking-wide mb-2">
                {col.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-[#EFEAE2]/90 leading-relaxed font-normal mb-4 line-clamp-2">
                {col.description}
              </p>
              
              <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#F7F4EF] group-hover:text-[#D9CDBE] transition-colors">
                <span>Explore Collection</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
