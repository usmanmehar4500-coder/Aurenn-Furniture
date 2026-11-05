import React, { useState, useMemo } from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { Search, X, ArrowRight } from 'lucide-react';
import { PRICE_INQUIRY_LABEL } from '../utils/format';

export const SearchModal: React.FC = () => {
  const { searchOpen, setSearchOpen, openProductDetail } = useShop();
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return PRODUCTS.filter(
      p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.room.toLowerCase().includes(q) ||
        p.materials.some(m => m.toLowerCase().includes(q)) ||
        p.description.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  if (!searchOpen) return null;

  const handleSelectProduct = (product: any) => {
    setSearchOpen(false);
    setQuery('');
    openProductDetail(product);
  };

  const popularSearches = ['Bouclé Sofa', 'Oak Dining Table', 'Travertine Coffee Table', 'Lounge Chair', 'Writing Desk', 'Sideboard'];

  return (
    <div 
      id="search-modal-backdrop"
      className="fixed inset-0 z-50 bg-[#252321]/70 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4 animate-in fade-in duration-200"
      onClick={() => setSearchOpen(false)}
    >
      <div 
        id="search-modal-container"
        className="w-full max-w-2xl bg-[#F7F4EF] rounded-lg shadow-2xl border border-[#252321]/15 overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header Input */}
        <div className="p-4 sm:p-5 border-b border-[#252321]/10 flex items-center gap-3 bg-[#FFFFFF]">
          <Search className="w-5 h-5 text-[#806B59] shrink-0" />
          <input
            id="search-catalog-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by furniture name, material, or space..."
            autoFocus
            className="w-full bg-transparent text-sm sm:text-base text-[#252321] placeholder-[#806B59]/60 focus:outline-none"
          />
          <button
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="p-1.5 text-[#252321] hover:text-[#806B59] rounded-full hover:bg-[#F7F4EF]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Suggestions & Results */}
        <div className="p-5 max-h-[60vh] overflow-y-auto">
          {/* Quick Keywords when query is empty */}
          {!query.trim() && (
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#806B59] font-medium mb-3">
                Suggested Searches
              </p>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-3 py-1.5 bg-[#EFEAE2] hover:bg-[#D9CDBE] text-[#252321] text-xs rounded-[3px] transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Results List */}
          {query.trim() && (
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#806B59] font-medium mb-3">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'Result' : 'Results'} Found
              </p>

              {filteredProducts.length === 0 ? (
                <div className="text-center py-8 text-sm text-[#806B59]">
                  No matching furniture found for "{query}". Try searching for oak, bouclé, sofa, or chair.
                </div>
              ) : (
                <div className="divide-y divide-[#252321]/8">
                  {filteredProducts.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => handleSelectProduct(p)}
                      className="py-3 flex items-center justify-between gap-4 hover:bg-[#EFEAE2]/60 px-2 rounded cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-3.5">
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded object-cover bg-[#EFEAE2] shrink-0"
                        />
                        <div>
                          <h4 className="font-serif text-sm sm:text-base text-[#252321] font-medium">
                            {p.name}
                          </h4>
                          <p className="text-[11px] text-[#806B59] capitalize">
                            {p.room.replace('-', ' ')} • {p.category}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs font-medium text-[#1C1A18] tracking-wide">
                          {PRICE_INQUIRY_LABEL}
                        </span>
                        <ArrowRight className="w-4 h-4 text-[#806B59]" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
