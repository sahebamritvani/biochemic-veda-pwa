import { Language, LocalizedString } from '../types';

export type BcFunctionalCategoryId =
  | 'acute_inflammatory'
  | 'digestive_metabolic'
  | 'nervous_vitality'
  | 'structural_regenerative'
  | 'womens_health'
  | 'skin_lymph_elimination'
  | 'comprehensive_cellular';

export interface BcFunctionalCategory {
  id: BcFunctionalCategoryId;
  color: string;
  softBg: string;
  borderColor: string;
  textColorClass: string;
  badgeClass: string;
  name: LocalizedString;
  shortName: LocalizedString;
  description: LocalizedString;
  bcCodes: string[];
}

export interface BcMatrixEntry {
  number: number;
  code: string;
  categoryId: BcFunctionalCategoryId;
  disease: LocalizedString;
  cellularFunction: LocalizedString;
  potencySummary: LocalizedString;
  salts: Array<{ saltId: string; potency: '3X' | '6X' | '12X' }>;
}

const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
const GURMUKHI_DIGITS = ['੦', '੧', '੨', '੩', '੪', '੫', '੬', '੭', '੮', '੯'];

export function toLocalizedDigits(val: number | string, lang: Language): string {
  const str = String(val);
  if (lang === 'hi') {
    return str.replace(/\d/g, (d) => DEVANAGARI_DIGITS[Number(d)] || d);
  }
  if (lang === 'pa') {
    return str.replace(/\d/g, (d) => GURMUKHI_DIGITS[Number(d)] || d);
  }
  return str;
}

export function formatLocalizedBcCode(num: number, lang: Language): string {
  if (lang === 'hi') return `बी.सी. ${toLocalizedDigits(num, 'hi')}`;
  if (lang === 'pa') return `ਬੀ.ਸੀ. ${toLocalizedDigits(num, 'pa')}`;
  return `BC-${num}`;
}

export function formatLocalizedPotency(
  potency: '3X' | '6X' | '12X' | string,
  lang: Language
): string {
  if (lang === 'en') return potency;
  const digits = potency.replace(/[^0-9]/g, '');
  if (lang === 'hi') return `${toLocalizedDigits(digits, 'hi')}एक्स`;
  return `${toLocalizedDigits(digits, 'pa')}ਐਕਸ`;
}

export const SALT_SHORT_NAMES: Record<string, LocalizedString> = {
  'calc-fluor': { en: 'Calc Fluor', hi: 'कैल्क फ्लोर', pa: 'ਕੈਲਕ ਫ਼ਲੋਰ' },
  'calc-phos': { en: 'Calc Phos', hi: 'कैल्क फॉस', pa: 'ਕੈਲਕ ਫ਼ਾਸ' },
  'calc-sulph': { en: 'Calc Sulph', hi: 'कैल्क सल्फ', pa: 'ਕੈਲਕ ਸਲਫ਼' },
  'ferr-phos': { en: 'Ferrum Phos', hi: 'फेरम फॉस', pa: 'ਫੇਰਮ ਫ਼ਾਸ' },
  'kali-mur': { en: 'Kali Mur', hi: 'काली म्यूर', pa: 'ਕਾਲੀ ਮਿਊਰ' },
  'kali-phos': { en: 'Kali Phos', hi: 'काली फॉस', pa: 'ਕਾਲੀ ਫ਼ਾਸ' },
  'kali-sulph': { en: 'Kali Sulph', hi: 'काली सल्फ', pa: 'ਕਾਲੀ ਸਲਫ਼' },
  'mag-phos': { en: 'Mag Phos', hi: 'मैग फॉस', pa: 'ਮੈਗ ਫ਼ਾਸ' },
  'nat-mur': { en: 'Nat Mur', hi: 'नैट म्यूर', pa: 'ਨੈਟ ਮਿਊਰ' },
  'nat-phos': { en: 'Nat Phos', hi: 'नैट फॉस', pa: 'ਨੈਟ ਫ਼ਾਸ' },
  'nat-sulph': { en: 'Nat Sulph', hi: 'नैट सल्फ', pa: 'ਨੈਟ ਸਲਫ਼' },
  silicea: { en: 'Silicea', hi: 'सिलीशिया', pa: 'ਸਿਲੀਸ਼ੀਆ' },
};

export function getLocalizedSaltShortName(saltId: string, lang: Language): string {
  return SALT_SHORT_NAMES[saltId]?.[lang] || saltId;
}

