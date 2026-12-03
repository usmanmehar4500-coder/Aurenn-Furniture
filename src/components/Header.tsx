import { useState, useEffect } from 'react';
import { Search, Bookmark, ShoppingBag, Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenInquiry: (initialPiece?: string) => void;
  savedCount: number;
}

export default function Header({
  onOpenSearch,
  onOpenWishlist,
  onOpenInquiry,
  savedCount
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Shop', href: '#products' },
    { label: 'Rooms', href: '#rooms' },
    { label: 'Collections', href: '#collections' },
    { label: 'About Us', href: '#philosophy' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#222120]/10 shadow-[0_2px_12px_rgba(0,0,0,0.03)] py-3.5 text-[#222120]'
            : 'bg-transparent py-5 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="text-lg sm:text-xl font-serif tracking-[0.2em] uppercase font-medium whitespace-nowrap hover:opacity-80 transition-opacity"
          >
            Auren Living
          </a>

          {/* Zone 2: 4-6 clean text navigation links */}
          <nav className="hidden lg:flex items-center gap-8 text-[13px] tracking-[0.1em] uppercase font-medium">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] hover:after:w-full after:transition-all after:duration-300 ${
                  isScrolled
                    ? 'text-[#222120]/80 hover:text-[#222120] after:bg-[#222120]'
                    : 'text-white/90 hover:text-white after:bg-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Clean minimal actions */}
          <div className="flex items-center gap-4 sm:gap-5">
            <button
              onClick={onOpenSearch}
              aria-label="Search collection"
              className={`p-1.5 transition-colors hover:scale-105 ${
                isScrolled ? 'text-[#222120]/80 hover:text-[#222120]' : 'text-white/90 hover:text-white'
              }`}
            >
              <Search className="w-4 h-4 stroke-[1.5]" />
            </button>

            <button
              onClick={onOpenWishlist}
              aria-label="View saved pieces"
              className={`p-1.5 relative transition-colors hover:scale-105 ${
                isScrolled ? 'text-[#222120]/80 hover:text-[#222120]' : 'text-white/90 hover:text-white'
              }`}
            >
              <Bookmark className="w-4 h-4 stroke-[1.5]" />
              {savedCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#A38A6D] text-white text-[10px] font-sans font-medium flex items-center justify-center">
                  {savedCount}
                </span>
              )}
            </button>

            <button
              onClick={() => onOpenInquiry()}
              aria-label="Order material swatches"
              className={`hidden sm:flex items-center gap-2 text-xs tracking-wider uppercase font-medium px-3.5 py-1.5 border transition-all duration-300 ${
                isScrolled
                  ? 'border-[#222120]/20 text-[#222120] hover:bg-[#222120] hover:text-[#FAF8F5]'
                  : 'border-white/30 text-white hover:bg-white hover:text-[#151312]'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5 stroke-[1.5]" />
              <span>Order Swatches</span>
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              className={`lg:hidden p-1.5 transition-colors ${
                isScrolled ? 'text-[#222120]' : 'text-white'
              }`}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 stroke-[1.5]" />
              ) : (
                <Menu className="w-5 h-5 stroke-[1.5]" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-[#FAF8F5] pt-24 pb-8 px-6 flex flex-col justify-between lg:hidden transition-all duration-300">
          <div className="space-y-6">
            <span className="text-xs uppercase tracking-widest text-[#A38A6D] block">
              Navigation
            </span>
            <div className="flex flex-col space-y-4">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="font-serif text-2xl tracking-wide text-[#222120] hover:text-[#A38A6D] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-[#222120]/10 space-y-4">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenInquiry();
              }}
              className="w-full py-3 bg-[#222120] text-[#FAF8F5] text-xs uppercase tracking-widest font-medium transition-colors hover:bg-[#151312]"
            >
              Order Material Swatches
            </button>
            <p className="text-xs text-[#222120]/60 text-center tracking-wide">
              Auren Living · Premium Modern Furniture
            </p>
          </div>
        </div>
      )}
    </>
  );
}
