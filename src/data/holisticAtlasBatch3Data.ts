import { LocalizedString } from '../types';

export interface YinYangFixedPair {
  id: string;
  theme: LocalizedString;
  axis: LocalizedString;
  yinSaltId: string;
  yangSaltId: string;
  yinRole: LocalizedString;
  yangRole: LocalizedString;
  balanceInsight: LocalizedString;
}

export interface JeevanGhadiSlot {
  id: string;
  timeRange: string;
  organ: LocalizedString;
  focus: LocalizedString;
  linkedSaltIds: string[];
}

export interface EmotionTransformRow {
  from: LocalizedString;
  to: LocalizedString;
  element: LocalizedString;
}

export interface HealingSoundItem {
  id: string;
  element: LocalizedString;
  organs: LocalizedString;
  sound: string;
  quality: LocalizedString;
}

export interface SaltSpiritualKabirEntry {
  saltId: string;
  mentalSigns: LocalizedString[];
  spiritualCue: LocalizedString;
  kabirQuote: LocalizedString;
  shortSutra: LocalizedString;
  emotionalExtra: LocalizedString;
}

export interface SadhakSutraRow {
  state: LocalizedString;
  saltId: string;
  isNaamSumiranKey?: boolean;
}

export interface AgeGroupSaltGuide {
  id: string;
  ageLabel: LocalizedString;
  saltIds: string[];
  guidance: LocalizedString;
}

export interface SeasonSaltGuide {
  id: string;
  season: LocalizedString;
  saltIds: string[];
  focus: LocalizedString;
}

export interface LifestyleOrDigitalRow {
  id: string;
  pattern: LocalizedString;
  saltIds: string[];
  tip: LocalizedString;
}

export interface ExtendedCravingRow {
  id: string;
  craving: LocalizedString;
  saltIds: string[];
  meaning: LocalizedString;
  safetyFlag?: LocalizedString;
}

export interface FunctionalSaltGroup {
  id: string;
  title: LocalizedString;
  saltIds: string[];
  role: LocalizedString;
}

/* -------------------------------------------------------------------------- */
/*  1. YIN-YANG TISSUE SALT PAIRING ATLAS (FIXED COMPLEMENTARY PAIRS)         */
/* -------------------------------------------------------------------------- */

export const YIN_YANG_MASTER_PRINCIPLE: LocalizedString = {
  en: 'Traditional holistic educational model: Each salt holds a fixed Yin (structure, substance, preservation) or Yang (movement, function, transformation) identity. Yin never becomes Yang; balance comes from complementary pairing.',
  hi: 'पारंपरिक शैक्षिक मॉडल: प्रत्येक लवण की अपनी स्थिर यिन (संरचना, पोषण, संचय) या यांग (गति, कार्य, परिवर्तन) प्रकृति होती है। यिन कभी यांग नहीं बनता; संतुलन पूरक जोड़ी से आता है।',
  pa: 'ਪਰੰਪਰਾਗਤ ਸਿੱਖਿਆ ਮਾਡਲ: ਹਰੇਕ ਲੂਣ ਦੀ ਪੱਕੀ ਯਿਨ (ਢਾਂਚਾ, ਪੋਸ਼ਣ) ਜਾਂ ਯਾਂਗ (ਗਤੀ, ਕਾਰਜ) ਪ੍ਰਕਿਰਤੀ ਹੁੰਦੀ ਹੈ। ਸੰਤੁਲਨ ਪੂਰਕ ਜੋੜੀ ਨਾਲ ਬਣਦਾ ਹੈ।',
};

export const YIN_YANG_DEFICIENCY_GUIDE: {
  yin: LocalizedString;
  yang: LocalizedString;
} = {
  yin: {
    en: 'Yin Deficiency (Structure): Weak tissue frame, poor nourishment, loss of stability or wear → focus on structural Yin salts with wholesome diet.',
    hi: 'यिन न्यूनता (संरचना): कमजोर ऊतक, पोषण की कमी व अस्थिरता → संरचनात्मक यिन लवणों व पौष्टिक आहार पर ध्यान दें।',
    pa: 'ਯਿਨ ਕਮੀ (ਢਾਂਚਾ): ਕਮਜ਼ੋਰ ਟਿਸ਼ੂ ਤੇ ਪੋਸ਼ਣ ਦੀ ਘਾਟ → ਢਾਂਚਾਗਤ ਯਿਨ ਲੂਣਾਂ ਅਤੇ ਪੌਸ਼ਟਿਕ ਖੁਰਾਕ ਤੇ ਧਿਆਨ ਦਿਓ।',
  },
  yang: {
    en: 'Yang Deficiency (Function): Low energy, sluggish circulation, reduced activity or damp congestion → focus on functional Yang salts with movement & rest.',
    hi: 'यांग न्यूनता (कार्य): कम ऊर्जा, सुस्त संचार, थकान या अवरोध → क्रियाशील यांग लवणों, हल्के व्यायाम व विश्राम पर ध्यान दें।',
    pa: 'ਯਾਂਗ ਕਮੀ (ਕਾਰਜ): ਘੱਟ ਊਰਜਾ ਤੇ ਸੁਸਤ ਸੰਚਾਰ → ਕਿਰਿਆਸ਼ੀਲ ਯਾਂਗ ਲੂਣਾਂ ਤੇ ਹਲਕੀ ਕਸਰਤ ਤੇ ਧਿਆਨ ਦਿਓ।',
  },
};

export const YIN_YANG_FIXED_PAIRS: YinYangFixedPair[] = [
  {
    id: 'yy_growth_energy',
    theme: { en: 'Growth & Energy', hi: 'वृद्धि एवं ऊर्जा', pa: 'ਵਾਧਾ ਅਤੇ ਊਰਜਾ' },
    axis: { en: 'Structure ↔ Function', hi: 'संरचना ↔ कार्य', pa: 'ਢਾਂਚਾ ↔ ਕਾਰਜ' },
    yinSaltId: 'calc-phos',
    yangSaltId: 'kali-phos',
    yinRole: { en: 'Builds bone, blood & cellular substance', hi: 'हड्डी, रक्त व कोशिकीय संरचना का निर्माण', pa: 'ਹੱਡੀਆਂ ਤੇ ਖੂਨ ਦਾ ਨਿਰਮਾਣ' },
    yangRole: { en: 'Activates nerve fire & mental drive', hi: 'स्नायु ऊर्जा व मानसिक सक्रियता', pa: 'ਨਸਾਂ ਤੇ ਦਿਮਾਗੀ ਊਰਜਾ' },
    balanceInsight: {
      en: 'Classic student, growth, and recovery synergy: nourishes the vessel while energizing the mind.',
      hi: 'विद्यार्थी, बाल विकास व स्वास्थ्य-लाभ की श्रेष्ठ जोड़ी: शरीर का पोषण और मन की स्फूर्ति।',
      pa: 'ਵਿਦਿਆਰਥੀਆਂ ਤੇ ਰਿਕਵਰੀ ਲਈ ਉੱਤਮ ਜੋੜੀ: ਸਰੀਰ ਦਾ ਪੋਸ਼ਣ ਤੇ ਮਨ ਦੀ ਤਾਜ਼ਗੀ।',
    },
  },
  {
    id: 'yy_elasticity_circ',
    theme: { en: 'Elasticity & Circulation', hi: 'लचीलापन एवं रक्त संचार', pa: 'ਲਚਕ ਅਤੇ ਖੂਨ ਸੰਚਾਰ' },
    axis: { en: 'Structure ↔ Movement', hi: 'संरचना ↔ गति', pa: 'ਢਾਂਚਾ ↔ ਗਤੀ' },
    yinSaltId: 'calc-fluor',
    yangSaltId: 'ferr-phos',
    yinRole: { en: 'Maintains elastic vessel walls, fascia & enamel', hi: 'रक्तवाहिनियों, नसों व इनेमल की लोच', pa: 'ਨਾੜਾਂ ਤੇ ਹੱਡੀਆਂ ਦੀ ਲਚਕ' },
    yangRole: { en: 'Carries fresh oxygen & acute vascular response', hi: 'ऑक्सीजन संचार व प्रथम चरण सुरक्षा', pa: 'ਆਕਸੀਜਨ ਤੇ ਖੂਨ ਪ੍ਰਵਾਹ' },
    balanceInsight: {
      en: 'Supports vascular tone and joint resilience together with gentle circulation.',
      hi: 'नसों की मजबूती और रक्त में ऑक्सीजन प्रवाह का संतुलित संगम।',
      pa: 'ਨਾੜਾਂ ਦੀ ਮਜ਼ਬੂਤੀ ਤੇ ਆਕਸੀਜਨ ਪ੍ਰਵਾਹ ਦਾ ਸੰਤੁਲਨ।',
    },
  },
  {
    id: 'yy_water_drain',
    theme: { en: 'Water Balance & Drainage', hi: 'जल संतुलन एवं निष्कासन', pa: 'ਪਾਣੀ ਸੰਤੁਲਨ ਅਤੇ ਨਿਕਾਸ' },
    axis: { en: 'Retention ↔ Elimination', hi: 'धारण ↔ निष्कासन', pa: 'ਧਾਰਨ ↔ ਨਿਕਾਸ' },
    yinSaltId: 'nat-mur',
    yangSaltId: 'nat-sulph',
    yinRole: { en: 'Distributes cellular moisture & hydrates tissues', hi: 'कोशिकाओं में जल धारण व नमी वितरण', pa: 'ਸੈੱਲਾਂ ਵਿੱਚ ਨਮੀ ਸੰਤੁਲਨ' },
    yangRole: { en: 'Drains excess water, damp & bilious waste', hi: 'अतिरिक्त जल, नमी व पित्त का निष्कासन', pa: 'ਵਾਧੂ ਪਾਣੀ ਤੇ ਪਿੱਤ ਦਾ ਨਿਕਾਸ' },
    balanceInsight: {
      en: 'Inflow paired with outflow — keeps fluids balanced without dryness or water-logging.',
      hi: 'जल का ग्रहण व निकास साथ-साथ — न सूखापन और न ही भारी जमाव।',
      pa: 'ਪਾਣੀ ਦਾ ਸੰਤੁਲਨ — ਨਾ ਖੁਸ਼ਕੀ ਅਤੇ ਨਾ ਵਾਧੂ ਭਾਰੀਪਨ।',
    },
  },
  {
    id: 'yy_tissue_oxygen',
    theme: { en: 'Tissue Formation & Oxygen', hi: 'ऊतक निर्माण एवं ऑक्सीजन विनिमय', pa: 'ਟਿਸ਼ੂ ਨਿਰਮਾਣ ਅਤੇ ਆਕਸੀਜਨ' },
    axis: { en: 'Formation ↔ Transformation', hi: 'निर्माण ↔ रूपांतरण', pa: 'ਨਿਰਮਾਣ ↔ ਬਦਲਾਅ' },
    yinSaltId: 'kali-mur',
    yangSaltId: 'kali-sulph',
    yinRole: { en: 'Shapes fibrin & clears thick white Stage-2 mucus', hi: 'फाइब्रिन संतुलन व द्वितीय चरण सफेद कफ', pa: 'ਚਿੱਟੇ ਬਲਗਮ ਤੇ ਟਿਸ਼ੂ ਦਾ ਸੰਤੁਲਨ' },
    yangRole: { en: 'Carries oxygen into skin & clears Stage-3 scaling', hi: 'त्वचा श्वसन व तृतीय चरण पीला स्राव', pa: 'ਚਮੜੀ ਨੂੰ ਆਕਸੀਜਨ ਤੇ ਸਫਾਈ' },
    balanceInsight: {
      en: 'Natural progression from congestion clearance (Kali Mur) into full tissue renewal (Kali Sulph).',
      hi: 'द्वितीय चरण कफ शांति से तृतीय चरण पूर्ण कोशिकीय नवीनीकरण तक का सेतु।',
      pa: 'ਦੂਜੇ ਪੜਾਅ ਤੋਂ ਤੀਜੇ ਪੜਾਅ ਦੀ ਪੂਰਨ ਸਫਾਈ ਵੱਲ ਸੰਤੁਲਿਤ ਜੋੜੀ।',
    },
  },
  {
    id: 'yy_repair_acid',
    theme: { en: 'Repair & Acid-Alkaline', hi: 'मरम्मत एवं अम्ल-क्षार संतुलन', pa: 'ਮੁਰੰਮਤ ਅਤੇ ਐਸਿਡ-ਖਾਰ' },
    axis: { en: 'Repair ↔ Regulation', hi: 'मरम्मत ↔ नियमन', pa: 'ਮੁਰੰਮਤ ↔ ਨਿਯਮ' },
    yinSaltId: 'calc-sulph',
    yangSaltId: 'nat-phos',
    yinRole: { en: 'Supports slow-healing skin & blood tissue repair', hi: 'त्वचा शुद्धि व धीरे भरने वाले घावों की मरम्मत', pa: 'ਚਮੜੀ ਤੇ ਟਿਸ਼ੂ ਦੀ ਮੁਰੰਮਤ' },
    yangRole: { en: 'Neutralizes lactic/gastric acid excess', hi: 'अम्लता (Acidity) व लैक्टिक एसिड का संतुलन', pa: 'ਤੇਜ਼ਾਬ ਤੇ ਐਸਿਡ ਦਾ ਸੰਤੁਲਨ' },
    balanceInsight: {
      en: 'Clean metabolic terrain (Nat Phos) supports calm external healing (Calc Sulph).',
      hi: 'अंदरूनी अम्ल संतुलन होने पर बाहरी त्वचा मरम्मत सहज होती है।',
      pa: 'ਅੰਦਰੂਨੀ ਐਸਿਡ ਸ਼ਾਂਤ ਹੋਣ ਤੇ ਬਾਹਰੀ ਚਮੜੀ ਜਲਦੀ ਠੀਕ ਹੁੰਦੀ ਹੈ।',
    },
  },
  {
    id: 'yy_deep_nerve',
    theme: { en: 'Deep Structure & Nerve Activity', hi: 'गहरी संरचना एवं स्नायु-मांसपेशी क्रिया', pa: 'ਗਹਿਰਾ ਢਾਂਚਾ ਤੇ ਨਸ-ਕਿਰਿਆ' },
    axis: { en: 'Structure ↔ Activity', hi: 'संरचना ↔ क्रियाशीलता', pa: 'ਢਾਂਚਾ ↔ ਕਿਰਿਆ' },
    yinSaltId: 'silicea',
    yangSaltId: 'mag-phos',
    yinRole: { en: 'Strengthens hair, nails, deep fascia & resilience', hi: 'बाल, नाखून, संयोजी ऊतक व आंतरिक दृढ़ता', pa: 'ਵਾਲ, ਨਹੁੰ ਤੇ ਅੰਦਰੂਨੀ ਮਜ਼ਬੂਤੀ' },
    yangRole: { en: 'Relaxes muscle cramps & sharp nerve impulses', hi: 'ऐंठन, मरोड़ व संवेदी नसों की शांति', pa: 'ਕੜਵੱਲ ਤੇ ਨਸਾਂ ਦੀ ਸ਼ਾਂਤੀ' },
    balanceInsight: {
      en: 'Resilient deep foundation paired with smooth, cramp-free nervous signaling.',
      hi: 'सुदृढ़ भीतरी आधार और तनाव-मुक्त, सहज स्नायु संचालन।',
      pa: 'ਮਜ਼ਬੂਤ ਬੁਨਿਆਦ ਅਤੇ ਕੜਵੱਲ-ਮੁਕਤ ਨਸ ਪ੍ਰਣਾਲੀ।',
    },
  },
];

