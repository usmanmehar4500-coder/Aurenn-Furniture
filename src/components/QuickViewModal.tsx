import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { X, Star, Heart, ArrowRight, Check, MessageSquare, Plus, Minus, FolderPlus } from 'lucide-react';
import { PRICE_INQUIRY_LABEL } from '../utils/format';

export const QuickViewModal: React.FC = () => {
  const { 
    quickViewProduct, 
    setQuickViewProduct, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    openProductDetail,
    openQuoteModal 
  } = useShop();

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const activeColor = product.colors[selectedColorIdx] || product.colors[0];
  const isSaved = isInWishlist(product.id);

  const handleClose = () => {
    setQuickViewProduct(null);
    setSelectedColorIdx(0);
    setSelectedImageIdx(0);
    setQuantity(1);
  };

  const handleAddToPortfolio = () => {
    addToCart(product, activeColor, quantity);
    handleClose();
  };

  const handleRequestQuote = () => {
    handleClose();
    openQuoteModal(product);
  };

  const handleViewFull = () => {
    handleClose();
    openProductDetail(product);
  };

  return (
    <div 
      id="quick-view-modal-backdrop" 
      onClick={handleClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C1A18]/60 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div 
        id="quick-view-modal-content"
        onClick={e => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FBF9F5] rounded-lg sm:rounded-xl shadow-[0_20px_60px_rgba(28,26,24,0.25)] border border-[#1C1A18]/10 grid grid-cols-1 md:grid-cols-2 p-6 sm:p-8 gap-8 animate-in zoom-in-95 duration-200"
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-2 rounded-full text-[#806B59] hover:text-[#1C1A18] hover:bg-[#EFEAE2] transition-colors focus:outline-none z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Images Gallery */}
        <div className="flex flex-col gap-3">
          <div className="relative aspect-[4/3] sm:aspect-square w-full rounded-md overflow-hidden bg-[#EFEAE2]">
            <img
              src={product.images[selectedImageIdx] || product.images[0]}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`w-14 h-14 rounded overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImageIdx === idx ? 'border-[#1C1A18] scale-95' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Product Meta & Inquiry CTAs */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-semibold text-[#806B59] tracking-[0.2em]">
                {product.room.replace('-', ' ')} · {product.category}
              </span>
              <button
                onClick={() => toggleWishlist(product.id)}
                className="text-[#806B59] hover:text-[#1C1A18] p-1 transition-colors"
                title={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
              >
                <Heart className={`w-4 h-4 ${isSaved ? 'fill-[#806B59] text-[#806B59]' : ''}`} />
              </button>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1A18] font-normal mt-1.5 mb-2">
              {product.name}
            </h3>

            {/* Pricing & Rating: Replaced with Inquire for Price */}
            <div className="flex items-center gap-4 mb-4 pb-4 border-b border-[#1C1A18]/8">
              <div className="flex items-center gap-1.5">
                <span className="text-base font-semibold text-[#1C1A18]">
                  {PRICE_INQUIRY_LABEL}
                </span>
                <span className="text-xs text-[#806B59]">· Custom Finishes</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-[#806B59] ml-auto">
                <Star className="w-3.5 h-3.5 fill-[#806B59] text-[#806B59]" />
                <span className="font-medium text-[#1C1A18]">{product.rating}</span>
                <span>({product.reviewCount})</span>
              </div>
            </div>

            <p className="text-xs text-[#1C1A18]/80 leading-relaxed line-clamp-3 mb-6">
              {product.description}
            </p>

            {/* Color Swatch Selector */}
            <div className="mb-6">
              <label className="text-[11px] uppercase tracking-wider font-semibold text-[#1C1A18] block mb-2">
                Selected Material: <span className="text-[#806B59] font-normal">{activeColor.name}</span>
              </label>
              <div className="flex items-center gap-2">
                {product.colors.map((color, idx) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColorIdx(idx)}
                    className={`w-6 h-6 rounded-full border transition-all ${
                      selectedColorIdx === idx
                        ? 'ring-2 ring-[#1C1A18] ring-offset-2 scale-105'
                        : 'border-[#1C1A18]/20 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Quantity Stepper */}
            <div className="flex items-center gap-3 mb-6">
              <label className="text-[11px] uppercase tracking-wider font-semibold text-[#1C1A18]">
                Quantity:
              </label>
              <div className="flex items-center border border-[#1C1A18]/20 rounded-[3px] bg-[#FFFFFF]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 text-sm text-[#1C1A18] hover:bg-[#EFEAE2] transition-colors"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="px-3 py-1 text-xs font-semibold text-[#1C1A18] min-w-[2rem] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1 text-sm text-[#1C1A18] hover:bg-[#EFEAE2] transition-colors"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5 pt-4 border-t border-[#1C1A18]/10">
            <button
              onClick={handleRequestQuote}
              className="w-full bg-[#1C1A18] hover:bg-[#3E3834] text-[#FBF9F5] py-3.5 rounded-[3px] text-xs uppercase font-medium tracking-[0.16em] flex items-center justify-center gap-2 transition-colors active:scale-98 shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Request a Bespoke Quote</span>
            </button>

            <button
              onClick={handleAddToPortfolio}
              className="w-full bg-[#EFEAE2] hover:bg-[#D9CDBE] text-[#1C1A18] py-3 rounded-[3px] text-xs uppercase font-medium tracking-[0.14em] flex items-center justify-center gap-2 transition-colors active:scale-98"
            >
              <FolderPlus className="w-4 h-4 text-[#806B59]" />
              <span>Add to Inquiry Portfolio</span>
            </button>

            <button
              onClick={handleViewFull}
              className="w-full text-center text-xs text-[#806B59] hover:text-[#1C1A18] font-medium tracking-wide py-1 flex items-center justify-center gap-1 group transition-colors"
            >
              <span>View Full Architectural Specifications & Dimensions</span>
              <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
