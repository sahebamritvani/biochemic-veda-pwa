import { LocalizedString } from '../types';

export interface FiveElementHerbEntry {
  saltId: string;
  wuXingElement: LocalizedString;
  organPair: LocalizedString;
  meridianClock: LocalizedString;
  chakra: LocalizedString;
  ayurvedicHerbs: LocalizedString;
  wholeFoodSources: LocalizedString;
  wellnessNote: LocalizedString;
}

export interface PregnancyMonthGuide {
  month: number;
  title: LocalizedString;
  recommendedSalts: string[];
  focusArea: LocalizedString;
  gentleNote: LocalizedString;
}

export interface FourStageGroup {
  stageNumber: 1 | 2 | 3 | 4;
  title: LocalizedString;
  subtitle: LocalizedString;
  saltIds: string[];
  spacingRule: LocalizedString;
}

export interface SaltMnemonicItem {
  saltId: string;
  hook: LocalizedString;
  colorKey: string;
}

export interface QuickPairCombo {
  id: string;
  title: LocalizedString;
  saltIds: string[];
  note: LocalizedString;
}

export interface DailyRegimenSlot {
  id: string;
  slotLabel: LocalizedString;
  saltId: string;
  focus: LocalizedString;
}

export interface WeeklyRotationSlot {
  days: LocalizedString;
  saltId: string;
  focus: LocalizedString;
}

export interface PracticalWellnessKit {
  id: string;
  title: LocalizedString;
  saltIds: string[];
  guidance: LocalizedString;
}

export interface PrivateChartKnowledgeRecord {
  chartId: string;
  topic: LocalizedString;
  sourceLabel: string; // text-only identifier; raw .webp images are NEVER exposed publicly
  verifiedFacts: LocalizedString[];
  linkedSaltIds: string[];
  status: 'verified';
}

export const SACRED_HOLISTIC_VERSE: LocalizedString = {
  en: 'Sarab Rog Ka Aukhad Naam — Tissue Salts nourish the physical vessel; Satyanaam steadies the soul.',
  hi: 'सरब रोग का औखद नाम — शरीर की दवा टिश्यू साल्ट्स, आत्मा का औखद सत्यनाम।',
  pa: 'ਸਰਬ ਰੋਗ ਕਾ ਅਉਖਦੁ ਨਾਮੁ — ਸਰੀਰ ਦੀ ਸੇਵਾ ਟਿਸ਼ੂ ਸਾਲਟ, ਆਤਮਾ ਦਾ ਅਉਖਦ ਸਤਯਨਾਮ।',
};

export const FOUR_STAGE_SYSTEM: FourStageGroup[] = [
  {
    stageNumber: 1,
    title: { en: 'Stage 1 — Purification & Drainage', hi: 'चरण १ — शुद्धि एवं विषाक्त निष्कासन', pa: 'ਪੜਾਅ 1 — ਸਫਾਈ ਤੇ ਨਿਕਾਸ' },
    subtitle: { en: 'Clears sluggish mucus, exudates & skin congestion first', hi: 'त्वचा व श्लेष्म अवरोध को कोमलता से साफ करना', pa: 'ਚਮੜੀ ਤੇ ਬਲਗਮ ਰੁਕਾਵਟਾਂ ਦੀ ਸਫਾਈ' },
    saltIds: ['calc-sulph', 'kali-mur', 'kali-sulph'],
    spacingRule: {
      en: 'Keep 45–90 minutes spacing between distinct wellness stages or dissolve separately in lukewarm water.',
      hi: 'विभिन्न चरणों के बीच ४५–९० मिनट का अंतर रखें व गुनगुने पानी में अलग लें।',
      pa: 'ਵੱਖ-ਵੱਖ ਪੜਾਵਾਂ ਵਿੱਚ 45–90 ਮਿੰਟ ਦਾ ਫ਼ਰਕ ਰੱਖੋ।',
    },
  },
  {
    stageNumber: 2,
    title: { en: 'Stage 2 — Cellular Balance', hi: 'चरण २ — अम्ल, जल व पित्त संतुलन', pa: 'ਪੜਾਅ 2 — ਤੇਜ਼ਾਬ ਤੇ ਪਾਣੀ ਸੰਤੁਲਨ' },
    subtitle: { en: 'Stabilizes gastric acidity, water distribution & hepatic flow', hi: 'अम्ल-क्षार, जल वितरण व लिवर-पित्त संतुलन', pa: 'ਐਸਿਡ, ਪਾਣੀ ਅਤੇ ਜਿਗਰ ਦਾ ਸੰਤੁਲਨ' },
    saltIds: ['nat-phos', 'nat-mur', 'nat-sulph'],
    spacingRule: {
      en: 'Pair with clean hydration and 15-minute gap from tea, coffee, or strong spices.',
      hi: 'चाय, कॉफी या तेज मसालों से १५ मिनट का अंतर रखकर पर्याप्त जल के साथ लें।',
      pa: 'ਚਾਹ, ਕੌਫੀ ਜਾਂ ਤੇਜ਼ ਮਸਾਲਿਆਂ ਤੋਂ 15 ਮਿੰਟ ਦਾ ਫ਼ਰਕ ਰੱਖੋ।',
    },
  },
  {
    stageNumber: 3,
    title: { en: 'Stage 3 — Nerve & Oxygen Energy', hi: 'चरण ३ — स्नायु एवं ऑक्सीजन ऊर्जा', pa: 'ਪੜਾਅ 3 — ਨਸਾਂ ਤੇ ਆਕਸੀਜਨ ਊਰਜਾ' },
    subtitle: { en: 'Replenishes nerve vitality, iron oxygenation & smooth muscles', hi: 'मानसिक शांति, रक्त ऑक्सीजन व मांसपेशी विश्राम', pa: 'ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ, ਆਕਸੀਜਨ ਤੇ ਮਾਸਪੇਸ਼ੀ ਆਰਾਮ' },
    saltIds: ['kali-phos', 'ferr-phos', 'mag-phos'],
    spacingRule: {
      en: 'Warm water (“Hot Mag Phos”) gently relaxes cramps; emergency chest pain or >104°F fever needs ER care.',
      hi: 'गुनगुना पानी ऐंठन शांत करता है; सीने में दर्द या १०४°F से अधिक बुखार में तुरंत अस्पताल जाएं।',
      pa: 'ਛਾਤੀ ਵਿੱਚ ਦਰਦ ਜਾਂ 104°F ਤੋਂ ਵੱਧ ਬੁਖਾਰ ਵਿੱਚ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ।',
    },
  },
  {
    stageNumber: 4,
    title: { en: 'Stage 4 — Deep Structural Frame', hi: 'चरण ४ — अस्थि व संयोजी संरचना निर्माण', pa: 'ਪੜਾਅ 4 — ਹੱਡੀਆਂ ਤੇ ਟਿਸ਼ੂ ਮਜ਼ਬੂਤੀ' },
    subtitle: { en: 'Rebuilds bone density, elastic fascia, enamel, hair & nails', hi: 'हड्डियां, दांत, स्नायु लोच, बाल व नाखून सुदृढ़ करना', pa: 'ਹੱਡੀਆਂ, ਦੰਦ, ਲਚਕ, ਵਾਲ ਤੇ ਨਹੁੰ ਮਜ਼ਬੂਤ ਕਰਨਾ' },
    saltIds: ['calc-phos', 'calc-fluor', 'silicea'],
    spacingRule: {
      en: 'Structural minerals work steadily over weeks alongside protein, whole grains & vitamin D.',
      hi: 'संरचनात्मक खनिज संतुलित प्रोटीन, साबुत अनाज व धूप के साथ धीरे-धीरे लाभ देते हैं।',
      pa: 'ਢਾਂਚਾਗਤ ਲੂਣ ਸੰਤੁਲਿਤ ਖੁਰਾਕ ਤੇ ਧੁੱਪ ਨਾਲ ਹੌਲੀ-ਹੌਲੀ ਮਜ਼ਬੂਤੀ ਦਿੰਦੇ ਹਨ।',
    },
  },
];

export const MIND_MAP_MNEMONICS: SaltMnemonicItem[] = [
  { saltId: 'calc-fluor', colorKey: '#B45309', hook: { en: 'Calc Fluor = Flexible (Elasticity & Veins)', hi: 'कैल्क फ्लोर = लचीलापन व नसें (Flexible)', pa: 'ਕੈਲਕ ਫ਼ਲੋਰ = ਲਚਕ ਤੇ ਨਾੜਾਂ (Flexible)' } },
  { saltId: 'calc-phos', colorKey: '#0F766E', hook: { en: 'Calc Phos = Power (Bones & Recovery)', hi: 'कैल्क फॉस = पोषण व अस्थि शक्ति (Power)', pa: 'ਕੈਲਕ ਫ਼ਾਸ = ਹੱਡੀਆਂ ਤੇ ਤਾਕਤ (Power)' } },
  { saltId: 'calc-sulph', colorKey: '#A16207', hook: { en: 'Calc Sulph = Cleaning (Skin & Blood)', hi: 'कैल्क सल्फ = शुद्धि व त्वचा (Cleaning)', pa: 'ਕੈਲਕ ਸਲਫ਼ = ਸਫਾਈ ਤੇ ਚਮੜੀ (Cleaning)' } },
  { saltId: 'ferr-phos', colorKey: '#DC2626', hook: { en: 'Ferr Phos = First (Stage 1 Heat & Oxygen)', hi: 'फेरम फॉस = प्रथम चरण (ऑक्सीजन/First Aid)', pa: 'ਫੇਰਮ ਫ਼ਾਸ = ਪਹਿਲਾ ਪੜਾਅ (First Aid)' } },
  { saltId: 'kali-mur', colorKey: '#475569', hook: { en: 'Kali Mur = Milk White (Thick White Mucus)', hi: 'काली म्यूर = दूधिया सफेद (कफ व टांसिल)', pa: 'ਕਾਲੀ ਮਿਊਰ = ਦੁੱਧ ਵਰਗਾ ਚਿੱਟਾ (Milk White)' } },
  { saltId: 'kali-phos', colorKey: '#7C3AED', hook: { en: 'Kali Phos = Keep Calm (Nerves & Sleep)', hi: 'काली फॉस = शांत मन व स्नायु (Keep Calm)', pa: 'ਕਾਲੀ ਫ਼ਾਸ = ਸ਼ਾਂਤ ਮਨ ਤੇ ਨੀਂਦ (Keep Calm)' } },
  { saltId: 'kali-sulph', colorKey: '#D97706', hook: { en: 'Kali Sulph = Yellow (Scaling & Open Air)', hi: 'काली सल्फ = पीला स्राव व त्वचा श्वसन (Yellow)', pa: 'ਕਾਲੀ ਸਲਫ਼ = ਪੀਲਾ ਤੇ ਖੁੱਲ੍ਹੀ ਹਵਾ (Yellow)' } },
  { saltId: 'mag-phos', colorKey: '#2563EB', hook: { en: 'Mag Phos = Magic Pain Relief (Spasms & Warmth)', hi: 'मैग फॉस = ऐंठन-मरोड़ मुक्ति (Magic Relaxant)', pa: 'ਮੈਗ ਫ਼ਾਸ = ਕੜਵੱਲ ਮੁਕਤੀ (Magic Relaxant)' } },
  { saltId: 'nat-mur', colorKey: '#0284C7', hook: { en: 'Nat Mur = More/Less Water (Fluid Balance)', hi: 'नैट म्यूर = जल संतुलन (Water Regulator)', pa: 'ਨੈਟ ਮਿਊਰ = ਪਾਣੀ ਦਾ ਸੰਤੁਲਨ (Water Balance)' } },
  { saltId: 'nat-phos', colorKey: '#CA8A04', hook: { en: 'Nat Phos = Neutralizer (Acid-Alkaline)', hi: 'नैट फॉस = अम्ल-नाशक (Acid Neutralizer)', pa: 'ਨੈਟ ਫ਼ਾਸ = ਤੇਜ਼ਾਬ ਸ਼ਾਂਤ (Acid Neutralizer)' } },
  { saltId: 'nat-sulph', colorKey: '#15803D', hook: { en: "Nat Sulph = Nature's Detox (Liver & Damp)", hi: 'नैट सल्फ = लिवर व जल निकास (Liver Detox)', pa: 'ਨੈਟ ਸਲਫ਼ = ਜਿਗਰ ਤੇ ਨਮੀ (Liver Detox)' } },
  { saltId: 'silicea', colorKey: '#57534E', hook: { en: 'Silicea = Strength From Inside (Hair & Nails)', hi: 'सिलीशिया = आंतरिक सुदृढ़ता (Strength Inside)', pa: 'ਸਿਲੀਸ਼ੀਆ = ਅੰਦਰੂਨੀ ਮਜ਼ਬੂਤੀ (Strength Inside)' } },
];