/* -------------------------------------------------------------------------- */
/*  2. 24-HOUR JEEVAN GHADI (TCM CLOCK, EMOTIONS, 6 SOUNDS, 7 HABITS)         */
/* -------------------------------------------------------------------------- */

export const JEEVAN_GHADI_DISCLAIMER: LocalizedString = {
  en: 'Traditional TCM & Taoist Educational Framework — for mindful daily routine, breathwork & self-reflection only. Do NOT read as a medical diagnostic clock.',
  hi: 'पारंपरिक TCM एवं ताओवाद शैक्षिक मॉडल — यह केवल स्वस्थ दिनचर्या, श्वास व आत्मचिंतन हेतु है; इसे आधुनिक मेडिकल घड़ी न मानें।',
  pa: 'ਪਰੰਪਰਾਗਤ TCM ਅਤੇ ਸਿੱਖਿਆਤਮਕ ਮਾਡਲ — ਇਹ ਸਿਰਫ਼ ਚੰਗੀ ਦਿਨਚਰਿਆ ਅਤੇ ਸਵੈ-ਚਿੰਤਨ ਲਈ ਹੈ; ਡਾਕਟਰੀ ਘੜੀ ਨਹੀਂ।',
};

export const JEEVAN_GHADI_24H_CLOCK: JeevanGhadiSlot[] = [
  { id: 'jg_liver', timeRange: '12–2 AM (std 1–3 AM)', organ: { en: 'Liver', hi: 'यकृत (Liver)', pa: 'ਜਿਗਰ' }, focus: { en: 'Deep restorative sleep & cleansing rest', hi: 'गहरी नींद में आंतरिक विश्राम व शुद्धि', pa: 'ਗਹਿਰੀ ਨੀਂਦ ਵਿੱਚ ਆਰਾਮ ਤੇ ਸਫਾਈ' }, linkedSaltIds: ['nat-sulph'] },
  { id: 'jg_lung', timeRange: '2–4 AM (std 3–5 AM)', organ: { en: 'Lungs', hi: 'फेफड़े (Lung)', pa: 'ਫੇਫੜੇ' }, focus: { en: 'Steady breathing & quiet pre-dawn oxygenation', hi: 'गहरा श्वास व ऑक्सीजन नवीनीकरण', pa: 'ਸਹਿਜ ਸਾਹ ਤੇ ਆਕਸੀਜਨ' }, linkedSaltIds: ['kali-sulph', 'ferr-phos'] },
  { id: 'jg_li', timeRange: '6–8 AM (std 5–7 AM)', organ: { en: 'Large Intestine', hi: 'बड़ी आंत', pa: 'ਵੱਡੀ ਆਂਤੜੀ' }, focus: { en: 'Morning hydration & regular elimination', hi: 'गुनगुना जल व प्रातः मलत्याग शुद्धि', pa: 'ਕੋਸਾ ਪਾਣੀ ਤੇ ਸਵੇਰ ਦੀ ਸਫਾਈ' }, linkedSaltIds: ['kali-mur', 'nat-sulph'] },
  { id: 'jg_stomach', timeRange: '8–10 AM (std 7–9 AM)', organ: { en: 'Stomach', hi: 'आमाशय (Stomach)', pa: 'ਮਿਹਦਾ (ਪੇਟ)' }, focus: { en: 'Warm balanced breakfast, no rush', hi: 'संतुलित व समय पर प्रातः नाश्ता', pa: 'ਸੰਤੁਲਿਤ ਤੇ ਸਮੇਂ ਸਿਰ ਨਾਸ਼ਤਾ' }, linkedSaltIds: ['nat-phos', 'calc-phos'] },
  { id: 'jg_heart', timeRange: '11 AM–1 PM', organ: { en: 'Heart', hi: 'हृदय (Heart)', pa: 'ਦਿਲ' }, focus: { en: 'Focused calm work & joyful lightness', hi: 'शांत मन से कार्य व प्रसन्नता', pa: 'ਸ਼ਾਂਤ ਮਨ ਨਾਲ ਕੰਮ ਤੇ ਖੁਸ਼ੀ' }, linkedSaltIds: ['ferr-phos', 'kali-phos'] },
  { id: 'jg_si', timeRange: '2–4 PM (std 1–3 PM)', organ: { en: 'Small Intestine', hi: 'छोटी आंत', pa: 'ਛੋਟੀ ਆਂਤੜੀ' }, focus: { en: 'Nutrient sorting & gentle midday hydration', hi: 'पोषण अवशोषण व हल्का विश्राम', pa: 'ਪੋਸ਼ਣ ਜਜ਼ਬ ਤੇ ਹਲਕਾ ਆਰਾਮ' }, linkedSaltIds: ['calc-phos', 'kali-sulph'] },
  { id: 'jg_bladder', timeRange: '4–6 PM (std 3–5 PM)', organ: { en: 'Bladder', hi: 'मूत्राशय', pa: 'ਬਲੈਡਰ' }, focus: { en: 'Light walk, water & evening reset', hi: 'हल्की सैर, जल व शाम की स्फूर्ति', pa: 'ਹਲਕੀ ਸੈਰ ਤੇ ਪਾਣੀ' }, linkedSaltIds: ['nat-mur'] },
  { id: 'jg_kidney', timeRange: '6–8 PM (std 5–7 PM)', organ: { en: 'Kidneys', hi: 'गुर्दे (Kidney)', pa: 'ਗੁਰਦੇ' }, focus: { en: 'Light early dinner & family calm', hi: 'हल्का रात्रि भोजन व शांत पारिवारिक समय', pa: 'ਹਲਕਾ ਰਾਤ ਦਾ ਖਾਣਾ ਤੇ ਸ਼ਾਂਤੀ' }, linkedSaltIds: ['calc-fluor', 'mag-phos'] },
  { id: 'jg_pericardium', timeRange: '8–10 PM (std 7–9 PM)', organ: { en: 'Pericardium', hi: 'पेरिकार्डियम', pa: 'ਪੈਰੀਕਾਰਡੀਅਮ' }, focus: { en: 'Screen-free wind-down & gratitude', hi: 'स्क्रीन बंद करें व शांत ध्यान/कृतज्ञता', pa: 'ਸਕ੍ਰੀਨ ਬੰਦ ਤੇ ਧਿਆਨ' }, linkedSaltIds: ['kali-phos'] },
  { id: 'jg_sanjiao', timeRange: '10 PM–12 AM (std 9–11 PM)', organ: { en: 'Triple Burner (San Jiao)', hi: 'त्रि-दाहक (San Jiao)', pa: 'ਤ੍ਰਿ-ਦਾਹਕ (San Jiao)' }, focus: { en: 'Sleep on time for cellular rebuilding', hi: 'समय पर नींद ताकि शरीर का पुनर्निर्माण हो', pa: 'ਸਮੇਂ ਸਿਰ ਗਹਿਰੀ ਨੀਂਦ' }, linkedSaltIds: ['silicea', 'calc-sulph'] },
];

export const MORNING_POWER_7_STEPS: LocalizedString[] = [
  { en: '1. Wake on time consistently', hi: '१. नियमित समय पर जागें', pa: '1. ਸਮੇਂ ਸਿਰ ਜਾਗੋ' },
  { en: '2. Receive gentle natural morning sunlight', hi: '२. प्रातः प्राकृतिक धूप/प्रकाश लें', pa: '2. ਸਵੇਰ ਦੀ ਕੁਦਰਤੀ ਧੁੱਪ ਲਓ' },
  { en: '3. Drink clean lukewarm water', hi: '३. स्वच्छ गुनगुना जल पिएं', pa: '3. ਸਾਫ਼ ਕੋਸਾ ਪਾਣੀ ਪੀਓ' },
  { en: '4. Light movement or stretching', hi: '४. हल्का व्यायाम व स्ट्रेचिंग करें', pa: '4. ਹਲਕੀ ਕਸਰਤ ਕਰੋ' },
  { en: '5. Personal hygiene & calm breath', hi: '५. स्वच्छता अपनाएं व शांत श्वास लें', pa: '5. ਸਫਾਈ ਤੇ ਸ਼ਾਂਤ ਸਾਹ' },
  { en: '6. Balanced, unhurried breakfast', hi: '६. संतुलित व ताज़ा नाश्ता करें', pa: '6. ਸੰਤੁਲਿਤ ਨਾਸ਼ਤਾ ਕਰੋ' },
  { en: '7. Morning affirmation: "Today I will honor my time, body, and mind."', hi: '७. प्रातः संकल्प: "आज हम अपने समय, शरीर और मन का सम्मान करेंगे।"', pa: '7. ਸੰਕਲਪ: "ਅੱਜ ਅਸੀਂ ਆਪਣੇ ਸਮੇਂ, ਸਰੀਰ ਅਤੇ ਮਨ ਦਾ ਸਤਿਕਾਰ ਕਰਾਂਗੇ।"' },
];

