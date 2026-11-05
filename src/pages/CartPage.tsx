import React from 'react';
import { useShop } from '../context/ShopContext';
import { Trash2, ArrowRight, Minus, Plus, FolderHeart, ShieldCheck, Truck, MessageCircle, Phone } from 'lucide-react';
import { PRICE_INQUIRY_LABEL } from '../utils/format';

export const CartPage: React.FC = () => {
  const { 
    cart, 
    updateQuantity, 
    removeFromCart, 
    cartCount,
    setCurrentPage 
  } = useShop();

  if (cart.length === 0) {
    return (
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
        <div className="w-16 h-16 rounded-full bg-[#EFEAE2] flex items-center justify-center mx-auto mb-6 text-[#806B59]">
          <FolderHeart className="w-8 h-8 stroke-[1.5]" />
        </div>
        <span className="text-[10.5px] uppercase font-semibold tracking-[0.25em] text-[#9E8265] block mb-2">
          INQUIRY PORTFOLIO
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#1C1A18] mb-3 font-normal">
          Your Inquiry Portfolio is Empty
        </h1>
        <p className="text-sm text-[#806B59] max-w-md mx-auto mb-8 leading-relaxed font-normal">
          Curate your desired furniture pieces to request bespoke dimension specs, fabric swatches, and direct atelier pricing.
        </p>
        <button
          onClick={() => setCurrentPage('shop')}
          className="bg-[#1C1A18] hover:bg-[#3E3834] text-[#FBF9F5] px-8 py-3.5 rounded-[3px] text-xs uppercase font-medium tracking-[0.16em] inline-flex items-center gap-2 transition-colors"
        >
          <span>Explore All Furniture</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  const whatsappMessage = encodeURIComponent(
    `Hello Auren Living Concierge, I have curated ${cartCount} piece(s) in my inquiry portfolio and would like to request bespoke pricing: ${cart.map(i => `${i.quantity}x ${i.product.name} (${i.selectedColor.name})`).join(', ')}.`
  );
  const whatsappUrl = `https://wa.me/18889287360?text=${whatsappMessage}`;

  return (
    <div id="cart-page" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      
      {/* Title */}
      <div className="mb-8">
        <span className="text-[10.5px] uppercase font-semibold tracking-[0.25em] text-[#9E8265] block mb-1">
          CURATED SELECTIONS
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#1C1A18] font-normal">
          Your Inquiry Portfolio ({cartCount} {cartCount === 1 ? 'Piece' : 'Pieces'})
        </h1>
      </div>

      {/* Complimentary Delivery Advisory Banner */}
      <div className="bg-[#EFEAE2]/70 rounded-lg p-4 sm:p-5 mb-10 border border-[#1C1A18]/6 flex items-center justify-between">
        <div className="flex items-center gap-3 text-xs sm:text-sm text-[#1C1A18]">
          <div className="p-2.5 rounded-full bg-[#1C1A18]/5 text-[#1C1A18]">
            <Truck className="w-4 h-4" />
          </div>
          <div>
            <span className="font-medium text-[#1C1A18] block">
              Complimentary White Glove Delivery & Bespoke Room Placement
            </span>
            <span className="text-[#806B59] text-xs">
              Every commission includes two-person in-home placement and packaging removal with zero delivery charges.
            </span>
          </div>
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-[#4A7055] bg-[#4A7055]/10 px-3 py-1 rounded shrink-0 hidden sm:inline-block">
          Included
        </span>
      </div>

      {/* Grid: Cart Items List + Order Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        
        {/* Cart Items List (7 cols) */}
        <div className="lg:col-span-7 divide-y divide-[#1C1A18]/8">
          {cart.map((item) => (
            <div key={item.id} className="py-6 flex flex-col sm:flex-row gap-5 items-start">
              
              {/* Product Thumbnail */}
              <img
                src={item.product.images[0]}
                alt={item.product.name}
                referrerPolicy="no-referrer"
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-md object-cover bg-[#EFEAE2] shrink-0 border border-[#1C1A18]/6"
              />

              {/* Product Details */}
              <div className="flex-1 flex flex-col justify-between h-full w-full">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[10px] uppercase font-semibold text-[#806B59] tracking-wider block mb-0.5">
                        {item.product.room.replace('-', ' ')} · {item.product.category}
                      </span>
                      <h3 className="font-serif text-lg text-[#1C1A18] font-medium">
                        {item.product.name}
                      </h3>
                    </div>

                    <span className="text-xs font-semibold text-[#1C1A18] tracking-wide shrink-0">
                      {PRICE_INQUIRY_LABEL}
                    </span>
                  </div>

                  <p className="text-xs text-[#806B59] mt-1.5 flex items-center gap-2">
                    <span>Finish: <strong className="text-[#1C1A18] font-medium">{item.selectedColor.name}</strong></span>
                    <span 
                      className="w-3 h-3 rounded-full border border-[#1C1A18]/20 inline-block" 
                      style={{ backgroundColor: item.selectedColor.hex }}
                    />
                  </p>
                </div>

                {/* Quantity Controls & Remove */}
                <div className="flex items-center justify-between pt-4 mt-2">
                  <div className="flex items-center border border-[#1C1A18]/20 rounded-[3px] bg-[#FFFFFF]">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-2.5 py-1 text-xs text-[#1C1A18] hover:bg-[#EFEAE2] transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-3 py-1 text-xs font-semibold text-[#1C1A18] min-w-[2rem] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-2.5 py-1 text-xs text-[#1C1A18] hover:bg-[#EFEAE2] transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs text-[#806B59] hover:text-[#1C1A18] flex items-center gap-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Order / Portfolio Summary (5 cols) */}
        <div className="lg:col-span-5 bg-[#FFFFFF] p-6 sm:p-8 rounded-lg border border-[#1C1A18]/10 shadow-xs">
          <span className="text-[10px] uppercase font-semibold tracking-[0.2em] text-[#806B59] block mb-1">
            PORTFOLIO OVERVIEW
          </span>
          <h2 className="font-serif text-2xl text-[#1C1A18] font-medium mb-6">
            Bespoke Quote Summary
          </h2>

          <div className="space-y-3.5 text-xs text-[#806B59] pb-6 border-b border-[#1C1A18]/8">
            <div className="flex justify-between">
              <span>Curated Pieces</span>
              <span className="text-[#1C1A18] font-medium">{cartCount} items</span>
            </div>

            <div className="flex justify-between">
              <span>Delivery Logistics</span>
              <span className="text-[#4A7055] font-medium">
                Complimentary White Glove
              </span>
            </div>

            <div className="flex justify-between">
              <span>Finishes & COM</span>
              <span className="text-[#1C1A18] font-medium">Bespoke Options Included</span>
            </div>

            <div className="flex justify-between">
              <span>Pricing Estimation</span>
              <span className="text-[#1C1A18] font-semibold">Provided with Formal Quote</span>
            </div>
          </div>

          {/* Callout */}
          <div className="py-5 border-b border-[#1C1A18]/8 text-xs text-[#806B59] leading-relaxed">
            <p>
              Submit your portfolio to receive tailored pricing, estimated dispatch dates from our European atelier, and optional finish swatch kits.
            </p>
          </div>

          {/* Proceed CTA */}
          <div className="pt-6 space-y-3">
            <button
              id="proceed-to-checkout-btn"
              onClick={() => setCurrentPage('checkout')}
              className="w-full bg-[#1C1A18] hover:bg-[#3E3834] text-[#FBF9F5] py-4 rounded-[3px] text-xs uppercase font-medium tracking-[0.16em] flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <span>Proceed to Request Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#EFEAE2] hover:bg-[#D9CDBE] text-[#1C1A18] py-3 rounded-[3px] text-xs uppercase font-medium tracking-[0.12em] flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#4A7055]" />
              <span>Instant WhatsApp Review</span>
            </a>
          </div>

          {/* Guarantee Badge */}
          <div className="mt-6 flex items-center justify-center gap-2 text-[11px] text-[#806B59]">
            <ShieldCheck className="w-4 h-4" />
            <span>Confidential Inquiries • 10-Year Architectural Warranty</span>
          </div>
        </div>

      </div>
    </div>
  );
};
