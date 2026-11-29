import { Language } from '../types/sehatsathi';

export interface AppStrings {
  brandName: string;
  tagline: string;
  welcomeHeadline: string;
  welcomeSubtext: string;
  chooseLanguage: string;
  startButton: string;
  welcomeBullets: string[];
  nav: {
    assistant: string;
    facilities: string;
    appointments: string;
    medicines: string;
    privacy: string;
  };
  accessibility: {
    textSize: string;
    normal: string;
    large: string;
    xlarge: string;
    voiceOn: string;
    voiceOff: string;
    languageLabel: string;
    backToWelcome: string;
  };
  emergency: {
    title: string;
    message: string;
    callAction: string;
  };
  assistant: {
    title: string;
    subtitle: string;
    micStart: string;
    micStop: string;
    micListening: string;
    micUnsupported: string;
    micDeniedError: string;
    micUnavailableError: string;
    micNoSpeechError: string;
    micNetworkError: string;
    micLangUnsupportedError: string;
    micGenericError: string;
    inputLabel: string;
    inputPlaceholder: string;
    editableHint: string;
    sendButton: string;
    clearButton: string;
    replayButton: string;
    stopSpeakingButton: string;
    quickPromptsTitle: string;
    quickPrompts: { label: string; query: string }[];
    greetingMessage: string;
    disclaimerNote: string;
    thinkingLabel: string;
    geminiModeNote: string;
    rulesModeNote: string;
    tipsTitle: string;
    tipsList: string[];
    clearChat: string;
  };
  facilities: {
    title: string;
    sampleNoticeTitle: string;
    sampleNoticeBody: string;
    areaLabel: string;
    areaPlaceholder: string;
    useLocationButton: string;
    locatingLabel: string;
    locationSuccessNote: string;
    locationCoordsLabel: string;
    locationUnavailableNote: string;
    locationDeniedNote: string;
    searchButton: string;
    filterAll: string;
    filterPhc: string;
    filterHospital: string;
    filterPharmacy: string;
    servicesLabel: string;
    requestDemoBtn: string;
    emptyTitle: string;
    emptyBody: string;
    resetFilters: string;
  };
  appointments: {
    title: string;
    demoBannerTitle: string;
    demoBannerBody: string;
    facilityLabel: string;
    selectFacilityPlaceholder: string;
    dateLabel: string;
    timeSlotLabel: string;
    timeSlots: string[];
    patientNameLabel: string;
    patientNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    reasonLabel: string;
    reasonPlaceholder: string;
    submitButton: string;
    savedTitle: string;
    demoTag: string;
    notConfirmedLabel: string;
    speakSummary: string;
    cancelRequest: string;
    emptyTitle: string;
    emptyBody: string;
    successMessage: string;
    validationError: string;
  };
  medicines: {
    title: string;
    browserNoticeTitle: string;
    browserNoticeBody: string;
    addTitle: string;
    editTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    timeLabel: string;
    timePresets: { label: string; value: string }[];
    instructionsLabel: string;
    instructionsPlaceholder: string;
    instructionPresets: string[];
    saveButton: string;
    updateButton: string;
    cancelEditButton: string;
    savedTitle: string;
    editBtn: string;
    deleteBtn: string;
    speakBtn: string;
    markTakenBtn: string;
    takenTodayLabel: string;
    emptyTitle: string;
    emptyBody: string;
    validationError: string;
    dueBannerTitle: string;
    dismissDue: string;
  };
  permissions: {
    micTitle: string;
    micBody: string;
    locationTitle: string;
    locationBody: string;
    allowButton: string;
    cancelButton: string;
  };
  privacy: {
    title: string;
    points: string[];
    clearDataButton: string;
    clearDataDone: string;
    closeButton: string;
  };
}