export const FOOD_WISDOM_PRINCIPLE: {
  proverb: LocalizedString;
  morningLine: LocalizedString;
  question: LocalizedString;
} = {
  proverb: {
    en: '“Friend of the tongue is often the enemy of the stomach; restraint on the tongue befriends digestion.”',
    hi: '“जीभ का सज्जन, पेट का दुश्मन। जीभ का दुश्मन, पेट का सज्जन!”',
    pa: '“ਜੀਭ ਦਾ ਸੱਜਣ, ਪੇਟ ਦਾ ਦੁਸ਼ਮਣ। ਜੀਭ ਦਾ ਦੁਸ਼ਮਣ, ਪੇਟ ਦਾ ਸੱਜਣ!”',
  },
  morningLine: {
    en: 'Early-morning simplicity supports lasting energy and freedom from sluggishness.',
    hi: 'स्वाद संयम · पोषण प्राथमिकता · अति त्याज्य (प्रातः हल्की दिनचर्या से स्फूर्ति)।',
    pa: 'ਸੁਆਦ ਸੰਜਮ · ਪੋਸ਼ਣ ਪਹਿਲ · ਵੱਧ ਤੋਂ ਪਰਹੇਜ਼।',
  },
  question: {
    en: 'Pause before eating and ask: “Is this only for taste, or truly for my body?”',
    hi: 'खाने से पहले पूछिए: “क्या यह केवल स्वाद के लिए है, या शरीर के लिए भी?”',
    pa: 'ਖਾਣ ਤੋਂ ਪਹਿਲਾਂ ਪੁੱਛੋ: “ਕੀ ਇਹ ਸਿਰਫ਼ ਸੁਆਦ ਲਈ ਹੈ, ਜਾਂ ਸਰੀਰ ਲਈ ਵੀ?”',
  },
};

export const EMOTION_TRANSFORM_MAP: EmotionTransformRow[] = [
  { from: { en: 'Anger', hi: 'क्रोध', pa: 'ਕ੍ਰੋਧ' }, to: { en: 'Compassion', hi: 'करुणा', pa: 'ਕਰੁਣਾ' }, element: { en: 'Wood', hi: 'काष्ठ', pa: 'ਲੱਕੜ' } },
  { from: { en: 'Jealousy', hi: 'ईर्ष्या', pa: 'ਈਰਖਾ' }, to: { en: 'Generosity', hi: 'उदारता', pa: 'ਉਦਾਰਤਾ' }, element: { en: 'Wood', hi: 'काष्ठ', pa: 'ਲੱਕੜ' } },
  { from: { en: 'Hatred', hi: 'घृणा', pa: 'ਨਫ਼ਰਤ' }, to: { en: 'Love', hi: 'प्रेम', pa: 'ਪਿਆਰ' }, element: { en: 'Fire', hi: 'अग्नि', pa: 'ਅੱਗ' } },
  { from: { en: 'Impatience', hi: 'अधीरता', pa: 'ਬੇਸਬਰੀ' }, to: { en: 'Patience', hi: 'धैर्य', pa: 'ਸਬਰ' }, element: { en: 'Fire', hi: 'अग्नि', pa: 'ਅੱਗ' } },
  { from: { en: 'Worry', hi: 'चिंता', pa: 'ਚਿੰਤਾ' }, to: { en: 'Trust', hi: 'विश्वास', pa: 'ਭਰੋਸਾ' }, element: { en: 'Earth', hi: 'पृथ्वी', pa: 'ਧਰਤੀ' } },
  { from: { en: 'Sadness', hi: 'उदासी', pa: 'ਉਦਾਸੀ' }, to: { en: 'Courage', hi: 'साहस', pa: 'ਹੌਸਲਾ' }, element: { en: 'Metal', hi: 'धातु', pa: 'ਧਾਤੂ' } },
  { from: { en: 'Fear', hi: 'भय', pa: 'ਡਰ' }, to: { en: 'Peace', hi: 'शांति', pa: 'ਸ਼ਾਂਤੀ' }, element: { en: 'Water', hi: 'जल', pa: 'ਪਾਣੀ' } },
];

export const SIX_HEALING_SOUNDS: HealingSoundItem[] = [
  { id: 'hs_wood', element: { en: 'Wood', hi: 'काष्ठ (प्रकृति)', pa: 'ਲੱਕੜ' }, organs: { en: 'Liver / Gallbladder', hi: 'यकृत / पित्ताशय', pa: 'ਜਿਗਰ / ਪਿੱਤਾ' }, sound: 'SHHHHH', quality: { en: 'Releases tension & invites kindness', hi: 'क्रोध शांति व उदारता', pa: 'ਗੁੱਸੇ ਦੀ ਸ਼ਾਂਤੀ ਤੇ ਉਦਾਰਤਾ' } },
  { id: 'hs_fire', element: { en: 'Fire', hi: 'अग्नि', pa: 'ਅੱਗ' }, organs: { en: 'Heart / Small Intestine', hi: 'हृदय / छोटी आंत', pa: 'ਦਿਲ / ਛੋਟੀ ਆਂਤੜੀ' }, sound: 'HAWWWW', quality: { en: 'Cools haste & invites love/joy', hi: 'अधीरता शांति व आनंद', pa: 'ਬੇਸਬਰੀ ਸ਼ਾਂਤੀ ਤੇ ਪਿਆਰ' } },
  { id: 'hs_earth', element: { en: 'Earth', hi: 'पृथ्वी', pa: 'ਧਰਤੀ' }, organs: { en: 'Spleen / Stomach', hi: 'प्लीहा / आमाशय', pa: 'ਤਿੱਲੀ / ਮਿਹਦਾ' }, sound: 'WHOOOO', quality: { en: 'Settles worry & invites trust', hi: 'चिंता मुक्ति व विश्वास', pa: 'ਚਿੰਤਾ ਮੁਕਤੀ ਤੇ ਭਰੋਸਾ' } },
  { id: 'hs_metal', element: { en: 'Metal', hi: 'धातु', pa: 'ਧਾਤੂ' }, organs: { en: 'Lungs / Large Intestine', hi: 'फेफड़े / बड़ी आंत', pa: 'ਫੇਫੜੇ / ਵੱਡੀ ਆਂਤੜੀ' }, sound: 'SSSSSS', quality: { en: 'Clears grief & invites courage', hi: 'उदासी मुक्ति व साहस', pa: 'ਉਦਾਸੀ ਮੁਕਤੀ ਤੇ ਹੌਸਲਾ' } },
  { id: 'hs_water', element: { en: 'Water', hi: 'जल', pa: 'ਪਾਣੀ' }, organs: { en: 'Kidneys / Bladder', hi: 'गुर्दे / मूत्राशय', pa: 'ਗੁਰਦੇ / ਬਲੈਡਰ' }, sound: 'CHOOOO', quality: { en: 'Calms fear & invites peace', hi: 'भय शांति व सौम्यता', pa: 'ਡਰ ਸ਼ਾਂਤੀ ਤੇ ਸਹਿਜਤਾ' } },
  { id: 'hs_sanjiao', element: { en: 'San Jiao', hi: 'त्रि-दाहक', pa: 'ਤ੍ਰਿ-ਦਾਹਕ' }, organs: { en: 'Whole-Body Breath', hi: 'संपूर्ण शरीर ऊर्जा', pa: 'ਪੂਰਾ ਸਰੀਰ' }, sound: 'Heeeee (soft sigh)', quality: { en: 'Harmonizes heat, breath & stillness', hi: 'श्वास, ध्यान व आत्म-जागरूकता', pa: 'ਸਾਹ, ਧਿਆਨ ਤੇ ਸੰਤੁਲਨ' } },
];

export const INNER_SMILE_5_STEPS: LocalizedString[] = [
  { en: '1. Pause — honor the body as a respected companion, not a flaw to fix.', hi: '१. रुकिए — शरीर को सम्मान योग्य साथी मानें।', pa: '1. ਰੁਕੋ — ਸਰੀਰ ਦਾ ਸਤਿਕਾਰ ਕਰੋ।' },
  { en: '2. Soften your breath gently.', hi: '२. श्वास को सहज और धीमा कीजिए।', pa: '2. ਸਾਹ ਨੂੰ ਨਰਮ ਅਤੇ ਸਹਿਜ ਕਰੋ।' },
  { en: '3. Feel warmth inside the body.', hi: '३. शरीर के भीतर की शांति महसूस कीजिए।', pa: '3. ਸਰੀਰ ਦੇ ਅੰਦਰ ਸ਼ਾਂਤੀ ਮਹਿਸੂਸ ਕਰੋ।' },
  { en: '4. Rest in inner quietude before seeking peace outside.', hi: '४. बाहर शांति खोजने से पहले कुछ क्षण भीतर देखिए।', pa: '4. ਬਾਹਰ ਸ਼ਾਂਤੀ ਲੱਭਣ ਤੋਂ ਪਹਿਲਾਂ ਅੰਦਰ ਝਾਤ ਮਾਰੋ।' },
  { en: '5. Hold quiet gratitude.', hi: '५. हृदय में कृतज्ञता का भाव रखिए।', pa: '5. ਮਨ ਵਿੱਚ ਸ਼ੁਕਰਾਨੇ ਦਾ ਭਾਵ ਰੱਖੋ।' },
];

export const SEVEN_GOLDEN_HABITS: LocalizedString[] = [
  { en: '1. Sleep on time', hi: '१. समय पर सोना', pa: '1. ਸਮੇਂ ਸਿਰ ਸੌਣਾ' },
  { en: '2. Wake on time', hi: '२. समय पर जागना', pa: '2. ਸਮੇਂ ਸਿਰ ਜਾਗਣਾ' },
  { en: '3. Receive morning natural light', hi: '३. सुबह प्राकृतिक प्रकाश लेना', pa: '3. ਸਵੇਰ ਦੀ ਕੁਦਰਤੀ ਧੁੱਪ ਲੈਣਾ' },
  { en: '4. Mindful, balanced diet', hi: '४. भोजन में संयम व संतुलन', pa: '4. ਖੁਰਾਕ ਵਿੱਚ ਸੰਜਮ ਤੇ ਸੰਤੁਲਨ' },
  { en: '5. At least 30 min daily movement', hi: '५. रोज़ कम से कम 30 मिनट गति/व्यायाम', pa: '5. ਰੋਜ਼ਾਨਾ 30 ਮਿੰਟ ਸੈਰ/ਕਸਰਤ' },
  { en: '6. Emotional awareness & clarity', hi: '६. भावनाओं की जागरूकता व शुद्धि', pa: '6. ਭਾਵਨਾਵਾਂ ਦੀ ਸੂਝ ਤੇ ਸ਼ੁੱਧੀ' },
  { en: '7. Screen-free restful night sleep', hi: '७. रात को स्क्रीन-रहित गहरी नींद', pa: '7. ਰਾਤ ਨੂੰ ਸਕ੍ਰੀਨ-ਮੁਕਤ ਗਹਿਰੀ ਨੀਂਦ' },
];

export const SIX_DAILY_MICRO_ACTIONS: LocalizedString[] = [
  { en: 'Drink 1 glass of water', hi: '१ गिलास पानी पिएं', pa: '1 ਗਲਾਸ ਪਾਣੀ ਪੀਓ' },
  { en: '5 min deep breathing', hi: '५ मिनट गहरी श्वास लें', pa: '5 ਮਿੰਟ ਡੂੰਘਾ ਸਾਹ ਲਓ' },
  { en: '10 min gentle walk', hi: '१० मिनट टहलें', pa: '10 ਮਿੰਟ ਸੈਰ ਕਰੋ' },
  { en: '1 nutritious meal', hi: '१ अच्छा पौष्टिक भोजन चुनें', pa: '1 ਪੌਸ਼ਟਿਕ ਭੋਜਨ ਚੁਣੋ' },
  { en: 'Write 1 calm thought', hi: '१ शांत विचार लिखें', pa: '1 ਸ਼ਾਂਤ ਵਿਚਾਰ ਲਿਖੋ' },
  { en: 'Support someone kindly', hi: 'किसी का प्रेम से सहारा बनें', pa: 'ਕਿਸੇ ਦੀ ਮਦਦ ਕਰੋ' },
];

/* -------------------------------------------------------------------------- */
/*  3. SPIRITUAL SIGNS, SADHAK SUTRA & SATGURU KABIR SAHEB PRERANA            */
/* -------------------------------------------------------------------------- */

