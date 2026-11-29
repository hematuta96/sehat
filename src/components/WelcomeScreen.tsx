import React, { useState } from 'react';
import { ArrowRight, Check, Globe, HeartHandshake, PhoneCall, ShieldCheck, Type } from 'lucide-react';
import { Language, TextScale } from '../types/sehatsathi';
import { TRANSLATIONS } from '../data/translations';

interface WelcomeScreenProps {
  language: Language;
  onSelectLanguage: (lang: Language) => void;
  textScale: TextScale;
  onChangeTextScale: (scale: TextScale) => void;
  onStart: () => void;
  onOpenPrivacy: () => void;
}

const LANGUAGE_OPTIONS: { id: Language; nativeLabel: string; englishLabel: string }[] = [
  { id: 'en', nativeLabel: 'English', englishLabel: 'English' },
  { id: 'te', nativeLabel: 'తెలుగు', englishLabel: 'Telugu' },
  { id: 'hi', nativeLabel: 'हिन्दी', englishLabel: 'Hindi' },
];

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  language,
  onSelectLanguage,
  textScale,
  onChangeTextScale,
  onStart,
  onOpenPrivacy,
}) => {
  const strings = TRANSLATIONS[language];
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#0F2926] flex flex-col">
      <header className="border-b border-[#E2ECE9] bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="w-9 h-9 rounded-xl bg-[#0D7A6F] text-white flex items-center justify-center shrink-0">
              <HeartHandshake className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="text-xl font-bold tracking-tight text-[#0F2926] whitespace-nowrap">
              SehatSathi
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="min-h-[44px] px-3 py-2 text-sm font-medium text-[#355550] hover:text-[#0D7A6F] transition-colors flex items-center gap-1.5 whitespace-nowrap"
            >
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{strings.nav.privacy}</span>
            </button>
            <a
              href="tel:112"
              className="min-h-[44px] px-4 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white text-sm font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{strings.emergency.callAction}</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-sm font-semibold text-[#0D7A6F]">
                {strings.brandName} · {strings.tagline}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F2926] leading-tight">
                {strings.welcomeHeadline}
              </h1>
              <p className="text-base sm:text-lg text-[#355550] max-w-2xl leading-relaxed">
                {strings.welcomeSubtext}
              </p>

              <ul className="space-y-2.5 pt-2">
                {strings.welcomeBullets.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-[#1E3D38]">
                    <span className="mt-1 w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#F2F8F7] border border-[#D7E7E3] rounded-2xl p-5 space-y-5">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0F2926]">
                  <Globe className="w-4 h-4 text-[#0D7A6F]" aria-hidden="true" />
                  <span>{strings.chooseLanguage}</span>
                </div>
                <div
                  className="grid grid-cols-3 gap-2.5"
                  role="group"
                  aria-label={strings.chooseLanguage}
                >
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const selected = language === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onSelectLanguage(opt.id)}
                        aria-pressed={selected}
                        className={`min-h-[52px] px-3 py-2.5 rounded-xl border text-center transition-colors flex flex-col items-center justify-center ${
                          selected
                            ? 'bg-[#0D7A6F] border-[#0D7A6F] text-white font-semibold'
                            : 'bg-white border-[#C8DDD8] text-[#0F2926] hover:border-[#0D7A6F]'
                        }`}
                      >
                        <span className="text-base leading-tight">{opt.nativeLabel}</span>
                        {opt.id !== 'en' && (
                          <span
                            className={`text-xs mt-0.5 ${
                              selected ? 'text-teal-100' : 'text-[#47635E]'
                            }`}
                          >
                            {opt.englishLabel}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#D7E7E3]">
                <div className="flex items-center gap-2 text-sm font-medium text-[#1E3D38]">
                  <Type className="w-4 h-4 text-[#0D7A6F]" aria-hidden="true" />
                  <span>{strings.accessibility.textSize}</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-[#C8DDD8]">
                  {(['normal', 'large', 'xlarge'] as TextScale[]).map((scale) => {
                    const active = textScale === scale;
                    return (
                      <button
                        key={scale}
                        type="button"
                        onClick={() => onChangeTextScale(scale)}
                        aria-pressed={active}
                        className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-[#0D7A6F] text-white'
                            : 'text-[#355550] hover:bg-[#F2F8F7]'
                        }`}
                      >
                        {strings.accessibility[scale]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={onStart}
                className="w-full min-h-[56px] px-6 py-4 rounded-xl bg-[#0D7A6F] hover:bg-[#0A645B] active:scale-[0.99] text-white text-lg font-semibold flex items-center justify-center gap-3 transition-all shadow-sm"
              >
                <span>{strings.startButton}</span>
                <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex-1 rounded-2xl overflow-hidden border border-[#D7E7E3] bg-[#EBF5F3] flex items-center justify-center min-h-[240px]">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/welcome_care_hero_1795932692268.jpg"
                  alt="Community health companion helping an elderly couple use SehatSathi voice healthcare guidance on a smartphone"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="p-8 text-center space-y-3">
                  <HeartHandshake className="w-16 h-16 text-[#0D7A6F] mx-auto" aria-hidden="true" />
                  <p className="text-lg font-semibold text-[#0F2926]">{strings.brandName}</p>
                  <p className="text-sm text-[#355550]">{strings.tagline}</p>
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-red-200 bg-red-50 p-4 flex items-start gap-3">
              <PhoneCall className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-sm text-red-950 space-y-1">
                <p className="font-semibold">{strings.emergency.title}</p>
                <p className="leading-relaxed">{strings.emergency.message}</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
