import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { Eye, MessageSquare, Compass, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { PRICE_INQUIRY_LABEL } from '../utils/format';

export const CraftSpotlight: React.FC = () => {
  const { openProductDetail, openQuoteModal } = useShop();

  // Highlight the iconic Arden Curved Bouclé Sofa or Rowan Dining Table
  const spotlightProduct = PRODUCTS.find(p => p.id === 'prod-01') || PRODUCTS[0];
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const images = spotlightProduct.images;

  return (
    <section id="architectural-spotlight-section" className="py-20 sm:py-28 bg-[#FBF9F5] border-t border-[#1C1A18]/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#9E8265]" />
            <span className="text-[10.5px] font-semibold tracking-[0.25em] uppercase text-[#9E8265]">
              ARCHITECTURAL SPOTLIGHT
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1A18] tracking-tight font-normal">
            The Geometry of Quiet Luxury
          </h2>
          <p className="text-sm sm:text-base text-[#806B59] mt-3 font-normal leading-relaxed">
            An in-depth study in fluid ergonomics, kiln-dried joinery, and tactile Italian bouclé.
          </p>
        </div>

        {/* Asymmetrical Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left: Large High-Definition Imagery with Thumbnail Selector (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="relative aspect-[4/3] rounded-lg sm:rounded-xl overflow-hidden bg-[#EFEAE2] shadow-[0_12px_36px_rgba(28,26,24,0.06)] group">
              <img
                src={images[activeImageIndex] || images[0]}
                alt={spotlightProduct.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              
              {/* Floating Architectural Badge */}
              <div className="absolute top-4 left-4 bg-[#FBF9F5]/90 backdrop-blur-md px-3.5 py-1.5 rounded-[2px] border border-[#1C1A18]/10 text-[10px] uppercase font-mono tracking-widest text-[#1C1A18]">
                ATELIER PIECE Nº 01
              </div>

              {/* Price Inquiry Pill */}
              <div className="absolute bottom-4 right-4 bg-[#1C1A18]/90 backdrop-blur-md px-4 py-2 rounded-[2px] text-xs font-medium tracking-wide text-[#FBF9F5]">
                {PRICE_INQUIRY_LABEL}
              </div>
            </div>

            {/* Thumbnails Row */}
            {images.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {images.slice(0, 3).map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`aspect-[16/10] rounded-sm overflow-hidden border-2 transition-all ${
                      activeImageIndex === idx
                        ? 'border-[#1C1A18] opacity-100 shadow-xs'
                        : 'border-transparent opacity-60 hover:opacity-90'
                    }`}
                  >
                    <img src={img} alt="Thumbnail view" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Architectural Narrative & Direct Inquiry (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <span className="text-[10px] tracking-[0.25em] uppercase font-semibold text-[#806B59] block mb-2">
                FURNITURE SPOTLIGHT · {spotlightProduct.category.toUpperCase()}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#1C1A18] font-normal leading-tight tracking-tight">
                {spotlightProduct.name}
              </h3>
              <p className="text-sm sm:text-base text-[#806B59] mt-3 leading-relaxed font-normal">
                {spotlightProduct.description}
              </p>
            </div>

            {/* Architectural Highlights */}
            <div className="space-y-3.5 py-4 border-y border-[#1C1A18]/10 text-xs text-[#1C1A18]">
              <div className="flex items-center gap-3">
                <Compass className="w-4 h-4 text-[#9E8265] shrink-0" />
                <span className="text-[#806B59]">Dimensions:</span>
                <span className="font-medium text-[#1C1A18]">{spotlightProduct.dimensions.width} × {spotlightProduct.dimensions.depth} × {spotlightProduct.dimensions.height}</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-[#9E8265] shrink-0" />
                <span className="text-[#806B59]">Frame Core:</span>
                <span className="font-medium text-[#1C1A18]">Kiln-Dried FSC European Solid Beechwood</span>
              </div>
              <div className="flex items-center gap-3">
                <Sparkles className="w-4 h-4 text-[#9E8265] shrink-0" />
                <span className="text-[#806B59]">Lead Time:</span>
                <span className="font-medium text-[#1C1A18]">{spotlightProduct.leadTime}</span>
              </div>
            </div>

            {/* Material Finish Swatches */}
            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#806B59] font-medium block mb-2">
                Standard Atelier Finishes:
              </span>
              <div className="flex items-center gap-2">
                {spotlightProduct.colors.map((c, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#EFEAE2]/60 rounded-[2px] text-xs text-[#1C1A18] border border-[#1C1A18]/5"
                  >
                    <span className="w-2.5 h-2.5 rounded-full border border-[#1C1A18]/20" style={{ backgroundColor: c.hex }} />
                    <span className="text-[11px] font-medium">{c.name}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Dual Actions: "Inquire for Price" & "View Details" */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={() => openQuoteModal(spotlightProduct)}
                className="w-full sm:w-auto flex-1 bg-[#1C1A18] hover:bg-[#3E3834] text-[#FBF9F5] py-3.5 px-6 rounded-[3px] text-xs uppercase font-medium tracking-[0.16em] flex items-center justify-center gap-2 transition-all shadow-xs"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Inquire for Price</span>
              </button>

              <button
                onClick={() => openProductDetail(spotlightProduct)}
                className="w-full sm:w-auto flex-1 bg-[#EFEAE2] hover:bg-[#D9CDBE] text-[#1C1A18] py-3.5 px-6 rounded-[3px] text-xs uppercase font-medium tracking-[0.16em] flex items-center justify-center gap-2 transition-colors"
              >
                <Eye className="w-4 h-4 text-[#806B59]" />
                <span>View Details</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