export const BC_FUNCTIONAL_CATEGORIES: BcFunctionalCategory[] = [
  {
    id: 'acute_inflammatory',
    color: '#DC2626',
    softBg: 'rgba(220, 38, 38, 0.11)',
    borderColor: 'rgba(220, 38, 38, 0.38)',
    textColorClass: 'text-red-800 dark:text-red-300',
    badgeClass: 'bg-red-600 text-white',
    name: {
      en: 'Acute & Inflammatory',
      hi: 'तीव्र व शोथ नाशक वर्ग',
      pa: 'ਤੇਜ਼ ਅਤੇ ਸੋਜ-ਨਿਵਾਰਕ ਵਰਗ',
    },
    shortName: {
      en: 'Acute & Fever',
      hi: 'तीव्र व शोथ',
      pa: 'ਤੇਜ਼ ਤੇ ਸੋਜ',
    },
    description: {
      en: 'First-stage congestion, colds, coughs, enlarged tonsils, fevers, and measles.',
      hi: 'प्रथम चरण की सूजन, जुकाम, खांसी, टॉन्सिल, बुखार एवं खसरा में त्वरित सहायता।',
      pa: 'ਪਹਿਲੇ ਪੜਾਅ ਦੀ ਸੋਜ, ਜ਼ੁਕਾਮ, ਖੰਘ, ਟਾਂਸਿਲ, ਬੁਖਾਰ ਤੇ ਖਸਰੇ ਵਿੱਚ ਤੁਰੰਤ ਸਹਾਇਤਾ।',
    },
    bcCodes: ['BC-5', 'BC-6', 'BC-10', 'BC-11', 'BC-14'],
  },
  {
    id: 'digestive_metabolic',
    color: '#0D9488',
    softBg: 'rgba(13, 148, 136, 0.11)',
    borderColor: 'rgba(13, 148, 136, 0.38)',
    textColorClass: 'text-teal-800 dark:text-teal-300',
    badgeClass: 'bg-teal-700 text-white',
    name: {
      en: 'Digestive & Metabolic',
      hi: 'पाचन व चयापचय वर्ग',
      pa: 'ਪਾਚਨ ਅਤੇ ਚਯਾਪਚਯ ਵਰਗ',
    },
    shortName: {
      en: 'Digestive',
      hi: 'पाचन तंत्र',
      pa: 'ਪਾਚਨ ਤੰਤਰ',
    },
    description: {
      en: 'Biliousness, colic cramps, constipation, glucose balance, diarrhoea, dysentery, and acidity.',
      hi: 'पित्त वमन, पेट मरोड़, कब्ज, मधुमेह संतुलन, दस्त, पेचिश व अम्लपित्त नियंत्रण।',
      pa: 'ਪਿੱਤ ਉਲਟੀ, ਪੇਟ ਮਰੋੜ, ਕਬਜ਼, ਸ਼ੂਗਰ ਸੰਤੁਲਨ, ਦਸਤ, ਪੇਚਿਸ਼ ਤੇ ਤੇਜ਼ਾਬੀਪਣ ਸੰਤੁਲਨ।',
    },
    bcCodes: ['BC-2', 'BC-3', 'BC-4', 'BC-7', 'BC-8', 'BC-9', 'BC-25'],
  },
  {
    id: 'nervous_vitality',
    color: '#7C3AED',
    softBg: 'rgba(124, 58, 237, 0.11)',
    borderColor: 'rgba(124, 58, 237, 0.38)',
    textColorClass: 'text-violet-800 dark:text-violet-300',
    badgeClass: 'bg-violet-700 text-white',
    name: {
      en: 'Nervous & Vitality',
      hi: 'स्नायु व ऊर्जा वर्ग',
      pa: 'ਨਾੜੀ ਅਤੇ ਊਰਜਾ ਵਰਗ',
    },
    shortName: {
      en: 'Nerves & Energy',
      hi: 'स्नायु व ऊर्जा',
      pa: 'ਨਸਾਂ ਤੇ ਊਰਜਾ',
    },
    description: {
      en: 'Headaches, nerve exhaustion, Five-Phos tonic restoration, and stamina support.',
      hi: 'सिरदर्द, स्नायु थकान, पंच-फॉस्फेट नवजीवन टॉनिक और शारीरिक स्फूर्ति।',
      pa: 'ਸਿਰਦਰਦ, ਦਿਮਾਗੀ ਥਕਾਵਟ, ਪੰਜ-ਫ਼ਾਸਫ਼ੇਟ ਤਾਕਤ ਅਤੇ ਸਰੀਰਕ ਫੁਰਤੀ।',
    },
    bcCodes: ['BC-12', 'BC-16', 'BC-24', 'BC-27'],
  },
  {
    id: 'structural_regenerative',
    color: '#B45309',
    softBg: 'rgba(180, 83, 9, 0.11)',
    borderColor: 'rgba(180, 83, 9, 0.38)',
    textColorClass: 'text-amber-800 dark:text-amber-300',
    badgeClass: 'bg-amber-700 text-white',
    name: {
      en: 'Structural & Regenerative',
      hi: 'संरचना व पुनर्निर्माण वर्ग',
      pa: 'ਢਾਂਚਾ ਅਤੇ ਮੁੜ-ਨਿਰਮਾਣ ਵਰਗ',
    },
    shortName: {
      en: 'Structural',
      hi: 'अस्थि व रक्त',
      pa: 'ਹੱਡੀਆਂ ਤੇ ਖ਼ੂਨ',
    },
    description: {
      en: 'Blood renewal, gum/tooth strength, joints, children’s teething, and toothache relief.',
      hi: 'रक्त निर्माण, मसूड़े व दाँत सुदृढ़ता, जोड़, शिशु दंतोद्गम और दंतशूल शांति।',
      pa: 'ਖ਼ੂਨ ਨਿਰਮਾਣ, ਮਸੂੜੇ ਤੇ ਦੰਦ ਮਜ਼ਬੂਤੀ, ਜੋੜ, ਬੱਚਿਆਂ ਦੇ ਦੰਦ ਅਤੇ ਦੰਦ ਦਰਦ ਰਾਹਤ।',
    },
    bcCodes: ['BC-1', 'BC-18', 'BC-19', 'BC-21', 'BC-23'],
  },
  {
    id: 'womens_health',
    color: '#BE185D',
    softBg: 'rgba(190, 24, 93, 0.11)',
    borderColor: 'rgba(190, 24, 93, 0.38)',
    textColorClass: 'text-pink-800 dark:text-pink-300',
    badgeClass: 'bg-pink-700 text-white',
    name: {
      en: "Women's Health",
      hi: 'स्त्री स्वास्थ्य वर्ग',
      pa: 'ਇਸਤਰੀ ਸਿਹਤ ਵਰਗ',
    },
    shortName: {
      en: "Women's Care",
      hi: 'स्त्री आरोग्य',
      pa: 'ਇਸਤਰੀ ਸੰਭਾਲ',
    },
    description: {
      en: 'Leucorrhoea tone, menstrual cycle comfort, and pelvic tissue elasticity for easy delivery.',
      hi: 'श्वेत प्रदर, मासिक धर्म सहजता तथा सुखद प्रसव हेतु श्रोणि ऊतक पोषण।',
      pa: 'ਸਫ਼ੈਦ ਪਾਣੀ, ਮਾਹਵਾਰੀ ਆਰਾਮ ਅਤੇ ਸੌਖੇ ਜਣੇਪੇ ਲਈ ਨਸਾਂ ਤੇ ਟਿਸ਼ੂ ਪੋਸ਼ਣ।',
    },
    bcCodes: ['BC-13', 'BC-15', 'BC-26'],
  },
  {
    id: 'skin_lymph_elimination',
    color: '#15803D',
    softBg: 'rgba(21, 128, 61, 0.11)',
    borderColor: 'rgba(21, 128, 61, 0.38)',
    textColorClass: 'text-emerald-800 dark:text-emerald-300',
    badgeClass: 'bg-emerald-700 text-white',
    name: {
      en: 'Skin, Lymph & Elimination',
      hi: 'त्वचा, लसीका व शुद्धि वर्ग',
      pa: 'ਚਮੜੀ, ਲਸੀਕਾ ਅਤੇ ਸ਼ੁੱਧੀ ਵਰਗ',
    },
    shortName: {
      en: 'Skin & Lymph',
      hi: 'त्वचा व शुद्धि',
      pa: 'ਚਮੜੀ ਤੇ ਸ਼ੁੱਧੀ',
    },
    description: {
      en: 'Vein tone for piles, chronic skin eruptions, and lymphatic gland cleansing.',
      hi: 'बवासीर की शिरा सुरक्षा, चर्म विकार शुद्धि और लसीका ग्रंथियों का संतुलन।',
      pa: 'ਬਵਾਸੀਰ ਦੀ ਨਾੜ ਸੰਭਾਲ, ਚਮੜੀ ਰੋਗਾਂ ਦੀ ਸਫ਼ਾਈ ਅਤੇ ਗਲ਼ੇ-ਗਿਲਟੀਆਂ ਦਾ ਸੰਤੁਲਨ।',
    },
    bcCodes: ['BC-17', 'BC-20', 'BC-22'],
  },
  {
    id: 'comprehensive_cellular',
    color: '#B45309',
    softBg: 'rgba(217, 119, 6, 0.16)',
    borderColor: 'rgba(217, 119, 6, 0.55)',
    textColorClass: 'text-amber-900 dark:text-amber-200',
    badgeClass: 'bg-gradient-to-r from-teal-700 to-amber-600 text-white',
    name: {
      en: 'Comprehensive Cellular Support',
      hi: 'सम्पूर्ण कोशिकीय पोषण वर्ग',
      pa: 'ਸਮੁੱਚਾ ਸੈੱਲ ਪੋਸ਼ਣ ਵਰਗ',
    },
    shortName: {
      en: 'All 12 Salts',
      hi: 'सभी १२ लवण',
      pa: 'ਸਾਰੇ ੧੨ ਲੂਣ',
    },
    description: {
      en: 'Master tonic uniting all 12 Dr. Schüssler tissue salts for complete mineral renewal.',
      hi: 'सभी १२ ऊतक लवणों का महा-संयोजन जो संपूर्ण कोशिकीय नवीनीकरण करता है।',
      pa: 'ਸਾਰੇ ੧੨ ਟਿਸ਼ੂ ਲੂਣਾਂ ਦਾ ਮਹਾਂ-ਸੁਮੇਲ ਜੋ ਸਰੀਰਕ ਸੈੱਲਾਂ ਦਾ ਪੂਰਾ ਨਵੀਨੀਕਰਨ ਕਰਦਾ ਹੈ।',
    },
    bcCodes: ['BC-28'],
  },
];

