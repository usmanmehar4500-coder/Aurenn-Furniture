import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { CheckCircle2, ArrowRight, Mail } from 'lucide-react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useShop();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address', undefined, 'error');
      return;
    }

    setSubscribed(true);
    showToast('Welcome to the Auren Circle', 'You have been registered for private atelier releases and editorial journals.', 'success');
  };

  return (
    <section id="newsletter-section" className="py-20 sm:py-28 bg-[#EFEAE2] border-t border-[#1C1A18]/8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-[10.5px] font-semibold tracking-[0.25em] uppercase text-[#9E8265] block mb-2">
          THE AUREN GAZETTE
        </span>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#1C1A18] tracking-tight font-normal mb-3">
          Join Our Private Circle
        </h2>

        <p className="text-sm sm:text-base text-[#806B59] max-w-lg mx-auto mb-8 font-normal leading-relaxed">
          Receive private previews of limited atelier releases, architectural residence journals, and invitations to private showroom viewings.
        </p>

        {subscribed ? (
          <div className="inline-flex items-center gap-3 bg-[#FFFFFF] border border-[#D9CDBE] px-7 py-4 rounded-md text-sm text-[#1C1A18] animate-in fade-in">
            <CheckCircle2 className="w-5 h-5 text-[#4A7055]" />
            <span className="font-medium">Thank you for subscribing. You will receive private previews and editorial design journals.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-stretch justify-center max-w-md mx-auto gap-2.5">
            <input
              id="newsletter-email-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-grow px-5 py-3.5 bg-[#FFFFFF] border border-[#1C1A18]/15 rounded-[3px] text-xs sm:text-sm text-[#1C1A18] placeholder-[#806B59]/60 focus:outline-none focus:border-[#1C1A18] transition-colors"
            />
            <button
              id="newsletter-submit-btn"
              type="submit"
              className="bg-[#1C1A18] text-[#FBF9F5] hover:bg-[#3E3834] px-7 py-3.5 rounded-[3px] text-xs font-medium tracking-[0.16em] uppercase transition-all duration-200 flex items-center justify-center gap-2 shrink-0 active:scale-95 shadow-sm"
            >
              <span>JOIN CIRCLE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
