import bundledOverrides from '../data/admin_overrides.json';
import {
  BioCombination,
  FacialSign,
  Language,
  LocalizedString,
  TissueSalt,
} from '../types';
import { TISSUE_SALTS } from '../data/saltsData';
import { BIO_COMBINATIONS } from '../data/bioCombinationsData';
import { FACIAL_SIGNS } from '../data/facialSignsData';
import { TONGUE_SIGNS, TongueSignIndicator } from '../data/tongueSignsData';
import {
  VaniItem,
  CUSTOM_VANIS_STORAGE_KEY,
  loadCustomAmritvaniEntries,
  saveCustomAmritvaniEntries,
} from '../data/amritvaniData';

export const ADMIN_OVERRIDES_STORAGE_KEY = 'biochem_admin_overrides_v1';

export type PartialLocalized = Partial<Record<Language, string>>;
export type PartialLocalizedList = Partial<Record<Language, string[]>>;

export interface AdminSaltOverride {
  tagline?: PartialLocalized;
  psychologicalMindProfile?: PartialLocalized;
  physiologicalAffinity?: PartialLocalized;
  ayurvedicDoshicAffinity?: PartialLocalized;
  guidingSymptoms?: PartialLocalizedList;
  modalities?: {
    aggravation?: PartialLocalizedList;
    amelioration?: PartialLocalizedList;
  };
  constitutionalDosageGuide?: {
    potency3X?: PartialLocalized;
    potency6X?: PartialLocalized;
    potency12X?: PartialLocalized;
    potency200X?: PartialLocalized;
  };
  clinicalNotes?: PartialLocalized;
}

export interface AdminBioCombinationOverride {
  title?: PartialLocalized;
  indications?: PartialLocalizedList;
  dosage?: PartialLocalized;
  clinicalNote?: PartialLocalized;
}

export interface AdminFacialSignOverride {
  zoneLabel?: PartialLocalized;
  signName?: PartialLocalized;
  visualDescription?: PartialLocalized;
  saltDeficiencyId?: string;
  clinicalPathology?: PartialLocalized;
  restorationTip?: PartialLocalized;
}

export interface AdminTongueSignOverride {
  shortLabel?: PartialLocalized;
  appearance?: PartialLocalized;
  tasteOrSensation?: PartialLocalized;
  primarySaltId?: string;
  secondarySaltId?: string;
  bcCodes?: string[];
  clinicalBasis?: PartialLocalized;
  dietGuidance?: PartialLocalized;
}

export interface AdminDosageGuidelines {
  adult?: PartialLocalized;
  child?: PartialLocalized;
  infant?: PartialLocalized;
  generalRule?: PartialLocalized;
  potency3X?: PartialLocalized;
  potency6X?: PartialLocalized;
  potency12X?: PartialLocalized;
  potency200X?: PartialLocalized;
}

export type AssistantRuleDomain =
  | 'respiratory_fever'
  | 'head_nerves'
  | 'digestive'
  | 'pain_joints'
  | 'skin_dental'
  | 'womens_general';

export interface AdminAssistantRule {
  id: string;
  label: string;
  domain: AssistantRuleDomain;
  keywords: string[];
  saltIds: string[];
  bcCodes: string[];
  guidance: PartialLocalized;
  enabled: boolean;
}

export interface AdminOverridesPayload {
  version?: number;
  updatedAt?: string;
  salts?: Record<string, AdminSaltOverride>;
  bioCombinations?: Record<string, AdminBioCombinationOverride>;
  facialSigns?: Record<string, AdminFacialSignOverride>;
  tongueSigns?: Record<string, AdminTongueSignOverride>;
  dosageGuidelines?: AdminDosageGuidelines;
  assistantRules?: AdminAssistantRule[];
  customVanis?: VaniItem[];
  customAnnouncements?: PartialLocalized;
}

