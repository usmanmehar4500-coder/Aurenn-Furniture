import { X, Bookmark, ArrowUpRight, Check } from 'lucide-react';
import { Product } from '../data/furnitureData';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onInquire: (productName: string) => void;
  onToggleSave: (productId: string) => void;
  isSaved: boolean;
}

export default function ProductDetailModal({
  product,
  onClose,
  onInquire,
  onToggleSave,
  isSaved
}: ProductDetailModalProps) {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#151312]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-[#FAF8F5] text-[#222120] my-8 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close details"
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-[#FAF8F5]/80 hover:bg-white text-[#222120] transition-colors shadow-xs"
        >
          <X className="w-5 h-5 stroke-[1.5]" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          {/* Left Column: Product Image */}
          <div className="md:col-span-6 bg-[#E8E2D8] relative min-h-[300px] md:min-h-[500px]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Right Column: Specifications & Inquire */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#A38A6D] block mb-1">
                  {product.category} · {product.room}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#222120]">
                  {product.name}
                </h2>
                {product.priceFormatted && (
                  <p className="font-serif text-lg text-[#A38A6D] mt-1 font-normal">
                    {product.priceFormatted}
                  </p>
                )}
              </div>

              <p className="text-xs sm:text-sm text-[#222120]/80 font-light leading-relaxed">
                {product.description}
              </p>

              {/* Architectural Specifications List */}
              <div className="pt-4 border-t border-[#222120]/10 space-y-3 text-xs">
                <div>
                  <span className="text-[#222120]/50 uppercase tracking-wider block text-[10px] mb-0.5">
                    Material Composition
                  </span>
                  <span className="font-medium text-[#222120]">{product.material}</span>
                </div>

                <div>
                  <span className="text-[#222120]/50 uppercase tracking-wider block text-[10px] mb-0.5">
                    Surface Finish
                  </span>
                  <span className="font-medium text-[#222120]">{product.finish}</span>
                </div>

                <div>
                  <span className="text-[#222120]/50 uppercase tracking-wider block text-[10px] mb-0.5">
                    Dimensions & Proportions
                  </span>
                  <span className="font-medium text-[#222120]">{product.dimensions}</span>
                </div>
              </div>
            </div>

            {/* Modal Actions: Order Material Swatches & Save */}
            <div className="space-y-3 pt-4 border-t border-[#222120]/10">
              <button
                onClick={() => {
                  onClose();
                  onInquire(product.name);
                }}
                className="w-full py-3.5 bg-[#222120] text-[#FAF8F5] text-xs uppercase tracking-widest font-medium hover:bg-[#151312] transition-colors flex items-center justify-center gap-2"
              >
                <span>Order Material Swatches</span>
                <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
              </button>

              <button
                onClick={() => onToggleSave(product.id)}
                className={`w-full py-2.5 border text-xs uppercase tracking-wider font-medium flex items-center justify-center gap-2 transition-colors ${
                  isSaved
                    ? 'border-[#A38A6D] text-[#A38A6D] bg-[#A38A6D]/5'
                    : 'border-[#222120]/20 text-[#222120] hover:border-[#222120]'
                }`}
              >
                {isSaved ? (
                  <>
                    <Check className="w-3.5 h-3.5 stroke-[2]" />
                    <span>Saved to Portfolio</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-3.5 h-3.5 stroke-[1.5]" />
                    <span>Save Piece</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