export const SALT_SPIRITUAL_KABIR_MAP: Record<string, SaltSpiritualKabirEntry> = {
  'calc-fluor': {
    saltId: 'calc-fluor',
    mentalSigns: [
      { en: 'Inner insecurity masked by outer rigidity', hi: 'भीतर असुरक्षा, बाहर कठोरता', pa: 'ਅੰਦਰ ਅਸੁਰੱਖਿਆ, ਬਾਹਰ ਸਖ਼ਤੀ' },
      { en: 'Stubbornness & fear of showing weakness', hi: 'जिद्दी स्वभाव व कमजोरी छिपाना', pa: 'ਜ਼ਿੱਦੀ ਸੁਭਾਅ ਤੇ ਕਮਜ਼ੋਰੀ ਲੁਕਾਉਣਾ' },
    ],
    spiritualCue: { en: 'Loosen excessive control; practice flexible acceptance.', hi: 'अत्यधिक पकड़ ढीली कर स्वीकार सीखें।', pa: 'ਵੱਧ ਕੰਟਰੋਲ ਛੱਡ ਕੇ ਸਵੀਕਾਰ ਸਿੱਖੋ।' },
    kabirQuote: { en: '“The art of accepting what is meant to be.”', hi: '“जो होना है, उसे स्वीकार करने की कला।”', pa: '“ਜੋ ਹੋਣਾ ਹੈ, ਉਸਨੂੰ ਸਵੀਕਾਰ ਕਰਨ ਦੀ ਕਲਾ।”' },
    shortSutra: { en: 'Accept what is, not rigid control.', hi: 'जो होना है, उसे स्वीकार करो।', pa: 'ਜੋ ਹੋਣਾ ਹੈ, ਸਵੀਕਾਰ ਕਰੋ।' },
    emotionalExtra: { en: 'Indecision, low self-esteem, lack of flexibility in body & mind.', hi: 'अनिर्णय, कम आत्मसम्मान व शरीर-मन में लचीलेपन की कमी।', pa: 'ਫ਼ੈਸਲੇ ਵਿੱਚ ਝਿਜਕ ਤੇ ਲਚਕ ਦੀ ਘਾਟ।' },
  },
  'calc-phos': {
    saltId: 'calc-phos',
    mentalSigns: [
      { en: 'Easily bored, craves constant change', hi: 'जल्दी ऊब जाना, परिवर्तन की चाह', pa: 'ਛੇਤੀ ਅੱਕ ਜਾਣਾ, ਬਦਲਾਅ ਦੀ ਚਾਹ' },
      { en: 'Restless worry about the future', hi: 'भविष्य की चिंता व चंचलता', pa: 'ਭਵਿੱਖ ਦੀ ਚਿੰਤਾ ਤੇ ਬੇਚੈਨੀ' },
    ],
    spiritualCue: { en: 'Cultivate patience and steady perseverance in sadhana.', hi: 'धैर्य व साधना में स्थिरता विकसित करें।', pa: 'ਸਬਰ ਤੇ ਸਾਧਨਾ ਵਿੱਚ ਸਥਿਰਤਾ ਰੱਖੋ।' },
    kabirQuote: { en: '“Dheere dheere re mana, dheere sab kuch hoy.”', hi: '“धीरे-धीरे रे मना, धीरे सब कुछ होय।”', pa: '“ਧੀਰੇ ਧੀਰੇ ਰੇ ਮਨਾ, ਧੀਰੇ ਸਭ ਕੁਛ ਹੋਇ।”' },
    shortSutra: { en: 'Grow steadily with patience, never rush.', hi: 'धैर्य से बढ़ो, जल्दबाजी से नहीं।', pa: 'ਸਬਰ ਨਾਲ ਵਧੋ, ਕਾਹਲੀ ਨਾ ਕਰੋ।' },
    emotionalExtra: { en: 'Lack of motivation, restlessness during growth or recovery.', hi: 'उत्साह में कमी व विकास काल में बेचैनी।', pa: 'ਉਤਸ਼ਾਹ ਦੀ ਘਾਟ ਤੇ ਬੇਚੈਨੀ।' },
  },
  'calc-sulph': {
    saltId: 'calc-sulph',
    mentalSigns: [
      { en: 'Cannot release past experiences', hi: 'पुराने अनुभव छोड़ न पाना', pa: 'ਪੁਰਾਣੇ ਅਨੁਭਵ ਛੱਡ ਨਾ ਸਕਣਾ' },
      { en: 'Stores old grievances internally', hi: 'शिकायतें भीतर जमा रखना', pa: 'ਸ਼ਿਕਾਇਤਾਂ ਮਨ ਵਿੱਚ ਰੱਖਣਾ' },
    ],
    spiritualCue: { en: 'Practice forgiveness and cleanse mental clutter.', hi: 'क्षमा का अभ्यास व मन की सफाई।', pa: 'ਮਾਫ਼ੀ ਦਾ ਅਭਿਆਸ ਤੇ ਮਨ ਦੀ ਸਫਾਈ।' },
    kabirQuote: { en: '“Forgiveness is the ornament of the brave; it purifies the mind.”', hi: '“क्षमा वीर का भूषण है, मन को निर्मल कर देगा।”', pa: '“ਖਿਮਾ ਵੀਰ ਦਾ ਗਹਿਣਾ ਹੈ, ਮਨ ਨੂੰ ਨਿਰਮਲ ਕਰਦਾ ਹੈ।”' },
    shortSutra: { en: 'Forgive and let go.', hi: 'क्षमा करो और मुक्त हो जाओ।', pa: 'ਮਾਫ਼ ਕਰੋ ਅਤੇ ਮੁਕਤ ਹੋ ਜਾਓ।' },
    emotionalExtra: { en: 'Oversensitive nerves, anxious over imaginary problems, sluggish fatigue.', hi: 'काल्पनिक चिंताओं से व्याकुलता व आलस्य/थकान।', pa: 'ਕਾਲਪਨਿਕ ਚਿੰਤਾਵਾਂ ਤੇ ਸੁਸਤੀ।' },
  },
  'ferr-phos': {
    saltId: 'ferr-phos',
    mentalSigns: [
      { en: 'Enthusiastic yet quickly exhausted', hi: 'उत्साही लेकिन जल्दी थकने वाला', pa: 'ਉਤਸ਼ਾਹੀ ਪਰ ਛੇਤੀ ਥੱਕਣ ਵਾਲਾ' },
      { en: 'Flares up over small triggers', hi: 'छोटी बातों में उत्तेजना व क्रोध', pa: 'ਛੋਟੀਆਂ ਗੱਲਾਂ ਤੇ ਗੁੱਸਾ' },
    ],
    spiritualCue: { en: 'Choose mindful awareness over quick reactivity.', hi: 'प्रतिक्रिया की जगह शांत सजगता चुनें।', pa: 'ਪ੍ਰਤੀਕਿਰਿਆ ਦੀ ਥਾਂ ਸੁਚੇਤ ਰਹੋ।' },
    kabirQuote: { en: '“As the vision, so the world; as the feeling, so the state.”', hi: '“जैसी दृष्टि, वैसी सृष्टि; जैसा भाव, वैसा भव।”', pa: '“ਜੈਸੀ ਦ੍ਰਿਸ਼ਟੀ, ਵੈਸੀ ਸ੍ਰਿਸ਼ਟੀ।”' },
    shortSutra: { en: 'Choose awareness, not reaction.', hi: 'प्रतिक्रिया नहीं, सजगता चुनो।', pa: 'ਪ੍ਰਤੀਕਿਰਿਆ ਨਹੀਂ, ਸੁਚੇਤਤਾ ਚੁਣੋ।' },
    emotionalExtra: { en: 'Lethargy after excitement, irritable fatigue at onset of stress.', hi: 'उत्तेजना के बाद सुस्ती व थकान।', pa: 'ਉਤਸ਼ਾਹ ਤੋਂ ਬਾਅਦ ਸੁਸਤੀ।' },
  },
  'kali-mur': {
    saltId: 'kali-mur',
    mentalSigns: [
      { en: 'Suppresses feelings & unspoken thoughts', hi: 'भावनाएं दबाकर रखना व मन की बात न कहना', pa: 'ਭਾਵਨਾਵਾਂ ਦਬਾ ਕੇ ਰੱਖਣਾ' },
    ],
    spiritualCue: { en: 'Simplicity, truth, and gentle emotional openness.', hi: 'सरलता, सत्य और खुलापन।', pa: 'ਸਰਲਤਾ, ਸੱਚ ਤੇ ਖੁੱਲ੍ਹਾਪਨ।' },
    kabirQuote: { en: '“Untie the knots of the mind; speak truth and become simple.”', hi: '“मन की गांठ खोल दे, सत्य कहे, सरल होय।”', pa: '“ਮਨ ਦੀ ਗੰਢ ਖੋਲ੍ਹ ਦੇ, ਸੱਚ ਕਹਿ ਸਰਲ ਹੋ।”' },
    shortSutra: { en: 'Untie inner knots with truth.', hi: 'मन की गांठें खोलो।', pa: 'ਮਨ ਦੀਆਂ ਗੰਢਾਂ ਖੋਲ੍ਹੋ।' },
    emotionalExtra: { en: 'Homesickness, apathy, health worry (hypochondria).', hi: 'घर की याद (Homesickness), उदासीनता व अनावश्यक रोग-भय।', pa: 'ਘਰ ਦੀ ਯਾਦ ਤੇ ਉਦਾਸੀਨਤਾ।' },
  },
  'kali-phos': {
    saltId: 'kali-phos',
    mentalSigns: [
      { en: 'Mental fatigue, worry, fear & overthinking', hi: 'मानसिक थकान, चिंता, भय व अधिक सोच', pa: 'ਮਾਨਸਿਕ ਥਕਾਵਟ, ਚਿੰਤਾ ਤੇ ਡਰ' },
    ],
    spiritualCue: { en: 'Anchor the restless mind in Satyanaam & quiet rest.', hi: 'मन को सत्यनाम और शांत विश्राम में टिकाना।', pa: 'ਮਨ ਨੂੰ ਸਤਯਨਾਮ ਵਿੱਚ ਟਿਕਾਓ।' },
    kabirQuote: { en: '“What is life without Naam? Naam alone is life’s foundation.”', hi: '“नाम बिना क्या जीवन, नाम ही जीवन आधार।”', pa: '“ਨਾਮ ਬਿਨਾਂ ਕੀ ਜੀਵਨ, ਨਾਮ ਹੀ ਜੀਵਨ ਆਧਾਰ।”' },
    shortSutra: { en: 'Anchor the mind in Naam.', hi: 'मन को नाम में टिकाओ।', pa: 'ਮਨ ਨੂੰ ਨਾਮ ਵਿੱਚ ਟਿਕਾਓ।' },
    emotionalExtra: { en: 'Burnout, night terrors/bad dreams, self-doubt, mood swings & screen fatigue.', hi: 'बर्नआउट, बुरे सपने/डर, आत्म-संदेह व मूड स्विंग्स।', pa: 'ਬਰਨਆਉਟ, ਡਰਾਉਣੇ ਸੁਪਨੇ ਤੇ ਆਤਮ-ਸ਼ੱਕ।' },
  },
  'kali-sulph': {
    saltId: 'kali-sulph',
    mentalSigns: [
      { en: 'Restlessness, cannot stay still', hi: 'बेचैनी व स्थिर न रह पाना', pa: 'ਬੇਚੈਨੀ ਤੇ ਟਿਕ ਕੇ ਨਾ ਬੈਠਣਾ' },
      { en: 'Craves constant change & fresh air', hi: 'बार-बार बदलाव की इच्छा', pa: 'ਵਾਰ-ਵਾਰ ਬਦਲਾਅ ਦੀ ਚਾਹ' },
    ],
    spiritualCue: { en: 'Learn to rest happily in the present moment.', hi: 'वर्तमान क्षण में रहना सीखना।', pa: 'ਵਰਤਮਾਨ ਪਲ ਵਿੱਚ ਰਹਿਣਾ ਸਿੱਖੋ।' },
    kabirQuote: { en: '“Drop tomorrow’s worry; live today and find joy.”', hi: '“कल की चिंता छोड़ दे, आज में जी, आनंद पाव।”', pa: '“ਕੱਲ੍ਹ ਦੀ ਚਿੰਤਾ ਛੱਡੋ, ਅੱਜ ਵਿੱਚ ਜੀਓ।”' },
    shortSutra: { en: 'Live in the present moment.', hi: 'वर्तमान में जीओ।', pa: 'ਵਰਤਮਾਨ ਵਿੱਚ ਜੀਓ।' },
    emotionalExtra: { en: 'Timid/shy nature, dread of work, hot flashes & warm-room intolerance.', hi: 'संकोच/शर्म, काम से जी चुराना व गर्म झोंके।', pa: 'ਝਿਜਕ ਤੇ ਗਰਮੀ ਵਿੱਚ ਬੇਚੈਨੀ।' },
  },
  'mag-phos': {
    saltId: 'mag-phos',
    mentalSigns: [
      { en: 'High sensitivity; suppresses tension internally', hi: 'संवेदनशीलता व तनाव को भीतर दबाना', pa: 'ਸੰਵੇਦਨਸ਼ੀਲਤਾ ਤੇ ਤਣਾਅ ਅੰਦਰ ਦਬਾਉਣਾ' },
    ],
    spiritualCue: { en: 'Ease, surrender, and flowing smoothly with life.', hi: 'सहजता और जीवन के साथ विश्वासपूर्वक बहना।', pa: 'ਸਹਿਜਤਾ ਤੇ ਭਰੋਸੇ ਨਾਲ ਵਹਿਣਾ।' },
    kabirQuote: { en: '“Flow steadily with trust, like a boat guided across water.”', hi: '“जैसा पानी नाव में, वैसा ही पार; जीवन संग बह, रख विश्वास।”', pa: '“ਜੀਵਨ ਸੰਗ ਭਰੋਸੇ ਨਾਲ ਵਹੋ।”' },
    shortSutra: { en: 'Flow with life in ease.', hi: 'जीवन के साथ बहो।', pa: 'ਜੀਵਨ ਨਾਲ ਸਹਿਜ ਵਹੋ।' },
    emotionalExtra: { en: 'Impulsiveness, insomnia from mental exhaustion; “Hot 8” warm water comfort.', hi: 'आवेगशीलता व मानसिक थकान से अनिद्रा।', pa: 'ਦਿਮਾਗੀ ਥਕਾਵਟ ਤੋਂ ਨੀਂਦ ਨਾ ਆਉਣਾ।' },
  },
  'nat-mur': {
    saltId: 'nat-mur',
    mentalSigns: [
      { en: 'Hides grief, weeps alone, dwells on past hurts', hi: 'दुःख छिपाना, अकेले में रोना व पुरानी चोट याद रखना', pa: 'ਦੁੱਖ ਲੁਕਾਉਣਾ ਤੇ ਇਕੱਲੇ ਰੋਣਾ' },
    ],
    spiritualCue: { en: 'Open the heart gently and release emotional knots.', hi: 'हृदय खोलना व भीतर की गांठें छोड़ना।', pa: 'ਦਿਲ ਖੋਲ੍ਹਣਾ ਤੇ ਅੰਦਰੂਨੀ ਗੰਢਾਂ ਛੱਡਣਾ।' },
    kabirQuote: { en: '“Do not lock grief in a corner; open your heart with love.”', hi: '“दुख को कोने में मत दबा, प्रेम से हृदय को खुला बना।”', pa: '“ਦੁੱਖ ਨੂੰ ਕੋਨੇ ਵਿੱਚ ਨਾ ਦਬਾਓ, ਪਿਆਰ ਨਾਲ ਦਿਲ ਖੋਲ੍ਹੋ।”' },
    shortSutra: { en: 'Open the heart with love.', hi: 'हृदय खोलो।', pa: 'ਦਿਲ ਖੋਲ੍ਹੋ।' },
    emotionalExtra: { en: 'Control issues, cold sores or cracks at mouth corners from held stress.', hi: 'नियंत्रण की प्रवृत्ति व मुंह के कोने पर दरार/छाले।', pa: 'ਕੰਟਰੋਲ ਦੀ ਆਦਤ ਤੇ ਮੂੰਹ ਤੇ ਤਰੇੜਾਂ।' },
  },
  'nat-phos': {
    saltId: 'nat-phos',
    mentalSigns: [
      { en: 'Worry & easily upset over small matters', hi: 'चिंता व छोटी बातों पर परेशान होना', pa: 'ਛੋਟੀਆਂ ਗੱਲਾਂ ਤੇ ਪਰੇਸ਼ਾਨ ਹੋਣਾ' },
    ],
    spiritualCue: { en: 'Mental equilibrium; lighten unnecessary thoughts.', hi: 'मानसिक संतुलन व अनावश्यक विचारों का हल्कापन।', pa: 'ਮਾਨਸਿਕ ਸੰਤੁਲਨ ਤੇ ਵਿਚਾਰਾਂ ਦਾ ਹਲਕਾਪਨ।' },
    kabirQuote: { en: '“Keep the mind balanced always; only then peace is found.”', hi: '“मन को संतुलित रख सदा, तभी मिलेगा सुख-शांति का पता।”', pa: '“ਮਨ ਨੂੰ ਸੰਤੁਲਿਤ ਰੱਖੋ, ਤਾਂ ਹੀ ਸੁੱਖ-ਸ਼ਾਂਤੀ ਮਿਲੇਗੀ।”' },
    shortSutra: { en: 'Keep the mind balanced.', hi: 'संतुलन बनाए रखो।', pa: 'ਸੰਤੁਲਨ ਬਣਾਈ ਰੱਖੋ।' },
    emotionalExtra: { en: 'Low self-worth, morning joint stiffness, lactic acid soreness.', hi: 'कम आत्म-मूल्य, सुबह जोड़ों में जकड़न व अम्लीय थकान।', pa: 'ਸਵੇਰੇ ਜੋੜਾਂ ਦੀ ਜਕੜਨ।' },
  },
  'nat-sulph': {
    saltId: 'nat-sulph',
    mentalSigns: [
      { en: 'Sadness, discouragement & gloomy thoughts', hi: 'उदासी, निराशा व नकारात्मक विचार', pa: 'ਉਦਾਸੀ, ਨਿਰਾਸ਼ਾ ਤੇ ਨਕਾਰਾਤਮਕ ਸੋਚ' },
    ],
    spiritualCue: { en: 'Turn toward inner light and steady hope.', hi: 'प्रकाश की ओर देखना व आशा बनाए रखना।', pa: 'ਰੋਸ਼ਨੀ ਵੱਲ ਦੇਖੋ ਤੇ ਆਸ ਰੱਖੋ।' },
    kabirQuote: { en: '“Darkness clears with wisdom; light shines with faith.”', hi: '“अंधकार मिटेगा ज्ञान से, प्रकाश मिलेगा विश्वास से।”', pa: '“ਹਨੇਰਾ ਗਿਆਨ ਨਾਲ ਮਿਟਦਾ ਹੈ, ਰੋਸ਼ਨੀ ਭਰੋਸੇ ਨਾਲ ਮਿਲਦੀ ਹੈ।”' },
    shortSutra: { en: 'Look toward the light.', hi: 'प्रकाश की ओर देखो।', pa: 'ਰੋਸ਼ਨੀ ਵੱਲ ਦੇਖੋ।' },
    emotionalExtra: { en: 'Mental fog, headaches after head injury or sun exposure, weather-sensitive mood.', hi: 'मानसिक धुंध, धूप/चोट बाद सिरदर्द व मौसम से मूड बदलना।', pa: 'ਮੌਸਮ ਨਾਲ ਮੂਡ ਬਦਲਣਾ ਤੇ ਦਿਮਾਗੀ ਧੁੰਦ।' },
  },
  silicea: {
    saltId: 'silicea',
    mentalSigns: [
      { en: 'Shyness & doubts own inner strength', hi: 'आत्मविश्वास की कमी व संकोच', pa: 'ਆਤਮ-ਵਿਸ਼ਵਾਸ ਦੀ ਕਮੀ ਤੇ ਝਿਜਕ' },
    ],
    spiritualCue: { en: 'Self-assurance through patient, grounded sadhana.', hi: 'आत्मबल और धैर्यपूर्ण साधना।', pa: 'ਆਤਮਬਲ ਤੇ ਧੀਰਜ ਭਰੀ ਸਾਧਨਾ।' },
    kabirQuote: { en: '“Recognize your inner strength; awaken faith in yourself.”', hi: '“तू शक्ति स्वरूप है, पहचान ले; स्वयं पर विश्वास जगा ले।”', pa: '“ਆਪਣੀ ਅੰਦਰੂਨੀ ਤਾਕਤ ਪਛਾਣੋ ਤੇ ਖੁਦ ਤੇ ਭਰੋਸਾ ਕਰੋ।”' },
    shortSutra: { en: 'Recognize the strength within.', hi: 'अपने भीतर की शक्ति पहचानो।', pa: 'ਆਪਣੀ ਅੰਦਰੂਨੀ ਸ਼ਕਤੀ ਪਛਾਣੋ।' },
    emotionalExtra: { en: 'Lack of stamina, morning fatigue (better at night), athlete’s foot tendency.', hi: 'सहनशक्ति की कमी, सुबह थकान (रात को बेहतर)।', pa: 'ਸਵੇਰ ਦੀ ਥਕਾਵਟ ਤੇ ਘੱਟ ਸਹਿਣਸ਼ਕਤੀ।' },
  },
};

