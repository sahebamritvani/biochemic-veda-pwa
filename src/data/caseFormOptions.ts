import { BiochemicCaseRecord, LocalizedString } from '../types';

export interface CaseIndicatorOption {
  id: string;
  label: LocalizedString;
  saltIds: string[];
  saltBadge?: string;
}

export const TONGUE_COATING_OPTIONS: CaseIndicatorOption[] = [
  {
    id: 'clean_red',
    label: {
      en: 'Clean / Red',
      hi: 'साफ़ / लाल (Clean / Red)',
      pa: 'ਸਾਫ਼ / ਲਾਲ (Clean / Red)',
    },
    saltIds: ['ferr-phos'],
    saltBadge: 'Ferr Phos',
  },
  {
    id: 'white_milky',
    label: {
      en: 'White / Milky (Kali Mur)',
      hi: 'सफेद / दूधिया परत — Kali Mur',
      pa: 'ਚਿੱਟੀ / ਦੁੱਧ ਵਰਗੀ ਤਹਿ — Kali Mur',
    },
    saltIds: ['kali-mur'],
    saltBadge: 'Kali Mur',
  },
  {
    id: 'yellow_slimy',
    label: {
      en: 'Yellow / Slimy (Kali Sulph)',
      hi: 'पीली / चिपचिपी — Kali Sulph',
      pa: 'ਪੀਲੀ / ਚਿਪਚਿਪੀ — Kali Sulph',
    },
    saltIds: ['kali-sulph'],
    saltBadge: 'Kali Sulph',
  },
  {
    id: 'golden_creamy',
    label: {
      en: 'Golden-Yellow / Creamy (Nat Phos)',
      hi: 'सुनहरी-पीली / मलाईदार — Nat Phos',
      pa: 'ਸੁਨਹਿਰੀ-ਪੀਲੀ / ਮਲਾਈਦਾਰ — Nat Phos',
    },
    saltIds: ['nat-phos'],
    saltBadge: 'Nat Phos',
  },
  {
    id: 'brown_dirty',
    label: {
      en: 'Brown / Dirty',
      hi: 'भूरी / मैली परत (Kali Phos / Nat Sulph)',
      pa: 'ਭੂਰੀ / ਮੈਲੀ ਤਹਿ (Kali Phos / Nat Sulph)',
    },
    saltIds: ['kali-phos', 'nat-sulph'],
    saltBadge: 'Kali Phos · Nat Sulph',
  },
  {
    id: 'mapped_cracked',
    label: {
      en: 'Mapped / Cracked',
      hi: 'नक्शेदार / फटी जीभ (Calc Fluor / Nat Mur)',
      pa: 'ਨਕਸ਼ੇਦਾਰ / ਫਟੀ ਜੀਭ (Calc Fluor / Nat Mur)',
    },
    saltIds: ['calc-fluor', 'nat-mur'],
    saltBadge: 'Calc Fluor · Nat Mur',
  },
];

export const TONGUE_MOISTURE_OPTIONS: CaseIndicatorOption[] = [
  {
    id: 'dry',
    label: { en: 'Dry', hi: 'सूखी (Dry)', pa: 'ਸੁੱਕੀ (Dry)' },
    saltIds: ['kali-phos', 'nat-mur'],
    saltBadge: 'Nat Mur · Kali Phos',
  },
  {
    id: 'moist',
    label: { en: 'Moist', hi: 'नम (Moist)', pa: 'ਨਮ (Moist)' },
    saltIds: [],
  },
  {
    id: 'frothy_bubbly',
    label: {
      en: 'Frothy / Bubbly (Nat Mur)',
      hi: 'झागदार / बुलबुलों वाली — Nat Mur',
      pa: 'ਝੱਗਦਾਰ / ਬੁਲਬੁਲਿਆਂ ਵਾਲੀ — Nat Mur',
    },
    saltIds: ['nat-mur'],
    saltBadge: 'Nat Mur',
  },
];

