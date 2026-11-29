import React, { useState } from 'react';
import {
  BellRing,
  Check,
  Clock,
  Edit3,
  Info,
  Pill,
  Trash2,
  Volume2,
} from 'lucide-react';
import { Language, MedicineReminder } from '../types/sehatsathi';
import { TRANSLATIONS } from '../data/translations';
import { isSpeechSynthesisSupported, speakText } from '../utils/speech';

interface MedicinesTabProps {
  language: Language;
  reminders: MedicineReminder[];
  dueReminders: MedicineReminder[];
  onDismissDue: (id: string) => void;
  onAddReminder: (reminder: MedicineReminder) => void;
  onUpdateReminder: (reminder: MedicineReminder) => void;
  onDeleteReminder: (id: string) => void;
  onToggleTakenToday: (id: string) => void;
}

export const MedicinesTab: React.FC<MedicinesTabProps> = ({
  language,
  reminders,
  dueReminders,
  onDismissDue,
  onAddReminder,
  onUpdateReminder,
  onDeleteReminder,
  onToggleTakenToday,
}) => {
  const strings = TRANSLATIONS[language].medicines;
  const todayStr = new Date().toISOString().split('T')[0];

  const [editingId, setEditingId] = useState<string | null>(null);
  const [medicineName, setMedicineName] = useState('');
  const [time, setTime] = useState('08:00');
  const [instructions, setInstructions] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setMedicineName('');
    setTime('08:00');
    setInstructions('');
    setErrorMsg(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!medicineName.trim() || !time) {
      setErrorMsg(strings.validationError);
      return;
    }

    if (editingId) {
      const existing = reminders.find((r) => r.id === editingId);
      if (existing) {
        onUpdateReminder({
          ...existing,
          medicineName: medicineName.trim(),
          time,
          instructions: instructions.trim(),
        });
      }
      resetForm();
      return;
    }

    onAddReminder({
      id: `med-${Date.now()}`,
      medicineName: medicineName.trim(),
      time,
      instructions: instructions.trim(),
      active: true,
      createdAt: new Date().toISOString(),
    });
    resetForm();
  };

  const startEdit = (item: MedicineReminder) => {
    setEditingId(item.id);
    setMedicineName(item.medicineName);
    setTime(item.time);
    setInstructions(item.instructions);
    setErrorMsg(null);
  };

  const formatTime12h = (hhmm: string) => {
    const [hStr, mStr] = hhmm.split(':');
    const h = Number(hStr);
    if (Number.isNaN(h)) return hhmm;
    const period = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 || 12;
    return `${h12}:${mStr} ${period}`;
  };

  const handleSpeakReminder = (item: MedicineReminder) => {
    if (!isSpeechSynthesisSupported()) return;
    const text = `${item.medicineName}. ${formatTime12h(item.time)}. ${item.instructions}`;
    speakText(text, language);
  };

  return (
    <div className="space-y-6">
      {/* Browser Background Limitation Notice */}
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 flex items-start gap-3.5">
        <Info className="w-6 h-6 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <h1 className="text-lg sm:text-xl font-bold text-amber-950">
            {strings.browserNoticeTitle}
          </h1>
          <p className="text-sm sm:text-base text-amber-900 leading-relaxed">
            {strings.browserNoticeBody}
          </p>
        </div>
      </div>

      {/* Due Reminder Live In-App Banner */}
      {dueReminders.length > 0 && (
        <div className="space-y-2.5" role="alert">
          {dueReminders.map((due) => (
            <div
              key={due.id}
              className="rounded-2xl border border-emerald-400 bg-emerald-50 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <BellRing className="w-6 h-6 text-emerald-800 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-emerald-950">
                    {strings.dueBannerTitle} · {formatTime12h(due.time)}
                  </p>
                  <p className="text-base font-semibold text-[#0F2926]">
                    {due.medicineName}
                    {due.instructions ? ` — ${due.instructions}` : ''}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onDismissDue(due.id)}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold whitespace-nowrap"
              >
                {strings.dismissDue}
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Add / Edit Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 bg-white border border-[#D7E7E3] rounded-2xl p-5 sm:p-6 space-y-4"
        >
          <h2 className="text-lg sm:text-xl font-bold text-[#0F2926]">
            {editingId ? strings.editTitle : strings.addTitle}
          </h2>

          {errorMsg && (
            <div role="alert" className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-900 text-sm">
              {errorMsg}
            </div>
          )}

          <div className="space-y-1.5">
            <label htmlFor="med-name" className="block text-sm font-semibold text-[#0F2926]">
              {strings.nameLabel}
            </label>
            <input
              id="med-name"
              type="text"
              value={medicineName}
              onChange={(e) => setMedicineName(e.target.value)}
              placeholder={strings.namePlaceholder}
              className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-[#C8DDD8] bg-[#F8FBFA] text-base text-[#0F2926] placeholder:text-[#66807B]"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="med-time" className="block text-sm font-semibold text-[#0F2926]">
              {strings.timeLabel}
            </label>
            <input
              id="med-time"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-[#C8DDD8] bg-[#F8FBFA] text-base text-[#0F2926] tabular-nums"
            />
            <div className="flex flex-wrap gap-2">
              {strings.timePresets.map((preset) => (
                <button
                  key={preset.value}
                  type="button"
                  onClick={() => setTime(preset.value)}
                  className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-medium transition-colors ${
                    time === preset.value
                      ? 'bg-[#0D7A6F] border-[#0D7A6F] text-white'
                      : 'bg-[#F2F8F7] border-[#D7E7E3] text-[#1E3D38] hover:border-[#0D7A6F]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="med-instructions" className="block text-sm font-semibold text-[#0F2926]">
              {strings.instructionsLabel}
            </label>
            <input
              id="med-instructions"
              type="text"
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder={strings.instructionsPlaceholder}
              className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-[#C8DDD8] bg-[#F8FBFA] text-base text-[#0F2926] placeholder:text-[#66807B]"
            />
            <div className="flex flex-wrap gap-2">
              {strings.instructionPresets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setInstructions(preset)}
                  className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[#D7E7E3] bg-[#F8FBFA] hover:bg-[#EBF5F3] text-xs sm:text-sm font-medium text-[#1E3D38] transition-colors"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <button
              type="submit"
              className="flex-1 min-h-[52px] px-5 py-3 rounded-xl bg-[#0D7A6F] hover:bg-[#0A645B] text-white text-base font-semibold transition-colors"
            >
              {editingId ? strings.updateButton : strings.saveButton}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="min-h-[52px] px-5 py-3 rounded-xl border border-[#C8DDD8] bg-white hover:bg-[#F2F8F7] text-[#1E3D38] text-base font-medium transition-colors"
              >
                {strings.cancelEditButton}
              </button>
            )}
          </div>
        </form>

        {/* Saved Reminders List */}
        <section className="lg:col-span-7 space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-[#0F2926]">
            {strings.savedTitle}
          </h2>

          {reminders.length === 0 ? (
            <div className="bg-white border border-[#D7E7E3] rounded-2xl p-8 text-center space-y-2.5">
              <Pill className="w-10 h-10 text-[#0D7A6F] mx-auto" aria-hidden="true" />
              <h3 className="text-base sm:text-lg font-bold text-[#0F2926]">
                {strings.emptyTitle}
              </h3>
              <p className="text-sm sm:text-base text-[#355550]">{strings.emptyBody}</p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {reminders.map((item) => {
                const takenToday = item.lastTakenDate === todayStr;
                return (
                  <article
                    key={item.id}
                    className={`rounded-2xl border p-5 space-y-3 transition-colors ${
                      takenToday
                        ? 'bg-emerald-50/60 border-emerald-200'
                        : 'bg-white border-[#D7E7E3]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#0D7A6F] tabular-nums">
                        <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{formatTime12h(item.time)}</span>
                        {takenToday && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-emerald-800">{strings.takenTodayLabel}</span>
                          </>
                        )}
                      </div>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-[#0F2926]">
                      {item.medicineName}
                    </h3>

                    {item.instructions && (
                      <p className="text-sm sm:text-base text-[#355550]">
                        {item.instructions}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#EBF2F0]">
                      <button
                        type="button"
                        onClick={() => onToggleTakenToday(item.id)}
                        className={`min-h-[44px] px-4 py-2 rounded-xl border text-sm font-semibold flex items-center gap-1.5 transition-colors ${
                          takenToday
                            ? 'bg-emerald-700 border-emerald-700 text-white'
                            : 'bg-white border-emerald-600 text-emerald-800 hover:bg-emerald-50'
                        }`}
                      >
                        <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{strings.markTakenBtn}</span>
                      </button>

                      {isSpeechSynthesisSupported() && (
                        <button
                          type="button"
                          onClick={() => handleSpeakReminder(item)}
                          className="min-h-[44px] px-4 py-2 rounded-xl border border-[#C8DDD8] bg-[#F8FBFA] hover:bg-[#EBF5F3] text-sm font-medium text-[#0F2926] flex items-center gap-1.5"
                        >
                          <Volume2 className="w-4 h-4 text-[#0D7A6F]" aria-hidden="true" />
                          <span>{strings.speakBtn}</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => startEdit(item)}
                        className="min-h-[44px] px-4 py-2 rounded-xl border border-[#C8DDD8] bg-white hover:bg-[#F2F8F7] text-sm font-medium text-[#1E3D38] flex items-center gap-1.5"
                      >
                        <Edit3 className="w-4 h-4 text-[#0D7A6F]" aria-hidden="true" />
                        <span>{strings.editBtn}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (editingId === item.id) resetForm();
                          onDeleteReminder(item.id);
                        }}
                        className="min-h-[44px] px-4 py-2 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-sm font-medium text-red-900 flex items-center gap-1.5"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                        <span>{strings.deleteBtn}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