export const SADHAK_SUTRA_QUICK: SadhakSutraRow[] = [
  { state: { en: 'Excess worry, overthinking & mental fatigue', hi: 'अधिक चिंता, विचार व मानसिक थकान', pa: 'ਵੱਧ ਚਿੰਤਾ ਤੇ ਦਿਮਾਗੀ ਥਕਾਵਟ' }, saltId: 'kali-phos', isNaamSumiranKey: true },
  { state: { en: 'Suppressed inner grief', hi: 'भीतर दबा हुआ दुःख', pa: 'ਅੰਦਰ ਦੱਬਿਆ ਦੁੱਖ' }, saltId: 'nat-mur', isNaamSumiranKey: true },
  { state: { en: 'Restlessness / cannot sit still in meditation', hi: 'बेचैनी / ध्यान में स्थिर न बैठ पाना', pa: 'ਬੇਚੈਨੀ / ਟਿਕ ਕੇ ਨਾ ਬੈਠ ਸਕਣਾ' }, saltId: 'kali-sulph', isNaamSumiranKey: true },
  { state: { en: 'Lack of confidence & shyness', hi: 'आत्मविश्वास की कमी व संकोच', pa: 'ਆਤਮ-ਵਿਸ਼ਵਾਸ ਦੀ ਘਾਟ' }, saltId: 'silicea', isNaamSumiranKey: true },
  { state: { en: 'Quick anger & irritability', hi: 'क्रोध में जल्दी आना', pa: 'ਛੇਤੀ ਗੁੱਸਾ ਆਉਣਾ' }, saltId: 'ferr-phos' },
  { state: { en: 'Tension & internal cramps', hi: 'तनाव और ऐंठन', pa: 'ਤਣਾਅ ਤੇ ਕੜਵੱਲ' }, saltId: 'mag-phos' },
  { state: { en: 'Unreleased old grievances', hi: 'पुरानी शिकायतें न छोड़ पाना', pa: 'ਪੁਰਾਣੀਆਂ ਸ਼ਿਕਾਇਤਾਂ ਨਾ ਛੱਡਣਾ' }, saltId: 'calc-sulph' },
  { state: { en: 'Suppressed spoken feelings', hi: 'मन की बात दबाना', pa: 'ਮਨ ਦੀ ਗੱਲ ਦਬਾਉਣਾ' }, saltId: 'kali-mur' },
  { state: { en: 'Excessive outer rigidity', hi: 'अत्यधिक कठोरता', pa: 'ਵੱਧ ਸਖ਼ਤੀ' }, saltId: 'calc-fluor' },
  { state: { en: 'Restless desire for change', hi: 'परिवर्तन की बेचैनी', pa: 'ਬਦਲਾਅ ਦੀ ਬੇਚੈਨੀ' }, saltId: 'calc-phos' },
  { state: { en: 'Upset by small matters', hi: 'छोटी बातों पर परेशान होना', pa: 'ਛੋਟੀਆਂ ਗੱਲਾਂ ਤੇ ਪਰੇਸ਼ਾਨ' }, saltId: 'nat-phos' },
  { state: { en: 'Gloom & low mood', hi: 'निराशा व उदासी', pa: 'ਨਿਰਾਸ਼ਾ ਤੇ ਉਦਾਸੀ' }, saltId: 'nat-sulph' },
];

