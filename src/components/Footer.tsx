import { useState } from 'react';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavClick: (href: string) => void;
  onOpenInquiry: () => void;
}

export default function Footer({ onNavClick, onOpenInquiry }: FooterProps) {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'The Philosophy', href: '#philosophy' },
    { label: 'Featured Collections', href: '#collections' },
    { label: 'Shop by Room', href: '#rooms' },
    { label: 'Craftsmanship', href: '#craftsmanship' },
    { label: 'Selected Pieces', href: '#products' },
  ];

  return (
    <footer id="contact" className="bg-[#151312] text-[#FAF8F5] pt-20 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Top Footer Tier */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl tracking-[0.15em] uppercase font-medium">
              Auren Living
            </h2>
            <p className="text-xs uppercase tracking-[0.2em] text-[#A38A6D] font-medium">
              Premium Modern Furniture
            </p>
            <p className="text-xs text-white/60 font-light leading-relaxed max-w-sm pt-2">
              Thoughtfully crafted furniture that brings timeless form, refined materials, and effortless comfort into modern living.
            </p>
          </div>

          {/* Section Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#A38A6D] font-medium block">
              Directory
            </span>
            <ul className="space-y-2.5 text-xs text-white/70 font-light">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavClick(item.href);
                    }}
                    className="hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* In-Page Consultation & Journal Subscription */}
          <div className="md:col-span-4 space-y-4">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#A38A6D] font-medium block">
              Inquiries & Journal
            </span>
            <p className="text-xs text-white/60 font-light leading-relaxed">
              Receive private invitations to preview seasonal architectural releases and material developments.
            </p>

            {subscribed ? (
              <div className="p-3 bg-white/5 border border-white/15 text-xs text-[#E8E2D8] font-light">
                Thank you for joining our private register.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-white/5 border border-white/15 px-3.5 py-2.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#A38A6D] transition-colors"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-[#FAF8F5] text-[#151312] text-xs uppercase tracking-wider font-medium hover:bg-white transition-colors"
                >
                  Join
                </button>
              </form>
            )}

            <div className="pt-2">
              <button
                onClick={onOpenInquiry}
                className="text-xs text-[#A38A6D] hover:text-[#FAF8F5] transition-colors uppercase tracking-wider underline underline-offset-4 decoration-[#A38A6D]/40"
              >
                Inquire for Bespoke Commissions &rarr;
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer Tier */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50 font-light">
          <p>© 2026 Auren Living. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="text-white/40">Architectural Furniture Design</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-white/60 hover:text-white transition-colors group"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 stroke-[1.5] group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
