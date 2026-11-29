import { SampleFacility } from '../types/sehatsathi';

export const SAMPLE_FACILITIES: SampleFacility[] = [
  {
    id: 'sample-phc-1',
    category: 'phc',
    isSample: true,
    name: {
      en: 'Sample Primary Health Centre (PHC)',
      te: 'నమూనా ప్రాథమిక ఆరోగ్య కేంద్రం (PHC)',
      hi: 'नमूना प्राथमिक स्वास्थ्य केंद्र (PHC)',
    },
    typeLabel: {
      en: 'Sample PHC',
      te: 'నమూనా PHC',
      hi: 'नमूना PHC',
    },
    area: {
      en: 'Mandal Headquarters Area',
      te: 'మండల కేంద్ర ప్రాంతం',
      hi: 'ब्लॉक / मंडल क्षेत्र',
    },
    address: {
      en: 'Sample Address: Near Panchayat Office, Main Road, Demo Mandal',
      te: 'నమూనా చిరునామా: పంచాయతీ కార్యాలయం దగ్గర, మెయిన్ రోడ్, డెమో మండలం',
      hi: 'नमूना पता: पंचायत भवन के पास, मुख्य सड़क, डेमो ब्लॉक',
    },
    hours: {
      en: 'Mon–Sat · 9:00 AM – 4:00 PM',
      te: 'సోమ–శని · ఉదయం 9:00 – సాయంత్రం 4:00',
      hi: 'सोम–शनि · सुबह 9:00 – शाम 4:00',
    },
    phone: '0000-111-2201 (Demo)',
    services: {
      en: ['General Checkup', 'Fever & Cough Care', 'Maternal & Child Care', 'Basic Medicines'],
      te: ['సాధారణ పరీక్ష', 'జ్వరం & దగ్గు సంరక్షణ', 'తల్లి & శిశు సంరక్షణ', 'ప్రాథమిక మందులు'],
      hi: ['सामान्य जांच', 'बुखार और खांसी देखभाल', 'मातृ एवं शिशु देखभाल', 'बुनियादी दवाइयां'],
    },
    keywords: ['phc', 'primary', 'village', 'mandal', 'gram', 'fever', 'checkup', 'clinic'],
  },
  {
    id: 'sample-chc-2',
    category: 'hospital',
    isSample: true,
    name: {
      en: 'Sample Community Health Centre (CHC)',
      te: 'నమూనా కమ్యూనిటీ ఆరోగ్య కేంద్రం (CHC)',
      hi: 'नमूना सामुदायिक स्वास्थ्य केंद्र (CHC)',
    },
    typeLabel: {
      en: 'Sample 30-Bed Centre',
      te: 'నమూనా CHC ఆసుపత్రి',
      hi: 'नमूना CHC अस्पताल',
    },
    area: {
      en: 'Taluk / Town Centre',
      te: 'తాలూకా / పట్టణ కేంద్రం',
      hi: 'तहसील / कस्बा केंद्र',
    },
    address: {
      en: 'Sample Address: Bus Stand Road, Sector 2, Demo Town',
      te: 'నమూనా చిరునామా: బస్ స్టాండ్ రోడ్, సెక్టార్ 2, డెమో టౌన్',
      hi: 'नमूना पता: बस स्टैंड रोड, सेक्टर 2, डेमो कस्बा',
    },
    hours: {
      en: 'Open 24 Hours (Emergency Demo)',
      te: '24 గంటలు తెరిచి ఉంటుంది (డెమో)',
      hi: '24 घंटे खुला (डेमो)',
    },
    phone: '0000-111-2202 (Demo)',
    services: {
      en: ['24x7 Emergency Triage', 'Doctor Consultation', 'Lab Tests', 'X-Ray & Delivery Care'],
      te: ['24x7 అత్యవసర విభాగం', 'డాక్టర్ సంప్రదింపు', 'ల్యాబ్ పరీక్షలు', 'ప్రసవ సేవలు'],
      hi: ['24x7 आपातकालीन सेवा', 'डॉक्टर परामर्श', 'लैब जांच', 'प्रसव देखभाल'],
    },
    keywords: ['chc', 'hospital', 'town', 'taluk', 'emergency', 'lab', 'doctor', '24'],
  },
  {
    id: 'sample-sub-3',
    category: 'clinic',
    isSample: true,
    name: {
      en: 'Sample Ayushman Health & Wellness Sub-Centre',
      te: 'నమూనా ఆయుష్మాన్ ఆరోగ్య ఉపకేంద్రం',
      hi: 'नमूना आयुष्मान स्वास्थ्य उप-केंद्र',
    },
    typeLabel: {
      en: 'Sample Wellness Clinic',
      te: 'నమూనా హెల్త్ క్లినిక్',
      hi: 'नमूना स्वास्थ्य क्लिनिक',
    },
    area: {
      en: 'East Village Cluster',
      te: 'తూర్పు గ్రామ సమూహం',
      hi: 'पूर्वी ग्राम क्लस्टर',
    },
    address: {
      en: 'Sample Address: Near Government School, East Hamlet, Demo District',
      te: 'నమూనా చిరునామా: ప్రభుత్వ పాఠశాల దగ్గర, తూర్పు కాలనీ, డెమో జిల్లా',
      hi: 'नमूना पता: सरकारी स्कूल के पास, पूर्वी बस्ती, डेमो जिला',
    },
    hours: {
      en: 'Mon–Sat · 9:00 AM – 2:00 PM',
      te: 'సోమ–శని · ఉదయం 9:00 – మధ్యాహ్నం 2:00',
      hi: 'सोम–शनि · सुबह 9:00 – दोपहर 2:00',
    },
    phone: '0000-111-2203 (Demo)',
    services: {
      en: ['BP & Sugar Screening', 'ASHA / ANM Support', 'Immunization', 'Nutrition Advice'],
      te: ['బీపీ & షుగర్ పరీక్ష', 'ఆశా / ఏఎన్ఎం సహాయం', 'టీకాలు', 'పోషకాహార సలహా'],
      hi: ['बीपी और शुगर जांच', 'आशा / एएनएम सहायता', 'टीकाकरण', 'पोषण सलाह'],
    },
    keywords: ['clinic', 'wellness', 'bp', 'sugar', 'asha', 'vaccine', 'east', 'school'],
  },
  {
    id: 'sample-dh-4',
    category: 'hospital',
    isSample: true,
    name: {
      en: 'Sample District General Hospital',
      te: 'నమూనా జిల్లా జనరల్ ఆసుపత్రి',
      hi: 'नमूना जिला सामान्य अस्पताल',
    },
    typeLabel: {
      en: 'Sample District Hospital',
      te: 'నమూనా జిల్లా ఆసుపత్రి',
      hi: 'नमूना जिला अस्पताल',
    },
    area: {
      en: 'District Headquarters',
      te: 'జిల్లా కేంద్రం',
      hi: 'जिला मुख्यालय',
    },
    address: {
      en: 'Sample Address: Hospital Chowk, Civil Lines, Demo District',
      te: 'నమూనా చిరునామా: హాస్పిటల్ చౌక్, సివిల్ లైన్స్, డెమో జిల్లా',
      hi: 'नमूना पता: अस्पताल चौक, सिविल लाइंस, डेमो जिला',
    },
    hours: {
      en: 'Open 24 Hours (Demo)',
      te: '24 గంటలు తెరిచి ఉంటుంది (డెమో)',
      hi: '24 घंटे खुला (डेमो)',
    },
    phone: '0000-111-2204 (Demo)',
    services: {
      en: ['Specialist Doctors', 'Emergency Ward', 'Eye & Dental Care', 'Free Pharmacy Counter'],
      te: ['స్పెషలిస్ట్ డాక్టర్లు', 'అత్యవసర వార్డు', 'కంటి & దంత వైద్యం', 'మందుల కౌంటర్'],
      hi: ['विशेषज्ञ डॉक्टर', 'आपातकालीन वार्ड', 'नेत्र एवं दंत चिकित्सा', 'दवा काउंटर'],
    },
    keywords: ['district', 'general', 'hospital', 'specialist', 'eye', 'dental', 'emergency'],
  },
  {
    id: 'sample-pharm-5',
    category: 'pharmacy',
    isSample: true,
    name: {
      en: 'Sample Jan Aushadhi Generic Pharmacy',
      te: 'నమూనా జన ఔషధి మందుల దుకాణం',
      hi: 'नमूना जन औषधि जेनेरिक मेडिकल स्टोर',
    },
    typeLabel: {
      en: 'Sample Pharmacy',
      te: 'నమూనా మందుల దుకాణం',
      hi: 'नमूना दवाखाना',
    },
    area: {
      en: 'Market Road Area',
      te: 'మార్కెట్ రోడ్ ప్రాంతం',
      hi: 'बाजार रोड क्षेत्र',
    },
    address: {
      en: 'Sample Address: Shop 4, Weekly Market Lane, Demo Town',
      te: 'నమూనా చిరునామా: షాప్ 4, వారపు సంత వీధి, డెమో టౌన్',
      hi: 'नमूना पता: दुकान 4, साप्ताहिक बाजार गली, डेमो कस्बा',
    },
    hours: {
      en: 'Daily · 8:00 AM – 9:00 PM',
      te: 'ప్రతిరోజూ · ఉదయం 8:00 – రాత్రి 9:00',
      hi: 'प्रतिदिन · सुबह 8:00 – रात 9:00',
    },
    phone: '0000-111-2205 (Demo)',
    services: {
      en: ['Affordable Generic Medicines', 'ORS & First Aid', 'Prescription Refill Guidance'],
      te: ['తక్కువ ధర మందులు', 'ORS & ప్రథమ చికిత్స', 'మందుల సూచన సహాయం'],
      hi: ['किफायती जेनेरिक दवाइयां', 'ORS और प्राथमिक चिकित्सा', 'दवा रीफिल सहायता'],
    },
    keywords: ['pharmacy', 'medicine', 'medical', 'store', 'jan aushadhi', 'ors', 'tablet', 'market'],
  },
];