export const EXTRA_KABIR_DOHAS_4: Array<{ verse: LocalizedString; meaning: LocalizedString }> = [
  {
    verse: {
      en: 'Kaal kare so aaj kar, aaj kare so ab. Pal mein pralaya hoyegi, bahuri karega kab?',
      hi: 'काल करे सो आज कर, आज करे सो अब। पल में प्रलय होएगी, बहुरि करेगा कब?',
      pa: 'ਕਾਲ ਕਰੇ ਸੋ ਆਜ ਕਰ, ਆਜ ਕਰੇ ਸੋ ਅਬ। ਪਲ ਮੇਂ ਪਰਲੈ ਹੋਇਗੀ, ਬਹੁਰਿ ਕਰੇਗਾ ਕਬ?',
    },
    meaning: { en: 'Do not postpone good action or self-care.', hi: 'अच्छे कार्य और स्वास्थ्य नियम कल पर न टालें।', pa: 'ਚੰਗੇ ਕੰਮ ਤੇ ਸਿਹਤ ਸੰਭਾਲ ਕੱਲ੍ਹ ਤੇ ਨਾ ਟਾਲੋ।' },
  },
  {
    verse: {
      en: 'Kabira khada bazaar mein, sabki maange khair. Na kaahu se dosti, na kaahu se bair.',
      hi: 'कबीर खड़ा बाजार में, सबकी मांगे खैर। ना काहू से दोस्ती, ना काहू से बैर॥',
      pa: 'ਕਬੀਰ ਖੜਾ ਬਾਜ਼ਾਰ ਮੇਂ, ਸਭ ਕੀ ਮਾਂਗੇ ਖੈਰ। ਨਾ ਕਾਹੂ ਸੇ ਦੋਸਤੀ, ਨਾ ਕਾਹੂ ਸੇ ਬੈਰ॥',
    },
    meaning: { en: 'Universal goodwill free from bias or enmity.', hi: 'सभी के प्रति निष्पक्ष सद्भावना और प्रेम।', pa: 'ਸਭ ਲਈ ਬਿਨਾਂ ਭੇਦਭਾਵ ਸ਼ੁਭ-ਇੱਛਾ ਤੇ ਪਿਆਰ।' },
  },
  {
    verse: {
      en: 'Saai, yah sharir dhaag hai, jyon jal budbud baana. Kshan mein phoote dekhna, kahe Kabir mat bhoolna.',
      hi: 'साईं, यह शरीर धाग है, ज्यों जल बुदबुद बाना। क्षण में फूटे देखना, कहे कबीर मत भूलना॥',
      pa: 'ਸਾਈਂ, ਇਹ ਸਰੀਰ ਪਾਣੀ ਦੇ ਬੁਲਬੁਲੇ ਵਾਂਗ ਨਾਸ਼ਵਾਨ ਹੈ — ਨਿਮਰ ਰਹੋ।',
    },
    meaning: { en: 'Remember life’s fleeting nature; walk with humility.', hi: 'जीवन क्षणभंगुर है — अहंकार छोड़ विनम्र रहें।', pa: 'ਜੀਵਨ ਛਿਣਭੰਗੁਰ ਹੈ — ਨਿਮਰਤਾ ਨਾਲ ਜੀਓ।' },
  },
  {
    verse: {
      en: 'Jahan daya wahan dharma hai, jahan lobh wahan paap. Jahan krodh wahan kaal hai, jahan kshama wahan aapa.',
      hi: 'जहाँ दया वहाँ धर्म है, जहाँ लोभ वहाँ पाप। जहाँ क्रोध वहाँ काल है, जहाँ क्षमा वहाँ आपा॥',
      pa: 'ਜਹਾਂ ਦਇਆ ਤਹਾਂ ਧਰਮ ਹੈ, ਜਹਾਂ ਲੋਭ ਤਹਾਂ ਪਾਪ। ਜਹਾਂ ਕ੍ਰੋਧ ਤਹਾਂ ਕਾਲ ਹੈ, ਜਹਾਂ ਖਿਮਾ ਤਹਾਂ ਆਪਾ॥',
    },
    meaning: { en: 'Compassion is true dharma; forgiveness brings deep peace.', hi: 'दया ही सच्चा धर्म है और क्षमा में परम शांति है।', pa: 'ਦਇਆ ਹੀ ਧਰਮ ਹੈ ਅਤੇ ਖਿਮਾ ਵਿੱਚ ਸੱਚੀ ਸ਼ਾਂਤੀ ਹੈ।' },
  },
];

export const MIND_MEMORY_FORMULA: LocalizedString = {
  en: 'One-Line Memory Formula: “Kali Phos for worry, Nat Mur for grief, Nat Sulph for gloom, Kali Sulph for restlessness, and Silicea for inner strength.”',
  hi: 'एक पंक्ति सूत्र: “Kali Phos चिंता का, Nat Mur दुःख का, Nat Sulph उदासी का, Kali Sulph बेचैनी का और Silicea आत्मबल का Salt माना जाता है।”',
  pa: 'ਇੱਕ ਲਾਈਨ ਸੂਤਰ: “Kali Phos ਚਿੰਤਾ, Nat Mur ਦੁੱਖ, Nat Sulph ਉਦਾਸੀ, Kali Sulph ਬੇਚੈਨੀ ਅਤੇ Silicea ਆਤਮਬਲ ਦਾ ਸਾਲਟ ਹੈ।”',
};

/* -------------------------------------------------------------------------- */
/*  4. AGE GROUPS, SEASONS, MODERN LIFESTYLE, DIGITAL/REELS, CRAVINGS         */
/* -------------------------------------------------------------------------- */

export const AGE_GROUP_SALTS_GUIDE: AgeGroupSaltGuide[] = [
  { id: 'age_infant', ageLabel: { en: 'Infants (0–2 yrs)', hi: 'शिशु (0–2 वर्ष)', pa: 'ਸ਼ਿਸ਼ੂ (0–2 ਸਾਲ)' }, saltIds: ['calc-phos', 'kali-mur', 'ferr-phos'], guidance: { en: 'Pediatric Safety: ALWAYS dissolve completely in clean lukewarm water. Never give dry tablets.', hi: 'शिशु सुरक्षा: हमेशा साफ गुनगुने पानी में पूर्णतः घोलकर दें, सूखी गोली कभी न दें।', pa: 'ਸੁਰੱਖਿਆ: ਹਮੇਸ਼ਾ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਚੰਗੀ ਤਰ੍ਹਾਂ ਘੋਲ ਕੇ ਹੀ ਦਿਓ।' } },
  { id: 'age_child', ageLabel: { en: 'Children (2–12 yrs)', hi: 'बच्चे (2–12 वर्ष)', pa: 'ਬੱਚੇ (2–12 ਸਾਲ)' }, saltIds: ['calc-phos', 'ferr-phos', 'kali-phos'], guidance: { en: 'Supports growth, focus & minor seasonal resilience alongside balanced diet.', hi: 'विकास, पढ़ाई एकाग्रता व मौसमी सहनशक्ति में सहायक।', pa: 'ਵਾਧੇ, ਪੜ੍ਹਾਈ ਤੇ ਮੌਸਮੀ ਤੰਦਰੁਸਤੀ ਲਈ ਸਹਾਇਕ।' } },
  { id: 'age_teen', ageLabel: { en: 'Teenagers (13–19 yrs)', hi: 'किशोर (13–19 वर्ष)', pa: 'ਕਿਸ਼ੋਰ (13–19 ਸਾਲ)' }, saltIds: ['kali-phos', 'nat-phos', 'mag-phos'], guidance: { en: 'Balances study load, skin/acidity shifts & muscle cramps.', hi: 'अध्ययन तनाव, एसिडिटी व मांसपेशी ऐंठन में सहायक।', pa: 'ਪੜ੍ਹਾਈ ਦੇ ਤਣਾਅ, ਐਸਿਡਿਟੀ ਤੇ ਕੜਵੱਲ ਵਿੱਚ ਸਹਾਇਕ।' } },
  { id: 'age_adult', ageLabel: { en: 'Adults (20–60 yrs)', hi: 'वयस्क (20–60 वर्ष)', pa: 'ਬਾਲਗ (20–60 ਸਾਲ)' }, saltIds: ['nat-mur', 'nat-sulph', 'kali-phos'], guidance: { en: 'Supports hydration, liver metabolism & modern work-stress recovery.', hi: 'जल संतुलन, लिवर पाचन व कार्य तनाव संतुलन।', pa: 'ਪਾਣੀ ਸੰਤੁਲਨ, ਜਿਗਰ ਤੇ ਕੰਮ ਦੇ ਤਣਾਅ ਲਈ।' } },
  { id: 'age_elder', ageLabel: { en: 'Elderly (60+ yrs)', hi: 'वरिष्ठ नागरिक (60+ वर्ष)', pa: 'ਬਜ਼ੁਰਗ (60+ ਸਾਲ)' }, saltIds: ['calc-fluor', 'silicea', 'mag-phos'], guidance: { en: 'Gentle tissue elasticity, deep resilience & cramp comfort (check meds with doctor).', hi: 'ऊतक लचीलापन, शक्ति व ऐंठन में आराम (दवा डॉक्टर से मिलाएं)।', pa: 'ਲਚਕ, ਮਜ਼ਬੂਤੀ ਤੇ ਕੜਵੱਲ ਤੋਂ ਆਰਾਮ (ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਨਾਲ)।' } },
];

export const SEASONS_SALTS_GUIDE: SeasonSaltGuide[] = [
  { id: 's_winter', season: { en: 'Winter', hi: 'शीत ऋतु (सर्दियां)', pa: 'ਸਰਦੀਆਂ' }, saltIds: ['calc-fluor', 'calc-phos', 'silicea'], focus: { en: 'Joints, warmth & deep immunity', hi: 'जोड़, गर्माहट व आंतरिक बल', pa: 'ਜੋੜ ਤੇ ਅੰਦਰੂਨੀ ਮਜ਼ਬੂਤੀ' } },
  { id: 's_spring', season: { en: 'Spring', hi: 'वसंत ऋतु', pa: 'ਬਸੰਤ' }, saltIds: ['nat-sulph', 'calc-sulph', 'kali-sulph'], focus: { en: 'Seasonal cleansing & fresh skin breathing', hi: 'ऋतु शुद्धि व त्वचा नवजीवन', pa: 'ਸਫਾਈ ਤੇ ਚਮੜੀ' } },
  { id: 's_summer', season: { en: 'Summer', hi: 'ग्रीष्म ऋतु (गर्मियां)', pa: 'ਗਰਮੀਆਂ' }, saltIds: ['nat-mur', 'ferr-phos', 'nat-phos'], focus: { en: 'Hydration, cooling oxygenation & acidity', hi: 'जल संतुलन, शीतलता व एसिडिटी', pa: 'ਪਾਣੀ ਸੰਤੁਲਨ ਤੇ ਠੰਢਕ' } },
  { id: 's_monsoon', season: { en: 'Monsoon', hi: 'वर्षा ऋतु (मानसून)', pa: 'ਬਰਸਾਤ' }, saltIds: ['kali-mur', 'kali-sulph', 'mag-phos'], focus: { en: 'Damp mucus care & nerve/muscle ease', hi: 'नमी में कफ व ऐंठन देखभाल', pa: 'ਨਮੀ ਵਿੱਚ ਬਲਗਮ ਤੇ ਕੜਵੱਲ' } },
  { id: 's_autumn', season: { en: 'Autumn', hi: 'शरद ऋतु', pa: 'ਪਤਝੜ' }, saltIds: ['nat-phos', 'kali-phos', 'silicea'], focus: { en: 'Acidity transition, calm nerves & skin', hi: 'पाचन, स्नायु व त्वचा संतुलन', pa: 'ਪਾਚਨ, ਨਸਾਂ ਤੇ ਚਮੜੀ' } },
  { id: 's_all', season: { en: 'All Seasons', hi: 'सभी ऋतुएं', pa: 'ਸਾਰੀਆਂ ਰੁੱਤਾਂ' }, saltIds: ['kali-phos', 'mag-phos', 'silicea'], focus: { en: 'Year-round calm, ease & structural support', hi: 'वर्षभर शांत मन व आधार सहारा', pa: 'ਸਾਰਾ ਸਾਲ ਸ਼ਾਂਤੀ ਤੇ ਮਜ਼ਬੂਤੀ' } },
];

