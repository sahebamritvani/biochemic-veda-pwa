import { Language, LocalizedString } from '../types';

export interface YinYangPair {
  id: string;
  pairNumber: number;
  saltA: { id: string; name: LocalizedString; code: string; property: LocalizedString };
  saltB: { id: string; name: LocalizedString; code: string; property: LocalizedString };
  synergyTitle: LocalizedString;
  clinicalApplication: LocalizedString;
}

export interface CellularSystemStage {
  stageNumber: number;
  id: string;
  title: LocalizedString;
  action: LocalizedString;
  saltsInvolved: string[];
  description: LocalizedString;
  holisticNote: LocalizedString;
}

export interface ClinicalDecisionQuestion {
  step: number;
  question: LocalizedString;
  options: Array<{
    label: LocalizedString;
    recommendedSaltId: string;
    potency: string;
    rationale: LocalizedString;
  }>;
}

export interface EssentialMineralItem {
  id: string;
  number: number;
  name: LocalizedString;
  latinName: string;
  chemicalFormula: string;
  category: 'tissue_salt' | 'gold_chloride';
  naturalFoodSources: LocalizedString;
  primaryAffinity: LocalizedString;
  potencyRecommendation: LocalizedString;
  supportiveHerb: LocalizedString;
}

// -------------------------------------------------------------
// 1. YIN-YANG TISSUE SALT PAIRING ATLAS (6 Pairs)
// -------------------------------------------------------------
export const YIN_YANG_PAIRS_DATA: YinYangPair[] = [
  {
    id: 'pair_1',
    pairNumber: 1,
    saltA: {
      id: 'calc-phos',
      name: { en: 'Calcarea Phosphorica', hi: 'कैल्केरिया फॉस्फोरिका', pa: 'ਕੈਲਕੇਰੀਆ ਫ਼ਾਸਫ਼ੋਰਿਕਾ' },
      code: 'Calc Phos (#2)',
      property: { en: 'Yin / Bone Structure & Build', hi: 'यिन / अस्थि संरचना व पोषण', pa: 'ਯਿਨ / ਹੱਡੀਆਂ ਦੀ ਬਣਤਰ' },
    },
    saltB: {
      id: 'kali-phos',
      name: { en: 'Kali Phosphoricum', hi: 'काली फॉस्फोरिकम', pa: 'ਕਾਲੀ ਫ਼ਾਸਫ਼ੋਰਿਕਮ' },
      code: 'Kali Phos (#6)',
      property: { en: 'Yang / Nerve Energy & Fire', hi: 'यांग / स्नायु ऊर्जा व विद्युत्', pa: 'ਯਾਂਗ / ਨਸਾਂ ਦੀ ਤਾਕਤ' },
    },
    synergyTitle: {
      en: 'Skeletal & Neurological Vitality Pair',
      hi: 'अस्थि एवं स्नायु जीवनशक्ति युग्म',
      pa: 'ਹੱਡੀਆਂ ਅਤੇ ਦਿਮਾਗੀ ਤਾਕਤ ਦਾ ਜੋੜਾ',
    },
    clinicalApplication: {
      en: 'Balances physical structural growth (Calc Phos) with mental stamina and nerve electrical equilibrium (Kali Phos) during convalescence.',
      hi: 'शारीरिक अस्थि विकास (कैल्क फॉस) तथा मानसिक स्नायु विद्युत् संतुलन (काली फॉस) को एक साथ साधता है।',
      pa: 'ਸਰੀਰਕ ਹੱਡੀਆਂ ਦੇ ਵਾਧੇ (ਕੈਲਕ ਫ਼ਾਸ) ਅਤੇ ਮਾਨਸਿਕ ਤਾਕਤ (ਕਾਲੀ ਫ਼ਾਸ) ਨੂੰ ਸੰਤੁਲਿਤ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    id: 'pair_2',
    pairNumber: 2,
    saltA: {
      id: 'calc-fluor',
      name: { en: 'Calcarea Fluorica', hi: 'कैल्केरिया फ्लोरिका', pa: 'ਕੈਲਕੇਰੀਆ ਫ਼ਲੋਰਿਕա' },
      code: 'Calc Fluor (#1)',
      property: { en: 'Yin / Elastic Tissue Matrix', hi: 'यिन / लचीला ऊतक तंतु', pa: 'ਯਿਨ / ਲਚਕੀਲੇ ਟਿਸ਼ੂ' },
    },
    saltB: {
      id: 'ferr-phos',
      name: { en: 'Ferrum Phosphoricum', hi: 'फेरम फॉस्फोरिकम', pa: 'ਫੇਰਮ ਫ਼ਾਸਫ਼ੋਰਿਕਮ' },
      code: 'Ferr Phos (#4)',
      property: { en: 'Yang / Vascular Oxygen Flow', hi: 'यांग / रक्त ऑक्सीजन संवहन', pa: 'ਯਾਂਗ / ਖ਼ੂਨ ਦੀ ਆਕਸੀਜਨ' },
    },
    synergyTitle: {
      en: 'Vascular Wall & Elasticity Pair',
      hi: 'शिरा भित्ति एवं लचीलापन युग्म',
      pa: 'ਨਾੜੀਆਂ ਦੀ ਦੀਵਾਰ ਅਤੇ ਲਚਕ ਜੋੜਾ',
    },
    clinicalApplication: {
      en: 'Protects blood vessel walls from weakening and maintains smooth oxygen-rich blood distribution across connective tissue.',
      hi: 'रक्त वाहिकाओं की दीवारों को दृढ़ता देता है तथा संयोजी ऊतकों में सुगम ऑक्सीजन प्रवाह बनाए रखता है।',
      pa: 'ਖ਼ੂਨ ਨਾੜੀਆਂ ਨੂੰ ਮਜ਼ਬੂਤ ਰੱਖਦਾ ਹੈ ਅਤੇ ਟਿਸ਼ੂਆਂ ਵਿੱਚ ਆਕਸੀਜਨ ਦਾ ਸਹੀ ਵਹਾਅ ਯਕੀਨੀ ਬਣਾਉਂਦਾ ਹੈ।',
    },
  },
  {
    id: 'pair_3',
    pairNumber: 3,
    saltA: {
      id: 'nat-mur',
      name: { en: 'Natrum Muriaticum', hi: 'नैट्रम म्यूरिएटिकम', pa: 'ਨੈਟ੍ਰਮ ਮਿਊਰੀਏਟਿਕਮ' },
      code: 'Nat Mur (#9)',
      property: { en: 'Yin / Water Distribution & Plasma', hi: 'यिन / जल वितरण व प्लाज्मा', pa: 'ਯਿਨ / ਪਾਣੀ ਦੀ ਵੰਡ' },
    },
    saltB: {
      id: 'nat-sulph',
      name: { en: 'Natrum Sulphuricum', hi: 'नैट्रम सल्फ्यूरिकम', pa: 'ਨੈਟ੍ਰਮ ਸਲਫ਼ਿਊਰਿਕਮ' },
      code: 'Nat Sulph (#11)',
      property: { en: 'Yang / Metabolic Fluid Elimination', hi: 'यांग / वर्जित जल निकासी', pa: 'ਯਾਂਗ / ਵਾਧੂ ਪਾਣੀ ਨਿਕਾਸ' },
    },
    synergyTitle: {
      en: 'Amniotic & Osmotic Water Balance Pair',
      hi: 'ऑस्मोटिक जल एवं तरल संतुलन युग्म',
      pa: 'ਤਰਲ ਅਤੇ ਪਾਣੀ ਦਾ ਸੰਤੁਲਨ ਜੋੜਾ',
    },
    clinicalApplication: {
      en: 'Nat Mur draws water into cells where needed, while Nat Sulph eliminates stagnant metabolic waste fluids from liver and tissues.',
      hi: 'नैट म्यूर कोशिकाओं में आवश्यक जल पहुंचाता है, जबकि नैट सल्फ यकृत व ऊतकों से दूषित जल बाहर निकालता है।',
      pa: 'ਨੈਟ ਮਿਊਰ ਸੈੱਲਾਂ ਵਿੱਚ ਪਾਣੀ ਪਹੁੰਚਾਉਂਦਾ ਹੈ, ਜਦਕਿ ਨੈਟ ਸਲਫ਼ ਵਿਅਰਥ ਪਾਣੀ ਨੂੰ ਬਾਹਰ ਕੱਢਦਾ ਹੈ।',
    },
  },
  {
    id: 'pair_4',
    pairNumber: 4,
    saltA: {
      id: 'kali-mur',
      name: { en: 'Kali Muriaticum', hi: 'काली म्यूरिएटिकम', pa: 'ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ' },
      code: 'Kali Mur (#5)',
      property: { en: 'Yin / Fibrin & Glandular Mucus', hi: 'यिन / फाइब्रिन व श्लेष्मा शुद्धि', pa: 'ਯਿਨ / ਰੇਸ਼ੇਦਾਰ ਸਫ਼ਾਈ' },
    },
    saltB: {
      id: 'kali-sulph',
      name: { en: 'Kali Sulphuricum', hi: 'काली सल्फ्यूरिकम', pa: 'ਕਾਲੀ ਸਲਫ਼ਿਊਰਿਕਮ' },
      code: 'Kali Sulph (#7)',
      property: { en: 'Yang / Epidermal Oxygenation & Skin', hi: 'यांग / बाह्य त्वचा ऑक्सीकरण', pa: 'ਯਾਂਗ / ਚਮੜੀ ਦੀ ਸਫ਼ਾਈ' },
    },
    synergyTitle: {
      en: 'Epithelial & Mucosal Secretion Pair',
      hi: 'श्लैष्मिक एवं उपकला ऊतक युग्म',
      pa: 'ਚਮੜੀ ਅਤੇ ਅੰਦਰੂਨੀ ਪਰਤ ਜੋੜਾ',
    },
    clinicalApplication: {
      en: 'Clears thick white fibrinous exudates from internal mucous membranes and restores healthy epidermal skin scaling and cell respiration.',
      hi: 'आंतरिक झिल्लियों से गाढ़े सफेद स्राव को हटाता है तथा त्वचा की ऊपरी पर्तों को स्वस्थ श्वसन प्रदान करता है।',
      pa: 'ਅੰਦਰੂਨੀ ਪਰਤਾਂ ਤੋਂ ਗਾੜ੍ਹਾ ਰੇਸ਼ਾ ਸਾਫ਼ ਕਰਦਾ ਹੈ ਅਤੇ ਚਮੜੀ ਦੇ ਸੈੱਲਾਂ ਨੂੰ ਆਕਸੀਜਨ ਦਿੰਦਾ ਹੈ।',
    },
  },
  {
    id: 'pair_5',
    pairNumber: 5,
    saltA: {
      id: 'calc-sulph',
      name: { en: 'Calcarea Sulphurica', hi: 'कैल्केरिया सल्फ्यूरिकम', pa: 'ਕੈਲਕੇਰੀਆ ਸਲਫ਼ਿਊਰਿਕਮ' },
      code: 'Calc Sulph (#3)',
      property: { en: 'Yin / Suppuration Cleaning & Pus Drain', hi: 'यिन / मवाद निष्कासन व फोड़ा शुद्धि', pa: 'ਯਿਨ / ਪੀਕ ਕੱਢਣਾ ਤੇ ਫੋੜਾ ਸਾਫ਼' },
    },
    saltB: {
      id: 'nat-phos',
      name: { en: 'Natrum Phosphoricum', hi: 'नैट्रम फॉस्फोरिकम', pa: 'ਨੈਟ੍ਰਮ ਫ਼ਾਸਫ਼ੋਰਿਕਮ' },
      code: 'Nat Phos (#10)',
      property: { en: 'Yang / Acid-Base & Bile Neutralizer', hi: 'यांग / अम्ल-क्षार व पित्त संतुलन', pa: 'ਯਾਂਗ / ਤੇਜ਼ਾਬ ਅਤੇ ਪਿੱਤ ਕਾਬੂ' },
    },
    synergyTitle: {
      en: 'Cellular Drainage & Acid Elimination Pair',
      hi: 'कोशिकीय निकासी एवं अम्ल शुद्धि युग्म',
      pa: 'ਸੈੱਲ ਸਫ਼ਾਈ ਅਤੇ ਤੇਜ਼ਾਬ ਨਾਸ਼ਕ ਜੋੜਾ',
    },
    clinicalApplication: {
      en: 'Purifies blood from purulent tendencies (Calc Sulph) while neutralizing lactic acid and metabolic acidity (Nat Phos).',
      hi: 'रक्त को मवाद प्रवृत्तियों से मुक्त रखता है (कैल्क सल्फ) तथा लैक्टिक अम्ल व अम्लता को शांत करता है (नैट फॉस)।',
      pa: 'ਖ਼ੂਨ ਨੂੰ ਗੰਦਗੀ ਤੋਂ ਬਚਾਉਂਦਾ ਹੈ (ਕੈਲਕ ਸਲਫ਼) ਅਤੇ ਤੇਜ਼ਾਬੀਪਣ ਨੂੰ ਕਾਬੂ ਕਰਦਾ ਹੈ (ਨੈਟ ਫ਼ਾਸ)।',
    },
  },
  {
    id: 'pair_6',
    pairNumber: 6,
    saltA: {
      id: 'silicea',
      name: { en: 'Silicea', hi: 'सिलीशिया', pa: 'ਸਿਲੀਸ਼ੀਆ' },
      code: 'Silicea (#12)',
      property: { en: 'Yin / Connective Hardness & Grit', hi: 'यिन / संयोजी दृढ़ता व पक्कापन', pa: 'ਯਿਨ / ਸਖ਼ਤੀ ਅਤੇ ਰੇਸ਼ੇਦਾਰ ਤਾਕਤ' },
    },
    saltB: {
      id: 'mag-phos',
      name: { en: 'Magnesia Phosphorica', hi: 'मैग्नेशिया फॉस्फोरिका', pa: 'ਮੈਗਨੇਸ਼ੀਆ ਫ਼ਾਸਫ਼ੋਰਿਕਮ' },
      code: 'Mag Phos (#8)',
      property: { en: 'Yang / Spasmolysis & Motor Nerve Relief', hi: 'यांग / ऐंठन निवारण व स्नायु विश्राम', pa: 'ਯਾਂਗ / ਖਿੱਚ ਅਤੇ ਦਰਦ ਤੋਂ ਰਾਹਤ' },
    },
    synergyTitle: {
      en: 'Structural Shield & Motor Nerve Pair',
      hi: 'संरचनात्मक कवच एवं गति स्नायु युग्म',
      pa: 'ਸੁਰੱਖਿਆ ਕਵਚ ਅਤੇ ਨਸਾਂ ਦਾ ਜੋੜਾ',
    },
    clinicalApplication: {
      en: 'Silicea ripens boils and strengthens hair/nails, while Mag Phos instantly relieves shooting neuralgic spasms and muscular cramps.',
      hi: 'सिलीशिया फोड़ों को पकाता व नाखून-बाल मजबूत करता है, जबकि मैग फॉस तुरंत नसों के दर्द व ऐंठन को शांत करता है।',
      pa: 'ਸਿਲੀਸ਼ੀਆ ਫੋੜੇ ਪਕਾਉਂਦਾ ਹੈ ਤੇ ਨਹੁੰ ਮਜ਼ਬੂਤ ਕਰਦਾ ਹੈ, ਜਦਕਿ ਮੈਗ ਫ਼ਾਸ ਦਰਦ ਤੇ ਕੜਵੱਲ ਤੁਰੰਤ ਹਟਾਉਂਦਾ ਹੈ।',
    },
  },
];

// -------------------------------------------------------------
// 2. 4-STAGE CELLULAR SYSTEM (Purification -> Balance -> Energy -> Structure)
// -------------------------------------------------------------
export const CELLULAR_SYSTEM_STAGES: CellularSystemStage[] = [
  {
    stageNumber: 1,
    id: 'stage_purification',
    title: {
      en: 'Stage 1 — Cellular Purification & Drainage',
      hi: 'प्रथम चरण — कोशिकीय शुद्धि एवं अपशिष्ट निकासी',
      pa: 'ਪਹਿਲਾ ਪੜਾਅ — ਸੈੱਲ ਸ਼ੁੱਧੀ ਅਤੇ ਗੰਦਗੀ ਦਾ ਨਿਕਾਸ',
    },
    action: {
      en: 'Eliminating toxic metabolic waste, stagnant fluids, and thick fibrinous mucus.',
      hi: 'विषैले चयापचय कचरे, रुके हुए जलों तथा गाढ़े कफ का शरीर से निष्कासन।',
      pa: 'ਜ਼ਹਿਰੀਲੇ ਤੱਤਾਂ, ਰੁਕੇ ਹੋਏ ਪਾਣੀ ਅਤੇ ਗਾੜ੍ਹੇ ਰੇਸ਼ੇ ਨੂੰ ਸਰੀਰ ਤੋਂ ਬਾਹਰ ਕੱਢਣਾ।',
    },
    saltsInvolved: ['nat-sulph', 'kali-mur', 'calc-sulph', 'silicea'],
    description: {
      en: 'Before any tissue can rebuild, accumulated waste must be cleared. Nat Sulph flushes liver water, Kali Mur dissolves glandular mucus, Calc Sulph drains pus, and Silicea expels foreign micro-debris.',
      hi: 'ऊतकों के पुनर्निर्माण से पूर्व जमा कचरा साफ होना आवश्यक है। नैट सल्फ यकृत जल साफ़ करता है, काली म्यूर कफ घोलता है, कैल्क सल्फ मवाद निकालता है तथा सिलीशिया विदेशी कणों को बाहर करता है।',
      pa: 'ਨਵੇਂ ਸੈੱਲ ਬਣਨ ਤੋਂ ਪਹਿਲਾਂ ਗੰਦਗੀ ਸਾਫ਼ ਹੋਣੀ ਲਾਜ਼ਮੀ ਹੈ। ਨੈਟ ਸਲਫ਼ ਜਿਗਰ ਸਾਫ਼ ਕਰਦਾ ਹੈ, ਕਾਲੀ ਮਿਊਰ ਰੇਸ਼ਾ ਘੋਲਦਾ ਹੈ, ਕੈਲਕ ਸਲਫ਼ ਪੀਕ ਕੱਢਦਾ ਹੈ ਅਤੇ ਸਿਲੀਸ਼ੀਆ ਕੰਡਿਆਂ-ਕਣਾਂ ਨੂੰ ਬਾਹਰ ਕਰਦਾ ਹੈ।',
    },
    holisticNote: {
      en: '“सरब रोग का औखद नाम” — Absolute cellular purity is the true foundational medicine of all healing.',
      hi: '“सरब रोग का औखद नाम” — परम कोशिकीय शुद्धि ही समस्त आरोग्य का सच्चा आधार है।',
      pa: '“ਸਰਬ ਰੋਗ ਕਾ ഔषध ਨਾਮ” — ਸ਼ੁੱਧ ਸੈੱਲ ਸਫ਼ਾਈ ਹੀ ਸਾਰੇ ਰੋਗਾਂ ਦਾ ਅਸਲ ਇਲਾਜ ਹੈ।',
    },
  },
  {
    stageNumber: 2,
    id: 'stage_balance',
    title: {
      en: 'Stage 2 — Osmotic & Acid-Base Equilibrium',
      hi: 'द्वितीय चरण — ऑस्मोटिक एवं अम्ल-क्षार संतुलन',
      pa: 'ਦੂਜਾ ਪੜਾਅ — ਤਰਲ ਅਤੇ ਤੇਜ਼ਾਬ-ਖार ਸੰਤੁਲਨ',
    },
    action: {
      en: 'Balancing sodium/potassium ratios, neutralizing lactic acid, and stabilizing fluid pressure.',
      hi: 'सोडियम-पोटैशियम अनुपात साधना, लैक्टिक अम्ल को बेअसर करना तथा तरल दाब को स्थिर करना।',
      pa: 'ਸੋਡੀਅਮ-ਪੋਟਾਸ਼ੀਅਮ ਅਨੁਪਾਤ ਠੀਕ ਕਰਨਾ, ਤੇਜ਼ਾਬੀਪਣ ਨੂੰ ਕਾਬੂ ਕਰਨਾ ਅਤੇ ਪਾਣੀ ਦਾ ਦਬਾਅ ਸਥਿਰ ਰੱਖਣਾ।',
    },
    saltsInvolved: ['nat-mur', 'nat-phos'],
    description: {
      en: 'Nat Mur ensures every cell receives adequate hydration and osmotic tension, while Nat Phos neutralizes systemic acidity and uric acid crystals.',
      hi: 'नैट म्यूर सुनिश्चित करता है कि प्रत्येक कोशिका को पर्याप्त नमी मिले, तथा नैट फॉस शरीर की अम्लता व यूरिक एसिड को उदासीन करता है।',
      pa: 'ਨੈਟ ਮਿਊਰ ਹਰ ਸੈੱਲ ਨੂੰ ਪੂਰੀ ਨਮੀ ਦਿੰਦਾ ਹੈ, ਜਦਕਿ ਨੈਟ ਫ਼ਾਸ ਤੇਜ਼ਾਬੀਪਣ ਅਤੇ ਯੂਰਿਕ ਐਸਿਡ ਨੂੰ ਖ਼ਤਮ ਕਰਦਾ ਹੈ।',
    },
    holisticNote: {
      en: 'Acidosis is the root of inflammation; restoring alkalinity awakens the body’s innate immunity.',
      hi: 'अम्लता ही सूजन की जड़ है; क्षारियता की बहाली शरीर की अंतर्जात रोग प्रतिरोधक क्षमता जगाती है।',
      pa: 'ਤੇਜ਼ਾਬੀਪਣ ਸੋਜ ਦੀ ਜੜ੍ਹ ਹੈ; ਸਰੀਰ ਵਿੱਚ ਖ਼ਾਰੀਪਣ ਲਿਆਉਣ ਨਾਲ ਰੋਗਾਂ ਨਾਲ ਲੜਨ ਦੀ ਤਾਕਤ ਜਾਗਦੀ ਹੈ।',
    },
  },
  {
    stageNumber: 3,
    id: 'stage_energy',
    title: {
      en: 'Stage 3 — Bio-Electric Energy & Oxygenation',
      hi: 'तृतीय चरण — जैव-विद्युत ऊर्जा एवं ऑक्सीजन संवहन',
      pa: 'ਤੀਜਾ ਪੜਾਅ — ਬਾਇਓ-ਇਲੈਕਟ੍ਰਿਕ ਊਰਜਾ ਅਤੇ ਆਕਸੀਜਨ',
    },
    action: {
      en: 'Charging grey matter neurons with electrical stamina and transporting fresh oxygen to cells.',
      hi: 'मस्तिष्क तंत्रिकाओं को विद्युत् ऊर्जा देना तथा कोशिकाओं तक ताजा ऑक्सीजन पहुंचाना।',
      pa: 'ਦਿਮਾਗ਼ੀ ਨਸਾਂ ਨੂੰ ਬਿਜਲੀ ਵਰਗੀ ਤਾਕਤ ਦੇਣਾ ਅਤੇ ਸੈੱਲਾਂ ਤੱਕ ਤਾਜ਼ਾ ਆਕਸੀਜਨ ਪਹੁੰਚਾਉਣਾ।',
    },
    saltsInvolved: ['kali-phos', 'ferr-phos', 'mag-phos'],
    description: {
      en: 'Kali Phos acts as the neural battery, Ferrum Phos carries iron-bound oxygen molecules across capillary walls, and Mag Phos relieves spasmodic energy blocks.',
      hi: 'काली फॉस स्नायु बैटरी का कार्य करती है, फेरम फॉस केशिकाओं पार ऑक्सीजन पहुंचाती है तथा मैग फॉस ऊर्जा अवरोधों को खोलती है।',
      pa: 'ਕਾਲੀ ਫ਼ਾਸ ਬੈਟਰੀ ਦਾ ਕੰਮ ਕਰਦੀ ਹੈ, ਫ਼ੇਰਮ ਫ਼ਾਸ ਆਕਸੀਜਨ ਲੈ ਕੇ ਜਾਂਦੀ ਹੈ ਅਤੇ ਮੈਗ ਫ਼ਾਸ ਰੁਕਾਵਟਾਂ ਨੂੰ ਹਟਾਉਂਦੀ ਹੈ।',
    },
    holisticNote: {
      en: 'Energy precedes matter; when bio-electricity flows smoothly, fatigue and pain instantly dissolve.',
      hi: 'ऊर्जा पदार्थ से पहले है; जब जैव-विद्युत निर्बाध बहती है, तब थकान और दर्द स्वतः विलीन हो जाते हैं।',
      pa: 'ਊਰਜਾ ਪਦਾਰਥ ਤੋਂ ਪਹਿਲਾਂ ਹੈ; ਜਦੋਂ ਬਾਇਓ-ਇਲੈਕਟ੍ਰਿਸਿਟੀ ਖੁੱਲ੍ਹ ਕੇ ਵਹਿੰਦੀ ਹੈ, ਥਕਾਵਟ ਤੇ ਦਰਦ ਮਿਟ ਜਾਂਦੇ ਹਨ।',
    },
  },
  {
    stageNumber: 4,
    id: 'stage_structure',
    title: {
      en: 'Stage 4 — Structural Regeneration & Growth',
      hi: 'चतुर्थ चरण — संरचनात्मक पुनर्निर्माण एवं संवर्धन',
      pa: 'ਚੌਥਾ ਪੜਾਅ — ਢਾਂਚਾਗਤ ਮੁਰੰਮਤ ਅਤੇ ਵਿਕਾਸ',
    },
    action: {
      en: 'Rebuilding bone matrix, hardening tooth enamel, and restoring soft tissue elasticity.',
      hi: 'अस्थि ढांचे का पुनर्निर्माण, दाँत के एनामेल को कड़ा करना तथा कोमल ऊतक लचीलापन बहाल करना।',
      pa: 'ਹੱਡੀਆਂ ਦੇ ਢਾਂਚੇ ਦੀ ਮੁਰੰਮਤ, ਦੰਦਾਂ ਦੀ ਮਜ਼ਬੂਤੀ ਅਤੇ ਨਸਾਂ ਦੀ ਲਚਕ ਬਹਾਲ ਕਰਨਾ।',
    },
    saltsInvolved: ['calc-phos', 'calc-fluor'],
    description: {
      en: 'Calc Phos deposits calcium phosphate crystals into osteoblast matrices, while Calc Fluor restores elastic collagen resilience to ligaments and vein walls.',
      hi: 'कैल्क फॉस अस्थि कोशिकाओं में कैल्शियम फास्फेट जमा करता है, जबकि कैल्क फ्लोर स्नायुओं व नसों में लचीलापन लौटाता है।',
      pa: 'ਕੈਲਕ ਫ਼ਾਸ ਹੱਡੀਆਂ ਵਿੱਚ ਕੈਲਸ਼ੀਅਮ ਜਮ੍ਹਾਂ ਕਰਦਾ ਹੈ, ਜਦਕਿ ਕੈਲਕ ਫ਼ਲੋਰ ਪੱਠਿਆਂ ਅਤੇ ਨਾੜੀਆਂ ਵਿੱਚ ਲਚਕ ਲਿਆਉਂਦਾ ਹੈ।',
    },
    holisticNote: {
      en: 'Complete structural integrity ensures longevity, upright posture, and graceful aging.',
      hi: 'पूर्ण संरचनात्मक सुदृढ़ता दीर्घायु, सीधी रीढ़ की हड्डी एवं स्वस्थ वृद्धावस्था सुनिश्चित करती है।',
      pa: 'ਸਰੀਰਕ ਮਜ਼ਬੂਤੀ ਲੰਬੀ ਉਮਰ, ਸਿੱਧੀ ਰੀੜ੍ਹ ਦੀ ਹੱਡੀ ਅਤੇ ਤੰਦਰੁਸਤ ਬੁਢਾਪਾ ਯਕੀਨੀ ਬਣਾਉਂਦੀ ਹੈ।',
    },
  },
];

// -------------------------------------------------------------
// 3. 5-STEP CLINICAL DECISION TREE & COLOR CODE
// -------------------------------------------------------------
export const CLINICAL_DECISION_QUESTIONS: ClinicalDecisionQuestion[] = [
  {
    step: 1,
    question: {
      en: 'What is the primary nature of the acute onset or pain?',
      hi: 'गर्म/तीव्र शुरुआत अथवा दर्द की मुख्य प्रकृति क्या है?',
      pa: 'ਤੇਜ਼ ਸ਼ੁਰੂਆਤ ਜਾਂ ਦਰਦ ਦੀ ਮੁੱਖ ਪ੍ਰਕਿਰਤੀ ਕੀ ਹੈ?',
    },
    options: [
      {
        label: { en: 'Sudden fever, redness, heat, throbbing pain', hi: 'अचानक बुखार, लाली, गर्मी, धड़कता हुआ दर्द', pa: 'ਅਚਾਨਕ ਬੁਖ਼ਾਰ, ਲਾਲੀ, ਗਰਮੀ, ਧੜਕਦਾ ਦਰद' },
        recommendedSaltId: 'ferr-phos',
        potency: '6X',
        rationale: { en: 'First stage inflammation & arterial congestion.', hi: 'प्रथम चरण की सूजन तथा रक्त संकुलन।', pa: 'ਪਹਿਲੇ ਪੜਾਅ ਦੀ ਸੋਜ ਅਤੇ ਖ਼ੂਨ ਦਾ ਦੌਰਾ।' },
      },
      {
        label: { en: 'Sharp, shooting, spasmodic cramps relieved by warmth', hi: 'तीव्र, चुभने वाली, मरोड़दार ऐंठन जो गर्माहट से घटे', pa: 'ਤੇਜ਼, ਚੁਭਵੀਂ, ਮਰੋੜ ਵਾਲੀ ਕੜਵੱਲ ਜੋ ਗਰਮੀ ਨਾਲ ਘਟੇ' },
        recommendedSaltId: 'mag-phos',
        potency: '6X',
        rationale: { en: 'Motor nerve spasm & smooth muscle colic.', hi: 'मोटर नसों की ऐंठन तथा आंतों का शूल।', pa: 'ਨਸਾਂ ਦੀ ਖਿੱਚ ਅਤੇ ਪੇਟ ਦਾ ਦਰद।' },
      },
      {
        label: { en: 'Chronic sluggishness, swelling, or poor bone density', hi: 'दीर्घकालिक सुस्ती, सूजन अथवा कमजोर हड्डियां', pa: 'ਪੁਰਾਣੀ ਸੁਸਤੀ, ਸੋਜ ਜਾਂ ਕਮਜ਼ੋਰ ਹੱਡੀਆਂ' },
        recommendedSaltId: 'calc-phos',
        potency: '6X',
        rationale: { en: 'Nutritional assimilation & skeletal matrix support.', hi: 'पोषण अवशोषण तथा अस्थि ढांचा सहयोग।', pa: 'ਪੋਸ਼ਣ ਜਜ਼ਬ ਕਰਨਾ ਅਤੇ ਹੱਡੀਆਂ ਦੀ ਤਾਕਤ।' },
      },
    ],
  },
  {
    step: 2,
    question: {
      en: 'What is the color and consistency of any discharge or coating?',
      hi: 'किसी भी स्राव अथवा लेप (परत) का रंग व गाढ़ापन कैसा है?',
      pa: 'ਕਿਸੇ ਵੀ ਰੇਸ਼ੇ ਜਾਂ ਪਰਤ ਦਾ ਰੰਗ ਤੇ ਗਾੜ੍ਹਾਪਣ ਕਿਹੋ ਜਿਹਾ ਹੈ?',
    },
    options: [
      {
        label: { en: 'Thick white / grey coating or white milky discharges', hi: 'गाड़ी सफेद / स्लेटी परत अथवा सफेद दूधिया स्राव', pa: 'ਗਾੜ੍ਹੀ ਚਿੱਟੀ / ਸਲੇਟੀ ਪਰਤ ਜਾਂ ਚਿੱਟਾ ਦੁੱਧ ਵਰਗਾ ਪਾਣੀ' },
        recommendedSaltId: 'kali-mur',
        potency: '6X',
        rationale: { en: 'Fibrinous exudate & second stage catarrh.', hi: 'तंतुमय स्राव तथा द्वितीय चरण का कफ।', pa: 'ਰੇਸ਼ੇਦਾਰ ਗੰਦਗੀ ਅਤੇ ਦੂਜੇ ਪੜਾਅ ਦਾ ਰੇਸ਼ਾ।' },
      },
      {
        label: { en: 'Yellowish-green, bland discharges or wandering pains', hi: 'पीलापन लिए हरे स्राव अथवा घूमने वाले दर्द', pa: 'ਪੀਲਾਪਣ ਵਾਲਾ ਹਰਾ ਰੇਸ਼ਾ ਜਾਂ ਬਦਲਦੇ ਦਰਦ' },
        recommendedSaltId: 'kali-sulph',
        potency: '6X',
        rationale: { en: 'Sub-acute epithelial desquamation & sulphur affinity.', hi: 'उप-तीव्र त्वचा छिलना व गंधक प्रभाव।', pa: 'ਚਮੜੀ ਦੀ ਉਪਰਲੀ ਪਰਤ ਅਤੇ ਗੰਧਕ ਪ੍ਰਭਾਵ।' },
      },
      {
        label: { en: 'Thick yellow pus, boils discharging yellow matter', hi: 'गाढ़ा पीला मवाद, फोड़े जिससे पीला द्रव बहे', pa: 'ਗਾੜ੍ਹੀ ਪੀਕ, ਫੋੜੇ ਜਿਨ੍ਹਾਂ ਵਿੱਚੋਂ ਪੀਲਾ ਪਾਣੀ ਨਿਕਲੇ' },
        recommendedSaltId: 'calc-sulph',
        potency: '6X',
        rationale: { en: 'Suppuration drainage & epithelial cleansing.', hi: 'मवाद निकासी व उपकला शुद्धि।', pa: 'ਪੀਕ ਨਿਕਲਣੀ ਅਤੇ ਚਮੜੀ ਦੀ ਸਫ਼ਾਈ।' },
      },
    ],
  },
  {
    step: 3,
    question: {
      en: 'What is the mental and emotional state of the individual?',
      hi: 'व्यक्ति की मानसिक एवं भावनात्मक स्थिति कैसी है?',
      pa: 'ਵਿਅਕਤੀ ਦੀ ਮਾਨਸਿਕ ਅਤੇ ਭਾਵਨਾਤਮਕ ਅਵਸਥਾ ਕਿਹੋ ਜਿਹੀ ਹੈ?',
    },
    options: [
      {
        label: { en: 'Mental exhaustion, brain fog, nervous anxiety, exam stress', hi: 'मानसिक थकावट, दिमाग की धुंध, चिंता, परीक्षा तनाव', pa: 'ਦਿਮਾਗੀ ਥਕਾਵਟ, ਫ਼ਿਕਰ, ਪ੍ਰੀਖਿਆ ਦਾ ਤਣਾਅ' },
        recommendedSaltId: 'kali-phos',
        potency: '6X',
        rationale: { en: 'Nerve battery depletion & gray matter fatigue.', hi: 'स्नायु बैटरी क्षीणता व धूसर द्रव्य थकान।', pa: 'ਨਸਾਂ ਦੀ ਕਮਜ਼ੋਰੀ ਅਤੇ ਦਿਮਾਗ਼ ਦੀ ਥਕਾਵਟ।' },
      },
      {
        label: { en: 'Grief, sadness, tearfulness, craving salt, watery eyes', hi: 'शोक, उदासी, रोना, नमकीन की लालसा, पानी वाले नेत्र', pa: 'ਦੁੱਖ, ਉਦਾਸੀ, ਰੋਣਾ, ਨਮਕ ਦੀ ਤਲਬ, ਪਾਣੀ ਭਰੀਆਂ ਅੱਖਾਂ' },
        recommendedSaltId: 'nat-mur',
        potency: '6X',
        rationale: { en: 'Cellular osmotic water imbalance & emotional grief.', hi: 'कोशिकीय जल असंतुलन व मानसिक शोक।', pa: 'ਸੈੱਲਾਂ ਵਿੱਚ ਪਾਣੀ ਦਾ ਅਸੰਤੁਲਨ ਅਤੇ ਮਾਨਸਿਕ ਦੁੱਖ।' },
      },
    ],
  },
  {
    step: 4,
    question: {
      en: 'Are there any digestive acidity or sluggish elimination signs?',
      hi: 'क्या पाचन में अम्लता अथवा सुस्त मल विसर्जन के लक्षण हैं?',
      pa: 'ਕੀ ਹਾਜ਼ਮੇ ਵਿੱਚ ਤੇਜ਼ਾਬੀਪਣ ਜਾਂ ਪੇਟ ਸਾਫ਼ ਨਾ ਹੋਣ ਦੇ ਲੱਛਣ ਹਨ?',
    },
    options: [
      {
        label: { en: 'Sour burps, yellow tongue root, heartburn, sweet cravings', hi: 'खट्टी डकारें, जीभ के पीछे पीली परत, सीने में जलन', pa: 'ਖੱਟੇ ਡਕਾਰ, ਜੀਭ ਪਿੱਛੇ ਪੀਲੀ ਪਰਤ, ਛਾਤੀ ਦੀ ਜਲਣ' },
        recommendedSaltId: 'nat-phos',
        potency: '6X',
        rationale: { en: 'Lactic acid neutralizer & bile regulator.', hi: 'लैक्टिक अम्ल नाशक व पित्त नियंत्रक।', pa: 'ਤੇਜ਼ਾਬ ਖ਼ਤਮ ਕਰਨ ਵਾਲਾ ਅਤੇ ਪਿੱਤ ਕਾਬੂ।' },
      },
      {
        label: { en: 'Bitter morning mouth, greenish coat, damp weather aggravation', hi: 'सुबह कड़वा मुंह, हरी-पीली परत, नमी में रोग बढ़ना', pa: 'ਸਵੇਰੇ ਕੌੜਾ ਮੂੰਹ, ਹਰੀ ਪਰਤ, ਸਿੱਲ੍ਹੇ ਮੌਸਮ ਵਿੱਚ ਤਕਲੀਫ਼' },
        recommendedSaltId: 'nat-sulph',
        potency: '6X',
        rationale: { en: 'Hepatic fluid elimination & hydrogenoid constitution.', hi: 'यकृत जल निष्कासन व हाइड्रोजनॉयड प्रकृति।', pa: 'ਜਿਗਰ ਦਾ ਪਾਣੀ ਨਿਕਾਸ ਅਤੇ ਸਿੱਲ੍ਹ ਪ੍ਰਭਾਵ।' },
      },
    ],
  },
  {
    step: 5,
    question: {
      en: 'Are there chronic structural weaknesses, cracks, or slow recovery?',
      hi: 'क्या पुरानी संरचनात्मक कमजोरी, दरारें अथवा धीमी रिकवरी है?',
      pa: 'ਕੀ ਪੁਰਾਣੀ ਢਾਂਚਾਗਤ ਕਮਜ਼ੋਰੀ, ਤਰੇੜਾਂ ਜਾਂ ਹੌਲੀ ਠੀਕ ਹੋਣਾ ਹੈ?',
    },
    options: [
      {
        label: { en: 'Varicose veins, bone spurs, tissue laxity, skin cracks', hi: 'उभरी नसें, हड्डी बढ़ना, ऊतक ढीलापन, त्वचा दरारें', pa: 'ਫੁੱਲੀਆਂ ਨਾੜਾਂ, ਹੱਡੀ ਵਧਣਾ, ਨਸਾਂ ਦੀ ਢਿੱਲ, ਚਮੜੀ ਤਰੇੜਾਂ' },
        recommendedSaltId: 'calc-fluor',
        potency: '6X',
        rationale: { en: 'Elastic fiber tonic & connective tissue firmness.', hi: 'लचीला तंतु टॉनिक व संयोजी ऊतक दृढ़ता।', pa: 'ਲਚਕੀਲੇ ਟਿਸ਼ੂ ਤਾਕਤ ਅਤੇ ਸਰੀਰਕ ਮਜ਼ਬੂਤੀ।' },
      },
      {
        label: { en: 'Splinters, stubborn boils, foot sweat, sluggish immunity', hi: 'कांटा चुभना, जिद्दी फोड़े, पैरों का पसीना, धीमी रोग प्रतिरोधक क्षमता', pa: 'ਕੰਡਾ ਚੁੱਭਣਾ, ਜ਼ਿੱਦੀ ਫੋੜੇ, ਪੈਰਾਂ ਦਾ ਪਸੀਨਾ, ਕਮਜ਼ੋਰ ਰੱਖਿਆ ਪ੍ਰਣਾਲੀ' },
        recommendedSaltId: 'silicea',
        potency: '6X',
        rationale: { en: 'Fibrous connective tissue maturation & foreign body expulsion.', hi: 'तंतुमय संयोजी ऊतक परिपक्वता व बाहरी कण निष्कासन।', pa: 'ਰੇਸ਼ੇਦਾਰ ਟਿਸ਼ੂ ਪੱਕਣਾ ਅਤੇ ਵਿਦੇਸ਼ੀ ਕਣਾਂ ਦਾ ਨਿਕਾਸ।' },
      },
    ],
  },
];

export const MUCUS_COLOR_GUIDE = [
  {
    colorName: { en: 'Clear / Watery', hi: 'स्वच्छ / जलीय', pa: 'ਸਾਫ਼ / ਪਾਣੀ ਵਰਗਾ' },
    saltId: 'nat-mur',
    meaning: { en: 'Cellular water distribution imbalance (Nat Mur).', hi: 'कोशिकीय जल वितरण असंतुलन (नैट म्यूर)।', pa: 'ਸੈੱਲਾਂ ਵਿੱਚ ਪਾਣੀ ਦਾ ਅਸੰਤੁਲਨ (ਨੈਟ ਮਿਊਰ)।' },
  },
  {
    colorName: { en: 'White / Milky', hi: 'सफेद / मलाईदार', pa: 'ਚਿੱਟਾ / ਮਲਾਈ ਵਰਗਾ' },
    saltId: 'kali-mur',
    meaning: { en: 'Second stage fibrinous catarrh / mucous congestion (Kali Mur).', hi: 'द्वितीय चरण का तंतुमय कफ / श्लैष्मिक संकुलन (काली म्यूर)।', pa: 'ਦੂਜੇ ਪੜਾਅ ਦਾ ਰੇਸ਼ਾ / ਸੋਜ (ਕਾਲੀ ਮਿਊਰ)।' },
  },
  {
    colorName: { en: 'Yellowish / Greenish', hi: 'पीलापन लिए हरा', pa: 'ਪੀਲਾਪਣ ਲਈ ਹਰਾ' },
    saltId: 'kali-sulph',
    meaning: { en: 'Sub-acute desquamation & epidermal sloughing (Kali Sulph).', hi: 'उप-तीव्र त्वचा छिलना व श्लैष्मिक स्राव (काली सल्फ)।', pa: 'ਚਮੜੀ ਦੀ ਉਪਰਲੀ ਪਰਤ ਅਤੇ ਰੇਸ਼ਾ (ਕਾਲੀ ਸਲਫ਼)।' },
  },
  {
    colorName: { en: 'Thick Yellow / Pus', hi: 'गाढ़ा पीला / मवाद', pa: 'ਗਾੜ੍ਹੀ ਪੀਕ / ਪੀਲਾ ਰੇਸ਼ਾ' },
    saltId: 'calc-sulph',
    meaning: { en: 'Suppurative stage requiring pus drainage (Calc Sulph).', hi: 'मवाद निकासी आवश्यक अवस्था (कैल्क सल्फ)।', pa: 'ਪੀਕ ਨਿਕਲਣ ਵਾਲੀ ਅਵਸਥਾ (ਕੈਲਕ ਸਲਫ਼)।' },
  },
];

export const THREE_RECALL_FORMULAS_GUIDE = [
  {
     groupName: { en: 'The 3 Calcareas (Limestone Group)', hi: '३ कैल्केरिया (चूना वर्ग)', pa: '੩ ਕੈਲਕੇਰੀਆ (ਚੂਨਾ ਵਰਗ)' },
     salts: ['calc-fluor', 'calc-phos', 'calc-sulph'],
     summary: { en: 'Elasticity, Bone Growth, Pus Drainage', hi: 'लचीलापन, अस्थि वृद्धि, मवाद शुद्धि', pa: 'ਲਚਕ, ਹੱਡੀਆਂ ਦਾ ਵਾਧਾ, ਪੀਕ ਸਫ਼ਾਈ' },
  },
  {
     groupName: { en: 'The 3 Kalis (Potash Group)', hi: '३ काली (पोटाश वर्ग)', pa: '੩ ਕਾਲੀ (ਪੋਟਾਸ਼ ਵਰਗ)' },
     salts: ['kali-mur', 'kali-phos', 'kali-sulph'],
     summary: { en: 'Mucus, Nerve Energy, Skin Exudates', hi: 'श्लेष्मा, स्नायु ऊर्जा, त्वचा स्राव', pa: 'ਰੇਸ਼ਾ, ਨਸਾਂ ਦੀ ਤਾਕਤ, ਚਮੜੀ ਤੱਤ' },
  },
  {
     groupName: { en: 'The 3 Nats (Sodium Group)', hi: '३ नैट्रम (सोडियम वर्ग)', pa: '੩ ਨੈਟ੍ਰਮ (ਸੋਡੀਅਮ ਵਰਗ)' },
     salts: ['nat-mur', 'nat-phos', 'nat-sulph'],
     summary: { en: 'Water Balance, Acidity, Liver Bile', hi: 'जल संतुलन, अम्लता, यकृत पित्त', pa: 'ਪਾਣੀ ਸੰਤੁਲਨ, ਤੇਜ਼ਾਬੀਪਣ, ਜਿਗਰ ਪਿੱਤ' },
  },
  {
     groupName: { en: 'The 3 Specials (Ferr, Mag, Silicea)', hi: '३ विशिष्ट (फेरम, मैग, सिलीशिया)', pa: '੩ ਖ਼ਾਸ (ਫ਼ੇਰਮ, ਮੈਗ, ਸਿਲੀਸ਼ੀਆ)' },
     salts: ['ferr-phos', 'mag-phos', 'silicea'],
     summary: { en: 'Oxygen/Fever, Spasms, Connective Hardness', hi: 'ऑक्सीजन/बुखार, ऐंठन, संयोजी दृढ़ता', pa: 'ਆਕਸੀਜਨ/ਬੁਖ਼ਾਰ, ਕੜਵੱਲ, ਸਖ਼ਤੀ' },
  },
];

export const TEN_GOLDEN_RULES_GUIDE = [
  {
    ruleNumber: 1,
    title: { en: 'Trituration & Potency', hi: 'ट्रिट्यूरेशन एवं शक्ति', pa: 'ਟ੍ਰਿਟਿਊਰੇਸ਼ਨ ਅਤੇ ਸ਼ਕਤੀ' },
    desc: {
      en: 'Always use 6X potency for standard biochemical equilibrium; 3X for dense structural tissue; 12X for sensitive constitutional states.',
      hi: 'मानक संतुलन हेतु हमेशा ६एक्स शक्ति लें; सघन संरचना हेतु ३एक्स; संवेदनशील प्रकृति हेतु १२एक्स।',
      pa: 'ਮਿਆਰੀ ਸੰਤੁਲਨ ਲਈ ਹਮੇਸ਼ਾ ੬ਐਕਸ ਸ਼ਕਤੀ ਵਰਤੋ; ਸਖ਼ਤ ਹੱਡੀਆਂ ਲਈ ੩ਐਕਸ; ਸੰਵੇਦਨਸ਼ੀਲ ਅਵਸਥਾ ਲਈ ੧੨ਐਕਸ।',
    },
  },
  {
    ruleNumber: 2,
    title: { en: 'Warm Water Dissolution', hi: 'गुनगुने जल में घुलन', pa: 'ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲਣਾ' },
    desc: {
      en: 'Dissolving tablets in a sip of warm water accelerates sublingual mucosal absorption directly into the bloodstream.',
      hi: 'गुनगुने पानी में गोलियां घोलकर लेने से श्लैष्मिक अवशोषण तीव्र गति से सीधे रक्त में होता है।',
      pa: 'ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਗੋਲੀਆਂ ਘੋਲ ਕੇ ਲੈਣ ਨਾਲ ਖ਼ੂਨ ਵਿੱਚ ਜਜ਼ਬ ਹੋਣ ਦੀ ਰਫ਼ਤਾਰ ਤੇਜ਼ ਹੋ ਜਾਂਦੀ ਹੈ।',
    },
  },
  {
    ruleNumber: 3,
    title: { en: 'Hot Water Sipping for Acute Pain', hi: 'तीव्र शूल में गर्म जल घूंट', pa: 'ਤੇਜ਼ ਦਰਦ ਵਿੱਚ ਗਰਮ ਪਾਣੀ' },
    desc: {
      en: 'For spasmodic colic or neuralgia (Mag Phos), dissolve 4 tablets in half cup boiling water and sip as hot as comfortable.',
      hi: 'तीव्र मरोड़ या शूल (मैग फॉस) में ४ गोलियां आधे कप उबलते पानी में घोलकर गरमा-गरम घूंट लें।',
      pa: 'ਤੇਜ਼ ਦਰਦ (ਮੈਗ ਫ਼ਾਸ) ਵਿੱਚ ੪ ਗੋਲੀਆਂ ਅੱਧੇ ਕੱਪ ਉਬਲਦੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਗਰਮ-ਗਰਮ ਪੀਓ।',
    },
  },
  {
    ruleNumber: 4,
    title: { en: 'Frequent Dosing in Acute Crises', hi: 'तीव्र अवस्था में बारंबार खुराक', pa: 'ਤੇਜ਼ ਰੋਗ ਵਿੱਚ ਵਾਰ-ਵਾਰ ਖੁਰਾਕ' },
    desc: {
      en: 'In acute fevers, pains, or injuries (Ferr Phos, Mag Phos), repeat a dose every 10 to 15 minutes until relief begins.',
      hi: 'तीव्र बुखार या चोट (फेरम फॉस, मैग फॉस) में हर १० से १५ मिनट पर खुराक दोहराएं जब तक राहत न मिले।',
      pa: 'ਤੇਜ਼ ਬੁਖ਼ਾਰ ਜਾਂ ਸੱਟ (ਫ਼ੇਰਮ ਫ਼ਾਸ, ਮੈਗ ਫ਼ਾਸ) ਵਿੱਚ ਹਰ ੧੦ ਤੋਂ ੧੫ ਮਿੰਟ ਬਾਅਦ ਖੁਰਾਕ ਦਿਓ ਜਦੋਂ ਤੱਕ ਆਰਾਮ ਨਾ ਆਵੇ।',
    },
  },
  {
    ruleNumber: 5,
    title: { en: 'No Interference from Strong Odors', hi: 'तीव्र गंध से परहेज', pa: 'ਤੇਜ਼ ਖ਼ੁਸ਼ਬੂ ਤੋਂ ਪਰਹੇਜ਼' },
    desc: {
      en: 'Keep cell salt tablets away from raw camphor, garlic, strong perfumes, and menthol to preserve their fine mineral vibration.',
      hi: 'खनिज लवणों की सूक्ष्म कंपन रक्षा हेतु इन्हें कपूर, लहसुन, तेज इत्र व मेंथॉल से दूर रखें।',
      pa: 'ਲੂਣਾਂ ਦੀ ਸ਼ੁੱਧਤਾ ਬਰਕਰਾਰ ਰੱਖਣ ਲਈ ਇਨ੍ਹਾਂ ਨੂੰ ਕਪੂਰ, ਲਸਣ ਅਤੇ ਤੇਜ਼ ਅਤਰ ਤੋਂ ਦੂਰ ਰੱਖੋ।',
    },
  },
  {
    ruleNumber: 6,
    title: { en: 'Biochemic Combination Synergy', hi: 'बायो-कॉम्बिनेशन संयोजन तालमेल', pa: 'ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ਤਾਲਮੇਲ' },
    desc: {
      en: 'Pre-formulated BC 1–28 master combinations blend multi-salt synergies for complex conditions like anemia, asthma, or rheumatism.',
      hi: 'पूर्व-निर्मित BC 1–28 महा-योग रक्ताल्पता, दमा अथवा गठिया जैसी जटिल स्थितियों में बहु-लवण तालमेल देते हैं।',
      pa: 'ਪਹਿਲਾਂ ਤੋਂ ਤਿਆਰ BC 1–28 ਫਾਰਮੂਲੇ ਅਨੀਮੀਆ, ਦਮੇ ਜਾਂ ਗਠੀਏ ਵਰਗੀਆਂ ਮੁਸ਼ਕਲ ਬਿਮਾਰੀਆਂ ਵਿੱਚ ਬਹੁਤ ਲਾਹੇਵੰਦ ਹਨ।',
    },
  },
  {
    ruleNumber: 7,
    title: { en: 'Tissue Salt Alternation', hi: 'लवण परिवर्तन व क्रम', pa: 'ਲੂਣ ਬਦਲ ਕੇ ਦੇਣਾ' },
    desc: {
      en: 'When two remedies both match indications (e.g. Ferr Phos for fever + Kali Mur for swelling), alternate them every hour.',
      hi: 'जब दो लवण लक्षण मिलाते हों (जैसे बुखार में फेरम फॉस + सूजन में काली म्यूर), तो उन्हें एक-एक घंटे पर बदल कर दें।',
      pa: 'ਜਦੋਂ ਦੋ ਲੂਣ ਮੇਲ ਖਾਂਦੇ ਹੋਣ (ਜਿਵੇਂ ਬੁਖ਼ਾਰ ਵਿੱਚ ਫ਼ੇਰਮ ਫ਼ਾਸ + ਸੋਜ ਵਿੱਚ ਕਾਲੀ ਮਿਊਰ), ਤਾਂ ਉਨ੍ਹਾਂ ਨੂੰ ਵਾਰੋ-ਵਾਰੀ ਦਿਓ।',
    },
  },
  {
    ruleNumber: 8,
    title: { en: 'Biochemical Complementarity', hi: 'जैविक पूरकता सिद्धांत', pa: 'ਜੈਵਿਕ ਪੂਰਕ ਸਿਧਾਂਤ' },
    desc: {
      en: 'Cell salts work in harmony with body chemistry; they do not suppress symptoms but supply missing organic cell food.',
      hi: 'ऊतक लवण शरीर की रसायन विद्या के साथ कार्य करते हैं; वे लक्षणों को दबाते नहीं बल्कि अभाव की पूर्ति करते हैं।',
      pa: 'ਟਿਸ਼ੂ ਲੂਣ ਸਰੀਰ ਦੇ ਰਸਾਇਣ ਨਾਲ ਕੰਮ ਕਰਦੇ ਹਨ; ਇਹ ਲੱਛਣ ਦਬਾਉਂਦੇ ਨਹੀਂ ਸਗੋਂ ਕਮੀ ਪੂਰੀ ਕਰਦੇ ਹਨ।',
    },
  },
  {
    ruleNumber: 9,
    title: { en: 'Safe for All Ages (Infants to Seniors)', hi: 'सभी आयु वर्ग हेतु पूर्ण सुरक्षित', pa: 'ਸਾਰੇ ਉਮਰ ਵਰਗਾਂ ਲਈ ਪੂਰੀ ਤਰ੍ਹਾਂ ਸੁਰੱਖਿਅਤ' },
    desc: {
      en: 'Lactose-based triturated cell salts are completely non-toxic, safe for newborns (dissolved), pregnant women, and elderly patients.',
      hi: 'लैक्टोज आधारित ट्रिट्यूरेटेड लवण पूर्णतया विषहीन हैं, जो नवजात (घोलकर), गर्भवती व वृद्धों हेतु सुरक्षित हैं।',
      pa: 'ਲੈਕਟੋਜ਼ ਆਧਾਰਿਤ ਲੂਣ ਪੂਰੀ ਤਰ੍ਹਾਂ ਨੁਕਸਾਨ ਰਹਿਤ ਹਨ, ਜੋ ਨਵਜੰਮੇ ਬੱਚਿਆਂ, ਗਰਭਵਤੀਆਂ ਤੇ ਬਜ਼ੁਰਗਾਂ ਲਈ ਸੁਰੱਖਿਅਤ ਹਨ।',
    },
  },
  {
    ruleNumber: 10,
    title: { en: 'Integrative Medical Respect', hi: 'चिकित्सीय अनुशासन व सम्मान', pa: 'ਡਾਕਟਰੀ ਅਨੁਸ਼ਾਸਨ ਤੇ ਸਤਿਕਾਰ' },
    desc: {
      en: 'Biochemic remedies serve as sublime foundational support and educational guides; never stop prescribed emergency or surgical care.',
      hi: 'बायोकेमिक औषधियां उत्तम आधारभूत सहयोग व ज्ञान मार्ग हैं; कभी भी आपातकालीन या शल्य चिकित्सा बंद न करें।',
      pa: 'ਜੈਵਿਕ ਦਵਾਈਆਂ ਸ਼ਾਨਦਾਰ ਸਹਿਯੋਗ ਹਨ; ਕਦੇ ਵੀ ਐਮਰਜੈਂਸੀ ਜਾਂ ਆਪ੍ਰੇਸ਼ਨ ਵਾਲੀ ਡਾਕਟਰੀ ਦੇਖਭਾਲ ਬੰਦ ਨਾ ਕਰੋ।',
    },
  },
];

// -------------------------------------------------------------
// 4. 13 ESSENTIAL MINERAL SALTS (12 Tissue Salts + Gold Bi-Chloride)
// -------------------------------------------------------------
export const THIRTEEN_MINERAL_SALTS: EssentialMineralItem[] = [
  {
    id: 'calc-fluor',
    number: 1,
    name: { en: 'Calcarea Fluorica', hi: 'कैल्केरिया फ्लोरिका', pa: 'ਕੈਲਕੇਰੀਆ ਫ਼ਲੋਰਿਕਾ' },
    latinName: 'Calcium Fluoratum (CaF2)',
    chemicalFormula: 'CaF2',
    category: 'tissue_salt',
    naturalFoodSources: {
      en: 'Sprouted whole rye, brown lentils, unpeeled organic apples, bone broth, egg yolk.',
      hi: 'अंकुरित राई, भूरी मसूर, छिलके सहित सेब, हड्डी का सूप, अंडे की जर्दी।',
      pa: 'ਉਗਿਆ ਰਾਇਆ, ਸਾਬਤ ਮਸੂਰ, ਛਿਲਕੇ ਸਮੇਤ ਸੇਬ, ਹੱਡੀਆਂ ਦਾ ਸੂਪ, ਅੰਡੇ ਦੀ ਜ਼ਰਦੀ।',
    },
    primaryAffinity: {
      en: 'Elastic fiber tissue, tooth enamel, vein walls, bone periosteum.',
      hi: 'लचीले तंतु ऊतक, दांत का एनामेल, शिरा भित्ति, अस्थि आवरण।',
      pa: 'ਲਚਕੀਲੇ ਟਿਸ਼ੂ, ਦੰਦਾਂ ਦੀ ਮੀਨਾਕਾਰੀ, ਨਾੜੀਆਂ ਦੀ ਦੀਵਾਰ, ਹੱਡੀ ਦੀ ਪਰਤ।',
    },
    potencyRecommendation: { en: '6X standard; 3X for hard bone spurs.', hi: '६एक्स मानक; ३एक्स कठोर हड्डी बढ़ाने हेतु।', pa: '੬ਐਕਸ ਮਿਆਰੀ; ੩ਐਕਸ ਸਖ਼ਤ ਹੱਡੀਆਂ ਲਈ।' },
    supportiveHerb: { en: 'Gotu Kola & Ashwagandha', hi: 'ब्राम्ही एवं अश्वगंधा', pa: 'ਬ੍ਰਾਹਮੀ ਅਤੇ ਅਸ਼ਵਗੰਧਾ' },
  },
  {
    id: 'calc-phos',
    number: 2,
    name: { en: 'Calcarea Phosphorica', hi: 'कैल्केरिया फॉस्फोरिका', pa: 'ਕੈਲਕੇਰੀਆ ਫ਼ਾਸਫ਼ੋਰਿਕᱟ' },
    latinName: 'Calcium Phosphoricum (Ca3(PO4)2)',
    chemicalFormula: 'Ca3(PO4)2',
    category: 'tissue_salt',
    naturalFoodSources: {
      en: 'Sesame seeds (til), almonds, organic curd, spinach, ragi, green leafy vegetables.',
      hi: 'तिल, बादाम, दही, पालक, रागी, हरी पत्तेदार सब्जियां।',
      pa: 'ਤਿਲ, ਬਦਾਮ, ਦਹੀਂ, ਪਾਲਕ, ਰਾਗੀ, ਹਰੀਆਂ ਪੱਤੇਦਾਰ ਸਬਜ਼ੀਆਂ।',
    },
    primaryAffinity: {
      en: 'Bones, teeth, gastric digestion, cellular rebuilding matrix.',
      hi: 'अस्थि, दांत, जठर पाचन, कोशिकीय पुननिर्माण ढांचा।',
      pa: 'ਹੱਡੀਆਂ, ਦੰਦ, ਪੇਟ ਦਾ ਹਾਜ਼ਮਾ, ਸੈੱਲ ਮੁਰੰਮਤ ਆਧਾਰ।',
    },
    potencyRecommendation: { en: '6X standard; 12X for growing children.', hi: '६एक्स मानक; १२एक्स बढ़ते बच्चों हेतु।', pa: '੬ਐਕਸ ਮਿਆਰੀ; ੧੨ਐਕਸ ਵਧਦੇ ਬੱਚਿਆਂ ਲਈ।' },
    supportiveHerb: { en: 'Shatavari & Arjuna', hi: 'शतावरी एवं अर्जुन छाल', pa: 'ਸ਼ਤਾਵਰੀ ਅਤੇ ਅਰਜੁਨ ਛਾਲ' },
  },
  {
    id: 'calc-sulph',
    number: 3,
    name: { en: 'Calcarea Sulphurica', hi: 'कैल्केरिया सल्फ्यूरिकम', pa: 'ਕੈਲਕੇਰੀਆ ਸਲਫ਼ਿਊਰਿਕਮ' },
    latinName: 'Calcium Sulphuricum (CaSO4)',
    chemicalFormula: 'CaSO4',
    category: 'tissue_salt',
    naturalFoodSources: {
      en: 'Garlic, onions, watercress, radishes, cauliflower, unpolished brown rice.',
      hi: 'लहसुन, प्याज, जलकुंभी, मूली, फूलगोभी, बिना पॉलिश भूरा चावल।',
      pa: 'ਲਸਣ, ਪਿਆਜ਼, ਮੂਲੀ, ਫੁੱਲ ਗੋਭੀ, ਬਿਨਾਂ ਪਾਲਿਸ਼ ਚੌਲ।',
    },
    primaryAffinity: {
      en: 'Connective tissue cleansing, blood purification, skin abscesses.',
      hi: 'संयोजी ऊतक शुद्धि, रक्त शोधन, त्वचा के फोड़े-फुंसी।',
      pa: 'ਟਿਸ਼ੂ ਸਫ਼ਾਈ, ਖ਼ੂਨ ਦੀ ਸ਼ੁੱਧੀ, ਚਮੜੀ ਦੇ ਫੋੜੇ।',
    },
    potencyRecommendation: { en: '6X standard for skin eruptions.', hi: 'चर्म विकारों हेतु ६एक्स मानक।', pa: 'ਚਮੜੀ ਰੋਗਾਂ ਲਈ ੬ਐਕਸ ਮਿਆਰੀ।' },
    supportiveHerb: { en: 'Neem & Manjistha', hi: 'नीम एवं मंजीठ', pa: 'ਨੀਮ ਅਤੇ ਮੰਜੀਠ' },
  },
  {
    id: 'ferr-phos',
    number: 4,
    name: { en: 'Ferrum Phosphoricum', hi: 'फेरम फॉस्फोरिकम', pa: 'ਫੇਰਮ ਫ਼ਾਸਫ਼ੋਰਿਕਮ' },
    latinName: 'Ferrum Phosphoricum (Fe3(PO4)2)',
    chemicalFormula: 'Fe3(PO4)2',
    category: 'tissue_salt',
    naturalFoodSources: {
      en: 'Pomegranate, beetroot, black raisins, dates, green fenugreek leaves (methi).',
      hi: 'अनार, चुकंदर, काली किसमिस, खजूर, हरी मेथी की पत्तियां।',
      pa: 'ਅਨਾਰ, ਚੁਕੰਦਰ, ਕਾਲੀ ਸੌਗੀ, ਖਜੂਰ, ਹਰੀ ਮੇਥੀ।',
    },
    primaryAffinity: {
      en: 'Red blood cells, oxygen transport, acute fever first stage, arterial tone.',
      hi: 'लाल रक्त कोशिकाएं, ऑक्सीजन संवहन, तीव्र बुखार प्रथम चरण, धमनी स्फूर्ति।',
      pa: 'ਲਾਲ ਖ਼ੂਨ ਸੈੱਲ, ਆਕਸੀਜਨ ਸੰਚਾਰ, ਤੇਜ਼ ਬੁਖ਼ਾਰ ਪਹਿਲਾ ਪੜაਅ।',
    },
    potencyRecommendation: { en: '6X standard; 3X for acute inflammatory pain.', hi: '६एक्स मानक; ३एक्स तीव्र शोथ दर्द हेतु।', pa: '੬ਐਕਸ ਮਿਆਰੀ; ੩ਐਕਸ ਤੇਜ਼ ਸੋਜ ਦਰਦ ਲਈ।' },
    supportiveHerb: { en: 'Amla & Punarnava', hi: 'आंवला एवं पुनर्नवा', pa: 'ਔਲ਼ਾ ਅਤੇ ਪੁਨਰਨਵਾ' },
  },
  {
    id: 'kali-mur',
    number: 5,
    name: { en: 'Kali Muriaticum', hi: 'काली म्यूरिएटिकम', pa: 'ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ' },
    latinName: 'Kalium Chloratum (KCl)',
    chemicalFormula: 'KCl',
    category: 'tissue_salt',
    naturalFoodSources: {
      en: 'Celery, carrots, spinach, asparagus, coconut water, sprouted legumes.',
      hi: 'अजवायन की डंठल, गाजर, पालक, शतावरी, नारियल पानी, अंकुरित दालें।',
      pa: 'ਸਲਰੀ, ਗਾਜਰ, ਪਾਲਕ, ਸ਼ਤਾਵਰੀ, ਨਾਰੀਅਲ ਪਾਣੀ, ਉਗੀਆਂ दालਾਂ।',
    },
    primaryAffinity: {
      en: 'Fibrin deposits, mucous membranes, glandular secretions, tonsils.',
      hi: 'तंतु संचय, श्लैष्मिक झिल्लियां, ग्रंथि स्राव, टॉन्सिल।',
      pa: 'ਰੇਸ਼ੇ ਦਾ ਜੰਮਣਾ, ਅੰਦਰੂਨੀ ਪਰਤਾਂ, ਗ੍ਰੰਥੀਆਂ, ਟਾਂਸਿਲ।',
    },
    potencyRecommendation: { en: '6X standard for catarrh and ear congestion.', hi: 'जुकाम व कान की जकड़न हेतु ६एक्स।', pa: 'ਜ਼ੁਕਾਮ ਤੇ ਕੰਨ ਦੀ ਜਕੜਨ ਲਈ ੬ਐਕਸ।' },
    supportiveHerb: { en: 'Tulsi & Vasaka', hi: 'तुलसी एवं अडूसा', pa: 'ਤੁਲਸੀ ਅਤੇ ਅੜੂੰਸਾ' },
  },
  {
    id: 'kali-phos',
    number: 6,
    name: { en: 'Kali Phosphoricum', hi: 'काली फॉस्फोरिकम', pa: 'ਕਾਲੀ ਫ਼ਾਸਫ਼ੋਰਿਕਮ' },
    latinName: 'Kalium Phosphoricum (K2HPO4)',
    chemicalFormula: 'K2HPO4',
    category: 'tissue_salt',
    naturalFoodSources: {
      en: 'Brown rice, lentils, pumpkin seeds, walnuts, unpolished oats.',
      hi: 'भूरा चावल, मसूर, कद्दू के बीज, अखरोट, साबुत जई (ओट्स)।',
      pa: 'ਸਾਬਤ ਚੌਲ, ਮਸੂਰ, ਕੱਦੂ ਦੇ ਬੀਜ, अखरोट, ਓਟਸ।',
    },
    primaryAffinity: {
      en: 'Brain grey matter, nerves, psychic energy, adrenal vitality.',
      hi: 'मस्तिष्क धूसर द्रव्य, स्नायु, मानसिक ऊर्जा, अधिवृक्क शक्ति।',
      pa: 'ਦਿਮਾਗ਼ੀ ਸੈੱਲ, ਨਸਾਂ, ਮਾਨਸਿਕ ਊਰਜਾ, ਐਡਰੀਨਲ ਤਾਕਤ।',
    },
    potencyRecommendation: { en: '6X standard; 30X for profound nervous exhaustion.', hi: '६एक्स मानक; ३०एक्स गंभीर स्नायु थकान हेतु।', pa: '੬ਐਕਸ ਮਿਆਰੀ; ੩੦ਐਕਸ ਗੰਭੀਰ ਨਸਾਂ ਦੀ ਥਕਾਵਟ ਲਈ।' },
    supportiveHerb: { en: 'Brahmi & Shankhpushpi', hi: 'ब्राह्मी एवं शंखपुष्पी', pa: 'ਬ੍ਰਾਹਮੀ ਅਤੇ ਸ਼ੰਖਪੁਸ਼ਪੀ' },
  },
  {
    id: 'kali-sulph',
    number: 7,
    name: { en: 'Kali Sulphuricum', hi: 'काली सल्फ्यूरिकम', pa: 'ਕਾਲੀ ਸਲਫ਼ਿਊਰਿਕਮ' },
    latinName: 'Kalium Sulphuricum (K2SO4)',
    chemicalFormula: 'K2SO4',
    category: 'tissue_salt',
    naturalFoodSources: {
      en: 'Chicory, endive, whole rye, linseed, bitter greens.',
      hi: 'कासनी, एंडिव (सलाद पत्ता), साबुत राई, अलसी, कंद-शाक।',
      pa: 'ਕਾਸਨੀ, ਸਲਾਦ ਪੱਤਾ, ਰਾਇਆ, ਅਲਸੀ, ਕੌੜੇ ਸਾਗ।',
    },
    primaryAffinity: {
      en: 'Epidermis, skin scaling, oxygen transport to cells, wandering pains.',
      hi: 'बाह्य त्वचा, त्वचा पपड़ी, कोशिकाओं तक ऑक्सीजन संवहन, घूमते दर्द।',
      pa: 'ਚਮੜੀ, ਪਪੜੀਆਂ, ਸੈੱਲਾਂ ਤੱਕ ਆਕਸੀਜਨ, ਬਦਲਦੇ ਦਰਦ।',
    },
    potencyRecommendation: { en: '6X standard for dandruff and psoriasis support.', hi: 'रूसी एवं सोरायसिस सहायता हेतु ६एक्स।', pa: 'ਸਿਕਰੀ ਅਤੇ ਚੰਬਲ ਦੀ ਸਹਾਇਤਾ ਲਈ ੬ਐਕਸ।' },
    supportiveHerb: { en: 'Bhrinraj & Manjistha', hi: 'भृंगराज एवं मंजीठ', pa: 'ਭ੍ਰਿੰਗਰਾਜ ਅਤੇ ਮੰਜੀਠ' },
  },
  {
    id: 'mag-phos',
    number: 8,
    name: { en: 'Magnesia Phosphorica', hi: 'मैग्नेशिया फॉस्फोरिका', pa: 'ਮੈਗਨੇਸ਼ੀਆ ਫ਼ਾਸਫ਼ੋਰਿਕਮ' },
    latinName: 'Magnesium Phosphoricum (MgHPO4)',
    chemicalFormula: 'MgHPO4',
    category: 'tissue_salt',
    naturalFoodSources: {
      en: 'Dark cocoa, roasted almonds, sunflower seeds, green leafy vegetables, bananas.',
      hi: 'डार्क कोको, भुने बादाम, सूरजमुखी बीज, हरी सब्जियां, केले।',
      pa: 'ਕੋਕੋ, ਭੁੰਨੇ ਬਦਾਮ, ਸੂਰਜਮੁਖੀ ਬੀਜ, ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ, ਕੇਲੇ।',
    },
    primaryAffinity: {
      en: 'Motor nerves, muscle relaxation, cramp relief, spasmodic colic.',
      hi: 'मोटर नसें, मांसपेशी विश्राम, ऐंठन निवारण, उदर शूल।',
      pa: 'ਨਸਾਂ, ਪੱਠਿਆਂ ਦਾ ਆਰਾਮ, ਕੜਵੱਲ ਤੋਂ ਰਾਹਤ, ਪੇਟ ਦਰਦ।',
    },
    potencyRecommendation: { en: '6X standard; dissolved in hot water for acute colic.', hi: '६एक्स मानक; तीव्र शूल में गर्म जल में घोलकर।', pa: '੬ਐਕਸ ਮਿਆਰੀ; ਤੇਜ਼ ਦਰਦ ਵਿੱਚ ਗਰਮ ਪਾਣੀ ਨਾਲ।' },
    supportiveHerb: { en: 'Jatamansi & Ashwagandha', hi: 'जटामांसी एवं अश्वगंधा', pa: 'ਜਟਾਮਾਂਸੀ ਅਤੇ ਅਸ਼ਵਗੰਧਾ' },
  },
  {
    id: 'nat-mur',
    number: 9,
    name: { en: 'Natrum Muriaticum', hi: 'नैट्रम म्यूरिएटिकम', pa: 'ਨੈਟ੍ਰਮ ਮਿਊਰੀਏਟਿਕਮ' },
    latinName: 'Natrium Chloratum (NaCl)',
    chemicalFormula: 'NaCl',
    category: 'tissue_salt',
    naturalFoodSources: {
      en: 'Unrefined pink rock salt, celery, ocean fish, beetroot, olives.',
      hi: 'असंशोधित सेंधा नमक, अजवायन डंठल, समुद्री मछली, चुकंदर, जैतून।',
      pa: 'ਸੇਂਧਾ ਲੂਣ, ਸਲਰੀ, ਸਮੁੰਦਰੀ ਮੱਛੀ, ਚੁਕੰਦਰ, ਜੈਤੂਨ।',
    },
    primaryAffinity: {
      en: 'Water balance, plasma hydration, mucous membranes, emotional grief.',
      hi: 'जल संतुलन, प्लाज्मा नमी, श्लैष्मिक झिल्लियां, मानसिक शोक।',
      pa: 'ਪਾਣੀ ਦਾ ਸੰਤੁਲਨ, ਪਲਾਜ਼ਮੀ ਨਮੀ, ਅੰਦਰੂਨੀ ਪਰਤਾਂ, ਮਾਨਸਿਕ ਦੁੱਖ।',
    },
    potencyRecommendation: { en: '6X standard; 12X for chronic dryness or fluid retention.', hi: '६एक्स मानक; १२एक्स पुरानी शुष्कता या जल संचय हेतु।', pa: '੬ਐਕਸ ਮਿਆਰੀ; ੧੨ਐਕਸ ਪੁਰਾਣੀ ਖ਼ੁਸ਼ਕੀ ਲਈ।' },
    supportiveHerb: { en: 'Gotu Kola & Punarnava', hi: 'ब्राम्ही एवं पुनर्नवा', pa: 'ਬ੍ਰਾਹਮੀ ਅਤੇ ਪੁਨਰਨਵਾ' },
  },
  {
    id: 'nat-phos',
    number: 10,
    name: { en: 'Natrum Phosphoricum', hi: 'नैट्रम फॉस्फोरिकम', pa: 'ਨੈਟ੍ਰਮ ਫ਼ਾਸਫ਼ੋਰਿਕਮ' },
    latinName: 'Natrium Phosphoricum (Na2HPO4)',
    chemicalFormula: 'Na2HPO4',
    category: 'tissue_salt',
    naturalFoodSources: {
      en: 'Tomatoes, strawberries, spinach, green peas, unpolished rice.',
      hi: 'टमाटर, स्ट्रॉबेरी, पालक, हरी मटर, बिना पॉलिश चावल।',
      pa: 'ਟਮਾਟਰ, ਸਟ੍ਰਾਬੇਰੀ, ਪਾਲਕ, ਹਰੀ ਮਟਰ, ਬਿਨਾਂ ਪਾਲਿਸ਼ ਚੌਲ।',
    },
    primaryAffinity: {
      en: 'Acid-base neutrality, lactic acid breakdown, bile emulsification, digestion.',
      hi: 'अम्ल-क्षार उदासीनता, लैक्टिक अम्ल विघटन, पित्त पायसीकरण, पाचन।',
      pa: 'ਤੇਜ਼ਾਬ ਖ਼ਤਮ ਕਰਨਾ, ਲੈਕਟਿਕ ਐਸਿਡ ਤੋੜਨਾ, ਪਿੱਤ ਸੰਤੁਲਨ, ਹਾਜ਼ਮਾ।',
    },
    potencyRecommendation: { en: '6X standard taken 15 mins after heavy meals.', hi: 'भारी भोजन के १५ मिनट बाद ६एक्स मानक।', pa: 'ਭਾਰੀ ਖਾਣੇ ਤੋਂ ੧੫ ਮਿੰਟ ਬਾਅਦ ੬ਐਕਸ ਮਿਆਰੀ।' },
    supportiveHerb: { en: 'Haritaki & Amla', hi: 'हर्रे (हरिताकी) एवं आंवला', pa: 'ਹਰੜ ਅਤੇ ਔਲ਼ਾ' },
  },
  {
    id: 'nat-sulph',
    number: 11,
    name: { en: 'Natrum Sulphuricum', hi: 'नैट्रम सल्फ्यूरिकम', pa: 'ਨੈਟ੍ਰਮ ਸਲਫ਼ਿਊਰਿਕਮ' },
    latinName: 'Natrium Sulphuricum (Na2SO4)',
    chemicalFormula: 'Na2SO4',
    category: 'tissue_salt',
    naturalFoodSources: {
      en: 'Spinach, cabbage, leeks, cucumbers, whole root vegetables.',
      hi: 'पालक, पत्ता गोभी, लीक (प्याज प्रजाति), ककड़ी, जड़ वाली सब्जियां।',
      pa: 'ਪਾਲਕ, ਬੰਦ ਗੋਭੀ, ਖੀਰਾ, ਮੂਲੀ ਤੇ ਗਾਜਰ।',
    },
    primaryAffinity: {
      en: 'Liver bile elimination, excess water flush, damp weather defense.',
      hi: 'यकृत पित्त निष्कासन, अतिरिक्त जल निकासी, नमी मौसम रक्षा।',
      pa: 'ਜਿਗਰ ਪਿੱਤ ਨਿਕਾਸ, ਵਾਧੂ ਪਾਣੀ ਬਾਹਰ ਕੱਢਣਾ, ਸਿੱਲ੍ਹ ਤੋਂ ਬਚਾਅ।',
    },
    potencyRecommendation: { en: '6X standard; 12X for chronic liver sluggishness.', hi: '६एक्स मानक; १२एक्स यकृत सुस्ती हेतु।', pa: '੬ਐਕਸ ਮਿਆਰੀ; ੧੨ਐਕਸ ਜਿਗਰ ਸੁਸਤੀ ਲਈ।' },
    supportiveHerb: { en: 'Bhumi Amalaki & Kutki', hi: 'भूमि आंवला एवं कुटकी', pa: 'ਭੂਮੀ ਔਲ਼ਾ ਅਤੇ ਕੁੱਟਕੀ' },
  },
  {
    id: 'silicea',
    number: 12,
    name: { en: 'Silicea', hi: 'सिलीशिया', pa: 'ਸਿਲੀਸ਼ੀਆ' },
    latinName: 'Silicea / Silicic Acid (SiO2)',
    chemicalFormula: 'SiO2',
    category: 'tissue_salt',
    naturalFoodSources: {
      en: 'Unpolished oats, millet, unpeeled cucumbers, barley, nettle tea.',
      hi: 'साबुत जई, बाजरा, बिना छीले ककड़ी, जौ, बिछुआ (नेटल) चाय।',
      pa: 'ਸਾਬਤ ਓਟਸ, ਬਾਜਰਾ, ਬਿਨਾਂ ਛਿੱਲੇ ਖੀਰੇ, ਜੌਂ, ਨੈਟਲ ਚਾਹ।',
    },
    primaryAffinity: {
      en: 'Connective tissue strength, hair, nails, skin barrier, foreign body expulsion.',
      hi: 'संयोजी ऊतक शक्ति, बाल, नाखून, त्वचा आवरण, बाहरी कण निष्कासन।',
      pa: 'ਟਿਸ਼ੂ ਮਜ਼ਬੂਤੀ, ਵਾਲ, ਨਹੁੰ, ਚਮੜੀ ਸੁਰੱਖਿਆ, ਵਿਦੇਸ਼ੀ ਕਣਾਂ ਦਾ ਨਿਕਾਸ।',
    },
    potencyRecommendation: { en: '6X standard; 12X or 30X for chronic stubborn boils.', hi: '६एक्स मानक; जिद्दी फोड़ों हेतु १२एक्स या ३०एक्स।', pa: '੬ਐਕਸ ਮਿਆਰੀ; ਜ਼ਿੱਦੀ ਫੋੜਿਆਂ ਲਈ ੧੨ਐਕਸ ਜਾਂ ੩੦ਐਕਸ।' },
    supportiveHerb: { en: 'Bhrinraj & Guduchi', hi: 'भृंगराज एवं गिलोय', pa: 'ਭ੍ਰਿੰਗਰਾਜ ਅਤੇ ਗਿਲੋਏ' },
  },
  {
    id: 'gold_bi_chloride',
    number: 13,
    name: { en: 'Aurum Muriaticum / Gold Bi-Chloride', hi: 'ओरम म्यूरिएटिकम (स्वर्ण लवण)', pa: 'ਔਰਮ ਮਿਊਰੀਏਟਿਕਮ (ਸੋਨੇ ਦਾ ਲੂਣ)' },
    latinName: 'Aurum Muriaticum / Gold Chloride (AuCl3)',
    chemicalFormula: 'AuCl3',
    category: 'gold_chloride',
    naturalFoodSources: {
      en: 'Trace bio-minerals in unpolluted mountain spring waters, organic root vegetables grown in mineral-rich soil.',
      hi: 'शुद्ध पहाड़ी झरने के जल में सूक्ष्म खनिज तथा खनिज-युक्त मिट्टी में उगी जैविक जड़ें।',
      pa: 'ਸ਼ੁੱਧ ਪਹਾੜੀ ਝਰਨੇ ਦੇ ਪਾਣੀ ਅਤੇ ਖਣਿਜ ਭਰਪੂਰ ਮਿੱਟੀ ਵਿੱਚ ਉਗੀਆਂ ਜੜ੍ਹਾਂ।',
    },
    primaryAffinity: {
      en: 'Supreme heart vitality, deep endocrine hormonal axis, nervous rejuvenation, anti-aging tone.',
      hi: 'सर्वोच्च हृदय जीवनशक्ति, अंतःस्रावी हार्मोन अक्ष, स्नायु नवजीवन, वृद्धावस्था रोधी प्रभाव।',
      pa: 'ਸਭ ਤੋਂ ਉੱਚੀ ਦਿਲ ਦੀ ਤਾਕਤ, ਹਾਰਮੋਨ ਸੰਤੁਲਨ, ਨਸਾਂ ਦੀ ਤਾਕਤ ਅਤੇ ਜਵਾਨੀ ਦੀ ਰੱਖਿਆ।',
    },
    potencyRecommendation: { en: '6X or 12X homeopathic triturated supplement under expert guidance.', hi: 'विशेषज्ञ मार्गदर्शन में ६एक्स या १२एक्स पोटेंसी।', pa: 'ਮਾਹਰ ਦੀ ਸਲਾਹ ਨਾਲ ੬ਐਕਸ ਜਾਂ ੧੨ਐਕਸ ਸ਼ਕਤੀ।' },
    supportiveHerb: { en: 'Arjuna & Ashwagandha', hi: 'अर्जुन छाल एवं अश्वगंधा', pa: 'ਅਰਜੁਨ ਛਾਲ ਅਤੇ ਅਸ਼ਵਗੰਧা' },
  },
];

// -------------------------------------------------------------
// POTENCY SELECTION MATRIX (Low, Medium, High Tiers)
// -------------------------------------------------------------
export const POTENCY_SELECTION_MATRIX = [
  {
    tier: { en: 'Low Potencies (3X – 30X)', hi: 'निम्न शक्तियां (३एक्स – ३०एक्स)', pa: 'ਹੇਠਲੀਆਂ ਸ਼ਕਤੀਆਂ (੩ਐਕਸ – ੩੦ਐਕਸ)' },
    indication: {
      en: 'Physical tissue building, structural salt replacement, acute inflammations, organ drainage.',
      hi: 'भौतिक ऊतक निर्माण, संरचनात्मक लवण प्रतिस्थापन, तीव्र सूजन, अंग शुद्धि।',
      pa: 'ਸਰੀਰਕ ਟਿਸ਼ੂ ਬਣਾਉਣਾ, ਹੱਡੀਆਂ ਦੀ ਮਜ਼ਬੂਤੀ, ਤੇਜ਼ ਸੋਜ ਅਤੇ ਅੰਗਾਂ ਦੀ ਸਫ਼ਾਈ।',
    },
    dosageRule: {
      en: '2 to 4 tablets dissolved in warm water 3 to 4 times daily.',
      hi: '२ से ४ गोली गुनगुने जल में दिन में ३ से ४ बार।',
      pa: '੨ ਤੋਂ ੪ ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਦਿਨ ਚ ੩ ਤੋਂ ੪ ਵਾਰ।',
    },
  },
  {
    tier: { en: 'Medium Potencies (30C – 200C)', hi: 'मध्यम शक्तियां (३०सी – २००सी)', pa: 'ਦਰਮਿਆਨੀਆਂ ਸ਼ਕਤੀਆਂ (੩੦ਸੀ – ੨੦੦ਸੀ)' },
    indication: {
      en: 'Functional nervous disorders, emotional symptom matching, deep constitutional functional shifts.',
      hi: 'कार्यकारी स्नायु विकार, मानसिक लक्षण मिलान, गहरे संवैधानिक कार्यात्मक परिवर्तन।',
      pa: 'ਨਸਾਂ ਦੇ ਵਿਕਾਰ, ਮਾਨਸਿਕ ਲੱਛਣ ਮੇਲ ਅਤੇ ਡੂੰਘੇ ਸੰਵਿਧਾਨਕ ਬਦਲਾਅ।',
    },
    dosageRule: {
      en: '1 to 2 tablets or globules once or twice daily as prescribed.',
      hi: '१ से २ गोली दिन में १ या २ बार आवश्यकतानुसार।',
      pa: '੧ ਤੋਂ ੨ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੧ ਜਾਂ ੨ ਵਾਰ ਨਿਰਧਾਰਤ ਅਨੁਸਾਰ।',
    },
  },
  {
    tier: { en: 'High Potencies (1M – LM Potency)', hi: 'उच्च शक्तियां (१एम – एलएम पोटेंसी)', pa: 'ਉੱਚੀਆਂ ਸ਼ਕਤੀਆਂ (੧ਐਮ – ਐਲਐਮ ਪੋਟੈਂਸੀ)' },
    indication: {
      en: 'Profound miasmatic clearing, deep spiritual healing response, constitutional master remedies under expert care.',
      hi: 'गहन मियास्मेटिक शुद्धि, गहरी आत्मिक स्वास्थ्य प्रतिक्रिया, विशेषज्ञ देखरेख में संवैधानिक महा-औषधि।',
      pa: 'ਡੂੰਘੀ ਸਫ਼ਾਈ, ਮਾਹਰ ਡਾਕਟਰ ਦੀ ਦੇਖਭਾਲ ਹੇਠ ਖ਼ਾਸ ਸੰਵਿਧਾਨਕ ਦਵਾਈਆਂ।',
    },
    dosageRule: {
      en: 'Rare single doses as directed by a senior homeopathic physician.',
      hi: 'वरिष्ठ चिकित्सक के निर्देशानुसार दुर्लभ एकल खुराक।',
      pa: 'ਸੀਨੀਅਰ ਡਾਕਟਰ ਦੇ ਨਿਰਦੇਸ਼ ਅਨੁਸਾਰ ਵਿਸ਼ੇਸ਼ ਖੁਰਾਕ।',
    },
  },
];
