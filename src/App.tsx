import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BrandIntro from './components/BrandIntro';
import FeaturedCollections from './components/FeaturedCollections';
import EditorialShowcase from './components/EditorialShowcase';
import ShopByRoom from './components/ShopByRoom';
import Craftsmanship from './components/Craftsmanship';
import SelectedProducts from './components/SelectedProducts';
import InteriorInspiration from './components/InteriorInspiration';
import WhyAuren from './components/WhyAuren';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';

import ProductDetailModal from './components/ProductDetailModal';
import InquiryModal from './components/InquiryModal';
import WishlistDrawer from './components/WishlistDrawer';
import SearchOverlay from './components/SearchOverlay';

import { Product, RoomItem, CollectionItem } from './data/furnitureData';

export default function App() {
  // In-page modal states
  const [selectedProductForDetail, setSelectedProductForDetail] = useState<Product | null>(null);
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [inquiryPieceName, setInquiryPieceName] = useState<string | undefined>(undefined);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Saved pieces list
  const [savedProductIds, setSavedProductIds] = useState<string[]>(['solis-sofa']);

  // Active filter for Selected Pieces
  const [productFilter, setProductFilter] = useState<string>('All');

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleSave = (productId: string) => {
    setSavedProductIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleOpenInquiry = (initialPiece?: string) => {
    setInquiryPieceName(initialPiece);
    setInquiryModalOpen(true);
  };

  const handleSelectCollection = (category: CollectionItem['category']) => {
    setProductFilter(category);
    scrollToSection('#products');
  };

  const handleSelectRoom = (roomName: RoomItem['name']) => {
    // Map room to appropriate category or filter
    if (roomName === 'Living Room') setProductFilter('Living');
    else if (roomName === 'Dining Room') setProductFilter('Dining');
    else if (roomName === 'Bedroom') setProductFilter('All');
    else setProductFilter('Accent');
    
    scrollToSection('#products');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#222120] font-sans selection:bg-[#A38A6D]/20 selection:text-[#151312]">
      {/* 1. Header / Navigation */}
      <Header
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenInquiry={() => handleOpenInquiry()}
        savedCount={savedProductIds.length}
      />

      <main>
        {/* 2. Hero Section */}
        <Hero
          onExploreClick={() => scrollToSection('#collections')}
          onStoryClick={() => scrollToSection('#philosophy')}
        />

        {/* 3. Brand Introduction */}
        <BrandIntro />

        {/* 4. Featured Collections */}
        <FeaturedCollections onSelectCategory={handleSelectCollection} />

        {/* 5. Editorial Furniture Showcase */}
        <EditorialShowcase
          onCtaClick={() => scrollToSection('#products')}
          onInquireClick={() => handleOpenInquiry('Custom Scale Credenza')}
        />

        {/* 6. Shop by Room */}
        <ShopByRoom onSelectRoom={handleSelectRoom} />

        {/* 7. Craftsmanship */}
        <Craftsmanship />

        {/* 8. Selected Products (Strictly NO prices - Inquire for Price only) */}
        <SelectedProducts
          onViewDetails={(product) => setSelectedProductForDetail(product)}
          onInquire={(name) => handleOpenInquiry(name)}
          onToggleSave={handleToggleSave}
          savedProductIds={savedProductIds}
          activeFilter={productFilter}
          onFilterChange={(f) => setProductFilter(f)}
        />

        {/* 9. Interior Inspiration */}
        <InteriorInspiration />

        {/* 10. Why Auren Living */}
        <WhyAuren />

        {/* 11. Final Call to Action */}
        <FinalCta
          onExplore={() => scrollToSection('#collections')}
          onContact={() => handleOpenInquiry()}
        />
      </main>

      {/* 12. Footer */}
      <Footer
        onNavClick={scrollToSection}
        onOpenInquiry={() => handleOpenInquiry()}
      />

      {/* In-Page Quick View Details Modal */}
      <ProductDetailModal
        product={selectedProductForDetail}
        onClose={() => setSelectedProductForDetail(null)}
        onInquire={(name) => handleOpenInquiry(name)}
        onToggleSave={handleToggleSave}
        isSaved={selectedProductForDetail ? savedProductIds.includes(selectedProductForDetail.id) : false}
      />

      {/* In-Page Bespoke Inquiry Modal */}
      <InquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => {
          setInquiryModalOpen(false);
          setInquiryPieceName(undefined);
        }}
        initialPiece={inquiryPieceName}
      />

      {/* In-Page Saved Pieces Dossier Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        savedProductIds={savedProductIds}
        onRemove={handleToggleSave}
        onInquirePiece={(name) => handleOpenInquiry(name)}
        onViewDetails={(prod) => setSelectedProductForDetail(prod)}
      />

      {/* In-Page Search Overlay */}
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(prod) => setSelectedProductForDetail(prod)}
      />
    </div>
  );
}
