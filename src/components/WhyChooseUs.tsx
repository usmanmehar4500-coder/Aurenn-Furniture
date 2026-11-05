import React from 'react';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      number: '01',
      title: 'Honest Materiality',
      subtitle: 'Raw, unvarnished natural elements',
      description: 'Slow-grown FSC-certified European hardwoods, unbleached Belgian linens, and raw honed travertine stone. We reject synthetic laminates in favor of living textures that gain depth and patina over decades.',
    },
    {
      number: '02',
      title: 'Architectural Restraint',
      subtitle: 'Enduring spatial harmony',
      description: 'Quiet geometric contours designed to complement both modernist concrete villas and historic plaster townhouses without visual clamor. Furniture that exists in serene dialogue with natural daylight.',
    },
    {
      number: '03',
      title: 'Unhurried Craftsmanship',
      subtitle: 'Generational bench handwork',
      description: 'Hand-pegged mortise and tenon timber joints, individual hand-tufted bouclé piping, and continuous bookmatched grain. Every piece is crafted in small atelier batches under rigorous European master inspection.',
    },
    {
      number: '04',
      title: 'Generational Longevity',
      subtitle: 'Built for family permanence',
      description: 'We construct furniture intended to be passed down. From reinforced internal webbing to architectural structural warranties, our creations stand as quiet heirlooms against disposable culture.',
    },
  ];

  return (
    <section id="why-choose-us-section" className="py-20 sm:py-28 bg-[#FBF9F5] border-t border-[#1C1A18]/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <span className="text-[10.5px] font-semibold tracking-[0.25em] uppercase text-[#9E8265] block mb-2">
            THE ATELIER MANIFESTO
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1A18] tracking-tight font-normal">
            Furniture Built With Intention
          </h2>
          <p className="text-sm sm:text-base text-[#806B59] mt-3 font-normal leading-relaxed">
            We reject the transient in favor of pieces that age with dignity, character, and generational purpose.
          </p>
        </div>

        {/* 4 Pillars Editorial Grid with Hairline Dividers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 divide-y md:divide-y-0 lg:divide-x divide-[#1C1A18]/10">
          {pillars.map((item, index) => (
            <div 
              key={index}
              className={`flex flex-col justify-between pt-6 md:pt-0 ${index > 0 ? 'lg:pl-8' : ''}`}
            >
              <div>
                <span className="font-mono text-xs tracking-widest text-[#9E8265] block mb-4">
                  {item.number} / PHILOSOPHY
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-[#1C1A18] font-normal mb-1 tracking-tight">
                  {item.title}
                </h3>
                <span className="text-[11px] uppercase tracking-wider text-[#806B59] font-medium block mb-3.5">
                  {item.subtitle}
                </span>
                <p className="text-xs sm:text-[13px] text-[#806B59] leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
