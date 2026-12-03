export default function WhyAuren() {
  const pillars = [
    {
      title: 'Timeless Design',
      description: 'Silhouettes developed with architectural proportion and visual quietude, transcending passing decor cycles to remain compelling for decades.'
    },
    {
      title: 'Thoughtful Craftsmanship',
      description: 'Built with deliberate construction methods—mortise-and-tenon and dovetail joinery, hand-applied organic waxes, and natural stone honing.'
    },
    {
      title: 'Modern Comfort',
      description: 'Proportions sculpted around human ergonomics, using multi-density natural foams and Italian bouclés that support daily living without losing form.'
    },
    {
      title: 'Personal Service',
      description: 'Direct consultations with our furniture specialists to tailor bespoke dimensions, select textile swatches, and curate cohesive rooms.'
    }
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#F3EFEA]/60 border-t border-[#222120]/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-16 sm:mb-20">
          <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#A38A6D] block mb-2">
            The Standard
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#222120] font-normal tracking-tight">
            Why Auren Living
          </h2>
          <p className="text-sm sm:text-base text-[#222120]/75 font-light leading-relaxed mt-4">
            A commitment to enduring materiality, architectural poise, and uncompromised livability in every single commission.
          </p>
        </div>

        {/* 4 Value Pillars in a Refined Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {pillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="flex flex-col justify-start pt-6 border-t border-[#222120]/15 space-y-3"
            >
              <span className="text-xs font-serif text-[#A38A6D] tracking-widest uppercase">
                Pillar 0{idx + 1}
              </span>
              <h3 className="font-serif text-2xl text-[#222120] font-medium">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#222120]/75 font-light leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