export const DEFAULT_DOSAGE_GUIDELINES: Record<keyof AdminDosageGuidelines, LocalizedString> = {
  adult: {
    en: 'Adults: 4 tablets dissolved slowly under the tongue or in warm water, 3 times daily.',
    hi: 'वयस्क: ४ गोलियां जीभ के नीचे धीरे-धीरे घोलकर या गुनगुने पानी में दिन में ३ बार।',
    pa: 'ਬਾਲਗ: 4 ਗੋਲੀਆਂ ਜੀਭ ਦੇ ਹੇਠਾਂ ਜਾਂ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਦਿਨ ਵਿੱਚ 3 ਵਾਰ।',
  },
  child: {
    en: 'Children (5–12 yrs): 2 tablets dissolved in a spoon of warm water, 3 times daily.',
    hi: 'बच्चे (५–१२ वर्ष): २ गोलियां एक चम्मच गुनगुने पानी में घोलकर दिन में ३ बार।',
    pa: 'ਬੱਚੇ (5–12 ਸਾਲ): 2 ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਦਿਨ ਵਿੱਚ 3 ਵਾਰ।',
  },
  infant: {
    en: 'Infants / Toddlers (0–5 yrs): Never give dry tablets. Dissolve completely in boiled, cooled clean water under practitioner guidance.',
    hi: 'शिशु (०–५ वर्ष): कभी भी सूखी गोली सीधे न दें। हमेशा उबालकर ठंडे किए स्वच्छ पानी में पूर्णतः घोलकर चिकित्सक की सलाह से दें।',
    pa: 'ਛੋਟੇ ਬੱਚੇ (0–5 ਸਾਲ): ਕਦੇ ਵੀ ਸੁੱਕੀ ਗੋਲੀ ਸਿੱਧੀ ਨਾ ਦਿਓ। ਹਮੇਸ਼ਾ ਉਬਾਲ ਕੇ ਠੰਢੇ ਕੀਤੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਮਾਹਿਰ ਦੀ ਸਲਾਹ ਨਾਲ ਦਿਓ।',
  },
  generalRule: {
    en: 'Take 15–20 minutes before or after meals. Avoid camphor, strong mint, coffee, or raw onion 30 minutes around dosing.',
    hi: 'भोजन से १५–२० मिनट आगे या पीछे स्वच्छ मुंह से लें। दवा के ३० मिनट आगे-पीछे कपूर, पुदीना, तेज कॉफी या कच्चे प्याज से बचें।',
    pa: 'ਭੋਜਨ ਤੋਂ 15–20 ਮਿੰਟ ਪਹਿਲਾਂ ਜਾਂ ਬਾਅਦ ਲਓ। ਦਵਾਈ ਦੇ 30 ਮਿੰਟ ਅੱਗੇ-ਪਿੱਛੇ ਕਪੂਰ, ਪੁਦੀਨਾ ਤੇ ਤੇਜ਼ ਕੌਫੀ ਤੋਂ ਬਚੋ।',
  },
  potency3X: {
    en: '3X — Material/tissue deficiency, acute swelling, hard indurations, and first-aid Bio-Combinations.',
    hi: '3X — भौतिक ऊतक कमी, तीव्र सूजन, कठोर गिल्टियों व अधिकांश बायो-कॉम्बिनेशन हेतु।',
    pa: '3X — ਸਰੀਰਕ ਘਾਟ, ਤੇਜ਼ ਸੋਜ, ਸਖ਼ਤ ਗਿਲਟੀਆਂ ਤੇ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ਲਈ।',
  },
  potency6X: {
    en: '6X — Universal standard clinical potency for everyday cellular balance and most acute/sub-acute complaints.',
    hi: '6X — सामान्य दैनिक कोशिका संतुलन व अधिकांश रोगों हेतु सर्वाधिक प्रचलित मानक शक्ति।',
    pa: '6X — ਰੋਜ਼ਾਨਾ ਸੈੱਲ ਸੰਤੁਲਨ ਤੇ ਜ਼ਿਆਦਾਤਰ ਤਕਲੀਫ਼ਾਂ ਲਈ ਮਿਆਰੀ ਸ਼ਕਤੀ।',
  },
  potency12X: {
    en: '12X — Chronic, nervous, recurring, or deep constitutional imbalances (longer steady course).',
    hi: '12X — पुराने, स्नायविक, बार-बार लौटने वाले या गहरे संवैधानिक असंतुलन हेतु।',
    pa: '12X — ਪੁਰਾਣੇ, ਨਸਾਂ ਦੇ ਤੇ ਵਾਰ-ਵਾਰ ਆਉਣ ਵਾਲੇ ਰੋਗਾਂ ਲਈ।',
  },
  potency200X: {
    en: '200X — Rare high constitutional potency; use strictly under qualified practitioner supervision.',
    hi: '200X — उच्च संवैधानिक शक्ति; केवल योग्य होम्योपैथ/चिकित्सक के मार्गदर्शन में ही लें।',
    pa: '200X — ਉੱਚ ਸ਼ਕਤੀ; ਕੇਵਲ ਯੋਗ ਮਾਹਿਰ ਦੀ ਨਿਗਰਾਨੀ ਹੇਠ ਹੀ ਵਰਤੋ।',
  },
};

