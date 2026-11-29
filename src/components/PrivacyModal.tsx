import React, { useState } from 'react';
import { CheckCircle2, ShieldCheck, Trash2, X } from 'lucide-react';
import { Language } from '../types/sehatsathi';
import { TRANSLATIONS } from '../data/translations';

interface PrivacyModalProps {
  open: boolean;
  language: Language;
  onClose: () => void;
  onClearAllData: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({
  open,
  language,
  onClose,
  onClearAllData,
}) => {
  const [cleared, setCleared] = useState(false);

  if (!open) return null;

  const strings = TRANSLATIONS[language].privacy;

  const handleClear = () => {
    onClearAllData();
    setCleared(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
    >
      <div className="bg-white border border-[#D7E7E3] rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-teal-50 text-[#0D7A6F] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </span>
            <h2 id="privacy-modal-title" className="text-xl font-bold text-[#0F2926]">
              {strings.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setCleared(false);
              onClose();
            }}
            aria-label={strings.closeButton}
            className="min-h-[44px] min-w-[44px] rounded-xl border border-[#E2ECE9] hover:bg-[#F2F8F7] flex items-center justify-center text-[#355550]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <ul className="space-y-3 text-sm sm:text-base text-[#1E3D38] leading-relaxed">
          {strings.points.map((point) => (
            <li
              key={point}
              className="p-3.5 rounded-xl bg-[#F8FBFA] border border-[#E2ECE9]"
            >
              {point}
            </li>
          ))}
        </ul>

        {cleared && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
            <span>{strings.clearDataDone}</span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-[#E2ECE9]">
          <button
            type="button"
            onClick={handleClear}
            className="min-h-[44px] px-4 py-2.5 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-900 text-sm font-medium flex items-center justify-center gap-2 transition-colors"
          >
            <Trash2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{strings.clearDataButton}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setCleared(false);
              onClose();
            }}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0D7A6F] hover:bg-[#0A645B] text-white text-sm font-semibold transition-colors"
          >
            {strings.closeButton}
          </button>
        </div>
      </div>
    </div>
  );
};
