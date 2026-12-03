import { useState, useEffect } from 'react';
import { X, Check } from 'lucide-react';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPiece?: string;
}

export default function InquiryModal({ isOpen, onClose, initialPiece }: InquiryModalProps) {
  const [pieceName, setPieceName] = useState(initialPiece || '');
  const [clientName, setClientName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (initialPiece) {
      setPieceName(initialPiece);
    }
  }, [initialPiece]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setPieceName('');
    setClientName('');
    setEmail('');
    setCity('');
    setNotes('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#151312]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative max-w-lg w-full bg-[#FAF8F5] text-[#222120] my-8 p-6 sm:p-8 shadow-2xl border border-[#222120]/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-2 text-[#222120]/60 hover:text-[#222120] transition-colors"
        >
          <X className="w-5 h-5 stroke-[1.5]" />
        </button>

        {isSubmitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#A38A6D]/10 text-[#A38A6D] flex items-center justify-center mx-auto">
              <Check className="w-6 h-6 stroke-[1.5]" />
            </div>
            <h3 className="font-serif text-2xl text-[#222120] font-normal">
              Inquiry Received
            </h3>
            <p className="text-xs sm:text-sm text-[#222120]/75 font-light leading-relaxed max-w-sm mx-auto">
              Thank you, {clientName || 'valued client'}. Our furniture specialist will prepare the detailed specification dossier and pricing documentation for your review within one business day.
            </p>
            <div className="pt-4">
              <button
                onClick={handleReset}
                className="px-6 py-2.5 bg-[#222120] text-[#FAF8F5] text-xs uppercase tracking-wider font-medium hover:bg-[#151312] transition-colors"
              >
                Return to Collection
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#A38A6D] block mb-1">
                Complimentary Service
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#222120] font-normal">
                {pieceName ? `Order Swatches: ${pieceName}` : 'Order Material Swatches'}
              </h2>
              <p className="text-xs text-[#222120]/70 font-light mt-1">
                Request complimentary tactile fabric and timber samples delivered directly to your residence.
              </p>
            </div>

            {pieceName && (
              <div>
                <label className="text-[11px] uppercase tracking-wider text-[#222120]/60 block mb-1">
                  Selected Silhouette
                </label>
                <input
                  type="text"
                  value={pieceName}
                  onChange={(e) => setPieceName(e.target.value)}
                  className="w-full bg-[#F3EFEA] border border-[#222120]/15 px-3.5 py-2 text-xs text-[#222120] font-medium focus:outline-none focus:border-[#A38A6D]"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] uppercase tracking-wider text-[#222120]/60 block mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Eleanor Vance"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full bg-white border border-[#222120]/15 px-3.5 py-2 text-xs text-[#222120] focus:outline-none focus:border-[#A38A6D]"
                />
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-wider text-[#222120]/60 block mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. eleanor@vance.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-[#222120]/15 px-3.5 py-2 text-xs text-[#222120] focus:outline-none focus:border-[#A38A6D]"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-wider text-[#222120]/60 block mb-1">
                Shipping Address / City *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 14 Kensington Road / London / Lahore"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-white border border-[#222120]/15 px-3.5 py-2 text-xs text-[#222120] focus:outline-none focus:border-[#A38A6D]"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-wider text-[#222120]/60 block mb-1">
                Specific Swatch Notes or Custom Dimensions
              </label>
              <textarea
                rows={3}
                placeholder="Specify preferred bouclé tones, oak finishes, or travertine samples..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-white border border-[#222120]/15 p-3 text-xs text-[#222120] focus:outline-none focus:border-[#A38A6D] resize-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 bg-[#222120] text-[#FAF8F5] text-xs uppercase tracking-widest font-medium hover:bg-[#151312] transition-colors"
              >
                Request Complimentary Swatch Kit
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
