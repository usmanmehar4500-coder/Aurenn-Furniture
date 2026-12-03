export default function Craftsmanship() {
  const points = [
    {
      number: '01',
      title: 'Thoughtful Design',
      description: 'Purposeful forms created for modern spaces, marrying architectural poise with unconstrained livability.'
    },
    {
      number: '02',
      title: 'Refined Materials',
      description: 'Carefully selected materials and finishes, from FSC-certified European hardwoods to honed natural stone.'
    },
    {
      number: '03',
      title: 'Everyday Comfort',
      description: 'Designed for beautiful everyday living, prioritizing ergonomics, tactile upholstery, and enduring ease.'
    },
    {
      number: '04',
      title: 'Attention to Detail',
      description: 'Small details that make a lasting impression—flush dovetail joinery, patinated bronze pulls, and hand-rubbed wax.'
    }
  ];

  return (
    <section id="craftsmanship" className="py-24 sm:py-36 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Heading and Craftsmanship Macro Image */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#A38A6D] block">
                Artisanal Discipline
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#222120] font-normal leading-[1.1]">
                Made with Intention
              </h2>
              <p className="text-sm sm:text-base text-[#222120]/75 font-light leading-relaxed max-w-lg">
                We craft each furniture silhouette with patient deliberation, selecting timber and textiles that deepen in character as they accompany your life.
              </p>
            </div>

            {/* Macro Joinery Detail Image */}
            <div className="relative aspect-[4/3] overflow-hidden bg-[#E8E2D8] border border-[#222120]/10 shadow-lg">
              <img
                src="/src/assets/images/craftsmanship_detail_wood_1791136769050.jpg"
                alt="Artisanal dovetail wood joinery and brushed bronze accent on solid dark European walnut"
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-3 left-3 px-3 py-1.5 bg-[#FAF8F5]/90 backdrop-blur-xs text-[11px] uppercase tracking-wider text-[#222120] font-medium border border-[#222120]/10">
                Precision Hand Joinery
              </div>
            </div>
          </div>

          {/* Right Column: 4 Elegant Points (Clean editorial layout, zero pill badges) */}
          <div className="lg:col-span-6 divide-y divide-[#222120]/10">
            {points.map((pt) => (
              <div key={pt.number} className="py-7 sm:py-8 first:pt-0 last:pb-0 group">
                <div className="flex items-baseline gap-4 sm:gap-6 mb-2">
                  <span className="font-serif text-xl sm:text-2xl text-[#A38A6D] font-normal tracking-wide">
                    {pt.number}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#222120] font-medium group-hover:text-[#A38A6D] transition-colors">
                    {pt.title}
                  </h3>
                </div>
                <p className="text-sm text-[#222120]/75 font-light leading-relaxed pl-9 sm:pl-12 max-w-md">
                  {pt.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
