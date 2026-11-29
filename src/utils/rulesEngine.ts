import {
  GuidanceIntent,
  Language,
  QuickActionLink,
  RulesConversationState,
} from '../types/sehatsathi';
import { TRANSLATIONS } from '../data/translations';

export interface GuidanceResult {
  reply: string;
  intent: GuidanceIntent;
  isEmergency: boolean;
  quickReplies?: string[];
  actionLink?: QuickActionLink;
  disclaimer: string;
  nextState: RulesConversationState;
  source: 'rules' | 'gemini';
}

const EMERGENCY_PATTERNS: RegExp[] = [
  // English
  /\bchest\s*pain\b/i,
  /\bheart\s*attack\b/i,
  /\bcan'?t\s*breathe\b/i,
  /\bcannot\s*breathe\b/i,
  /\bdifficulty\s*breathing\b/i,
  /\btrouble\s*breathing\b/i,
  /\bshortness\s*of\s*breath\b/i,
  /\bbreathless\b/i,
  /\bunconscious\b/i,
  /\bfainted\b/i,
  /\bnot\s*waking\s*up\b/i,
  /\bstroke\b/i,
  /\bface\s*droop/i,
  /\bslurred\s*speech\b/i,
  /\bheavy\s*bleeding\b/i,
  /\bsevere\s*bleeding\b/i,
  /\bseizure\b/i,
  /\bfits\b/i,
  /\bpoison/i,
  /\bsnake\s*bite\b/i,
  // Telugu (Unicode + transliteration)
  /ఛాతి\s*నొప్పి|గుండె\s*నొప్పి|శ్వాస|ఊపిరి|స్పృహ\s*కోల్పో|పక్షవాతం|తీవ్రమైన\s*రక్తస్రావం|పాము\s*కాటు|విషం/,
  /\bchati\s*noppi\b|\bgunde\s*noppi\b|\bshvasa\b|\boopiri\b|\bpakshavatam\b/i,
  // Hindi (Unicode + transliteration)
  /सीने\s*में\s*दर्द|छाती\s*में\s*दर्द|दिल\s*का\s*दौरा|सांस\s*लेने|साँस|दम\s*घुट|बेहोश|बेहोशी|लकवा|पक्षाघात|तेज़\s*खून|जहर|ज़हर|सांप\s*ने\s*काटा/,
  /\bseene\s*mein\s*dard\b|\bchhati\s*mein\s*dard\b|\bsaans\b|\bbehosh\b|\blakwa\b/i,
];

export function isEmergencyQuery(text: string): boolean {
  const normalized = text.trim();
  if (!normalized) return false;
  return EMERGENCY_PATTERNS.some((pattern) => pattern.test(normalized));
}

export function buildEmergencyReply(language: Language): GuidanceResult {
  const strings = TRANSLATIONS[language];
  const messages: Record<Language, string> = {
    en: 'This sounds urgent. Do not wait—seek emergency medical care right away. In India, call 112 immediately or go to the nearest emergency hospital.',
    te: 'ఇది అత్యవసర పరిస్థితిలా ఉంది. ఆలస్యం చేయకండి—వెంటనే అత్యవసర వైద్య సహాయం తీసుకోండి. భారతదేశంలో వెంటనే 112 కు కాల్ చేయండి లేదా దగ్గరలోని అత్యవసర ఆసుపత్రికి వెళ్లండి.',
    hi: 'यह गंभीर और आपातकालीन स्थिति लग रही है। इंतज़ार न करें—तुरंत आपातकालीन चिकित्सा मदद लें। भारत में अभी 112 पर कॉल करें या नजदीकी आपातकालीन अस्पताल जाएं।',
  };

  return {
    reply: messages[language],
    intent: 'emergency',
    isEmergency: true,
    disclaimer: strings.assistant.disclaimerNote,
    nextState: { pendingTopic: null },
    source: 'rules',
  };
}

function matchesAny(text: string, patterns: RegExp[]): boolean {
  return patterns.some((p) => p.test(text));
}