export const DEFAULT_ASSISTANT_RULE_PRESETS: AdminAssistantRule[] = [
  {
    id: 'rule_fever',
    label: 'Fever / Bukhar / Tap',
    domain: 'respiratory_fever',
    keywords: ['fever', 'bukhar', 'bukhaar', 'tap', 'temperature', 'chill', 'बुखार', 'ताप', 'ਬੁਖਾਰ'],
    saltIds: ['ferr-phos', 'kali-mur', 'nat-sulph', 'kali-phos'],
    bcCodes: ['BC-11', 'BC-6'],
    guidance: {
      en: 'First-stage inflammatory fever responds classically to Ferrum Phos 6X alternating with BC-11 in warm water.',
      hi: 'बुखार की प्रथम अवस्था में फेरम फॉस 6X व BC-11 को गुनगुने पानी में लेने की पारंपरिक सलाह है।',
      pa: 'ਬੁਖਾਰ ਦੀ ਸ਼ੁਰੂਆਤ ਵਿੱਚ ਫੈਰਮ ਫਾਸ 6X ਅਤੇ BC-11 ਕੋਸੇ ਪਾਣੀ ਨਾਲ ਲਓ।',
    },
    enabled: true,
  },
  {
    id: 'rule_cold_cough',
    label: 'Cold / Cough / Sinus / Balgam',
    domain: 'respiratory_fever',
    keywords: ['cold', 'cough', 'coryza', 'sardi', 'zukam', 'khansi', 'sinus', 'phlegm', 'balgam', 'सर्दी', 'जुकाम', 'खांसी', 'बलगम', 'ਜ਼ੁਕਾਮ', 'ਖੰਘ'],
    saltIds: ['ferr-phos', 'kali-mur', 'kali-sulph', 'nat-mur', 'nat-sulph'],
    bcCodes: ['BC-5', 'BC-6'],
    guidance: {
      en: 'Match discharge color: watery → Nat Mur, thick white → Kali Mur, yellow-green → Kali Sulph.',
      hi: 'स्राव का रंग देखें: पानी जैसा → नैट्रम म्यूर, गाढ़ा सफेद → काली म्यूर, पीला-हरा → काली सल्फ।',
      pa: 'ਰਿਸਾਅ ਦਾ ਰੰਗ ਦੇਖੋ: ਪਾਣੀ ਵਰਗਾ → ਨੈਟਰਮ ਮਿਊਰ, ਚਿੱਟਾ → ਕਾਲੀ ਮਿਊਰ, ਪੀਲਾ-ਹਰਾ → ਕਾਲੀ ਸਲਫ।',
    },
    enabled: true,
  },
  {
    id: 'rule_throat',
    label: 'Sore Throat / Tonsils',
    domain: 'respiratory_fever',
    keywords: ['tonsil', 'throat', 'gala', 'kharash', 'hoarse', 'swallow', 'गला', 'टॉन्सिल', 'ਗਲਾ'],
    saltIds: ['ferr-phos', 'kali-mur', 'calc-fluor'],
    bcCodes: ['BC-10', 'BC-6'],
    guidance: {
      en: 'Red inflamed throat → Ferrum Phos; swollen white-coated tonsils → Kali Mur + BC-10.',
      hi: 'लाल व जलनयुक्त गला → फेरम फॉस; सफेद लेप या सूजे टॉन्सिल → काली म्यूर + BC-10।',
      pa: 'ਲਾਲ ਗਲਾ → ਫੈਰਮ ਫਾਸ; ਸੁੱਜੇ ਟਾਂਸਿਲ → ਕਾਲੀ ਮਿਊਰ + BC-10।',
    },
    enabled: true,
  },
  {
    id: 'rule_headache',
    label: 'Headache / Migraine',
    domain: 'head_nerves',
    keywords: ['headache', 'migraine', 'sar dard', 'sir dard', 'chakkar', 'vertigo', 'सिरदर्द', 'माइग्रेन', 'चक्कर', 'ਸਿਰਦਰਦ', 'ਚੱਕਰ'],
    saltIds: ['kali-phos', 'nat-mur', 'mag-phos', 'ferr-phos'],
    bcCodes: ['BC-12', 'BC-16'],
    guidance: {
      en: 'Stress/nerve headache → Kali Phos; sun/throbbing → Nat Mur; sharp relieved by warmth → Mag Phos.',
      hi: 'तनाव से सिरदर्द → काली फॉस; धूप से → नैट्रम म्यूर; गर्माहट से आराम → मैग फॉस।',
      pa: 'ਤਣਾਅ ਨਾਲ ਸਿਰਦਰਦ → ਕਾਲੀ ਫਾਸ; ਧੁੱਪ ਨਾਲ → ਨੈਟਰਮ ਮਿਊਰ; ਗਰਮਾਹਟ ਨਾਲ ਆਰਾਮ → ਮੈਗ ਫਾਸ।',
    },
    enabled: true,
  },
  {
    id: 'rule_stress_sleep',
    label: 'Stress / Anxiety / Insomnia',
    domain: 'head_nerves',
    keywords: ['stress', 'anxiety', 'worry', 'tension', 'insomnia', 'sleep', 'neend', 'fatigue', 'kamzori', 'चिंता', 'तनाव', 'नींद', 'अनिद्रा', 'थकान', 'ਚਿੰਤਾ', 'ਨੀਂਦ'],
    saltIds: ['kali-phos', 'calc-phos', 'nat-mur'],
    bcCodes: ['BC-16', 'BC-24', 'BC-28'],
    guidance: {
      en: 'Kali Phos 6X or 12X is the primary nerve nutrient for mental fatigue, exam strain, and sleeplessness.',
      hi: 'मानसिक थकान, परीक्षा तनाव व अनिद्रा हेतु काली फॉस 6X या 12X प्रमुख स्नायु पोषक है।',
      pa: 'ਮਾਨਸਿਕ ਥਕਾਵਟ ਤੇ ਨੀਂਦ ਨਾ ਆਉਣ ਲਈ ਕਾਲੀ ਫਾਸ 6X ਜਾਂ 12X ਮੁੱਖ ਲੂਣ ਹੈ।',
    },
    enabled: true,
  },
  {
    id: 'rule_acidity_gas',
    label: 'Acidity / Gas / Bloating',
    domain: 'digestive',
    keywords: ['acid', 'acidity', 'gas', 'flatulence', 'bloating', 'heartburn', 'sour', 'reflux', 'pet', 'एसिडिटी', 'गैस', 'पेट', 'खट्टी डकार', 'ਐਸਿਡਿਟੀ', 'ਗੈਸ'],
    saltIds: ['nat-phos', 'nat-sulph', 'mag-phos'],
    bcCodes: ['BC-25', 'BC-3'],
    guidance: {
      en: 'Sour belching & golden-yellow tongue → Nat Phos 6X; cramping gas relieved by warm water → Mag Phos 6X.',
      hi: 'खट्टी डकार व पीली जीभ → नैट्रम फॉस 6X; गर्म पानी से आराम मिलने वाली गैस/ऐंठन → मैग फॉस 6X।',
      pa: 'ਖੱਟੇ ਡਕਾਰ ਤੇ ਪੀਲੀ ਜੀਭ → ਨੈਟਰਮ ਫਾਸ 6X; ਗੈਸ ਤੇ ਮਰੋੜ ਲਈ → ਮੈਗ ਫਾਸ 6X।',
    },
    enabled: true,
  },
  {
    id: 'rule_constipation_piles',
    label: 'Constipation / Piles',
    domain: 'digestive',
    keywords: ['constipation', 'kabz', 'kabj', 'piles', 'hemorrhoid', 'bawaseer', 'fissure', 'कब्ज', 'बवासीर', 'ਕਬਜ਼', 'ਬਵਾਸੀਰ'],
    saltIds: ['calc-fluor', 'nat-mur', 'silicea'],
    bcCodes: ['BC-4', 'BC-17'],
    guidance: {
      en: 'Dry hard stool → Nat Mur + BC-4; relaxed veins / hard piles → Calc Fluor + BC-17.',
      hi: 'सूखा कठोर मल → नैट्रम म्यूर + BC-4; उभरी नसें व मस्से → कैल्केरिया फ्लोर + BC-17।',
      pa: 'ਸਖ਼ਤ ਕਬਜ਼ → ਨੈਟਰਮ ਮਿਊਰ + BC-4; ਬਵਾਸੀਰ → ਕੈਲਕੇਰੀਆ ਫਲੋਰ + BC-17।',
    },
    enabled: true,
  },
  {
    id: 'rule_joints_pain',
    label: 'Joints / Knee / Back / Uric Acid',
    domain: 'pain_joints',
    keywords: ['joint', 'arthritis', 'knee', 'ghutna', 'back', 'kamar', 'sciatica', 'gout', 'uric', 'pain', 'dard', 'जोड़', 'घुटने', 'कमर', 'गठिया', 'दर्द', 'ਜੋੜ', 'ਗੋਡੇ'],
    saltIds: ['mag-phos', 'calc-fluor', 'nat-phos', 'calc-phos'],
    bcCodes: ['BC-19', 'BC-3'],
    guidance: {
      en: 'Warmth-relieved cramps → Mag Phos 6X; uric-acid stiffness → Nat Phos; joint elasticity → Calc Fluor.',
      hi: 'सिकाई से घटता दर्द → मैग फॉस 6X; यूरिक एसिड जकड़न → नैट्रम फॉस; लचीलापन → कैल्केरिया फ्लोर।',
      pa: 'ਸੇਕ ਨਾਲ ਆਰਾਮ → ਮੈਗ ਫਾਸ 6X; ਯੂਰਿਕ ਐਸਿਡ → ਨੈਟਰਮ ਫਾਸ; ਲਚਕ → ਕੈਲਕੇਰੀਆ ਫਲੋਰ।',
    },
    enabled: true,
  },
  {
    id: 'rule_skin_pus',
    label: 'Skin / Acne / Eczema / Pus',
    domain: 'skin_dental',
    keywords: ['skin', 'acne', 'pimple', 'eczema', 'itch', 'khujli', 'boil', 'pus', 'dandruff', 'hair', 'त्वचा', 'मुंहासे', 'खुजली', 'फोड़ा', 'पस', 'ਚਮੜੀ', 'ਖੁਜਲੀ'],
    saltIds: ['calc-sulph', 'silicea', 'kali-sulph', 'nat-mur'],
    bcCodes: ['BC-20'],
    guidance: {
      en: 'Active yellow pus with opening → Calc Sulph; lingering unripe boil / brittle hair-nails → Silicea; scaling flakes → Kali Sulph.',
      hi: 'पीला मवाद निकलता फोड़ा → कैल्केरिया सल्फ; पका न हो/नाजुक बाल-नाखून → साइलीशिया; पपड़ी/रूसी → काली सल्फ।',
      pa: 'ਪੀਲਾ ਪਸ → ਕੈਲਕੇਰੀਆ ਸਲਫ; ਨਾਜ਼ੁਕ ਵਾਲ/ਨਹੁੰ → ਸਿਲੀਸ਼ੀਆ; ਸਿਕਰੀ → ਕਾਲੀ ਸਲਫ।',
    },
    enabled: true,
  },
  {
    id: 'rule_womens_general',
    label: 'Menses / Anemia / Sugar Support',
    domain: 'womens_general',
    keywords: ['period', 'menses', 'mahwari', 'pcod', 'leucorrhoea', 'anemia', 'hemoglobin', 'diabetes', 'sugar', 'माहवारी', 'सफेद पानी', 'खून की कमी', 'मधुमेह', 'ਮਹਾਵਾਰੀ', 'ਖੂਨ ਦੀ ਕਮੀ'],
    saltIds: ['mag-phos', 'calc-phos', 'ferr-phos', 'kali-phos'],
    bcCodes: ['BC-15', 'BC-1', 'BC-13', 'BC-7'],
    guidance: {
      en: 'Period cramps → Mag Phos (Hot 8) / BC-15; low hemoglobin → BC-1; white discharge → BC-13; sugar support → BC-7.',
      hi: 'माहवारी दर्द → मैग फॉस / BC-15; खून की कमी → BC-1; सफेद पानी → BC-13; शुगर सहायक → BC-7।',
      pa: 'ਮਹਾਵਾਰੀ ਦਰਦ → ਮੈਗ ਫਾਸ / BC-15; ਖੂਨ ਦੀ ਕਮੀ → BC-1; ਸਫ਼ੈਦ ਪਾਣੀ → BC-13; ਸ਼ੂਗਰ ਸਹਾਇਕ → BC-7।',
    },
    enabled: true,
  },
];