export const DISCHARGE_TYPE_OPTIONS: CaseIndicatorOption[] = [
  {
    id: 'sputum',
    label: { en: 'Sputum', hi: 'बलगम (Sputum)', pa: 'ਬਲਗ਼ਮ (Sputum)' },
    saltIds: [],
  },
  {
    id: 'nasal',
    label: { en: 'Nasal', hi: 'नाक का स्राव (Nasal)', pa: 'ਨੱਕ ਦਾ ਵਹਾਅ (Nasal)' },
    saltIds: [],
  },
  {
    id: 'leucorrhoea',
    label: { en: 'Leucorrhoea', hi: 'श्वेत प्रदर (Leucorrhoea)', pa: 'ਸਫ਼ੈਦ ਪਾਣੀ (Leucorrhoea)' },
    saltIds: [],
  },
  {
    id: 'pus_ulcer',
    label: { en: 'Pus / Ulcer', hi: 'मवाद / घाव (Pus / Ulcer)', pa: 'ਪੀਪ / ਜ਼ਖ਼ਮ (Pus / Ulcer)' },
    saltIds: ['silicea', 'calc-sulph'],
    saltBadge: 'Silicea · Calc Sulph',
  },
  {
    id: 'stool',
    label: { en: 'Stool', hi: 'मल (Stool)', pa: 'ਮਲ (Stool)' },
    saltIds: [],
  },
];

export const DISCHARGE_APPEARANCE_OPTIONS: CaseIndicatorOption[] = [
  {
    id: 'watery_clear',
    label: {
      en: 'Watery / Clear (Nat Mur)',
      hi: 'पानी जैसा / पारदर्शी — Nat Mur',
      pa: 'ਪਾਣੀ ਵਰਗਾ / ਸਾਫ਼ — Nat Mur',
    },
    saltIds: ['nat-mur'],
    saltBadge: 'Nat Mur',
  },
  {
    id: 'thick_white',
    label: {
      en: 'Thick White (Kali Mur)',
      hi: 'गाढ़ा सफेद — Kali Mur',
      pa: 'ਗਾੜ੍ਹਾ ਚਿੱਟਾ — Kali Mur',
    },
    saltIds: ['kali-mur'],
    saltBadge: 'Kali Mur',
  },
  {
    id: 'yellow_green',
    label: {
      en: 'Yellow-Green (Kali Sulph / Nat Sulph)',
      hi: 'पीला-हरा — Kali Sulph / Nat Sulph',
      pa: 'ਪੀਲਾ-ਹਰਾ — Kali Sulph / Nat Sulph',
    },
    saltIds: ['kali-sulph', 'nat-sulph'],
    saltBadge: 'Kali Sulph · Nat Sulph',
  },
  {
    id: 'thick_yellow_creamy',
    label: {
      en: 'Thick Yellow / Creamy (Calc Sulph)',
      hi: 'गाढ़ा पीला / मलाईदार — Calc Sulph',
      pa: 'ਗਾੜ੍ਹਾ ਪੀਲਾ / ਮਲਾਈਦਾਰ — Calc Sulph',
    },
    saltIds: ['calc-sulph'],
    saltBadge: 'Calc Sulph',
  },
  {
    id: 'blood_streaked',
    label: {
      en: 'Blood-streaked (Ferr Phos)',
      hi: 'रक्त मिश्रित / लाल धारी — Ferr Phos',
      pa: 'ਖੂਨ ਦੀਆਂ ਧਾਰੀਆਂ ਵਾਲਾ — Ferr Phos',
    },
    saltIds: ['ferr-phos'],
    saltBadge: 'Ferr Phos',
  },
  {
    id: 'offensive_fetid',
    label: {
      en: 'Offensive / Fetid (Kali Phos)',
      hi: 'दुर्गंधयुक्त / सड़ा हुआ — Kali Phos',
      pa: 'ਬਦਬੂਦਾਰ — Kali Phos',
    },
    saltIds: ['kali-phos', 'silicea'],
    saltBadge: 'Kali Phos · Silicea',
  },
];

