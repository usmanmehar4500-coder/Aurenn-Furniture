import React from 'react';
import { Hero } from '../components/Hero';
import { ServiceStrip } from '../components/ServiceStrip';
import { CategorySection } from '../components/CategorySection';
import { BestSellers } from '../components/BestSellers';
import { CraftSpotlight } from '../components/CraftSpotlight';
import { EditorialBanner } from '../components/EditorialBanner';
import { MaterialBar } from '../components/MaterialBar';
import { FeaturedCollections } from '../components/FeaturedCollections';
import { InspirationGallery } from '../components/InspirationGallery';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { ClientTestimonials } from '../components/ClientTestimonials';
import { ConciergeCTA } from '../components/ConciergeCTA';
import { Newsletter } from '../components/Newsletter';

export const HomePage: React.FC = () => {
  return (
    <div id="home-page" className="w-full">
      {/* 1. Cinematic Luxury Hero */}
      <Hero />

      {/* 2. The Atelier Standards Strip */}
      <ServiceStrip />

      {/* 3. Shop by Space (Living, Dining, Bedroom, Office, Outdoor) */}
      <CategorySection />

      {/* 4. Curated Atelier Selections with Interactive Space Switcher */}
      <BestSellers />

      {/* 5. Architectural Spotlight on Masterpiece (Geometry of Quiet Luxury) */}
      <CraftSpotlight />

      {/* 6. Editorial Craftsmanship Banner */}
      <EditorialBanner />

      {/* 7. Raw Elements & Tactile Finishes with Swatch Kit CTA */}
      <MaterialBar />

      {/* 8. Featured Architectural Collections */}
      <FeaturedCollections />

      {/* 9. Residential Inspiration with Interactive Hotspot Pins (Shop the Space) */}
      <InspirationGallery />

      {/* 10. The Atelier Manifesto (Honest Materiality, Architectural Restraint, Unhurried Craft, Longevity) */}
      <WhyChooseUs />

      {/* 11. Client & Architect Testimonials */}
      <ClientTestimonials />

      {/* 12. Bespoke Private Concierge & Trade CTA */}
      <ConciergeCTA />

      {/* 13. The Auren Gazette Newsletter */}
      <Newsletter />
    </div>
  );
};
