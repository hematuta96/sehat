import React from 'react';
import { MapPin, Mic } from 'lucide-react';
import { Language, PermissionType } from '../types/sehatsathi';
import { TRANSLATIONS } from '../data/translations';

interface PermissionModalProps {
  type: PermissionType | null;
  language: Language;
  onConfirm: () => void;
  onCancel: () => void;
}

export const PermissionModal: React.FC<PermissionModalProps> = ({
  type,
  language,
  onConfirm,
  onCancel,
}) => {
  if (!type) return null;

  const strings = TRANSLATIONS[language].permissions;
  const isMic = type === 'microphone';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="permission-dialog-title"
    >
      <div className="bg-white border border-[#D7E7E3] rounded-2xl max-w-md w-full p-6 space-y-5 shadow-xl">
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-200 text-[#0D7A6F] flex items-center justify-center shrink-0">
            {isMic ? (
              <Mic className="w-6 h-6" aria-hidden="true" />
            ) : (
              <MapPin className="w-6 h-6" aria-hidden="true" />
            )}
          </div>
          <div className="space-y-1.5">
            <h2
              id="permission-dialog-title"
              className="text-lg font-bold text-[#0F2926]"
            >
              {isMic ? strings.micTitle : strings.locationTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#355550] leading-relaxed">
              {isMic ? strings.micBody : strings.locationBody}
            </p>
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[48px] px-5 py-2.5 rounded-xl border border-[#C8DDD8] bg-white hover:bg-[#F2F8F7] text-[#1E3D38] text-base font-medium transition-colors"
          >
            {strings.cancelButton}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#0D7A6F] hover:bg-[#0A645B] text-white text-base font-semibold transition-colors"
          >
            {strings.allowButton}
          </button>
        </div>
      </div>
    </div>
  );
};
