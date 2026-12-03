import { ArrowDown } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
  onStoryClick: () => void;
}

export default function Hero({ onExploreClick, onStoryClick }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Measured Contrast Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_luxury_interior_1791136718223.jpg"
          alt="Auren Living contemporary luxury interior featuring curved bouclé sectional and travertine coffee table"
          className="w-full h-full object-cover object-center scale-[1.02] transform transition-transform duration-1000 ease-out"
          referrerPolicy="no-referrer"
        />
        {/* Measured scrim for 4.5:1 contrast and rich tonal depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#151312]/85 via-[#151312]/45 to-[#151312]/25" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#151312]/20 to-[#151312]/60" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 py-32 sm:py-36 text-center text-white flex flex-col items-center">
        {/* Eyebrow */}
        <span className="text-xs sm:text-sm tracking-[0.25em] uppercase text-[#E8E2D8] mb-4 sm:mb-6 font-medium">
          Auren Living
        </span>

        {/* Main Heading */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal tracking-[-0.01em] leading-[1.08] text-balance mb-6 max-w-3xl">
          Designed for the Way You Live
        </h1>

        {/* Supporting text */}
        <p className="text-base sm:text-lg text-white/90 max-w-2xl font-light leading-relaxed mb-10 text-balance">
          Thoughtfully crafted furniture that brings timeless form, refined materials, and effortless comfort into modern living.
        </p>

        {/* Two Refined CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto px-8 py-3.5 bg-[#FAF8F5] text-[#151312] text-xs uppercase tracking-[0.15em] font-medium hover:bg-white hover:shadow-lg transition-all duration-300"
          >
            Explore Collection
          </button>
          <button
            onClick={onStoryClick}
            className="w-full sm:w-auto px-8 py-3.5 border border-white/40 text-white text-xs uppercase tracking-[0.15em] font-medium hover:bg-white/10 hover:border-white transition-all duration-300"
          >
            Discover Our Story
          </button>
        </div>
      </div>

      {/* Gentle Scroll Indicator */}
      <button
        onClick={onStoryClick}
        aria-label="Scroll to philosophy"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/60 hover:text-white transition-colors flex flex-col items-center gap-2 group"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase font-light opacity-80">Scroll</span>
        <ArrowDown className="w-4 h-4 stroke-[1.5] group-hover:translate-y-1 transition-transform" />
      </button>
    </section>
  );
}
