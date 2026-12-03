import { ArrowRight } from 'lucide-react';

interface EditorialShowcaseProps {
  onCtaClick: () => void;
  onInquireClick: () => void;
}

export default function EditorialShowcase({ onCtaClick, onInquireClick }: EditorialShowcaseProps) {
  return (
    <section className="py-24 sm:py-36 bg-[#FAF8F5] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Asymmetric Left: Large Editorial Image with Refined Caption */}
          <div className="lg:col-span-7 relative">
            <div className="relative aspect-[4/3] sm:aspect-[16/11] overflow-hidden shadow-2xl bg-[#E8E2D8]">
              <img
                src="/src/assets/images/editorial_showcase_furniture_1791136747094.jpg"
                alt="Auren Living Vesper Credenza in dark European walnut with patinated bronze pulls"
                className="w-full h-full object-cover object-center transform hover:scale-[1.02] transition-transform duration-1000 ease-out"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Editorial Caption Note */}
            <div className="mt-4 flex items-center justify-between text-xs text-[#222120]/60 font-light tracking-wider">
              <span>Plate 04 · The Vesper Credenza</span>
              <span>Hand-Rubbed Dark European Walnut</span>
            </div>
          </div>

          {/* Asymmetric Right: Editorial Text & Refined Magazine Styling */}
          <div className="lg:col-span-5 space-y-6 lg:pl-4">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.25em] font-medium text-[#A38A6D] block">
                Form & Function
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#222120] font-normal leading-[1.12] text-balance">
                Designed to live beautifully.
              </h2>
            </div>

            <p className="text-base text-[#222120]/80 font-light leading-relaxed">
              True luxury does not clamor for attention. It reveals itself over years through honest joinery, surfaces that grow richer with gentle patina, and silhouettes engineered to bring poise to daily living.
            </p>

            <p className="text-sm text-[#222120]/70 font-light leading-relaxed">
              Every curve is calculated to support natural posture, while internal components honor acoustic dampening and seamless concealed storage. A harmonious equilibrium where sculptural ambition never compromises human comfort.
            </p>

            <div className="pt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onCtaClick}
                className="px-6 py-3.5 bg-[#222120] text-[#FAF8F5] text-xs uppercase tracking-widest font-medium hover:bg-[#151312] transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>View Selected Pieces</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
              </button>

              <button
                onClick={onInquireClick}
                className="px-6 py-3.5 border border-[#222120]/20 text-[#222120] text-xs uppercase tracking-widest font-medium hover:border-[#222120] hover:bg-[#222120]/5 transition-all text-center"
              >
                Inquire For Custom Scale
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
