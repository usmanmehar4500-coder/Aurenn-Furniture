import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { ArrowUpRight, MessageSquare, Eye } from 'lucide-react';
import { IMAGES } from '../data/images';
import { PRODUCTS } from '../data/products';
import { PRICE_INQUIRY_LABEL } from '../utils/format';

interface Hotspot {
  id: string;
  top: string;
  left: string;
  productId: string;
  pieceName: string;
  pieceCategory: string;
}

export const InspirationGallery: React.FC = () => {
  const { setCurrentPage, setSelectedRoomFilter, openProductDetail, openQuoteModal } = useShop();
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);

  const spaces: {
    id: string;
    title: string;
    description: string;
    image: string;
    room: 'living-room' | 'dining-room' | 'bedroom';
    hotspots: Hotspot[];
  }[] = [
    {
      id: 'soho-penthouse',
      title: 'SoHo Residence · New York',
      description: 'Arden Curved Sofa paired with the Vesper Travertine Table in flooded morning light.',
      image: IMAGES.heroInterior,
      room: 'living-room',
      hotspots: [
        {
          id: 'hs-sofa',
          top: '58%',
          left: '38%',
          productId: 'prod-01',
          pieceName: 'Arden Curved Bouclé Sofa',
          pieceCategory: 'Living Room · Sofas',
        },
        {
          id: 'hs-table',
          top: '72%',
          left: '62%',
          productId: 'prod-06',
          pieceName: 'Vesper Travertine Coffee Table',
          pieceCategory: 'Living Room · Tables',
        },
      ],
    },
    {
      id: 'copenhagen-villa',
      title: 'Copenhagen Atelier House',
      description: 'Rowan Solid Oak Dining Table & sculpted seating in a minimalist stone pavilion.',
      image: IMAGES.diningRoom,
      room: 'dining-room',
      hotspots: [
        {
          id: 'hs-dining-table',
          top: '64%',
          left: '50%',
          productId: 'prod-02',
          pieceName: 'Rowan Solid Oak Dining Table',
          pieceCategory: 'Dining Room · Tables',
        },
      ],
    },
    {
      id: 'zurich-sanctuary',
      title: 'Lake Zurich Villa',
      description: 'Sora Linen Floating Bed enveloped by custom white oak timber cladding.',
      image: IMAGES.bedroom,
      room: 'bedroom',
      hotspots: [
        {
          id: 'hs-bed',
          top: '60%',
          left: '48%',
          productId: 'prod-05',
          pieceName: 'Sora Upholstered Linen Bed',
          pieceCategory: 'Bedroom · Beds',
        },
      ],
    },
    {
      id: 'paris-salon',
      title: 'Rue de Grenelle Salon',
      description: 'Bespoke sculptural lounge nook wrapped in warm wool bouclé and brushed bronze.',
      image: IMAGES.editorialLounge,
      room: 'living-room',
      hotspots: [
        {
          id: 'hs-chair',
          top: '55%',
          left: '42%',
          productId: 'prod-03',
          pieceName: 'Milo Sculptural Lounge Chair',
          pieceCategory: 'Living Room · Chairs',
        },
      ],
    },
  ];

  const handleHotspotAction = (e: React.MouseEvent, productId: string, action: 'quote' | 'detail') => {
    e.stopPropagation();
    const targetProduct = PRODUCTS.find((p) => p.id === productId);
    if (!targetProduct) return;
    if (action === 'quote') {
      openQuoteModal(targetProduct);
    } else {
      openProductDetail(targetProduct);
    }
  };

  return (
    <section id="inspiration-gallery-section" className="py-20 sm:py-28 bg-[#EFEAE2]/40 border-t border-[#1C1A18]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <span className="text-[10.5px] font-semibold tracking-[0.25em] uppercase text-[#9E8265] block mb-2">
              RESIDENTIAL INSPIRATION · SHOP THE SPACE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1A18] tracking-tight font-normal">
              Architecture in Harmony
            </h2>
            <p className="text-sm sm:text-base text-[#806B59] mt-2.5 font-normal max-w-xl leading-relaxed">
              Explore how discerning architects integrate Auren Living pieces into serene environments worldwide. Tap markers to discover each creation.
            </p>
          </div>

          <button
            onClick={() => {
              setSelectedRoomFilter('all');
              setCurrentPage('shop');
            }}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#1C1A18] hover:text-[#9E8265] transition-colors group self-start sm:self-end pb-1 border-b border-[#1C1A18]/20 hover:border-[#9E8265]"
          >
            <span>Explore All Projects</span>
            <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Curated Architectural Photo Grid with Interactive Hotspots */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {spaces.map((item, idx) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-lg sm:rounded-xl bg-[#EFEAE2] shadow-[0_4px_20px_rgba(28,26,24,0.04)] aspect-[4/3] sm:aspect-auto ${
                idx === 0 || idx === 3 ? 'md:col-span-2 min-h-[360px] sm:min-h-[440px]' : 'min-h-[320px] sm:min-h-[440px]'
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover object-center transform scale-100 group-hover:scale-103 transition-transform duration-1000 ease-out"
              />

              {/* Gradient Scrim for Pristine Legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A18]/85 via-[#1C1A18]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300" />

              {/* Interactive Hotspot Pins */}
              {item.hotspots.map((hs) => {
                const isOpened = activeHotspot === hs.id;
                return (
                  <div
                    key={hs.id}
                    className="absolute z-20"
                    style={{ top: hs.top, left: hs.left }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* Pulsing Pin Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveHotspot(isOpened ? null : hs.id);
                      }}
                      className="relative w-7 h-7 rounded-full bg-[#FFFFFF]/90 backdrop-blur-md text-[#1C1A18] flex items-center justify-center shadow-lg border border-[#1C1A18]/20 transition-transform active:scale-90 hover:scale-110"
                      title={hs.pieceName}
                    >
                      <span className="w-2 h-2 rounded-full bg-[#1C1A18]" />
                      <span className="absolute inset-0 rounded-full bg-[#FFFFFF]/60 animate-ping duration-1000 pointer-events-none" />
                    </button>

                    {/* Floating Architectural Card on Click/Hover */}
                    {isOpened && (
                      <div className="absolute left-1/2 -translate-x-1/2 bottom-9 w-60 sm:w-64 bg-[#FFFFFF] rounded-md shadow-2xl p-3.5 border border-[#1C1A18]/15 z-30 animate-in fade-in zoom-in-95 duration-200">
                        <span className="text-[9.5px] uppercase tracking-wider text-[#806B59] font-medium block">
                          {hs.pieceCategory}
                        </span>
                        <h4 className="font-serif text-sm font-medium text-[#1C1A18] mt-0.5 leading-snug">
                          {hs.pieceName}
                        </h4>
                        <div className="text-[11px] font-medium text-[#806B59] mt-1">
                          {PRICE_INQUIRY_LABEL}
                        </div>

                        <div className="mt-2.5 pt-2 border-t border-[#1C1A18]/8 flex items-center gap-1.5">
                          <button
                            onClick={(e) => handleHotspotAction(e, hs.productId, 'quote')}
                            className="flex-1 py-1.5 bg-[#1C1A18] text-[#FBF9F5] text-[10px] uppercase font-medium tracking-wider rounded-[2px] flex items-center justify-center gap-1"
                          >
                            <MessageSquare className="w-2.5 h-2.5" />
                            <span>Inquire</span>
                          </button>
                          <button
                            onClick={(e) => handleHotspotAction(e, hs.productId, 'detail')}
                            className="flex-1 py-1.5 bg-[#EFEAE2] text-[#1C1A18] text-[10px] uppercase font-medium tracking-wider rounded-[2px] flex items-center justify-center gap-1 hover:bg-[#D9CDBE]"
                          >
                            <Eye className="w-2.5 h-2.5 text-[#806B59]" />
                            <span>Details</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Bottom Room Banner */}
              <div 
                onClick={() => {
                  setSelectedRoomFilter(item.room);
                  setCurrentPage('shop');
                }}
                className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col justify-end text-left text-[#FBF9F5] cursor-pointer"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] uppercase font-semibold tracking-[0.2em] text-[#D9CDBE]">
                    {item.title}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#D9CDBE] opacity-0 group-hover:opacity-100 transform translate-y-1 group-hover:translate-y-0 transition-all duration-300" />
                </div>
                <p className="text-xs sm:text-sm text-[#FBF9F5]/90 leading-relaxed font-normal max-w-md">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
