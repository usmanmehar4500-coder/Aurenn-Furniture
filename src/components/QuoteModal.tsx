import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { X, CheckCircle, Send, MessageCircle, Clock, ShieldCheck, Ruler } from 'lucide-react';

export const QuoteModal: React.FC = () => {
  const { quoteModalProduct, setQuoteModalProduct, showToast } = useShop();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    customNotes: '',
    isTrade: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!quoteModalProduct) return null;

  const product = quoteModalProduct;
  const activeColor = product.colors[0];

  const handleClose = () => {
    setQuoteModalProduct(null);
    setSubmitted(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      showToast('Please provide your name and email address', undefined, 'error');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      showToast('Quote Request Submitted', `Our private concierge will contact you regarding ${product.name}`, 'success');
    }, 800);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Auren Living Concierge, I would like to inquire about bespoke pricing and lead time for "${product.name}" in ${activeColor?.name || 'standard finish'}. (Ref ID: ${product.id})`
  );
  // Demo international luxury concierge WhatsApp number
  const whatsappUrl = `https://wa.me/18889287360?text=${whatsappMessage}`;

  return (
    <div 
      id="quote-request-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C1A18]/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={handleClose}
    >
      <div 
        id="quote-request-modal"
        onClick={e => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-[#FBF9F5] rounded-lg sm:rounded-xl shadow-[0_20px_60px_rgba(28,26,24,0.25)] border border-[#1C1A18]/10 p-6 sm:p-8 text-[#1C1A18] animate-in zoom-in-95 duration-200"
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 p-2 rounded-full text-[#806B59] hover:text-[#1C1A18] hover:bg-[#EFEAE2] transition-colors focus:outline-none"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 text-center">
            <div className="w-14 h-14 rounded-full bg-[#4A7055]/10 text-[#4A7055] flex items-center justify-center mx-auto mb-5">
              <CheckCircle className="w-7 h-7" />
            </div>
            <span className="text-[10px] uppercase font-semibold tracking-[0.25em] text-[#806B59] block mb-2">
              INQUIRY RECORDED
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#1C1A18] mb-3">
              Thank You for Your Interest
            </h3>
            <p className="text-xs sm:text-sm text-[#806B59] max-w-md mx-auto mb-6 leading-relaxed">
              Your inquiry for <strong className="text-[#1C1A18]">{product.name}</strong> has been transmitted to our Senior Furniture Concierge. We will prepare custom dimension specs, finish swatches, and bespoke pricing within 24 hours.
            </p>
            <button
              onClick={handleClose}
              className="bg-[#1C1A18] text-[#FBF9F5] px-8 py-3 rounded-[3px] text-xs uppercase font-medium tracking-[0.16em] hover:bg-[#3E3834] transition-colors"
            >
              Continue Exploring
            </button>
          </div>
        ) : (
          <div>
            {/* Modal Header */}
            <div className="mb-6 pb-5 border-b border-[#1C1A18]/10">
              <span className="text-[10px] uppercase font-semibold tracking-[0.25em] text-[#806B59] block mb-1">
                AUREN LIVING ATELIER
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1A18] font-normal">
                Request a Bespoke Quote
              </h2>
              <p className="text-xs text-[#806B59] mt-1">
                Direct atelier pricing, custom architectural dimensions, and trade specifications.
              </p>
            </div>

            {/* Product Summary Snippet */}
            <div className="flex items-center gap-4 p-3.5 mb-6 rounded-lg bg-[#EFEAE2]/60 border border-[#1C1A18]/8">
              <img
                src={product.images[0]}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded object-cover bg-[#FBF9F5] shrink-0"
              />
              <div className="flex-1 min-w-0">
                <span className="text-[10px] uppercase tracking-wider text-[#806B59] block">
                  {product.room.replace('-', ' ')} · {product.category}
                </span>
                <h3 className="font-serif text-base text-[#1C1A18] font-medium truncate">
                  {product.name}
                </h3>
                <div className="flex items-center gap-2 mt-1 text-[11px] text-[#806B59]">
                  <span>Finish: {activeColor.name}</span>
                  <span>·</span>
                  <span className="font-medium text-[#1C1A18]">Inquire for Price</span>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] uppercase tracking-wider font-medium text-[#1C1A18] block mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Julian Montgomery"
                    required
                    className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#1C1A18]/15 rounded-[3px] text-xs text-[#1C1A18] placeholder-[#806B59]/50 focus:outline-none focus:border-[#1C1A18]"
                  />
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider font-medium text-[#1C1A18] block mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="client@residence.com"
                    required
                    className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#1C1A18]/15 rounded-[3px] text-xs text-[#1C1A18] placeholder-[#806B59]/50 focus:outline-none focus:border-[#1C1A18]"
                  />
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider font-medium text-[#1C1A18] block mb-1">
                    Phone / Mobile
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#1C1A18]/15 rounded-[3px] text-xs text-[#1C1A18] placeholder-[#806B59]/50 focus:outline-none focus:border-[#1C1A18]"
                  />
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider font-medium text-[#1C1A18] block mb-1">
                    Project City / Country
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g. New York, London, Dubai"
                    className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#1C1A18]/15 rounded-[3px] text-xs text-[#1C1A18] placeholder-[#806B59]/50 focus:outline-none focus:border-[#1C1A18]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-wider font-medium text-[#1C1A18] block mb-1">
                  Customization & Room Specification Notes
                </label>
                <textarea
                  name="customNotes"
                  rows={3}
                  value={formData.customNotes}
                  onChange={handleInputChange}
                  placeholder="Mention custom upholstery preferences, COM fabrics, specific room layout dimensions, or target installation date..."
                  className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#1C1A18]/15 rounded-[3px] text-xs text-[#1C1A18] placeholder-[#806B59]/50 focus:outline-none focus:border-[#1C1A18] resize-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="trade-checkbox"
                  name="isTrade"
                  checked={formData.isTrade}
                  onChange={handleInputChange}
                  className="w-4 h-4 rounded text-[#1C1A18] border-[#1C1A18]/20 focus:ring-0 cursor-pointer"
                />
                <label htmlFor="trade-checkbox" className="text-xs text-[#806B59] cursor-pointer">
                  I am an interior designer, architect, or hospitality developer (Trade pricing applies)
                </label>
              </div>

              {/* Submit Button + WhatsApp Alternative */}
              <div className="pt-4 border-t border-[#1C1A18]/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-[#1C1A18] hover:bg-[#3E3834] text-[#FBF9F5] py-3.5 px-6 rounded-[3px] text-xs uppercase font-medium tracking-[0.16em] flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Transmitting Request...' : 'Send Quote Request'}</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#EFEAE2] hover:bg-[#D9CDBE] text-[#1C1A18] py-3.5 px-5 rounded-[3px] text-xs uppercase font-medium tracking-[0.12em] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#4A7055]" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>

              {/* Trust Tag */}
              <div className="pt-2 flex items-center justify-center gap-4 text-[11px] text-[#806B59]">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Response within 24h</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Complimentary White Glove Consultation</span>
                </span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