export const MODERN_LIFESTYLE_PATTERNS: LifestyleOrDigitalRow[] = [
  { id: 'ml_screen', pattern: { en: 'Mobile / Screen Fatigue', hi: 'मोबाइल / स्क्रीन थकान', pa: 'ਮੋਬਾਈਲ / ਸਕ੍ਰੀਨ ਥਕਾਵਟ' }, saltIds: ['kali-phos'], tip: { en: '20-20-20 eye break + screen-free hour before bed.', hi: 'हर 20 मिनट पर आंखों को आराम व सोने से 1 घंटा पूर्व फोन बंद।', pa: 'ਅੱਖਾਂ ਨੂੰ ਆਰਾਮ ਤੇ ਸੌਣ ਤੋਂ ਪਹਿਲਾਂ ਫੋਨ ਬੰਦ।' } },
  { id: 'ml_exam', pattern: { en: 'Exam Stress / Mental Overload', hi: 'परीक्षा तनाव / मानसिक भार', pa: 'ਪ੍ਰੀਖਿਆ ਤਣਾਅ' }, saltIds: ['kali-phos', 'calc-phos'], tip: { en: 'Short focused blocks + steady sleep.', hi: 'नियमित विश्राम व पूरी नींद।', pa: 'ਪੂਰੀ ਨੀਂਦ ਤੇ ਛੋਟੇ ਬ੍ਰੇਕ।' } },
  { id: 'ml_sleep', pattern: { en: 'Poor Sleep / Insomnia', hi: 'खराब नींद / अनिद्रा', pa: 'ਨੀਂਦ ਦੀ ਕਮੀ' }, saltIds: ['kali-phos', 'mag-phos'], tip: { en: 'Dim lights & calm breathing at night.', hi: 'धीमी रोशनी व शांत श्वास।', pa: 'ਸ਼ਾਂਤ ਸਾਹ ਤੇ ਹਨੇਰਾ ਕਮਰਾ।' } },
  { id: 'ml_acid', pattern: { en: 'Acidity / Fast Food', hi: 'एसिडिटी / फास्ट फूड', pa: 'ਐਸਿਡਿਟੀ / ਫਾਸਟ ਫੂਡ' }, saltIds: ['nat-phos'], tip: { en: 'Check chest pain immediately in ER if severe.', hi: 'गंभीर सीने के दर्द को गैस न समझें।', pa: 'ਛਾਤੀ ਦੇ ਦਰਦ ਨੂੰ ਗੈਸ ਨਾ ਸਮਝੋ।' } },
  { id: 'ml_poll', pattern: { en: 'Pollution / Detox Support', hi: 'प्रदूषण / शुद्धि सहयोग', pa: 'ਪ੍ਰਦੂਸ਼ਣ / ਸਫਾਈ' }, saltIds: ['calc-sulph', 'nat-sulph'], tip: { en: 'Warm fluids, masks in heavy smog & fresh greens.', hi: 'गुनगुना जल, स्वच्छ हवा व हरी सब्जियां।', pa: 'ਕੋਸਾ ਪਾਣੀ ਤੇ ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ।' } },
  { id: 'ml_sed', pattern: { en: 'Sedentary Lifestyle', hi: 'बैठकर काम (Sedentary)', pa: 'ਬੈਠ ਕੇ ਕੰਮ' }, saltIds: ['nat-sulph', 'mag-phos'], tip: { en: 'Stand & stretch 5 minutes every hour.', hi: 'हर घंटे 5 मिनट उठकर टहलें।', pa: 'ਹਰ ਘੰਟੇ 5 ਮਿੰਟ ਤੁਰੋ।' } },
  { id: 'ml_gym', pattern: { en: 'Gym / Physical Recovery', hi: 'जिम / शारीरिक रिकवरी', pa: 'ਜਿੰਮ / ਰਿਕਵਰੀ' }, saltIds: ['calc-phos', 'mag-phos'], tip: { en: 'Hydrate with minerals & warm stretching.', hi: 'पर्याप्त जल व हल्की स्ट्रेचिंग।', pa: 'ਪਾਣੀ ਤੇ ਹਲਕੀ ਸਟ੍ਰੈਚਿੰਗ।' } },
  { id: 'ml_imm', pattern: { en: 'Frequent Colds / Low Immunity', hi: 'बार-बार जुकाम / कम रोग-प्रतिरोध', pa: 'ਵਾਰ-ਵਾਰ ਜ਼ੁਕਾਮ' }, saltIds: ['silicea', 'ferr-phos'], tip: { en: 'Warm nutrition, rest & medical eval if persistent.', hi: 'लगातार रहने पर डॉक्टर से जांच कराएं।', pa: 'ਲਗਾਤਾਰ ਰਹਿਣ ਤੇ ਡਾਕਟਰੀ ਜਾਂਚ ਕਰਾਓ।' } },
  { id: 'ml_joint', pattern: { en: 'Joint Stiffness / Ligament Weakness', hi: 'जोड़ों की जकड़न / स्नायु कमजोरी', pa: 'ਜੋੜਾਂ ਦੀ ਜਕੜਨ' }, saltIds: ['calc-fluor'], tip: { en: 'Gentle mobility & warm compress.', hi: 'हल्का व्यायाम व गर्म सिकाई।', pa: 'ਹਲਕੀ ਕਸਰਤ ਤੇ ਗਰਮ ਸਿਕਾਈ।' } },
  { id: 'ml_burn', pattern: { en: 'Emotional Burnout', hi: 'भावनात्मक थकान (Burnout)', pa: 'ਭਾਵਨਾਤਮਕ ਥਕਾਵਟ' }, saltIds: ['kali-phos', 'nat-mur'], tip: { en: 'Pause, breathe, share gently & seek support.', hi: 'विश्राम लें व अपनों से मन हल्का करें।', pa: 'ਆਰਾਮ ਕਰੋ ਤੇ ਮਨ ਹਲਕਾ ਕਰੋ।' } },
];

export const DIGITAL_REELS_ADDICTION_REPERTORY: LifestyleOrDigitalRow[] = [
  { id: 'dr_scroll', pattern: { en: 'Constant screen craving / mobile scrolling', hi: 'बार-बार मोबाइल/रील्स स्क्रॉल करने की तलब', pa: 'ਵਾਰ-ਵਾਰ ਫੋਨ/ਰੀਲਜ਼ ਦੇਖਣ ਦੀ ਤਲਬ' }, saltIds: ['kali-phos'], tip: { en: 'Replace mindless loops with 5-min breathwork.', hi: '5 मिनट गहरी श्वास व फोन दूर रखें।', pa: '5 ਮਿੰਟ ਡੂੰਘਾ ਸਾਹ ਤੇ ਫੋਨ ਦੂਰ ਰੱਖੋ।' } },
  { id: 'dr_exhaust', pattern: { en: 'Mental exhaustion after scrolling', hi: 'स्क्रॉलिंग के बाद दिमागी थकान', pa: 'ਸਕ੍ਰੋਲਿੰਗ ਤੋਂ ਬਾਅਦ ਦਿਮਾਗੀ ਥਕਾਵਟ' }, saltIds: ['kali-phos'], tip: { en: 'Rest eyes outdoors in natural daylight.', hi: 'प्राकृतिक प्रकाश में बाहर थोड़ा टहलें।', pa: 'ਕੁਦਰਤੀ ਰੌਸ਼ਨੀ ਵਿੱਚ ਥੋੜ੍ਹਾ ਤੁਰੋ।' } },
  { id: 'dr_restless', pattern: { en: 'Restlessness without phone', hi: 'फोन न होने पर बेचैनी', pa: 'ਫੋਨ ਬਿਨਾਂ ਬੇਚੈਨੀ' }, saltIds: ['mag-phos'], tip: { en: 'Try calming tea & warm foot soak.', hi: 'गुनगुना जल व मन को शांत संगीत।', pa: 'ਕੋਸਾ ਪਾਣੀ ਤੇ ਸ਼ਾਂਤ ਮਾਹੌਲ।' } },
  { id: 'dr_focus', pattern: { en: 'Poor concentration / short attention span', hi: 'एकाग्रता की कमी व ध्यान भटकना', pa: 'ਇਕਾਗਰਤਾ ਦੀ ਘਾਟ' }, saltIds: ['kali-phos', 'calc-phos'], tip: { en: 'Single-task reading on paper 15 min daily.', hi: 'प्रतिदिन 15 मिनट कागज पर पढ़ें।', pa: 'ਰੋਜ਼ 15 ਮਿੰਟ ਕਿਤਾਬ ਪੜ੍ਹੋ।' } },
  { id: 'dr_sleep', pattern: { en: 'Sleep disturbance from late-night screens', hi: 'देर रात स्क्रीन से नींद खराब होना', pa: 'ਦੇਰ ਰਾਤ ਸਕ੍ਰੀਨ ਨਾਲ ਨੀਂਦ ਖਰਾਬ' }, saltIds: ['kali-phos'], tip: { en: 'Charge phone outside the bedroom.', hi: 'फोन बिस्तर से दूर चार्ज पर लगाएं।', pa: 'ਫੋਨ ਬਿਸਤਰੇ ਤੋਂ ਦੂਰ ਰੱਖੋ।' } },
  { id: 'dr_gaming', pattern: { en: 'Gaming craving / binge-watching / notifications', hi: 'गेमिंग, बिंज-वॉच व नोटिफिकेशन चेक करना', pa: 'ਗੇਮਿੰਗ ਤੇ ਨੋਟੀਫਿਕੇਸ਼ਨ ਦੀ ਆਦਤ' }, saltIds: ['kali-phos'], tip: { en: 'Mute non-essential alerts.', hi: 'गैर-जरूरी अलर्ट बंद रखें।', pa: 'ਗੈਰ-ਜ਼ਰੂਰੀ ਅਲਰਟ ਬੰਦ ਕਰੋ।' } },
  { id: 'dr_validation', pattern: { en: 'Social media validation craving', hi: 'सोशल मीडिया लाइक/मान्यता की चाह', pa: 'ਸੋਸ਼ਲ ਮੀਡੀਆ ਲਾਈਕਸ ਦੀ ਚਾਹ' }, saltIds: ['kali-phos'], tip: { en: 'Anchor self-worth in quiet seva & real bonds.', hi: 'असली रिश्तों व शांत सेवा में संतोष पाएं।', pa: 'ਅਸਲੀ ਰਿਸ਼ਤਿਆਂ ਤੇ ਸੇਵਾ ਵਿੱਚ ਖੁਸ਼ੀ ਲੱਭੋ।' } },
  { id: 'dr_shop', pattern: { en: 'Online shopping compulsion', hi: 'बार-बार ऑनलाइन शॉपिंग की आदत', pa: 'ਆਨਲਾਈਨ ਸ਼ਾਪਿੰਗ ਦੀ ਆਦਤ' }, saltIds: ['kali-phos', 'nat-mur'], tip: { en: 'Use a 24-hour cooling pause before buying.', hi: 'खरीदने से पहले 24 घंटे रुककर सोचें।', pa: 'ਖਰੀਦਣ ਤੋਂ ਪਹਿਲਾਂ 24 ਘੰਟੇ ਰੁਕੋ।' } },
  { id: 'dr_junk', pattern: { en: 'Junk food + screen binge combo', hi: 'स्क्रीन के साथ जंक फूड खाने की आदत', pa: 'ਸਕ੍ਰੀਨ ਨਾਲ ਜੰਕ ਫੂਡ ਦੀ ਆਦਤ' }, saltIds: ['nat-phos', 'kali-phos'], tip: { en: 'Eat meals screen-free & mindfully.', hi: 'भोजन बिना फोन के शांत बैठकर करें।', pa: 'ਖਾਣਾ ਬਿਨਾਂ ਫੋਨ ਦੇ ਖਾਓ।' } },
];

