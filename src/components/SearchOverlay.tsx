import { useState } from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { PRODUCTS, Product } from '../data/furnitureData';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export default function SearchOverlay({ isOpen, onClose, onSelectProduct }: SearchOverlayProps) {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const results = query.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.room.toLowerCase().includes(query.toLowerCase()) ||
          p.material.toLowerCase().includes(query.toLowerCase())
      )
    : PRODUCTS;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#151312]/80 backdrop-blur-sm flex items-start justify-center pt-20 px-4 sm:px-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FAF8F5] shadow-2xl p-6 sm:p-8 border border-[#222120]/10 max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 pb-4 border-b border-[#222120]/15">
          <Search className="w-5 h-5 text-[#A38A6D] stroke-[1.5]" />
          <input
            type="text"
            autoFocus
            placeholder="Search by piece, timber, material, or room..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-base sm:text-lg text-[#222120] placeholder-[#222120]/40 focus:outline-none font-light"
          />
          <button
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 text-[#222120]/60 hover:text-[#222120] transition-colors"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Suggestion / Quick Keywords */}
        <div className="pt-3 pb-4 flex items-center gap-2 overflow-x-auto text-[11px] uppercase tracking-wider text-[#222120]/60">
          <span>Quick:</span>
          {['Living', 'Dining', 'Bouclé', 'Oak', 'Travertine'].map((kw) => (
            <button
              key={kw}
              onClick={() => setQuery(kw)}
              className="px-2.5 py-1 bg-[#F3EFEA] hover:bg-[#E8E2D8] text-[#222120] transition-colors whitespace-nowrap"
            >
              {kw}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto divide-y divide-[#222120]/10 pt-2">
          {results.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#222120]/60 font-light">
              No pieces found matching &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((product) => (
              <div
                key={product.id}
                onClick={() => {
                  onSelectProduct(product);
                  onClose();
                }}
                className="py-3.5 flex items-center justify-between group cursor-pointer hover:bg-[#F3EFEA]/50 px-2 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-14 h-14 object-cover bg-[#E8E2D8]"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#A38A6D] font-medium block">
                      {product.category} · {product.room}
                    </span>
                    <h3 className="font-serif text-lg text-[#222120] group-hover:text-[#A38A6D] transition-colors">
                      {product.name}
                    </h3>
                    {product.priceFormatted && (
                      <div className="font-serif text-xs text-[#A38A6D] font-medium">
                        {product.priceFormatted}
                      </div>
                    )}
                    <p className="text-xs text-[#222120]/60 font-light truncate max-w-xs sm:max-w-md">
                      {product.material}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-xs text-[#222120]/60 group-hover:text-[#222120] uppercase tracking-wider font-medium">
                  <span className="hidden sm:inline">Details</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[1.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