export const QUICK_PAIR_COMBINATIONS: QuickPairCombo[] = [
  {
    id: 'qp_fever_cold',
    title: { en: 'Fever + Cold', hi: 'ज्वर + सर्दी-जुकाम', pa: 'ਬੁਖਾਰ + ਜ਼ੁਕਾਮ' },
    saltIds: ['ferr-phos', 'kali-mur'],
    note: { en: '1st & 2nd stage respiratory care (BC-6 / BC-11)', hi: 'प्रथम व द्वितीय श्वसन चरण (BC-6 / BC-11)', pa: 'ਪਹਿਲਾ ਤੇ ਦੂਜਾ ਸਾਹ ਪੜਾਅ (BC-6 / BC-11)' },
  },
  {
    id: 'qp_stress_sleep',
    title: { en: 'Stress + Sleep', hi: 'तनाव + अनिद्रा', pa: 'ਤਣਾਅ + ਨੀਂਦ' },
    saltIds: ['kali-phos', 'nat-mur'],
    note: { en: 'Calms overtaxed nerves & dry worried fatigue (BC-16)', hi: 'मानसिक थकान व चिंता में शांत विश्राम (BC-16)', pa: 'ਦਿਮਾਗੀ ਥਕਾਵਟ ਤੇ ਚਿੰਤਾ ਵਿੱਚ ਸ਼ਾਂਤੀ (BC-16)' },
  },
  {
    id: 'qp_bones',
    title: { en: 'Bones & Enamel', hi: 'अस्थि व दंत बल', pa: 'ਹੱਡੀਆਂ ਤੇ ਦੰਦ' },
    saltIds: ['calc-phos', 'calc-fluor'],
    note: { en: 'Structural mineralization + tendon elasticity (BC-19 / BC-23)', hi: 'अस्थि पोषण व स्नायु लचीलापन (BC-19 / BC-23)', pa: 'ਹੱਡੀ ਪੋਸ਼ਣ ਤੇ ਲਚਕ (BC-19 / BC-23)' },
  },
  {
    id: 'qp_skin',
    title: { en: 'Skin Clearing', hi: 'त्वचा व दाने शुद्धि', pa: 'ਚਮੜੀ ਸਫਾਈ' },
    saltIds: ['kali-sulph', 'calc-sulph', 'silicea'],
    note: { en: 'Scaling, slow eruptions & epidermal renewal (BC-20)', hi: 'पपड़ी व त्वचा नवीनीकरण में सहायक (BC-20)', pa: 'ਚਮੜੀ ਦੀ ਸਫਾਈ ਤੇ ਨਵੀਨੀਕਰਨ (BC-20)' },
  },
  {
    id: 'qp_pain',
    title: { en: 'Spasms & Aches', hi: 'ऐंठन व दर्द', pa: 'ਕੜਵੱਲ ਤੇ ਦਰਦ' },
    saltIds: ['mag-phos', 'ferr-phos'],
    note: { en: 'Spasmodic nerve pain + inflammatory heat', hi: 'मरोड़ व सूजनयुक्त दर्द में राहत', pa: 'ਕੜਵੱਲ ਤੇ ਸੋਜ ਵਾਲੇ ਦਰਦ ਵਿੱਚ ਰਾਹਤ' },
  },
  {
    id: 'qp_digestion',
    title: { en: 'Digestion & Bile', hi: 'पाचन व पित्त संतुलन', pa: 'ਪਾਚਨ ਤੇ ਜਿਗਰ' },
    saltIds: ['nat-phos', 'nat-sulph'],
    note: { en: 'Acidity neutralization + gentle liver drainage (BC-25)', hi: 'अम्लता शांति व पित्त निष्कासन (BC-25)', pa: 'ਤੇਜ਼ਾਬ ਤੇ ਜਿਗਰ ਸੰਤੁਲਨ (BC-25)' },
  },
];

// Master Reference Guide Daily 8-Slot & Weekly Rotation (with Wheel typo "NAT FLUOR" verified & fixed -> Nat Phos)
export const DAILY_REGIMEN_8_SLOTS: DailyRegimenSlot[] = [
  { id: 'slot_1', slotLabel: { en: 'Early Morning', hi: 'प्रातःकाल (सुबह उठते ही)', pa: 'ਸਵੇਰੇ ਉੱਠਦੇ ਸਾਰ' }, saltId: 'nat-sulph', focus: { en: 'Bile & water balance elimination', hi: 'पित्त व जल निष्कासन जागृति', pa: 'ਜਿਗਰ ਤੇ ਪਾਣੀ ਦੀ ਸਫਾਈ' } },
  { id: 'slot_2', slotLabel: { en: 'Breakfast Time', hi: 'नाश्ते के समय', pa: 'ਨਾਸ਼ਤੇ ਵੇਲੇ' }, saltId: 'ferr-phos', focus: { en: 'Daytime oxygenation & stamina', hi: 'रक्त ऑक्सीजन व प्रातः स्फूर्ति', pa: 'ਆਕਸੀਜਨ ਤੇ ਦਿਨ ਦੀ ਊਰਜਾ' } },
  { id: 'slot_3', slotLabel: { en: 'Mid-Morning', hi: 'मध्य-प्रातः (१०–११ बजे)', pa: 'ਦੁਪਹਿਰ ਤੋਂ ਪਹਿਲਾਂ' }, saltId: 'calc-phos', focus: { en: 'Nutrient assimilation & vitality', hi: 'पोषण अवशोषण व अस्थि बल', pa: 'ਪੋਸ਼ਣ ਜਜ਼ਬ ਕਰਨ ਤੇ ਤਾਕਤ' } },
  { id: 'slot_4', slotLabel: { en: 'Lunch Time', hi: 'दोपहर भोजन समय', pa: 'ਦੁਪਹਿਰ ਦੇ ਖਾਣੇ ਵੇਲੇ' }, saltId: 'nat-phos', focus: { en: 'Acid-alkaline food digestion (replaces wheel typo Nat Fluor)', hi: 'भोजन पाचन व अम्ल संतुलन', pa: 'ਭੋਜਨ ਹਜ਼ਮ ਤੇ ਤੇਜ਼ਾਬ ਸੰਤੁਲਨ' } },
  { id: 'slot_5', slotLabel: { en: 'Afternoon', hi: 'अपराह्न (दोपहर बाद)', pa: 'ਬਾਅਦ ਦੁਪਹਿਰ' }, saltId: 'kali-mur', focus: { en: 'Glandular & sinus clearance', hi: 'कफ व लसीका ग्रंथि संतुलन', pa: 'ਬਲਗਮ ਤੇ ਗ੍ਰੰਥੀਆਂ ਦੀ ਸਫਾਈ' } },
  { id: 'slot_6', slotLabel: { en: 'Evening', hi: 'संध्याकाल', pa: 'ਸ਼ਾਮ ਵੇਲੇ' }, saltId: 'kali-phos', focus: { en: 'Unwind mental work fatigue', hi: 'दैनिक मानसिक तनाव शांति', pa: 'ਦਿਮਾਗੀ ਥਕਾਵਟ ਤੋਂ ਆਰਾਮ' } },
  { id: 'slot_7', slotLabel: { en: 'After Dinner', hi: 'रात्रि भोजन के बाद', pa: 'ਰਾਤ ਦੇ ਖਾਣੇ ਤੋਂ ਬਾਅਦ' }, saltId: 'mag-phos', focus: { en: 'Relaxed muscles & gentle gut comfort', hi: 'मांसपेशी व उदर विश्राम', pa: 'ਮਾਸਪੇਸ਼ੀਆਂ ਤੇ ਪੇਟ ਦਾ ਆਰਾਮ' } },
  { id: 'slot_8', slotLabel: { en: 'Before Sleep', hi: 'शयन से पूर्व', pa: 'ਸੌਣ ਤੋਂ ਪਹਿਲਾਂ' }, saltId: 'silicea', focus: { en: 'Overnight skin, nail & connective repair', hi: 'रात्रि ऊतक, त्वचा व केश पुनर्निर्माण', pa: 'ਰਾਤ ਨੂੰ ਟਿਸ਼ੂ ਤੇ ਚਮੜੀ ਮੁਰੰਮਤ' } },
];

export const WEEKLY_ROTATION_SCHEDULE: WeeklyRotationSlot[] = [
  { days: { en: 'Mon / Thu', hi: 'सोमवार / गुरुवार', pa: 'ਸੋਮਵਾਰ / ਵੀਰਵਾਰ' }, saltId: 'calc-fluor', focus: { en: 'Elastic fascia, teeth & veins', hi: 'स्नायु लोच, दांत व नसें', pa: 'ਲਚਕ, ਦੰਦ ਤੇ ਨਾੜਾਂ' } },
  { days: { en: 'Tue / Fri', hi: 'मंगलवार / शुक्रवार', pa: 'ਮੰਗਲਵਾਰ / ਸ਼ੁੱਕਰਵਾਰ' }, saltId: 'calc-sulph', focus: { en: 'Skin clarity & blood purification', hi: 'त्वचा व रक्त शुद्धि', pa: 'ਚਮੜੀ ਤੇ ਖੂਨ ਸਫਾਈ' } },
  { days: { en: 'Wed / Sat', hi: 'बुधवार / शनिवार', pa: 'ਬੁੱਧਵਾਰ / ਸ਼ਨੀਵਾਰ' }, saltId: 'kali-sulph', focus: { en: 'Cellular skin breathing & renewal', hi: 'कोशिकीय ऑक्सीजन व त्वचा', pa: 'ਸੈੱਲ ਆਕਸੀਜਨ ਤੇ ਚਮੜੀ' } },
  { days: { en: 'Sunday', hi: 'रविवार', pa: 'ਐਤਵਾਰ' }, saltId: 'nat-mur', focus: { en: 'Weekly cellular hydration reset', hi: 'कोशिकीय जल संतुलन विश्राम', pa: 'ਹਫ਼ਤਾਵਾਰੀ ਪਾਣੀ ਸੰਤੁਲਨ' } },
];

