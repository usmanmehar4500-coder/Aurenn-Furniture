import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { 
  Star, 
  Heart, 
  Truck, 
  PackageCheck, 
  ShieldCheck, 
  Minus, 
  Plus, 
  Check, 
  Ruler, 
  Feather, 
  MessageSquarePlus,
  MessageCircle,
  FolderPlus,
  Send,
  ArrowRight
} from 'lucide-react';
import { Review } from '../types';
import { PRICE_INQUIRY_LABEL } from '../utils/format';

export const ProductDetailPage: React.FC = () => {
  const { 
    selectedProduct, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    setCurrentPage, 
    setSelectedRoomFilter, 
    showToast,
    openQuoteModal 
  } = useShop();

  const product = selectedProduct || PRODUCTS[0];
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'materials' | 'dimensions' | 'care' | 'shipping'>('materials');
  const [reviewModalOpen, setReviewModalOpen] = useState(false);

  // New review form
  const [newReview, setNewReview] = useState({ author: '', rating: 5, comment: '' });
  const [localReviews, setLocalReviews] = useState<Review[]>(product.reviews || []);

  const activeColor = product.colors[selectedColorIndex] || product.colors[0];
  const isSaved = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, activeColor, quantity);
  };

  const handleRequestQuote = () => {
    openQuoteModal(product);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.author || !newReview.comment) {
      showToast('Please fill out all review fields', undefined, 'error');
      return;
    }

    const createdReview: Review = {
      id: `rev-${Date.now()}`,
      author: newReview.author,
      rating: newReview.rating,
      date: 'Just now',
      title: 'Discerning Acquisition',
      comment: newReview.comment,
      verified: true,
    };

    setLocalReviews([createdReview, ...localReviews]);
    setNewReview({ author: '', rating: 5, comment: '' });
    setReviewModalOpen(false);
    showToast('Review Submitted', 'Thank you for your feedback.', 'success');
  };

  // WhatsApp concierge pre-formatted text
  const whatsappMessage = encodeURIComponent(
    `Hello Auren Living Concierge, I would like to inquire about pricing, lead time, and custom finishes for "${product.name}" in ${activeColor.name}. (Product ID: ${product.id})`
  );
  const whatsappUrl = `https://wa.me/18889287360?text=${whatsappMessage}`;

  // Related pieces in same room
  const relatedProducts = PRODUCTS.filter(
    (p) => p.room === product.room && p.id !== product.id
  ).slice(0, 4);

  return (
    <div id="product-detail-page" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-[#806B59] mb-8">
        <button onClick={() => setCurrentPage('home')} className="hover:text-[#1C1A18] transition-colors">
          Home
        </button>
        <span aria-hidden="true">/</span>
        <button
          onClick={() => {
            setSelectedRoomFilter(product.room);
            setCurrentPage('shop');
          }}
          className="hover:text-[#1C1A18] capitalize transition-colors"
        >
          {product.room.replace('-', ' ')}
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#1C1A18] font-medium truncate max-w-[200px] sm:max-w-none">
          {product.name}
        </span>
      </nav>

      {/* Main Grid: Gallery + Purchasing / Inquiry Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-20">
        
        {/* Left Gallery (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* Main Selected Image */}
          <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full rounded-lg sm:rounded-xl overflow-hidden bg-[#EFEAE2] shadow-[0_8px_30px_rgba(28,26,24,0.04)]">
            <img
              src={product.images[selectedImageIndex] || product.images[0]}
              alt={`${product.name} in ${activeColor.name}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transition-all duration-700"
            />

            {/* Wishlist Floating Button */}
            <button
              onClick={() => toggleWishlist(product.id)}
              aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
              className="absolute top-4 right-4 p-3 rounded-full bg-[#FFFFFF]/90 hover:bg-[#FFFFFF] text-[#1C1A18] shadow-sm transition-all focus:outline-none"
            >
              <Heart
                className={`w-5 h-5 transition-colors ${
                  isSaved ? 'fill-[#806B59] text-[#806B59]' : 'text-[#1C1A18] hover:text-[#806B59]'
                }`}
              />
            </button>
          </div>

          {/* Thumbnail Strip */}
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 pt-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`aspect-square rounded-md overflow-hidden border-2 transition-all bg-[#EFEAE2] ${
                    selectedImageIndex === idx
                      ? 'border-[#1C1A18] scale-[0.98]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Info & Inquiry Panel (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            {/* Room & Category Kicker */}
            <div className="flex items-center justify-between text-xs text-[#806B59] uppercase tracking-[0.2em] font-medium mb-2">
              <span className="flex items-center gap-1.5">
                <span>{product.room.replace('-', ' ')}</span>
                <span aria-hidden="true" className="text-[#B8A99A]">·</span>
                <span>{product.category}</span>
              </span>

              {/* Rating */}
              <div className="flex items-center gap-1 text-[11px] text-[#806B59]">
                <Star className="w-3.5 h-3.5 fill-[#806B59] text-[#806B59]" />
                <span className="font-semibold text-[#1C1A18]">{product.rating}</span>
                <span>({localReviews.length})</span>
              </div>
            </div>

            {/* Product Title */}
            <h1 className="font-serif text-3xl sm:text-4xl text-[#1C1A18] font-normal tracking-tight mb-4">
              {product.name}
            </h1>

            {/* Price Area: Replaced completely with Inquire for Price */}
            <div className="pb-6 mb-6 border-b border-[#1C1A18]/10">
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-2xl sm:text-3xl text-[#1C1A18] font-normal tracking-wide">
                  {PRICE_INQUIRY_LABEL}
                </span>

                {product.inStock && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A7055]">
                    <Check className="w-3.5 h-3.5" />
                    Crafted to Order / In Stock
                  </span>
                )}
              </div>
              <p className="text-xs text-[#806B59] mt-2 font-normal leading-relaxed">
                Direct atelier pricing, tailored architectural dimensions, and trade specifications provided upon request.
              </p>
            </div>

            {/* Tagline & Description */}
            <p className="text-sm font-medium text-[#1C1A18] mb-2">
              {product.tagline}
            </p>
            <p className="text-xs sm:text-[13px] text-[#806B59] leading-relaxed mb-6 font-normal">
              {product.description}
            </p>

            {/* Color / Fabric Swatches */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#1C1A18]">
                  Selected Finish:
                </span>
                <span className="text-xs text-[#806B59]">{activeColor.name}</span>
              </div>
              <div className="flex items-center gap-2.5">
                {product.colors.map((c, i) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColorIndex(i)}
                    title={c.name}
                    className={`w-7 h-7 rounded-full border transition-all ${
                      selectedColorIndex === i
                        ? 'ring-2 ring-[#1C1A18] ring-offset-2 scale-105'
                        : 'border-[#1C1A18]/20 hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Quantity Stepper */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#1C1A18]">
                Pieces:
              </span>
              <div className="flex items-center border border-[#1C1A18]/20 rounded-[3px] bg-[#FFFFFF]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3.5 py-2.5 text-sm text-[#1C1A18] hover:bg-[#EFEAE2] transition-colors"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="px-4 py-2.5 text-xs font-semibold text-[#1C1A18] min-w-[2.5rem] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3.5 py-2.5 text-sm text-[#1C1A18] hover:bg-[#EFEAE2] transition-colors"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Action Buttons: Request Quote & Add to Inquiry Portfolio */}
            <div className="space-y-3 mb-6">
              <button
                id="pdp-request-quote-btn"
                onClick={handleRequestQuote}
                className="w-full bg-[#1C1A18] hover:bg-[#3E3834] text-[#FBF9F5] py-4 px-6 rounded-[3px] text-xs uppercase font-medium tracking-[0.16em] flex items-center justify-center gap-2.5 shadow-sm transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Request a Bespoke Quote</span>
              </button>

              <button
                id="pdp-add-to-portfolio-btn"
                onClick={handleAddToCart}
                className="w-full bg-[#EFEAE2] hover:bg-[#D9CDBE] text-[#1C1A18] py-3.5 px-6 rounded-[3px] text-xs uppercase font-medium tracking-[0.14em] flex items-center justify-center gap-2 transition-colors active:scale-98"
              >
                <FolderPlus className="w-4 h-4 text-[#806B59]" />
                <span>Add to Inquiry Portfolio</span>
              </button>

              {/* WhatsApp Inquiry Link */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 border border-[#1C1A18]/20 hover:border-[#1C1A18] text-[#1C1A18] rounded-[3px] text-xs uppercase font-medium tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#4A7055]" />
                <span>Inquire via WhatsApp Concierge</span>
              </a>
            </div>

            {/* Trust Points (Zero Delivery Charges, Warranty) */}
            <div className="p-4 rounded-lg bg-[#EFEAE2]/40 border border-[#1C1A18]/5 space-y-2 text-xs text-[#806B59]">
              <p className="flex items-center gap-2 text-[#1C1A18]">
                <Truck className="w-4 h-4 text-[#806B59] shrink-0" />
                <span>{product.leadTime}</span>
              </p>
              <p className="flex items-center gap-2">
                <PackageCheck className="w-4 h-4 text-[#806B59] shrink-0" />
                <span>Complimentary White Glove Placement & Packaging Removal</span>
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#806B59] shrink-0" />
                <span>10-Year Master Architectural Structural Frame Warranty</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section: Materials, Dimensions, Care, Delivery */}
      <div className="pt-10 border-t border-[#1C1A18]/10 mb-16">
        <div className="flex border-b border-[#1C1A18]/10 gap-8 overflow-x-auto text-xs uppercase tracking-wider font-medium">
          {[
            { id: 'materials', label: 'Materials & Craft' },
            { id: 'dimensions', label: 'Dimensions & Specs' },
            { id: 'care', label: 'Care & Maintenance' },
            { id: 'shipping', label: 'White Glove Logistics' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-3 transition-colors relative shrink-0 ${
                activeTab === tab.id
                  ? 'text-[#1C1A18] font-semibold'
                  : 'text-[#806B59] hover:text-[#1C1A18]'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#1C1A18]" />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content Panes */}
        <div className="py-8 text-sm text-[#1C1A18]">
          {activeTab === 'materials' && (
            <div className="max-w-2xl space-y-4">
              <h4 className="font-serif text-lg font-medium">Authentic Architectural Construction</h4>
              <ul className="space-y-2 text-xs text-[#806B59] leading-relaxed list-disc pl-5">
                {product.materials.map((m, idx) => (
                  <li key={idx}><strong className="text-[#1C1A18] font-normal">{m}</strong></li>
                ))}
              </ul>
              <div className="bg-[#EFEAE2]/30 p-5 rounded-lg border border-[#1C1A18]/5 text-xs text-[#806B59] leading-relaxed">
                All timbers are sourced exclusively from responsibly managed, FSC-certified forests in Northern and Western Europe. No virgin old-growth hardwoods are ever utilized in Auren Living constructions.
              </div>
            </div>
          )}

          {activeTab === 'dimensions' && (
            <div className="max-w-xl">
              <div className="grid grid-cols-2 gap-4 text-xs py-2 border-b border-[#1C1A18]/8">
                <span className="text-[#806B59]">Width</span>
                <span className="font-medium text-[#1C1A18]">{product.dimensions.width}</span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs py-2 border-b border-[#1C1A18]/8">
                <span className="text-[#806B59]">Depth</span>
                <span className="font-medium text-[#1C1A18]">{product.dimensions.depth}</span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs py-2 border-b border-[#1C1A18]/8">
                <span className="text-[#806B59]">Height</span>
                <span className="font-medium text-[#1C1A18]">{product.dimensions.height}</span>
              </div>
              {product.dimensions.seatHeight && (
                <div className="grid grid-cols-2 gap-4 text-xs py-2 border-b border-[#1C1A18]/8">
                  <span className="text-[#806B59]">Seat Height</span>
                  <span className="font-medium text-[#1C1A18]">{product.dimensions.seatHeight}</span>
                </div>
              )}
              <div className="grid grid-cols-2 gap-4 text-xs py-2">
                <span className="text-[#806B59]">Weight</span>
                <span className="font-medium text-[#1C1A18]">{product.dimensions.weight}</span>
              </div>
              <p className="text-[11px] text-[#806B59] mt-3">
                * Bespoke custom dimensions available upon inquiry with our atelier architectural concierge.
              </p>
            </div>
          )}

          {activeTab === 'care' && (
            <div className="max-w-2xl text-xs text-[#806B59] space-y-2.5 leading-relaxed">
              <p className="font-semibold text-[#1C1A18] mb-2 uppercase tracking-wider text-[11px]">
                Recommended Conservation Protocol
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                {product.careInstructions.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="max-w-2xl text-xs text-[#806B59] space-y-3 leading-relaxed">
              <p>
                <strong className="text-[#1C1A18]">Complimentary White Glove Delivery:</strong> Our specialized two-person logistics team unpacks the item in your preferred room, assembles all hardware, and responsibly removes all packaging waste with zero delivery charges.
              </p>
              <p>
                <strong className="text-[#1C1A18]">Architectural Inspection:</strong> Every creation undergoes a meticulous 14-point craftsmanship audit before departure from our European workshops.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Verified Reviews Section */}
      <section className="pt-12 border-t border-[#1C1A18]/10 mb-16">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div>
            <h3 className="font-serif text-2xl text-[#1C1A18] font-normal">
              Client Appreciations ({localReviews.length})
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center gap-1 text-[#806B59]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#806B59] text-[#806B59]" />
                ))}
              </div>
              <span className="text-xs text-[#806B59]">Rated {product.rating} / 5 by verified residential owners</span>
            </div>
          </div>

          <button
            onClick={() => setReviewModalOpen(true)}
            className="inline-flex items-center gap-2 bg-[#FFFFFF] border border-[#1C1A18]/20 hover:bg-[#1C1A18] hover:text-[#FFFFFF] text-[#1C1A18] px-5 py-2.5 rounded-[3px] text-xs font-medium uppercase tracking-wider transition-colors"
          >
            <MessageSquarePlus className="w-3.5 h-3.5" />
            <span>Submit Feedback</span>
          </button>
        </div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {localReviews.map((rev) => (
            <div key={rev.id} className="p-6 bg-[#FFFFFF] rounded-lg border border-[#1C1A18]/8 shadow-xs">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-[#1C1A18]">{rev.author}</span>
                <span className="text-[11px] text-[#806B59]">{rev.date}</span>
              </div>
              <div className="flex items-center gap-1 text-[#806B59] mb-2">
                {[...Array(rev.rating)].map((_, idx) => (
                  <Star key={idx} className="w-3 h-3 fill-[#806B59] text-[#806B59]" />
                ))}
              </div>
              <h4 className="text-xs font-semibold text-[#1C1A18] mb-1.5">{rev.title}</h4>
              <p className="text-xs text-[#806B59] leading-relaxed font-normal">{rev.comment}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="pt-12 border-t border-[#1C1A18]/10">
          <div className="flex items-baseline justify-between mb-8">
            <div>
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#806B59] block mb-1">
                COMPLEMENTARY PIECES
              </span>
              <h3 className="font-serif text-2xl text-[#1C1A18] font-normal">
                Curated for this Room
              </h3>
            </div>
            <button
              onClick={() => {
                setSelectedRoomFilter(product.room);
                setCurrentPage('shop');
              }}
              className="text-xs text-[#806B59] hover:text-[#1C1A18] underline transition-colors"
            >
              View Room Collection
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}

      {/* Review Modal Dialog */}
      {reviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1A18]/60 backdrop-blur-xs">
          <div className="bg-[#FBF9F5] p-6 sm:p-8 rounded-lg max-w-lg w-full border border-[#1C1A18]/15 shadow-xl">
            <h3 className="font-serif text-2xl text-[#1C1A18] mb-2">Review {product.name}</h3>
            <p className="text-xs text-[#806B59] mb-4">Share your feedback regarding craftsmanship and comfort.</p>

            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div>
                <label className="text-xs text-[#1C1A18] font-medium block mb-1">Your Name</label>
                <input
                  type="text"
                  value={newReview.author}
                  onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                  required
                  placeholder="e.g. Marcella Davies"
                  className="w-full px-3.5 py-2 bg-[#FFFFFF] border border-[#1C1A18]/15 rounded text-xs text-[#1C1A18] focus:outline-none focus:border-[#1C1A18]"
                />
              </div>

              <div>
                <label className="text-xs text-[#1C1A18] font-medium block mb-1">Rating</label>
                <select
                  value={newReview.rating}
                  onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
                  className="w-full px-3.5 py-2 bg-[#FFFFFF] border border-[#1C1A18]/15 rounded text-xs text-[#1C1A18] focus:outline-none focus:border-[#1C1A18]"
                >
                  <option value={5}>5 Stars - Exceptional Craftsmanship</option>
                  <option value={4}>4 Stars - High Quality</option>
                  <option value={3}>3 Stars - Good</option>
                  <option value={2}>2 Stars - Fair</option>
                  <option value={1}>1 Star - Poor</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-[#1C1A18] font-medium block mb-1">Feedback</label>
                <textarea
                  value={newReview.comment}
                  onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                  required
                  rows={4}
                  placeholder="Describe your tactile impression of the piece in your space..."
                  className="w-full px-3.5 py-2 bg-[#FFFFFF] border border-[#1C1A18]/15 rounded text-xs text-[#1C1A18] focus:outline-none focus:border-[#1C1A18]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setReviewModalOpen(false)}
                  className="px-4 py-2 text-xs uppercase font-medium text-[#806B59] hover:text-[#1C1A18]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#1C1A18] text-[#FBF9F5] rounded text-xs uppercase font-medium tracking-wider"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
