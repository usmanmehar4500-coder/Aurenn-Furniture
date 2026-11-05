import React from 'react';
import { useShop } from '../context/ShopContext';
import { CheckCircle, Truck, Calendar, Phone, ArrowRight, Mail, Sparkles } from 'lucide-react';

export const OrderConfirmationPage: React.FC = () => {
  const { setCurrentPage } = useShop();
  const quoteReference = `AL-Q${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div id="order-confirmation-page" className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
      <div className="w-16 h-16 rounded-full bg-[#EFEAE2] flex items-center justify-center mx-auto mb-6 text-[#9E8265] shadow-xs">
        <CheckCircle className="w-8 h-8 stroke-[1.6]" />
      </div>

      <span className="text-[10.5px] font-semibold tracking-[0.25em] uppercase text-[#9E8265] block mb-2">
        QUOTE REQUEST REGISTERED
      </span>

      <h1 className="font-serif text-3xl sm:text-5xl text-[#1C1A18] font-normal mb-3">
        Thank You for Your Inquiry
      </h1>

      <p className="text-sm sm:text-base text-[#806B59] max-w-lg mx-auto mb-8 font-normal leading-relaxed">
        Your portfolio submission <strong className="text-[#1C1A18] font-semibold">#{quoteReference}</strong> has been received by our European atelier directors. A formal bespoke quote with dimension sheets and lead times will be provided to your email.
      </p>

      {/* Confirmation Details Card */}
      <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-lg border border-[#1C1A18]/10 text-left shadow-xs mb-8 space-y-4">
        <div className="flex items-start gap-3.5 pb-4 border-b border-[#1C1A18]/8">
          <Calendar className="w-5 h-5 text-[#806B59] shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1C1A18]">
              Concierge Response Window
            </h4>
            <p className="text-xs text-[#806B59] mt-0.5 leading-relaxed">
              Within 24 business hours. A private atelier advisor will contact you to confirm custom upholstery choices, wood finishes, and spatial requirements.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3.5 pb-4 border-b border-[#1C1A18]/8">
          <Truck className="w-5 h-5 text-[#806B59] shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1C1A18]">
              Complimentary White Glove Placement
            </h4>
            <p className="text-xs text-[#806B59] mt-0.5 leading-relaxed">
              Every confirmed commission includes two-person in-home delivery, placement in your room of choice, assembly, and debris removal.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3.5">
          <Mail className="w-5 h-5 text-[#806B59] shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1C1A18]">
              Atelier Correspondence
            </h4>
            <p className="text-xs text-[#806B59] mt-0.5 leading-relaxed">
              Direct questions or architectural floor plans may be sent to <strong className="text-[#1C1A18] font-medium">concierge@aurenliving.com</strong> or toll-free at +1 (888) 928-7360.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          onClick={() => setCurrentPage('home')}
          className="w-full sm:w-auto bg-[#1C1A18] hover:bg-[#3E3834] text-[#FBF9F5] px-8 py-3.5 rounded-[3px] text-xs uppercase font-medium tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors"
        >
          <span>Return Home</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => setCurrentPage('shop')}
          className="w-full sm:w-auto bg-[#EFEAE2] hover:bg-[#D9CDBE] text-[#1C1A18] px-8 py-3.5 rounded-[3px] text-xs uppercase font-medium tracking-[0.16em] transition-colors"
        >
          Explore More Pieces
        </button>
      </div>
    </div>
  );
};
