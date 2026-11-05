import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { ShieldCheck, ArrowLeft, Send, Truck, Clock, MessageSquare, CheckCircle } from 'lucide-react';
import { PRICE_INQUIRY_LABEL } from '../utils/format';

export const CheckoutPage: React.FC = () => {
  const { cart, clearCart, setCurrentPage, showToast, cartCount } = useShop();

  const [formData, setFormData] = useState({
    firstName: 'Eleanor',
    lastName: 'Vance',
    email: 'eleanor.vance@residence.com',
    phone: '+1 (555) 234-5678',
    company: 'Vance Architecture Studio',
    address: '742 Evergreen Terrace, Suite 400',
    city: 'Portland',
    state: 'OR',
    postalCode: '97201',
    country: 'United States',
    timeframe: 'Immediate (Within 4-6 weeks)',
    notes: 'Please include Belgian linen and oak finish samples with our dimension review.',
    isTrade: true,
  });

  const [isProcessing, setIsProcessing] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      setFormData({
        ...formData,
        [name]: (e.target as HTMLInputElement).checked,
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.firstName || !formData.email || !formData.address) {
      showToast('Please fill out all required fields', undefined, 'error');
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      setCurrentPage('order-confirmation');
      showToast('Quote Request Received', 'Confirmation dispatched to ' + formData.email, 'success');
    }, 1000);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center">
        <h2 className="font-serif text-2xl text-[#1C1A18] mb-3">No Items in Portfolio</h2>
        <p className="text-sm text-[#806B59] mb-6">Your inquiry portfolio is empty. Please select furniture pieces before requesting a quote.</p>
        <button
          onClick={() => setCurrentPage('shop')}
          className="bg-[#1C1A18] text-[#FBF9F5] px-6 py-3 rounded text-xs uppercase tracking-wider font-medium hover:bg-[#3E3834] transition-colors"
        >
          Explore Collection
        </button>
      </div>
    );
  }

  return (
    <div id="checkout-page" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      
      {/* Back button */}
      <button
        onClick={() => setCurrentPage('cart')}
        className="inline-flex items-center gap-2 text-xs text-[#806B59] hover:text-[#1C1A18] mb-8 group transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5 transform group-hover:-translate-x-1 transition-transform" />
        <span>Return to Inquiry Portfolio</span>
      </button>

      {/* Advisory Banner */}
      <div className="bg-[#EFEAE2] border border-[#D9CDBE] rounded-md p-4 mb-8 flex items-center gap-3 text-xs text-[#806B59]">
        <ShieldCheck className="w-5 h-5 text-[#9E8265] shrink-0" />
        <span>
          <strong className="text-[#1C1A18] font-semibold">Direct Atelier Quote Request:</strong> You will not be charged. Our senior design team reviews every submission to calculate bespoke freight, custom timber lead times, and trade tier considerations.
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        
        {/* Left Form Area (7 cols) */}
        <form onSubmit={handlePlaceOrder} className="lg:col-span-7 space-y-8">
          
          {/* 1. Client Contact Details */}
          <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-lg border border-[#1C1A18]/10 shadow-xs">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-serif text-xl text-[#1C1A18] font-medium">1. Client & Atelier Information</h3>
              <span className="text-xs text-[#806B59]">Step 1 of 3</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase font-medium text-[#806B59] block mb-1">First Name *</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#1C1A18]/15 rounded text-xs text-[#1C1A18] focus:outline-none focus:border-[#1C1A18]"
                />
              </div>

              <div>
                <label className="text-xs uppercase font-medium text-[#806B59] block mb-1">Last Name *</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#1C1A18]/15 rounded text-xs text-[#1C1A18] focus:outline-none focus:border-[#1C1A18]"
                />
              </div>

              <div>
                <label className="text-xs uppercase font-medium text-[#806B59] block mb-1">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#1C1A18]/15 rounded text-xs text-[#1C1A18] focus:outline-none focus:border-[#1C1A18]"
                />
              </div>

              <div>
                <label className="text-xs uppercase font-medium text-[#806B59] block mb-1">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#1C1A18]/15 rounded text-xs text-[#1C1A18] focus:outline-none focus:border-[#1C1A18]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs uppercase font-medium text-[#806B59] block mb-1">
                  Firm / Architecture Studio (Optional)
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  placeholder="e.g. Studio Vance Interiors"
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#1C1A18]/15 rounded text-xs text-[#1C1A18] focus:outline-none focus:border-[#1C1A18]"
                />
              </div>
            </div>
          </div>

          {/* 2. Residence & Delivery Location */}
          <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-lg border border-[#1C1A18]/10 shadow-xs">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-serif text-xl text-[#1C1A18] font-medium">2. Residence & Delivery Destination</h3>
              <span className="text-xs text-[#806B59]">Step 2 of 3</span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs uppercase font-medium text-[#806B59] block mb-1">Street Address *</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#1C1A18]/15 rounded text-xs text-[#1C1A18] focus:outline-none focus:border-[#1C1A18]"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs uppercase font-medium text-[#806B59] block mb-1">City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#1C1A18]/15 rounded text-xs text-[#1C1A18] focus:outline-none focus:border-[#1C1A18]"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase font-medium text-[#806B59] block mb-1">State / Province</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#1C1A18]/15 rounded text-xs text-[#1C1A18] focus:outline-none focus:border-[#1C1A18]"
                  />
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <label className="text-xs uppercase font-medium text-[#806B59] block mb-1">Postal Code</label>
                  <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#1C1A18]/15 rounded text-xs text-[#1C1A18] focus:outline-none focus:border-[#1C1A18]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs uppercase font-medium text-[#806B59] block mb-1">Target Project Timeframe</label>
                <select
                  name="timeframe"
                  value={formData.timeframe}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#1C1A18]/15 rounded text-xs text-[#1C1A18] focus:outline-none focus:border-[#1C1A18]"
                >
                  <option value="Immediate (Within 4-6 weeks)">Immediate (Within 4-6 weeks)</option>
                  <option value="2-3 Months (In Construction / Remodeling)">2-3 Months (In Construction / Remodeling)</option>
                  <option value="6+ Months (Planning & Pre-Order)">6+ Months (Planning & Pre-Order)</option>
                </select>
              </div>
            </div>

            {/* Delivery Service Callout */}
            <div className="mt-6 pt-6 border-t border-[#1C1A18]/8">
              <div className="p-3.5 rounded border border-[#1C1A18]/15 bg-[#FBF9F5] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Truck className="w-5 h-5 text-[#806B59]" />
                  <div>
                    <span className="text-xs font-semibold text-[#1C1A18] block">
                      Complimentary White Glove Delivery Included
                    </span>
                    <span className="text-[11px] text-[#806B59]">
                      Two-person delivery team, room placement, hardware assembly, packaging removal.
                    </span>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#4A7055]">
                  COMPLIMENTARY
                </span>
              </div>
            </div>
          </div>

          {/* 3. Architectural Notes & Trade Status */}
          <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-lg border border-[#1C1A18]/10 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-xl text-[#1C1A18] font-medium">3. Bespoke Notes & Trade Specifications</h3>
              <span className="text-xs text-[#806B59]">Step 3 of 3</span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs uppercase font-medium text-[#806B59] block mb-1">
                  Customization Requests, COM Fabrics & Dimensions
                </label>
                <textarea
                  name="notes"
                  rows={4}
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Specify custom wood stains, bouclé / leather preferences, architectural access notes (e.g. freight elevators, tight stairwells)..."
                  className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#1C1A18]/15 rounded text-xs text-[#1C1A18] focus:outline-none focus:border-[#1C1A18] resize-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="trade-toggle"
                  name="isTrade"
                  checked={formData.isTrade}
                  onChange={handleInputChange}
                  className="w-4 h-4 rounded text-[#1C1A18] border-[#1C1A18]/20 focus:ring-0 cursor-pointer"
                />
                <label htmlFor="trade-toggle" className="text-xs text-[#806B59] cursor-pointer">
                  Request Trade Pricing Program & Swatch Box Delivery
                </label>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            id="submit-quote-request-btn"
            type="submit"
            disabled={isProcessing}
            className="w-full bg-[#1C1A18] hover:bg-[#3E3834] text-[#FBF9F5] py-4 rounded-[3px] text-xs uppercase font-medium tracking-[0.18em] flex items-center justify-center gap-2.5 shadow-md transition-all disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>
              {isProcessing ? 'Transmitting Request to Concierge...' : 'Submit Bespoke Quote Request'}
            </span>
          </button>
        </form>

        {/* Right Summary Area (5 cols) */}
        <div className="lg:col-span-5 bg-[#FFFFFF] p-6 sm:p-8 rounded-lg border border-[#1C1A18]/10 shadow-xs">
          <span className="text-[10px] uppercase font-semibold tracking-[0.2em] text-[#806B59] block mb-1">
            REQUEST SUMMARY
          </span>
          <h3 className="font-serif text-2xl text-[#1C1A18] font-medium mb-6">
            Curated Portfolio ({cartCount} {cartCount === 1 ? 'Item' : 'Items'})
          </h3>

          {/* Items Preview */}
          <div className="divide-y divide-[#1C1A18]/8 mb-6 max-h-72 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div key={item.id} className="py-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded object-cover bg-[#EFEAE2] shrink-0 border border-[#1C1A18]/5"
                  />
                  <div>
                    <h4 className="font-serif text-xs sm:text-sm text-[#1C1A18] font-medium">
                      {item.product.name}
                    </h4>
                    <span className="text-[11px] text-[#806B59] block">
                      {item.selectedColor.name} · Qty {item.quantity}
                    </span>
                  </div>
                </div>

                <span className="text-xs font-medium text-[#1C1A18] shrink-0">
                  {PRICE_INQUIRY_LABEL}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-3 text-xs text-[#806B59] pb-6 border-b border-[#1C1A18]/8">
            <div className="flex justify-between">
              <span>White Glove Delivery</span>
              <span className="text-[#4A7055] font-medium">Complimentary</span>
            </div>
            <div className="flex justify-between">
              <span>Finish Swatches</span>
              <span className="text-[#1C1A18] font-medium">Included on Request</span>
            </div>
            <div className="flex justify-between">
              <span>Formal Quote Timeline</span>
              <span className="text-[#1C1A18] font-medium">Within 24 Hours</span>
            </div>
          </div>

          <div className="pt-6">
            <div className="flex items-center gap-2 text-xs text-[#806B59]">
              <Clock className="w-4 h-4 text-[#9E8265]" />
              <span>Personal follow-up by an Auren Living Atelier Director</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
