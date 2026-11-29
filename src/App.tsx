import { useCallback, useEffect, useRef, useState } from 'react';
import {
  DemoAppointment,
  Language,
  MedicineReminder,
  PermissionType,
  TabId,
  TextScale,
} from './types/sehatsathi';
import { WelcomeScreen } from './components/WelcomeScreen';
import { TopNavigation } from './components/TopNavigation';
import { EmergencyBanner } from './components/EmergencyBanner';
import { VoiceAssistantTab } from './components/VoiceAssistantTab';
import { FacilitiesTab } from './components/FacilitiesTab';
import { AppointmentsTab } from './components/AppointmentsTab';
import { MedicinesTab } from './components/MedicinesTab';
import { PermissionModal } from './components/PermissionModal';
import { PrivacyModal } from './components/PrivacyModal';
import { TRANSLATIONS } from './data/translations';
import { speakText } from './utils/speech';

const STORAGE_KEYS = {
  language: 'sehatsathi_lang_v1',
  textScale: 'sehatsathi_text_scale_v1',
  appointments: 'sehatsathi_appointments_v1',
  reminders: 'sehatsathi_reminders_v1',
};

function loadJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>('assistant');

  const [language, setLanguage] = useState<Language>(() => {
    const saved = loadJsonStorage<string>(STORAGE_KEYS.language, 'en');
    return saved === 'te' || saved === 'hi' || saved === 'en' ? saved : 'en';
  });

  const [textScale, setTextScale] = useState<TextScale>(() => {
    const saved = loadJsonStorage<string>(STORAGE_KEYS.textScale, 'large');
    return saved === 'normal' || saved === 'large' || saved === 'xlarge'
      ? saved
      : 'large';
  });

  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [geminiAvailable, setGeminiAvailable] = useState(false);

  const [appointments, setAppointments] = useState<DemoAppointment[]>(() =>
    loadJsonStorage<DemoAppointment[]>(STORAGE_KEYS.appointments, [])
  );
  const [reminders, setReminders] = useState<MedicineReminder[]>(() =>
    loadJsonStorage<MedicineReminder[]>(STORAGE_KEYS.reminders, [])
  );

  const [preselectedFacilityId, setPreselectedFacilityId] = useState<string | null>(
    null
  );
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const [micConsentGranted, setMicConsentGranted] = useState(false);
  const [locationConsentGranted, setLocationConsentGranted] = useState(false);
  const [pendingPermission, setPendingPermission] = useState<PermissionType | null>(
    null
  );
  const pendingPermissionCallbackRef = useRef<(() => void) | null>(null);

  const [dueReminders, setDueReminders] = useState<MedicineReminder[]>([]);
  const notifiedMinuteRef = useRef<Record<string, string>>({});

  // Sync HTML attributes for accessibility text scale and language
  useEffect(() => {
    document.documentElement.dataset.textScale = textScale;
    try {
      window.localStorage.setItem(STORAGE_KEYS.textScale, JSON.stringify(textScale));
    } catch {
      // Ignore storage quota errors
    }
  }, [textScale]);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEYS.language, JSON.stringify(language));
    } catch {
      // Ignore storage quota errors
    }
  }, [language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.appointments,
        JSON.stringify(appointments)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [appointments]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.reminders, JSON.stringify(reminders));
    } catch {
      // Ignore storage quota errors
    }
  }, [reminders]);

  // Check optional backend Gemini availability silently (never required)
  useEffect(() => {
    let active = true;
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && data.geminiConfigured) {
          setGeminiAvailable(true);
        }
      })
      .catch(() => {
        // Static / frontend-only mode — silently keep rules-based assistant active
      });
    return () => {
      active = false;
    };
  }, []);

  // Check due medicine reminders while app tab is open
  useEffect(() => {
    const checkDue = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const currentHHMM = `${hh}:${mm}`;
      const todayKey = now.toISOString().split('T')[0];
      const minuteStamp = `${todayKey} ${currentHHMM}`;

      const newlyDue: MedicineReminder[] = [];
      for (const rem of reminders) {
        if (!rem.active) continue;
        if (rem.lastTakenDate === todayKey) continue;
        if (rem.time === currentHHMM && notifiedMinuteRef.current[rem.id] !== minuteStamp) {
          notifiedMinuteRef.current[rem.id] = minuteStamp;
          newlyDue.push(rem);
        }
      }

      if (newlyDue.length > 0) {
        setDueReminders((prev) => {
          const existingIds = new Set(prev.map((p) => p.id));
          return [...prev, ...newlyDue.filter((d) => !existingIds.has(d.id))];
        });

        if (voiceEnabled) {
          const prefix = TRANSLATIONS[language].medicines.dueBannerTitle;
          const names = newlyDue.map((d) => d.medicineName).join(', ');
          speakText(`${prefix}: ${names}`, language);
        }
      }
    };

    checkDue();
    const timer = window.setInterval(checkDue, 20000);
    return () => window.clearInterval(timer);
  }, [reminders, voiceEnabled, language]);

  const requestPermissionWithModal = useCallback(
    (type: PermissionType, onGranted: () => void) => {
      pendingPermissionCallbackRef.current = onGranted;
      setPendingPermission(type);
    },
    []
  );

  const handlePermissionConfirm = () => {
    const type = pendingPermission;
    const cb = pendingPermissionCallbackRef.current;
    pendingPermissionCallbackRef.current = null;
    setPendingPermission(null);

    if (type === 'microphone') {
      setMicConsentGranted(true);
    } else if (type === 'location') {
      setLocationConsentGranted(true);
    }
    cb?.();
  };

  const handlePermissionCancel = () => {
    pendingPermissionCallbackRef.current = null;
    setPendingPermission(null);
  };

  const handleBookDemoFacility = (facilityId: string) => {
    setPreselectedFacilityId(facilityId);
    setActiveTab('appointments');
  };

  const handleAddAppointment = (item: DemoAppointment) => {
    setAppointments((prev) => [item, ...prev]);
  };

  const handleRemoveAppointment = (id: string) => {
    setAppointments((prev) => prev.filter((a) => a.id !== id));
  };

  const handleAddReminder = (reminder: MedicineReminder) => {
    setReminders((prev) =>
      [...prev, reminder].sort((a, b) => a.time.localeCompare(b.time))
    );
  };

  const handleUpdateReminder = (updated: MedicineReminder) => {
    setReminders((prev) =>
      prev
        .map((r) => (r.id === updated.id ? updated : r))
        .sort((a, b) => a.time.localeCompare(b.time))
    );
  };

  const handleDeleteReminder = (id: string) => {
    setReminders((prev) => prev.filter((r) => r.id !== id));
    setDueReminders((prev) => prev.filter((r) => r.id !== id));
  };

  const handleToggleTakenToday = (id: string) => {
    const todayStr = new Date().toISOString().split('T')[0];
    setReminders((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              lastTakenDate: r.lastTakenDate === todayStr ? undefined : todayStr,
            }
          : r
      )
    );
    setDueReminders((prev) => prev.filter((r) => r.id !== id));
  };

  const handleClearAllData = () => {
    setAppointments([]);
    setReminders([]);
    setDueReminders([]);
    try {
      window.localStorage.removeItem(STORAGE_KEYS.appointments);
      window.localStorage.removeItem(STORAGE_KEYS.reminders);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <>
      {!hasStarted ? (
        <WelcomeScreen
          language={language}
          onSelectLanguage={setLanguage}
          textScale={textScale}
          onChangeTextScale={setTextScale}
          onStart={() => setHasStarted(true)}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />
      ) : (
        <div className="min-h-screen bg-[#F8FBFA] text-[#0F2926] flex flex-col">
          <TopNavigation
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            language={language}
            onSelectLanguage={setLanguage}
            textScale={textScale}
            onChangeTextScale={setTextScale}
            voiceEnabled={voiceEnabled}
            onToggleVoice={() => setVoiceEnabled((v) => !v)}
            onOpenPrivacy={() => setPrivacyOpen(true)}
            onBackToWelcome={() => setHasStarted(false)}
          />

          <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-12 space-y-6">
            <EmergencyBanner language={language} />

            {activeTab === 'assistant' && (
              <VoiceAssistantTab
                language={language}
                voiceEnabled={voiceEnabled}
                geminiAvailable={geminiAvailable}
                micConsentGranted={micConsentGranted}
                onRequestMicConsent={(cb) =>
                  requestPermissionWithModal('microphone', cb)
                }
                onNavigateTab={setActiveTab}
              />
            )}

            {activeTab === 'facilities' && (
              <FacilitiesTab
                language={language}
                locationConsentGranted={locationConsentGranted}
                onRequestLocationConsent={(cb) =>
                  requestPermissionWithModal('location', cb)
                }
                onBookDemoFacility={handleBookDemoFacility}
              />
            )}

            {activeTab === 'appointments' && (
              <AppointmentsTab
                language={language}
                appointments={appointments}
                preselectedFacilityId={preselectedFacilityId}
                onAddAppointment={handleAddAppointment}
                onRemoveAppointment={handleRemoveAppointment}
              />
            )}

            {activeTab === 'medicines' && (
              <MedicinesTab
                language={language}
                reminders={reminders}
                dueReminders={dueReminders}
                onDismissDue={(id) =>
                  setDueReminders((prev) => prev.filter((r) => r.id !== id))
                }
                onAddReminder={handleAddReminder}
                onUpdateReminder={handleUpdateReminder}
                onDeleteReminder={handleDeleteReminder}
                onToggleTakenToday={handleToggleTakenToday}
              />
            )}
          </main>
        </div>
      )}

      <PermissionModal
        type={pendingPermission}
        language={language}
        onConfirm={handlePermissionConfirm}
        onCancel={handlePermissionCancel}
      />

      <PrivacyModal
        open={privacyOpen}
        language={language}
        onClose={() => setPrivacyOpen(false)}
        onClearAllData={handleClearAllData}
      />
    </>
  );
}