export const EXTENDED_CRAVINGS_BATCH3: ExtendedCravingRow[] = [
  { id: 'ec_banana', craving: { en: 'Bananas', hi: 'केला (Bananas)', pa: 'ਕੇਲੇ' }, saltIds: ['kali-phos'], meaning: { en: 'Often linked with nervous exhaustion & gentle energy need', hi: 'स्नायु थकान व सहज ऊर्जा की मांग से जुड़ा', pa: 'ਨਸਾਂ ਦੀ ਥਕਾਵਟ ਤੇ ਊਰਜਾ ਦੀ ਲੋੜ' } },
  {
    id: 'ec_ice',
    craving: { en: 'Ice chewing / Craving Ice', hi: 'बर्फ चबाना / बर्फ की तीव्र इच्छा', pa: 'ਬਰਫ਼ ਚਬਾਉਣਾ / ਬਰਫ਼ ਦੀ ਇੱਛਾ' },
    saltIds: ['ferr-phos'],
    meaning: { en: 'May reflect iron deficiency / pagophagia pattern', hi: 'आयरन की कमी / एनीमिया का संकेत हो सकता है', pa: 'ਆਇਰਨ ਦੀ ਕਮੀ ਦਾ ਸੰਕੇਤ ਹੋ ਸਕਦਾ ਹੈ' },
    safetyFlag: { en: 'Mandatory Medical Check: Test Hemoglobin / Ferritin (Anemia) with a doctor.', hi: 'अनिवार्य डॉक्टरी जांच: हीमोग्लोबिन / आयरन (एनीमिया) अवश्य जांचें।', pa: 'ਲਾਜ਼ਮੀ ਡਾਕਟਰੀ ਜਾਂਚ: ਹੀਮੋਗਲੋਬਿਨ / ਆਇਰਨ ਟੈਸਟ ਕਰਵਾਓ।' },
  },
  { id: 'ec_hot', craving: { en: 'Hot drinks / Very hot foods', hi: 'गर्म पेय / बहुत गर्म भोजन', pa: 'ਗਰਮ ਪੀਣ ਵਾਲੇ ਪਦਾਰਥ' }, saltIds: ['mag-phos'], meaning: { en: 'Spasms & chills relieved by warmth', hi: 'गर्माहट से शांत होने वाली ऐंठन', pa: 'ਗਰਮਾਹਟ ਨਾਲ ਆਰਾਮ ਪਾਉਣ ਵਾਲੀ ਕੜਵੱਲ' } },
  { id: 'ec_bitter', craving: { en: 'Bitter foods', hi: 'कड़वा भोजन (Bitter)', pa: 'ਕੌੜਾ ਭੋਜਨ' }, saltIds: ['nat-sulph'], meaning: { en: 'Liver / digestive sluggishness tendency', hi: 'लिवर व पित्त पाचन सुस्ती से जुड़ा', pa: 'ਜਿਗਰ ਤੇ ਪਾਚਨ ਸੁਸਤੀ ਨਾਲ ਸਬੰਧਤ' } },
  { id: 'ec_pungent', craving: { en: 'Pungent foods', hi: 'तीखा/चरपरा भोजन', pa: 'ਤਿੱਖਾ ਭੋਜਨ' }, saltIds: ['kali-sulph'], meaning: { en: 'Congestive / sluggish surface states', hi: 'अवरोध व जमे हुए कफ की अवस्था', pa: 'ਰੁਕਾਵਟ ਤੇ ਜੰਮੇ ਬਲਗਮ ਦੀ ਅਵਸਥਾ' } },
  { id: 'ec_bread', craving: { en: 'Bread / Heavy Starch', hi: 'ब्रेड / स्टार्चयुक्त भोजन', pa: 'ਬ੍ਰੈਡ / ਸਟਾਰਚ ਭੋਜਨ' }, saltIds: ['nat-phos'], meaning: { en: 'Acid-alkaline imbalance pattern', hi: 'अम्ल-क्षार असंतुलन संकेत', pa: 'ਐਸਿਡ-ਖਾਰ ਅਸੰਤੁਲਨ' } },
  { id: 'ec_vcold', craving: { en: 'Very cold foods / Iced drinks', hi: 'बहुत ठंडा भोजन / कोल्ड ड्रिंक्स', pa: 'ਬਹੁਤ ਠੰਢਾ ਭੋਜਨ' }, saltIds: ['ferr-phos', 'silicea'], meaning: { en: 'Internal heat or reactive constitutional state', hi: 'भीतरी ताप या संवेदनशील प्रकृति', pa: 'ਅੰਦਰੂਨੀ ਗਰਮੀ ਜਾਂ ਸੰਵੇਦਨਸ਼ੀਲਤਾ' } },
  { id: 'ec_smoked', craving: { en: 'Smoked / Salty savory foods', hi: 'स्मोक्ड / नमकीन स्वादिष्ट भोजन', pa: 'ਸਮੋਕਡ / ਨਮਕੀਨ ਭੋਜਨ' }, saltIds: ['calc-phos', 'nat-sulph'], meaning: { en: 'Mineral craving / digestive transition (follow BP salt limit)', hi: 'खनिज चाह (हाई BP में नमक सीमा का पालन करें)', pa: 'ਖਣਿਜ ਦੀ ਚਾਹ (ਹਾਈ BP ਵਿੱਚ ਨਮਕ ਘੱਟ ਰੱਖੋ)' } },
];

export const FUNCTIONAL_5_SALT_GROUPS: FunctionalSaltGroup[] = [
  { id: 'fg_struct', title: { en: '1. Structural Salts', hi: '१. संरचनात्मक लवण', pa: '1. ਢਾਂਚਾਗਤ ਲੂਣ' }, saltIds: ['calc-fluor', 'calc-phos'], role: { en: 'Bones, teeth, veins & elastic fascia', hi: 'हड्डियां, दांत, नसें व लचीलापन', pa: 'ਹੱਡੀਆਂ, ਦੰਦ ਤੇ ਲਚਕ' } },
  { id: 'fg_blood', title: { en: '2. Blood & Oxygen Salts', hi: '२. रक्त एवं ऑक्सीजन लवण', pa: '2. ਖੂਨ ਤੇ ਆਕਸੀਜਨ ਲੂਣ' }, saltIds: ['ferr-phos', 'kali-mur'], role: { en: 'First & second stage inflammatory response', hi: 'प्रथम व द्वितीय चरण रक्षा', pa: 'ਪਹਿਲਾ ਤੇ ਦੂਜਾ ਪੜਾਅ ਸੁਰੱਖਿਆ' } },
  { id: 'fg_nerve', title: { en: '3. Nervous System Salts', hi: '३. स्नायु तंत्र लवण', pa: '3. ਨਸ ਪ੍ਰਣਾਲੀ ਲੂਣ' }, saltIds: ['kali-phos', 'mag-phos'], role: { en: 'Brain calm, sleep & anti-spasm ease', hi: 'मस्तिष्क शांति, नींद व ऐंठन मुक्ति', pa: 'ਦਿਮਾਗੀ ਸ਼ਾਂਤੀ, ਨੀਂਦ ਤੇ ਕੜਵੱਲ' } },
  { id: 'fg_meta', title: { en: '4. Metabolic & Fluid Salts', hi: '४. चयापचय एवं जल लवण', pa: '4. ਮੈਟਾਬੋਲਿਜ਼ਮ ਤੇ ਪਾਣੀ ਲੂਣ' }, saltIds: ['kali-sulph', 'nat-mur', 'nat-phos'], role: { en: 'Skin oxygen, water & acid balance', hi: 'त्वचा ऑक्सीजन, जल व अम्ल संतुलन', pa: 'ਚਮੜੀ, ਪਾਣੀ ਤੇ ਐਸਿਡ ਸੰਤੁਲਨ' } },
  { id: 'fg_detox', title: { en: '5. Detox & Repair Salts', hi: '५. शुद्धि एवं पुनर्निर्माण लवण', pa: '5. ਸਫਾਈ ਤੇ ਮੁਰੰਮਤ ਲੂਣ' }, saltIds: ['calc-sulph', 'nat-sulph', 'silicea'], role: { en: 'Liver drainage, skin clearing & deep strength', hi: 'लिवर शुद्धि, त्वचा सफाई व आंतरिक बल', pa: 'ਜਿਗਰ ਸਫਾਈ, ਚਮੜੀ ਤੇ ਮਜ਼ਬੂਤੀ' } },
];

export const BIOPLASMA_NOTE: LocalizedString = {
  en: 'Bioplasma (All 12 Tissue Salts — BC-28 / Combination): Referenced educationally for general mineral replenishment, overlapping seasonal signs, or when a single dominant salt is unclear. Not a substitute for medical diagnosis.',
  hi: 'बायोप्लाज्मा (सभी 12 टिश्यू सॉल्ट्स का योग — BC-28): सामान्य रखरखाव, मिले-जुले मौसमी लक्षणों या जब एक मुख्य लवण स्पष्ट न हो तब शैक्षिक संदर्भ के रूप में चर्चित।',
  pa: 'ਬਾਇਓਪਲਾਜ਼ਮਾ (ਸਾਰੇ 12 ਟਿਸ਼ੂ ਸਾਲਟ — BC-28): ਆਮ ਸੰਭਾਲ ਜਾਂ ਮਿਲੇ-ਜੁਲੇ ਮੌਸਮੀ ਲੱਛਣਾਂ ਲਈ ਸਿੱਖਿਆਤਮਕ ਸੰਦਰਭ।',
};

export const HOT_8_MAG_PHOS_NOTE: LocalizedString = {
  en: '“Hot 8” Traditional Method (Mag Phos): Traditionally dissolving 4 tablets of Mag Phos 6X in warm water and sipping slowly for gentle cramp comfort (~10–15 min). Seek immediate ER care for severe abdominal pain, chest pain, or high fever!',
  hi: '“हॉट 8” पारंपरिक विधि (Mag Phos): हल्की ऐंठन में पारंपरिक रूप से Mag Phos 6X की 4 गोलियां गुनगुने पानी में घोलकर धीरे-धीरे घूंट-घूंट पिएं। तेज़ पेट दर्द, सीने में दर्द या बुखार में तुरंत अस्पताल जाएं!',
  pa: '“ਹੌਟ 8” ਤਰੀਕਾ (Mag Phos): ਹਲਕੀ ਕੜਵੱਲ ਵਿੱਚ 4 ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਹੌਲੀ-ਹੌਲੀ ਪੀਓ। ਤੇਜ਼ ਪੇਟ ਜਾਂ ਛਾਤੀ ਦੇ ਦਰਦ ਵਿੱਚ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ!',
};

export const GOLDEN_MEMORY_LINE: LocalizedString = {
  en: 'Golden Memory Line: “Elasticity grows, detox cleanses, inflammation starts, white discharges settle, nerves strengthen, oxygen circulates, spasms relax, water balances, acids neutralize, liver drains, and silica strengthens.”',
  hi: 'सुनहरी स्मरण पंक्ति: “लचीलापन बढ़े, पोषण बने, शुद्धि हो, सूजन थमे, सफेद कफ घटे, नसें मजबूत हों, ऑक्सीजन बहे, ऐंठन शांत हो, जल संतुलित रहे, अम्ल शांत हो, लिवर साफ रहे और सिलीशिया आधार दे।”',
  pa: 'ਸੁਨਹਿਰੀ ਯਾਦਦਾਸ਼ਤ ਲਾਈਨ: “ਲਚਕ ਵਧੇ, ਪੋਸ਼ਣ ਬਣੇ, ਸਫਾਈ ਹੋਵੇ, ਸੋਜ ਰੁਕੇ, ਚਿੱਟਾ ਬਲਗਮ ਘਟੇ, ਨਸਾਂ ਮਜ਼ਬੂਤ ਹੋਣ, ਆਕਸੀਜਨ ਵਹੇ, ਕੜਵੱਲ ਸ਼ਾਂਤ ਹੋਵੇ, ਪਾਣੀ ਤੇ ਐਸਿਡ ਸੰਤੁਲਿਤ ਰਹਿਣ, ਜਿਗਰ ਸਾਫ਼ ਹੋਵੇ ਅਤੇ ਸਿਲੀਸ਼ੀਆ ਮਜ਼ਬੂਤੀ ਦੇਵੇ।”',
};
