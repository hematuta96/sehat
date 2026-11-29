export type Language = 'en' | 'te' | 'hi';

export type TextScale = 'normal' | 'large' | 'xlarge';

export type TabId = 'assistant' | 'facilities' | 'appointments' | 'medicines';

export type GuidanceIntent =
  | 'emergency'
  | 'facility'
  | 'appointment'
  | 'medicine'
  | 'health_info'
  | 'unclear';

export interface QuickActionLink {
  label: string;
  targetTab: TabId;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  intent?: GuidanceIntent;
  isEmergency?: boolean;
  quickReplies?: string[];
  actionLink?: QuickActionLink;
  disclaimer?: string;
  source?: 'rules' | 'gemini';
}

export interface RulesConversationState {
  pendingTopic:
    | null
    | 'fever'
    | 'cough'
    | 'stomach'
    | 'headache'
    | 'bp_sugar'
    | 'general';
}

export type FacilityCategory = 'phc' | 'hospital' | 'clinic' | 'pharmacy';

export interface SampleFacility {
  id: string;
  category: FacilityCategory;
  isSample: true;
  name: Record<Language, string>;
  typeLabel: Record<Language, string>;
  area: Record<Language, string>;
  address: Record<Language, string>;
  hours: Record<Language, string>;
  phone: string;
  services: Record<Language, string[]>;
  keywords: string[];
}

export interface DemoAppointment {
  id: string;
  facilityId: string;
  facilityName: string;
  date: string;
  timeSlot: string;
  patientName: string;
  phone: string;
  reason: string;
  createdAt: string;
  isDemo: true;
}

export interface MedicineReminder {
  id: string;
  medicineName: string;
  time: string;
  instructions: string;
  active: boolean;
  lastTakenDate?: string;
  createdAt: string;
}

export type PermissionType = 'microphone' | 'location';
