import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Eraser,
  HelpCircle,
  Loader2,
  Mic,
  MicOff,
  PhoneCall,
  RotateCcw,
  Send,
  Square,
  Volume2,
} from 'lucide-react';
import {
  ChatMessage,
  Language,
  RulesConversationState,
  TabId,
} from '../types/sehatsathi';
import { TRANSLATIONS } from '../data/translations';
import {
  buildEmergencyReply,
  isEmergencyQuery,
  runRulesGuidance,
} from '../utils/rulesEngine';
import {
  getBcp47Lang,
  getSpeechRecognitionCtor,
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
  speakText,
  SpeechRecognitionInstance,
  stopSpeaking,
} from '../utils/speech';

interface VoiceAssistantTabProps {
  language: Language;
  voiceEnabled: boolean;
  geminiAvailable: boolean;
  micConsentGranted: boolean;
  onRequestMicConsent: (onGranted: () => void) => void;
  onNavigateTab: (tab: TabId) => void;
}

export const VoiceAssistantTab: React.FC<VoiceAssistantTabProps> = ({
  language,
  voiceEnabled,
  geminiAvailable,
  micConsentGranted,
  onRequestMicConsent,
  onNavigateTab,
}) => {
  const strings = TRANSLATIONS[language].assistant;
  const emergencyStrings = TRANSLATIONS[language].emergency;

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'greeting-1',
      sender: 'assistant',
      text: TRANSLATIONS[language].assistant.greetingMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      disclaimer: TRANSLATIONS[language].assistant.disclaimerNote,
      source: 'rules',
    },
  ]);
  const [draftText, setDraftText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [rulesState, setRulesState] = useState<RulesConversationState>({
    pendingTopic: null,
  });

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const speechSupported = isSpeechRecognitionSupported();
  const ttsSupported = isSpeechSynthesisSupported();

  // Keep initial greeting synced when user switches language before starting conversation
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'greeting-1') {
        return [
          {
            ...prev[0],
            text: TRANSLATIONS[language].assistant.greetingMessage,
            disclaimer: TRANSLATIONS[language].assistant.disclaimerNote,
          },
        ];
      }
      return prev;
    });
  }, [language]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, isProcessing]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
      stopSpeaking();
    };
  }, []);

  const playVoice = (text: string) => {
    if (!ttsSupported) return;
    speakText(
      text,
      language,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  const startRecognitionNow = () => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setVoiceError(strings.micUnsupported);
      return;
    }

    setVoiceError(null);
    stopSpeaking();

    try {
      const recognition = new Ctor();
      recognition.lang = getBcp47Lang(language);
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      const baseText = draftText.trim();

      recognition.onresult = (event) => {
        let transcript = '';
        for (let i = 0; i < event.results.length; i += 1) {
          transcript += event.results[i][0].transcript;
        }
        const combined = baseText ? `${baseText} ${transcript.trim()}` : transcript.trim();
        setDraftText(combined);
      };

      recognition.onerror = (event) => {
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setVoiceError(strings.micDeniedError);
        } else if (event.error !== 'aborted') {
          setVoiceError(strings.micGenericError);
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
        recognitionRef.current = null;
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
    } catch {
      setVoiceError(strings.micGenericError);
      setIsListening(false);
    }
  };

  const handleMicToggle = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    if (!speechSupported) {
      setVoiceError(strings.micUnsupported);
      return;
    }

    if (!micConsentGranted) {
      onRequestMicConsent(() => {
        startRecognitionNow();
      });
      return;
    }

    startRecognitionNow();
  };

  const submitMessage = async (rawMessage: string) => {
    const trimmed = rawMessage.trim();
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    }

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed || '...',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setDraftText('');
    setVoiceError(null);

    // Immediate emergency check first — never delay emergency care.
    if (isEmergencyQuery(trimmed)) {
      const emergencyRes = buildEmergencyReply(language);
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: emergencyRes.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        intent: 'emergency',
        isEmergency: true,
        disclaimer: emergencyRes.disclaimer,
        source: 'rules',
      };
      setRulesState({ pendingTopic: null });
      setMessages((prev) => [...prev, botMsg]);
      if (voiceEnabled) playVoice(botMsg.text);
      return;
    }

    setIsProcessing(true);

    // Try optional Gemini backend only when configured and query is non-empty
    if (geminiAvailable && trimmed.length >= 2) {
      try {
        const resp = await fetch('/api/assistant', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: trimmed,
            language,
            history: messages.slice(-4).map((m) => ({ sender: m.sender, text: m.text })),
          }),
        });

        if (resp.ok) {
          const data = await resp.json();
          if (data.configured && data.reply) {
            const actionLink =
              data.intent === 'facility'
                ? { label: TRANSLATIONS[language].nav.facilities, targetTab: 'facilities' as TabId }
                : data.intent === 'appointment'
                  ? { label: TRANSLATIONS[language].nav.appointments, targetTab: 'appointments' as TabId }
                  : data.intent === 'medicine'
                    ? { label: TRANSLATIONS[language].nav.medicines, targetTab: 'medicines' as TabId }
                    : undefined;

            const botMsg: ChatMessage = {
              id: `bot-${Date.now()}`,
              sender: 'assistant',
              text: data.reply,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              intent: data.intent,
              isEmergency: Boolean(data.isEmergency),
              quickReplies: Array.isArray(data.quickReplies) ? data.quickReplies : [],
              actionLink,
              disclaimer: strings.disclaimerNote,
              source: 'gemini',
            };
            setMessages((prev) => [...prev, botMsg]);
            setIsProcessing(false);
            if (voiceEnabled) playVoice(botMsg.text);
            return;
          }
        }
      } catch {
        // Fall through cleanly to rules-based fallback
      }
    }

    // Rules-based fallback (works offline and without API keys)
    const guidance = runRulesGuidance(trimmed, language, rulesState);
    setRulesState(guidance.nextState);
    const botMsg: ChatMessage = {
      id: `bot-${Date.now()}`,
      sender: 'assistant',
      text: guidance.reply,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      intent: guidance.intent,
      isEmergency: guidance.isEmergency,
      quickReplies: guidance.quickReplies,
      actionLink: guidance.actionLink,
      disclaimer: guidance.disclaimer,
      source: 'rules',
    };
    setMessages((prev) => [...prev, botMsg]);
    setIsProcessing(false);
    if (voiceEnabled) playVoice(botMsg.text);
  };

  const handleResetChat = () => {
    stopSpeaking();
    setIsSpeaking(false);
    setRulesState({ pendingTopic: null });
    setMessages([
      {
        id: `greeting-${Date.now()}`,
        sender: 'assistant',
        text: strings.greetingMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        disclaimer: strings.disclaimerNote,
        source: 'rules',
      },
    ]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Main Voice & Text Assistant Panel */}
      <div className="lg:col-span-7 space-y-5">
        <div className="bg-white border border-[#D7E7E3] rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-xl sm:text-2xl font-bold text-[#0F2926]">
                {strings.title}
              </h1>
              <p className="text-sm sm:text-base text-[#355550]">{strings.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={handleResetChat}
              className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D7E7E3] hover:bg-[#F2F8F7] text-xs sm:text-sm font-medium text-[#1E3D38] flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4 text-[#0D7A6F]" aria-hidden="true" />
              <span>{strings.clearChat}</span>
            </button>
          </div>

          {/* Voice Input Control + Unsupported / Error Feedback */}
          <div className="space-y-3">
            {!speechSupported ? (
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-sm sm:text-base flex items-start gap-3">
                <MicOff className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{strings.micUnsupported}</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleMicToggle}
                className={`w-full min-h-[60px] px-6 py-3.5 rounded-2xl text-base sm:text-lg font-semibold flex items-center justify-center gap-3 transition-all ${
                  isListening
                    ? 'bg-red-700 hover:bg-red-800 text-white shadow-sm'
                    : 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm'
                }`}
              >
                {isListening ? (
                  <>
                    <Square className="w-5 h-5 fill-current shrink-0" aria-hidden="true" />
                    <span>{strings.micStop} · {strings.micListening}</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-6 h-6 shrink-0" aria-hidden="true" />
                    <span>{strings.micStart}</span>
                  </>
                )}
              </button>
            )}

            {voiceError && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-sm"
              >
                {voiceError}
              </div>
            )}
          </div>

          {/* Editable Recognized Speech / Text Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitMessage(draftText);
            }}
            className="space-y-3"
          >
            <label
              htmlFor="assistant-input"
              className="block text-sm font-semibold text-[#0F2926]"
            >
              {strings.inputLabel}
            </label>
            <textarea
              id="assistant-input"
              rows={3}
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              placeholder={strings.inputPlaceholder}
              className="w-full rounded-xl border border-[#C8DDD8] bg-[#F8FBFA] focus:bg-white px-4 py-3 text-base text-[#0F2926] placeholder:text-[#66807B] resize-y min-h-[96px]"
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-[#47635E]">{strings.editableHint}</p>
              <div className="flex items-center gap-2 ml-auto">
                {draftText.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setDraftText('')}
                    className="min-h-[44px] px-4 py-2 rounded-xl border border-[#C8DDD8] bg-white hover:bg-[#F2F8F7] text-sm font-medium text-[#355550] flex items-center gap-1.5"
                  >
                    <Eraser className="w-4 h-4" aria-hidden="true" />
                    <span>{strings.clearButton}</span>
                  </button>
                )}
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#0D7A6F] hover:bg-[#0A645B] disabled:opacity-60 text-white text-base font-semibold flex items-center gap-2 transition-colors"
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{strings.sendButton}</span>
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Conversation History */}
        <div className="space-y-4" aria-live="polite">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <article
                key={msg.id}
                className={`rounded-2xl p-5 border ${
                  isUser
                    ? 'bg-[#EBF5F3] border-[#CBE3DD] ml-4 sm:ml-10'
                    : msg.isEmergency
                      ? 'bg-red-50 border-red-300'
                      : 'bg-white border-[#D7E7E3]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2 text-xs text-[#47635E]">
                  <span className="font-semibold text-[#0F2926]">
                    {isUser ? 'You' : 'SehatSathi'}
                  </span>
                  <span className="tabular-nums">{msg.timestamp}</span>
                </div>

                {msg.isEmergency && (
                  <div className="flex items-center gap-2 text-red-900 font-bold text-sm mb-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{emergencyStrings.title}</span>
                  </div>
                )}

                <p className="text-base sm:text-lg text-[#0F2926] leading-relaxed whitespace-pre-line">
                  {msg.text}
                </p>

                {msg.isEmergency && (
                  <div className="mt-4">
                    <a
                      href="tel:112"
                      className="inline-flex min-h-[48px] px-5 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white font-semibold items-center gap-2"
                    >
                      <PhoneCall className="w-4 h-4" aria-hidden="true" />
                      <span>{emergencyStrings.callAction}</span>
                    </a>
                  </div>
                )}

                {!isUser && (
                  <div className="mt-4 pt-3 border-t border-[#E2ECE9] space-y-3">
                    {msg.quickReplies && msg.quickReplies.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {msg.quickReplies.map((replyOpt) => (
                          <button
                            key={replyOpt}
                            type="button"
                            onClick={() => submitMessage(replyOpt)}
                            className="min-h-[44px] px-4 py-2 rounded-xl border border-[#0D7A6F] bg-teal-50/70 hover:bg-teal-100 text-[#0A5A52] text-sm font-medium transition-colors text-left"
                          >
                            {replyOpt}
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        {ttsSupported && (
                          <button
                            type="button"
                            onClick={() =>
                              isSpeaking ? (stopSpeaking(), setIsSpeaking(false)) : playVoice(msg.text)
                            }
                            className="min-h-[44px] px-4 py-2 rounded-xl border border-[#C8DDD8] bg-[#F8FBFA] hover:bg-[#EBF5F3] text-sm font-medium text-[#0F2926] flex items-center gap-2 transition-colors"
                          >
                            <Volume2 className="w-4 h-4 text-[#0D7A6F]" aria-hidden="true" />
                            <span>
                              {isSpeaking ? strings.stopSpeakingButton : strings.replayButton}
                            </span>
                          </button>
                        )}

                        {msg.actionLink && (
                          <button
                            type="button"
                            onClick={() => onNavigateTab(msg.actionLink!.targetTab)}
                            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0D7A6F] hover:bg-[#0A645B] text-white text-sm font-semibold flex items-center gap-2 transition-colors"
                          >
                            <span>{msg.actionLink.label}</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>

                    {msg.disclaimer && (
                      <p className="text-xs text-[#47635E]">{msg.disclaimer}</p>
                    )}
                  </div>
                )}
              </article>
            );
          })}

          {isProcessing && (
            <div className="rounded-2xl p-5 border border-[#D7E7E3] bg-white flex items-center gap-3 text-[#355550]">
              <Loader2 className="w-5 h-5 animate-spin text-[#0D7A6F]" aria-hidden="true" />
              <span className="text-base">{strings.thinkingLabel}</span>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>
      </div>

      {/* Right Column: Common Requests & Helpful Tips (Desktop 5-col / Mobile stacked) */}
      <aside className="lg:col-span-5 space-y-5">
        <div className="bg-white border border-[#D7E7E3] rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-[#0F2926]">
              {strings.quickPromptsTitle}
            </h2>
            <span className="text-xs text-[#47635E]">
              {geminiAvailable ? strings.geminiModeNote : strings.rulesModeNote}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {strings.quickPrompts.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => submitMessage(item.query)}
                className="min-h-[48px] px-4 py-3 rounded-xl border border-[#D7E7E3] bg-[#F8FBFA] hover:bg-[#EBF5F3] hover:border-[#0D7A6F] text-left text-sm sm:text-base font-medium text-[#0F2926] flex items-center justify-between gap-3 transition-colors"
              >
                <span>{item.label}</span>
                <ArrowRight className="w-4 h-4 text-[#0D7A6F] shrink-0" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#F2F8F7] border border-[#D7E7E3] rounded-2xl p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2 text-[#0F2926]">
            <HelpCircle className="w-5 h-5 text-[#0D7A6F]" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-bold">{strings.tipsTitle}</h2>
          </div>
          <ul className="space-y-2.5 text-sm sm:text-base text-[#1E3D38] leading-relaxed">
            {strings.tipsList.map((tip) => (
              <li key={tip} className="pb-2 border-b border-[#D7E7E3] last:border-b-0 last:pb-0">
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
};
