import React from 'react';
import { AlertTriangle, PhoneCall } from 'lucide-react';
import { Language } from '../types/sehatsathi';
import { TRANSLATIONS } from '../data/translations';

interface EmergencyBannerProps {
  language: Language;
}

export const EmergencyBanner: React.FC<EmergencyBannerProps> = ({ language }) => {
  const strings = TRANSLATIONS[language];

  return (
    <section
      aria-label={strings.emergency.title}
      className="rounded-2xl border border-red-300 bg-red-50 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div className="flex items-start gap-3">
        <span className="w-10 h-10 rounded-xl bg-red-100 text-red-800 flex items-center justify-center shrink-0">
          <AlertTriangle className="w-5 h-5" aria-hidden="true" />
        </span>
        <div className="space-y-1">
          <h2 className="text-base font-bold text-red-950">
            {strings.emergency.title}
          </h2>
          <p className="text-sm text-red-900 leading-relaxed">
            {strings.emergency.message}
          </p>
        </div>
      </div>

      <a
        href="tel:112"
        className="min-h-[48px] px-5 py-3 rounded-xl bg-red-700 hover:bg-red-800 text-white text-base font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
      >
        <PhoneCall className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span>{strings.emergency.callAction}</span>
      </a>
    </section>
  );
};