export const FACIAL_COMPLEXION_OPTIONS: CaseIndicatorOption[] = [
  {
    id: 'pale_waxy',
    label: {
      en: 'Pale / Waxy',
      hi: 'पीलापन / मोमी चेहरा (Calc Phos / Kali Phos)',
      pa: 'ਪੀਲਾ / ਮੋਮ ਵਰਗਾ ਚਿਹਰਾ (Calc Phos / Kali Phos)',
    },
    saltIds: ['calc-phos', 'kali-phos'],
    saltBadge: 'Calc Phos · Kali Phos',
  },
  {
    id: 'flushed_red',
    label: {
      en: 'Flushed / Red',
      hi: 'लाल / तमतमाया चेहरा (Ferr Phos)',
      pa: 'ਲਾਲ / ਤਪਿਆ ਚਿਹਰਾ (Ferr Phos)',
    },
    saltIds: ['ferr-phos'],
    saltBadge: 'Ferr Phos',
  },
  {
    id: 'ear_lobes_red_pale',
    label: {
      en: 'Ear-lobes Red / Pale',
      hi: 'कान की लो लाल / फीकी (Ferr Phos / Calc Phos)',
      pa: 'ਕੰਨ ਦੀਆਂ ਲੋਆਂ ਲਾਲ / ਫਿੱਕੀਆਂ (Ferr Phos / Calc Phos)',
    },
    saltIds: ['ferr-phos', 'calc-phos'],
    saltBadge: 'Ferr Phos · Calc Phos',
  },
];

export const SKIN_TEXTURE_OPTIONS: CaseIndicatorOption[] = [
  {
    id: 'dry_scaly',
    label: {
      en: 'Dry / Scaly',
      hi: 'रूखी / पपड़ीदार त्वचा (Kali Sulph / Nat Mur)',
      pa: 'ਖੁਸ਼ਕ / ਛਿੱਲੜ ਵਾਲੀ ਚਮੜੀ (Kali Sulph / Nat Mur)',
    },
    saltIds: ['kali-sulph', 'nat-mur'],
    saltBadge: 'Kali Sulph · Nat Mur',
  },
  {
    id: 'cracked_fissured',
    label: {
      en: 'Cracked / Fissured (Calc Fluor)',
      hi: 'दरारें / फटी त्वचा — Calc Fluor',
      pa: 'ਤ੍ਰੇੜਾਂ / ਫਟੀ ਚਮੜੀ — Calc Fluor',
    },
    saltIds: ['calc-fluor'],
    saltBadge: 'Calc Fluor',
  },
  {
    id: 'suppurating_boils',
    label: {
      en: 'Suppurating / Boils (Silicea)',
      hi: 'फोड़े / पके घाव — Silicea',
      pa: 'ਫੋੜੇ / ਪੱਕੇ ਜ਼ਖ਼ਮ — Silicea',
    },
    saltIds: ['silicea', 'calc-sulph'],
    saltBadge: 'Silicea · Calc Sulph',
  },
  {
    id: 'sweaty_head_feet',
    label: {
      en: 'Sweaty Head / Feet',
      hi: 'सिर व पैरों में पसीना (Silicea / Calc Phos)',
      pa: 'ਸਿਰ ਤੇ ਪੈਰਾਂ ਵਿੱਚ ਪਸੀਨਾ (Silicea / Calc Phos)',
    },
    saltIds: ['silicea', 'calc-phos'],
    saltBadge: 'Silicea · Calc Phos',
  },
];

