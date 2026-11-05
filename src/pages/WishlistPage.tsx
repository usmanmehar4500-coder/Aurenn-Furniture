import React from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Heart, ArrowRight } from 'lucide-react';

export const WishlistPage: React.FC = () => {
  const { wishlist, setCurrentPage } = useShop();

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  if (savedProducts.length === 0) {
    return (
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-[#EFEAE2] flex items-center justify-center mx-auto mb-6 text-[#806B59]">
          <Heart className="w-8 h-8 stroke-[1.5]" />
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#252321] mb-3">Your Wishlist is Empty</h1>
        <p className="text-sm text-[#806B59] max-w-md mx-auto mb-8 font-normal">
          Save your favorite furniture pieces while browsing to curate your portfolio and request bespoke pricing later.
        </p>
        <button
          onClick={() => setCurrentPage('shop')}
          className="bg-[#252321] hover:bg-[#3E3834] text-[#F7F4EF] px-8 py-3.5 rounded-[3px] text-xs uppercase font-medium tracking-[0.16em] inline-flex items-center gap-2"
        >
          <span>Explore All Furniture</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div id="wishlist-page" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="flex items-baseline justify-between pb-6 mb-8 border-b border-[#252321]/10">
        <div>
          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#806B59] block mb-1">
            SAVED PIECES
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#252321] font-normal">
            Your Wishlist ({savedProducts.length})
          </h1>
        </div>
        <button
          onClick={() => setCurrentPage('shop')}
          className="text-xs text-[#806B59] hover:text-[#252321] underline"
        >
          Explore More Pieces
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {savedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
