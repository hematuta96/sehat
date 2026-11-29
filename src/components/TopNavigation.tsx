import React from 'react';
import {
  Building2,
  CalendarClock,
  Globe,
  HeartHandshake,
  Home,
  Mic,
  PhoneCall,
  Pill,
  ShieldCheck,
  Type,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Language, TabId, TextScale } from '../types/sehatsathi';
import { TRANSLATIONS } from '../data/translations';

interface TopNavigationProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  language: Language;
  onSelectLanguage: (lang: Language) => void;
  textScale: TextScale;
  onChangeTextScale: (scale: TextScale) => void;
  voiceEnabled: boolean;
  onToggleVoice: () => void;
  onOpenPrivacy: () => void;
  onBackToWelcome: () => void;
}

const LANGUAGE_BADGES: { id: Language; label: string }[] = [
  { id: 'en', label: 'EN' },
  { id: 'te', label: 'తెలుగు' },
  { id: 'hi', label: 'हिन्दी' },
];

export const TopNavigation: React.FC<TopNavigationProps> = ({
  activeTab,
  onSelectTab,
  language,
  onSelectLanguage,
  textScale,
  onChangeTextScale,
  voiceEnabled,
  onToggleVoice,
  onOpenPrivacy,
  onBackToWelcome,
}) => {
  const strings = TRANSLATIONS[language];

  const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: 'assistant', label: strings.nav.assistant, icon: <Mic className="w-5 h-5" aria-hidden="true" /> },
    { id: 'facilities', label: strings.nav.facilities, icon: <Building2 className="w-5 h-5" aria-hidden="true" /> },
    { id: 'appointments', label: strings.nav.appointments, icon: <CalendarClock className="w-5 h-5" aria-hidden="true" /> },
    { id: 'medicines', label: strings.nav.medicines, icon: <Pill className="w-5 h-5" aria-hidden="true" /> },
  ];

  return (
    <>
      {/* Desktop & Mobile Top Header (Not fixed on mobile to keep mobile sticky height <= 15%) */}
      <header className="bg-white border-b border-[#E2ECE9] md:sticky md:top-0 md:z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single wordmark */}
          <button
            type="button"
            onClick={onBackToWelcome}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 min-h-[44px]"
          >
            <span className="w-9 h-9 rounded-xl bg-[#0D7A6F] text-white flex items-center justify-center shrink-0">
              <HeartHandshake className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-bold tracking-tight text-[#0F2926]">
              SehatSathi
            </span>
          </button>

          {/* Zone 2: Concise single-line navigation links (Desktop) */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Primary Navigation">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`min-h-[44px] py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    active
                      ? 'border-[#0D7A6F] text-[#0D7A6F] font-semibold'
                      : 'border-transparent text-[#355550] hover:text-[#0F2926]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="min-h-[44px] py-2 text-sm font-medium text-[#355550] hover:text-[#0F2926] transition-colors whitespace-nowrap shrink-0 border-b-2 border-transparent"
            >
              {strings.nav.privacy}
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="md:hidden min-h-[44px] px-3 py-2 rounded-xl border border-[#D7E7E3] text-xs font-medium text-[#1E3D38] flex items-center gap-1.5 whitespace-nowrap"
            >
              <ShieldCheck className="w-4 h-4 text-[#0D7A6F]" aria-hidden="true" />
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

      {/* Workspace Accessibility & Language Toolbar (scrollable, below header) */}
      <div className="bg-[#F2F8F7] border-b border-[#E2ECE9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onBackToWelcome}
              className="min-h-[40px] px-3 py-1.5 rounded-lg bg-white border border-[#C8DDD8] text-xs sm:text-sm font-medium text-[#1E3D38] hover:border-[#0D7A6F] flex items-center gap-1.5 whitespace-nowrap"
            >
              <Home className="w-3.5 h-3.5 text-[#0D7A6F]" aria-hidden="true" />
              <span>{strings.accessibility.backToWelcome}</span>
            </button>

            <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-[#C8DDD8]" role="group" aria-label={strings.accessibility.languageLabel}>
              <Globe className="w-3.5 h-3.5 text-[#0D7A6F] ml-1.5 mr-0.5 shrink-0" aria-hidden="true" />
              {LANGUAGE_BADGES.map((langOpt) => {
                const selected = language === langOpt.id;
                return (
                  <button
                    key={langOpt.id}
                    type="button"
                    onClick={() => onSelectLanguage(langOpt.id)}
                    aria-pressed={selected}
                    className={`min-h-[34px] px-2.5 py-1 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                      selected
                        ? 'bg-[#0D7A6F] text-white'
                        : 'text-[#355550] hover:bg-[#F2F8F7]'
                    }`}
                  >
                    {langOpt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-[#C8DDD8]" role="group" aria-label={strings.accessibility.textSize}>
              <Type className="w-3.5 h-3.5 text-[#0D7A6F] ml-1.5 mr-0.5 shrink-0" aria-hidden="true" />
              {(['normal', 'large', 'xlarge'] as TextScale[]).map((scale) => {
                const active = textScale === scale;
                const shortLabel =
                  scale === 'normal' ? 'A' : scale === 'large' ? 'A+' : 'A++';
                return (
                  <button
                    key={scale}
                    type="button"
                    onClick={() => onChangeTextScale(scale)}
                    aria-pressed={active}
                    aria-label={`${strings.accessibility.textSize}: ${strings.accessibility[scale]}`}
                    title={strings.accessibility[scale]}
                    className={`min-h-[34px] px-2.5 py-1 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#0D7A6F] text-white'
                        : 'text-[#355550] hover:bg-[#F2F8F7]'
                    }`}
                  >
                    {shortLabel}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onToggleVoice}
              aria-pressed={voiceEnabled}
              className={`min-h-[40px] px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                voiceEnabled
                  ? 'bg-emerald-700 border-emerald-700 text-white'
                  : 'bg-white border-[#C8DDD8] text-[#355550] hover:border-[#0D7A6F]'
              }`}
            >
              {voiceEnabled ? (
                <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {voiceEnabled
                  ? strings.accessibility.voiceOn
                  : strings.accessibility.voiceOff}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Fixed Bottom Thumb-Zone Navigation Bar (<= 64px height) */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#D7E7E3] h-16"
      >
        <div className="grid grid-cols-4 h-full">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 px-1 transition-colors ${
                  active
                    ? 'text-[#0D7A6F] font-semibold bg-teal-50/60'
                    : 'text-[#47635E] hover:text-[#0F2926]'
                }`}
              >
                {tab.icon}
                <span className="text-[11px] leading-tight truncate max-w-full">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