export const THERMAL_REACTION_OPTIONS: CaseIndicatorOption[] = [
  {
    id: 'chilly',
    label: {
      en: 'Chilly',
      hi: 'ठंड लगने वाला (Chilly — Silicea / Calc Phos)',
      pa: 'ਠੰਢ ਲੱਗਣ ਵਾਲਾ (Chilly — Silicea / Calc Phos)',
    },
    saltIds: ['silicea', 'calc-phos', 'mag-phos'],
    saltBadge: 'Silicea · Calc Phos',
  },
  {
    id: 'hot',
    label: {
      en: 'Hot',
      hi: 'गर्मी अधिक लगना (Hot — Kali Sulph / Ferr Phos)',
      pa: 'ਗਰਮੀ ਜ਼ਿਆਦਾ ਲੱਗਣਾ (Hot — Kali Sulph / Ferr Phos)',
    },
    saltIds: ['kali-sulph', 'ferr-phos', 'nat-mur'],
    saltBadge: 'Kali Sulph · Nat Mur',
  },
  {
    id: 'sensitive_drafts_damp',
    label: {
      en: 'Sensitive to Drafts / Dampness (Nat Sulph)',
      hi: 'ठंडी हवा व सीलन से संवेदनशील — Nat Sulph',
      pa: 'ਹਵਾ ਤੇ ਸਿੱਲ੍ਹ ਪ੍ਰਤੀ ਸੰਵੇਦਨਸ਼ੀਲ — Nat Sulph',
    },
    saltIds: ['nat-sulph', 'calc-phos'],
    saltBadge: 'Nat Sulph · Calc Phos',
  },
];

export const AGGRAVATION_OPTIONS: CaseIndicatorOption[] = [
  {
    id: 'cold',
    label: { en: '< Cold', hi: '< ठंड से वृद्धि', pa: '< ਠੰਢ ਨਾਲ ਵਾਧਾ' },
    saltIds: ['silicea', 'mag-phos', 'calc-phos'],
    saltBadge: 'Silicea · Mag Phos',
  },
  {
    id: 'heat',
    label: { en: '< Heat', hi: '< गर्मी / धूप से वृद्धि', pa: '< ਗਰਮੀ / ਧੁੱਪ ਨਾਲ ਵਾਧਾ' },
    saltIds: ['kali-sulph', 'nat-mur'],
    saltBadge: 'Kali Sulph · Nat Mur',
  },
  {
    id: 'night',
    label: { en: '< Night', hi: '< रात में वृद्धि', pa: '< ਰਾਤ ਨੂੰ ਵਾਧਾ' },
    saltIds: ['ferr-phos', 'silicea', 'kali-sulph'],
    saltBadge: 'Ferr Phos · Silicea',
  },
  {
    id: 'motion',
    label: { en: '< Motion', hi: '< चलने-फिरने से वृद्धि', pa: '< ਤੁਰਨ-ਫਿਰਨ ਨਾਲ ਵਾਧਾ' },
    saltIds: ['ferr-phos', 'kali-mur'],
    saltBadge: 'Ferr Phos · Kali Mur',
  },
  {
    id: 'rest',
    label: { en: '< Rest', hi: '< आराम / शुरुआत में वृद्धि', pa: '< ਆਰਾਮ ਕਰਨ ਨਾਲ ਵਾਧਾ' },
    saltIds: ['calc-fluor', 'kali-phos'],
    saltBadge: 'Calc Fluor · Kali Phos',
  },
  {
    id: 'damp_weather',
    label: { en: '< Damp weather', hi: '< नमी / बरसात से वृद्धि', pa: '< ਸਿੱਲ੍ਹ / ਮੀਂਹ ਨਾਲ ਵਾਧਾ' },
    saltIds: ['nat-sulph', 'calc-phos'],
    saltBadge: 'Nat Sulph · Calc Phos',
  },
];

