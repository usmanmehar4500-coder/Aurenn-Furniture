import { X, Trash2, ArrowUpRight } from 'lucide-react';
import { PRODUCTS, Product } from '../data/furnitureData';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedProductIds: string[];
  onRemove: (productId: string) => void;
  onInquirePiece: (productName: string) => void;
  onViewDetails: (product: Product) => void;
}

export default function WishlistDrawer({
  isOpen,
  onClose,
  savedProductIds,
  onRemove,
  onInquirePiece,
  onViewDetails
}: WishlistDrawerProps) {
  if (!isOpen) return null;

  const savedProducts = PRODUCTS.filter((p) => savedProductIds.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 bg-[#151312]/60 backdrop-blur-xs flex justify-end"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#FAF8F5] h-full shadow-2xl flex flex-col justify-between p-6 sm:p-8 overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-[#222120]/10 mb-6">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#A38A6D] block mb-0.5">
                Curated Dossier
              </span>
              <h2 className="font-serif text-2xl text-[#222120] font-normal">
                Saved Pieces ({savedProducts.length})
              </h2>
            </div>
            <button
              onClick={onClose}
              aria-label="Close saved pieces"
              className="p-2 text-[#222120]/60 hover:text-[#222120] transition-colors"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          {/* List of Saved Products */}
          {savedProducts.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="font-serif text-xl text-[#222120]/60">Your portfolio is empty</p>
              <p className="text-xs text-[#222120]/60 font-light max-w-xs mx-auto">
                Explore our Selected Pieces or Collections and save silhouettes for private inquiry.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {savedProducts.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-3 bg-white border border-[#222120]/10 group"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover bg-[#E8E2D8] shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#A38A6D] font-medium block">
                        {item.category}
                      </span>
                      <h3
                        onClick={() => {
                          onClose();
                          onViewDetails(item);
                        }}
                        className="font-serif text-base text-[#222120] font-medium truncate cursor-pointer hover:text-[#A38A6D] transition-colors"
                      >
                        {item.name}
                      </h3>
                      {item.priceFormatted && (
                        <div className="font-serif text-xs text-[#A38A6D] font-medium">
                          {item.priceFormatted}
                        </div>
                      )}
                      <p className="text-[11px] text-[#222120]/60 truncate font-light">
                        {item.material}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <button
                        onClick={() => {
                          onClose();
                          onInquirePiece(item.name);
                        }}
                        className="text-[11px] uppercase tracking-wider text-[#222120] hover:text-[#A38A6D] font-medium underline underline-offset-2"
                      >
                        Order Swatches
                      </button>

                      <button
                        onClick={() => onRemove(item.id)}
                        aria-label="Remove item"
                        className="p-1 text-[#222120]/40 hover:text-red-700 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5 stroke-[1.5]" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Drawer Actions */}
        {savedProducts.length > 0 && (
          <div className="pt-6 border-t border-[#222120]/10 space-y-3">
            <button
              onClick={() => {
                const pieceNames = savedProducts.map((p) => p.name).join(', ');
                onClose();
                onInquirePiece(pieceNames);
              }}
              className="w-full py-3.5 bg-[#222120] text-[#FAF8F5] text-xs uppercase tracking-widest font-medium hover:bg-[#151312] transition-colors flex items-center justify-center gap-2"
            >
              <span>Order Swatches for Saved Pieces</span>
              <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
            </button>
            <p className="text-[11px] text-center text-[#222120]/60 font-light">
              Receive complimentary material samples and finish dossiers for all saved pieces.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