export const PRACTICAL_DECISION_STEPS: LocalizedString[] = [
  { en: '1. Observe key signs clearly (redness/heat vs thick white vs yellow vs spasms vs dryness).', hi: '१. स्पष्ट लक्षण पहचानें (लालिमा/गर्मी बनाम सफेद लेप बनाम पीला स्राव बनाम ऐंठन)।', pa: '1. ਸਾਫ਼ ਲੱਛਣ ਪਛਾਣੋ (ਲਾਲੀ ਬਨਾਮ ਚਿੱਟੀ ਪਰਤ ਬਨਾਮ ਪੀਲਾਪਣ ਬਨਾਮ ਕੜਵੱਲ)।' },
  { en: '2. First Rule: Suddens/early acute heat starts with Ferrum Phos; nerve exhaustion often pairs with Kali Phos.', hi: '२. प्रथम नियम: प्रारंभिक गर्मी/ज्वर में फेरम फॉस; मानसिक थकान में काली फॉस देखें।', pa: '2. ਪਹਿਲਾ ਨਿਯਮ: ਸ਼ੁਰੂਆਤੀ ਗਰਮੀ ਵਿੱਚ ਫੇਰਮ ਫ਼ਾਸ; ਦਿਮਾਗੀ ਥਕਾਵਟ ਵਿੱਚ ਕਾਲੀ ਫ਼ਾਸ ਦੇਖੋ।' },
  { en: '3. Check modalities: Worse damp -> Nat Sulph; better warmth -> Mag Phos; worse warm room -> Kali Sulph.', hi: '३. घटन-वर्धन जांचें: नमी में बढ़े -> नैट सल्फ; सिकाई से आराम -> मैग फॉस; बंद कमरे में बढ़े -> काली सल्फ।', pa: '3. ਵਾਧਾ-ਘਾਟਾ ਦੇਖੋ: ਨਮੀ ਵਿੱਚ ਵਧੇ -> ਨੈਟ ਸਲਫ਼; ਗਰਮੀ ਨਾਲ ਆਰਾਮ -> ਮੈਗ ਫ਼ਾਸ।' },
  { en: '4. Choose standard 6X dissolved in clean lukewarm water (fully dissolve for young children).', hi: '४. मानक 6X शक्ति गुनगुने पानी में घोलकर लें (बच्चों हेतु पूर्णतः घोलें)।', pa: '4. ਮਿਆਰੀ 6X ਤਾਕਤ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਲਓ।' },
  { en: '5. Stop & seek medical doctor immediately for >104°F fever, chest pain, breathing distress, or worsening symptoms.', hi: '५. १०४°F+ बुखार, सीने में दर्द, सांस फूलने या लक्षण बढ़ने पर तुरंत डॉक्टर/अस्पताल जाएं।', pa: '5. 104°F+ ਬੁਖਾਰ, ਛਾਤੀ ਦਰਦ ਜਾਂ ਸਾਹ ਔਖਾ ਹੋਣ ਤੇ ਤੁਰੰਤ ਡਾਕਟਰ ਕੋਲ ਜਾਓ।' },
];

export const PRACTICAL_HOUSEHOLD_KITS: PracticalWellnessKit[] = [
  { id: 'kit_fever', title: { en: '1. Fever & Acute Heat Support', hi: '१. बुखार व प्रारंभिक ताप सहायता', pa: '1. ਬੁਖਾਰ ਤੇ ਸ਼ੁਰੂਆਤੀ ਗਰਮੀ' }, saltIds: ['ferr-phos', 'kali-mur'], guidance: { en: 'Stage 1 & 2 support alongside thermometer monitoring & hydration.', hi: 'थर्मामीटर निगरानी व जल के साथ प्रथम व द्वितीय चरण सहयोग।', pa: 'ਥਰਮਾਮੀਟਰ ਜਾਂਚ ਤੇ ਪਾਣੀ ਦੇ ਨਾਲ ਸਹਾਇਕ।' } },
  { id: 'kit_cold', title: { en: '2. Cold, Cough & Nasal Catarrh', hi: '२. सर्दी, खांसी व जुकाम', pa: '2. ਜ਼ੁਕਾਮ ਤੇ ਖੰਘ' }, saltIds: ['ferr-phos', 'kali-mur', 'nat-mur'], guidance: { en: 'Watery -> Nat Mur; white thick -> Kali Mur; early rawness -> Ferr Phos.', hi: 'पतला पानी -> नैट म्यूर; सफेद गाढ़ा -> काली म्यूर; गला दर्द -> फेरम फॉस।', pa: 'ਪਤਲਾ ਜ਼ੁਕਾਮ -> ਨੈਟ ਮਿਊਰ; ਚਿੱਟਾ ਬਲਗਮ -> ਕਾਲੀ ਮਿਊਰ।' } },
  { id: 'kit_digestion', title: { en: '3. Acidity, Gas & Biliousness', hi: '३. एसिडिटी, गैस व पित्त', pa: '3. ਐਸਿਡਿਟੀ, ਗੈਸ ਤੇ ਪਿੱਤ' }, saltIds: ['nat-phos', 'nat-sulph', 'mag-phos'], guidance: { en: 'Sour reflux -> Nat Phos; bitter/liver -> Nat Sulph; griping colic -> Mag Phos.', hi: 'खट्टी डकार -> नैट फॉस; कड़वा पित्त -> नैट सल्फ; मरोड़ -> मैग फॉस।', pa: 'ਖੱਟੇ ਡਕਾਰ -> ਨੈਟ ਫ਼ਾਸ; ਕੌੜਾ ਪਿੱਤ -> ਨੈਟ ਸਲਫ਼; ਮਰੋੜ -> ਮੈਗ ਫ਼ਾਸ।' } },
  { id: 'kit_stress', title: { en: '4. Mental Stress & Sleep Calm', hi: '४. मानसिक तनाव व नींद शांति', pa: '4. ਮਾਨਸਿਕ ਤਣਾਅ ਤੇ ਨੀਂਦ' }, saltIds: ['kali-phos', 'mag-phos'], guidance: { en: 'Evening nerve support with screen-free wind-down.', hi: 'संध्या समय शांत मन व गहरी नींद हेतु सहायक।', pa: 'ਸ਼ਾਮ ਨੂੰ ਸ਼ਾਂਤ ਨੀਂਦ ਲਈ ਸਹਾਇਕ।' } },
  { id: 'kit_pain', title: { en: '5. Muscle Cramps & Spasmodic Ache', hi: '५. मांसपेशी ऐंठन व नस दर्द', pa: '5. ਮਾਸਪੇਸ਼ੀ ਕੜਵੱਲ ਤੇ ਦਰਦ' }, saltIds: ['mag-phos', 'calc-fluor'], guidance: { en: 'Hot water Mag Phos + connective support Calc Fluor.', hi: 'गर्म पानी में मैग फॉस व लचीलेपन हेतु कैल्क फ्लोर।', pa: 'ਗਰਮ ਪਾਣੀ ਵਿੱਚ ਮੈਗ ਫ਼ਾਸ ਤੇ ਲਚਕ ਲਈ ਕੈਲਕ ਫ਼ਲੋਰ।' } },
  { id: 'kit_skin', title: { en: '6. Skin Spots, Scaling & Boils', hi: '६. त्वचा दाने, पपड़ी व फोड़े', pa: '6. ਚਮੜੀ, ਸਿਕਰੀ ਤੇ ਫਿਨਸੀਆਂ' }, saltIds: ['kali-sulph', 'calc-sulph', 'silicea'], guidance: { en: 'Clean hygiene + medical care for spreading redness or high fever.', hi: 'स्वच्छता व फैलते संक्रमण में चिकित्सक जांच अनिवार्य।', pa: 'ਸਫਾਈ ਅਤੇ ਵਧਦੀ ਲਾਗ ਵਿੱਚ ਡਾਕਟਰੀ ਜਾਂਚ ਜ਼ਰੂਰੀ।' } },
  { id: 'kit_bones', title: { en: '7. Bones, Joints & Teething', hi: '७. हड्डियां, जोड़ व दांत निकलना', pa: '7. ਹੱਡੀਆਂ, ਜੋੜ ਤੇ ਦੰਦ' }, saltIds: ['calc-phos', 'calc-fluor', 'silicea'], guidance: { en: 'Growth & structural nourishment alongside Vitamin D & calcium food.', hi: 'विटामिन-D व कैल्शियम युक्त आहार के साथ अस्थि पोषण।', pa: 'ਵਿਟਾਮਿਨ-D ਤੇ ਕੈਲਸ਼ੀਅਮ ਖੁਰਾਕ ਨਾਲ ਹੱਡੀਆਂ ਦੀ ਤਾਕਤ।' } },
  { id: 'kit_women', title: { en: '8. Period Cramps & Iron Vitality', hi: '८. मासिक ऐंठन व रक्ताल्पता संदर्भ', pa: '8. ਮਾਹਵਾਰੀ ਕੜਵੱਲ ਤੇ ਖੂਨ' }, saltIds: ['mag-phos', 'ferr-phos', 'calc-phos'], guidance: { en: 'Spasmodic discomfort -> Mag Phos; heavy bleeding requires gynecologist check.', hi: 'हल्की ऐंठन में मैग फॉस; भारी रक्तस्राव में स्त्री रोग विशेषज्ञ से मिलें।', pa: 'ਜ਼ਿਆਦਾ ਖੂਨ ਪੈਣ ਤੇ ਤੁਰੰਤ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।' } },
  { id: 'kit_study', title: { en: '9. Student Focus & Memory Support', hi: '९. विद्यार्थी एकाग्रता व स्मृति', pa: '9. ਵਿਦਿਆਰਥੀ ਇਕਾਗਰਤਾ ਤੇ ਯਾਦਦਾਸ਼ਤ' }, saltIds: ['kali-phos', 'calc-phos'], guidance: { en: 'Supports exam fatigue alongside soaked almonds & steady sleep.', hi: 'भीगे बादाम व समय पर नींद के साथ अध्ययन थकान में सहायक।', pa: 'ਭਿੱਜੇ ਬਦਾਮ ਤੇ ਪੂਰੀ ਨੀਂਦ ਨਾਲ ਪੜ੍ਹਾਈ ਦੀ ਥਕਾਵਟ ਵਿੱਚ ਸਹਾਇਕ।' } },
  { id: 'kit_recovery', title: { en: '10. General Debility & Recovery', hi: '१०. कमजोरी व स्वास्थ्य-लाभ', pa: '10. ਕਮਜ਼ੋਰੀ ਤੇ ਰਿਕਵਰੀ' }, saltIds: ['calc-phos', 'kali-phos', 'ferr-phos'], guidance: { en: 'Restorative nutrition triad (BC-28) with warm cooked meals.', hi: 'ताज़े पौष्टिक भोजन के साथ स्वास्थ्य-लाभ त्रयी (BC-28)।', pa: 'ਤਾਜ਼ੇ ਪੌਸ਼ਟਿਕ ਭੋਜਨ ਦੇ ਨਾਲ ਰਿਕਵਰੀ ਤ੍ਰਿਏ (BC-28)।' } },
];

