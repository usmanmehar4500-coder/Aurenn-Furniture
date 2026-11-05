import React from 'react';
import { useShop } from '../context/ShopContext';
import { RoomType } from '../types';
import { Instagram, Facebook, Linkedin, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentPage, setSelectedRoomFilter, navigateToShopWithFilter } = useShop();

  const handleRoomClick = (room: RoomType) => {
    navigateToShopWithFilter(room);
  };

  return (
    <footer id="main-footer" className="bg-[#252321] text-[#EFEAE2] pt-16 sm:pt-20 pb-12 border-t border-[#3A3632]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Brand & Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-12 pb-16 border-b border-[#3E3A36]">
          
          {/* Brand Info (2 cols) */}
          <div className="lg:col-span-2">
            <button 
              onClick={() => { setCurrentPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="text-left focus:outline-none group mb-4"
            >
              <div className="flex flex-col">
                <span className="font-serif text-2xl tracking-[0.16em] font-medium text-[#F7F4EF] group-hover:text-[#D9CDBE] transition-colors leading-none">
                  AUREN LIVING
                </span>
                <span className="text-[8.5px] tracking-[0.32em] text-[#B8A99A] uppercase mt-1">
                  PREMIUM MODERN FURNITURE
                </span>
              </div>
            </button>

            <p className="text-xs sm:text-[13px] text-[#B8A99A] leading-relaxed max-w-sm mt-3 mb-6 font-normal">
              Architectural luxury furniture designed for the way you live. Handcrafted solid European woods, Italian bouclé, honed stone, and bespoke residential pieces.
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-3 text-[#B8A99A]">
              <a 
                href="#instagram" 
                aria-label="Instagram"
                onClick={(e) => e.preventDefault()}
                className="w-9 h-9 rounded-full bg-[#322E2A] hover:bg-[#806B59] hover:text-[#FFFFFF] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="#facebook" 
                aria-label="Facebook"
                onClick={(e) => e.preventDefault()}
                className="w-9 h-9 rounded-full bg-[#322E2A] hover:bg-[#806B59] hover:text-[#FFFFFF] flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="#linkedin" 
                aria-label="LinkedIn"
                onClick={(e) => e.preventDefault()}
                className="w-9 h-9 rounded-full bg-[#322E2A] hover:bg-[#806B59] hover:text-[#FFFFFF] flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#F7F4EF] mb-4">
              Shop
            </h4>
            <ul className="space-y-2.5 text-xs text-[#B8A99A]">
              <li>
                <button onClick={() => { setSelectedRoomFilter('all'); setCurrentPage('shop'); }} className="hover:text-[#F7F4EF] transition-colors">
                  All Furniture
                </button>
              </li>
              <li>
                <button onClick={() => handleRoomClick('living-room')} className="hover:text-[#F7F4EF] transition-colors">
                  Sofas & Sectionals
                </button>
              </li>
              <li>
                <button onClick={() => handleRoomClick('living-room')} className="hover:text-[#F7F4EF] transition-colors">
                  Lounge Chairs
                </button>
              </li>
              <li>
                <button onClick={() => handleRoomClick('dining-room')} className="hover:text-[#F7F4EF] transition-colors">
                  Dining Tables
                </button>
              </li>
              <li>
                <button onClick={() => handleRoomClick('bedroom')} className="hover:text-[#F7F4EF] transition-colors">
                  Platform Beds
                </button>
              </li>
              <li>
                <button onClick={() => handleRoomClick('living-room')} className="hover:text-[#F7F4EF] transition-colors">
                  Credenzas & Media
                </button>
              </li>
              <li>
                <button onClick={() => handleRoomClick('home-office')} className="hover:text-[#F7F4EF] transition-colors">
                  Desks & Workspaces
                </button>
              </li>
            </ul>
          </div>

          {/* Rooms Column */}
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#F7F4EF] mb-4">
              Rooms
            </h4>
            <ul className="space-y-2.5 text-xs text-[#B8A99A]">
              <li>
                <button onClick={() => handleRoomClick('living-room')} className="hover:text-[#F7F4EF] transition-colors">
                  Living Room
                </button>
              </li>
              <li>
                <button onClick={() => handleRoomClick('dining-room')} className="hover:text-[#F7F4EF] transition-colors">
                  Dining Room
                </button>
              </li>
              <li>
                <button onClick={() => handleRoomClick('bedroom')} className="hover:text-[#F7F4EF] transition-colors">
                  Bedroom
                </button>
              </li>
              <li>
                <button onClick={() => handleRoomClick('home-office')} className="hover:text-[#F7F4EF] transition-colors">
                  Home Office
                </button>
              </li>
              <li>
                <button onClick={() => handleRoomClick('outdoor')} className="hover:text-[#F7F4EF] transition-colors">
                  Outdoor Sanctuary
                </button>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#F7F4EF] mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs text-[#B8A99A]">
              <li>
                <button onClick={() => setCurrentPage('about')} className="hover:text-[#F7F4EF] transition-colors">
                  About Our Studio
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('about')} className="hover:text-[#F7F4EF] transition-colors">
                  Craft & Materials
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('about')} className="hover:text-[#F7F4EF] transition-colors">
                  Sustainability Pledge
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('contact')} className="hover:text-[#F7F4EF] transition-colors">
                  Showroom Locations
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('contact')} className="hover:text-[#F7F4EF] transition-colors">
                  Trade & Hospitality
                </button>
              </li>
            </ul>
          </div>

          {/* Help & Care Column */}
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#F7F4EF] mb-4">
              Help & Care
            </h4>
            <ul className="space-y-2.5 text-xs text-[#B8A99A]">
              <li>
                <button onClick={() => setCurrentPage('contact')} className="hover:text-[#F7F4EF] transition-colors">
                  White Glove Shipping
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('contact')} className="hover:text-[#F7F4EF] transition-colors">
                  Warranty & Craftsmanship
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('contact')} className="hover:text-[#F7F4EF] transition-colors">
                  Product Care Guide
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('contact')} className="hover:text-[#F7F4EF] transition-colors">
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('contact')} className="hover:text-[#F7F4EF] transition-colors">
                  Concierge Support
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Trust & Legal Strip */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-[#806B59] gap-4">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-[#B8A99A]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#B8A99A]" />
              <span>Confidential Atelier Inquiries</span>
            </span>
            <span className="flex items-center gap-1.5 text-[#B8A99A]">
              <Truck className="w-3.5 h-3.5 text-[#B8A99A]" />
              <span>Complimentary Delivery on All Orders</span>
            </span>
            <span className="flex items-center gap-1.5 text-[#B8A99A] hidden sm:flex">
              <RefreshCw className="w-3.5 h-3.5 text-[#B8A99A]" />
              <span>10-Year Architectural Warranty</span>
            </span>
          </div>

          <div className="flex items-center gap-4 text-[#B8A99A]">
            <span>© {new Date().getFullYear()} AUREN LIVING. All rights reserved.</span>
            <span>•</span>
            <button onClick={() => setCurrentPage('contact')} className="hover:underline">Privacy Policy</button>
            <span>•</span>
            <button onClick={() => setCurrentPage('contact')} className="hover:underline">Terms of Service</button>
          </div>
        </div>

      </div>
    </footer>
  );
};