export function runRulesGuidance(
  rawInput: string,
  language: Language,
  prevState: RulesConversationState
): GuidanceResult {
  const text = rawInput.trim();
  const strings = TRANSLATIONS[language];

  // 1. Always prioritize emergency red flags immediately without extra questions.
  if (isEmergencyQuery(text)) {
    return buildEmergencyReply(language);
  }

  // 2. Unclear or too-short input
  if (text.length < 2 || /^[\s.,!?0-9-]+$/.test(text)) {
    const unclearMsg: Record<Language, string> = {
      en: 'I did not catch your request clearly. Could you please repeat it or type a few words about what you need?',
      te: 'మీ మాట స్పష్టంగా అర్థం కాలేదు. దయచేసి మళ్లీ చెప్పండి లేదా మీకు ఏ సహాయం కావాలో కొన్ని పదాల్లో టైప్ చేయండి.',
      hi: 'आपकी बात साफ समझ नहीं आई। कृपया फिर से बोलें या अपनी समस्या के बारे में कुछ शब्द लिखें।',
    };
    return {
      reply: unclearMsg[language],
      intent: 'unclear',
      isEmergency: false,
      quickReplies: strings.assistant.quickPrompts.slice(0, 4).map((q) => q.query),
      disclaimer: strings.assistant.disclaimerNote,
      nextState: { pendingTopic: null },
      source: 'rules',
    };
  }

  // 3. Handle follow-up answers if a single-question flow is active
  if (prevState.pendingTopic) {
    const lower = text.toLowerCase();

    if (prevState.pendingTopic === 'fever') {
      const longFever = matchesAny(lower, [
        /3|three|4|5|more|week|days|రోజులు|మూడు|ఎక్కువ|दिन|तीन|ज्यादा/i,
      ]);
      const replies: Record<Language, string> = {
        en: longFever
          ? 'Since the fever has lasted more than 2–3 days, please visit a nearby Primary Health Centre or doctor for a checkup. Meanwhile, drink plenty of clean water or ORS and rest.'
          : 'For a recent mild fever, rest well, drink plenty of clean water or ORS, and wear light clothes. If the fever crosses 2–3 days or gets high, please visit a health centre.',
        te: longFever
          ? 'జ్వరం 2–3 రోజుల కంటే ఎక్కువగా ఉంటే దయచేసి దగ్గరలోని ప్రాథమిక ఆరోగ్య కేంద్రం లేదా డాక్టర్‌ను సంప్రదించండి. ఈలోగా శుభ్రమైన నీరు లేదా ORS తాగి విశ్రాంతి తీసుకోండి.'
          : 'ఇప్పుడే మొదలైన సాధారణ జ్వరానికి విశ్రాంతి తీసుకోండి, శుభ్రమైన నీరు లేదా ORS ఎక్కువగా తాగండి. 2–3 రోజుల్లో తగ్గకపోతే ఆరోగ్య కేంద్రానికి వెళ్లండి.',
        hi: longFever
          ? 'अगर बुखार 2–3 दिन से ज्यादा समय से है, तो कृपया नजदीकी प्राथमिक स्वास्थ्य केंद्र या डॉक्टर से जांच कराएं। तब तक साफ पानी या ORS पिएं और आराम करें।'
          : 'ताज़ा हल्के बुखार में आराम करें, साफ पानी या ORS खूब पिएं और हल्के कपड़े पहनें। अगर बुखार 2–3 दिन में कम न हो या तेज हो, तो स्वास्थ्य केंद्र जाएं।',
      };
      return {
        reply: replies[language],
        intent: 'health_info',
        isEmergency: false,
        actionLink: { label: strings.nav.facilities, targetTab: 'facilities' },
        disclaimer: strings.assistant.disclaimerNote,
        nextState: { pendingTopic: null },
        source: 'rules',
      };
    }

    if (prevState.pendingTopic === 'cough') {
      const hasBreathingOrHighFever = matchesAny(lower, [
        /breath|wheez|severe|yes|high|శ్వాస|తీవ్ర|అవును|ज्यादा|सांस|हाँ|हां/i,
      ]);
      if (hasBreathingOrHighFever && matchesAny(lower, [/breath|శ్వాస|सांस/i])) {
        return buildEmergencyReply(language);
      }
      const replies: Record<Language, string> = {
        en: 'Keep yourself hydrated with warm water, try gentle steam inhalation, and rest. If cough lasts over a week or you feel breathless, please visit a doctor or health centre right away.',
        te: 'గోరువెచ్చని నీరు తరచుగా తాగండి, ఆవిరి పట్టండి మరియు విశ్రాంతి తీసుకోండి. దగ్గు వారం రోజులకు మించి ఉంటే లేదా శ్వాస ఇబ్బంది అనిపిస్తే వెంటనే డాక్టర్‌ను కలవండి.',
        hi: 'गुनगुना पानी पिएं, भाप लें और आराम करें। अगर खांसी एक हफ्ते से ज्यादा रहे या सांस लेने में दिक्कत महसूस हो, तो तुरंत डॉक्टर या स्वास्थ्य केंद्र जाएं।',
      };
      return {
        reply: replies[language],
        intent: 'health_info',
        isEmergency: false,
        actionLink: { label: strings.nav.facilities, targetTab: 'facilities' },
        disclaimer: strings.assistant.disclaimerNote,
        nextState: { pendingTopic: null },
        source: 'rules',
      };
    }

    if (prevState.pendingTopic === 'stomach') {
      const cannotKeepWater = matchesAny(lower, [
        /no|cannot|can't|vomit|not able|కాదు|వాంతులు|లేదు|नहीं|उल्टी/i,
      ]);
      const replies: Record<Language, string> = {
        en: cannotKeepWater
          ? 'If you cannot keep water down due to repeated vomiting, please visit a clinic or health centre today to prevent dehydration.'
          : 'Take small, frequent sips of ORS (Oral Rehydration Solution) or clean boiled water, and eat soft foods like rice porridge. Visit a health centre if pain is severe or lasts over 2 days.',
        te: cannotKeepWater
          ? 'వాంతుల వల్ల నీరు కూడా తాగలేకపోతే, డీహైడ్రేషన్ రాకుండా ఉండేందుకు దయచేసి ఈరోజే ఆరోగ్య కేంద్రానికి వెళ్లండి.'
          : 'కొద్దికొద్దిగా ORS లేదా కాచి చల్లార్చిన నీరు తరచుగా తాగండి, మృదువైన ఆహారం తీసుకోండి. నొప్పి ఎక్కువగా ఉంటే లేదా 2 రోజులు దాటితే డాక్టర్‌ను కలవండి.',
        hi: cannotKeepWater
          ? 'अगर बार-बार उल्टी के कारण पानी भी नहीं रुक रहा है, तो शरीर में पानी की कमी से बचने के लिए आज ही स्वास्थ्य केंद्र या डॉक्टर के पास जाएं।'
          : 'थोड़ी-थोड़ी देर में ORS या साफ उबला पानी पिएं और हल्का सादा खाना लें। अगर दर्द तेज हो या 2 दिन से ज्यादा रहे, तो स्वास्थ्य केंद्र जाएं।',
      };
      return {
        reply: replies[language],
        intent: 'health_info',
        isEmergency: false,
        actionLink: { label: strings.nav.facilities, targetTab: 'facilities' },
        disclaimer: strings.assistant.disclaimerNote,
        nextState: { pendingTopic: null },
        source: 'rules',
      };
    }

    if (prevState.pendingTopic === 'headache') {
      const suddenSevere = matchesAny(lower, [
        /sudden|weak|speech|slur|blur|yes|హఠాత్తు|బలహీన|అవును|अचानक|कमजोरी|हाँ|हां/i,
      ]);
      if (suddenSevere) {
        return buildEmergencyReply(language);
      }
      const replies: Record<Language, string> = {
        en: 'Rest in a quiet, shaded place and drink water, as heat or dehydration often triggers headaches. Getting your blood pressure checked at a nearby health centre is also a good step.',
        te: 'నీడలో ప్రశాంతంగా విశ్రాంతి తీసుకుని నీరు తాగండి. దగ్గరలోని ఆరోగ్య కేంద్రంలో మీ రక్తపోటు (BP) పరీక్ష చేయించుకోవడం మంచిది.',
        hi: 'छांव और शांत जगह में आराम करें और पानी पिएं। नजदीकी स्वास्थ्य केंद्र में अपना ब्लड प्रेशर (BP) जांच कराना भी अच्छा रहेगा।',
      };
      return {
        reply: replies[language],
        intent: 'health_info',
        isEmergency: false,
        actionLink: { label: strings.nav.facilities, targetTab: 'facilities' },
        disclaimer: strings.assistant.disclaimerNote,
        nextState: { pendingTopic: null },
        source: 'rules',
      };
    }

    if (prevState.pendingTopic === 'bp_sugar') {
      const wantsReminder = matchesAny(lower, [/reminder|medicine|tablet|మందు|రిమైండర్|दवा|रिमाइंडर/i]);
      const replies: Record<Language, string> = {
        en: wantsReminder
          ? 'You can set daily medicine reminders in the Medicines section. Regular timing helps keep blood pressure and sugar steady.'
          : 'Routine BP and blood sugar checks are available at Primary Health Centres and Wellness Sub-Centres. You can browse sample centres or set a daily medicine reminder.',
        te: wantsReminder
          ? 'మీరు "మందులు" విభాగంలో రోజువారీ మందుల రిమైండర్‌ను సులభంగా పెట్టుకోవచ్చు.'
          : 'ప్రాథమిక ఆరోగ్య కేంద్రాల్లో బీపీ మరియు షుగర్ పరీక్షలు అందుబాటులో ఉంటాయి. మీరు నమూనా కేంద్రాలను చూడవచ్చు లేదా మందుల రిమైండర్ పెట్టుకోవచ్చు.',
        hi: wantsReminder
          ? 'आप "दवाइयां" अनुभाग में जाकर रोज़ की दवाई का रिमाइंडर सेट कर सकते हैं।'
          : 'प्राथमिक स्वास्थ्य केंद्र और आरोग्य उप-केंद्रों में बीपी और शुगर की नियमित जांच होती है। आप नमूना केंद्र देख सकते हैं या दवाई रिमाइंडर लगा सकते हैं।',
      };
      return {
        reply: replies[language],
        intent: wantsReminder ? 'medicine' : 'facility',
        isEmergency: false,
        actionLink: {
          label: wantsReminder ? strings.nav.medicines : strings.nav.facilities,
          targetTab: wantsReminder ? 'medicines' : 'facilities',
        },
        disclaimer: strings.assistant.disclaimerNote,
        nextState: { pendingTopic: null },
        source: 'rules',
      };
    }
  }

  // 4. Primary Intent Detection: Appointments
  if (
    matchesAny(text, [
      /\bappointment\b|\bbook\b|\bvisit\b|\bslot\b|\bschedule\b/i,
      /అపాయింట్|బుక్|సమయం\s*తీసుకో/,
      /अपॉइंटमेंट|बुक|पर्ची|डॉक्टर\s*से\s*मिलना/,
    ])
  ) {
    const replies: Record<Language, string> = {
      en: 'I can help you practice a demo appointment request. Tap "Appointments" below to choose a sample facility, date, and time. Remember, demo requests are saved on your device only and are not confirmed hospital bookings.',
      te: 'మీరు డెమో అపాయింట్‌మెంట్ అభ్యర్థనను సేవ్ చేయవచ్చు. క్రింద ఉన్న "అపాయింట్‌మెంట్" బటన్ నొక్కి నమూనా కేంద్రం, తేదీ మరియు సమయం ఎంచుకోండి.',
      hi: 'मैं डेमो अपॉइंटमेंट अनुरोध बनाने में आपकी मदद कर सकता हूं। नीचे "अपॉइंटमेंट" दबाकर नमूना केंद्र, तारीख और समय चुनें। यह केवल आपके फोन में सहेजा जाने वाला डेमो है।',
    };
    return {
      reply: replies[language],
      intent: 'appointment',
      isEmergency: false,
      actionLink: { label: strings.nav.appointments, targetTab: 'appointments' },
      disclaimer: strings.assistant.disclaimerNote,
      nextState: { pendingTopic: null },
      source: 'rules',
    };
  }

  // 5. Primary Intent Detection: Medicine Reminders
  if (
    matchesAny(text, [
      /\bmedicine\b|\btablet\b|\bpill\b|\breminder\b|\balarm\b|\bdose\b/i,
      /మందు|టాబ్లెట్|గోళీ|రిమైండర్|గుర్తు/,
      /दवा|दवाई|गोली|टेबलेट|रिमाइंडर|याद/,
    ])
  ) {
    const replies: Record<Language, string> = {
      en: 'You can save your medicine name, time, and food instructions in the Medicines section. Please note that browser reminders may not ring when the app is closed.',
      te: 'మీ మందు పేరు, సమయం మరియు సూచనలను "మందులు" విభాగంలో సేవ్ చేసుకోవచ్చు. యాప్ మూసివేసినప్పుడు బ్రౌజర్ రిమైండర్‌లు పనిచేయకపోవచ్చని గుర్తుంచుకోండి.',
      hi: 'आप "दवाइयां" अनुभाग में दवाई का नाम, समय और निर्देश सहेज सकते हैं। कृपया ध्यान रखें कि ऐप बंद रहने पर ब्राउज़र रिमाइंडर शायद न बजें।',
    };
    return {
      reply: replies[language],
      intent: 'medicine',
      isEmergency: false,
      actionLink: { label: strings.nav.medicines, targetTab: 'medicines' },
      disclaimer: strings.assistant.disclaimerNote,
      nextState: { pendingTopic: null },
      source: 'rules',
    };
  }

  // 6. Primary Intent Detection: Find Hospital / Clinic / Pharmacy
  if (
    matchesAny(text, [
      /\bhospital\b|\bclinic\b|\bdoctor\b|\bphc\b|\bchc\b|\bpharmacy\b|\bmedical\b|\bnear\b|\bfind\b/i,
      /ఆసుపత్రి|హాస్పిటల్|క్లినిక్|డాక్టర్|కేంద్రం|మందుల\s*షాప్|దగ్గర/,
      /अस्पताल|हॉस्पिटल|क्लिनिक|डॉक्टर|स्वास्थ्य\s*केंद्र|दवा\s*दुकान|पास|नजदीक/,
    ])
  ) {
    const replies: Record<Language, string> = {
      en: 'You can browse our sample healthcare facility directory by entering your village or area name. Please note these are sample demo entries and not live hospital search results.',
      te: 'మీ గ్రామం లేదా ప్రాంతం పేరు నమోదు చేసి నమూనా ఆరోగ్య కేంద్రాల జాబితాను చూడవచ్చు. ఇవి డెమో ఉదాహరణలు మాత్రమే, లైవ్ ఆసుపత్రి ఫలితాలు కావు.',
      hi: 'आप अपने गांव या क्षेत्र का नाम लिखकर नमूना स्वास्थ्य केंद्र सूची देख सकते हैं। ध्यान दें कि ये केवल डेमो उदाहरण हैं, लाइव अस्पताल खोज परिणाम नहीं।',
    };
    return {
      reply: replies[language],
      intent: 'facility',
      isEmergency: false,
      actionLink: { label: strings.nav.facilities, targetTab: 'facilities' },
      disclaimer: strings.assistant.disclaimerNote,
      nextState: { pendingTopic: null },
      source: 'rules',
    };
  }

  // 7. Symptom & General Health Guidance (Ask ONE follow-up question at a time)
  if (matchesAny(text, [/\bfever\b|\btemp|\bchills\b|\bbody\s*ache\b/i, /జ్వరం|ఒళ్లు\s*నొప్పు/, /बुखार|बदन\s*दर्द|बदनदर्द|ठंड/])) {
    const questions: Record<Language, { reply: string; chips: string[] }> = {
      en: {
        reply: 'I understand you have a fever or body ache. How many days has this fever been going on?',
        chips: ['Started today', '2–3 days', 'More than 3 days'],
      },
      te: {
        reply: 'మీకు జ్వరం లేదా ఒళ్లు నొప్పులు ఉన్నాయని అర్థమైంది. ఈ జ్వరం ఎన్ని రోజులుగా ఉంది?',
        chips: ['ఈరోజే మొదలైంది', '2–3 రోజులు', '3 రోజుల కంటే ఎక్కువ'],
      },
      hi: {
        reply: 'मैं समझ गया कि आपको बुखार या बदन दर्द है। यह बुखार कितने दिनों से है?',
        chips: ['आज शुरू हुआ', '2–3 दिन से', '3 दिन से ज्यादा'],
      },
    };
    return {
      reply: questions[language].reply,
      intent: 'health_info',
      isEmergency: false,
      quickReplies: questions[language].chips,
      disclaimer: strings.assistant.disclaimerNote,
      nextState: { pendingTopic: 'fever' },
      source: 'rules',
    };
  }

  if (matchesAny(text, [/\bcough\b|\bcold\b|\bsore\s*throat\b|\bsneez/i, /దగ్గు|జలుబు|గొంతు/, /खांसी|खाँसी|जुकाम|सर्दी|गला/])) {
    const questions: Record<Language, { reply: string; chips: string[] }> = {
      en: {
        reply: 'I hear you have a cough or cold. Are you also having any trouble breathing or high fever?',
        chips: ['No, just mild cough or cold', 'Yes, mild fever too', 'Trouble breathing'],
      },
      te: {
        reply: 'మీకు దగ్గు లేదా జలుబు ఉందని అర్థమైంది. మీకు శ్వాస తీసుకోవడంలో ఇబ్బంది లేదా ఎక్కువ జ్వరం కూడా ఉందా?',
        chips: ['లేదు, సాధారణ దగ్గు లేదా జలుబు', 'అవును, కొంచెం జ్వరం ఉంది', 'శ్వాస తీసుకోవడం కష్టంగా ఉంది'],
      },
      hi: {
        reply: 'आपको खांसी या जुकाम है। क्या इसके साथ तेज बुखार या सांस लेने में कोई दिक्कत भी हो रही है?',
        chips: ['नहीं, बस हल्की खांसी जुकाम है', 'हां, हल्का बुखार भी है', 'सांस लेने में दिक्कत है'],
      },
    };
    return {
      reply: questions[language].reply,
      intent: 'health_info',
      isEmergency: false,
      quickReplies: questions[language].chips,
      disclaimer: strings.assistant.disclaimerNote,
      nextState: { pendingTopic: 'cough' },
      source: 'rules',
    };
  }

  if (matchesAny(text, [/\bstomach\b|\bdiarrhea\b|\bloose\s*motion|\bvomit|\bacidity\b|\bgas\b/i, /కడుపు|వాంతులు|విరేచనాలు/, /पेट|दस्त|उल्टी|गैस|एसिडिटी/])) {
    const questions: Record<Language, { reply: string; chips: string[] }> = {
      en: {
        reply: 'Stomach upset can make you weak quickly. Are you able to drink water or ORS slowly without vomiting?',
        chips: ['Yes, I can drink water', 'No, frequent vomiting'],
      },
      te: {
        reply: 'కడుపు నొప్పి లేదా విరేచనాలతో త్వరగా నీరసం వస్తుంది. మీరు వాంతి లేకుండా నెమ్మదిగా నీరు లేదా ORS తాగగలుగుతున్నారా?',
        chips: ['అవును, నీరు తాగగలను', 'కాదు, తరచుగా వాంతులు అవుతున్నాయి'],
      },
      hi: {
        reply: 'पेट खराब होने से जल्दी कमजोरी आ सकती है। क्या आप बिना उल्टी किए धीरे-धीरे पानी या ORS पी पा रहे हैं?',
        chips: ['हां, पानी पी पा रहा हूं', 'नहीं, बार-बार उल्टी हो रही है'],
      },
    };
    return {
      reply: questions[language].reply,
      intent: 'health_info',
      isEmergency: false,
      quickReplies: questions[language].chips,
      disclaimer: strings.assistant.disclaimerNote,
      nextState: { pendingTopic: 'stomach' },
      source: 'rules',
    };
  }

  if (matchesAny(text, [/\bheadache\b|\bdizzy\b|\bdizziness\b|\bweakness\b|\btired\b/i, /తలనొప్పి|కళ్లు\s*తిరగ|నీరసం/, /सिरदर्द|सिर\s*दर्द|चक्कर|कमजोरी/])) {
    const questions: Record<Language, { reply: string; chips: string[] }> = {
      en: {
        reply: 'For your safety: did this headache or dizziness start suddenly along with numbness, weakness on one side, or trouble speaking?',
        chips: ['No, it is mild and gradual', 'Yes, sudden with weakness'],
      },
      te: {
        reply: 'మీ భద్రత కోసం ఒక ప్రశ్న: ఈ తలనొప్పి లేదా కళ్లు తిరగడం హఠాత్తుగా ఒక వైపు బలహీనత లేదా మాట తడబడటంతో మొదలైందా?',
        chips: ['లేదు, నెమ్మదిగా మొదలైంది', 'అవును, హఠాత్తుగా బలహీనతతో వచ్చింది'],
      },
      hi: {
        reply: 'आपकी सुरक्षा के लिए एक सवाल: क्या यह सिरदर्द या चक्कर अचानक एक तरफ कमजोरी या बोलने में दिक्कत के साथ शुरू हुआ है?',
        chips: ['नहीं, हल्का और धीरे-धीरे है', 'हां, अचानक कमजोरी के साथ हुआ'],
      },
    };
    return {
      reply: questions[language].reply,
      intent: 'health_info',
      isEmergency: false,
      quickReplies: questions[language].chips,
      disclaimer: strings.assistant.disclaimerNote,
      nextState: { pendingTopic: 'headache' },
      source: 'rules',
    };
  }

  if (matchesAny(text, [/\bbp\b|\bblood\s*pressure\b|\bsugar\b|\bdiabetes\b/i, /బీపీ|రక్తపోటు|షుగర్|మధుమేహం/, /बीपी|ब्लड\s*प्रेशर|शुगर|मधुमेह/])) {
    const questions: Record<Language, { reply: string; chips: string[] }> = {
      en: {
        reply: 'Managing BP and blood sugar regularly is very important. Would you like to set a daily medicine reminder or look up sample health centres?',
        chips: ['Set a medicine reminder', 'Find a health centre'],
      },
      te: {
        reply: 'బీపీ మరియు షుగర్‌ను క్రమం తప్పకుండా చూసుకోవడం చాలా ముఖ్యం. మీరు రోజువారీ మందుల రిమైండర్ పెట్టాలనుకుంటున్నారా లేదా నమూనా ఆరోగ్య కేంద్రాలు చూడాలనుకుంటున్నారా?',
        chips: ['మందుల రిమైండర్ పెట్టాలి', 'ఆరోగ్య కేంద్రాలు చూడాలి'],
      },
      hi: {
        reply: 'बीपी और शुगर की नियमित देखभाल बहुत ज़रूरी है। क्या आप रोज़ की दवाई का रिमाइंडर लगाना चाहते हैं या नमूना स्वास्थ्य केंद्र देखना चाहते हैं?',
        chips: ['दवाई का रिमाइंडर लगाएं', 'स्वास्थ्य केंद्र देखें'],
      },
    };
    return {
      reply: questions[language].reply,
      intent: 'health_info',
      isEmergency: false,
      quickReplies: questions[language].chips,
      disclaimer: strings.assistant.disclaimerNote,
      nextState: { pendingTopic: 'bp_sugar' },
      source: 'rules',
    };
  }

  // 8. Fallback for unrecognized general input
  const fallback: Record<Language, string> = {
    en: 'Thank you for sharing. Could you please tell me a little more—for example, whether you have a symptom like fever or cough, or if you want to find a health centre, book a demo appointment, or set a medicine reminder?',
    te: 'మీరు అడిగినందుకు ధన్యవాదాలు. దయచేసి జ్వరం లేదా దగ్గు వంటి లక్షణం గురించి చెబుతున్నారా, లేదా ఆసుపత్రి చూడటం, డెమో అపాయింట్‌మెంట్ లేదా మందుల రిమైండర్ కావాలా అని కొంచెం స్పష్టంగా చెప్పగలరా?',
    hi: 'सवाल पूछने के लिए धन्यवाद। कृपया थोड़ा और स्पष्ट बताएं—क्या आपको बुखार या खांसी जैसी कोई तकलीफ है, या आप स्वास्थ्य केंद्र देखना, डेमो अपॉइंटमेंट बनाना या दवाई रिमाइंडर लगाना चाहते हैं?',
  };

  return {
    reply: fallback[language],
    intent: 'unclear',
    isEmergency: false,
    quickReplies: strings.assistant.quickPrompts.slice(0, 4).map((q) => q.query),
    disclaimer: strings.assistant.disclaimerNote,
    nextState: { pendingTopic: null },
    source: 'rules',
  };
}
