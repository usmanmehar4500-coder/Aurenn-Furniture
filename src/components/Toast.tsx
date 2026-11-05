import React from 'react';
import { useShop } from '../context/ShopContext';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useShop();

  if (toasts.length === 0) return null;

  return (
    <div 
      id="toast-container"
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none"
    >
      {toasts.map((toast) => {
        let Icon = CheckCircle2;
        let iconColor = 'text-[#806B59]';

        if (toast.type === 'info') {
          Icon = Info;
          iconColor = 'text-[#806B59]';
        } else if (toast.type === 'error') {
          Icon = AlertCircle;
          iconColor = 'text-[#8C3A3A]';
        }

        return (
          <div
            key={toast.id}
            className="pointer-events-auto bg-[#FFFFFF] border border-[#252321]/15 text-[#252321] rounded-lg shadow-[0_8px_30px_rgba(37,35,33,0.12)] p-4 flex items-start justify-between gap-3 animate-in slide-in-from-bottom-3 duration-200"
          >
            <div className="flex items-start gap-3">
              <Icon className={`w-5 h-5 ${iconColor} shrink-0 mt-0.5`} />
              <div>
                <p className="text-xs font-semibold text-[#252321] tracking-wide">
                  {toast.title}
                </p>
                {toast.description && (
                  <p className="text-[11px] text-[#806B59] mt-0.5 font-normal">
                    {toast.description}
                  </p>
                )}
              </div>
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              aria-label="Close notification"
              className="text-[#806B59] hover:text-[#252321] p-1 -mr-1 -mt-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
