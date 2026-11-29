import React, { useEffect, useState } from 'react';
import {
  CalendarClock,
  CheckCircle2,
  Info,
  Trash2,
  Volume2,
} from 'lucide-react';
import { DemoAppointment, Language } from '../types/sehatsathi';
import { SAMPLE_FACILITIES } from '../data/sampleFacilities';
import { TRANSLATIONS } from '../data/translations';
import { isSpeechSynthesisSupported, speakText } from '../utils/speech';

interface AppointmentsTabProps {
  language: Language;
  appointments: DemoAppointment[];
  preselectedFacilityId: string | null;
  onAddAppointment: (item: DemoAppointment) => void;
  onRemoveAppointment: (id: string) => void;
}

export const AppointmentsTab: React.FC<AppointmentsTabProps> = ({
  language,
  appointments,
  preselectedFacilityId,
  onAddAppointment,
  onRemoveAppointment,
}) => {
  const strings = TRANSLATIONS[language].appointments;
  const todayStr = new Date().toISOString().split('T')[0];

  const [facilityId, setFacilityId] = useState(
    preselectedFacilityId || SAMPLE_FACILITIES[0].id
  );
  const [date, setDate] = useState(todayStr);
  const [timeSlot, setTimeSlot] = useState(strings.timeSlots[0]);
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [reason, setReason] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedFacilityId) {
      setFacilityId(preselectedFacilityId);
    }
  }, [preselectedFacilityId]);

  useEffect(() => {
    setTimeSlot(strings.timeSlots[0]);
  }, [language, strings.timeSlots]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!facilityId || !date || !timeSlot || !patientName.trim()) {
      setErrorMsg(strings.validationError);
      return;
    }

    const facility =
      SAMPLE_FACILITIES.find((f) => f.id === facilityId) || SAMPLE_FACILITIES[0];

    const newRequest: DemoAppointment = {
      id: `demo-appt-${Date.now()}`,
      facilityId: facility.id,
      facilityName: facility.name[language],
      date,
      timeSlot,
      patientName: patientName.trim(),
      phone: phone.trim(),
      reason: reason.trim(),
      createdAt: new Date().toISOString(),
      isDemo: true,
    };

    onAddAppointment(newRequest);
    setSuccessMsg(strings.successMessage);
    setPatientName('');
    setPhone('');
    setReason('');
  };

  const handleSpeakAppointment = (appt: DemoAppointment) => {
    if (!isSpeechSynthesisSupported()) return;
    const summary = `${strings.demoTag}. ${appt.facilityName}. ${appt.date}, ${appt.timeSlot}. ${appt.patientName}. ${strings.notConfirmedLabel}.`;
    speakText(summary, language);
  };

  return (
    <div className="space-y-6">
      {/* Demo Warning Banner */}
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 flex items-start gap-3.5">
        <Info className="w-6 h-6 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <h1 className="text-lg sm:text-xl font-bold text-amber-950">
            {strings.demoBannerTitle}
          </h1>
          <p className="text-sm sm:text-base text-amber-900 leading-relaxed">
            {strings.demoBannerBody}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-6 bg-white border border-[#D7E7E3] rounded-2xl p-5 sm:p-6 space-y-4"
        >
          <h2 className="text-lg sm:text-xl font-bold text-[#0F2926]">
            {strings.title}
          </h2>

          {errorMsg && (
            <div role="alert" className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-900 text-sm">
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div role="status" className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-sm flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{successMsg}</span>
            </div>
          )}

          <div className="space-y-1.5">
            <label htmlFor="appt-facility" className="block text-sm font-semibold text-[#0F2926]">
              {strings.facilityLabel}
            </label>
            <select
              id="appt-facility"
              value={facilityId}
              onChange={(e) => setFacilityId(e.target.value)}
              className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-[#C8DDD8] bg-[#F8FBFA] text-base text-[#0F2926]"
            >
              {SAMPLE_FACILITIES.map((fac) => (
                <option key={fac.id} value={fac.id}>
                  {fac.name[language]}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="appt-date" className="block text-sm font-semibold text-[#0F2926]">
                {strings.dateLabel}
              </label>
              <input
                id="appt-date"
                type="date"
                min={todayStr}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-[#C8DDD8] bg-[#F8FBFA] text-base text-[#0F2926] tabular-nums"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="appt-time" className="block text-sm font-semibold text-[#0F2926]">
                {strings.timeSlotLabel}
              </label>
              <select
                id="appt-time"
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-[#C8DDD8] bg-[#F8FBFA] text-base text-[#0F2926]"
              >
                {strings.timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="appt-name" className="block text-sm font-semibold text-[#0F2926]">
              {strings.patientNameLabel}
            </label>
            <input
              id="appt-name"
              type="text"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder={strings.patientNamePlaceholder}
              className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-[#C8DDD8] bg-[#F8FBFA] text-base text-[#0F2926] placeholder:text-[#66807B]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="appt-phone" className="block text-sm font-semibold text-[#0F2926]">
              {strings.phoneLabel}
            </label>
            <input
              id="appt-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={strings.phonePlaceholder}
              className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-[#C8DDD8] bg-[#F8FBFA] text-base text-[#0F2926] placeholder:text-[#66807B] tabular-nums"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="appt-reason" className="block text-sm font-semibold text-[#0F2926]">
              {strings.reasonLabel}
            </label>
            <input
              id="appt-reason"
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder={strings.reasonPlaceholder}
              className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-[#C8DDD8] bg-[#F8FBFA] text-base text-[#0F2926] placeholder:text-[#66807B]"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[52px] px-6 py-3 rounded-xl bg-[#0D7A6F] hover:bg-[#0A645B] text-white text-base font-semibold transition-colors"
          >
            {strings.submitButton}
          </button>
        </form>

        {/* Saved Demo Appointments List */}
        <section className="lg:col-span-6 space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-[#0F2926]">
            {strings.savedTitle}
          </h2>

          {appointments.length === 0 ? (
            <div className="bg-white border border-[#D7E7E3] rounded-2xl p-8 text-center space-y-2.5">
              <CalendarClock className="w-10 h-10 text-[#0D7A6F] mx-auto" aria-hidden="true" />
              <h3 className="text-base sm:text-lg font-bold text-[#0F2926]">
                {strings.emptyTitle}
              </h3>
              <p className="text-sm sm:text-base text-[#355550]">{strings.emptyBody}</p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {appointments.map((appt) => (
                <article
                  key={appt.id}
                  className="bg-white border border-[#D7E7E3] rounded-2xl p-5 space-y-3"
                >
                  <div className="text-xs sm:text-sm text-[#47635E] flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-amber-900">
                      {strings.demoTag}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{strings.notConfirmedLabel}</span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0F2926]">
                    {appt.facilityName}
                  </h3>

                  <div className="text-sm sm:text-base text-[#1E3D38] space-y-1">
                    <p className="tabular-nums font-medium">
                      {appt.date} · {appt.timeSlot}
                    </p>
                    <p>
                      {appt.patientName}
                      {appt.phone ? ` · ${appt.phone}` : ''}
                    </p>
                    {appt.reason && (
                      <p className="text-[#355550]">{appt.reason}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#EBF2F0]">
                    {isSpeechSynthesisSupported() && (
                      <button
                        type="button"
                        onClick={() => handleSpeakAppointment(appt)}
                        className="min-h-[44px] px-4 py-2 rounded-xl border border-[#C8DDD8] bg-[#F8FBFA] hover:bg-[#EBF5F3] text-sm font-medium text-[#0F2926] flex items-center gap-1.5"
                      >
                        <Volume2 className="w-4 h-4 text-[#0D7A6F]" aria-hidden="true" />
                        <span>{strings.speakSummary}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onRemoveAppointment(appt.id)}
                      className="min-h-[44px] px-4 py-2 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-sm font-medium text-red-900 flex items-center gap-1.5"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                      <span>{strings.cancelRequest}</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
