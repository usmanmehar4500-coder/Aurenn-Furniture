import { ArrowUpRight } from 'lucide-react';
import { COLLECTIONS, CollectionItem } from '../data/furnitureData';

interface FeaturedCollectionsProps {
  onSelectCategory: (category: CollectionItem['category']) => void;
}

export default function FeaturedCollections({ onSelectCategory }: FeaturedCollectionsProps) {
  return (
    <section id="collections" className="py-20 sm:py-28 bg-[#F3EFEA]/60 border-t border-[#222120]/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#A38A6D] block mb-2">
              Curated Series
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#222120] font-normal tracking-tight">
              Featured Collections
            </h2>
          </div>
          <p className="text-sm text-[#222120]/70 max-w-md font-light leading-relaxed">
            Cohesive furniture ensembles sculpted to establish visual rhythm and continuous harmony across rooms.
          </p>
        </div>

        {/* 4 Large Visual Blocks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {COLLECTIONS.map((col) => (
            <div
              key={col.id}
              className="group flex flex-col justify-between bg-[#FAF8F5] p-4 sm:p-5 border border-[#222120]/5 transition-all duration-300 hover:shadow-md hover:border-[#222120]/15"
            >
              {/* Image Container with Subtle Zoom */}
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8E2D8] mb-5 relative">
                <img
                  src={col.image}
                  alt={col.name}
                  className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151312]/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Information */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#A38A6D] font-medium block mb-1">
                    {col.tagline}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#222120] font-medium mb-2 group-hover:text-[#A38A6D] transition-colors">
                    {col.name}
                  </h3>
                  <p className="text-xs text-[#222120]/70 leading-relaxed font-light mb-6">
                    {col.description}
                  </p>
                </div>

                {/* Explore Link (stays on homepage, scrolls to selected pieces with filter) */}
                <button
                  onClick={() => onSelectCategory(col.category)}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-medium text-[#222120] hover:text-[#A38A6D] pt-3 border-t border-[#222120]/10 transition-colors w-full justify-between"
                >
                  <span>Explore Pieces</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
