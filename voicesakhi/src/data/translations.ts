import type { FarmingTipItem, Language, TopicFilter } from "../types.ts";

export interface LocalizedStrings {
  brandName: string;
  navAsk: string;
  navDisease: string;
  navTips: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  tapToSpeak: string;
  listeningText: string;
  recordingText: string;
  transcribingText: string;
  tapToStop: string;
  askPlaceholder: string;
  sendButton: string;
  autoSpeakLabel: string;
  clearChat: string;
  confirmClear: string;
  cancelLabel: string;
  listenLabel: string;
  stopAudioLabel: string;
  loadingAnswer: string;
  loadingAudio: string;
  emptyChatTitle: string;
  emptyChatHint: string;
  weatherNotice: string;
  topicLabels: Record<TopicFilter, string>;
  quickQuestionsTitle: string;
  quickQuestions: Array<{ label: string; prompt: string; topic: TopicFilter }>;
  diseaseTitle: string;
  diseaseSubtitle: string;
  takePhotoLabel: string;
  choosePhotoLabel: string;
  sampleLeafLabel: string;
  notesLabel: string;
  notesPlaceholder: string;
  analyzePhotoBtn: string;
  analyzingPhoto: string;
  clearPhotoBtn: string;
  photoGuideTitle: string;
  photoGuideBullets: string[];
  uncertaintyHeading: string;
  cropObservedLabel: string;
  visibleSymptomsLabel: string;
  possibleCausesLabel: string;
  safeStepsLabel: string;
  askFollowupBtn: string;
  invalidPlantNotice: string;
  tipsTitle: string;
  tipsSubtitle: string;
  tipCategories: Record<"all" | "fertilizer" | "irrigation" | "crop_management", string>;
  askAboutTipBtn: string;
  helplineNote: string;
  micErrorFallback: string;
}

export const LANGUAGE_OPTIONS: Array<{ code: Language; nativeLabel: string; shortLabel: string; speechCode: string }> = [
  { code: "te", nativeLabel: "తెలుగు", shortLabel: "తె", speechCode: "te-IN" },
  { code: "hi", nativeLabel: "हिन्दी", shortLabel: "हि", speechCode: "hi-IN" },
  { code: "en", nativeLabel: "English", shortLabel: "EN", speechCode: "en-IN" },
];

