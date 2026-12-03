interface FinalCtaProps {
  onExplore: () => void;
  onContact: () => void;
}

export default function FinalCta({ onExplore, onContact }: FinalCtaProps) {
  return (
    <section className="relative py-28 sm:py-36 overflow-hidden">
      {/* Background Image with Measured Contrast Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/room_dining_architectural_1791136757816.jpg"
          alt="Auren Living monolithic dining room interior with warm architectural lighting"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-[#151312]/80 backdrop-blur-[1px]" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center text-white">
        <span className="text-xs uppercase tracking-[0.25em] text-[#E8E2D8] font-medium block mb-4">
          Begin Your Space
        </span>

        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal leading-[1.12] mb-6 text-balance">
          Create a Space That Feels Like You.
        </h2>

        <p className="text-base sm:text-lg text-white/85 font-light leading-relaxed max-w-2xl mx-auto mb-10 text-balance">
          Discover furniture designed to bring warmth, character, and contemporary elegance into your home.
        </p>

        {/* Action Buttons (Strictly staying on homepage) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onExplore}
            className="w-full sm:w-auto px-8 py-4 bg-[#FAF8F5] text-[#151312] text-xs uppercase tracking-[0.15em] font-medium hover:bg-white hover:shadow-xl transition-all duration-300"
          >
            Explore Auren Living
          </button>
          <button
            onClick={onContact}
            className="w-full sm:w-auto px-8 py-4 border border-white/40 text-white text-xs uppercase tracking-[0.15em] font-medium hover:bg-white/10 hover:border-white transition-all duration-300"
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}