export const FIVE_ELEMENTS_HERBS_DATA: Record<string, FiveElementHerbEntry> = {
  'calc-fluor': {
    saltId: 'calc-fluor',
    wuXingElement: { en: 'Water (Shen / Elasticity)', hi: 'जल (लचीलापन व आधार)', pa: 'ਪਾਣੀ (ਲਚਕ ਤੇ ਅਧਾਰ)' },
    organPair: { en: 'Bones, Tendons, Teeth & Veins', hi: 'हड्डियां, स्नायु, दांत व नसें', pa: 'ਹੱਡੀਆਂ, ਨਾੜਾਂ, ਦੰਦ ਤੇ ਨਸਾਂ' },
    meridianClock: { en: 'Kidney / Gallbladder · 5–7 PM & 11 PM–1 AM (Educational Model)', hi: 'वृक्क / पित्ताशय मेरिडियन (शैक्षिक मॉडल)', pa: 'ਗੁਰਦੇ / ਪਿੱਤਾ ਮੈਰੀਡੀਅਨ (ਸਿੱਖਿਆ ਮਾਡਲ)' },
    chakra: { en: 'Muladhara (Root Chakra — Structural Grounding)', hi: 'मूलाधार चक्र (संरचनात्मक आधार)', pa: 'ਮੂਲਾਧਾਰ ਚੱਕਰ (ਬੁਨਿਆਦੀ ਮਜ਼ਬੂਤੀ)' },
    ayurvedicHerbs: { en: 'Ashwagandha, Hadjod (Cissus), Sesame seeds', hi: 'अश्वगंधा, हड़जोड़, काले तिल', pa: 'ਅਸ਼ਵਗੰਧਾ, ਹੱਡਜੋੜ, ਤਿਲ' },
    wholeFoodSources: { en: 'Spinach, cabbage, avocado, whole rye & green vegetables', hi: 'पालक, पत्तागोभी, एवोकाडो व साबुत राई', pa: 'ਪਾਲਕ, ਪੱਤਾਗੋਭੀ, ਐਵੋਕਾਡੋ ਤੇ ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ' },
    wellnessNote: { en: 'Pairs elastic tissue support with warm oil massage and grounded rest.', hi: 'गर्म तेल मालिश व संतुलित विश्राम के साथ ऊतक लचीलेपन में सहायक।', pa: 'ਗਰਮ ਤੇਲ ਮਾਲਿਸ਼ ਤੇ ਆਰਾਮ ਨਾਲ ਲਚਕ ਬਣਾਈ ਰੱਖਣ ਵਿੱਚ ਸਹਾਇਕ।' },
  },
  'calc-phos': {
    saltId: 'calc-phos',
    wuXingElement: { en: 'Earth + Water (Building & Nourishment)', hi: 'पृथ्वी व जल (पोषण निर्माण)', pa: 'ਧਰਤੀ ਤੇ ਪਾਣੀ (ਪੋਸ਼ਣ)' },
    organPair: { en: 'Spleen/Stomach, Bones & Marrow', hi: 'पाचन, अस्थियां व मज्जा', pa: 'ਪਾਚਨ, ਹੱਡੀਆਂ ਤੇ ਮੱਜਾ' },
    meridianClock: { en: 'Kidney / Spleen · 9–11 AM & 5–7 PM (Educational Model)', hi: 'प्लीहा / वृक्क मेरिडियन (शैक्षिक मॉडल)', pa: 'ਤਿੱਲੀ / ਗੁਰਦਾ ਮੈਰੀਡੀਅਨ (ਸਿੱਖਿਆ ਮਾਡਲ)' },
    chakra: { en: 'Svadhisthana & Muladhara (Vitality & Growth)', hi: 'स्वाधिष्ठान व मूलाधार चक्र (पोषण व विकास)', pa: 'ਸਵਾਧਿਸ਼ਠਾਨ ਤੇ ਮੂਲਾਧਾਰ ਚੱਕਰ (ਪੋਸ਼ਣ)' },
    ayurvedicHerbs: { en: 'Shatavari, Amla, Ragi & Soaked Almonds', hi: 'शतावरी, आंवला, रागी व भीगे बादाम', pa: 'ਸ਼ਤਾਵਰੀ, ਆਂਵਲਾ, ਰਾਗੀ ਤੇ ਭਿੱਜੇ ਬਦਾਮ' },
    wholeFoodSources: { en: 'Alfalfa, celery, spinach, kale, yogurt & sesame', hi: 'अल्फाल्फा, अजमोद (Celery), पालक, दही व तिल', pa: 'ਅਲਫਾਲਫਾ, ਪਾਲਕ, ਦਹੀਂ ਤੇ ਤਿਲ' },
    wellnessNote: { en: 'Supports nutrient assimilation during growth, recovery, and senior years.', hi: 'विकास, स्वास्थ्य-लाभ व वृद्धावस्था में पोषण अवशोषण को सहारा देता है।', pa: 'ਵਾਧੇ ਤੇ ਰਿਕਵਰੀ ਦੌਰਾਨ ਪੋਸ਼ਣ ਜਜ਼ਬ ਕਰਨ ਵਿੱਚ ਸਹਾਇਕ।' },
  },
  'calc-sulph': {
    saltId: 'calc-sulph',
    wuXingElement: { en: 'Metal + Fire (Purification & Skin)', hi: 'धातु व अग्नि (त्वचा व रक्त शुद्धि)', pa: 'ਧਾਤੂ ਤੇ ਅੱਗ (ਚਮੜੀ ਸਫਾਈ)' },
    organPair: { en: 'Skin, Blood & Mucous Surfaces', hi: 'त्वचा, रक्त व श्लेष्मा झिल्ली', pa: 'ਚਮੜੀ ਤੇ ਖੂਨ' },
    meridianClock: { en: 'Triple Warmer / Lung · 9–11 PM & 3–5 AM (Educational Model)', hi: 'लिवर / फेफड़े शुद्धि मेरिडियन (शैक्षिक मॉडल)', pa: 'ਜਿਗਰ / ਫੇਫੜੇ ਮੈਰੀਡੀਅਨ (ਸਿੱਖਿਆ ਮਾਡਲ)' },
    chakra: { en: 'Manipura & Svadhisthana (Metabolic Cleansing)', hi: 'मणिपुर व स्वाधिष्ठान चक्र (शुद्धि)', pa: 'ਮਨੀਪੁਰ ਚੱਕਰ (ਸ਼ੁੱਧੀ)' },
    ayurvedicHerbs: { en: 'Neem, Manjistha, Turmeric (culinary)', hi: 'नीम, मंजिष्ठा, हल्दी (आहार में)', pa: 'ਨੀਮ, ਮੰਜੀਠ, ਹਲਦੀ' },
    wholeFoodSources: { en: 'Garlic, onions, radishes, cauliflower & watercress', hi: 'लहसुन, प्याज, मूली, फूलगोभी व हरी पत्तेदार सब्जियां', pa: 'ਲਸਣ, ਪਿਆਜ਼, ਮੂਲੀ, ਗੋਭੀ ਤੇ ਹਰੇ ਪੱਤੇ' },
    wellnessNote: { en: 'Supports gentle tissue clearing alongside clean hygiene and physician care for infections.', hi: 'स्वच्छता व चिकित्सक सलाह के साथ त्वचा शुद्धि में सहायक।', pa: 'ਸਫਾਈ ਤੇ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਨਾਲ ਚਮੜੀ ਲਈ ਸਹਾਇਕ।' },
  },
  'ferr-phos': {
    saltId: 'ferr-phos',
    wuXingElement: { en: 'Fire + Metal (Oxygen & Circulation)', hi: 'अग्नि व धातु (ऑक्सीजन व संचार)', pa: 'ਅੱਗ ਤੇ ਧਾਤੂ (ਆਕਸੀਜਨ)' },
    organPair: { en: 'Blood Vessels, Lungs & Heart Flow', hi: 'रक्तवाहिनियां, फेफड़े व हृदय प्रवाह', pa: 'ਖੂਨ ਨਾੜੀਆਂ, ਫੇਫੜੇ ਤੇ ਦਿਲ' },
    meridianClock: { en: 'Heart / Lung · 3–5 AM & 11 AM–1 PM (Educational Model)', hi: 'हृदय / फेफड़े ऑक्सीजन मेरिडियन (शैक्षिक मॉडल)', pa: 'ਦਿਲ / ਫੇਫੜੇ ਮੈਰੀਡੀਅਨ (ਸਿੱਖਿਆ ਮਾਡਲ)' },
    chakra: { en: 'Anahata (Heart Chakra — Prana & Circulation)', hi: 'अनाहत (हृदय चक्र — प्राण व रक्त संचार)', pa: 'ਅਨਾਹਤ (ਦਿਲ ਚੱਕਰ — ਪ੍ਰਾਣ ਤੇ ਖੂਨ)' },
    ayurvedicHerbs: { en: 'Punarnava, Amla (Vit C), Dates & Beetroot', hi: 'पुनर्नवा, आंवला, खजूर व चुकंदर', pa: 'ਪੁਨਰਨਵਾ, ਆਂਵਲਾ, ਖਜੂਰ ਤੇ ਚੁਕੰਦਰ' },
    wholeFoodSources: { en: 'Spinach, beetroot, strawberries, dates & lentils', hi: 'पालक, चुकंदर, खजूर, दालें व स्ट्रॉबेरी', pa: 'ਪਾਲਕ, ਚੁਕੰਦਰ, ਖਜੂਰ, ਦਾਲਾਂ ਤੇ ਸਟ੍ਰਾਬੇਰੀ' },
    wellnessNote: { en: 'First-stage cooling oxygenation aid; never substitute urgent care for >104°F fever.', hi: 'प्रथम अवस्था ऑक्सीजन सहायक; १०४°F से अधिक बुखार में तुरंत अस्पताल जाएं।', pa: '104°F ਤੋਂ ਵੱਧ ਬੁਖਾਰ ਵਿੱਚ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ।' },
  },
  'kali-mur': {
    saltId: 'kali-mur',
    wuXingElement: { en: 'Metal (Lung / Mucus Clearance)', hi: 'धातु (फेफड़े व कफ शुद्धि)', pa: 'ਧਾਤੂ (ਫੇਫੜੇ ਤੇ ਬਲਗਮ)' },
    organPair: { en: 'Lungs, Lymph Glands & Throat', hi: 'फेफड़े, लसीका ग्रंथियां व गला', pa: 'ਫੇਫੜੇ, ਗ੍ਰੰਥੀਆਂ ਤੇ ਗਲਾ' },
    meridianClock: { en: 'Lung / Large Intestine · 3–7 AM (Educational Model)', hi: 'फेफड़े व बृहदांत्र मेरिडियन (शैक्षिक मॉडल)', pa: 'ਫੇਫੜੇ ਤੇ ਵੱਡੀ ਆਂਤੜੀ (ਸਿੱਖਿਆ ਮਾਡਲ)' },
    chakra: { en: 'Vishuddha (Throat Chakra — Mucosa & Clarity)', hi: 'विशुद्धि (कंठ चक्र — गला व श्वसन शुद्धि)', pa: 'ਵਿਸ਼ੁੱਧੀ (ਗਲਾ ਚੱਕਰ — ਸਾਹ ਸਫਾਈ)' },
    ayurvedicHerbs: { en: 'Tulsi, Mulethi (Licorice), Ginger', hi: 'तुलसी, मुलेठी, अदरक', pa: 'ਤੁਲਸੀ, ਮੁਲੱਠੀ, ਅਦਰਕ' },
    wholeFoodSources: { en: 'Green beans, carrots, beets, asparagus & peach', hi: 'हरी फलियां, गाजर, चुकंदर व आड़ू', pa: 'ਫਲੀਆਂ, ਗਾਜਰ, ਚੁਕੰਦਰ ਤੇ ਆੜੂ' },
    wellnessNote: { en: 'Classical partner for thick white congestion alongside warm gargles and steam.', hi: 'गुनगुने गरारे व भाप के साथ गाढ़े सफेद कफ में सहायक।', pa: 'ਗਰਾਰੇ ਤੇ ਭਾਫ ਨਾਲ ਚਿੱਟੇ ਬਲਗਮ ਵਿੱਚ ਸਹਾਇਕ।' },
  },
  'kali-phos': {
    saltId: 'kali-phos',
    wuXingElement: { en: 'Wood + Fire (Nerve & Mind Calm)', hi: 'काष्ठ व अग्नि (स्नायु व मन शांति)', pa: 'ਲੱਕੜ ਤੇ ਅੱਗ (ਨਸਾਂ ਤੇ ਮਨ)' },
    organPair: { en: 'Brain, Nerves & Emotional Center', hi: 'मस्तिष्क, नसें व भाव केंद्र', pa: 'ਦਿਮਾਗ, ਨਸਾਂ ਤੇ ਮਨ' },
    meridianClock: { en: 'Pericardium / Heart · 7–9 PM & 11 AM–1 PM (Educational Model)', hi: 'मस्तिष्क व हृदय पेरिकार्डियम (शैक्षिक मॉडल)', pa: 'ਦਿਮਾਗ ਤੇ ਦਿਲ ਮੈਰੀਡੀਅਨ (ਸਿੱਖਿਆ ਮਾਡਲ)' },
    chakra: { en: 'Ajna (Third Eye — Nerve Light & Calm)', hi: 'आज्ञा चक्र (स्नायु शांत व मानसिक स्पष्टता)', pa: 'ਆਗਿਆ ਚੱਕਰ (ਦਿਮਾਗੀ ਸ਼ਾਂਤੀ)' },
    ayurvedicHerbs: { en: 'Brahmi, Shankhpushpi, Jatamansi', hi: 'ब्राह्मी, शंखपुष्पी, जटामांसी', pa: 'ਬ੍ਰਾਹਮੀ, ਸ਼ੰਖਪੁਸ਼ਪੀ' },
    wholeFoodSources: { en: 'Walnuts, celery, lemon, lettuce & whole almonds', hi: 'अखरोट, अजमोद (Celery), नींबू, सलाद व बादाम', pa: 'ਅਖਰੋਟ, ਸਲਾਦ, ਨਿੰਬੂ ਤੇ ਬਦਾਮ' },
    wellnessNote: { en: 'Supports calm sleep and mental stamina during exams or heavy caregiving.', hi: 'परीक्षा व मानसिक थकान में शांत एकाग्रता व नींद में सहायक।', pa: 'ਪ੍ਰੀਖਿਆ ਤੇ ਥਕਾਵਟ ਵਿੱਚ ਸ਼ਾਂਤੀ ਤੇ ਨੀਂਦ ਲਈ ਸਹਾਇਕ।' },
  },
  'kali-sulph': {
    saltId: 'kali-sulph',
    wuXingElement: { en: 'Metal (Skin Breathing & Renewal)', hi: 'धातु (त्वचा श्वसन व नवीनीकरण)', pa: 'ਧਾਤੂ (ਚਮੜੀ ਤੇ ਸਾਹ)' },
    organPair: { en: 'Epidermis, Scalp & Airways', hi: 'बाहरी त्वचा, सिर की त्वचा व श्वासनली', pa: 'ਚਮੜੀ, ਵਾਲਾਂ ਦੀ ਜੜ੍ਹ ਤੇ ਸਾਹ' },
    meridianClock: { en: 'Lung / Small Intestine · 3–5 AM & 1–3 PM (Educational Model)', hi: 'त्वचा व श्वसन मेरिडियन (शैक्षिक मॉडल)', pa: 'ਚਮੜੀ ਤੇ ਸਾਹ ਮੈਰੀਡੀਅਨ (ਸਿੱਖਿਆ ਮਾਡਲ)' },
    chakra: { en: 'Anahata & Vishuddha (Surface Oxygen Exchange)', hi: 'अनाहत व विशुद्धि चक्र (सतही ऑक्सीजन)', pa: 'ਅਨਾਹਤ ਤੇ ਵਿਸ਼ੁੱਧੀ (ਆਕਸੀਜਨ ਵਹਾਅ)' },
    ayurvedicHerbs: { en: 'Giloy, Haritaki, Triphala (gentle)', hi: 'गिलोय, हरीतकी, त्रिफला', pa: 'ਗਿਲੋਏ, ਤ੍ਰਿਫਲਾ' },
    wholeFoodSources: { en: 'Dandelion greens, oats, whole grains & endive', hi: 'सिंहपर्णी पत्ते, ओट्स, साबुत अनाज व हरी सब्जियां', pa: 'ਓਟਸ, ਸਾਬਤ ਅਨਾਜ ਤੇ ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ' },
    wellnessNote: { en: 'Thrives with fresh outdoor air, proper ventilation, and light seasonal foods.', hi: 'ताज़ी हवा, हवादार कमरे व हल्के मौसमी आहार के साथ श्रेष्ठ लाभ।', pa: 'ਤਾਜ਼ੀ ਹਵਾ ਤੇ ਹਲਕੇ ਭੋਜਨ ਨਾਲ ਵਧੀਆ ਅਸਰ।' },
  },
  'mag-phos': {
    saltId: 'mag-phos',
    wuXingElement: { en: 'Wood (Smooth Flow / Anti-Spasm)', hi: 'काष्ठ (सहज प्रवाह व ऐंठन मुक्ति)', pa: 'ਲੱਕੜ (ਕੜਵੱਲ ਮੁਕਤੀ)' },
    organPair: { en: 'Liver/Smooth Muscles & Peripheral Nerves', hi: 'मांसपेशियां व संवेदी नसें', pa: 'ਮਾਸਪੇਸ਼ੀਆਂ ਤੇ ਨਸਾਂ' },
    meridianClock: { en: 'Gallbladder / Stomach · 11 PM–1 AM & 7–9 AM (Educational Model)', hi: 'पित्ताशय व स्नायु मेरिडियन (शैक्षिक मॉडल)', pa: 'ਪਿੱਤਾ ਤੇ ਮਾਸਪੇਸ਼ੀ ਮੈਰੀਡੀਅਨ (ਸਿੱਖਿਆ ਮਾਡਲ)' },
    chakra: { en: 'Manipura (Solar Plexus — Muscle Release)', hi: 'मणिपुर चक्र (स्नायु व उदर ऐंठन शांति)', pa: 'ਮਨੀਪੁਰ ਚੱਕਰ (ਕੜਵੱਲ ਮੁਕਤੀ)' },
    ayurvedicHerbs: { en: 'Ajwain (carom), Fennel, Pumpkin seeds', hi: 'अजवायन, सौंफ, कद्दू के बीज', pa: 'ਅਜਵੈਨ, ਸੌਂਫ, ਕੱਦੂ ਦੇ ਬੀਜ' },
    wholeFoodSources: { en: 'Figs, almonds, tomatoes, pumpkin seeds & spinach', hi: 'अंजीर, बादाम, टमाटर, कद्दू के बीज व पालक', pa: 'ਅੰਜੀਰ, ਬਦਾਮ, ਟਮਾਟਰ, ਕੱਦੂ ਦੇ ਬੀਜ ਤੇ ਪਾਲਕ' },
    wellnessNote: { en: 'Best remembered with warmth and gentle stretching ("hot Mag Phos").', hi: 'गर्म सिकाई व गुनगुने पानी के साथ ऐंठन/मरोड़ शांत करने में सहायक।', pa: 'ਗਰਮ ਸਿਕਾਈ ਤੇ ਕੋਸੇ ਪਾਣੀ ਨਾਲ ਕੜਵੱਲ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।' },
  },
  'nat-mur': {
    saltId: 'nat-mur',
    wuXingElement: { en: 'Water (Fluid Equilibrium)', hi: 'जल (कोशिकीय जल संतुलन)', pa: 'ਪਾਣੀ (ਜਲ ਸੰਤੁਲਨ)' },
    organPair: { en: 'Kidneys, Tear/Mucus Glands & Skin Moisture', hi: 'गुर्दे, जल ग्रंथियां व त्वचा नमी', pa: 'ਗੁਰਦੇ, ਨਮੀ ਤੇ ਚਮੜੀ' },
    meridianClock: { en: 'Bladder / Stomach · 3–5 PM & 7–9 AM (Educational Model)', hi: 'मूत्राशय व जल वितरण मेरिडियन (शैक्षिक मॉडल)', pa: 'ਬਲੈਡਰ ਤੇ ਪਾਣੀ ਮੈਰੀਡੀਅਨ (ਸਿੱਖਿਆ ਮਾਡਲ)' },
    chakra: { en: 'Vishuddha & Svadhisthana (Fluid Harmony)', hi: 'विशुद्धि व स्वाधिष्ठान (जल सामंजस्य)', pa: 'ਵਿਸ਼ੁੱਧੀ ਤੇ ਸਵਾਧਿਸ਼ਠਾਨ (ਜਲ ਸੰਤੁਲਨ)' },
    ayurvedicHerbs: { en: 'Coriander seed water, Amla, Kokum/Melons', hi: 'धनिया पानी, आंवला, मौसमी रसदार फल', pa: 'ਧਨੀਆ ਪਾਣੀ, ਆਂਵਲਾ, ਰਸਦਾਰ ਫਲ' },
    wholeFoodSources: { en: 'Sea vegetables, celery, cabbage, spinach & tomatoes', hi: 'समुद्री सब्जियां, अजमोद, पत्तागोभी, पालक व टमाटर', pa: 'ਪੱਤਾਗੋਭੀ, ਪਾਲਕ, ਟਮਾਟਰ ਤੇ ਰਸਦਾਰ ਫਲ' },
    wellnessNote: { en: 'Steady hydration beats gulping; follow doctor sodium advice for BP/kidney care.', hi: 'थोड़ा-थोड़ा जल पीना उत्तम; हाई BP/किडनी रोग में डॉक्टर की नमक सीमा मानें।', pa: 'ਹਾਈ ਬੀਪੀ/ਕਿਡਨੀ ਰੋਗ ਵਿੱਚ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਮੰਨੋ।' },
  },
  'nat-phos': {
    saltId: 'nat-phos',
    wuXingElement: { en: 'Earth (Stomach Acid-Alkaline Balance)', hi: 'पृथ्वी (अम्ल-क्षार संतुलन)', pa: 'ਧਰਤੀ (ਤੇਜ਼ਾਬੀ-ਖਾਰੀ ਸੰਤੁਲਨ)' },
    organPair: { en: 'Stomach, Joints & Lipid Metabolism', hi: 'आमाशय, जोड़ व वसा पाचन', pa: 'ਪੇਟ, ਜੋੜ ਤੇ ਪਾਚਨ' },
    meridianClock: { en: 'Stomach / Spleen · 7–11 AM (Educational Model)', hi: 'आमाशय / प्लीहा मेरिडियन (शैक्षिक मॉडल)', pa: 'ਪੇਟ / ਤਿੱਲੀ ਮੈਰੀਡੀਅਨ (ਸਿੱਖਿਆ ਮਾਡਲ)' },
    chakra: { en: 'Manipura (Digestive Fire Balance)', hi: 'मणिपुर चक्र (जठराग्नि व अम्ल संतुलन)', pa: 'ਮਨੀਪੁਰ ਚੱਕਰ (ਪਾਚਨ ਤੇ ਤੇਜ਼ਾਬ ਸੰਤੁਲਨ)' },
    ayurvedicHerbs: { en: 'Fennel, Licorice (small), Lauki & Cucumber', hi: 'सौंफ, लौकी, खीरा, हल्का जीरा', pa: 'ਸੌਂਫ, ਘੀਆ, ਖੀਰਾ, ਜੀਰਾ' },
    wholeFoodSources: { en: 'Alfalfa, celery, raisins, coconut & beets', hi: 'अल्फाल्फा, अजमोद, किशमिश, नारियल व चुकंदर', pa: 'ਕਿਸ਼ਮਿਸ਼, ਨਾਰੀਅਲ, ਚੁਕੰਦਰ ਤੇ ਸਬਜ਼ੀਆਂ' },
    wellnessNote: { en: 'Supports acid-alkaline calm after rich meals; never ignore chest pain as simple gas.', hi: 'सीने में दर्द को गैस न समझें—संदेह होने पर तुरंत अस्पताल जाएं।', pa: 'ਛਾਤੀ ਦੇ ਦਰਦ ਨੂੰ ਗੈਸ ਨਾ ਸਮਝੋ—ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ।' },
  },
  'nat-sulph': {
    saltId: 'nat-sulph',
    wuXingElement: { en: 'Wood + Water (Liver & Bile Detox)', hi: 'काष्ठ व जल (यकृत व पित्त शुद्धि)', pa: 'ਲੱਕੜ ਤੇ ਪਾਣੀ (ਜਿਗਰ ਸਫਾਈ)' },
    organPair: { en: 'Liver, Gallbladder & Pancreas Support', hi: 'लिवर, पित्ताशय व जल निष्कासन', pa: 'ਜਿਗਰ ਤੇ ਪਿੱਤਾ' },
    meridianClock: { en: 'Liver / Large Intestine · 1–3 AM & 5–7 AM (Educational Model)', hi: 'यकृत व पित्ताशय मेरिडियन (शैक्षिक मॉडल)', pa: 'ਜਿਗਰ ਤੇ ਪਿੱਤਾ ਮੈਰੀਡੀਅਨ (ਸਿੱਖਿਆ ਮਾਡਲ)' },
    chakra: { en: 'Manipura (Bile & Tissue Fluid Clearing)', hi: 'मणिपुर चक्र (यकृत व अतिरिक्त जल निकास)', pa: 'ਮਨੀਪੁਰ ਚੱਕਰ (ਜਿਗਰ ਤੇ ਪਾਣੀ ਨਿਕਾਸ)' },
    ayurvedicHerbs: { en: 'Bhumi Amla, Kutki (under Vaidya), Methi', hi: 'भूमि आंवला, मेथी दाना, हरी सब्जियां', pa: 'ਭੂਮੀ ਆਂਵਲਾ, ਮੇਥੀ, ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ' },
    wholeFoodSources: { en: 'Cauliflower, celery, radishes, cucumbers & chard', hi: 'फूलगोभी, अजमोद, मूली, खीरा व हरी सब्जियां', pa: 'ਗੋਭੀ, ਮੂਲੀ, ਖੀਰਾ ਤੇ ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ' },
    wellnessNote: { en: 'Classical damp-weather and bilious helper; jaundice always needs urgent medical care.', hi: 'पीलिया (पीली आंखें/पेशाब) में तुरंत योग्य चिकित्सक से उपचार कराएं।', pa: 'ਪੀਲੀਏ ਵਿੱਚ ਤੁਰੰਤ ਡਾਕਟਰ ਕੋਲ ਜਾਓ।' },
  },
  'silicea': {
    saltId: 'silicea',
    wuXingElement: { en: 'Earth + Metal (Structure & Courage)', hi: 'पृथ्वी व धातु (संरचना व आत्मबल)', pa: 'ਧਰਤੀ ਤੇ ਧਾਤੂ (ਮਜ਼ਬੂਤੀ)' },
    organPair: { en: 'Hair, Nails, Dermis & Connective Matrix', hi: 'बाल, नाखून, त्वचा व संयोजी ऊतक', pa: 'ਵਾਲ, ਨਹੁੰ ਤੇ ਚਮੜੀ' },
    meridianClock: { en: 'Large Intestine / Small Intestine · 5–7 AM & 1–3 PM (Educational Model)', hi: 'त्वचा व आंत्र मेरिडियन (शैक्षिक मॉडल)', pa: 'ਚਮੜੀ ਤੇ ਆਂਤੜੀ ਮੈਰੀਡੀਅਨ (ਸਿੱਖਿਆ ਮਾਡਲ)' },
    chakra: { en: 'Sahasrara & Ajna (Clarity, Poise & Integrity)', hi: 'सहस्रार व आज्ञा चक्र (आत्मबल व संरचना)', pa: 'ਸਹਸ੍ਰਾਰ ਤੇ ਆਗਿਆ (ਆਤਮ-ਵਿਸ਼ਵਾਸ)' },
    ayurvedicHerbs: { en: 'Horsetail (traditional), Oats, Millet, Bamboo shoot', hi: 'ओट्स, बाजरा, खीरे का छिलका, तिल', pa: 'ਓਟਸ, ਬਾਜਰਾ, ਖੀਰਾ, ਤਿਲ' },
    wholeFoodSources: { en: 'Oats, barley, millet, blackstrap molasses & dandelion', hi: 'जई (Oats), जौ, बाजरा, गुड़/राभ व खीरे का छिलका', pa: 'ਓਟਸ, ਜੌਂ, ਬਾਜਰਾ, ਖੀਰਾ ਤੇ ਗੁੜ' },
    wellnessNote: { en: 'Gentle reminder: consult practitioner before use if you have surgical implants or stents.', hi: 'यदि शरीर में सर्जिकल इम्प्लांट/स्टेंट हो तो डॉक्टर की देखरेख में ही लें।', pa: 'ਇਮਪਲਾਂਟ ਜਾਂ ਸਟੈਂਟ ਹੋਣ ਤੇ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਬਿਨਾਂ ਨਾ ਲਓ।' },
  },
};