export const TRANSLATIONS: Record<Language, LocalizedStrings> = {
  en: {
    brandName: "VoiceSakhi",
    navAsk: "Ask VoiceSakhi",
    navDisease: "Crop Disease Help",
    navTips: "Farming Tips",
    heroEyebrow: "Multilingual Farming Companion · Telugu · Hindi · English",
    heroTitle: "Ask your farming questions by voice, text, or crop photo.",
    heroSubtitle:
      "Get simple, practical guidance on fertilizers, irrigation, pest care, and crop health in your preferred language.",
    tapToSpeak: "Tap to Speak",
    listeningText: "Listening... Speak clearly",
    recordingText: "Recording voice... Tap when finished",
    transcribingText: "Converting your voice to text...",
    tapToStop: "Tap to Stop",
    askPlaceholder: "Type or speak your question (e.g., How much urea for paddy at tillering?)",
    sendButton: "Ask",
    autoSpeakLabel: "Speak replies aloud",
    clearChat: "Clear Chat",
    confirmClear: "Yes, Clear All",
    cancelLabel: "Cancel",
    listenLabel: "Listen",
    stopAudioLabel: "Stop",
    loadingAnswer: "VoiceSakhi is preparing your answer...",
    loadingAudio: "Preparing audio...",
    emptyChatTitle: "Ready to help on your farm",
    emptyChatHint: "Tap the green microphone button to ask by voice, or choose a common topic below.",
    weatherNotice:
      "Note: VoiceSakhi does not provide live weather forecasts or mandi rates. Check IMD Mausam, Meghdoot, or Kisan Call Centre (1800-180-1551) for local forecasts.",
    topicLabels: {
      general: "All Topics",
      fertilizer: "Fertilizer",
      irrigation: "Irrigation",
      crop_management: "Crop Care",
    },
    quickQuestionsTitle: "Common farmer questions",
    quickQuestions: [
      {
        label: "Paddy fertilizer schedule",
        prompt: "What is a balanced fertilizer schedule per acre for paddy from transplanting to panicle stage?",
        topic: "fertilizer",
      },
      {
        label: "Drip irrigation for vegetables",
        prompt: "How should I plan drip irrigation timing and duration for tomato and chilli crops?",
        topic: "irrigation",
      },
      {
        label: "Yellowing cotton leaves",
        prompt: "My cotton leaves are turning yellow along the edges. What common reasons should I check first?",
        topic: "crop_management",
      },
      {
        label: "Safe neem spray preparation",
        prompt: "How do I safely prepare and spray neem oil for early sucking pests in vegetable crops?",
        topic: "crop_management",
      },
    ],
    diseaseTitle: "Crop Disease Help",
    diseaseSubtitle:
      "Upload or click a clear daylight photo of affected leaves, stems, or fruits for visual observations and safe next steps.",
    takePhotoLabel: "Open Camera",
    choosePhotoLabel: "Upload Photo",
    sampleLeafLabel: "Use Sample Leaf",
    notesLabel: "Crop name or extra details (optional)",
    notesPlaceholder: "e.g., Chilli crop, 45 days old, spots started on lower leaves",
    analyzePhotoBtn: "Inspect Crop Photo",
    analyzingPhoto: "Inspecting photo carefully...",
    clearPhotoBtn: "Remove",
    photoGuideTitle: "How to take a clear crop photo",
    photoGuideBullets: [
      "Hold the leaf steady in bright natural daylight without harsh shadows.",
      "Keep one or two affected leaves close to the camera so spots or insects are sharp.",
      "Avoid blurry movement; take a second photo of the leaf underside if pests are suspected.",
    ],
    uncertaintyHeading: "Important: Photo guidance is not a confirmed diagnosis",
    cropObservedLabel: "Observed plant / part",
    visibleSymptomsLabel: "Visible symptoms",
    possibleCausesLabel: "Possible causes to check",
    safeStepsLabel: "Safe immediate steps",
    askFollowupBtn: "Ask follow-up in Chat",
    invalidPlantNotice:
      "This photo does not clearly show a crop leaf or plant symptom. Please upload a closer daylight photo of the plant.",
    tipsTitle: "Farming Tips",
    tipsSubtitle:
      "Practical field guidance on soil nutrition, water saving, and integrated crop care. Listen aloud or ask VoiceSakhi for your specific crop.",
    tipCategories: {
      all: "All Guides",
      fertilizer: "Fertilizers",
      irrigation: "Irrigation",
      crop_management: "Crop Care",
    },
    askAboutTipBtn: "Ask VoiceSakhi about this",
    helplineNote:
      "For local soil testing, exact pesticide dosages, or emergency support, call the toll-free Kisan Call Centre: 1800-180-1551 or visit your nearest Krishi Vigyan Kendra (KVK).",
    micErrorFallback: "Microphone access was blocked or unavailable. Please allow microphone permission or type your question.",
  },
  te: {
    brandName: "వాయిస్‌సఖి",
    navAsk: "వాయిస్‌సఖిని అడగండి",
    navDisease: "పంట రోగ సహాయం",
    navTips: "వ్యవసాయ సూచనలు",
    heroEyebrow: "రైతుల బహుభాషా సహాయకి · తెలుగు · हिन्दी · English",
    heroTitle: "మీ వ్యవసాయ సందేహాలను మాట ద్వారా, టెక్స్ట్ ద్వారా లేదా పంట ఫోటోతో అడగండి.",
    heroSubtitle:
      "ఎరువులు, నీటి పారుదల, పురుగుల నివారణ మరియు పంట సంరక్షణపై మీ భాషలో సులభమైన సలహాలు పొందండి.",
    tapToSpeak: "మాట్లాడటానికి నొక్కండి",
    listeningText: "వింటున్నాము... స్పష్టంగా మాట్లాడండి",
    recordingText: "రికార్డ్ అవుతోంది... పూర్తయిన తర్వాత నొక్కండి",
    transcribingText: "మీ మాటను టెక్స్ట్‌గా మారుస్తున్నాము...",
    tapToStop: "ఆపడానికి నొక్కండి",
    askPlaceholder: "మీ ప్రశ్న టైప్ చేయండి లేదా మైక్ నొక్కి అడగండి (ఉదా: వరిలో యూరియా ఎప్పుడు వేయాలి?)",
    sendButton: "అడగండి",
    autoSpeakLabel: "సమాధానం వినిపించండి",
    clearChat: "చాట్ తొలగించు",
    confirmClear: "అవును, తొలగించు",
    cancelLabel: "రద్దు",
    listenLabel: "వినండి",
    stopAudioLabel: "ఆపండి",
    loadingAnswer: "వాయిస్‌సఖి సమాధానం సిద్ధం చేస్తోంది...",
    loadingAudio: "ఆడియో సిద్ధమవుతోంది...",
    emptyChatTitle: "మీ పంట సహాయం కోసం సిద్ధంగా ఉన్నాము",
    emptyChatHint: "మాట్లాడి అడగడానికి ఆకుపచ్చ మైక్ బటన్ నొక్కండి లేదా కింది ప్రశ్నల్లో ఒకదాన్ని ఎంచుకోండి.",
    weatherNotice:
      "గమనిక: వాయిస్‌సఖి లైవ్ వాతావరణ సమాచారం లేదా మార్కెట్ ధరలను ఇవ్వదు. స్థానిక వాతావరణం కోసం IMD Mausam, మేఘదూత్ లేదా కిసాన్ కాల్ సెంటర్ (1800-180-1551) చూడండి.",
    topicLabels: {
      general: "అన్ని అంశాలు",
      fertilizer: "ఎరువులు",
      irrigation: "నీటి పారుదల",
      crop_management: "పంట సంరక్షణ",
    },
    quickQuestionsTitle: "రైతులు తరచుగా అడిగే ప్రశ్నలు",
    quickQuestions: [
      {
        label: "వరి ఎరువుల షెడ్యూల్",
        prompt: "వరి నాట్లు వేసినప్పటి నుండి గింజ పట్టే దశ వరకు ఎకరానికి ఎరువులు ఎలా వేయాలి?",
        topic: "fertilizer",
      },
      {
        label: "కూరగాయలకు డ్రిప్ నీరు",
        prompt: "టమాటా మరియు మిర్చి పంటలకు డ్రిప్ ఇరిగేషన్ ఎంత సమయం, ఎన్ని రోజులకు ఇవ్వాలి?",
        topic: "irrigation",
      },
      {
        label: "పత్తి ఆకులు పసుపు రంగు",
        prompt: "మా పత్తి ఆకుల అంచులు పసుపు రంగులోకి మారుతున్నాయి. ముందుగా ఏ కారణాలు చూడాలి?",
        topic: "crop_management",
      },
      {
        label: "వేప నూనె పిచికారీ",
        prompt: "కూరగాయల పంటలో రసం పీల్చే పురుగుల కోసం వేప నూనె ద్రావణం సురక్షితంగా ఎలా తయారు చేయాలి?",
        topic: "crop_management",
      },
    ],
    diseaseTitle: "పంట రోగ సహాయం",
    diseaseSubtitle:
      "ఆకులు, కాండం లేదా కాయలపై కనిపించే లక్షణాల స్పష్టమైన ఫోటో అప్‌లోడ్ చేసి సురక్షిత సూచనలు పొందండి.",
    takePhotoLabel: "కెమెరా తెరవండి",
    choosePhotoLabel: "ఫోటో ఎంచుకోండి",
    sampleLeafLabel: "నమూనా ఆకు చూడండి",
    notesLabel: "పంట పేరు లేదా వివరాలు (ఐచ్ఛికం)",
    notesPlaceholder: "ఉదా: మిర్చి పంట, 45 రోజులు, కింది ఆకులపై మచ్చలు వచ్చాయి",
    analyzePhotoBtn: "ఫోటో పరిశీలించండి",
    analyzingPhoto: "పంట ఫోటోను పరిశీలిస్తున్నాము...",
    clearPhotoBtn: "తొలగించు",
    photoGuideTitle: "స్పష్టమైన పంట ఫోటో ఎలా తీయాలి",
    photoGuideBullets: [
      "నీడలు లేకుండా పగటి వెలుతురులో ఆకును స్థిరంగా పట్టుకుని ఫోటో తీయండి.",
      "మచ్చలు లేదా పురుగులు స్పష్టంగా కనిపించేలా ఒకటి లేదా రెండు ఆకులను దగ్గరగా చూపండి.",
      "పురుగులు అనుమానం ఉంటే ఆకు కింది భాగం ఫోటో కూడా తీయండి.",
    ],
    uncertaintyHeading: "ముఖ్య గమనిక: ఫోటో పరిశీలన ఖచ్చితమైన నిర్ధారణ కాదు",
    cropObservedLabel: "కనిపిస్తున్న పంట / భాగం",
    visibleSymptomsLabel: "కనిపిస్తున్న లక్షణాలు",
    possibleCausesLabel: "పరిశీలించాల్సిన సంభావ్య కారణాలు",
    safeStepsLabel: "వెంటనే తీసుకోవాల్సిన సురక్షిత చర్యలు",
    askFollowupBtn: "చాట్‌లో తదుపరి ప్రశ్న అడగండి",
    invalidPlantNotice:
      "ఈ ఫోటోలో పంట ఆకు లేదా మొక్క లక్షణాలు స్పష్టంగా కనిపించడం లేదు. దయచేసి పగటి వెలుతురులో మొక్క దగ్గరి ఫోటో అప్‌లోడ్ చేయండి.",
    tipsTitle: "వ్యవసాయ సూచనలు",
    tipsSubtitle:
      "నేల పోషకాలు, నీటి పొదుపు మరియు సమగ్ర పంట సంరక్షణపై ఉపయోగకరమైన సలహాలు. ఆడియోలో వినండి లేదా మీ పంట గురించి అడగండి.",
    tipCategories: {
      all: "అన్ని సూచనలు",
      fertilizer: "ఎరువులు",
      irrigation: "నీటి పారుదల",
      crop_management: "పంట సంరక్షణ",
    },
    askAboutTipBtn: "దీనిపై వాయిస్‌సఖిని అడగండి",
    helplineNote:
      "స్థానిక భూసార పరీక్ష, ఖచ్చితమైన మందు మోతాదు లేదా అత్యవసర సలహాల కోసం ఉచిత కిసాన్ కాల్ సెంటర్ 1800-180-1551 కు ఫోన్ చేయండి లేదా సమీప KVK ను సంప్రదించండి.",
    micErrorFallback: "మైక్రోఫోన్ అనుమతి లేదు లేదా అందుబాటులో లేదు. దయచేసి అనుమతి ఇవ్వండి లేదా టైప్ చేసి అడగండి.",
  },
  hi: {
    brandName: "वॉयससखी",
    navAsk: "वॉयससखी से पूछें",
    navDisease: "फसल रोग सहायता",
    navTips: "खेती के सुझाव",
    heroEyebrow: "किसानों की बहुभाषी सहायक · తెలుగు · हिन्दी · English",
    heroTitle: "अपनी खेती से जुड़े सवाल बोलकर, लिखकर या फसल की फोटो भेजकर पूछें।",
    heroSubtitle:
      "खाद, सिंचाई, कीट नियंत्रण और फसल देखभाल की आसान और उपयोगी जानकारी अपनी भाषा में पाएं।",
    tapToSpeak: "बोलने के लिए दबाएं",
    listeningText: "सुन रहे हैं... साफ बोलें",
    recordingText: "आवाज रिकॉर्ड हो रही है... बोलने के बाद दबाएं",
    transcribingText: "आपकी आवाज को लिखा जा रहा है...",
    tapToStop: "रोकने के लिए दबाएं",
    askPlaceholder: "अपना सवाल लिखें या माइक से पूछें (जैसे: धान में यूरिया कब डालें?)",
    sendButton: "पूछें",
    autoSpeakLabel: "जवाब बोलकर सुनाएं",
    clearChat: "चैट साफ करें",
    confirmClear: "हाँ, सब हटाएं",
    cancelLabel: "रद्द करें",
    listenLabel: "सुनें",
    stopAudioLabel: "रोकें",
    loadingAnswer: "वॉयससखी आपका जवाब तैयार कर रही है...",
    loadingAudio: "आवाज तैयार हो रही है...",
    emptyChatTitle: "आपकी खेती में मदद के लिए तैयार",
    emptyChatHint: "बोलकर पूछने के लिए हरा माइक बटन दबाएं, या नीचे दिए सामान्य विषयों में से चुनें।",
    weatherNotice:
      "नोट: वॉयससखी लाइव मौसम या मंडी भाव नहीं बताती। ताजा मौसम के लिए IMD मौसम, मेघदूत ऐप या किसान कॉल सेंटर (1800-180-1551) देखें।",
    topicLabels: {
      general: "सभी विषय",
      fertilizer: "खाद एवं पोषण",
      irrigation: "सिंचाई",
      crop_management: "फसल देखभाल",
    },
    quickQuestionsTitle: "किसानों के प्रमुख सवाल",
    quickQuestions: [
      {
        label: "धान में खाद की मात्रा",
        prompt: "धान में रोपाई से बाली निकलने तक प्रति एकड़ संतुलित खाद कब और कितनी डालनी चाहिए?",
        topic: "fertilizer",
      },
      {
        label: "सब्जियों में ड्रिप सिंचाई",
        prompt: "टमाटर और मिर्च की फसल में ड्रिप सिंचाई का सही समय और अवधि क्या रखनी चाहिए?",
        topic: "irrigation",
      },
      {
        label: "कपास के पत्ते पीले पड़ना",
        prompt: "मेरी कपास की पत्तियां किनारों से पीली पड़ रही हैं। पहले किन कारणों की जांच करनी चाहिए?",
        topic: "crop_management",
      },
      {
        label: "नीम तेल का छिड़काव",
        prompt: "सब्जियों में रस चूसने वाले कीटों के लिए नीम का घोल सुरक्षित तरीके से कैसे बनाएं?",
        topic: "crop_management",
      },
    ],
    diseaseTitle: "फसल रोग सहायता",
    diseaseSubtitle:
      "प्रभावित पत्ती, तने या फल की दिन की रोशनी में साफ फोटो अपलोड करें और शुरुआती देखभाल की जानकारी पाएं।",
    takePhotoLabel: "कैमरा खोलें",
    choosePhotoLabel: "फोटो चुनें",
    sampleLeafLabel: "उदाहरण पत्ती देखें",
    notesLabel: "फसल का नाम या विवरण (वैकल्पिक)",
    notesPlaceholder: "जैसे: मिर्च की फसल, 45 दिन की, निचली पत्तियों पर धब्बे हैं",
    analyzePhotoBtn: "फोटो की जांच करें",
    analyzingPhoto: "फोटो की सावधानी से जांच हो रही है...",
    clearPhotoBtn: "हटाएं",
    photoGuideTitle: "साफ फसल फोटो कैसे लें",
    photoGuideBullets: [
      "तेज छाया के बिना दिन की साफ रोशनी में पत्ती को स्थिर रखकर फोटो लें।",
      "धब्बे या कीट साफ दिखने के लिए कैमरे को 1-2 प्रभावित पत्तियों के पास रखें।",
      "कीट का संदेह हो तो पत्ती के निचले हिस्से की फोटो भी लें।",
    ],
    uncertaintyHeading: "जरूरी सूचना: फोटो जांच पक्का निदान नहीं है",
    cropObservedLabel: "दिख रही फसल / भाग",
    visibleSymptomsLabel: "दिख रहे लक्षण",
    possibleCausesLabel: "संभावित कारण जिनकी जांच करें",
    safeStepsLabel: "तुरंत करने योग्य सुरक्षित उपाय",
    askFollowupBtn: "चैट में आगे सवाल पूछें",
    invalidPlantNotice:
      "इस फोटो में फसल की पत्ती या पौधे के लक्षण साफ नहीं दिख रहे हैं। कृपया दिन की रोशनी में पौधे की साफ फोटो अपलोड करें।",
    tipsTitle: "खेती के सुझाव",
    tipsSubtitle:
      "मिट्टी के पोषण, पानी की बचत और फसल देखभाल के व्यावहारिक सुझाव। सुनें या अपनी फसल के बारे में पूछें।",
    tipCategories: {
      all: "सभी सुझाव",
      fertilizer: "खाद",
      irrigation: "सिंचाई",
      crop_management: "फसल देखभाल",
    },
    askAboutTipBtn: "इस पर वॉयससखी से पूछें",
    helplineNote:
      "मिट्टी जांच, सटीक दवा मात्रा या किसी भी कृषि सहायता के लिए टोल-फ्री किसान कॉल सेंटर 1800-180-1551 पर कॉल करें या नजदीकी कृषि विज्ञान केंद्र (KVK) जाएं।",
    micErrorFallback: "माइक्रोफोन की अनुमति नहीं मिली या उपलब्ध नहीं है। कृपया अनुमति दें या टाइप करके पूछें।",
  },
};

