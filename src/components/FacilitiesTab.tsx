import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Building2,
  CalendarPlus,
  CheckCircle2,
  Clock,
  Info,
  Loader2,
  MapPin,
  Phone,
  Search,
} from 'lucide-react';
import { FacilityCategory, Language, SampleFacility } from '../types/sehatsathi';
import { SAMPLE_FACILITIES } from '../data/sampleFacilities';
import { TRANSLATIONS } from '../data/translations';

interface FacilitiesTabProps {
  language: Language;
  locationConsentGranted?: boolean;
  onRequestLocationConsent?: (onGranted: () => void) => void;
  onBookDemoFacility: (facilityId: string) => void;
}

export const FacilitiesTab: React.FC<FacilitiesTabProps> = ({
  language,
  onBookDemoFacility,
}) => {
  const strings = TRANSLATIONS[language].facilities;

  const [areaQuery, setAreaQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | FacilityCategory>('all');
  const [isLocating, setIsLocating] = useState(false);
  const [locationStatus, setLocationStatus] = useState<'success' | 'error' | null>(null);
  const [locationCoords, setLocationCoords] = useState<{ lat: string; lon: string } | null>(
    null
  );
  const [locationErrorType, setLocationErrorType] = useState<'denied' | 'unavailable' | null>(
    null
  );
  const areaInputRef = useRef<HTMLInputElement | null>(null);

  const handleUseLocationClick = () => {
    setLocationStatus(null);
    setLocationCoords(null);
    setLocationErrorType(null);

    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLocationStatus('error');
      setLocationErrorType('unavailable');
      areaInputRef.current?.focus();
      return;
    }

    setIsLocating(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setIsLocating(false);
        const rawLat = position?.coords?.latitude;
        const rawLon = position?.coords?.longitude;

        if (typeof rawLat === 'number' && Number.isFinite(rawLat) && typeof rawLon === 'number' && Number.isFinite(rawLon)) {
          setLocationStatus('success');
          setLocationCoords({
            lat: rawLat.toFixed(5),
            lon: rawLon.toFixed(5),
          });
          setLocationErrorType(null);
        } else {
          setLocationStatus('error');
          setLocationErrorType('unavailable');
          areaInputRef.current?.focus();
        }
      },
      (err) => {
        setIsLocating(false);
        setLocationStatus('error');
        setLocationCoords(null);
        setLocationErrorType(err.code === err.PERMISSION_DENIED ? 'denied' : 'unavailable');
        areaInputRef.current?.focus();
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
    );
  };

  const filteredFacilities: SampleFacility[] = useMemo(() => {
    const q = areaQuery.trim().toLowerCase();
    return SAMPLE_FACILITIES.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        item.name[language],
        item.name.en,
        item.area[language],
        item.area.en,
        item.address[language],
        ...item.services[language],
        ...item.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [areaQuery, categoryFilter, language]);

  const filterButtons: { id: 'all' | FacilityCategory; label: string }[] = [
    { id: 'all', label: strings.filterAll },
    { id: 'phc', label: strings.filterPhc },
    { id: 'hospital', label: strings.filterHospital },
    { id: 'pharmacy', label: strings.filterPharmacy },
  ];

  return (
    <div className="space-y-6">
      {/* Clear Sample / Demo Notice */}
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 flex items-start gap-3.5">
        <Info className="w-6 h-6 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <h1 className="text-lg sm:text-xl font-bold text-amber-950">
            {strings.sampleNoticeTitle}
          </h1>
          <p className="text-sm sm:text-base text-amber-900 leading-relaxed">
            {strings.sampleNoticeBody}
          </p>
        </div>
      </div>

      {/* Area Search & Location Bar */}
      <div className="bg-white border border-[#D7E7E3] rounded-2xl p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          <div className="md:col-span-7 space-y-1.5">
            <label
              htmlFor="facility-area-input"
              className="block text-sm font-semibold text-[#0F2926]"
            >
              {strings.areaLabel}
            </label>
            <div className="relative">
              <Search
                className="w-5 h-5 text-[#47635E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={areaInputRef}
                id="facility-area-input"
                type="text"
                value={areaQuery}
                onChange={(e) => setAreaQuery(e.target.value)}
                placeholder={strings.areaPlaceholder}
                className="w-full min-h-[48px] pl-11 pr-4 py-2.5 rounded-xl border border-[#C8DDD8] bg-[#F8FBFA] focus:bg-white text-base text-[#0F2926] placeholder:text-[#66807B]"
              />
            </div>
          </div>

          <div className="md:col-span-5 flex flex-wrap sm:flex-nowrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleUseLocationClick}
              disabled={isLocating}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-[#0D7A6F] bg-white hover:bg-[#EBF5F3] disabled:opacity-60 text-[#0D7A6F] text-sm sm:text-base font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              {isLocating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                  <span>{strings.locatingLabel}</span>
                </>
              ) : (
                <>
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{strings.useLocationButton}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {locationStatus === 'success' && locationCoords && (
          <div
            role="status"
            className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-sm sm:text-base text-emerald-950 flex items-start gap-2.5"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <p>{strings.locationSuccessNote}</p>
              <p className="font-semibold tabular-nums">
                {strings.locationCoordsLabel}: {locationCoords.lat}, {locationCoords.lon}
              </p>
            </div>
          </div>
        )}

        {locationStatus === 'error' && (
          <div
            role="alert"
            className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-sm sm:text-base text-amber-950 flex items-start gap-2.5"
          >
            <AlertCircle className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              {locationErrorType === 'denied'
                ? strings.locationDeniedNote
                : strings.locationUnavailableNote}
            </span>
          </div>
        )}

        {/* Category Segmented Filters */}
        <div className="flex flex-wrap items-center gap-2 pt-1" role="group" aria-label={strings.title}>
          {filterButtons.map((btn) => {
            const active = categoryFilter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setCategoryFilter(btn.id)}
                aria-pressed={active}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#0D7A6F] text-white'
                    : 'bg-[#F2F8F7] text-[#355550] hover:bg-[#E2ECE9]'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty State or Facility Cards */}
      {filteredFacilities.length === 0 ? (
        <div className="bg-white border border-[#D7E7E3] rounded-2xl p-8 text-center space-y-3">
          <Building2 className="w-10 h-10 text-[#0D7A6F] mx-auto" aria-hidden="true" />
          <h2 className="text-lg font-bold text-[#0F2926]">{strings.emptyTitle}</h2>
          <p className="text-sm sm:text-base text-[#355550]">{strings.emptyBody}</p>
          <button
            type="button"
            onClick={() => {
              setAreaQuery('');
              setCategoryFilter('all');
            }}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0D7A6F] hover:bg-[#0A645B] text-white text-sm font-semibold transition-colors"
          >
            {strings.resetFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredFacilities.map((facility) => (
            <article
              key={facility.id}
              className="bg-white border border-[#D7E7E3] rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-[#47635E]">
                  <span className="font-semibold text-[#0D7A6F]">
                    {facility.typeLabel[language]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{facility.area[language]}</span>
                </div>

                <h2 className="text-lg sm:text-xl font-bold text-[#0F2926]">
                  {facility.name[language]}
                </h2>

                <div className="space-y-2 text-sm sm:text-base text-[#1E3D38]">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#0D7A6F] shrink-0 mt-1" aria-hidden="true" />
                    <span>{facility.address[language]}</span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#0D7A6F] shrink-0 mt-1" aria-hidden="true" />
                    <span>{facility.hours[language]}</span>
                  </p>
                  <p className="flex items-start gap-2.5 tabular-nums">
                    <Phone className="w-4 h-4 text-[#0D7A6F] shrink-0 mt-1" aria-hidden="true" />
                    <span>{facility.phone}</span>
                  </p>
                </div>

                <div className="pt-2 border-t border-[#EBF2F0]">
                  <p className="text-xs font-semibold text-[#47635E] mb-1">
                    {strings.servicesLabel}
                  </p>
                  <p className="text-sm text-[#1E3D38]">
                    {facility.services[language].join(' · ')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onBookDemoFacility(facility.id)}
                className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#0D7A6F] hover:bg-[#0A645B] text-white text-sm sm:text-base font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <CalendarPlus className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{strings.requestDemoBtn}</span>
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