function normalizeOverrides(raw: unknown): AdminOverridesPayload {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {};
  }
  return raw as AdminOverridesPayload;
}

function coerceLocalizedString(raw: unknown, fallback = ''): LocalizedString {
  if (typeof raw === 'string') {
    const s = raw.trim() || fallback;
    return { en: s, hi: s, pa: s };
  }
  if (raw && typeof raw === 'object') {
    const r = raw as Record<string, unknown>;
    const en = typeof r.en === 'string' ? r.en : typeof r.hi === 'string' ? r.hi : typeof r.pa === 'string' ? r.pa : fallback;
    const hi = typeof r.hi === 'string' ? r.hi : en;
    const pa = typeof r.pa === 'string' ? r.pa : hi;
    return { en, hi, pa };
  }
  return { en: fallback, hi: fallback, pa: fallback };
}

function sanitizeCustomVanisList(rawList: unknown[]): VaniItem[] {
  return rawList
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item, idx) => ({
      id: typeof item.id === 'string' && item.id.trim() ? item.id.trim() : `custom_vani_${Date.now()}_${idx}`,
      title: coerceLocalizedString(item.title, 'Amrit Vani'),
      vaniText: coerceLocalizedString(item.vaniText),
      bhavarth: coerceLocalizedString(item.bhavarth),
      healthWisdom: coerceLocalizedString(item.healthWisdom),
      isCustom: true,
    }))
    .filter((v) => v.vaniText.en.trim() || v.vaniText.hi.trim() || v.vaniText.pa.trim());
}

