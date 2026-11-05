import React, { useState } from 'react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';
import { Star, Heart, Eye, MessageSquare } from 'lucide-react';
import { PRICE_INQUIRY_LABEL } from '../utils/format';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { openProductDetail, toggleWishlist, isInWishlist, setQuickViewProduct, openQuoteModal } = useShop();
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const activeColor = product.colors[selectedColorIndex] || product.colors[0];
  const isSaved = isInWishlist(product.id);

  // Switch image on hover if secondary image exists
  const currentImage = isHovered && product.images.length > 1 ? product.images[1] : product.images[0];

  const handleCardClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button')) {
      return;
    }
    openProductDetail(product);
  };

  const handleViewDetails = (e: React.MouseEvent) => {
    e.stopPropagation();
    openProductDetail(product);
  };

  const handleQuoteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    openQuoteModal(product);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      onClick={handleCardClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-[#FFFFFF] rounded-lg border border-[#1C1A18]/8 shadow-[0_2px_12px_rgba(28,26,24,0.03)] hover:shadow-[0_12px_32px_rgba(28,26,24,0.08)] transition-all duration-500 transform hover:-translate-y-1 flex flex-col justify-between cursor-pointer overflow-hidden"
    >
      {/* Product Image Area */}
      <div className="relative aspect-[4/3] sm:aspect-square w-full bg-[#F7F4EF] overflow-hidden">
        <img
          src={currentImage}
          alt={product.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Minimal Quiet Status Tag (Clean text, no garish sale tags) */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 z-10 pointer-events-none">
          {product.isBestseller && (
            <span className="bg-[#1C1A18]/90 text-[#FBF9F5] text-[9px] uppercase font-medium tracking-[0.18em] px-2.5 py-1 rounded-[2px] backdrop-blur-xs">
              Curated
            </span>
          )}
          {product.isNew && (
            <span className="bg-[#806B59]/90 text-[#FFFFFF] text-[9px] uppercase font-medium tracking-[0.18em] px-2.5 py-1 rounded-[2px] backdrop-blur-xs">
              New Addition
            </span>
          )}
        </div>

        {/* Wishlist Heart Button */}
        <button
          onClick={handleWishlist}
          aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
          className="absolute top-3 right-3 p-2 rounded-full bg-[#FFFFFF]/90 hover:bg-[#FFFFFF] text-[#1C1A18] shadow-xs transition-transform active:scale-90 z-10 focus:outline-none"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isSaved ? 'fill-[#806B59] text-[#806B59]' : 'text-[#1C1A18] hover:text-[#806B59]'
            }`}
          />
        </button>

        {/* Quick Action Overlay on Desktop */}
        <div className="absolute inset-x-3 bottom-3 hidden sm:flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <button
            onClick={handleQuoteClick}
            className="flex-1 bg-[#1C1A18]/95 hover:bg-[#1C1A18] text-[#FBF9F5] py-2.5 px-3 rounded-[3px] text-xs uppercase font-medium tracking-[0.14em] flex items-center justify-center gap-1.5 shadow-sm transition-transform active:scale-95"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Request Quote</span>
          </button>

          <button
            onClick={handleQuickView}
            aria-label="Quick View"
            title="Quick View"
            className="p-2.5 bg-[#FFFFFF]/95 hover:bg-[#FFFFFF] text-[#1C1A18] rounded-[3px] shadow-sm transition-transform active:scale-95"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between">
        <div>
          {/* Unboxed Metadata Kicker (Zero-Pill Rule) */}
          <div className="text-[10px] uppercase font-medium tracking-[0.18em] text-[#806B59] mb-1.5 flex items-center gap-1.5">
            <span>{product.room.replace('-', ' ')}</span>
            <span aria-hidden="true" className="text-[#B8A99A]">·</span>
            <span>{product.category}</span>
          </div>

          {/* Product Title */}
          <h3 className="font-serif text-base sm:text-[17px] text-[#1C1A18] group-hover:text-[#806B59] transition-colors line-clamp-1 font-medium tracking-tight">
            {product.name}
          </h3>

          {/* Color & Material Finish Swatches */}
          {product.colors.length > 1 && (
            <div className="flex items-center gap-1.5 mt-2.5">
              {product.colors.map((c, i) => (
                <button
                  key={c.name}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedColorIndex(i);
                  }}
                  title={c.name}
                  className={`w-3.5 h-3.5 rounded-full border transition-all ${
                    selectedColorIndex === i
                      ? 'ring-1 ring-[#1C1A18] ring-offset-1 scale-110'
                      : 'border-[#1C1A18]/20 hover:scale-105'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
              <span className="text-[10px] text-[#806B59] ml-1 truncate">
                {product.colors[selectedColorIndex].name}
              </span>
            </div>
          )}
        </div>

        {/* Pricing & Rating Area: Replaced with Elegant Inquire for Price */}
        <div className="pt-3.5 mt-3 border-t border-[#1C1A18]/6 flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs sm:text-[13px] font-medium text-[#1C1A18] tracking-wide">
            <span>{PRICE_INQUIRY_LABEL}</span>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1 text-[11px] text-[#806B59]">
            <Star className="w-3.5 h-3.5 fill-[#806B59] text-[#806B59]" />
            <span className="font-medium text-[#1C1A18]">{product.rating}</span>
            <span>({product.reviewCount})</span>
          </div>
        </div>

        {/* Dual Actions: "Inquire for Price" & "View Details" */}
        <div className="mt-3.5 grid grid-cols-2 gap-2">
          <button
            onClick={handleQuoteClick}
            className="w-full py-2.5 px-2 bg-[#1C1A18] hover:bg-[#3E3834] text-[#FBF9F5] rounded-[3px] text-[10.5px] uppercase tracking-[0.12em] font-medium flex items-center justify-center gap-1.5 transition-colors shadow-xs"
            title="Inquire for Price"
          >
            <MessageSquare className="w-3 h-3" />
            <span className="truncate">Inquire for Price</span>
          </button>

          <button
            onClick={handleViewDetails}
            className="w-full py-2.5 px-2 bg-[#EFEAE2] hover:bg-[#D9CDBE] text-[#1C1A18] rounded-[3px] text-[10.5px] uppercase tracking-[0.12em] font-medium flex items-center justify-center gap-1.5 transition-colors"
            title="View Details"
          >
            <Eye className="w-3 h-3 text-[#806B59]" />
            <span className="truncate">View Details</span>
          </button>
        </div>
      </div>
    </div>
  );
};
