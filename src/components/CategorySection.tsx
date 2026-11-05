import React from 'react';
import { useShop } from '../context/ShopContext';
import { ROOM_CATEGORIES } from '../data/categories';
import { ArrowRight } from 'lucide-react';

export const CategorySection: React.FC = () => {
  const { navigateToShopWithFilter } = useShop();

  return (
    <section id="shop-by-category-section" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-4">
        <div>
          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#806B59] block mb-2">
            SHOP BY SPACE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#252321] tracking-tight font-normal">
            Furniture for Every Room
          </h2>
          <p className="text-sm sm:text-base text-[#806B59] max-w-xl mt-2 font-normal">
            Explore thoughtfully designed pieces made to bring comfort and character to every corner of your home.
          </p>
        </div>

        <button
          onClick={() => navigateToShopWithFilter('all')}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium tracking-wider uppercase text-[#252321] hover:text-[#806B59] transition-colors group self-start md:self-end pb-1 border-b border-[#252321]/20 hover:border-[#806B59]"
        >
          <span>View All Furniture</span>
          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Five Category Cards Grid (Responsive: 1-2 on mobile, 3 on tablet, 5 on desktop) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
        {ROOM_CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            id={`category-card-${cat.id}`}
            onClick={() => navigateToShopWithFilter(cat.id)}
            className="group relative cursor-pointer overflow-hidden rounded-lg sm:rounded-xl shadow-[0_4px_16px_rgba(37,35,33,0.05)] aspect-[3/4] bg-[#EFEAE2] flex flex-col justify-end p-4 sm:p-5 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
          >
            {/* Background Image with Zoom on Hover */}
            <div className="absolute inset-0 w-full h-full overflow-hidden">
              <img
                src={cat.image}
                alt={cat.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>

            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#252321]/85 via-[#252321]/30 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

            {/* Content Container */}
            <div className="relative z-10 transition-transform duration-300 transform group-hover:-translate-y-1">
              <h3 className="font-serif text-lg sm:text-xl text-[#F7F4EF] font-medium tracking-wide">
                {cat.title}
              </h3>
              <p className="text-[11px] sm:text-xs text-[#D9CDBE] tracking-wider mt-0.5 font-normal">
                {cat.productCount} Products
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
