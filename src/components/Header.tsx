import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  Menu, 
  X, 
  ChevronDown, 
  ArrowRight, 
  Phone, 
  Truck, 
  ShieldCheck 
} from 'lucide-react';
import { RoomType } from '../types';

export const Header: React.FC = () => {
  const { 
    currentPage, 
    setCurrentPage, 
    cartCount, 
    wishlist, 
    setSearchOpen, 
    navigateToShopWithFilter 
  } = useShop();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roomsDropdownOpen, setRoomsDropdownOpen] = useState(false);
  const [collectionsDropdownOpen, setCollectionsDropdownOpen] = useState(false);
  const [announcementIndex, setAnnouncementIndex] = useState(0);

  const announcements = [
    { icon: Truck, text: 'Complimentary White Glove Delivery & Bespoke Placement on All Commissions' },
    { icon: ShieldCheck, text: 'Master Architectural Craftsmanship & 10-Year Warranty' },
    { icon: Phone, text: 'Private Concierge: +1 (888) 928-7360' }
  ];

  // Rotate announcement on mobile
  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIndex(prev => (prev + 1) % announcements.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [announcements.length]);

  // Scroll listener for sticky header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: any) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    setRoomsDropdownOpen(false);
    setCollectionsDropdownOpen(false);
  };

  const handleRoomSelect = (room: RoomType) => {
    navigateToShopWithFilter(room);
    setMobileMenuOpen(false);
    setRoomsDropdownOpen(false);
  };

  return (
    <header className="w-full z-40 relative">
      {/* 1. Slim Announcement Bar */}
      <div 
        id="announcement-bar" 
        className="w-full bg-[#252321] text-[#EFEAE2] text-[11px] md:text-xs tracking-[0.05em] py-2 px-4 transition-all duration-300 border-b border-[#3A3632]"
      >
        {/* Desktop 3-part layout */}
        <div className="max-w-7xl mx-auto hidden md:flex items-center justify-between font-normal">
          <div className="flex items-center gap-2 text-[#D9CDBE]">
            <Truck className="w-3.5 h-3.5 text-[#B8A99A]" />
            <span>Complimentary White Glove Delivery on All Orders</span>
          </div>
          <div className="flex items-center gap-2 text-[#EFEAE2]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#B8A99A]" />
            <span>Master Craftsmanship & Quality Assurance</span>
          </div>
          <div className="flex items-center gap-2 text-[#D9CDBE]">
            <Phone className="w-3.5 h-3.5 text-[#B8A99A]" />
            <span>Design Concierge: +1 (888) 928-7360</span>
          </div>
        </div>

        {/* Mobile carousel layout */}
        <div className="md:hidden flex items-center justify-center text-center py-0.5">
          <div className="flex items-center gap-2 transition-opacity duration-300">
            {React.createElement(announcements[announcementIndex].icon, { className: 'w-3.5 h-3.5 text-[#B8A99A]' })}
            <span className="truncate max-w-[290px]">{announcements[announcementIndex].text}</span>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Header */}
      <nav 
        id="main-navigation"
        className={`w-full transition-all duration-300 ${
          isScrolled 
            ? 'sticky top-0 bg-[#F7F4EF]/95 backdrop-blur-md shadow-[0_4px_20px_rgba(37,35,33,0.06)] border-b border-[#252321]/10 py-3.5' 
            : 'bg-[#F7F4EF] border-b border-[#252321]/5 py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Mobile menu trigger */}
          <button 
            id="mobile-menu-toggle"
            aria-label="Open mobile menu"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 -ml-2 text-[#252321] hover:text-[#806B59] transition-colors focus:outline-none focus:ring-1 focus:ring-[#806B59]"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Brand Logo / Wordmark */}
          <div className="flex items-center">
            <button 
              id="brand-logo-btn"
              onClick={() => handleNavClick('home')}
              className="group text-left focus:outline-none"
            >
              <div className="flex flex-col">
                <span className="font-serif text-2xl sm:text-3xl tracking-[0.16em] font-medium text-[#252321] group-hover:text-[#806B59] transition-colors leading-none">
                  AUREN LIVING
                </span>
                <span className="text-[8.5px] tracking-[0.32em] text-[#806B59] uppercase mt-1 font-medium pl-0.5">
                  PREMIUM MODERN FURNITURE
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center space-x-8 text-sm font-medium tracking-wide text-[#252321]">
            <button 
              id="nav-link-shop"
              onClick={() => {
                navigateToShopWithFilter('all');
              }}
              className={`hover:text-[#806B59] transition-colors relative py-1 ${
                currentPage === 'shop' ? 'text-[#806B59] font-semibold' : ''
              }`}
            >
              Shop
              {currentPage === 'shop' && (
                <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#806B59]" />
              )}
            </button>

            {/* Rooms Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setRoomsDropdownOpen(true)}
              onMouseLeave={() => setRoomsDropdownOpen(false)}
            >
              <button 
                id="nav-link-rooms"
                className="flex items-center gap-1 hover:text-[#806B59] transition-colors py-1 focus:outline-none"
              >
                <span>Rooms</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${roomsDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {roomsDropdownOpen && (
                <div 
                  id="rooms-dropdown-menu"
                  className="absolute top-full left-0 w-56 bg-[#FFFFFF] shadow-[0_12px_32px_rgba(37,35,33,0.12)] border border-[#252321]/10 rounded-sm py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                >
                  <button 
                    onClick={() => handleRoomSelect('living-room')}
                    className="w-full text-left px-5 py-2.5 text-xs tracking-wider uppercase hover:bg-[#F7F4EF] hover:text-[#806B59] transition-colors flex items-center justify-between"
                  >
                    <span>Living Room</span>
                    <ArrowRight className="w-3 h-3 opacity-60" />
                  </button>
                  <button 
                    onClick={() => handleRoomSelect('dining-room')}
                    className="w-full text-left px-5 py-2.5 text-xs tracking-wider uppercase hover:bg-[#F7F4EF] hover:text-[#806B59] transition-colors flex items-center justify-between"
                  >
                    <span>Dining Room</span>
                    <ArrowRight className="w-3 h-3 opacity-60" />
                  </button>
                  <button 
                    onClick={() => handleRoomSelect('bedroom')}
                    className="w-full text-left px-5 py-2.5 text-xs tracking-wider uppercase hover:bg-[#F7F4EF] hover:text-[#806B59] transition-colors flex items-center justify-between"
                  >
                    <span>Bedroom</span>
                    <ArrowRight className="w-3 h-3 opacity-60" />
                  </button>
                  <button 
                    onClick={() => handleRoomSelect('home-office')}
                    className="w-full text-left px-5 py-2.5 text-xs tracking-wider uppercase hover:bg-[#F7F4EF] hover:text-[#806B59] transition-colors flex items-center justify-between"
                  >
                    <span>Home Office</span>
                    <ArrowRight className="w-3 h-3 opacity-60" />
                  </button>
                  <button 
                    onClick={() => handleRoomSelect('outdoor')}
                    className="w-full text-left px-5 py-2.5 text-xs tracking-wider uppercase hover:bg-[#F7F4EF] hover:text-[#806B59] transition-colors flex items-center justify-between"
                  >
                    <span>Outdoor</span>
                    <ArrowRight className="w-3 h-3 opacity-60" />
                  </button>
                </div>
              )}
            </div>

            {/* Collections Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setCollectionsDropdownOpen(true)}
              onMouseLeave={() => setCollectionsDropdownOpen(false)}
            >
              <button 
                id="nav-link-collections"
                className="flex items-center gap-1 hover:text-[#806B59] transition-colors py-1 focus:outline-none"
              >
                <span>Collections</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${collectionsDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {collectionsDropdownOpen && (
                <div 
                  id="collections-dropdown-menu"
                  className="absolute top-full left-0 w-64 bg-[#FFFFFF] shadow-[0_12px_32px_rgba(37,35,33,0.12)] border border-[#252321]/10 rounded-sm py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                >
                  <button 
                    onClick={() => handleRoomSelect('living-room')}
                    className="w-full text-left px-5 py-2.5 text-xs hover:bg-[#F7F4EF] transition-colors group"
                  >
                    <div className="font-serif text-sm text-[#252321] group-hover:text-[#806B59]">The Natural Collection</div>
                    <div className="text-[11px] text-[#806B59]/80 font-normal">White Oak & Belgian Linen</div>
                  </button>
                  <button 
                    onClick={() => handleRoomSelect('dining-room')}
                    className="w-full text-left px-5 py-2.5 text-xs hover:bg-[#F7F4EF] transition-colors group"
                  >
                    <div className="font-serif text-sm text-[#252321] group-hover:text-[#806B59]">Modern Classics</div>
                    <div className="text-[11px] text-[#806B59]/80 font-normal">Travertine & Architectural Steel</div>
                  </button>
                  <button 
                    onClick={() => handleRoomSelect('outdoor')}
                    className="w-full text-left px-5 py-2.5 text-xs hover:bg-[#F7F4EF] transition-colors group"
                  >
                    <div className="font-serif text-sm text-[#252321] group-hover:text-[#806B59]">Outdoor Sanctuary</div>
                    <div className="text-[11px] text-[#806B59]/80 font-normal">Grade-A Teak & All-Weather Woven</div>
                  </button>
                </div>
              )}
            </div>

            <button 
              id="nav-link-about"
              onClick={() => handleNavClick('about')}
              className={`hover:text-[#806B59] transition-colors py-1 ${
                currentPage === 'about' ? 'text-[#806B59] font-semibold' : ''
              }`}
            >
              About
            </button>

            <button 
              id="nav-link-contact"
              onClick={() => handleNavClick('contact')}
              className={`hover:text-[#806B59] transition-colors py-1 ${
                currentPage === 'contact' ? 'text-[#806B59] font-semibold' : ''
              }`}
            >
              Contact
            </button>
          </div>

          {/* Utility Icons (Search, Wishlist, Bag) */}
          <div className="flex items-center space-x-4 sm:space-x-5 text-[#252321]">
            <button 
              id="search-trigger-btn"
              aria-label="Search furniture catalog"
              onClick={() => setSearchOpen(true)}
              className="p-1.5 hover:text-[#806B59] transition-colors rounded-full hover:bg-[#EFEAE2]/60 focus:outline-none"
              title="Search"
            >
              <Search className="w-5 h-5 stroke-[1.75]" />
            </button>

            <button 
              id="wishlist-trigger-btn"
              aria-label="View saved wishlist"
              onClick={() => handleNavClick('wishlist')}
              className="p-1.5 hover:text-[#806B59] transition-colors rounded-full hover:bg-[#EFEAE2]/60 relative focus:outline-none"
              title="Wishlist"
            >
              <Heart className={`w-5 h-5 stroke-[1.75] ${wishlist.length > 0 ? 'fill-[#806B59] text-[#806B59]' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#806B59] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button 
              id="cart-trigger-btn"
              aria-label={`View inquiry portfolio with ${cartCount} pieces`}
              onClick={() => handleNavClick('cart')}
              className="p-1.5 hover:text-[#806B59] transition-colors rounded-full hover:bg-[#EFEAE2]/60 relative focus:outline-none"
              title="Inquiry Portfolio"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.75]" />
              {cartCount > 0 && (
                <span 
                  id="header-cart-badge"
                  className="absolute -top-1 -right-1 bg-[#252321] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium shadow-sm animate-pulse"
                >
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* 3. Mobile Slide-Out Drawer Navigation */}
      {mobileMenuOpen && (
        <div 
          id="mobile-nav-backdrop"
          className="fixed inset-0 z-50 bg-[#252321]/60 backdrop-blur-sm lg:hidden animate-in fade-in duration-200"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div 
            id="mobile-nav-drawer"
            className="w-4/5 max-w-sm h-full bg-[#F7F4EF] p-6 shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-left duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#252321]/10">
                <div className="flex flex-col">
                  <span className="font-serif text-2xl tracking-[0.16em] font-medium text-[#252321]">
                    AUREN LIVING
                  </span>
                  <span className="text-[8px] tracking-[0.32em] text-[#806B59] uppercase mt-0.5">
                    PREMIUM MODERN FURNITURE
                  </span>
                </div>
                <button 
                  id="close-mobile-menu-btn"
                  aria-label="Close menu"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-[#252321] hover:text-[#806B59]"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Mobile Links */}
              <div className="py-6 space-y-4">
                <button 
                  onClick={() => { navigateToShopWithFilter('all'); setMobileMenuOpen(false); }}
                  className="w-full text-left py-2 font-serif text-lg tracking-wide text-[#252321] hover:text-[#806B59] flex items-center justify-between"
                >
                  <span>All Furniture</span>
                  <ArrowRight className="w-4 h-4 text-[#806B59]" />
                </button>

                <div className="pt-2 pb-1 border-t border-[#252321]/10">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#806B59] font-semibold mb-2">
                    Explore Rooms
                  </p>
                  <div className="space-y-2.5 pl-2 text-sm text-[#252321]">
                    <button 
                      onClick={() => handleRoomSelect('living-room')} 
                      className="block w-full text-left py-1 hover:text-[#806B59]"
                    >
                      Living Room
                    </button>
                    <button 
                      onClick={() => handleRoomSelect('dining-room')} 
                      className="block w-full text-left py-1 hover:text-[#806B59]"
                    >
                      Dining Room
                    </button>
                    <button 
                      onClick={() => handleRoomSelect('bedroom')} 
                      className="block w-full text-left py-1 hover:text-[#806B59]"
                    >
                      Bedroom
                    </button>
                    <button 
                      onClick={() => handleRoomSelect('home-office')} 
                      className="block w-full text-left py-1 hover:text-[#806B59]"
                    >
                      Home Office
                    </button>
                    <button 
                      onClick={() => handleRoomSelect('outdoor')} 
                      className="block w-full text-left py-1 hover:text-[#806B59]"
                    >
                      Outdoor Sanctuary
                    </button>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#252321]/10 space-y-3">
                  <button 
                    onClick={() => handleNavClick('about')}
                    className="w-full text-left py-1.5 font-serif text-lg text-[#252321] hover:text-[#806B59]"
                  >
                    Our Story & Craft
                  </button>
                  <button 
                    onClick={() => handleNavClick('contact')}
                    className="w-full text-left py-1.5 font-serif text-lg text-[#252321] hover:text-[#806B59]"
                  >
                    Design Concierge
                  </button>
                  <button 
                    onClick={() => handleNavClick('wishlist')}
                    className="w-full text-left py-1.5 text-sm text-[#252321] hover:text-[#806B59] flex items-center justify-between"
                  >
                    <span>Saved Wishlist ({wishlist.length})</span>
                    <Heart className="w-4 h-4 text-[#806B59]" />
                  </button>
                  <button 
                    onClick={() => handleNavClick('cart')}
                    className="w-full text-left py-1.5 text-sm text-[#252321] hover:text-[#806B59] flex items-center justify-between"
                  >
                    <span>Inquiry Portfolio ({cartCount})</span>
                    <ShoppingBag className="w-4 h-4 text-[#806B59]" />
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Footer in Drawer */}
            <div className="pt-6 border-t border-[#252321]/10 text-xs text-[#806B59] space-y-2">
              <p className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#806B59]" />
                <span>Complimentary Delivery on All Orders</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#806B59]" />
                <span>+1 (888) 928-7360</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