export const TRANSLATIONS: Record<Language, AppStrings> = {
  en: {
    brandName: 'SehatSathi',
    tagline: 'Your Voice-First Healthcare Companion',
    welcomeHeadline: 'Simple health help by voice or text',
    welcomeSubtext:
      'Ask health questions in plain language, explore sample health centres, practice booking a demo visit, and keep medicine reminders on your phone.',
    chooseLanguage: 'Choose your language',
    startButton: 'Start SehatSathi',
    welcomeBullets: [
      'Speak or type in English, Telugu, or Hindi',
      'Large text and spoken answers for easy reading',
      'Works without sign-up; saves reminders on your device',
    ],
    nav: {
      assistant: 'Assistant',
      facilities: 'Facilities',
      appointments: 'Appointments',
      medicines: 'Medicines',
      privacy: 'Privacy',
    },
    accessibility: {
      textSize: 'Text Size',
      normal: 'Standard',
      large: 'Large',
      xlarge: 'Extra Large',
      voiceOn: 'Voice Reply On',
      voiceOff: 'Voice Reply Off',
      languageLabel: 'Language',
      backToWelcome: 'Welcome',
    },
    emergency: {
      title: 'Emergency Warning',
      message:
        'For chest pain, serious trouble breathing, unconsciousness, or signs of stroke (face drooping, arm weakness, slurred speech), seek emergency care right away. In India, call 112 immediately.',
      callAction: 'Call 112',
    },
    assistant: {
      title: 'Talk or Type with SehatSathi',
      subtitle:
        'Tap the microphone to speak, review or edit your words, then tap Send.',
      micStart: 'Tap to Speak',
      micStop: 'Stop Listening',
      micListening: 'Listening now... speak clearly',
      micUnsupported:
        'Voice input is not supported in this browser. You can type your question below or tap one of the quick options.',
      micDeniedError:
        'Microphone permission was not granted. Please allow microphone access in your browser or type your request below.',
      micUnavailableError:
        'No microphone was found or it is being used by another app. Please check your microphone or type your request below.',
      micNoSpeechError:
        'No speech was detected. Please tap the microphone and speak clearly, or type your message below.',
      micNetworkError:
        'Voice recognition could not connect to the speech service. Please check your internet connection or type your message below.',
      micLangUnsupportedError:
        'Voice recognition for this language is not supported in this browser. Please type your message below or switch language.',
      micGenericError:
        'Could not hear clearly. Please try speaking again or type your message below.',
      inputLabel: 'Your message (you can edit speech text before sending)',
      inputPlaceholder: 'For example: I have a fever since yesterday, or Find a clinic...',
      editableHint: 'You can edit the spoken words above before sending.',
      sendButton: 'Send',
      clearButton: 'Clear',
      replayButton: 'Replay Response',
      stopSpeakingButton: 'Stop Voice',
      quickPromptsTitle: 'Common questions',
      quickPrompts: [
        { label: 'Find a hospital or clinic', query: 'Find a hospital or clinic near me' },
        { label: 'Request demo appointment', query: 'I want to book a clinic appointment' },
        { label: 'Set medicine reminder', query: 'Help me set a medicine reminder' },
        { label: 'Fever or body ache', query: 'I have fever and body ache' },
        { label: 'Cough or cold', query: 'I have cough and cold' },
      ],
      greetingMessage:
        'Namaste! I am SehatSathi. Tell me how you are feeling, or ask to find a sample clinic, request a demo appointment, or set a medicine reminder.',
      disclaimerNote:
        'General health information only — not a medical diagnosis or prescription.',
      thinkingLabel: 'Preparing a simple answer...',
      geminiModeNote: 'Smart assistant active',
      rulesModeNote: 'Offline-ready health guide active',
      tipsTitle: 'How to use SehatSathi',
      tipsList: [
        'Tap the green microphone button and speak slowly in your language.',
        'Check or edit your text in the box, then press Send.',
        'Tap "Replay Response" anytime to hear the answer again.',
        'For severe emergencies, call 112 immediately instead of waiting.',
      ],
      clearChat: 'New Conversation',
    },
    facilities: {
      title: 'Find Healthcare Facilities',
      sampleNoticeTitle: 'Sample / Demo Facility Directory',
      sampleNoticeBody:
        'The centres listed below are sample demo examples to show how SehatSathi works. They are NOT verified real hospitals or live search results. Live hospital search is not connected in this prototype.',
      areaLabel: 'Enter your village, town, or area',
      areaPlaceholder: 'e.g., Mandal road, Town centre, Market...',
      useLocationButton: 'Use My Location',
      locatingLabel: 'Checking location...',
      locationSuccessNote:
        'Location permission granted. Live hospital search is not available in this prototype, so sample demo facilities are shown below.',
      locationCoordsLabel: 'Your location coordinates',
      locationUnavailableNote:
        'Browser location is unavailable right now, and live hospital search is not connected in this prototype. Please enter your village, town, or area manually above to filter sample facilities.',
      locationDeniedNote:
        'Location permission was denied. Please enter your village, town, or area manually in the input box above to browse sample facilities.',
      searchButton: 'Filter',
      filterAll: 'All',
      filterPhc: 'Health Centres',
      filterHospital: 'Hospitals',
      filterPharmacy: 'Pharmacy',
      servicesLabel: 'Available sample services',
      requestDemoBtn: 'Request Demo Appointment',
      emptyTitle: 'No sample facilities match your filter',
      emptyBody: 'Try clearing your area text or selecting "All" facility types.',
      resetFilters: 'Show All Sample Facilities',
    },
    appointments: {
      title: 'Demo Appointment Requests',
      demoBannerTitle: 'Demo Practice Request Only',
      demoBannerBody:
        'Requests saved here stay only on your device for demonstration. This is NOT a confirmed hospital booking and no doctor or clinic is notified.',
      facilityLabel: 'Choose a sample facility',
      selectFacilityPlaceholder: 'Select a sample centre...',
      dateLabel: 'Preferred date',
      timeSlotLabel: 'Preferred time window',
      timeSlots: [
        'Morning (9:00 AM – 11:00 AM)',
        'Midday (11:00 AM – 1:00 PM)',
        'Afternoon (2:00 PM – 4:00 PM)',
        'Evening (4:00 PM – 6:00 PM)',
      ],
      patientNameLabel: 'First name or "Self"',
      patientNamePlaceholder: 'e.g., Ramesh or Self',
      phoneLabel: 'Phone number (optional)',
      phonePlaceholder: '10-digit mobile number (optional)',
      reasonLabel: 'Short reason for visit (optional)',
      reasonPlaceholder: 'e.g., General checkup, fever follow-up',
      submitButton: 'Save Demo Request',
      savedTitle: 'Saved Demo Requests on This Device',
      demoTag: 'Demo Appointment Request',
      notConfirmedLabel: 'Saved locally · Not a confirmed hospital booking',
      speakSummary: 'Listen',
      cancelRequest: 'Remove',
      emptyTitle: 'No demo appointment requests yet',
      emptyBody: 'Fill in the simple form above to save a demo request on this device.',
      successMessage:
        'Your demo appointment request has been saved on this device. Remember, this is a demo request and not a confirmed hospital booking.',
      validationError: 'Please choose a sample facility, date, time slot, and enter a name.',
    },
    medicines: {
      title: 'Medicine Reminders',
      browserNoticeTitle: 'Important Browser Reminder Notice',
      browserNoticeBody:
        'Reminders are saved on this device only. Browser reminders may NOT ring or notify you when this app or browser tab is closed. Please also set a phone alarm or ask a family member for critical medicines.',
      addTitle: 'Add a Medicine Reminder',
      editTitle: 'Edit Medicine Reminder',
      nameLabel: 'Medicine name',
      namePlaceholder: 'e.g., Morning BP tablet',
      timeLabel: 'Reminder time',
      timePresets: [
        { label: 'Morning 8:00 AM', value: '08:00' },
        { label: 'Afternoon 1:00 PM', value: '13:00' },
        { label: 'Night 8:00 PM', value: '20:00' },
      ],
      instructionsLabel: 'Instructions (optional)',
      instructionsPlaceholder: 'e.g., Take 1 tablet after breakfast with water',
      instructionPresets: ['After food', 'Before breakfast', 'Before sleep', 'With warm water'],
      saveButton: 'Save Reminder',
      updateButton: 'Update Reminder',
      cancelEditButton: 'Cancel Edit',
      savedTitle: 'Your Saved Reminders',
      editBtn: 'Edit',
      deleteBtn: 'Delete',
      speakBtn: 'Listen',
      markTakenBtn: 'Mark Taken Today',
      takenTodayLabel: 'Taken today',
      emptyTitle: 'No medicine reminders saved yet',
      emptyBody: 'Add your daily medicine time above so you can view and hear your schedule.',
      validationError: 'Please enter the medicine name and reminder time.',
      dueBannerTitle: 'Medicine Reminder Due Now',
      dismissDue: 'Dismiss',
    },
    permissions: {
      micTitle: 'Allow Microphone for Voice Input?',
      micBody:
        'SehatSathi would like to use your microphone so you can speak your health question instead of typing. Audio is processed by your browser speech service and is not saved by SehatSathi.',
      locationTitle: 'Allow Location Access?',
      locationBody:
        'SehatSathi asks for your approximate location only to check if location is available. Remember, this prototype displays sample demo facilities rather than live hospital results.',
      allowButton: 'Continue & Allow',
      cancelButton: 'Not Now',
    },
    privacy: {
      title: 'Your Privacy & Device Data',
      points: [
        'No account or sign-up is needed. We do not ask for Aadhaar, full medical history, or unnecessary personal details.',
        'Your medicine reminders and demo appointment requests are stored only in your own browser (localStorage) on this device.',
        'Voice input uses your browser’s built-in Speech Recognition service. Spoken text appears for you to edit before sending.',
        'If optional AI guidance is enabled on the server, only your current question is sent to generate a helpful reply without storing personal records.',
        'SehatSathi does not diagnose illnesses or prescribe medicines. In an emergency in India, call 112 immediately.',
      ],
      clearDataButton: 'Clear My Saved Device Data',
      clearDataDone: 'Saved reminders and demo requests have been cleared from this device.',
      closeButton: 'Close',
    },
  },
  te: {
    brandName: 'సెహత్‌సాథి (SehatSathi)',
    tagline: 'మీ వాయిస్-ఫస్ట్ ఆరోగ్య సహాయకుడు',
    welcomeHeadline: 'మాట ద్వారా లేదా టైప్ చేసి సులభమైన ఆరోగ్య సహాయం',
    welcomeSubtext:
      'సరళమైన భాషలో ఆరోగ్య సందేహాలు అడగండి, నమూనా ఆరోగ్య కేంద్రాలను చూడండి, డెమో అపాయింట్‌మెంట్ అభ్యర్థించండి మరియు మందుల రిమైండర్‌లు పెట్టుకోండి.',
    chooseLanguage: 'మీ భాషను ఎంచుకోండి',
    startButton: 'ప్రారంభించండి',
    welcomeBullets: [
      'తెలుగు, హిందీ లేదా ఇంగ్లీష్‌లో మాట్లాడండి లేదా టైప్ చేయండి',
      'పెద్ద అక్షరాలు మరియు మాటల్లో వినిపించే సమాధానాలు',
      'లాగిన్ అవసరం లేదు; రిమైండర్‌లు మీ ఫోన్‌లోనే సేవ్ అవుతాయి',
    ],
    nav: {
      assistant: 'సహాయకుడు',
      facilities: 'ఆసుపత్రులు',
      appointments: 'అపాయింట్‌మెంట్',
      medicines: 'మందులు',
      privacy: 'గోప్యత',
    },
    accessibility: {
      textSize: 'అక్షరాల సైజు',
      normal: 'సాధారణం',
      large: 'పెద్దది',
      xlarge: 'చాలా పెద్దది',
      voiceOn: 'వాయిస్ సమాధానం ఆన్',
      voiceOff: 'వాయిస్ సమాధానం ఆఫ్',
      languageLabel: 'భాష',
      backToWelcome: 'మొదటి పేజీ',
    },
    emergency: {
      title: 'అత్యవసర హెచ్చరిక',
      message:
        'ఛాతి నొప్పి, తీవ్రమైన శ్వాస ఇబ్బంది, స్పృహ కోల్పోవడం లేదా పక్షవాతం లక్షణాలు (ముఖం వంకరపోవడం, చేయి బలహీనత, మాట తడబడటం) ఉంటే వెంటనే అత్యవసర వైద్య సహాయం తీసుకోండి. భారతదేశంలో వెంటనే 112 కు కాల్ చేయండి.',
      callAction: '112 కు కాల్ చేయండి',
    },
    assistant: {
      title: 'సెహత్‌సాథితో మాట్లాడండి లేదా టైప్ చేయండి',
      subtitle:
        'మాట్లాడటానికి మైక్రోఫోన్ నొక్కండి, వచ్చిన టెక్స్ట్‌ను సరిచూసి "పంపండి" నొక్కండి.',
      micStart: 'మాట్లాడటానికి నొక్కండి',
      micStop: 'మాట్లాడటం ఆపండి',
      micListening: 'వింటున్నాను... స్పష్టంగా మాట్లాడండి',
      micUnsupported:
        'ఈ బ్రౌజర్‌లో వాయిస్ గుర్తింపు అందుబాటులో లేదు. దయచేసి క్రింద టైప్ చేయండి లేదా త్వరగా అడిగే బటన్లను నొక్కండి.',
      micDeniedError:
        'మైక్రోఫోన్ అనుమతి ఇవ్వలేదు. దయచేసి బ్రౌజర్‌లో అనుమతి ఇవ్వండి లేదా క్రింద టైప్ చేయండి.',
      micUnavailableError:
        'మైక్రోఫోన్ అందుబాటులో లేదు లేదా మరొక యాప్ ఉపయోగిస్తోంది. దయచేసి మైక్రోఫోన్ సరిచూడండి లేదా క్రింద టైప్ చేయండి.',
      micNoSpeechError:
        'ఎటువంటి మాటలు వినిపించలేదు. దయచేసి మైక్రోఫోన్ నొక్కి స్పష్టంగా మాట్లాడండి లేదా క్రింద టైప్ చేయండి.',
      micNetworkError:
        'వాయిస్ సేవకు ఇంటర్నెట్ కనెక్ట్ కాలేదు. దయచేసి మీ ఇంటర్నెట్ సరిచూడండి లేదా క్రింద టైప్ చేయండి.',
      micLangUnsupportedError:
        'ఈ బ్రౌజర్‌లో ఎంచుకున్న భాషకు వాయిస్ గుర్తింపు అందుబాటులో లేదు. దయచేసి క్రింద టైప్ చేయండి లేదా భాష మార్చండి.',
      micGenericError:
        'స్పష్టంగా వినిపించలేదు. దయచేసి మళ్లీ మాట్లాడండి లేదా క్రింద టైప్ చేయండి.',
      inputLabel: 'మీ సందేశం (పంపే ముందు మీరు టెక్స్ట్‌ను మార్చవచ్చు)',
      inputPlaceholder: 'ఉదా: నిన్నటి నుండి జ్వరం ఉంది, లేదా దగ్గరలోని క్లినిక్ చూపించు...',
      editableHint: 'పంపే ముందు పైన ఉన్న మాటలను మీరు సవరించవచ్చు.',
      sendButton: 'పంపండి',
      clearButton: 'క్లియర్',
      replayButton: 'మళ్లీ వినండి',
      stopSpeakingButton: 'వాయిస్ ఆపండి',
      quickPromptsTitle: 'సాధారణ ప్రశ్నలు',
      quickPrompts: [
        { label: 'ఆసుపత్రి లేదా క్లినిక్ కనుగొనండి', query: 'దగ్గరలో ఆసుపత్రి లేదా క్లినిక్ చూపించు' },
        { label: 'డెమో అపాయింట్‌మెంట్ అభ్యర్థన', query: 'నేను డెమో అపాయింట్‌మెంట్ బుక్ చేయాలి' },
        { label: 'మందుల రిమైండర్ పెట్టుకోండి', query: 'నాకు మందుల రిమైండర్ పెట్టాలి' },
        { label: 'జ్వరం లేదా ఒళ్లు నొప్పులు', query: 'నాకు జ్వరం మరియు ఒళ్లు నొప్పులు ఉన్నాయి' },
        { label: 'దగ్గు లేదా జలుబు', query: 'నాకు దగ్గు మరియు జలుబు ఉంది' },
      ],
      greetingMessage:
        'నమస్కారం! నేను సెహత్‌సాథి. మీ ఆరోగ్యం గురించి అడగండి, లేదా నమూనా ఆసుపత్రిని చూడటానికి, డెమో అపాయింట్‌మెంట్ అడగడానికి లేదా మందుల రిమైండర్ పెట్టడానికి చెప్పండి.',
      disclaimerNote:
        'ఇది సాధారణ ఆరోగ్య సమాచారం మాత్రమే — వైద్య నిర్ధారణ లేదా మందుల ప్రిస్క్రిప్షన్ కాదు.',
      thinkingLabel: 'సరళమైన సమాధానం సిద్ధం చేస్తున్నాను...',
      geminiModeNote: 'స్మార్ట్ సహాయకుడు సక్రియంగా ఉంది',
      rulesModeNote: 'ఆఫ్‌లైన్-సిద్ధ ఆరోగ్య మార్గదర్శి సక్రియంగా ఉంది',
      tipsTitle: 'ఉపయోగించే విధానం',
      tipsList: [
        'ఆకుపచ్చ మైక్రోఫోన్ బటన్ నొక్కి మీ భాషలో నెమ్మదిగా మాట్లాడండి.',
        'బాక్స్‌లో వచ్చిన టెక్స్ట్‌ను చూసి, అవసరమైతే మార్చి "పంపండి" నొక్కండి.',
        'సమాధానాన్ని మళ్లీ వినడానికి "మళ్లీ వినండి" నొక్కండి.',
        'తీవ్రమైన అత్యవసర పరిస్థితిలో ఆలస్యం చేయకుండా వెంటనే 112 కు కాల్ చేయండి.',
      ],
      clearChat: 'కొత్త సంభాషణ',
    },
    facilities: {
      title: 'ఆరోగ్య కేంద్రాలను చూడండి',
      sampleNoticeTitle: 'నమూనా / డెమో ఆరోగ్య కేంద్రాల జాబితా',
      sampleNoticeBody:
        'క్రింద చూపినవి డెమో ఉదాహరణలు మాత్రమే. ఇవి ధృవీకరించబడిన నిజమైన ఆసుపత్రులు లేదా లైవ్ సెర్చ్ ఫలితాలు కావు. ఈ ప్రోటోటైప్‌లో లైవ్ ఆసుపత్రి సెర్చ్ లేదు.',
      areaLabel: 'మీ గ్రామం, పట్టణం లేదా ప్రాంతం పేరు నమోదు చేయండి',
      areaPlaceholder: 'ఉదా: మండల రోడ్, పట్టణ కేంద్రం, మార్కెట్...',
      useLocationButton: 'నా లొకేషన్ వాడండి',
      locatingLabel: 'లొకేషన్ పరిశీలిస్తోంది...',
      locationSuccessNote:
        'లొకేషన్ అనుమతి లభించింది. ఈ ప్రోటోటైప్‌లో లైవ్ ఆసుపత్రి సెర్చ్ అందుబాటులో లేదు, కాబట్టి నమూనా డెమో కేంద్రాలు క్రింద చూపబడ్డాయి.',
      locationCoordsLabel: 'మీ లొకేషన్ కోఆర్డినేట్లు',
      locationUnavailableNote:
        'ప్రస్తుతం బ్రౌజర్ లొకేషన్ అందుబాటులో లేదు మరియు లైవ్ ఆసుపత్రి సెర్చ్ లేదు. నమూనా కేంద్రాలను చూడటానికి పైన మీ గ్రామం లేదా ప్రాంతం పేరును టైప్ చేయండి.',
      locationDeniedNote:
        'లొకేషన్ అనుమతి నిరాకరించబడింది. నమూనా కేంద్రాలను చూడటానికి దయచేసి పైన ఉన్న బాక్స్‌లో మీ ప్రాంతం పేరును టైప్ చేయండి.',
      searchButton: 'వెతకండి',
      filterAll: 'అన్నీ',
      filterPhc: 'ఆరోగ్య కేంద్రాలు',
      filterHospital: 'ఆసుపత్రులు',
      filterPharmacy: 'మందుల షాప్',
      servicesLabel: 'నమూనా సేవలు',
      requestDemoBtn: 'డెమో అపాయింట్‌మెంట్ అభ్యర్థించండి',
      emptyTitle: 'మీ వెతుకులాటకు సరిపోయే నమూనా కేంద్రాలు లేవు',
      emptyBody: 'ప్రాంతం పేరు తొలగించి లేదా "అన్నీ" ఎంచుకుని మళ్లీ ప్రయత్నించండి.',
      resetFilters: 'అన్ని నమూనా కేంద్రాలను చూపించు',
    },
    appointments: {
      title: 'డెమో అపాయింట్‌మెంట్ అభ్యర్థనలు',
      demoBannerTitle: 'డెమో ప్రాక్టీస్ అభ్యర్థన మాత్రమే',
      demoBannerBody:
        'ఇక్కడ సేవ్ చేసిన వివరాలు డెమో కోసం మీ పరికరంలో మాత్రమే ఉంటాయి. ఇది ధృవీకరించబడిన నిజమైన ఆసుపత్రి బుకింగ్ కాదు.',
      facilityLabel: 'నమూనా ఆరోగ్య కేంద్రాన్ని ఎంచుకోండి',
      selectFacilityPlaceholder: 'నమూనా కేంద్రాన్ని ఎంచుకోండి...',
      dateLabel: 'కావలసిన తేదీ',
      timeSlotLabel: 'కావలసిన సమయం',
      timeSlots: [
        'ఉదయం (9:00 AM – 11:00 AM)',
        'మధ్యాహ్నం ముందు (11:00 AM – 1:00 PM)',
        'మధ్యాహ్నం (2:00 PM – 4:00 PM)',
        'సాయంత్రం (4:00 PM – 6:00 PM)',
      ],
      patientNameLabel: 'రోగి మొదటి పేరు లేదా "నేనే"',
      patientNamePlaceholder: 'ఉదా: రమేష్ లేదా నేనే',
      phoneLabel: 'ఫోన్ నంబర్ (ఐచ్ఛికం)',
      phonePlaceholder: '10 అంకెల మొబైల్ నంబర్ (ఐచ్ఛికం)',
      reasonLabel: 'సందర్శనకు సంక్షిప్త కారణం (ఐచ్ఛికం)',
      reasonPlaceholder: 'ఉదా: సాధారణ పరీక్ష, జ్వరం',
      submitButton: 'డెమో అభ్యర్థన సేవ్ చేయండి',
      savedTitle: 'ఈ పరికరంలో సేవ్ చేసిన డెమో అభ్యర్థనలు',
      demoTag: 'డెమో అపాయింట్‌మెంట్ అభ్యర్థన',
      notConfirmedLabel: 'పరికరంలో సేవ్ అయింది · నిజమైన ఆసుపత్రి బుకింగ్ కాదు',
      speakSummary: 'వినండి',
      cancelRequest: 'తొలగించండి',
      emptyTitle: 'ఇంకా డెమో అపాయింట్‌మెంట్ అభ్యర్థనలు లేవు',
      emptyBody: 'పైన ఉన్న సరళమైన ఫారమ్ నింపి డెమో అభ్యర్థనను సేవ్ చేయండి.',
      successMessage:
        'మీ డెమో అపాయింట్‌మెంట్ అభ్యర్థన ఈ పరికరంలో సేవ్ అయింది. గుర్తుంచుకోండి, ఇది డెమో మాత్రమే — నిజమైన ఆసుపత్రి బుకింగ్ కాదు.',
      validationError: 'దయచేసి నమూనా కేంద్రం, తేదీ, సమయం మరియు పేరు నమోదు చేయండి.',
    },
    medicines: {
      title: 'మందుల రిమైండర్‌లు',
      browserNoticeTitle: 'ముఖ్యమైన బ్రౌజర్ రిమైండర్ గమనిక',
      browserNoticeBody:
        'రిమైండర్‌లు మీ పరికరంలో మాత్రమే సేవ్ అవుతాయి. ఈ యాప్ లేదా బ్రౌజర్ ట్యాబ్ మూసివేసినప్పుడు బ్రౌజర్ రిమైండర్‌లు పనిచేయకపోవచ్చు. ముఖ్యమైన మందుల కోసం ఫోన్ అలారం కూడా పెట్టుకోండి.',
      addTitle: 'కొత్త మందు రిమైండర్ చేర్చండి',
      editTitle: 'మందు రిమైండర్ మార్చండి',
      nameLabel: 'మందు పేరు',
      namePlaceholder: 'ఉదా: ఉదయం బీపీ టాబ్లెట్',
      timeLabel: 'రిమైండర్ సమయం',
      timePresets: [
        { label: 'ఉదయం 8:00', value: '08:00' },
        { label: 'మధ్యాహ్నం 1:00', value: '13:00' },
        { label: 'రాత్రి 8:00', value: '20:00' },
      ],
      instructionsLabel: 'సూచనలు (ఐచ్ఛికం)',
      instructionsPlaceholder: 'ఉదా: భోజనం తర్వాత 1 టాబ్లెట్ నీళ్లతో',
      instructionPresets: ['భోజనం తర్వాత', 'అల్పాహారానికి ముందు', 'పడుకునే ముందు', 'గోరువెచ్చని నీటితో'],
      saveButton: 'రిమైండర్ సేవ్ చేయండి',
      updateButton: 'రిమైండర్ అప్‌డేట్ చేయండి',
      cancelEditButton: 'రద్దు చేయండి',
      savedTitle: 'మీ సేవ్ చేసిన రిమైండర్‌లు',
      editBtn: 'మార్చండి',
      deleteBtn: 'తొలగించండి',
      speakBtn: 'వినండి',
      markTakenBtn: 'ఈరోజు వేసుకున్నాను',
      takenTodayLabel: 'ఈరోజు వేసుకున్నారు',
      emptyTitle: 'ఇంకా మందుల రిమైండర్‌లు లేవు',
      emptyBody: 'మీ రోజువారీ మందు సమయాన్ని పైన జోడించి సులభంగా గుర్తుంచుకోండి.',
      validationError: 'దయచేసి మందు పేరు మరియు సమయాన్ని నమోదు చేయండి.',
      dueBannerTitle: 'ఇప్పుడు మందు వేసుకునే సమయం',
      dismissDue: 'మూసివేయండి',
    },
    permissions: {
      micTitle: 'మాట్లాడటానికి మైక్రోఫోన్ అనుమతి ఇవ్వాలా?',
      micBody:
        'మీరు టైప్ చేయకుండా మీ ఆరోగ్య ప్రశ్నను మాట్లాడి అడగడానికి సెహత్‌సాథికి మైక్రోఫోన్ అనుమతి అవసరం. మీ మాటలను సెహత్‌సాథి సేవ్ చేయదు.',
      locationTitle: 'లొకేషన్ అనుమతి ఇవ్వాలా?',
      locationBody:
        'లొకేషన్ అందుబాటులో ఉందో చూడటానికి మాత్రమే అనుమతి అడుగుతున్నాము. ఈ ప్రోటోటైప్‌లో నమూనా ఆరోగ్య కేంద్రాలు మాత్రమే చూపబడతాయి.',
      allowButton: 'కొనసాగించి అనుమతించండి',
      cancelButton: 'ఇప్పుడు వద్దు',
    },
    privacy: {
      title: 'మీ గోప్యత & పరికర డేటా',
      points: [
        'ఎటువంటి ఖాతా లేదా లాగిన్ అవసరం లేదు. ఆధార్ లేదా వ్యక్తిగత వైద్య రికార్డులు అడగము.',
        'మీ మందుల రిమైండర్‌లు మరియు డెమో అపాయింట్‌మెంట్ అభ్యర్థనలు మీ బ్రౌజర్‌లోని ఈ పరికరంలో (localStorage) మాత్రమే సేవ్ అవుతాయి.',
        'వాయిస్ ఇన్‌పుట్ మీ బ్రౌజర్ స్పీచ్ సేవను ఉపయోగిస్తుంది. పంపే ముందు మీరు టెక్స్ట్‌ను సరిచూసుకోవచ్చు.',
        'సర్వర్‌లో ఐచ్ఛిక AI సహాయం ఉంటే, సమాధానం ఇవ్వడానికి ప్రస్తుత ప్రశ్న మాత్రమే ఉపయోగించబడుతుంది.',
        'సెహత్‌సాథి వ్యాధి నిర్ధారణ చేయదు మరియు మందులు సూచించదు. అత్యవసర పరిస్థితిలో వెంటనే 112 కు కాల్ చేయండి.',
      ],
      clearDataButton: 'సేవ్ చేసిన నా డేటాను తొలగించండి',
      clearDataDone: 'ఈ పరికరంలో సేవ్ చేసిన రిమైండర్‌లు మరియు డెమో అభ్యర్థనలు తొలగించబడ్డాయి.',
      closeButton: 'మూసివేయండి',
    },
  },
  hi: {
    brandName: 'सेहतसाथी (SehatSathi)',
    tagline: 'आपका आवाज़-आधारित स्वास्थ्य साथी',
    welcomeHeadline: 'आवाज़ या लिखकर आसान स्वास्थ्य सहायता',
    welcomeSubtext:
      'आसान भाषा में स्वास्थ्य सवाल पूछें, नमूना स्वास्थ्य केंद्र देखें, डेमो अपॉइंटमेंट का अभ्यास करें और अपने फोन पर दवाई रिमाइंडर सहेजें।',
    chooseLanguage: 'अपनी भाषा चुनें',
    startButton: 'शुरू करें',
    welcomeBullets: [
      'हिंदी, तेलुगु या अंग्रेज़ी में बोलें या लिखें',
      'आसान पढ़ने के लिए बड़े अक्षर और बोलकर जवाब',
      'बिना लॉगिन के चलता है; रिमाइंडर आपके फोन में सुरक्षित रहते हैं',
    ],
    nav: {
      assistant: 'सहायक',
      facilities: 'स्वास्थ्य केंद्र',
      appointments: 'अपॉइंटमेंट',
      medicines: 'दवाइयां',
      privacy: 'गोपनीयता',
    },
    accessibility: {
      textSize: 'अक्षरों का आकार',
      normal: 'सामान्य',
      large: 'बड़ा',
      xlarge: 'बहुत बड़ा',
      voiceOn: 'आवाज़ जवाब चालू',
      voiceOff: 'आवाज़ जवाब बंद',
      languageLabel: 'भाषा',
      backToWelcome: 'मुख्य पृष्ठ',
    },
    emergency: {
      title: 'आपातकालीन चेतावनी',
      message:
        'सीने में दर्द, सांस लेने में गंभीर तकलीफ, बेहोशी, या लकवे के लक्षण (चेहरा टेढ़ा होना, हाथ में कमजोरी, बोलने में दिक्कत) होने पर तुरंत आपातकालीन मदद लें। भारत में तुरंत 112 पर कॉल करें।',
      callAction: '112 पर कॉल करें',
    },
    assistant: {
      title: 'सेहतसाथी से बोलें या लिखें',
      subtitle:
        'बोलने के लिए माइक बटन दबाएं, लिखे गए शब्दों को जांचें या बदलें, फिर "भेजें" दबाएं।',
      micStart: 'बोलने के लिए दबाएं',
      micStop: 'सुनना बंद करें',
      micListening: 'सुन रहा हूं... साफ बोलें',
      micUnsupported:
        'इस ब्राउज़र में आवाज़ से लिखने की सुविधा उपलब्ध नहीं है। आप नीचे अपना सवाल लिख सकते हैं या त्वरित विकल्प चुन सकते हैं।',
      micDeniedError:
        'माइक्रोफ़ोन की अनुमति नहीं मिली। कृपया ब्राउज़र में अनुमति दें या नीचे अपना सवाल टाइप करें।',
      micUnavailableError:
        'माइक्रोफ़ोन उपलब्ध नहीं है या किसी दूसरे ऐप में उपयोग हो रहा है। कृपया माइक्रोफ़ोन जांचें या नीचे टाइप करें।',
      micNoSpeechError:
        'कोई आवाज़ सुनाई नहीं दी। कृपया माइक दबाकर साफ बोलें या नीचे अपना सवाल लिखें।',
      micNetworkError:
        'आवाज़ पहचान सेवा से कनेक्ट नहीं हो सका। कृपया अपना इंटरनेट जांचें या नीचे टाइप करें।',
      micLangUnsupportedError:
        'इस ब्राउज़र में चुनी हुई भाषा के लिए आवाज़ से लिखने की सुविधा उपलब्ध नहीं है। कृपया नीचे टाइप करें या भाषा बदलें।',
      micGenericError:
        'आवाज़ साफ नहीं सुनाई दी। कृपया फिर से बोलें या नीचे लिखें।',
      inputLabel: 'आपका संदेश (भेजने से पहले आप शब्दों को बदल सकते हैं)',
      inputPlaceholder: 'उदाहरण: मुझे कल से बुखार है, या पास का क्लिनिक बताएं...',
      editableHint: 'भेजने से पहले ऊपर लिखे शब्दों को आप ठीक कर सकते हैं।',
      sendButton: 'भेजें',
      clearButton: 'साफ़ करें',
      replayButton: 'जवाब फिर से सुनें',
      stopSpeakingButton: 'आवाज़ रोकें',
      quickPromptsTitle: 'आम सवाल',
      quickPrompts: [
        { label: 'अस्पताल या क्लिनिक खोजें', query: 'मेरे पास अस्पताल या क्लिनिक बताओ' },
        { label: 'डेमो अपॉइंटमेंट अनुरोध', query: 'मुझे क्लिनिक अपॉइंटमेंट बुक करना है' },
        { label: 'दवाई का रिमाइंडर लगाएं', query: 'दवाई खाने का रिमाइंडर लगाना है' },
        { label: 'बुखार या बदन दर्द', query: 'मुझे बुखार और बदन दर्द है' },
        { label: 'खांसी या जुकाम', query: 'मुझे खांसी और जुकाम है' },
      ],
      greetingMessage:
        'नमस्ते! मैं सेहतसाथी हूं। आप अपनी तबीयत के बारे में पूछ सकते हैं, नमूना अस्पताल देख सकते हैं, डेमो अपॉइंटमेंट बना सकते हैं, या दवाई का समय सहेज सकते हैं।',
      disclaimerNote:
        'यह केवल सामान्य स्वास्थ्य जानकारी है — कोई डॉक्टरी जांच या दवा का पर्चा नहीं।',
      thinkingLabel: 'सरल जवाब तैयार हो रहा है...',
      geminiModeNote: 'स्मार्ट सहायक सक्रिय',
      rulesModeNote: 'ऑफ़लाइन-तैयार स्वास्थ्य गाइड सक्रिय',
      tipsTitle: 'उपयोग करने का तरीका',
      tipsList: [
        'हरे माइक बटन को दबाकर अपनी भाषा में धीरे और साफ बोलें।',
        'बॉक्स में लिखे शब्दों को जांचें और "भेजें" बटन दबाएं।',
        'जवाब दोबारा सुनने के लिए "जवाब फिर से सुनें" दबाएं।',
        'गंभीर आपात स्थिति में इंतजार न करें, तुरंत 112 पर कॉल करें।',
      ],
      clearChat: 'नई बातचीत',
    },
    facilities: {
      title: 'स्वास्थ्य केंद्र खोजें',
      sampleNoticeTitle: 'नमूना / डेमो स्वास्थ्य केंद्र सूची',
      sampleNoticeBody:
        'नीचे दिखाए गए केंद्र केवल डेमो उदाहरण हैं। ये सत्यापित असली अस्पताल या लाइव सर्च परिणाम नहीं हैं। इस प्रोटोटाइप में लाइव अस्पताल खोज जुड़ी नहीं है।',
      areaLabel: 'अपना गांव, कस्बा या क्षेत्र लिखें',
      areaPlaceholder: 'उदाहरण: पंचायत रोड, बाजार, ब्लॉक केंद्र...',
      useLocationButton: 'मेरी लोकेशन उपयोग करें',
      locatingLabel: 'लोकेशन जांची जा रही है...',
      locationSuccessNote:
        'लोकेशन की अनुमति मिल गई है। इस प्रोटोटाइप में लाइव अस्पताल खोज उपलब्ध नहीं है, इसलिए नीचे नमूना डेमो केंद्र दिखाए गए हैं।',
      locationCoordsLabel: 'आपकी लोकेशन के निर्देशांक',
      locationUnavailableNote:
        'इस समय ब्राउज़र लोकेशन उपलब्ध नहीं है और लाइव अस्पताल खोज जुड़ी नहीं है। नमूना केंद्र देखने के लिए कृपया ऊपर अपना गांव, कस्बा या क्षेत्र लिखें।',
      locationDeniedNote:
        'लोकेशन की अनुमति अस्वीकार की गई है। नमूना केंद्र देखने के लिए कृपया ऊपर दिए गए बॉक्स में अपना क्षेत्र लिखें।',
      searchButton: 'खोजें',
      filterAll: 'सभी',
      filterPhc: 'स्वास्थ्य केंद्र',
      filterHospital: 'अस्पताल',
      filterPharmacy: 'दवा दुकान',
      servicesLabel: 'उपलब्ध नमूना सेवाएं',
      requestDemoBtn: 'डेमो अपॉइंटमेंट अनुरोध करें',
      emptyTitle: 'आपकी खोज से मेल खाने वाला कोई नमूना केंद्र नहीं मिला',
      emptyBody: 'क्षेत्र का नाम हटाएं या "सभी" विकल्प चुनें।',
      resetFilters: 'सभी नमूना केंद्र दिखाएं',
    },
    appointments: {
      title: 'डेमो अपॉइंटमेंट अनुरोध',
      demoBannerTitle: 'केवल डेमो अभ्यास अनुरोध',
      demoBannerBody:
        'यहां सहेजे गए अनुरोध केवल डेमो के लिए आपके फोन में रहते हैं। यह पक्का अस्पताल बुकिंग नहीं है और किसी क्लिनिक को सूचना नहीं भेजी जाती।',
      facilityLabel: 'नमूना स्वास्थ्य केंद्र चुनें',
      selectFacilityPlaceholder: 'नमूना केंद्र चुनें...',
      dateLabel: 'पसंदीदा तारीख',
      timeSlotLabel: 'पसंदीदा समय',
      timeSlots: [
        'सुबह (9:00 AM – 11:00 AM)',
        'दोपहर से पहले (11:00 AM – 1:00 PM)',
        'दोपहर (2:00 PM – 4:00 PM)',
        'शाम (4:00 PM – 6:00 PM)',
      ],
      patientNameLabel: 'मरीज का पहला नाम या "स्वयं"',
      patientNamePlaceholder: 'उदाहरण: रमेश या स्वयं',
      phoneLabel: 'फोन नंबर (वैकल्पिक)',
      phonePlaceholder: '10 अंकों का मोबाइल नंबर (वैकल्पिक)',
      reasonLabel: 'मिलने का संक्षिप्त कारण (वैकल्पिक)',
      reasonPlaceholder: 'उदाहरण: सामान्य जांच, बुखार',
      submitButton: 'डेमो अनुरोध सहेजें',
      savedTitle: 'इस डिवाइस पर सहेजे गए डेमो अनुरोध',
      demoTag: 'डेमो अपॉइंटमेंट अनुरोध',
      notConfirmedLabel: 'डिवाइस में सहेजा गया · पक्का अस्पताल बुकिंग नहीं',
      speakSummary: 'सुनें',
      cancelRequest: 'हटाएं',
      emptyTitle: 'अभी कोई डेमो अपॉइंटमेंट अनुरोध नहीं है',
      emptyBody: 'ऊपर आसान फॉर्म भरकर इस डिवाइस पर डेमो अनुरोध सहेजें।',
      successMessage:
        'आपका डेमो अपॉइंटमेंट अनुरोध इस डिवाइस पर सहेजा गया है। ध्यान रखें, यह केवल डेमो है, पक्का अस्पताल बुकिंग नहीं।',
      validationError: 'कृपया नमूना केंद्र, तारीख, समय और नाम चुनें।',
    },
    medicines: {
      title: 'दवाई रिमाइंडर',
      browserNoticeTitle: 'महत्वपूर्ण ब्राउज़र रिमाइंडर सूचना',
      browserNoticeBody:
        'रिमाइंडर केवल इसी डिवाइस में सहेजे जाते हैं। ऐप या ब्राउज़र टैब बंद होने पर ब्राउज़र रिमाइंडर शायद न बजें। ज़रूरी दवाइयों के लिए फोन का अलार्म भी लगाएं या परिवार के सदस्य को बताएं।',
      addTitle: 'नया दवाई रिमाइंडर जोड़ें',
      editTitle: 'दवाई रिमाइंडर बदलें',
      nameLabel: 'दवाई का नाम',
      namePlaceholder: 'उदाहरण: सुबह बीपी की गोली',
      timeLabel: 'रिमाइंडर का समय',
      timePresets: [
        { label: 'सुबह 8:00', value: '08:00' },
        { label: 'दोपहर 1:00', value: '13:00' },
        { label: 'रात 8:00', value: '20:00' },
      ],
      instructionsLabel: 'निर्देश (वैकल्पिक)',
      instructionsPlaceholder: 'उदाहरण: नाश्ते के बाद 1 गोली पानी के साथ',
      instructionPresets: ['खाने के बाद', 'नाश्ते से पहले', 'सोने से पहले', 'गुनगुने पानी से'],
      saveButton: 'रिमाइंडर सहेजें',
      updateButton: 'रिमाइंडर अपडेट करें',
      cancelEditButton: 'रद्द करें',
      savedTitle: 'आपके सहेजे गए रिमाइंडर',
      editBtn: 'बदलें',
      deleteBtn: 'हटाएं',
      speakBtn: 'सुनें',
      markTakenBtn: 'आज खा ली',
      takenTodayLabel: 'आज ली गई',
      emptyTitle: 'अभी कोई दवाई रिमाइंडर नहीं है',
      emptyBody: 'अपनी रोज़ की दवाई का समय ऊपर जोड़ें ताकि आप आसानी से देख और सुन सकें।',
      validationError: 'कृपया दवाई का नाम और समय लिखें।',
      dueBannerTitle: 'अभी दवाई लेने का समय है',
      dismissDue: 'बंद करें',
    },
    permissions: {
      micTitle: 'बोलने के लिए माइक्रोफ़ोन की अनुमति दें?',
      micBody:
        'टाइप करने के बजाय बोलकर स्वास्थ्य सवाल पूछने के लिए सेहतसाथी को माइक्रोफ़ोन की अनुमति चाहिए। आपकी आवाज़ सेहतसाथी द्वारा स्टोर नहीं की जाती।',
      locationTitle: 'लोकेशन की अनुमति दें?',
      locationBody:
        'लोकेशन उपलब्ध है या नहीं यह जांचने के लिए अनुमति मांगी जा रही है। ध्यान रहे, इस प्रोटोटाइप में केवल नमूना स्वास्थ्य केंद्र दिखाए जाते हैं।',
      allowButton: 'जारी रखें और अनुमति दें',
      cancelButton: 'अभी नहीं',
    },
    privacy: {
      title: 'आपकी गोपनीयता और डिवाइस डेटा',
      points: [
        'किसी खाते या साइन-अप की जरूरत नहीं है। हम आधार या अनावश्यक मेडिकल रिकॉर्ड नहीं मांगते।',
        'आपके दवाई रिमाइंडर और डेमो अपॉइंटमेंट अनुरोध केवल आपके इसी ब्राउज़र (localStorage) में सहेजे जाते हैं।',
        'आवाज़ की सुविधा आपके ब्राउज़र की स्पीच सेवा का उपयोग करती है। भेजने से पहले आप टेक्स्ट को बदल सकते हैं।',
        'यदि सर्वर पर वैकल्पिक AI सुविधा चालू है, तो केवल आपका वर्तमान सवाल उत्तर बनाने के लिए भेजा जाता है।',
        'सेहतसाथी बीमारी की जांच (diagnosis) या दवा लिखने का काम नहीं करता। आपात स्थिति में भारत में तुरंत 112 पर कॉल करें।',
      ],
      clearDataButton: 'डिवाइस से मेरा सहेजा गया डेटा हटाएं',
      clearDataDone: 'इस डिवाइस से सहेजे गए रिमाइंडर और डेमो अनुरोध हटा दिए गए हैं।',
      closeButton: 'बंद करें',
    },
  },
};
