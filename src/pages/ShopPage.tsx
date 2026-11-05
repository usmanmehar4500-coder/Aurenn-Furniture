import React, { useState, useMemo } from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { RoomType, ProductCategory } from '../types';
import { ChevronDown, SlidersHorizontal, X, RotateCcw } from 'lucide-react';

export const ShopPage: React.FC = () => {
  const { selectedRoomFilter, setSelectedRoomFilter, setCurrentPage } = useShop();

  const [categoryFilter, setCategoryFilter] = useState<ProductCategory>('all');
  const [materialFilter, setMaterialFilter] = useState<string>('all');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const rooms: { id: RoomType; label: string }[] = [
    { id: 'all', label: 'All Spaces' },
    { id: 'living-room', label: 'Living Room' },
    { id: 'dining-room', label: 'Dining Room' },
    { id: 'bedroom', label: 'Bedroom' },
    { id: 'home-office', label: 'Home Office' },
    { id: 'outdoor', label: 'Outdoor' },
  ];

  const categories: { id: ProductCategory; label: string }[] = [
    { id: 'all', label: 'All Furniture' },
    { id: 'sofas', label: 'Sofas & Sectionals' },
    { id: 'chairs', label: 'Chairs & Armchairs' },
    { id: 'tables', label: 'Tables & Consoles' },
    { id: 'beds', label: 'Beds & Headboards' },
    { id: 'storage', label: 'Sideboards & Storage' },
    { id: 'office', label: 'Office Furniture' },
    { id: 'outdoor', label: 'Outdoor Furniture' },
  ];

  const materials = [
    { id: 'all', label: 'All Materials' },
    { id: 'bouclé', label: 'Italian Bouclé' },
    { id: 'linen', label: 'Belgian Linen' },
    { id: 'oak', label: 'Solid White Oak' },
    { id: 'travertine', label: 'Honed Travertine' },
    { id: 'walnut', label: 'European Walnut' },
  ];

  // Filtering and Non-Price Sorting
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Room filter
      if (selectedRoomFilter !== 'all' && product.room !== selectedRoomFilter) {
        return false;
      }
      // Category filter
      if (categoryFilter !== 'all' && product.category !== categoryFilter) {
        return false;
      }
      // Material filter
      if (materialFilter !== 'all') {
        const hasMaterial = product.materials.some((m) =>
          m.toLowerCase().includes(materialFilter.toLowerCase())
        );
        if (!hasMaterial) return false;
      }
      // Stock filter
      if (inStockOnly && !product.inStock) {
        return false;
      }
      // Text search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          product.name.toLowerCase().includes(q) ||
          product.description.toLowerCase().includes(q) ||
          product.materials.some((m) => m.toLowerCase().includes(q)) ||
          product.category.toLowerCase().includes(q);
        if (!matches) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [selectedRoomFilter, categoryFilter, materialFilter, inStockOnly, searchQuery, sortBy]);

  const clearAllFilters = () => {
    setSelectedRoomFilter('all');
    setCategoryFilter('all');
    setMaterialFilter('all');
    setInStockOnly(false);
    setSearchQuery('');
    setSortBy('featured');
  };

  const hasActiveFilters =
    selectedRoomFilter !== 'all' ||
    categoryFilter !== 'all' ||
    materialFilter !== 'all' ||
    inStockOnly ||
    searchQuery.trim() !== '';

  return (
    <div id="shop-page" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-[#806B59] mb-6">
        <button onClick={() => setCurrentPage('home')} className="hover:text-[#1C1A18] transition-colors">
          Home
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#1C1A18] font-medium capitalize">
          {selectedRoomFilter === 'all' ? 'Atelier Collection' : selectedRoomFilter.replace('-', ' ')}
        </span>
      </nav>

      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-8 border-b border-[#1C1A18]/10 gap-6">
        <div>
          <span className="text-[10.5px] font-semibold tracking-[0.25em] uppercase text-[#9E8265] block mb-1.5">
            AUREN LIVING CATALOGUE
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1A18] font-normal tracking-tight">
            {selectedRoomFilter === 'all'
              ? 'All Handcrafted Furniture'
              : `${selectedRoomFilter.replace('-', ' ').replace(/\b\w/g, (c) => c.toUpperCase())} Collection`}
          </h1>
          <p className="text-sm text-[#806B59] mt-2 max-w-xl font-normal leading-relaxed">
            Quiet architectural proportions crafted with solid European beech, kiln-dried white oak, honed Italian travertine, and tactile bouclé.
          </p>
        </div>

        {/* Search & Non-Price Sorting Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search piece or material..."
            className="px-4 py-2.5 bg-[#FFFFFF] border border-[#1C1A18]/15 rounded-[3px] text-xs text-[#1C1A18] placeholder-[#806B59]/60 focus:outline-none focus:border-[#1C1A18] transition-colors"
          />

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none w-full sm:w-auto bg-[#FFFFFF] border border-[#1C1A18]/15 text-xs text-[#1C1A18] py-2.5 pl-4 pr-9 rounded-[3px] focus:outline-none focus:border-[#1C1A18] cursor-pointer"
            >
              <option value="featured">Sort: Featured Curation</option>
              <option value="newest">New Additions</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
              <option value="rating">Most Appreciated (Rating)</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#806B59] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center justify-center gap-2 bg-[#EFEAE2] text-[#1C1A18] px-4 py-2.5 rounded-[3px] text-xs font-medium uppercase tracking-wider"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Filters Sidebar + Products Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        
        {/* Desktop Sidebar (3 cols) */}
        <aside className="hidden lg:block lg:col-span-3 space-y-7 pr-4 border-r border-[#1C1A18]/8">
          
          {/* Active Filter Clear */}
          {hasActiveFilters && (
            <div className="pb-4 border-b border-[#1C1A18]/8 flex items-center justify-between">
              <span className="text-xs text-[#806B59] font-medium">Active Filters</span>
              <button
                onClick={clearAllFilters}
                className="text-xs text-[#1C1A18] hover:text-[#9E8265] flex items-center gap-1 font-medium transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset All</span>
              </button>
            </div>
          )}

          {/* Spaces / Rooms Filter */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1A18] mb-3">
              Spaces & Rooms
            </h3>
            <div className="space-y-1">
              {rooms.map((room) => (
                <button
                  key={room.id}
                  onClick={() => setSelectedRoomFilter(room.id)}
                  className={`w-full text-left py-1.5 text-xs transition-colors flex items-center justify-between ${
                    selectedRoomFilter === room.id
                      ? 'text-[#1C1A18] font-semibold pl-2 border-l-2 border-[#1C1A18]'
                      : 'text-[#806B59] hover:text-[#1C1A18]'
                  }`}
                >
                  <span>{room.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Furniture Category Filter */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1A18] mb-3">
              Categories
            </h3>
            <div className="space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`w-full text-left py-1.5 text-xs transition-colors flex items-center justify-between ${
                    categoryFilter === cat.id
                      ? 'text-[#1C1A18] font-semibold pl-2 border-l-2 border-[#1C1A18]'
                      : 'text-[#806B59] hover:text-[#1C1A18]'
                  }`}
                >
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Material & Textures Filter */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1A18] mb-3">
              Materials & Finishes
            </h3>
            <div className="space-y-1">
              {materials.map((mat) => (
                <button
                  key={mat.id}
                  onClick={() => setMaterialFilter(mat.id)}
                  className={`w-full text-left py-1.5 text-xs transition-colors flex items-center justify-between ${
                    materialFilter === mat.id
                      ? 'text-[#1C1A18] font-semibold pl-2 border-l-2 border-[#1C1A18]'
                      : 'text-[#806B59] hover:text-[#1C1A18]'
                  }`}
                >
                  <span>{mat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* In Stock Only Checkbox */}
          <div className="pt-2">
            <label className="flex items-center gap-2.5 text-xs text-[#1C1A18] cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="w-4 h-4 rounded text-[#1C1A18] border-[#1C1A18]/20 focus:ring-0 cursor-pointer"
              />
              <span>In Stock & Ready to Dispatch</span>
            </label>
          </div>

          {/* Bespoke Inquiries Advisory */}
          <div className="p-4 rounded bg-[#EFEAE2]/60 border border-[#1C1A18]/8 text-xs text-[#806B59] space-y-1.5">
            <span className="font-semibold uppercase tracking-wider text-[#1C1A18] block text-[10px]">
              Bespoke Specifications
            </span>
            <p className="leading-relaxed">
              Seeking specific room dimensions or COM fabrics? Our atelier team creates custom architectural variants.
            </p>
          </div>
        </aside>

        {/* Product Cards Grid Area (9 cols) */}
        <main className="lg:col-span-9">
          
          {/* Header Count & Active Pills (Quiet Text) */}
          <div className="flex items-center justify-between mb-6 pb-2 text-xs text-[#806B59]">
            <span>Showing <strong className="text-[#1C1A18] font-semibold">{filteredProducts.length}</strong> handcrafted pieces</span>
            
            {hasActiveFilters && (
              <button
                onClick={clearAllFilters}
                className="lg:hidden text-xs text-[#1C1A18] underline font-medium"
              >
                Clear all filters
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center bg-[#FFFFFF] rounded-lg border border-[#1C1A18]/8 p-8">
              <h3 className="font-serif text-2xl text-[#1C1A18] mb-2 font-normal">
                No matching pieces found
              </h3>
              <p className="text-xs sm:text-sm text-[#806B59] max-w-md mx-auto mb-6">
                Try loosening your filters or search keywords. You may also contact our atelier concierge for custom commissions.
              </p>
              <button
                onClick={clearAllFilters}
                className="bg-[#1C1A18] text-[#FBF9F5] px-6 py-2.5 rounded-[3px] text-xs uppercase tracking-wider font-medium hover:bg-[#3E3834] transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-7">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filters Slide-Over Drawer */}
      {mobileFiltersOpen && (
        <div 
          className="fixed inset-0 z-50 bg-[#1C1A18]/60 backdrop-blur-xs lg:hidden flex justify-end animate-in fade-in"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div 
            className="w-4/5 max-w-xs h-full bg-[#FBF9F5] p-6 shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#1C1A18]/10 mb-6">
                <span className="font-serif text-lg text-[#1C1A18]">Filter Catalog</span>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-1 text-[#806B59] hover:text-[#1C1A18]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Spaces */}
              <div className="mb-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1C1A18] mb-2.5">
                  Spaces & Rooms
                </h4>
                <div className="space-y-1">
                  {rooms.map((r) => (
                    <button
                      key={r.id}
                      onClick={() => setSelectedRoomFilter(r.id)}
                      className={`w-full text-left py-1 text-xs ${
                        selectedRoomFilter === r.id ? 'font-semibold text-[#1C1A18]' : 'text-[#806B59]'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div className="mb-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1C1A18] mb-2.5">
                  Categories
                </h4>
                <div className="space-y-1">
                  {categories.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setCategoryFilter(c.id)}
                      className={`w-full text-left py-1 text-xs ${
                        categoryFilter === c.id ? 'font-semibold text-[#1C1A18]' : 'text-[#806B59]'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Materials */}
              <div className="mb-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1C1A18] mb-2.5">
                  Materials
                </h4>
                <div className="space-y-1">
                  {materials.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setMaterialFilter(m.id)}
                      className={`w-full text-left py-1 text-xs ${
                        materialFilter === m.id ? 'font-semibold text-[#1C1A18]' : 'text-[#806B59]'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#1C1A18]/10 space-y-2">
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full bg-[#1C1A18] text-[#FBF9F5] py-3 rounded text-xs uppercase tracking-wider font-medium"
              >
                Apply Filters ({filteredProducts.length})
              </button>
              <button
                onClick={() => { clearAllFilters(); setMobileFiltersOpen(false); }}
                className="w-full py-2 text-xs text-[#806B59] uppercase tracking-wider"
              >
                Reset All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
