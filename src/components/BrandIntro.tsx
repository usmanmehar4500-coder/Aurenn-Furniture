export default function BrandIntro() {
  return (
    <section id="philosophy" className="py-24 sm:py-32 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Subtle decorative divider line */}
        <div className="w-12 h-[1px] bg-[#A38A6D] mb-8" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Label & Large Headline */}
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#A38A6D] block">
              The Auren Philosophy
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#222120] font-normal leading-[1.12] text-balance">
              Furniture with a sense of place.
            </h2>
          </div>

          {/* Right Column: Refined Editorial Prose */}
          <div className="lg:col-span-6 space-y-6 text-[#222120]/80 leading-relaxed font-light text-base sm:text-lg lg:pt-3">
            <p>
              We believe a home should be an oasis of quiet presence and enduring beauty. Every piece in our collection is born from a reverence for modern living, crafted to establish visual calm and tactile satisfaction within the architecture of your everyday sanctuary.
            </p>
            <p>
              By uniting hand-selected European hardwoods, honed natural stones, and bespoke woven textiles with meticulous joinery, we create furniture that rejects the disposable. Here, timeless design meets uncompromising comfort—measured down to the gentle radius of a curve and the quiet grain of hand-rubbed timber.
            </p>

            <div className="pt-4 grid grid-cols-2 gap-8 border-t border-[#222120]/10 text-xs tracking-wider uppercase text-[#222120]/70">
              <div>
                <span className="block font-medium text-[#222120] mb-1">Materials</span>
                <span>FSC® Hardwoods & Natural Stone</span>
              </div>
              <div>
                <span className="block font-medium text-[#222120] mb-1">Integrity</span>
                <span>Hand-Finished Tailoring</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
