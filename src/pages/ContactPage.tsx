import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Mail, Phone, MapPin, Clock, ChevronDown, CheckCircle2, Send } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { showToast } = useShop();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Design Consultation',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast('Please fill out all required fields', undefined, 'error');
      return;
    }

    setSubmitted(true);
    showToast('Inquiry Received', 'Our design concierge will respond within 24 hours.', 'success');
  };

  const faqs = [
    {
      q: 'How does White Glove Delivery work?',
      a: 'All furniture orders include complimentary two-person white glove delivery with zero delivery charges. Our logistics team will call you 48 hours prior to coordinate a 2-hour window, bring the pieces into your room of choice, handle complete assembly, and remove all packaging materials.'
    },
    {
      q: 'Can I order fabric and wood finish samples?',
      a: 'Yes, we provide complimentary sample boxes featuring our bouclé, Belgian linens, solid oaks, and travertine swatches so you can test tones under your home’s specific lighting conditions. Simply request them through our contact form or chat concierge.'
    },
    {
      q: 'What is your warranty and quality guarantee?',
      a: 'Every piece is handcrafted by master artisans using premium sustainable hardwoods and performance textiles. We back all furniture with a 10-year architectural frame warranty against structural defects.'
    },
    {
      q: 'Do you offer a trade program for interior designers?',
      a: 'We proudly partner with licensed interior designers, architects, and hospitality developers, offering exclusive trade tiered pricing, custom COM fabric capabilities, and dedicated project management. Contact trade@aurenliving.com.'
    }
  ];

  return (
    <div id="contact-page" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#806B59] block mb-2">
          CLIENT CARE & ATELIER
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#252321] font-normal mb-4">
          How May We Assist You?
        </h1>
        <p className="text-sm sm:text-base text-[#806B59] font-normal leading-relaxed">
          Whether you require bespoke room styling advice, fabric swatch kits, or order assistance, our design concierge is at your service.
        </p>
      </div>

      {/* Grid: Form + Contact Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-start">
        
        {/* Contact Form (7 cols) */}
        <div className="lg:col-span-7 bg-[#FFFFFF] p-8 sm:p-10 rounded-lg border border-[#252321]/10 shadow-xs">
          <h3 className="font-serif text-2xl text-[#252321] font-normal mb-2">Send a Message</h3>
          <p className="text-xs text-[#806B59] mb-8 font-normal">
            Our private concierge responds to all inquiries within 24 business hours.
          </p>

          {submitted ? (
            <div className="p-8 text-center bg-[#EFEAE2]/60 rounded-md border border-[#D9CDBE] animate-in fade-in">
              <CheckCircle2 className="w-10 h-10 text-[#806B59] mx-auto mb-3" />
              <h4 className="font-serif text-xl text-[#252321] mb-2 font-medium">Message Received</h4>
              <p className="text-xs text-[#806B59] leading-relaxed max-w-md mx-auto mb-6">
                Thank you, {formData.name}. A senior design consultant has received your inquiry and will follow up with you directly.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', email: '', phone: '', subject: 'Design Consultation', message: '' });
                }}
                className="text-xs font-semibold uppercase tracking-wider text-[#252321] underline"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs uppercase font-medium text-[#806B59] block mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Julian Croft"
                    className="w-full px-4 py-3 bg-[#F7F4EF] border border-[#252321]/15 rounded text-xs text-[#252321] focus:outline-none focus:border-[#252321]"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase font-medium text-[#806B59] block mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@domain.com"
                    className="w-full px-4 py-3 bg-[#F7F4EF] border border-[#252321]/15 rounded text-xs text-[#252321] focus:outline-none focus:border-[#252321]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs uppercase font-medium text-[#806B59] block mb-1">Phone Number (Optional)</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 bg-[#F7F4EF] border border-[#252321]/15 rounded text-xs text-[#252321] focus:outline-none focus:border-[#252321]"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase font-medium text-[#806B59] block mb-1">Inquiry Subject</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 bg-[#F7F4EF] border border-[#252321]/15 rounded text-xs text-[#252321] focus:outline-none focus:border-[#252321]"
                  >
                    <option value="Design Consultation">Complimentary Design Consultation</option>
                    <option value="Order Status">Order Status & White Glove Tracking</option>
                    <option value="Custom Samples">Fabric & Finish Swatch Request</option>
                    <option value="Trade Inquiry">Interior Designer / Trade Program</option>
                    <option value="General">General Inquiry</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs uppercase font-medium text-[#806B59] block mb-1">Your Message *</label>
                <textarea
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your space, dimensions, or questions..."
                  className="w-full px-4 py-3 bg-[#F7F4EF] border border-[#252321]/15 rounded text-xs text-[#252321] focus:outline-none focus:border-[#252321]"
                />
              </div>

              <button
                type="submit"
                className="bg-[#252321] hover:bg-[#3E3834] text-[#F7F4EF] py-3.5 px-8 rounded-[3px] text-xs uppercase font-medium tracking-[0.16em] inline-flex items-center gap-2 transition-colors"
              >
                <span>Send Inquiry</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>

        {/* Contact Info & Showrooms (5 cols) */}
        <div className="lg:col-span-5 space-y-8">
          
          <div className="bg-[#FFFFFF] p-8 rounded-lg border border-[#252321]/10 shadow-xs space-y-6">
            <h3 className="font-serif text-xl text-[#252321] font-medium border-b border-[#252321]/8 pb-4">
              Direct Contact
            </h3>

            <div className="flex items-start gap-4 text-xs text-[#806B59]">
              <Phone className="w-5 h-5 text-[#806B59] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#252321] block font-semibold mb-0.5">Telephone Concierge</strong>
                <p>+1 (888) 928-7360 (Toll Free)</p>
                <p>+1 (212) 840-1920 (Showroom Direct)</p>
              </div>
            </div>

            <div className="flex items-start gap-4 text-xs text-[#806B59]">
              <Mail className="w-5 h-5 text-[#806B59] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#252321] block font-semibold mb-0.5">Electronic Inquiries</strong>
                <p>usmanmehar45001@gmail.com</p>
                <p>trade@aurenliving.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4 text-xs text-[#806B59]">
              <Clock className="w-5 h-5 text-[#806B59] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#252321] block font-semibold mb-0.5">Atelier Hours</strong>
                <p>Monday – Friday: 8:00 AM – 7:00 PM EST</p>
                <p>Saturday: 10:00 AM – 5:00 PM EST</p>
                <p>Sunday: By Private Appointment</p>
              </div>
            </div>
          </div>

          {/* Showroom Locations */}
          <div className="bg-[#FFFFFF] p-8 rounded-lg border border-[#252321]/10 shadow-xs space-y-5">
            <h3 className="font-serif text-xl text-[#252321] font-medium border-b border-[#252321]/8 pb-4">
              Showrooms & Galleries
            </h3>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#252321]">New York Flagship</h4>
              <p className="text-xs text-[#806B59] mt-0.5">482 Broome Street, SoHo, NY 10013</p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#252321]">Copenhagen Atelier</h4>
              <p className="text-xs text-[#806B59] mt-0.5">Bredgade 34, 1260 København K, Denmark</p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#252321]">Tokyo Gallery</h4>
              <p className="text-xs text-[#806B59] mt-0.5">5-7-22 Minamiaoyama, Minato-ku, Tokyo</p>
            </div>
          </div>

        </div>

      </div>

      {/* Frequently Asked Questions Accordion */}
      <section className="max-w-4xl mx-auto pt-12 border-t border-[#252321]/10">
        <div className="text-center mb-10">
          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#806B59] block mb-1">
            FREQUENTLY ASKED
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#252321] font-normal">
            Common Inquiries
          </h3>
        </div>

        <div className="divide-y divide-[#252321]/10 bg-[#FFFFFF] rounded-lg border border-[#252321]/10 shadow-xs overflow-hidden">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={idx} className="p-6">
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between text-left font-serif text-base sm:text-lg text-[#252321] hover:text-[#806B59] transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-[#806B59] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <p className="text-xs sm:text-sm text-[#806B59] leading-relaxed mt-3 pt-2 border-t border-[#252321]/5 animate-in fade-in duration-150">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