export function validateOverridesPayload(raw: unknown): {
  ok: boolean;
  payload?: AdminOverridesPayload;
  error?: string;
} {
  if (Array.isArray(raw)) {
    const vanis = sanitizeCustomVanisList(raw);
    if (vanis.length === 0) {
      return { ok: false, error: 'JSON array did not contain valid Amrit Vani entries.' };
    }
    return { ok: true, payload: { version: 2, customVanis: vanis } };
  }
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'JSON root must be an object ({ ... }).' };
  }
  const obj = raw as Record<string, unknown>;
  const allowedObjectKeys = [
    'salts',
    'bioCombinations',
    'facialSigns',
    'tongueSigns',
    'dosageGuidelines',
    'customAnnouncements',
  ];
  for (const key of allowedObjectKeys) {
    if (obj[key] !== undefined && (typeof obj[key] !== 'object' || obj[key] === null || Array.isArray(obj[key]))) {
      return { ok: false, error: `Field "${key}" must be a JSON object.` };
    }
  }
  if (obj.assistantRules !== undefined && !Array.isArray(obj.assistantRules)) {
    return { ok: false, error: 'Field "assistantRules" must be an array.' };
  }
  if (obj.customVanis !== undefined && !Array.isArray(obj.customVanis)) {
    return { ok: false, error: 'Field "customVanis" must be an array.' };
  }
  const payload: AdminOverridesPayload = {
    ...(obj as AdminOverridesPayload),
    ...(Array.isArray(obj.customVanis)
      ? { customVanis: sanitizeCustomVanisList(obj.customVanis) }
      : {}),
  };
  return { ok: true, payload };
}

