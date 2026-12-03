import { useState } from 'react';
import { ArrowUpRight, Bookmark, Eye } from 'lucide-react';
import { PRODUCTS, Product } from '../data/furnitureData';

interface SelectedProductsProps {
  onViewDetails: (product: Product) => void;
  onInquire: (productName: string) => void;
  onToggleSave: (productId: string) => void;
  savedProductIds: string[];
  activeFilter?: string;
  onFilterChange?: (filter: string) => void;
}

export default function SelectedProducts({
  onViewDetails,
  onInquire,
  onToggleSave,
  savedProductIds,
  activeFilter = 'All',
  onFilterChange
}: SelectedProductsProps) {
  const [localFilter, setLocalFilter] = useState<string>('All');
  const currentFilter = onFilterChange ? activeFilter : localFilter;

  const handleFilterClick = (filter: string) => {
    if (onFilterChange) {
      onFilterChange(filter);
    } else {
      setLocalFilter(filter);
    }
  };

  const categories = ['All', 'Living', 'Dining', 'Accent'];

  const filteredProducts = currentFilter === 'All'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === currentFilter);

  return (
    <section id="products" className="py-24 sm:py-32 bg-[#F3EFEA]/40 border-t border-[#222120]/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header & Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#A38A6D] block mb-2">
              Curated Portfolio
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#222120] font-normal tracking-tight">
              Selected Pieces
            </h2>
          </div>

          {/* Interactive Category Tabs (Permitted by constitution as functional state buttons) */}
          <div className="flex items-center gap-1 p-1 bg-[#FAF8F5] border border-[#222120]/10 self-start md:self-auto overflow-x-auto max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleFilterClick(cat)}
                className={`px-4 py-2 text-xs font-medium tracking-wider uppercase transition-all whitespace-nowrap ${
                  currentFilter === cat
                    ? 'bg-[#222120] text-[#FAF8F5]'
                    : 'text-[#222120]/70 hover:text-[#222120]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Products Desktop / 2 Tablet / 1-2 Mobile Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {filteredProducts.map((product) => {
            const isSaved = savedProductIds.includes(product.id);
            return (
              <div
                key={product.id}
                className="group flex flex-col justify-between bg-[#FAF8F5] p-4 sm:p-5 border border-[#222120]/10 transition-all duration-300 hover:shadow-lg hover:border-[#222120]/20"
              >
                {/* Product Image Frame */}
                <div className="relative aspect-[4/3] sm:aspect-square w-full overflow-hidden bg-[#E8E2D8] mb-5">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />

                  {/* Bookmark / Save affordance */}
                  <button
                    onClick={() => onToggleSave(product.id)}
                    aria-label={isSaved ? 'Remove from saved' : 'Save piece'}
                    className={`absolute top-3 right-3 p-2 rounded-full transition-all ${
                      isSaved
                        ? 'bg-[#A38A6D] text-white shadow-sm'
                        : 'bg-[#FAF8F5]/80 backdrop-blur-xs text-[#222120] hover:bg-white'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5 stroke-[1.8] fill-current" />
                  </button>

                  {/* Quick View Details Button on Hover */}
                  <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => onViewDetails(product)}
                      className="w-full py-2.5 bg-[#FAF8F5]/95 backdrop-blur-xs text-[#222120] text-xs uppercase tracking-wider font-medium hover:bg-white flex items-center justify-center gap-1.5 shadow-sm border border-[#222120]/10"
                    >
                      <Eye className="w-3.5 h-3.5 stroke-[1.5]" />
                      <span>View Details</span>
                    </button>
                  </div>
                </div>

                {/* Product Information */}
                <div className="flex-1 flex flex-col justify-between">
                  <div className="space-y-1 mb-4">
                    {/* Unboxed clean metadata (Zero-pill rule compliant) */}
                    <div className="text-[11px] uppercase tracking-wider text-[#A38A6D] font-medium">
                      {product.category} · {product.room}
                    </div>

                    <h3 className="font-serif text-xl text-[#222120] font-medium leading-snug group-hover:text-[#A38A6D] transition-colors">
                      {product.name}
                    </h3>

                    {product.priceFormatted && (
                      <div className="font-serif text-base text-[#A38A6D] font-normal pt-0.5">
                        {product.priceFormatted}
                      </div>
                    )}

                    <p className="text-xs text-[#222120]/70 font-light line-clamp-1 pt-1">
                      {product.material}
                    </p>
                  </div>

                  {/* Action Elements: View Details & Order Material Swatches */}
                  <div className="pt-4 border-t border-[#222120]/10 space-y-2">
                    <button
                      onClick={() => onInquire(product.name)}
                      className="w-full py-2.5 bg-[#222120] text-[#FAF8F5] text-xs uppercase tracking-widest font-medium hover:bg-[#151312] transition-colors flex items-center justify-center gap-1.5"
                    >
                      <span>Order Swatches</span>
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5]" />
                    </button>

                    <button
                      onClick={() => onViewDetails(product)}
                      className="w-full py-1 text-center text-xs tracking-wider text-[#222120]/70 hover:text-[#222120] transition-colors font-medium underline underline-offset-4 decoration-[#222120]/30 hover:decoration-[#222120]"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
