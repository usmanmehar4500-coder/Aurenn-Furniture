import React from 'react';
import { Truck, ShieldCheck, Sparkles, Scale } from 'lucide-react';

export const ServiceStrip: React.FC = () => {
  const standards = [
    {
      id: 'white-glove',
      number: '01',
      icon: Truck,
      title: 'White-Glove In-Home Placement',
      desc: 'Complimentary two-person room-of-choice placement, assembly & debris removal.',
    },
    {
      id: 'structural-longevity',
      number: '02',
      icon: Scale,
      title: '10-Year Structural Guarantee',
      desc: 'Architectural kiln-dried European hardwood frames built for generational permanence.',
    },
    {
      id: 'trade-confidential',
      number: '03',
      icon: ShieldCheck,
      title: 'Trade & Bespoke Tailoring',
      desc: 'Direct atelier trade accounts, custom dimensions, and COM textile specifications.',
    },
    {
      id: 'private-concierge',
      number: '04',
      icon: Sparkles,
      title: 'Private Spatial Advisory',
      desc: 'Dedicated architectural consultation, 3D finish rendering, and finish sample curation.',
    },
  ];

  return (
    <section id="atelier-standards-strip" className="w-full py-8 sm:py-11 bg-[#F5F1EB] border-y border-[#1C1A18]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-[#1C1A18]/8">
          {standards.map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                key={item.id} 
                className={`flex flex-col justify-between ${index > 0 ? 'pt-6 sm:pt-0 sm:pl-7' : ''}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3 text-[#9E8265]">
                    <span className="text-[10px] tracking-[0.25em] font-mono uppercase font-semibold text-[#806B59]">
                      {item.number} / STANDARD
                    </span>
                    <Icon className="w-4 h-4 stroke-[1.4] text-[#806B59]" />
                  </div>
                  <h3 className="font-serif text-sm sm:text-base font-medium tracking-tight text-[#1C1A18] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#806B59] mt-1.5 font-normal leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
