import React from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';
import { ArrowRight, Sparkles } from 'lucide-react';

export const NewArrivals: React.FC = () => {
  const { setCurrentPage, setSelectedRoomFilter } = useShop();

  // Top 4 new arrival pieces
  const newArrivals = PRODUCTS.filter(p => p.isNew).slice(0, 4);

  const handleExploreNew = () => {
    setSelectedRoomFilter('all');
    setCurrentPage('shop');
  };

  if (newArrivals.length === 0) return null;

  return (
    <section id="new-arrivals-section" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#1C1A18]/5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-14 gap-4">
        <div>
          <span className="text-[10.5px] font-semibold tracking-[0.25em] uppercase text-[#9E8265] block mb-2">
            ATELIER RELEASES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1A18] tracking-tight font-normal">
            New Additions & Recent Forms
          </h2>
          <p className="text-sm sm:text-base text-[#806B59] mt-2 font-normal max-w-lg leading-relaxed">
            Recently completed silhouettes from our European workshops, exploring fluted woodwork, brushed bronze, and unbleached Belgian linen.
          </p>
        </div>

        <button
          onClick={handleExploreNew}
          className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#1C1A18] hover:text-[#9E8265] transition-colors group self-start sm:self-end pb-1 border-b border-[#1C1A18]/20 hover:border-[#9E8265]"
        >
          <span>Discover New Forms</span>
          <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
        {newArrivals.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};