export const FARMING_TIPS: Record<Language, FarmingTipItem[]> = {
  en: [
    {
      id: "tip-soil-test",
      category: "fertilizer",
      title: "Test Soil Before Basal Fertilizer",
      summary: "Applying urea or DAP based on a Soil Health Card prevents root burn and cuts excess fertilizer cost.",
      steps: [
        "Collect soil samples from 5–6 spots in your field at 6-inch depth after harvest.",
        "Apply full phosphorus and potash at sowing/transplanting, and split nitrogen (urea) into 2–3 doses.",
        "Mix well-decomposed farmyard manure or compost before final ploughing to hold moisture and nutrients.",
      ],
      askPrompt: "How do I split nitrogen, phosphorus, and potash doses safely for my main crop based on soil health?",
    },
    {
      id: "tip-micronutrients",
      category: "fertilizer",
      title: "Watch for Zinc & Iron Deficiency",
      summary: "Yellowing between leaf veins or stunted early growth often signals micronutrient gaps rather than nitrogen shortage.",
      steps: [
        "In paddy and maize, check young leaves for whitish-yellow streaks or stunted tillers.",
        "Keep organic matter high so soil microbes release micronutrients naturally.",
        "Confirm deficiency with your local KVK before spraying zinc sulphate or chelated micronutrients.",
      ],
      askPrompt: "How can I tell the difference between nitrogen deficiency and zinc deficiency in standing crops?",
    },
    {
      id: "tip-critical-stages",
      category: "irrigation",
      title: "Prioritize Critical Growth Stages",
      summary: "Giving timely light irrigation at flowering and grain-filling protects yield much better than heavy flooding.",
      steps: [
        "In wheat and pulses, prioritize irrigation at crown-root initiation, flowering, and pod/grain filling.",
        "Irrigate early morning or late evening to reduce evaporation loss in warm weather.",
        "Avoid standing water around vegetable stems to prevent root rot and wilt.",
      ],
      askPrompt: "What are the most critical irrigation stages for paddy, wheat, and pulse crops?",
    },
    {
      id: "tip-mulching-drip",
      category: "irrigation",
      title: "Save Water with Mulching & Clean Emitters",
      summary: "Straw or plastic mulch keeps root zones cool and cuts weed growth alongside drip lines.",
      steps: [
        "Cover soil ridges with dry crop residue or straw (3–4 cm layer) to reduce moisture evaporation.",
        "Check drip emitters weekly and flush main lines to prevent salt or sand blockage.",
        "Ensure field drainage channels stay clear before heavy monsoon spells.",
      ],
      askPrompt: "How can I use crop residue mulching and drip maintenance to save water in summer vegetables?",
    },
    {
      id: "tip-seed-treatment",
      category: "crop_management",
      title: "Seed Selection & Pre-Sowing Care",
      summary: "Healthy, treated seeds give uniform germination and stronger protection against soil-borne fungi.",
      steps: [
        "Use certified seeds suited to your district's season (Kharif or Rabi).",
        "Treat seeds with Trichoderma bio-agent or recommended seed treatment before sowing.",
        "Maintain proper row-to-row spacing so sunlight and air reach lower leaves.",
      ],
      askPrompt: "How do I do Trichoderma seed treatment safely before sowing pulses or vegetables?",
    },
    {
      id: "tip-ipm",
      category: "crop_management",
      title: "Early Pest Scouting (IPM)",
      summary: "Weekly field walks and sticky traps catch pests early before heavy chemical sprays are needed.",
      steps: [
        "Inspect 10–15 random plants twice a week, checking both upper and lower leaf surfaces.",
        "Install yellow sticky traps for whiteflies/aphids and pheromone traps for fruit or stem borers.",
        "Start with neem-based sprays (1500 ppm azadirachtin) at early infestation and protect friendly ladybugs.",
      ],
      askPrompt: "How many yellow sticky traps and pheromone traps should I place per acre for vegetable crops?",
    },
  ],
  te: [
    {
      id: "tip-soil-test",
      category: "fertilizer",
      title: "ఎరువుల ముందు భూసార పరీక్ష చేయించండి",
      summary: "సాయిల్ హెల్త్ కార్డ్ ఆధారంగా యూరియా, డీఏపీ వేస్తే ఖర్చు తగ్గి మొక్కలకు సమతుల్య పోషణ అందుతుంది.",
      steps: [
        "పంట కోత తర్వాత పొలంలోని 5–6 చోట్ల 6 అంగుళాల లోతు నుండి మట్టి నమూనాలు సేకరించండి.",
        "భాస్వరం మరియు పొటాష్ ఎరువులను నాటు/విత్తే సమయంలో వేసి, నత్రజనిని 2–3 దఫాలుగా వేయండి.",
        "చివరి దుక్కిలో బాగా చివికిన పశువుల ఎరువు లేదా కంపోస్టు కలపడం వల్ల నేల తేమ నిలుస్తుంది.",
      ],
      askPrompt: "భూసార పరీక్ష ఆధారంగా వరి లేదా పత్తిలో నత్రజని, భాస్వరం, పొటాష్ ఎరువులను దఫాలుగా ఎలా వేయాలి?",
    },
    {
      id: "tip-micronutrients",
      category: "fertilizer",
      title: "జింక్ మరియు ఇనుప ధాతువు లోపాలను గుర్తించండి",
      summary: "ఆకుల ఈనెల మధ్య పసుపు రంగు రావడం లేదా పిలకలు తగ్గడం సూక్ష్మపోషకాల లోపానికి సంకేతం కావచ్చు.",
      steps: [
        "వరి మరియు మొక్కజొన్నలో కొత్త ఆకులపై తెల్లటి లేదా పసుపు గీతలు ఉన్నాయో గమనించండి.",
        "సేంద్రియ ఎరువులు వాడటం వల్ల నేలలో సూక్ష్మపోషకాలు మొక్కలకు సులభంగా అందుతాయి.",
        "జింక్ సల్ఫేట్ పిచికారీ చేసే ముందు స్థానిక KVK లేదా వ్యవసాయ అధికారి సలహా తీసుకోండి.",
      ],
      askPrompt: "వరిలో నత్రజని లోపానికి మరియు జింక్ లోపానికి తేడా ఎలా గుర్తించాలి?",
    },
    {
      id: "tip-critical-stages",
      category: "irrigation",
      title: "కీలక దశల్లో సమయానికి నీరు ఇవ్వండి",
      summary: "పూత మరియు గింజ పట్టే దశల్లో తేలికపాటి తడి ఇవ్వడం వల్ల దిగుబడి మెరుగ్గా ఉంటుంది.",
      steps: [
        "పప్పుధాన్యాలు మరియు తృణధాన్యాల్లో పూత మరియు కాయ/గింజ పట్టే దశలో నీటి లోటు రాకుండా చూడండి.",
        "ఆవిరి నష్టం తగ్గడానికి ఉదయం లేదా సాయంత్రం వేళల్లో నీరు పెట్టండి.",
        "కూరగాయల మొక్కల మొదట్లో నీరు నిల్వ ఉండకుండా చూస్తే వేరు కుళ్ళు తగ్గుతుంది.",
      ],
      askPrompt: "వరి, పత్తి మరియు పప్పుధాన్య పంటల్లో నీరు తప్పనిసరిగా ఇవ్వాల్సిన కీలక దశలు ఏవి?",
    },
    {
      id: "tip-mulching-drip",
      category: "irrigation",
      title: "మల్చింగ్ మరియు డ్రిప్ శుభ్రతతో నీటి పొదుపు",
      summary: "గడ్డి లేదా మల్చింగ్ షీట్ వాడటం వల్ల నేలలో తేమ నిలిచి కలుపు కూడా తగ్గుతుంది.",
      steps: [
        "చెట్టు మొదళ్ల చుట్టూ ఎండిన గడ్డి లేదా పంట అవశేషాలతో 3–4 సెం.మీ. మల్చింగ్ వేయండి.",
        "డ్రిప్ లైన్లు మరియు డ్రిప్పర్లలో ఉప్పు, మట్టి అడ్డుకోకుండా వారానికి ఒకసారి ఫ్లష్ చేయండి.",
        "భారీ వర్షాలకు ముందే పొలంలో అదనపు నీరు పోయే కాలువలు శుభ్రంగా ఉంచుకోండి.",
      ],
      askPrompt: "కూరగాయల తోటలో గడ్డి మల్చింగ్ మరియు డ్రిప్ ఇరిగేషన్ ద్వారా నీరు ఎలా ఆదా చేయాలి?",
    },
    {
      id: "tip-seed-treatment",
      category: "crop_management",
      title: "విత్తన ఎంపిక మరియు విత్తన శుద్ధి",
      summary: "మంచి నాణ్యత గల విత్తనాలను విత్తన శుద్ధి చేసి వేస్తే వేరు తెగుళ్లు తగ్గుతాయి.",
      steps: [
        "మీ ప్రాంతానికి మరియు సీజన్‌కు (ఖరీఫ్ / రబీ) సరిపోయే సర్టిఫైడ్ విత్తనాలను ఎంచుకోండి.",
        "విత్తే ముందు ట్రైకోడెర్మా జీవ నాశినితో విత్తన శుద్ధి చేయడం చాలా సురక్షితం.",
        "మొక్కల మధ్య సరైన దూరం ఉంచితే గాలి, వెలుతురు బాగా తగులుతాయి.",
      ],
      askPrompt: "విత్తన శుద్ధి కోసం ట్రైకోడెర్మాను సురక్షితంగా ఎలా కలపాలి?",
    },
    {
      id: "tip-ipm",
      category: "crop_management",
      title: "సమగ్ర సస్యరక్షణ (IPM) తో పురుగుల నియంత్రణ",
      summary: "వారానికి రెండుసార్లు పొలం పరిశీలించడం మరియు ఎరలు వాడటం వల్ల రసాయన మందుల ఖర్చు తగ్గుతుంది.",
      steps: [
        "వారానికి రెండుసార్లు 10–15 మొక్కల ఆకుల పైభాగం మరియు కింది భాగాన్ని పరిశీలించండి.",
        "తెల్లదోమ, పేనుబంక కోసం పసుపు రంగు జిగురు అట్టలు, కాయతొలుచు పురుగుకు లింగాకర్షక బుట్టలు పెట్టండి.",
        "ప్రారంభ దశలో వేప నూనె పిచికారీ చేసి మిత్ర పురుగులను (లేడీబగ్) కాపాడుకోండి.",
      ],
      askPrompt: "కూరగాయల పంటలో ఎకరానికి ఎన్ని పసుపు జిగురు అట్టలు మరియు లింగాకర్షక బుట్టలు పెట్టాలి?",
    },
  ],
  hi: [
    {
      id: "tip-soil-test",
      category: "fertilizer",
      title: "बुवाई से पहले मिट्टी की जांच कराएं",
      summary: "मृदा स्वास्थ्य कार्ड के अनुसार यूरिया और डीएपी डालने से फसल को सही पोषण मिलता है और खर्च घटता है।",
      steps: [
        "कटाई के बाद खेत के 5–6 स्थानों से 6 इंच गहराई की मिट्टी का नमूना लें।",
        "फास्फोरस और पोटाश की पूरी मात्रा बुवाई के समय दें, तथा यूरिया को 2–3 बार में बांटकर डालें।",
        "अंतिम जुताई से पहले अच्छी तरह सड़ी गोबर की खाद या कम्पोस्ट मिलाएं।",
      ],
      askPrompt: "मिट्टी जांच के अनुसार धान या गेहूं में एनपीके और यूरिया की खुराक को कैसे बांटकर डालें?",
    },
    {
      id: "tip-micronutrients",
      category: "fertilizer",
      title: "जिंक और आयरन की कमी को पहचानें",
      summary: "पत्तियों की नसों के बीच पीलापन या कम कल्ले निकलना सूक्ष्म पोषक तत्वों की कमी का संकेत हो सकता है।",
      steps: [
        "धान और मक्का की नई पत्तियों पर हल्की सफेद या पीली धारियां ध्यान से देखें।",
        "खेत में जैविक खाद बढ़ाने से मिट्टी के सूक्ष्म पोषक तत्व पौधों को आसानी से मिलते हैं।",
        "जिंक सल्फेट का छिड़काव करने से पहले नजदीकी केवीके या कृषि अधिकारी से सलाह लें।",
      ],
      askPrompt: "खड़ी फसल में नाइट्रोजन की कमी और जिंक की कमी में अंतर कैसे पहचानें?",
    },
    {
      id: "tip-critical-stages",
      category: "irrigation",
      title: "फसल की मुख्य अवस्थाओं में सिंचाई करें",
      summary: "फूल और दाना भरते समय हल्की सिंचाई करने से पैदावार सुरक्षित रहती है और पानी भी बचता है।",
      steps: [
        "गेहूं और दलहन में जड़ जमने, फूल आने और फली/दाना भरते समय पानी की कमी न होने दें।",
        "भाप से नुकसान कम करने के लिए सिंचाई सुबह जल्दी या शाम के समय करें।",
        "सब्जियों की जड़ों के पास पानी जमा न होने दें, वरना उकठा व जड़ सड़न हो सकती है।",
      ],
      askPrompt: "गेहूं, धान और दाल वाली फसलों में सिंचाई की सबसे जरूरी अवस्थाएं कौन सी हैं?",
    },
    {
      id: "tip-mulching-drip",
      category: "irrigation",
      title: "मल्चिंग और ड्रिप सफाई से जल संरक्षण",
      summary: "पुआल या फसल अवशेष की मल्चिंग जड़ों को ठंडा रखती है और खरपतवार को कम करती है।",
      steps: [
        "मेड़ों पर सूखी पराली या फसल अवशेष की 3–4 सेमी परत बिछाकर नमी बचाएं।",
        "ड्रिप पाइप और ड्रिपर जाम न हों, इसके लिए सप्ताह में एक बार मुख्य लाइन फ्लश करें।",
        "तेज बारिश से पहले खेत से अतिरिक्त पानी निकलने की नालियां साफ रखें।",
      ],
      askPrompt: "सब्जियों की खेती में मल्चिंग और ड्रिप की देखभाल से पानी की बचत कैसे करें?",
    },
    {
      id: "tip-seed-treatment",
      category: "crop_management",
      title: "सही बीज और बुवाई पूर्व बीजोपचार",
      summary: "प्रमाणित बीज और जैविक बीजोपचार से अंकुरण अच्छा होता है और मिट्टी जनित रोग कम होते हैं।",
      steps: [
        "अपने जिले और मौसम (खरीफ या रबी) के अनुकूल प्रमाणित किस्म का बीज चुनें।",
        "बुवाई से पहले ट्राइकोडर्मा से बीज उपचार करना सुरक्षित और किफायती रहता है।",
        "कतार से कतार की सही दूरी रखें ताकि हवा और धूप निचली पत्तियों तक पहुंचे।",
      ],
      askPrompt: "दलहन या सब्जियों की बुवाई से पहले ट्राइकोडर्मा से बीज उपचार कैसे करें?",
    },
    {
      id: "tip-ipm",
      category: "crop_management",
      title: "एकीकृत कीट प्रबंधन (IPM) अपनाएं",
      summary: "नियमित खेत निरीक्षण और ट्रैप लगाने से शुरुआती कीट नियंत्रण कम खर्च में हो जाता है।",
      steps: [
        "सप्ताह में दो बार 10–15 पौधों की पत्तियों के ऊपर और नीचे की सतह जांचें।",
        "सफेद मक्खी व माहू के लिए पीले चिपचिपे कार्ड और छेदक कीट के लिए फेरोमोन ट्रैप लगाएं।",
        "शुरुआती प्रकोप में नीम आधारित छिड़काव करें और मित्र कीटों को बचाएं।",
      ],
      askPrompt: "सब्जियों में प्रति एकड़ कितने पीले चिपचिपे ट्रैप और फेरोमोन ट्रैप लगाने चाहिए?",
    },
  ],
};