// Classical Dr. W.H. Schüssler / Carey-Perry 9-Month Pregnancy Cell Salt Educational Schedule
// STRICT SAFETY: Never replaces prenatal folic acid, iron, calcium, scans, or OB/GYN care!
export const PREGNANCY_MONTH_GUIDES: PregnancyMonthGuide[] = [
  {
    month: 1,
    title: { en: 'Month 1 — Foundation', hi: 'माह १ — आधार निर्माण', pa: 'ਮਹੀਨਾ 1 — ਨੀਂਹ' },
    recommendedSalts: ['calc-fluor', 'mag-phos', 'ferr-phos'],
    focusArea: { en: 'Gentle structural elasticity, calm nerves & oxygen flow.', hi: 'ऊतक लचीलापन, शांत स्नायु व रक्त संचार।', pa: 'ਲਚਕ, ਸ਼ਾਂਤ ਨਸਾਂ ਤੇ ਆਕਸੀਜਨ।' },
    gentleNote: { en: 'Always take OB/GYN-prescribed folic acid & prenatal vitamins.', hi: 'चिकित्सक द्वारा दी गई फोलिक एसिड व प्रीनेटल दवा अवश्य जारी रखें।', pa: 'ਡਾਕਟਰ ਦੀ ਫੋਲਿਕ ਐਸਿਡ ਦਵਾਈ ਜ਼ਰੂਰ ਲਓ।' },
  },
  {
    month: 2,
    title: { en: 'Month 2 — Early Cellular Form', hi: 'माह २ — कोशिकीय गठन', pa: 'ਮਹੀਨਾ 2 — ਸੈੱਲ ਬਣਤਰ' },
    recommendedSalts: ['calc-fluor', 'mag-phos', 'ferr-phos'],
    focusArea: { en: 'Morning nausea calm & early tissue resilience.', hi: 'शुरुआती उल्टी/थकान में सहारा व कोमल पोषण।', pa: 'ਸ਼ੁਰੂਆਤੀ ਥਕਾਵਟ ਵਿੱਚ ਸਹਾਰਾ।' },
    gentleNote: { en: 'Persistent vomiting or spotting needs immediate OB review.', hi: 'लगातार उल्टी या रक्तस्राव पर तुरंत डॉक्टर से मिलें।', pa: 'ਲਗਾਤਾਰ ਉਲਟੀ/ਖੂਨ ਤੇ ਤੁਰੰਤ ਡਾਕਟਰ ਕੋਲ ਜਾਓ।' },
  },
  {
    month: 3,
    title: { en: 'Month 3 — Oxygen & Ease', hi: 'माह ३ — ऑक्सीजन व आराम', pa: 'ਮਹੀਨਾ 3 — ਆਕਸੀਜਨ ਤੇ ਆਰਾਮ' },
    recommendedSalts: ['calc-fluor', 'mag-phos', 'nat-mur'],
    focusArea: { en: 'Elasticity, mild cramp comfort & steady hydration.', hi: 'लचीलापन, हल्के खिंचाव में आराम व जल संतुलन।', pa: 'ਲਚਕ ਤੇ ਪਾਣੀ ਦਾ ਸੰਤੁਲਨ।' },
    gentleNote: { en: 'Never skip first-trimester ultrasound or blood tests.', hi: 'प्रथम तिमाही के अल्ट्रासाउंड व खून जांच समय पर कराएं।', pa: 'ਪਹਿਲੀ ਤਿਮਾਹੀ ਦੇ ਟੈਸਟ ਸਮੇਂ ਸਿਰ ਕਰਵਾਓ।' },
  },
  {
    month: 4,
    title: { en: 'Month 4 — Bones & Fluid', hi: 'माह ४ — अस्थि व जल संतुलन', pa: 'ਮਹੀਨਾ 4 — ਹੱਡੀਆਂ ਤੇ ਪਾਣੀ' },
    recommendedSalts: ['calc-fluor', 'nat-mur', 'silicea'],
    focusArea: { en: 'Fluid distribution, skin comfort & connective tissue.', hi: 'त्वचा नमी, जल वितरण व संयोजी ऊतक पोषण।', pa: 'ਚਮੜੀ ਨਮੀ ਤੇ ਟਿਸ਼ੂ ਪੋਸ਼ਣ।' },
    gentleNote: { en: 'Pair with prescribed calcium & balanced protein diet.', hi: 'चिकित्सक द्वारा सुझाए कैल्शियम व प्रोटीन आहार जारी रखें।', pa: 'ਕੈਲਸ਼ੀਅਮ ਤੇ ਪ੍ਰੋਟੀਨ ਖੁਰਾਕ ਜਾਰੀ ਰੱਖੋ।' },
  },
  {
    month: 5,
    title: { en: 'Month 5 — Strength & Blood', hi: 'माह ५ — शक्ति व रक्त', pa: 'ਮਹੀਨਾ 5 — ਤਾਕਤ ਤੇ ਖੂਨ' },
    recommendedSalts: ['calc-fluor', 'ferr-phos', 'silicea'],
    focusArea: { en: 'Supporting oxygen supply & healthy hair/skin tone.', hi: 'ऑक्सीजन आपूर्ति एवं त्वचा/बाल स्वास्थ्य संदर्भ।', pa: 'ਆਕਸੀਜਨ ਤੇ ਚਮੜੀ ਸੰਤੁਲਨ।' },
    gentleNote: { en: 'Monitor hemoglobin regularly with your maternity doctor.', hi: 'हीमोग्लोबिन की नियमित जांच डॉक्टर से करवाएं।', pa: 'ਹੀਮੋਗਲੋਬਿਨ ਦੀ ਨਿਯਮਤ ਜਾਂਚ ਕਰਵਾਓ।' },
  },
  {
    month: 6,
    title: { en: 'Month 6 — Calm Energy', hi: 'माह ६ — शांत ऊर्जा', pa: 'ਮਹੀਨਾ 6 — ਸ਼ਾਂਤ ਊਰਜਾ' },
    recommendedSalts: ['calc-fluor', 'mag-phos', 'ferr-phos'],
    focusArea: { en: 'Leg cramp comfort & warm restful sleep.', hi: 'पैरों की ऐंठन में आराम व गहरी नींद हेतु सहायक।', pa: 'ਲੱਤਾਂ ਦੇ ਕੜਵੱਲ ਤੇ ਨੀਂਦ ਲਈ ਸਹਾਇਕ।' },
    gentleNote: { en: 'Watch for sudden swelling or high BP—consult OB immediately.', hi: 'अचानक सूजन या हाई BP होने पर तुरंत अस्पताल जाएं।', pa: 'ਅਚਾਨਕ ਸੋਜ ਜਾਂ ਹਾਈ BP ਤੇ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ।' },
  },
  {
    month: 7,
    title: { en: 'Month 7 — Mineral Reserve', hi: 'माह ७ — खनिज संचय', pa: 'ਮਹੀਨਾ 7 — ਖਣਿਜ ਸੰਚਾਰ' },
    recommendedSalts: ['calc-fluor', 'calc-phos', 'mag-phos'],
    focusArea: { en: 'Bone mineralization & smooth muscular comfort.', hi: 'अस्थि पोषण एवं मांसपेशी विश्राम का पारंपरिक चरण।', pa: 'ਹੱਡੀਆਂ ਤੇ ਮਾਸਪੇਸ਼ੀ ਆਰਾਮ।' },
    gentleNote: { en: 'Attend scheduled glucose screening (GTT) & prenatal visits.', hi: 'शुगर जांच व नियमित गर्भ जांच अवश्य पूरी करें।', pa: 'ਸ਼ੂਗਰ ਤੇ ਨਿਯਮਤ ਜਾਂਚ ਜ਼ਰੂਰ ਕਰਵਾਓ।' },
  },
  {
    month: 8,
    title: { en: 'Month 8 — Elasticity & Rest', hi: 'माह ८ — लचीलापन व विश्राम', pa: 'ਮਹੀਨਾ 8 — ਲਚਕ ਤੇ ਆਰਾਮ' },
    recommendedSalts: ['calc-fluor', 'calc-phos', 'ferr-phos'],
    focusArea: { en: 'Pelvic tissue elasticity & maternal stamina.', hi: 'प्रसव पूर्व ऊर्जा व ऊतक लचीलेपन में सहायक।', pa: 'ਜਣੇਪੇ ਤੋਂ ਪਹਿਲਾਂ ਊਰਜਾ ਤੇ ਲਚਕ।' },
    gentleNote: { en: 'Use only with OB/GYN knowledge; track baby movement daily.', hi: 'शिशु की हलचल प्रतिदिन ध्यान दें व डॉक्टर की सलाह लें।', pa: 'ਬੱਚੇ ਦੀ ਹਲਚਲ ਧਿਆਨ ਰੱਖੋ।' },
  },
  {
    month: 9,
    title: { en: 'Month 9 — Gentle Readiness', hi: 'माह ९ — कोमल तैयारी', pa: 'ਮਹੀਨਾ 9 — ਤਿਆਰੀ' },
    recommendedSalts: ['calc-fluor', 'kali-phos', 'silicea'],
    focusArea: { en: 'Emotional calm, nerve stamina & tissue readiness (BC-26 context).', hi: 'मानसिक धैर्य, आत्मबल व कोमल ऊतक तैयारी (BC-26 संदर्भ)।', pa: 'ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ ਤੇ ਤਿਆਰੀ (BC-26)।' },
    gentleNote: { en: 'Severe pain, fluid leak, or bleeding = go to maternity hospital immediately!', hi: 'पानी छूटना, तेज़ दर्द या रक्तस्राव होने पर तुरंत अस्पताल जाएं!', pa: 'ਤੇਜ਼ ਦਰਦ ਜਾਂ ਪਾਣੀ/ਖੂਨ ਪੈਣ ਤੇ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ!' },
  },
];

