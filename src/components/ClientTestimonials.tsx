import React from 'react';
import { Star } from 'lucide-react';

export const ClientTestimonials: React.FC = () => {
  const testimonials = [
    {
      id: 't-1',
      quote: 'Auren Living represents an increasingly rare ethos in modern furniture: architectural discipline balanced with visceral, tactile warmth. The Arden Bouclé Sofa commands our SoHo salon without shouting.',
      author: 'Elena Rostova',
      role: 'Principal, Studio Rostova Architecture',
      location: 'Paris & New York',
    },
    {
      id: 't-2',
      quote: 'The joinery and selection of European white oak on the Lune Dining Table is sublime. You feel the unhurried handwork in every beveled edge. Our clients are consistently astonished by the quiet presence of these pieces.',
      author: 'Julian Montgomery',
      role: 'Residential Design Director',
      location: 'Zurich',
    },
    {
      id: 't-3',
      quote: 'In our hospitality and private residential projects, lead-time precision and material honesty are paramount. Auren Living delivered custom COM upholstery flawlessly with extraordinary white-glove care.',
      author: 'Marcus Chen',
      role: 'Architectural Director, Chen & Partners',
      location: 'Copenhagen',
    },
  ];

  return (
    <section id="client-testimonials-section" className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#1C1A18]/5">
      <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
        <span className="text-[10.5px] font-semibold tracking-[0.25em] uppercase text-[#9E8265] block mb-2">
          CLIENT VOICES & PATRONAGE
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1A18] tracking-tight font-normal">
          Reflections on Living
        </h2>
        <p className="text-sm sm:text-base text-[#806B59] mt-3 font-normal leading-relaxed">
          From private villas in Switzerland to lofts in Manhattan, our furniture lives with those who value permanence over novelty.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
        {testimonials.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between p-8 sm:p-10 rounded-lg bg-[#FFFFFF] border border-[#1C1A18]/8 shadow-[0_4px_24px_rgba(28,26,24,0.03)] transition-transform duration-300 hover:-translate-y-1"
          >
            <div>
              {/* Subtle 5-star rating */}
              <div className="flex items-center gap-1 text-[#9E8265] mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#9E8265]" />
                ))}
              </div>

              {/* Serif Quote Body */}
              <blockquote className="font-serif text-base sm:text-[17px] text-[#1C1A18] leading-[1.6] font-normal mb-8">
                “{item.quote}”
              </blockquote>
            </div>

            {/* Author Attribution (Clean unboxed metadata) */}
            <div className="pt-6 border-t border-[#1C1A18]/8">
              <span className="text-xs font-semibold text-[#1C1A18] block tracking-wide">
                {item.author}
              </span>
              <span className="text-[11px] text-[#806B59] block mt-0.5">
                {item.role} · {item.location}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