export const AMELIORATION_OPTIONS: CaseIndicatorOption[] = [
  {
    id: 'warmth',
    label: { en: '> Warmth', hi: '> गर्माहट से आराम', pa: '> ਗਰਮਾਇਸ਼ ਨਾਲ ਆਰਾਮ' },
    saltIds: ['mag-phos', 'silicea', 'calc-fluor'],
    saltBadge: 'Mag Phos · Silicea',
  },
  {
    id: 'pressure_rubbing',
    label: {
      en: '> Pressure / Rubbing (Mag Phos)',
      hi: '> दबाने व मालिश से आराम — Mag Phos',
      pa: '> ਦਬਾਉਣ ਤੇ ਮਾਲਿਸ਼ ਨਾਲ ਆਰਾਮ — Mag Phos',
    },
    saltIds: ['mag-phos'],
    saltBadge: 'Mag Phos',
  },
  {
    id: 'open_air',
    label: { en: '> Open air', hi: '> खुली व ताज़ी हवा से आराम', pa: '> ਖੁੱਲ੍ਹੀ ਤੇ ਤਾਜ਼ੀ ਹਵਾ ਨਾਲ ਆਰਾਮ' },
    saltIds: ['kali-sulph'],
    saltBadge: 'Kali Sulph',
  },
  {
    id: 'motion',
    label: { en: '> Motion', hi: '> हल्की गति से आराम', pa: '> ਹਲਕੀ ਹਿਲਜੁਲ ਨਾਲ ਆਰਾਮ' },
    saltIds: ['calc-fluor', 'kali-phos'],
    saltBadge: 'Calc Fluor · Kali Phos',
  },
];

export const TEMPERAMENT_OPTIONS: CaseIndicatorOption[] = [
  {
    id: 'irritable',
    label: { en: 'Irritable', hi: 'चिड़चिड़ापन (Irritable)', pa: 'ਚਿੜਚਿੜਾਪਨ (Irritable)' },
    saltIds: ['nat-sulph', 'kali-phos'],
    saltBadge: 'Nat Sulph · Kali Phos',
  },
  {
    id: 'anxious_nervous',
    label: {
      en: 'Anxious / Nervous (Kali Phos)',
      hi: 'चिंता / घबराहट — Kali Phos',
      pa: 'ਚਿੰਤਾ / ਘਬਰਾਹਟ — Kali Phos',
    },
    saltIds: ['kali-phos'],
    saltBadge: 'Kali Phos',
  },
  {
    id: 'sluggish_lethargic',
    label: { en: 'Sluggish / Lethargic', hi: 'सुस्ती / आलस्य (Sluggish)', pa: 'ਸੁਸਤੀ / ਆਲਸ (Sluggish)' },
    saltIds: ['nat-sulph', 'calc-phos'],
    saltBadge: 'Nat Sulph',
  },
  {
    id: 'weepy',
    label: { en: 'Weepy / Tearful', hi: 'भावुक / रोने की प्रवृत्ति', pa: 'ਭਾਵੁਕ / ਰੋਣ ਦੀ ਪ੍ਰਵਿਰਤੀ' },
    saltIds: ['kali-sulph', 'nat-mur', 'kali-phos'],
    saltBadge: 'Kali Sulph · Nat Mur',
  },
];

export interface AnalyzedSaltMatch {
  saltId: string;
  score: number;
  matchedIndicators: CaseIndicatorOption[];
}