export const BC_MATRIX_28: BcMatrixEntry[] = [
  {
    number: 1,
    code: 'BC-1',
    categoryId: 'structural_regenerative',
    disease: { en: 'Anaemia', hi: 'रक्ताल्पता', pa: 'ਖ਼ੂਨ ਦੀ ਕਮੀ' },
    cellularFunction: {
      en: 'Rebuilds red blood cell minerals, oxygen delivery & tissue vigor.',
      hi: 'लाल रक्त कणों में खनिज पूर्ति, प्राणवायु वहन एवं शारीरिक स्फूर्ति का नवीनीकरण।',
      pa: 'ਲਾਲ ਖ਼ੂਨ ਸੈੱਲਾਂ ਦੇ ਖਣਿਜ ਪੂਰੇ ਕਰਕੇ ਤਾਕਤ ਤੇ ਰੰਗਤ ਵਧਾਉਂਦਾ ਹੈ।',
    },
    potencySummary: { en: 'All 3X', hi: 'सभी ३एक्स', pa: 'ਸਾਰੇ ੩ਐਕਸ' },
    salts: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'nat-mur', potency: '3X' },
      { saltId: 'kali-phos', potency: '3X' },
    ],
  },
  {
    number: 2,
    code: 'BC-2',
    categoryId: 'digestive_metabolic',
    disease: { en: 'Biliousness & Asthma-like Vomiting', hi: 'पित्त वमन व जी मिचलाना', pa: 'ਪਿੱਤ ਦੀ ਉਲਟੀ ਤੇ ਘਬਰਾਹਟ' },
    cellularFunction: {
      en: 'Clears excess bile & sour fluids from liver-stomach pathways.',
      hi: 'यकृत व आमाशय से अतिरिक्त पित्त एवं खट्टे द्रव का संतुलित निकास।',
      pa: 'ਜਿਗਰ ਅਤੇ ਪੇਟ ਵਿੱਚੋਂ ਵਾਧੂ ਪਿੱਤ ਤੇ ਖੱਟੇ ਪਾਣੀ ਦਾ ਨਿਕਾਸ।',
    },
    potencySummary: { en: 'All 3X', hi: 'सभी ३एक्स', pa: 'ਸਾਰੇ ੩ਐਕਸ' },
    salts: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'nat-mur', potency: '3X' },
      { saltId: 'nat-sulph', potency: '3X' },
    ],
  },
  {
    number: 3,
    code: 'BC-3',
    categoryId: 'digestive_metabolic',
    disease: { en: 'Colic & Gas Cramps', hi: 'उदर शूल व पेट मरोड़', pa: 'ਪੇਟ ਦਰਦ ਤੇ ਗੈਸ ਕੜਵੱਲ' },
    cellularFunction: {
      en: 'Relaxes spasmodic bowel muscles and eases trapped gas pain.',
      hi: 'आंतों की ऐंठन शांत कर फंसी हुई गैस व मरोड़ से त्वरित आराम।',
      pa: 'ਅੰਤੜੀਆਂ ਦੇ ਖਿੱਚ ਤੇ ਗੈਸ ਕਾਰਨ ਹੁੰਦੇ ਮਰੋੜਾਂ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
    },
    potencySummary: { en: 'All 3X', hi: 'सभी ३एक्स', pa: 'ਸਾਰੇ ੩ਐਕਸ' },
    salts: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
      { saltId: 'nat-sulph', potency: '3X' },
    ],
  },
  {
    number: 4,
    code: 'BC-4',
    categoryId: 'digestive_metabolic',
    disease: { en: 'Constipation', hi: 'कब्ज व मल शुष्कता', pa: 'ਕਬਜ਼ ਤੇ ਸੁੱਕਾ ਮਲ' },
    cellularFunction: {
      en: 'Restores bowel moisture, intestinal tone, and smooth elimination.',
      hi: 'आंतों में नमी लौटाकर मल को कोमल और निकास को सहज बनाता है।',
      pa: 'ਅੰਤੜੀਆਂ ਵਿੱਚ ਨਮੀ ਵਧਾ ਕੇ ਮਲ ਨਿਕਾਸ ਸੌਖਾ ਕਰਦਾ ਹੈ।',
    },
    potencySummary: { en: '3X / Silicea 6X', hi: '३एक्स / सिलीशिया ६एक्स', pa: '੩ਐਕਸ / ਸਿਲੀਸ਼ੀਆ ੬ਐਕਸ' },
    salts: [
      { saltId: 'calc-fluor', potency: '3X' },
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'nat-mur', potency: '3X' },
      { saltId: 'silicea', potency: '6X' },
    ],
  },
  {
    number: 5,
    code: 'BC-5',
    categoryId: 'acute_inflammatory',
    disease: { en: 'Coryza & Cold', hi: 'जुकाम व प्रतिश्याय', pa: 'ਜ਼ੁਕਾਮ ਤੇ ਨਜ਼ਲਾ' },
    cellularFunction: {
      en: 'Calms nasal congestion, sneezing, and acute mucosal catarrh.',
      hi: 'नाक की सूजन, छींकें एवं तीव्र कफ स्राव को संतुलित करता है।',
      pa: 'ਨੱਕ ਬੰਦ ਹੋਣਾ, ਛਿੱਕਾਂ ਤੇ ਕੱਚਾ ਰੇਸ਼ਾ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
    },
    potencySummary: { en: '3X / Nat Mur 6X', hi: '३एक्स / नैट म्यूर ६एक्स', pa: '੩ਐਕਸ / ਨੈਟ ਮਿਊਰ ੬ਐਕਸ' },
    salts: [
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-mur', potency: '3X' },
      { saltId: 'nat-mur', potency: '6X' },
      { saltId: 'kali-sulph', potency: '3X' },
    ],
  },
  {
    number: 6,
    code: 'BC-6',
    categoryId: 'acute_inflammatory',
    disease: { en: 'Cough, Cold & Catarrh', hi: 'खांसी, कफ व सीना जकड़न', pa: 'ਖੰਘ, ਰੇਸ਼ਾ ਤੇ ਛਾਤੀ ਜਕੜਨ' },
    cellularFunction: {
      en: 'Clears bronchial mucus and soothes spasmodic respiratory irritation.',
      hi: 'श्वसन नली से गाढ़ा कफ साफ कर ऐंठनयुक्त खांसी शांत करता है।',
      pa: 'ਸਾਹ ਨਾਲੀ ਦਾ ਰੇਸ਼ਾ ਸਾਫ਼ ਕਰਕੇ ਖੰਘ ਵਿੱਚ ਰਾਹਤ ਦਿੰਦਾ ਹੈ।',
    },
    potencySummary: { en: '3X / Nat Mur 6X', hi: '३एक्स / नैट म्यूर ६एक्स', pa: '੩ਐਕਸ / ਨੈਟ ਮਿਊਰ ੬ਐਕਸ' },
    salts: [
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-mur', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
      { saltId: 'nat-mur', potency: '6X' },
    ],
  },
  {
    number: 7,
    code: 'BC-7',
    categoryId: 'digestive_metabolic',
    disease: { en: 'Diabetes Support', hi: 'मधुमेह सहायक संतुलन', pa: 'ਸ਼ੂਗਰ ਸਹਾਇਕ ਸੰਤੁਲਨ' },
    cellularFunction: {
      en: 'Supports pancreatic metabolic assimilation and acid-water balance.',
      hi: 'चयापचय, अम्ल-क्षार और जल संतुलन द्वारा शर्करा प्रबंधन में सहायक।',
      pa: 'ਪਾਚਨ, ਤੇਜ਼ਾਬ ਤੇ ਪਾਣੀ ਦੇ ਸੰਤੁਲਨ ਰਾਹੀਂ ਸ਼ੂਗਰ ਪ੍ਰਬੰਧਨ ਵਿੱਚ ਸਹਾਇਕ।',
    },
    potencySummary: { en: 'All 3X', hi: 'सभी ३एक्स', pa: 'ਸਾਰੇ ੩ਐਕਸ' },
    salts: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'nat-phos', potency: '3X' },
      { saltId: 'nat-sulph', potency: '3X' },
    ],
  },
  {
    number: 8,
    code: 'BC-8',
    categoryId: 'digestive_metabolic',
    disease: { en: 'Diarrhoea', hi: 'दस्त व पतला मल', pa: 'ਦਸਤ ਤੇ ਪਤਲਾ ਮਲ' },
    cellularFunction: {
      en: 'Stabilizes intestinal fluids, restores lost salts, and eases weakness.',
      hi: 'आंतों के द्रव को स्थिर कर खोए खनिज लौटाता और थकान घटाता है।',
      pa: 'ਅੰਤੜੀਆਂ ਦਾ ਪਾਣੀ ਸੰਭਾਲ ਕੇ ਸਰੀਰਕ ਖਣਿਜਾਂ ਦੀ ਪੂਰਤੀ ਕਰਦਾ ਹੈ।',
    },
    potencySummary: { en: 'All 3X', hi: 'सभी ३एक्स', pa: 'ਸਾਰੇ ੩ਐਕਸ' },
    salts: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-phos', potency: '3X' },
      { saltId: 'nat-phos', potency: '3X' },
      { saltId: 'nat-sulph', potency: '3X' },
    ],
  },
  {
    number: 9,
    code: 'BC-9',
    categoryId: 'digestive_metabolic',
    disease: { en: 'Dysentery', hi: 'पेचिश व आंवयुक्त दस्त', pa: 'ਪੇਚਿਸ਼ ਤੇ ਮਰੋੜ ਦਸਤ' },
    cellularFunction: {
      en: 'Soothes colon inflammation, mucus stools, and painful griping.',
      hi: 'बड़ी आंत की सूजन, आंव व मरोड़युक्त मल में शांतकारी प्रभाव।',
      pa: 'ਅੰਤੜੀ ਦੀ ਸੋਜ, ਚੀਕਣੇ ਮਲ ਅਤੇ ਪੇਟ ਮਰੋੜਾਂ ਵਿੱਚ ਆਰਾਮ।',
    },
    potencySummary: { en: 'All 3X', hi: 'सभी ३एक्स', pa: 'ਸਾਰੇ ੩ਐਕਸ' },
    salts: [
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-mur', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
    ],
  },
  {
    number: 10,
    code: 'BC-10',
    categoryId: 'acute_inflammatory',
    disease: { en: 'Enlarged Tonsils', hi: 'टॉन्सिल व गले की सूजन', pa: 'ਟਾਂਸਿਲ ਤੇ ਗਲੇ ਦੀ ਸੋਜ' },
    cellularFunction: {
      en: 'Reduces throat redness, white coating, and swallowing discomfort.',
      hi: 'गले की लालिमा, सफेद परत व निगलने के कष्ट को कम करता है।',
      pa: 'ਗਲੇ ਦੀ ਲਾਲੀ, ਚਿੱਟੀ ਪਰਤ ਤੇ ਨਿਗਲਣ ਦੀ ਤਕਲੀਫ਼ ਘਟਾਉਂਦਾ ਹੈ।',
    },
    potencySummary: { en: 'All 3X', hi: 'सभी ३एक्स', pa: 'ਸਾਰੇ ੩ਐਕਸ' },
    salts: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-mur', potency: '3X' },
    ],
  },
  {
    number: 11,
    code: 'BC-11',
    categoryId: 'acute_inflammatory',
    disease: { en: 'Fever & Inflammation', hi: 'ज्वर व देह-ताप', pa: 'ਬੁਖਾਰ ਤੇ ਸਰੀਰਕ ਤਾਪ' },
    cellularFunction: {
      en: 'Supports heat regulation, oxygenation, and cellular recovery in acute fevers.',
      hi: 'तीव्र बुखार में तापमान संतुलन, प्राणवायु व कोशिका पुनर्लाभ में सहायक।',
      pa: 'ਤੇਜ਼ ਬੁਖਾਰ ਵਿੱਚ ਤਾਪਮਾਨ ਸੰਤੁਲਨ ਤੇ ਸੈੱਲਾਂ ਦੀ ਸਾਂਭ-ਸੰਭਾਲ।',
    },
    potencySummary: { en: 'All 3X', hi: 'सभी ३एक्स', pa: 'ਸਾਰੇ ੩ਐਕਸ' },
    salts: [
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-mur', potency: '3X' },
      { saltId: 'kali-sulph', potency: '3X' },
      { saltId: 'nat-mur', potency: '3X' },
      { saltId: 'nat-sulph', potency: '3X' },
    ],
  },
  {
    number: 12,
    code: 'BC-12',
    categoryId: 'nervous_vitality',
    disease: { en: 'Headache & Neuralgia', hi: 'सिरदर्द व आधासीसी', pa: 'ਸਿਰਦਰਦ ਤੇ ਨਸਾਂ ਦਾ ਦਰਦ' },
    cellularFunction: {
      en: 'Calms vascular throbbing, tension headaches, and nerve strain.',
      hi: 'रक्तवाहिनियों की धमक, तनावजन्य सिरदर्द और स्नायु पीड़ा शांत करता है।',
      pa: 'ਤਣਾਅ ਵਾਲੇ ਸਿਰਦਰਦ ਤੇ ਨਸਾਂ ਦੀ ਧਮਕ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
    },
    potencySummary: { en: 'All 3X (or 6X acute)', hi: '३एक्स (तीव्र में ६एक्स)', pa: '੩ਐਕਸ (ਤੇਜ਼ ਵਿੱਚ ੬ਐਕਸ)' },
    salts: [
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
      { saltId: 'nat-mur', potency: '3X' },
      { saltId: 'kali-phos', potency: '3X' },
    ],
  },
  {
    number: 13,
    code: 'BC-13',
    categoryId: 'womens_health',
    disease: { en: 'Leucorrhoea', hi: 'श्वेत प्रदर व कमर दर्द', pa: 'ਸਫ਼ੈਦ ਪਾਣੀ ਤੇ ਕਮਰ ਦਰਦ' },
    cellularFunction: {
      en: 'Tones pelvic mucosa, corrects discharges, and restores strength.',
      hi: 'श्रोणि झिल्ली को पुष्ट कर स्राव संतुलित और कमजोरी दूर करता है।',
      pa: 'ਸਰੀਰਕ ਝਿੱਲੀ ਨੂੰ ਮਜ਼ਬੂਤ ਕਰਕੇ ਸਫ਼ੈਦ ਸਰਾਵ ਤੇ ਕਮਜ਼ੋਰੀ ਘਟਾਉਂਦਾ ਹੈ।',
    },
    potencySummary: { en: 'All 3X', hi: 'सभी ३एक्स', pa: 'ਸਾਰੇ ੩ਐਕਸ' },
    salts: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'calc-sulph', potency: '3X' },
      { saltId: 'kali-phos', potency: '3X' },
      { saltId: 'nat-mur', potency: '3X' },
      { saltId: 'kali-sulph', potency: '3X' },
    ],
  },
  {
    number: 14,
    code: 'BC-14',
    categoryId: 'acute_inflammatory',
    disease: { en: 'Measles', hi: 'खसरा व दाने', pa: 'ਖਸਰਾ ਤੇ ਸਰੀਰਕ ਦਾਣੇ' },
    cellularFunction: {
      en: 'Aids skin eruption clearance and protects respiratory lining during fevers.',
      hi: 'खसरे के दानों की शुद्धि एवं ज्वर काल में श्वसन नली की सुरक्षा।',
      pa: 'ਖਸਰੇ ਦੇ ਦਾਣਿਆਂ ਦੀ ਸਫ਼ਾਈ ਅਤੇ ਬੁਖਾਰ ਵੇਲੇ ਸਾਹ ਨਾਲੀ ਦੀ ਰਾਖੀ।',
    },
    potencySummary: { en: 'All 3X', hi: 'सभी ३एक्स', pa: 'ਸਾਰੇ ੩ਐਕਸ' },
    salts: [
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-mur', potency: '3X' },
      { saltId: 'kali-sulph', potency: '3X' },
    ],
  },
  {
    number: 15,
    code: 'BC-15',
    categoryId: 'womens_health',
    disease: { en: 'Menstruation Troubles', hi: 'मासिक धर्म विकार', pa: 'ਮਾਹਵਾਰੀ ਦੀਆਂ ਸਮੱਸਿਆਵਾਂ' },
    cellularFunction: {
      en: 'Eases menstrual cramps, irregular rhythm, and emotional fatigue.',
      hi: 'मासिक धर्म की ऐंठन, अनियमित चक्र और मानसिक थकान में राहत।',
      pa: 'ਮਾਹਵਾਰੀ ਦੇ ਮਰੋੜ, ਅਨਿਯਮਿਤ ਚੱਕਰ ਤੇ ਥਕਾਵਟ ਵਿੱਚ ਆਰਾਮ।',
    },
    potencySummary: { en: 'All 3X', hi: 'सभी ३एक्स', pa: 'ਸਾਰੇ ੩ਐਕਸ' },
    salts: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-phos', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
      { saltId: 'kali-sulph', potency: '3X' },
    ],
  },
  {
    number: 16,
    code: 'BC-16',
    categoryId: 'nervous_vitality',
    disease: { en: 'Nervous Exhaustion', hi: 'स्नायु थकान व बेचैनी', pa: 'ਦਿਮਾਗੀ ਥਕਾਵਟ ਤੇ ਬੇਚੈਨੀ' },
    cellularFunction: {
      en: 'Replenishes brain-nerve minerals for focus, sleep, and calm poise.',
      hi: 'मस्तिष्क व स्नायु खनिजों की पूर्ति कर एकाग्रता, नींद व शांति लौटाता है।',
      pa: 'ਦਿਮਾਗ਼ ਤੇ ਨਸਾਂ ਦੇ ਖਣਿਜ ਪੂਰੇ ਕਰਕੇ ਨੀਂਦ ਤੇ ਸ਼ਾਂਤੀ ਦਿੰਦਾ ਹੈ।',
    },
    potencySummary: { en: 'All 3X', hi: 'सभी ३एक्स', pa: 'ਸਾਰੇ ੩ਐਕਸ' },
    salts: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-phos', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
      { saltId: 'nat-mur', potency: '3X' },
    ],
  },
  {
    number: 17,
    code: 'BC-17',
    categoryId: 'skin_lymph_elimination',
    disease: { en: 'Piles & Haemorrhoids', hi: 'बवासीर व गुदा मस्से', pa: 'ਬਵਾਸੀਰ ਤੇ ਮੱਸੇ' },
    cellularFunction: {
      en: 'Strengthens venous wall elasticity and calms bleeding or burning.',
      hi: 'रक्तवाहिनियों की लोच बढ़ाकर सूजन, जलन व रक्तस्राव में आराम देता है।',
      pa: 'ਨਾੜਾਂ ਦੀ ਲਚਕ ਵਧਾ ਕੇ ਸੋਜ, ਜਲਣ ਤੇ ਖ਼ੂਨ ਆਉਣ ਤੋਂ ਰਾਹਤ।',
    },
    potencySummary: { en: 'All 3X', hi: 'सभी ३एक्स', pa: 'ਸਾਰੇ ੩ਐਕਸ' },
    salts: [
      { saltId: 'calc-fluor', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-mur', potency: '3X' },
      { saltId: 'kali-phos', potency: '3X' },
    ],
  },
  {
    number: 18,
    code: 'BC-18',
    categoryId: 'structural_regenerative',
    disease: { en: 'Pyorrhoea & Gum Care', hi: 'पायरिया व मसूड़ों का रोग', pa: 'ਪਾਇਰੀਆ ਤੇ ਮਸੂੜਿਆਂ ਦੀ ਸੋਜ' },
    cellularFunction: {
      en: 'Tightens spongy gums, clears pus pockets, and reinforces enamel.',
      hi: 'ढीले मसूड़ों को कसावट देकर पीब साफ करता और दंत आवरण पुष्ट करता है।',
      pa: 'ਢਿੱਲੇ ਮਸੂੜਿਆਂ ਨੂੰ ਮਜ਼ਬੂਤ ਕਰਕੇ ਪੀਕ ਸਾਫ਼ ਤੇ ਦੰਦ ਪੱਕੇ ਕਰਦਾ ਹੈ।',
    },
    potencySummary: { en: '3X / Silicea 6X', hi: '३एक्स / सिलीशिया ६एक्स', pa: '੩ਐਕਸ / ਸਿਲੀਸ਼ੀਆ ੬ਐਕਸ' },
    salts: [
      { saltId: 'calc-fluor', potency: '3X' },
      { saltId: 'calc-sulph', potency: '3X' },
      { saltId: 'silicea', potency: '6X' },
    ],
  },
  {
    number: 19,
    code: 'BC-19',
    categoryId: 'structural_regenerative',
    disease: { en: 'Rheumatism & Joint Pains', hi: 'गठिया व जोड़ों की अकड़न', pa: 'ਗਠੀਆ ਤੇ ਜੋੜਾਂ ਦਾ ਦਰਦ' },
    cellularFunction: {
      en: 'Eases stiffness, damp-weather aches, and articular swelling.',
      hi: 'जोड़ों की जकड़न, नम मौसम में दर्द एवं सूजन को कम करता है।',
      pa: 'ਜੋੜਾਂ ਦੀ ਜਕੜਨ, ਠੰਢੇ ਮੌਸਮ ਦਾ ਦਰਦ ਤੇ ਸੋਜ ਘਟਾਉਂਦਾ ਹੈ।',
    },
    potencySummary: { en: 'All 3X', hi: 'सभी ३एक्स', pa: 'ਸਾਰੇ ੩ਐਕਸ' },
    salts: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
      { saltId: 'nat-sulph', potency: '3X' },
    ],
  },
  {
    number: 20,
    code: 'BC-20',
    categoryId: 'skin_lymph_elimination',
    disease: { en: 'Skin Diseases', hi: 'चर्म रोग व त्वचा विकार', pa: 'ਚਮੜੀ ਦੇ ਰੋਗ ਤੇ ਦਾਣੇ' },
    cellularFunction: {
      en: 'Purifies cutaneous wastes and supports clear, healthy skin renewal.',
      hi: 'त्वचा की गहराई से अशुद्धियों को दूर कर स्वच्छ त्वचा निर्माण में सहायक।',
      pa: 'ਚਮੜੀ ਦੀ ਅੰਦਰੂਨੀ ਸਫ਼ਾਈ ਕਰਕੇ ਸਾਫ਼ ਤੇ ਤੰਦਰੁਸਤ ਚਮੜੀ ਦਿੰਦਾ ਹੈ।',
    },
    potencySummary: { en: 'All 3X (or 6X chronic)', hi: '३एक्स (दीर्घकाल में ६एक्स)', pa: '੩ਐਕਸ (ਪੁਰਾਣੇ ਰੋਗ ਵਿੱਚ ੬ਐਕਸ)' },
    salts: [
      { saltId: 'calc-fluor', potency: '3X' },
      { saltId: 'calc-sulph', potency: '3X' },
      { saltId: 'nat-mur', potency: '3X' },
      { saltId: 'kali-sulph', potency: '3X' },
      { saltId: 'nat-sulph', potency: '3X' },
    ],
  },
  {
    number: 21,
    code: 'BC-21',
    categoryId: 'structural_regenerative',
    disease: { en: 'Teething Troubles', hi: 'शिशु दंतोद्गम कष्ट', pa: 'ਬੱਚਿਆਂ ਦੇ ਦੰਦ ਨਿਕਲਣ ਦੀ ਤਕਲੀਫ਼' },
    cellularFunction: {
      en: 'Nourishes tooth buds and gently eases gum heat and irritability.',
      hi: 'दाँतों की कलियों को पोषण देकर मसूड़ों की गर्मी व चिड़चिड़ापन शांत करता है।',
      pa: 'ਦੰਦਾਂ ਦੀ ਬਣਤਰ ਨੂੰ ਪੋਸ਼ਣ ਦੇ ਕੇ ਮਸੂੜਿਆਂ ਦੀ ਗਰਮੀ ਤੇ ਬੇਚੈਨੀ ਘਟਾਉਂਦਾ ਹੈ।',
    },
    potencySummary: { en: 'All 3X', hi: 'सभी ३एक्स', pa: 'ਸਾਰੇ ੩ਐਕਸ' },
    salts: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
    ],
  },
  {
    number: 22,
    code: 'BC-22',
    categoryId: 'skin_lymph_elimination',
    disease: { en: 'Scrofulous Glands', hi: 'गंडमाला व लसीका ग्रंथि सूजन', pa: 'ਗਲ਼ੇ ਦੀਆਂ ਗਿਲਟੀਆਂ ਤੇ ਸੋਜ' },
    cellularFunction: {
      en: 'Drains sluggish lymphatic nodes and supports glandular resolution.',
      hi: 'सुस्त लसीका ग्रंथियों की सूजन को साफ कर प्राकृतिक शुद्धि में सहायक।',
      pa: 'ਸੁਸਤ ਗਿਲਟੀਆਂ ਦੀ ਸੋਜ ਨੂੰ ਸਾਫ਼ ਕਰਕੇ ਕੁਦਰਤੀ ਸ਼ੁੱਧੀ ਕਰਦਾ ਹੈ।',
    },
    potencySummary: { en: 'All 3X', hi: 'सभी ३एक्स', pa: 'ਸਾਰੇ ੩ਐਕਸ' },
    salts: [
      { saltId: 'calc-fluor', potency: '3X' },
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-mur', potency: '3X' },
    ],
  },
  {
    number: 23,
    code: 'BC-23',
    categoryId: 'structural_regenerative',
    disease: { en: 'Toothache', hi: 'दंतशूल व दाँत दर्द', pa: 'ਦੰਦ ਦਰਦ ਤੇ ਝਣਝਣਾਹਟ' },
    cellularFunction: {
      en: 'Calms dental nerve spasms, inflamed gums, and enamel sensitivity.',
      hi: 'दाँतों की नसों की ऐंठन, मसूड़ों की सूजन व संवेदनशीलता शांत करता है।',
      pa: 'ਦੰਦਾਂ ਦੀਆਂ ਨਸਾਂ ਦੀ ਖਿੱਚ, ਸੋਜ ਅਤੇ ਠੰਢੇ-ਗਰਮ ਦੀ ਤਕਲੀਫ਼ ਘਟਾਉਂਦਾ ਹੈ।',
    },
    potencySummary: { en: 'All 3X', hi: 'सभी ३एक्स', pa: 'ਸਾਰੇ ੩ਐਕਸ' },
    salts: [
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
      { saltId: 'calc-fluor', potency: '3X' },
    ],
  },
  {
    number: 24,
    code: 'BC-24',
    categoryId: 'nervous_vitality',
    disease: { en: 'Five-Phos Nerve & Vitality Tonic', hi: 'पंच-फॉस्फेट नवजीवन टॉनिक', pa: 'ਪੰਜ-ਫ਼ਾਸਫ਼ੇਟ ਤਾਕਤ ਟਾਨਿਕ' },
    cellularFunction: {
      en: 'Revitalizes bone, blood, brain, muscle, and cellular digestion together.',
      hi: 'अस्थि, रक्त, मस्तिष्क, मांसपेशी और पाचन ऊर्जा का संयुक्त पुनरुद्धार।',
      pa: 'ਹੱਡੀ, ਖ਼ੂਨ, ਦਿਮਾਗ਼, ਮਾਸਪੇਸ਼ੀ ਅਤੇ ਪਾਚਨ ਸ਼ਕਤੀ ਦਾ ਸਾਂਝਾ ਨਵੀਨੀਕਰਨ।',
    },
    potencySummary: { en: 'All 3X (or 6X tonic)', hi: '३एक्स (पोषण हेतु ६एक्स)', pa: '੩ਐਕਸ (ਪੋਸ਼ਣ ਲਈ ੬ਐਕਸ)' },
    salts: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-phos', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
      { saltId: 'nat-phos', potency: '3X' },
    ],
  },
  {
    number: 25,
    code: 'BC-25',
    categoryId: 'digestive_metabolic',
    disease: { en: 'Acidity & Flatulence', hi: 'अम्लपित्त, जलन व अफरा', pa: 'ਤੇਜ਼ਾਬੀਪਣ, ਜਲਣ ਤੇ ਅਫਾਰਾ' },
    cellularFunction: {
      en: 'Neutralizes sour gastric acid, heartburn, and sluggish gas fullness.',
      hi: 'आमाशय की अतिरिक्त अम्लता, सीने की जलन व गैस को तुरंत संतुलित करता है।',
      pa: 'ਪੇਟ ਦੇ ਵਾਧੂ ਤੇਜ਼ਾਬ, ਛਾਤੀ ਦੀ ਜਲਣ ਤੇ ਗੈਸ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
    },
    potencySummary: { en: '3X / Silicea 6X', hi: '३एक्स / सिलीशिया ६एक्स', pa: '੩ਐਕਸ / ਸਿਲੀਸ਼ੀਆ ੬ਐਕਸ' },
    salts: [
      { saltId: 'nat-phos', potency: '3X' },
      { saltId: 'nat-sulph', potency: '3X' },
      { saltId: 'silicea', potency: '6X' },
    ],
  },
  {
    number: 26,
    code: 'BC-26',
    categoryId: 'womens_health',
    disease: { en: 'Easy Parturition Support', hi: 'सुखद प्रसव सहायक योग', pa: 'ਸੌਖਾ ਜਣੇਪਾ ਸਹਾਇਕ' },
    cellularFunction: {
      en: 'Supports uterine elasticity, mineral stamina, and calmer contractions.',
      hi: 'गर्भाशय के लचीलेपन, खनिज बल एवं शांत प्रसव प्रक्रिया में सहायक।',
      pa: 'ਗਰਭ ਦੇ ਲਚੀਲੇਪਣ, ਤਾਕਤ ਅਤੇ ਸ਼ਾਂਤ ਜਣੇਪਾ ਪ੍ਰਕਿਰਿਆ ਵਿੱਚ ਸਹਾਇਕ।',
    },
    potencySummary: { en: 'All 3X', hi: 'सभी ३एक्स', pa: 'ਸਾਰੇ ੩ਐਕਸ' },
    salts: [
      { saltId: 'calc-fluor', potency: '3X' },
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'kali-phos', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
    ],
  },
  {
    number: 27,
    code: 'BC-27',
    categoryId: 'nervous_vitality',
    disease: { en: 'Vitality & Stamina Support', hi: 'ओज वर्धक व धातु दुर्बलता', pa: 'ਤਾਕਤ ਤੇ ਓਜ ਵਾਧਾ' },
    cellularFunction: {
      en: 'Restores nervous endurance, muscle tone, and lasting stamina.',
      hi: 'स्नायु सहनशक्ति, मांसपेशीय बल एवं स्थायी जीवन ऊर्जा को बढ़ाता है।',
      pa: 'ਨਸਾਂ ਦੀ ਤਾਕਤ, ਮਾਸਪੇਸ਼ੀ ਬਲ ਅਤੇ ਸਰੀਰਕ ਧੀਰਜ ਵਧਾਉਂਦਾ ਹੈ।',
    },
    potencySummary: { en: 'All 3X (12X chronic)', hi: '३एक्स (दीर्घकाल में १२एक्स)', pa: '੩ਐਕਸ (ਲੰਬੇ ਸਮੇਂ ਵਿੱਚ ੧੨ਐਕਸ)' },
    salts: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-phos', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
    ],
  },
  {
    number: 28,
    code: 'BC-28',
    categoryId: 'comprehensive_cellular',
    disease: {
      en: 'Complete Cellular Nutrition (All 12 Salts)',
      hi: 'सम्पूर्ण कोशिकीय पोषण (सभी १२ लवण)',
      pa: 'ਸਮੁੱਚਾ ਸੈੱਲ ਪੋਸ਼ਣ (ਸਾਰੇ ੧੨ ਲੂਣ)',
    },
    cellularFunction: {
      en: 'Full mineral equilibrium across every cell, organ, nerve, and immunity system.',
      hi: 'प्रत्येक कोशिका, अंग, स्नायु व रोग-प्रतिरोधक शक्ति का सम्पूर्ण नवीनीकरण।',
      pa: 'ਹਰ ਸੈੱਲ, ਅੰਗ, ਨਸ ਅਤੇ ਰੱਖਿਆ ਸ਼ਕਤੀ ਦਾ ਪੂਰਾ ਖਣਿਜ ਸੰਤੁਲਨ।',
    },
    potencySummary: { en: 'All 12 Salts · 3X (Silicea 6X)', hi: 'सभी १२ लवण · ३एक्स (सिलीशिया ६एक्स)', pa: 'ਸਾਰੇ ੧੨ ਲੂਣ · ੩ਐਕਸ (ਸਿਲੀਸ਼ੀਆ ੬ਐਕਸ)' },
    salts: [
      { saltId: 'calc-fluor', potency: '3X' },
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'calc-sulph', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-mur', potency: '3X' },
      { saltId: 'kali-phos', potency: '3X' },
      { saltId: 'kali-sulph', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
      { saltId: 'nat-mur', potency: '3X' },
      { saltId: 'nat-phos', potency: '3X' },
      { saltId: 'nat-sulph', potency: '3X' },
      { saltId: 'silicea', potency: '6X' },
    ],
  },
];
