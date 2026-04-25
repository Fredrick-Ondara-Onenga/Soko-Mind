import { CountyData } from './types';

export const TRANSLATIONS = {
  en: {
    heroTitle: "Soko Mind",
    heroSubtitle: "Your AI Market Ally",
    voicePrompt: "Tap to negotiate market prices or ask about crop health",
    micLabel: "Speak",
    textPlaceholder: "Ask anything about farming...",
    marketHeatmap: "Market Heatmap",
    predictiveEngine: "Price Forecast",
    cropDoctor: "Crop Doctor",
    negotiationMode: "Negotiation Sim",
    sellingWindow: "Optimal Selling Window",
    confidence: "Confidence",
    welcome: "Welcome, Fredrick",
    lastSync: "Last sync: 2 mins ago",
    weather: "Weather Today",
    location: "Nakuru County, KEN",
    smartAlerts: "Smart Alerts",
    priceSpike: "Price Spike: Maize",
    nairobiMkt: "+15% in Nairobi Mkt",
    riskWarning: "Risk Warning",
    armyworm: "Armyworm Outbreak",
    kiambuCentral: "Nearby: Kiambu Central",
    connecting: "Connecting to Soko Mind Intelligence...",
    fetching: "Fetching real-time market data from 47 counties",
    knowledgeBase: "Your AI Knowledge Base",
    knowledgeDesc: "Understand how climate patterns in the Rift Valley are impacting maize prices in the capital.",
    readReport: "Read Full Report",
    readyScan: "Ready to Scan?",
    scanDesc: "Use the camera to take a clear picture of any visible crop abnormalities or pests.",
    openCamera: "Open Camera",
    uploadFile: "Upload File",
    listening: "Listening...",
    analyzing: "Keep talking, I'm analyzing...",
    tags: {
      market: "Market Prices",
      weather: "Weather Forecast",
      tips: "Negotiation Tips",
      health: "Crop Health"
    },
    sim: {
      title: "Negotiation Roleplay",
      subtitle: "Practice with 'Tough Mbugua'",
      mode: "Middleman Mode",
      placeholder: "Type your offer or response...",
      booster: "Skill Booster",
      boosterDesc: "Practice countering low-ball offers to increase your profit margin by up to 20%.",
      initialMsg: "Hello! I am a buyer here at the market today. What do you have for sale, and what is your price?"
    },
    heatmap: {
      title: "Live Market Heatmap",
      subtitle: "Regional Demand Flow",
      low: "Low",
      high: "High",
      active: "Active Region",
      demand: "Demand",
      supply: "Supply",
      avgPrice: "Avg. Market Price",
      trend: "+4.2% Week over Week"
    },
    languages: {
      en: "English",
      sw: "Kiswahili",
      sheng: "Sheng"
    },
    nav: {
      dashboard: "Dashboard",
      market: "Market",
      crops: "Crops",
      sim: "Simulate"
    }
  },
  sw: {
    heroTitle: "Soko Mind",
    heroSubtitle: "Mshirika Wako wa AI",
    voicePrompt: "Gusa ili upate bei za soko au kuuliza kuhusu afya ya mimea",
    micLabel: "Ongea",
    textPlaceholder: "Uliza chochote kuhusu ukulima...",
    marketHeatmap: "Ramani ya Soko",
    predictiveEngine: "Utabiri wa Bei",
    cropDoctor: "Daktari wa Mimea",
    negotiationMode: "Mazungumzo",
    sellingWindow: "Wakati Bora wa Kuuza",
    confidence: "Uhakika",
    welcome: "Karibu, Fredrick",
    lastSync: "Usawazishaji wa mwisho: dakika 2 zilizopita",
    weather: "Hali ya Hewa Leo",
    location: "Kaunti ya Nakuru, KEN",
    smartAlerts: "Tahadhari Mahiri",
    priceSpike: "Ongezeko la Bei: Mahindi",
    nairobiMkt: "+15% katika Soko la Nairobi",
    riskWarning: "Onyo la Hatari",
    armyworm: "Mlipuko wa Viwavijeshi",
    kiambuCentral: "Karibu: Kiambu Kati",
    connecting: "Inaunganisha na Akili ya Soko Mind...",
    fetching: "Inatafuta data ya soko ya muda halisi kutoka kaunti 47",
    knowledgeBase: "Msingi Wako wa Maarifa ya AI",
    knowledgeDesc: "Elewa jinsi mifumo ya hali ya hewa katika Bonde la Ufa inavyoathiri bei za mahindi katika mji mkuu.",
    readReport: "Soma Ripoti Kamili",
    readyScan: "Tayari Kuskani?",
    scanDesc: "Tumia kamera kupiga picha wazi ya kasoro zozote za mazao au wadudu wanaoonekana.",
    openCamera: "Fungua Kamera",
    uploadFile: "Pakia Faili",
    listening: "Nasikiliza...",
    analyzing: "Endelea kuongea, nachambua...",
    tags: {
      market: "Bei za Soko",
      weather: "Hali ya Hewa",
      tips: "Vidokezo vya Mazungumzo",
      health: "Afya ya Mazao"
    },
    sim: {
      title: "Mazungumzo ya Soko",
      subtitle: "Fanya mazoezi na 'Mbugua Mkali'",
      mode: "Hali ya Dalali",
      placeholder: "Andika ofa au jibu lako...",
      booster: "Kiongeza Ujuzi",
      boosterDesc: "Fanya mazoezi ya kupinga ofa za chini ili kuongeza faida yako hadi 20%.",
      initialMsg: "Hujambo! Mimi ni mnunuzi hapa sokoni leo. Una nini cha kuuza, na bei yako ni gani?"
    },
    heatmap: {
      title: "Ramani ya Soko",
      subtitle: "Mtiririko wa Mahitaji",
      low: "Chini",
      high: "Juu",
      active: "Eneo Linalotumika",
      demand: "Mahitaji",
      supply: "Ugavi",
      avgPrice: "Bei ya wastani ya soko",
      trend: "+4.2% Wiki baada ya Wiki"
    },
    languages: {
      en: "English",
      sw: "Kiswahili",
      sheng: "Sheng"
    },
    nav: {
      dashboard: "Dashibodi",
      market: "Soko",
      crops: "Mimea",
      sim: "Mazungumzo"
    }
  },
  sheng: {
    heroTitle: "Soko Mind",
    heroSubtitle: "Beshte yako wa AI",
    voicePrompt: "Gusa ucheki bei za soko ama uulize mambo ya crops",
    micLabel: "Oongea",
    textPlaceholder: "Uliza risto yoyote juu ya ukulima...",
    marketHeatmap: "Ramani ya Sokoni",
    predictiveEngine: "Hali ya Bei",
    cropDoctor: "Doc wa Mapunda",
    negotiationMode: "Kuongea na Mabuyer",
    sellingWindow: "Time fiti ya kudump",
    confidence: "Uhakika",
    welcome: "Sasa, Fredrick",
    lastSync: "Mambo ishamuv: madaika 2 ago",
    weather: "Hali ya leo",
    location: "Nakuru County, KEN",
    smartAlerts: "Info za maana",
    priceSpike: "Bei imepanda: Mahindi",
    nairobiMkt: "+15% kwa Soko Nairobi",
    riskWarning: "Onyo ya hatari",
    armyworm: "Mnyama amecome",
    kiambuCentral: "Hapo hapo: Kiambu Central",
    connecting: "Inaconnect na akili ya Soko Mind...",
    fetching: "Inatafuta risto za soko kutoka county zote 47",
    knowledgeBase: "Maarifa yako ya AI",
    knowledgeDesc: "Uelewe vile mambo ya climate kule Rift Valley inachafua bei ya mahindi tao.",
    readReport: "Soma ripoti yote",
    readyScan: "Unadai kuchemba?",
    scanDesc: "Tumia cam upige picha mambo iko mbaya kwa shamba ama wadudu.",
    openCamera: "Fungua Cam",
    uploadFile: "Piga Picha",
    listening: "Natega...",
    analyzing: "Endelea kubonga, niko rada...",
    tags: {
      market: "Bei za Soko",
      weather: "Hali ya leo",
      tips: "Ujanja ya soko",
      health: "Afya ya mapunda"
    },
    sim: {
      title: "Risto za soko",
      subtitle: "Bonga na 'Mbugua Mkali'",
      mode: "Hali ya Broker",
      placeholder: "Andika risto yako ama bei...",
      booster: "Ujanja zaidi",
      boosterDesc: "Jifunze vile utagonga mabuyer wanakupea bei duni upate chapa zaidi.",
      initialMsg: "Sasa! Mimi ndio buyer hapa leo. Unauza nini, na unadai ngapi?"
    },
    heatmap: {
      title: "Ramani ya Sokoni",
      subtitle: "Mambo ya demand kwingine",
      low: "Chini",
      high: "Juu",
      active: "Hapo tuko",
      demand: "Demand",
      supply: "Supply",
      avgPrice: "Bei poa ya soko",
      trend: "+4.2% Kila wiki"
    },
    languages: {
      en: "English",
      sw: "Kiswahili",
      sheng: "Sheng"
    },
    nav: {
      dashboard: "Home",
      market: "Soko",
      crops: "Mapunda",
      sim: "Negotiate"
    }
  }
};

export const MOCK_COUNTIES: CountyData[] = [
  { id: 'nairobi', name: 'Nairobi', demand: 95, supply: 20, avgPrice: 4500 },
  { id: 'kiambu', name: 'Kiambu', demand: 80, supply: 60, avgPrice: 3200 },
  { id: 'nakuru', name: 'Nakuru', demand: 60, supply: 85, avgPrice: 1800 },
  { id: 'mombasa', name: 'Mombasa', demand: 90, supply: 10, avgPrice: 5200 },
  { id: 'kisumu', name: 'Kisumu', demand: 75, supply: 30, avgPrice: 3800 },
  { id: 'uasin_gishu', name: 'Uasin Gishu', demand: 40, supply: 95, avgPrice: 1200 },
  { id: 'meru', name: 'Meru', demand: 55, supply: 70, avgPrice: 2100 },
];

export const MOCK_PRICES = [
  { day: 'Mon', price: 2100 },
  { day: 'Tue', price: 2250 },
  { day: 'Wed', price: 2400 },
  { day: 'Thu', price: 2300 },
  { day: 'Fri', price: 2800 },
  { day: 'Sat', price: 3100 },
  { day: 'Sun', price: 2900 },
];