// Audited Text-Only Private Chart Knowledge Registry — ZERO raw chart images bundled or exposed.
export const PRIVATE_CHART_KNOWLEDGE_SLOTS: PrivateChartKnowledgeRecord[] = [
  {
    chartId: 'core_schuessler_12',
    topic: {
      en: 'Core 12 Tissue Salts & 10-Chart Clinical Synthesis',
      hi: 'मूल १२ टिश्यू सॉल्ट व १०-चार्ट समग्र संहिता',
      pa: 'ਮੂਲ 12 ਟਿਸ਼ੂ ਸਾਲਟ ਤੇ 10-ਚਾਰਟ ਸੰਪੂਰਨ ਸਾਰ',
    },
    sourceLabel: 'Verified Dr. W.H. Schüssler Classic Reference',
    verifiedFacts: [
      {
        en: 'All 12 salts, chemical formulas (3 Calc + 3 Kali + 3 Nat + Ferr Phos, Mag Phos, Silicea), potencies (3X/6X/12X/200X), and BC 1–28 integrated.',
        hi: 'सभी १२ लवण, सूत्र (३ कैल्क + ३ काली + ३ नैट + अन्य ३), शक्तियां व बायो-कॉम्बिनेशन BC 1–28 संकलित।',
        pa: 'ਸਾਰੇ 12 ਲੂਣ, ਫਾਰਮੂਲੇ (3 ਕੈਲਕ + 3 ਕਾਲੀ + 3 ਨੈਟ + ਹੋਰ 3) ਤੇ BC 1–28 ਸ਼ਾਮਲ।',
      },
    ],
    linkedSaltIds: [
      'calc-fluor', 'calc-phos', 'calc-sulph', 'ferr-phos', 'kali-mur', 'kali-phos',
      'kali-sulph', 'mag-phos', 'nat-mur', 'nat-phos', 'nat-sulph', 'silicea',
    ],
    status: 'verified',
  },
  {
    chartId: 'four_stage_and_mind_map',
    topic: {
      en: '4-Stage Cellular System, Memory Mnemonics & Quick Pairs',
      hi: '४-चरणीय प्रणाली, स्मृति सूत्र व ६ त्वरित युग्म',
      pa: '4-ਪੜਾਵੀ ਪ੍ਰਣਾਲੀ, ਯਾਦ-ਸੂਤਰ ਤੇ 6 ਤੁਰੰਤ ਜੋੜੇ',
    },
    sourceLabel: 'Mind Map, 4-Stage Framework & Clinical Guide Charts (Audited)',
    verifiedFacts: [
      {
        en: 'Maps Stage 1 Purification (Calc Sulph, Kali Mur, Kali Sulph), Stage 2 Balance (Nat Phos, Nat Mur, Nat Sulph), Stage 3 Energy (Kali Phos, Ferr Phos, Mag Phos), and Stage 4 Structure (Calc Phos, Calc Fluor, Silicea) with 45–90 minute separation.',
        hi: 'चरण १ शुद्धि, चरण २ संतुलन, चरण ३ ऊर्जा व चरण ४ संरचना को ४५–९० मिनट अंतराल नियम के साथ जोड़ा गया है।',
        pa: 'ਪੜਾਅ 1 ਸਫਾਈ, ਪੜਾਅ 2 ਸੰਤੁਲਨ, ਪੜਾਅ 3 ਊਰਜਾ ਤੇ ਪੜਾਅ 4 ਮਜ਼ਬੂਤੀ 45–90 ਮਿੰਟ ਦੇ ਨਿਯਮ ਨਾਲ ਜੁੜੇ ਹਨ।',
      },
      {
        en: 'Includes 12 salt memory hooks (Flexible, Power, Cleaning, First, Milk White, Keep Calm, Yellow, Magic Relaxant, Water, Acid Neutralizer, Detox, Strength Inside).',
        hi: 'सभी १२ लवणों के त्वरित स्मृति-सूत्र व ६ व्यावहारिक युग्म शामिल हैं।',
        pa: 'ਸਾਰੇ 12 ਲੂਣਾਂ ਦੇ ਸੌਖੇ ਯਾਦ-ਸੂਤਰ ਅਤੇ 6 ਜੋੜੇ ਸ਼ਾਮਲ ਹਨ।',
      },
    ],
    linkedSaltIds: ['calc-fluor', 'calc-phos', 'calc-sulph', 'ferr-phos', 'kali-mur', 'kali-phos', 'kali-sulph', 'mag-phos', 'nat-mur', 'nat-phos', 'nat-sulph', 'silicea'],
    status: 'verified',
  },
  {
    chartId: 'master_regimen_and_correction',
    topic: {
      en: '8-Slot Daily Routine, Weekly Plan & Wheel Typo Correction',
      hi: '८-समय दैनिक दिनचर्या, साप्ताहिक योजना व त्रुटि सुधार',
      pa: '8-ਵੇਲੇ ਰੋਜ਼ਾਨਾ ਨਿਯਮ, ਹਫ਼ਤਾਵਾਰੀ ਯੋਜਨਾ ਤੇ ਸੁਧਾਰ',
    },
    sourceLabel: 'Master Reference Guide & Handbook Charts (Audited)',
    verifiedFacts: [
      {
        en: 'Integrates 8 daily wellness time slots, 4 weekly rotation anchors, 5-step decision tree, 10 practical kits, and whole-food plant mineral sources.',
        hi: '८ दैनिक समय, साप्ताहिक चक्र, ५-चरणीय चयन नियम, १० घरेलू किट व प्राकृतिक आहार स्रोत जोड़े गए।',
        pa: '8 ਰੋਜ਼ਾਨਾ ਸਮੇਂ, ਹਫ਼ਤਾਵਾਰੀ ਚੱਕਰ, 5-ਪੜਾਵੀ ਨਿਯਮ, 10 ਕਿੱਟਾਂ ਤੇ ਕੁਦਰਤੀ ਖੁਰਾਕ ਸਰੋਤ ਸ਼ਾਮਲ।',
      },
      {
        en: 'AUDIT CORRECTION: Source wheel typo “NAT FLUOR” corrected to Natrum Phosphoricum (Nat Phos); Gold Bi-Chloride & disease-cure claims excluded strictly for patient safety.',
        hi: 'त्रुटि सुधार: चार्ट में “NAT FLUOR” की त्रुटि को शुद्ध करके “Nat Phos” किया गया तथा असुरक्षित रोग-उन्मूलन दावे हटाए गए।',
        pa: 'ਸੁਧਾਰ: ਚਾਰਟ ਵਿੱਚ “NAT FLUOR” ਦੀ ਗ਼ਲਤੀ ਨੂੰ ਸੁਧਾਰ ਕੇ “Nat Phos” ਕੀਤਾ ਗਿਆ ਤੇ ਗ਼ੈਰ-ਸੁਰੱਖਿਅਤ ਦਾਅਵੇ ਹਟਾਏ ਗਏ।',
      },
    ],
    linkedSaltIds: ['nat-sulph', 'ferr-phos', 'calc-phos', 'nat-phos', 'kali-mur', 'kali-phos', 'mag-phos', 'silicea'],
    status: 'verified',
  },
  {
    chartId: 'cultural_holistic_correlations',
    topic: {
      en: 'Educational Meridian, Chakra, 5-Element & Cosmic Context',
      hi: 'शैक्षिक मेरिडियन, चक्र, पंचतत्व व आध्यात्मिक संदर्भ',
      pa: 'ਸਿੱਖਿਆਤਮਕ ਮੈਰੀਡੀਅਨ, ਚੱਕਰ, ਪੰਜ-ਤੱਤ ਤੇ ਅਧਿਆਤਮਕ ਸੰਦਰਭ',
    },
    sourceLabel: 'Meridian Atlas, Cosmic, Pind-Brahmand & Ten Origin Charts (Cultural Model)',
    verifiedFacts: [
      {
        en: 'Educational / Cultural Holistic Correlation Model (Not Classical Medical Mapping): Links chakras, Yin/Yang organ clock pairs, and traditional Tam/cosmic reflections to mindful wellness habits while correcting “Kali Muriaticum” spelling.',
        hi: 'शैक्षिक/सांस्कृतिक सहसंबंध मॉडल (शास्त्रीय चिकित्सा प्रतिस्थापन नहीं): चक्रों, अंग-घड़ी व आध्यात्मिक चिंतन को जीवनशैली से जोड़ता है।',
        pa: 'ਸਿੱਖਿਆਤਮਕ/ਸੱਭਿਆਚਾਰਕ ਮਾਡਲ (ਡਾਕਟਰੀ ਜਾਂਚ ਦਾ ਬਦਲ ਨਹੀਂ): ਚੱਕਰਾਂ ਤੇ ਜੀਵਨਸ਼ੈਲੀ ਸਬੰਧਾਂ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ।',
      },
    ],
    linkedSaltIds: ['calc-fluor', 'calc-phos', 'calc-sulph', 'ferr-phos', 'kali-mur', 'kali-phos', 'kali-sulph', 'mag-phos', 'nat-mur', 'nat-phos', 'nat-sulph', 'silicea'],
    status: 'verified',
  },
  {
    chartId: 'audit_boericke_1897',
    topic: {
      en: 'Classical Cellular Foundations & Trituration (Boericke, 1897)',
      hi: 'शास्त्रीय कोशिकीय सिद्धांत एवं ट्रिट्यूरेशन (बोरिके, 1897)',
      pa: 'ਸ਼ਾਸਤਰੀ ਸੈੱਲ ਸਿਧਾਂਤ ਅਤੇ ਟ੍ਰਿਟਿਊਰੇਸ਼ਨ (ਬੋਰੀਕੇ, 1897)',
    },
    sourceLabel: 'Historical Materia Medica Treatise (1897, public domain)',
    verifiedFacts: [
      {
        en: 'Classifies the 12 tissue salts into 5 chemical groups (5 Phosphates, 2 Chlorides, 3 Sulphates, 1 Fluoride, 1 Silicic Oxide) and preserves safety rules against toxic potassium chlorate confusion.',
        hi: '१२ लवणों का ५ रासायनिक समूहों में वर्गीकरण और काली म्यूर (KCl) बनाम विषैले क्लोरेट की सुरक्षा चेतावनी।',
        pa: '12 ਲੂਣਾਂ ਦਾ 5 ਰਸਾਇਣਕ ਸਮੂਹਾਂ ਵਿੱਚ ਵਰਗੀਕਰਨ ਤੇ KCl ਸੁਰੱਖਿਆ ਚੇਤਾਵਨੀ।',
      },
    ],
    linkedSaltIds: ['calc-phos', 'ferr-phos', 'kali-phos', 'mag-phos', 'nat-phos', 'kali-mur', 'nat-mur', 'calc-sulph', 'kali-sulph', 'nat-sulph', 'calc-fluor', 'silicea'],
    status: 'verified',
  },
  {
    chartId: 'audit_carey_dimri',
    topic: {
      en: 'Zodiac Color Spectrum & Pisces Review Correction',
      hi: 'राशि रंग-स्पेक्ट्रम व मीन राशि त्रुटि सुधार',
      pa: 'ਰਾਸ਼ੀ ਰੰਗ-ਸਪੈਕਟ੍ਰਮ ਤੇ ਮੀਨ ਰਾਸ਼ੀ ਸੁਧਾਰ',
    },
    sourceLabel: 'Carey & Perry (1932) + Cross-Verified Review (Corrected)',
    verifiedFacts: [
      {
        en: 'Pisces corrected from erroneous “Ferrous sulphate” to authentic Ferrum phosphoricum (FePO4); pregnancy schedule pairs mandatory OB/GYN prenatal care warnings.',
        hi: 'मीन राशि हेतु त्रुटिपूर्ण “Ferrous sulphate” को सुधरकर प्रामाणिक फेरम फॉस (FePO4) किया गया।',
        pa: 'ਮੀਨ ਰਾਸ਼ੀ ਲਈ ਗ਼ਲਤ “Ferrous sulphate” ਨੂੰ ਸੁਧਾਰ ਕੇ ਫੇਰਮ ਫ਼ਾਸ (FePO4) ਕੀਤਾ ਗਿਆ।',
      },
    ],
    linkedSaltIds: ['ferr-phos'],
    status: 'verified',
  },
  {
    chartId: 'batch2_tam_ten_origin_and_cravings',
    topic: {
      en: 'Ten Origin Theory (TAM), Cravings Clinical Guide & Panch Mahabhuta',
      hi: 'दस मूल सिद्धांत (TAM), भोजन इच्छा (Cravings) व पंचमहाभूत संहिता',
      pa: 'ਦਸ ਮੂਲ ਸਿਧਾਂਤ (TAM), ਭੋਜਨ ਇੱਛਾਵਾਂ ਤੇ ਪੰਜ-ਮਹਾਭੂਤ ਸੰਹਿਤਾ',
    },
    sourceLabel: 'Ten Origin Theory (TAM) & Biochemic Cravings Master Guide (Audited)',
    verifiedFacts: [
      {
        en: 'Adds all 10 TAM stages (Origin → Atma) with Yin/Yang/Balanced mappings, 11 food craving categories, 6-step Golden Clinical Formula, 4 clinical cases, and "Treat the Person, Not the Craving".',
        hi: 'सभी १० TAM अवस्थाएं, ११ भोजन-इच्छा वर्ग, ६-चरणीय क्लिनिकल सूत्र व ४ उदाहरण जोड़े गए।',
        pa: 'ਸਾਰੀਆਂ 10 TAM ਅਵਸਥਾਵਾਂ, 11 ਭੋਜਨ ਇੱਛਾ ਵਰਗ ਅਤੇ 6-ਪੜਾਵੀ ਸੂਤਰ ਸ਼ਾਮਲ।',
      },
    ],
    linkedSaltIds: [
      'calc-fluor', 'calc-phos', 'calc-sulph', 'ferr-phos', 'kali-mur', 'kali-phos',
      'kali-sulph', 'mag-phos', 'nat-mur', 'nat-phos', 'nat-sulph', 'silicea',
    ],
    status: 'verified',
  },
  {
    chartId: 'batch2_handbooks_potency_sangam_face',
    topic: {
      en: 'Clinical Summary, Mental/Spiritual Sangam, Potency Selection & Face Signs',
      hi: 'क्लिनिकल सारांश, आयुर्वेद संगम, पोटेंसी चयन व मुखाकृति पहचान (सत्यापित)',
      pa: 'ਕਲੀਨੀਕਲ ਸਾਰ, ਆਯੁਰਵੇਦ ਸੰਗਮ, ਪੋਟੈਂਸੀ ਚੋਣ ਤੇ ਚਿਹਰਾ ਪਛਾਣ',
    },
    sourceLabel: 'Handbooks, Potency Guide, Conditions Chart, Face Diagnosis & Ayurveda Sangam (Audited)',
    verifiedFacts: [
      {
        en: 'Adds Constitutional Disorders, Worse/Better Modalities, Dhatu/Tridosha & 3 Satguru Kabir Saheb messages, Potency Selection (13 factors), System Conditions & Combinations, 10 Golden Rules, and 10 new face signs.',
        hi: 'संवैधानिक विकार, घटन-वर्धन, धातु/त्रिदोष, ३ सतगुरु कबीर वाणी संदेश, १३-बिंदु पोटेंसी चयन, प्रणाली संयोजन व १० सुनहरे नियम जोड़े गए।',
        pa: 'ਸੰਵਿਧਾਨਕ ਵਿਕਾਰ, ਧਾਤੂ/ਤ੍ਰਿਦੋਸ਼, 3 ਸਤਗੁਰੂ ਕਬੀਰ ਵਾਣੀ ਸੰਦੇਸ਼, 13-ਬਿੰਦੂ ਪੋਟੈਂਸੀ ਚੋਣ ਤੇ 10 ਸੁਨਹਿਰੀ ਨਿਯਮ ਸ਼ਾਮਲ।',
      },
      {
        en: 'AUDIT CORRECTIONS: Fixed source chart typos ("Nali Phos"→Kali Phos, "Oalc Sulph"→Calc Sulph, duplicate Ferr Phos in Hair Fall→Kali Mur/Kali Sulph/Ferr Phos/Silicea, garbled Nat Phos OCR line→oily skin & blackheads) and kept strict medical/ER disclaimers.',
        hi: 'त्रुटि सुधार: स्रोत चार्ट की मुद्रण त्रुटियां सुधारी गईं तथा गंभीर स्थितियों हेतु स्पष्ट चिकित्सकीय चेतावनी जोड़ी गई।',
        pa: 'ਸੁਧਾਰ: ਸਰੋਤ ਚਾਰਟ ਦੀਆਂ ਗ਼ਲਤੀਆਂ ਸੁਧਾਰੀਆਂ ਗਈਆਂ ਅਤੇ ਸਖ਼ਤ ਡਾਕਟਰੀ ਚੇਤਾਵਨੀਆਂ ਜੋੜੀਆਂ ਗਈਆਂ।',
      },
    ],
    linkedSaltIds: [
      'calc-fluor', 'calc-phos', 'calc-sulph', 'ferr-phos', 'kali-mur', 'kali-phos',
      'kali-sulph', 'mag-phos', 'nat-mur', 'nat-phos', 'nat-sulph', 'silicea',
    ],
    status: 'verified',
  },
  {
    chartId: 'batch3_jeevan_ghadi_yinyang_kabir',
    topic: {
      en: '24-Hour Jeevan Ghadi, Yin-Yang Fixed Atlas & Satguru Kabir Prerana',
      hi: '२४ घंटे जीवन-घड़ी, यिन-यांग स्थिर जोड़ी एटलस व सतगुरु कबीर प्रेरणा',
      pa: '24 ਘੰਟੇ ਜੀਵਨ-ਘੜੀ, ਯਿਨ-ਯਾਂਗ ਐਟਲਸ ਤੇ ਸਤਗੁਰੂ ਕਬੀਰ ਪ੍ਰੇਰਨਾ',
    },
    sourceLabel: 'Jeevan Ghadi, Yin-Yang Pairing Atlas & Mind-Spirit-Soul Charts (Audited)',
    verifiedFacts: [
      {
        en: 'Adds 6 fixed Yin↔Yang complementary pairs, 24-Hour TCM organ routine, 7 Morning Steps, Food Wisdom, 7 Emotion Transformations, 6 Healing Sounds, Inner Smile, 7 Golden Habits, Naam-Sumiran cues, and 4 additional Satguru Kabir Dohas.',
        hi: '६ स्थिर यिन-यांग जोड़ियां, २४-घंटे दिनचर्या, ७ प्रातः चरण, भोजन ज्ञान, ६ उपचारक ध्वनियां, Inner Smile, ७ स्वर्णिम आदतें व ४ अतिरिक्त सतगुरु कबीर दोहे जोड़े गए।',
        pa: '6 ਪੱਕੀਆਂ ਯਿਨ-ਯਾਂਗ ਜੋੜੀਆਂ, 24 ਘੰਟੇ ਦਿਨਚਰਿਆ, 6 ਉਪਚਾਰਕ ਧੁਨੀਆਂ, 7 ਸੁਨਹਿਰੀ ਆਦਤਾਂ ਤੇ 4 ਵਾਧੂ ਸਤਗੁਰੂ ਕਬੀਰ ਦੋਹੇ ਸ਼ਾਮਲ।',
      },
    ],
    linkedSaltIds: [
      'calc-fluor', 'calc-phos', 'calc-sulph', 'ferr-phos', 'kali-mur', 'kali-phos',
      'kali-sulph', 'mag-phos', 'nat-mur', 'nat-phos', 'nat-sulph', 'silicea',
    ],
    status: 'verified',
  },
  {
    chartId: 'batch3_repertory_lifestyle_digital_cravings',
    topic: {
      en: 'Age Groups, Seasons, Modern Lifestyle, Digital/Reels Repertory & Extended Cravings',
      hi: 'आयु वर्ग, ऋतुएं, आधुनिक जीवनशैली, डिजिटल/रील्स रिपर्टरी व अतिरिक्त इच्छाएं',
      pa: 'ਉਮਰ ਵਰਗ, ਰੁੱਤਾਂ, ਡਿਜੀਟਲ/ਰੀਲਜ਼ ਰਿਪਰਟਰੀ ਤੇ ਵਾਧੂ ਖੁਰਾਕ ਇੱਛਾਵਾਂ',
    },
    sourceLabel: 'Master Repertory, Digital Craving Repertory, Quick Reference & Clinical Chart (2 Batch-2 duplicates skipped)',
    verifiedFacts: [
      {
        en: 'Adds 5 age stages, 6 seasonal guides, 10 modern lifestyle patterns, 9 digital/reels addiction entries, extended cravings (bananas, ice chewing with mandatory anemia check, bitter, pungent, bread), 5 functional groups, Bioplasma & Hot 8 Mag Phos notes.',
        hi: '५ आयु वर्ग, ६ ऋतु मार्गदर्शिका, १० आधुनिक पैटर्न, ९ डिजिटल/रील्स प्रविष्टियां, अतिरिक्त इच्छाएं (बर्फ चबाने हेतु अनिवार्य एनीमिया जांच), बायोप्लाज्मा व हॉट-8 विधि जोड़ी गई।',
        pa: '5 ਉਮਰ ਵਰਗ, 6 ਰੁੱਤਾਂ, 9 ਡਿਜੀਟਲ/ਰੀਲਜ਼ ਸੰਕੇਤ, ਅਨੀਮੀਆ ਜਾਂਚ ਚੇਤਾਵਨੀ, ਬਾਇਓਪਲਾਜ਼ਮਾ ਤੇ ਹੌਟ-8 ਵਿਧੀ ਸ਼ਾਮਲ।',
      },
      {
        en: 'AUDIT CORRECTIONS: Fixed source typos ("Nog Phos"→Mag Phos, "Forrum Phos"→Ferrum Phos, "Thin bolt"→thin build) and skipped 2 exact duplicates from Batch 2.',
        hi: 'त्रुटि सुधार: मुद्रण त्रुटियां सुधारी गईं (Nog Phos→Mag Phos, Forrum Phos→Ferrum Phos) और २ दोहरे चार्ट छोड़े गए।',
        pa: 'ਸੁਧਾਰ: Nog Phos→Mag Phos ਅਤੇ Forrum Phos→Ferrum Phos ਸੁਧਾਰ ਕੇ 2 ਡੁਪਲੀਕੇਟ ਚਾਰਟ ਛੱਡੇ ਗਏ।',
      },
    ],
    linkedSaltIds: [
      'calc-fluor', 'calc-phos', 'calc-sulph', 'ferr-phos', 'kali-mur', 'kali-phos',
      'kali-sulph', 'mag-phos', 'nat-mur', 'nat-phos', 'nat-sulph', 'silicea',
    ],
    status: 'verified',
  },
];