export function loadLocalPreviewOverrides(): AdminOverridesPayload | null {
  try {
    const raw = localStorage.getItem(ADMIN_OVERRIDES_STORAGE_KEY);
    if (!raw) return null;
    return normalizeOverrides(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function saveLocalPreviewOverrides(payload: AdminOverridesPayload): void {
  const clean: AdminOverridesPayload = {
    ...payload,
    version: 2,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(ADMIN_OVERRIDES_STORAGE_KEY, JSON.stringify(clean));
  if (payload.customVanis !== undefined) {
    saveCustomAmritvaniEntries(payload.customVanis);
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('biochem_overrides_updated'));
  }
}

export function clearLocalPreviewOverrides(): void {
  try {
    localStorage.removeItem(ADMIN_OVERRIDES_STORAGE_KEY);
    localStorage.removeItem(CUSTOM_VANIS_STORAGE_KEY);
  } catch {
    // ignore
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('biochem_overrides_updated'));
  }
}

/**
 * Priority order:
 * 1. Local browser preview (`localStorage`)
 * 2. Bundled `src/data/admin_overrides.json`
 * 3. Hardcoded default records (`src/data/*`)
 */
export function getActiveAdminOverrides(): AdminOverridesPayload {
  const bundled = normalizeOverrides(bundledOverrides);
  const local = loadLocalPreviewOverrides();
  const deviceCustomVanis = loadCustomAmritvaniEntries();

  const mergedVanisMap = new Map<string, VaniItem>();
  for (const v of bundled.customVanis || []) mergedVanisMap.set(v.id, v);
  for (const v of deviceCustomVanis) mergedVanisMap.set(v.id, v);
  for (const v of local?.customVanis || []) mergedVanisMap.set(v.id, v);
  const mergedCustomVanis = Array.from(mergedVanisMap.values());

  if (!local) {
    return mergedCustomVanis.length > 0
      ? { ...bundled, customVanis: mergedCustomVanis }
      : bundled;
  }

  return {
    version: local.version ?? bundled.version ?? 2,
    updatedAt: local.updatedAt ?? bundled.updatedAt,
    salts: {
      ...(bundled.salts || {}),
      ...(local.salts || {}),
    },
    bioCombinations: {
      ...(bundled.bioCombinations || {}),
      ...(local.bioCombinations || {}),
    },
    facialSigns: {
      ...(bundled.facialSigns || {}),
      ...(local.facialSigns || {}),
    },
    tongueSigns: {
      ...(bundled.tongueSigns || {}),
      ...(local.tongueSigns || {}),
    },
    dosageGuidelines: {
      ...(bundled.dosageGuidelines || {}),
      ...(local.dosageGuidelines || {}),
    },
    assistantRules:
      local.assistantRules !== undefined
        ? local.assistantRules
        : bundled.assistantRules,
    ...(mergedCustomVanis.length > 0 ? { customVanis: mergedCustomVanis } : {}),
    customAnnouncements: {
      ...(bundled.customAnnouncements || {}),
      ...(local.customAnnouncements || {}),
    },
  };
}

export function getMergedTissueSalts(): TissueSalt[] {
  const overrides = getActiveAdminOverrides();
  if (!overrides.salts) return TISSUE_SALTS;

  return TISSUE_SALTS.map((salt) => {
    const patch = overrides.salts?.[salt.id];
    if (!patch) return salt;
    return {
      ...salt,
      tagline: { ...salt.tagline, ...(patch.tagline || {}) },
      psychologicalMindProfile: {
        ...salt.psychologicalMindProfile,
        ...(patch.psychologicalMindProfile || {}),
      },
      physiologicalAffinity: {
        ...salt.physiologicalAffinity,
        ...(patch.physiologicalAffinity || {}),
      },
      ayurvedicDoshicAffinity: {
        ...salt.ayurvedicDoshicAffinity,
        ...(patch.ayurvedicDoshicAffinity || {}),
      },
      guidingSymptoms: {
        en: patch.guidingSymptoms?.en ?? salt.guidingSymptoms.en,
        hi: patch.guidingSymptoms?.hi ?? salt.guidingSymptoms.hi,
        pa: patch.guidingSymptoms?.pa ?? salt.guidingSymptoms.pa,
      },
      modalities: {
        aggravation: {
          en: patch.modalities?.aggravation?.en ?? salt.modalities.aggravation.en,
          hi: patch.modalities?.aggravation?.hi ?? salt.modalities.aggravation.hi,
          pa: patch.modalities?.aggravation?.pa ?? salt.modalities.aggravation.pa,
        },
        amelioration: {
          en: patch.modalities?.amelioration?.en ?? salt.modalities.amelioration.en,
          hi: patch.modalities?.amelioration?.hi ?? salt.modalities.amelioration.hi,
          pa: patch.modalities?.amelioration?.pa ?? salt.modalities.amelioration.pa,
        },
      },
      constitutionalDosageGuide: {
        potency3X: {
          ...salt.constitutionalDosageGuide.potency3X,
          ...(patch.constitutionalDosageGuide?.potency3X || {}),
        },
        potency6X: {
          ...salt.constitutionalDosageGuide.potency6X,
          ...(patch.constitutionalDosageGuide?.potency6X || {}),
        },
        potency12X: {
          ...salt.constitutionalDosageGuide.potency12X,
          ...(patch.constitutionalDosageGuide?.potency12X || {}),
        },
        potency200X: {
          ...salt.constitutionalDosageGuide.potency200X,
          ...(patch.constitutionalDosageGuide?.potency200X || {}),
        },
      },
    };
  });
}

export function getMergedBioCombinations(): BioCombination[] {
  const overrides = getActiveAdminOverrides();
  if (!overrides.bioCombinations) return BIO_COMBINATIONS;

  return BIO_COMBINATIONS.map((bc) => {
    const patch = overrides.bioCombinations?.[bc.code];
    if (!patch) return bc;
    return {
      ...bc,
      title: { ...bc.title, ...(patch.title || {}) },
      indications: {
        en: patch.indications?.en ?? bc.indications.en,
        hi: patch.indications?.hi ?? bc.indications.hi,
        pa: patch.indications?.pa ?? bc.indications.pa,
      },
      dosage: { ...bc.dosage, ...(patch.dosage || {}) },
      clinicalNote: { ...bc.clinicalNote, ...(patch.clinicalNote || {}) },
    };
  });
}

export function getMergedFacialSigns(): FacialSign[] {
  const overrides = getActiveAdminOverrides();
  if (!overrides.facialSigns) return FACIAL_SIGNS;

  return FACIAL_SIGNS.map((fs) => {
    const patch = overrides.facialSigns?.[fs.id];
    if (!patch) return fs;
    return {
      ...fs,
      zoneLabel: { ...fs.zoneLabel, ...(patch.zoneLabel || {}) },
      signName: { ...fs.signName, ...(patch.signName || {}) },
      visualDescription: {
        ...fs.visualDescription,
        ...(patch.visualDescription || {}),
      },
      saltDeficiencyId: patch.saltDeficiencyId || fs.saltDeficiencyId,
      clinicalPathology: {
        ...fs.clinicalPathology,
        ...(patch.clinicalPathology || {}),
      },
      restorationTip: { ...fs.restorationTip, ...(patch.restorationTip || {}) },
    };
  });
}

export function getMergedTongueSigns(): TongueSignIndicator[] {
  const overrides = getActiveAdminOverrides();
  if (!overrides.tongueSigns) return TONGUE_SIGNS;

  return TONGUE_SIGNS.map((ts) => {
    const patch = overrides.tongueSigns?.[ts.id];
    if (!patch) return ts;
    return {
      ...ts,
      shortLabel: { ...ts.shortLabel, ...(patch.shortLabel || {}) },
      appearance: { ...ts.appearance, ...(patch.appearance || {}) },
      tasteOrSensation: {
        ...ts.tasteOrSensation,
        ...(patch.tasteOrSensation || {}),
      },
      primarySaltId: patch.primarySaltId || ts.primarySaltId,
      secondarySaltId:
        patch.secondarySaltId !== undefined ? patch.secondarySaltId : ts.secondarySaltId,
      bcCodes: patch.bcCodes ?? ts.bcCodes,
      clinicalBasis: { ...ts.clinicalBasis, ...(patch.clinicalBasis || {}) },
      dietGuidance: { ...ts.dietGuidance, ...(patch.dietGuidance || {}) },
    };
  });
}

export function getActiveDosageGuidelines(): Record<keyof AdminDosageGuidelines, LocalizedString> {
  const overrides = getActiveAdminOverrides();
  const g = overrides.dosageGuidelines || {};
  return {
    adult: { ...DEFAULT_DOSAGE_GUIDELINES.adult, ...(g.adult || {}) },
    child: { ...DEFAULT_DOSAGE_GUIDELINES.child, ...(g.child || {}) },
    infant: { ...DEFAULT_DOSAGE_GUIDELINES.infant, ...(g.infant || {}) },
    generalRule: { ...DEFAULT_DOSAGE_GUIDELINES.generalRule, ...(g.generalRule || {}) },
    potency3X: { ...DEFAULT_DOSAGE_GUIDELINES.potency3X, ...(g.potency3X || {}) },
    potency6X: { ...DEFAULT_DOSAGE_GUIDELINES.potency6X, ...(g.potency6X || {}) },
    potency12X: { ...DEFAULT_DOSAGE_GUIDELINES.potency12X, ...(g.potency12X || {}) },
    potency200X: { ...DEFAULT_DOSAGE_GUIDELINES.potency200X, ...(g.potency200X || {}) },
  };
}

export function getActiveAssistantRules(): AdminAssistantRule[] {
  const overrides = getActiveAdminOverrides();
  if (overrides.assistantRules && overrides.assistantRules.length > 0) {
    return overrides.assistantRules;
  }
  return DEFAULT_ASSISTANT_RULE_PRESETS;
}

/**
 * Generates a complete, pre-populated JSON snapshot containing all 12 salts,
 * BC 1–28, Face & Tongue signs, dosage guidelines, and Veda Assistant rules
 * merged with current draft edits.
 */
export function buildFullPreloadedOverrides(
  draft: AdminOverridesPayload
): AdminOverridesPayload {
  const salts: Record<string, AdminSaltOverride> = {};
  for (const s of TISSUE_SALTS) {
    const p = draft.salts?.[s.id];
    salts[s.id] = {
      tagline: { ...s.tagline, ...(p?.tagline || {}) },
      psychologicalMindProfile: {
        ...s.psychologicalMindProfile,
        ...(p?.psychologicalMindProfile || {}),
      },
      physiologicalAffinity: {
        ...s.physiologicalAffinity,
        ...(p?.physiologicalAffinity || {}),
      },
      ayurvedicDoshicAffinity: {
        ...s.ayurvedicDoshicAffinity,
        ...(p?.ayurvedicDoshicAffinity || {}),
      },
      guidingSymptoms: {
        en: p?.guidingSymptoms?.en ?? s.guidingSymptoms.en,
        hi: p?.guidingSymptoms?.hi ?? s.guidingSymptoms.hi,
        pa: p?.guidingSymptoms?.pa ?? s.guidingSymptoms.pa,
      },
      modalities: {
        aggravation: {
          en: p?.modalities?.aggravation?.en ?? s.modalities.aggravation.en,
          hi: p?.modalities?.aggravation?.hi ?? s.modalities.aggravation.hi,
          pa: p?.modalities?.aggravation?.pa ?? s.modalities.aggravation.pa,
        },
        amelioration: {
          en: p?.modalities?.amelioration?.en ?? s.modalities.amelioration.en,
          hi: p?.modalities?.amelioration?.hi ?? s.modalities.amelioration.hi,
          pa: p?.modalities?.amelioration?.pa ?? s.modalities.amelioration.pa,
        },
      },
      constitutionalDosageGuide: {
        potency3X: {
          ...s.constitutionalDosageGuide.potency3X,
          ...(p?.constitutionalDosageGuide?.potency3X || {}),
        },
        potency6X: {
          ...s.constitutionalDosageGuide.potency6X,
          ...(p?.constitutionalDosageGuide?.potency6X || {}),
        },
        potency12X: {
          ...s.constitutionalDosageGuide.potency12X,
          ...(p?.constitutionalDosageGuide?.potency12X || {}),
        },
        potency200X: {
          ...s.constitutionalDosageGuide.potency200X,
          ...(p?.constitutionalDosageGuide?.potency200X || {}),
        },
      },
      ...(p?.clinicalNotes ? { clinicalNotes: p.clinicalNotes } : {}),
    };
  }

  const bioCombinations: Record<string, AdminBioCombinationOverride> = {};
  for (const bc of BIO_COMBINATIONS) {
    const p = draft.bioCombinations?.[bc.code];
    bioCombinations[bc.code] = {
      title: { ...bc.title, ...(p?.title || {}) },
      indications: {
        en: p?.indications?.en ?? bc.indications.en,
        hi: p?.indications?.hi ?? bc.indications.hi,
        pa: p?.indications?.pa ?? bc.indications.pa,
      },
      dosage: { ...bc.dosage, ...(p?.dosage || {}) },
      clinicalNote: { ...bc.clinicalNote, ...(p?.clinicalNote || {}) },
    };
  }

  const facialSigns: Record<string, AdminFacialSignOverride> = {};
  for (const fs of FACIAL_SIGNS) {
    const p = draft.facialSigns?.[fs.id];
    facialSigns[fs.id] = {
      zoneLabel: { ...fs.zoneLabel, ...(p?.zoneLabel || {}) },
      signName: { ...fs.signName, ...(p?.signName || {}) },
      visualDescription: {
        ...fs.visualDescription,
        ...(p?.visualDescription || {}),
      },
      saltDeficiencyId: p?.saltDeficiencyId || fs.saltDeficiencyId,
      clinicalPathology: {
        ...fs.clinicalPathology,
        ...(p?.clinicalPathology || {}),
      },
      restorationTip: { ...fs.restorationTip, ...(p?.restorationTip || {}) },
    };
  }

  const tongueSigns: Record<string, AdminTongueSignOverride> = {};
  for (const ts of TONGUE_SIGNS) {
    const p = draft.tongueSigns?.[ts.id];
    tongueSigns[ts.id] = {
      shortLabel: { ...ts.shortLabel, ...(p?.shortLabel || {}) },
      appearance: { ...ts.appearance, ...(p?.appearance || {}) },
      tasteOrSensation: {
        ...ts.tasteOrSensation,
        ...(p?.tasteOrSensation || {}),
      },
      primarySaltId: p?.primarySaltId || ts.primarySaltId,
      secondarySaltId: p?.secondarySaltId ?? ts.secondarySaltId,
      bcCodes: p?.bcCodes ?? ts.bcCodes,
      clinicalBasis: { ...ts.clinicalBasis, ...(p?.clinicalBasis || {}) },
      dietGuidance: { ...ts.dietGuidance, ...(p?.dietGuidance || {}) },
    };
  }

  const dosageGuidelines: AdminDosageGuidelines = {};
  (Object.keys(DEFAULT_DOSAGE_GUIDELINES) as Array<keyof AdminDosageGuidelines>).forEach((k) => {
    dosageGuidelines[k] = {
      ...DEFAULT_DOSAGE_GUIDELINES[k],
      ...(draft.dosageGuidelines?.[k] || {}),
    };
  });

  const customVanis =
    draft.customVanis && draft.customVanis.length > 0
      ? draft.customVanis
      : loadCustomAmritvaniEntries();

  return {
    version: 2,
    updatedAt: new Date().toISOString(),
    salts,
    bioCombinations,
    facialSigns,
    tongueSigns,
    dosageGuidelines,
    assistantRules:
      draft.assistantRules && draft.assistantRules.length > 0
        ? draft.assistantRules
        : DEFAULT_ASSISTANT_RULE_PRESETS,
    ...(customVanis.length > 0 ? { customVanis } : {}),
    ...(draft.customAnnouncements
      ? { customAnnouncements: draft.customAnnouncements }
      : {}),
  };
}

export function countOverrideChanges(payload: AdminOverridesPayload): {
  salts: number;
  bcs: number;
  face: number;
  tongue: number;
  dosage: number;
  rules: number;
  vanis: number;
  total: number;
} {
  const salts = Object.keys(payload.salts || {}).length;
  const bcs = Object.keys(payload.bioCombinations || {}).length;
  const face = Object.keys(payload.facialSigns || {}).length;
  const tongue = Object.keys(payload.tongueSigns || {}).length;
  const dosage = Object.keys(payload.dosageGuidelines || {}).length;
  const rules = payload.assistantRules ? payload.assistantRules.length : 0;
  const vanis = (payload.customVanis || []).length;
  return {
    salts,
    bcs,
    face,
    tongue,
    dosage,
    rules,
    vanis,
    total: salts + bcs + face + tongue + dosage + rules + vanis,
  };
}
