import React from 'react';
import { useShop } from '../context/ShopContext';
import { Phone, Calendar, ArrowRight, MessageCircle } from 'lucide-react';

export const ConciergeCTA: React.FC = () => {
  const { setCurrentPage } = useShop();

  const handleBookConsultation = () => {
    setCurrentPage('contact');
  };

  const whatsappUrl = `https://wa.me/18889287360?text=${encodeURIComponent(
    'Hello Auren Living, I would like to schedule a private furniture and architectural consultation.'
  )}`;

  return (
    <section id="concierge-cta-section" className="py-20 sm:py-28 bg-[#1C1A18] text-[#FBF9F5] relative overflow-hidden">
      {/* Subtle Background Gradient Accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#9E8265]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 rounded-full bg-[#806B59]/10 blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <span className="text-[10.5px] font-semibold tracking-[0.25em] uppercase text-[#C2A88F] block mb-3">
          BESPOKE RESIDENTIAL SERVICES
        </span>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight mb-5 text-[#FBF9F5]">
          Curate Your Home with Our Atelier
        </h2>

        <p className="text-sm sm:text-base text-[#D9CDBE]/80 max-w-xl mx-auto mb-10 leading-relaxed font-normal">
          Whether outfitting a full architectural residence or commissioning a bespoke dimensioned piece, our senior furniture concierges guide every step—from timber finishes to room-of-choice placement.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={handleBookConsultation}
            className="w-full sm:w-auto bg-[#FBF9F5] hover:bg-[#EFEAE2] text-[#1C1A18] px-8 py-4 rounded-[3px] text-xs uppercase font-medium tracking-[0.16em] inline-flex items-center justify-center gap-2.5 transition-all transform hover:-translate-y-0.5 shadow-lg active:translate-y-0"
          >
            <span>REQUEST PRIVATE CONSULTATION</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-transparent border border-[#FBF9F5]/30 hover:border-[#FBF9F5] text-[#FBF9F5] px-7 py-4 rounded-[3px] text-xs uppercase font-medium tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#4A7055]" />
            <span>DIRECT CONCIERGE CHAT</span>
          </a>
        </div>

        <div className="mt-12 pt-8 border-t border-[#FBF9F5]/10 flex flex-wrap items-center justify-center gap-8 text-xs text-[#D9CDBE]/70">
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-[#C2A88F]" />
            <span>Toll Free: +1 (888) 928-7360</span>
          </div>
          <span className="hidden sm:inline text-[#FBF9F5]/20">·</span>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#C2A88F]" />
            <span>Private Appointments: Monday – Saturday</span>
          </div>
          <span className="hidden sm:inline text-[#FBF9F5]/20">·</span>
          <span>Trade Program Access Available</span>
        </div>
      </div>
    </section>
  );
};