export function analyzeCaseIndicators(record: BiochemicCaseRecord): AnalyzedSaltMatch[] {
  const buckets: Array<{ selected: string[]; catalog: CaseIndicatorOption[] }> = [
    { selected: Array.isArray(record.tongueCoating) ? record.tongueCoating : [], catalog: TONGUE_COATING_OPTIONS },
    { selected: Array.isArray(record.tongueMoisture) ? record.tongueMoisture : [], catalog: TONGUE_MOISTURE_OPTIONS },
    { selected: Array.isArray(record.dischargeType) ? record.dischargeType : [], catalog: DISCHARGE_TYPE_OPTIONS },
    { selected: Array.isArray(record.dischargeAppearance) ? record.dischargeAppearance : [], catalog: DISCHARGE_APPEARANCE_OPTIONS },
    { selected: Array.isArray(record.facialComplexion) ? record.facialComplexion : [], catalog: FACIAL_COMPLEXION_OPTIONS },
    { selected: Array.isArray(record.skinTexture) ? record.skinTexture : [], catalog: SKIN_TEXTURE_OPTIONS },
    { selected: Array.isArray(record.thermalReaction) ? record.thermalReaction : [], catalog: THERMAL_REACTION_OPTIONS },
    { selected: Array.isArray(record.aggravations) ? record.aggravations : [], catalog: AGGRAVATION_OPTIONS },
    { selected: Array.isArray(record.ameliorations) ? record.ameliorations : [], catalog: AMELIORATION_OPTIONS },
    { selected: Array.isArray(record.temperaments) ? record.temperaments : [], catalog: TEMPERAMENT_OPTIONS },
  ];

  const matchMap = new Map<string, CaseIndicatorOption[]>();

  for (const bucket of buckets) {
    for (const selId of bucket.selected) {
      const opt = bucket.catalog.find((c) => c.id === selId);
      if (!opt || opt.saltIds.length === 0) continue;
      for (const sId of opt.saltIds) {
        const list = matchMap.get(sId) || [];
        if (!list.some((item) => item.id === opt.id)) {
          list.push(opt);
        }
        matchMap.set(sId, list);
      }
    }
  }

  return Array.from(matchMap.entries())
    .map(([saltId, matchedIndicators]) => ({
      saltId,
      score: matchedIndicators.length,
      matchedIndicators,
    }))
    .sort((a, b) => b.score - a.score);
}

export const CASE_FORM_SAFETY_DISCLAIMER: LocalizedString = {
  en: 'Medical Safety Notice: This Biochemic Case Record Form is intended strictly for personal wellness tracking and qualified practitioner documentation. It does NOT constitute medical diagnosis and must NEVER replace emergency hospital care or a licensed doctor’s prescribed treatment. Seek immediate emergency medical attention for chest pain, breathing difficulty, high persistent fever, trauma, or sudden neurological symptoms.',
  hi: 'चिकित्सा सुरक्षा चेतावनी: यह बायोकेमिक रोगी केस प्रपत्र केवल व्यक्तिगत स्वास्थ्य ट्रैकिंग और योग्य चिकित्सक के दस्तावेज़ीकरण हेतु है। यह किसी चिकित्सकीय निदान का विकल्प नहीं है और कभी भी आपातकालीन अस्पताल सेवा या डॉक्टर द्वारा निर्धारित उपचार का स्थान नहीं ले सकता। सीने में दर्द, सांस लेने में कठिनाई, तेज बुखार या गंभीर आपात स्थिति में तुरंत अस्पताल जाएं।',
  pa: 'ਮੈਡੀਕਲ ਸੁਰੱਖਿਆ ਚੇਤਾਵਨੀ: ਇਹ ਬਾਇਓਕੈਮਿਕ ਕੇਸ ਰਿਕਾਰਡ ਫਾਰਮ ਕੇਵਲ ਨਿੱਜੀ ਸਿਹਤ ਰਿਕਾਰਡ ਅਤੇ ਯੋਗ ਪ੍ਰੈਕਟੀਸ਼ਨਰ ਦੇ ਦਸਤਾਵੇਜ਼ਾਂ ਲਈ ਹੈ। ਇਹ ਕਿਸੇ ਡਾਕਟਰੀ ਜਾਂਚ ਦਾ ਬਦਲ ਨਹੀਂ ਹੈ ਅਤੇ ਨਾ ਹੀ ਕਦੇ ਐਮਰਜੈਂਸੀ ਹਸਪਤਾਲ ਦੇਖਭਾਲ ਜਾਂ ਡਾਕਟਰ ਦੇ ਇਲਾਜ ਦੀ ਥਾਂ ਲੈ ਸਕਦਾ ਹੈ। ਛਾਤੀ ਵਿੱਚ ਦਰਦ, ਸਾਹ ਦੀ ਤਕਲੀਫ਼ ਜਾਂ ਗੰਭੀਰ ਹਾਲਤ ਵਿੱਚ ਤੁਰੰਤ ਡਾਕਟਰੀ ਸਹਾਇਤਾ ਲਓ।',
};
