import React, { useState, useMemo } from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';
import { ArrowRight } from 'lucide-react';
import { RoomType } from '../types';

export const BestSellers: React.FC = () => {
  const { setCurrentPage, setSelectedRoomFilter } = useShop();
  const [activeSpace, setActiveSpace] = useState<RoomType>('all');

  const spaces: { id: RoomType; label: string }[] = [
    { id: 'all', label: 'All Curations' },
    { id: 'living-room', label: 'Living' },
    { id: 'dining-room', label: 'Dining' },
    { id: 'bedroom', label: 'Bedroom' },
    { id: 'home-office', label: 'Office' },
    { id: 'outdoor', label: 'Outdoor' },
  ];

  const displayedProducts = useMemo(() => {
    if (activeSpace === 'all') {
      return PRODUCTS.filter(p => p.featured || p.isBestseller).slice(0, 4);
    }
    return PRODUCTS.filter(p => p.room === activeSpace).slice(0, 4);
  }, [activeSpace]);

  const handleViewAll = () => {
    setSelectedRoomFilter(activeSpace);
    setCurrentPage('shop');
  };

  return (
    <section id="best-sellers-section" className="py-16 sm:py-24 bg-[#EFEAE2]/30 border-t border-[#1C1A18]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 sm:mb-12 gap-6">
          <div>
            <span className="text-[10.5px] font-semibold tracking-[0.25em] uppercase text-[#9E8265] block mb-2">
              CURATED ATELIER SELECTIONS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1A18] tracking-tight font-normal">
              Signature Masterpieces
            </h2>
            <p className="text-sm sm:text-base text-[#806B59] mt-2 font-normal max-w-lg leading-relaxed">
              Quiet architectural contours, tactile Italian bouclé, and sustainably harvested European hardwoods.
            </p>
          </div>

          {/* Interactive Space Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 border-b border-[#1C1A18]/10 pb-2 sm:pb-0 sm:border-b-0">
            {spaces.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveSpace(tab.id)}
                className={`px-3.5 py-1.5 rounded-[2px] text-xs uppercase tracking-[0.14em] font-medium transition-all ${
                  activeSpace === tab.id
                    ? 'bg-[#1C1A18] text-[#FBF9F5] shadow-xs'
                    : 'text-[#806B59] hover:text-[#1C1A18] hover:bg-[#1C1A18]/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 transition-opacity duration-300">
          {displayedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All creations button */}
        <div className="mt-10 sm:mt-14 text-center">
          <button
            onClick={handleViewAll}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#1C1A18] hover:text-[#9E8265] transition-colors pb-1 border-b border-[#1C1A18]/25 hover:border-[#9E8265]"
          >
            <span>Explore All {activeSpace === 'all' ? 'Furniture' : spaces.find(s => s.id === activeSpace)?.label} Pieces</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
