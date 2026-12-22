import { Language, PatientProfile } from '../types';
import { TISSUE_SALTS } from '../data/saltsData';

export interface ResolvedPatientDemographics {
  patientName: string;
  age: number;
  gender: string;
  prakriti?: string;
  preferredPotency?: string;
}

interface StoredProfileData {
  name?: string;
  age?: number | string;
  gender?: string;
  prakriti?: string;
  preferredPotency?: string;
}

interface StoredFamilyMember {
  id: string;
  name?: string;
  ageYears?: number | string;
  ageGroup?: string;
  gender?: string;
}

const DEFAULT_PATIENT_LABELS: Record<Language, string> = {
  en: 'Primary Patient',
  hi: 'प्राथमिक रोगी',
  pa: 'ਮੁੱਖ ਮਰੀਜ਼',
};

const CASE_PATIENT_LABELS: Record<Language, string> = {
  en: 'Case Record Patient',
  hi: 'केस रोगी',
  pa: 'ਕੇਸ ਮਰੀਜ਼',
};

const UNNAMED_CASE_LABELS: Record<Language, string> = {
  en: 'Unnamed Case Record',
  hi: 'अनाम रोगी केस',
  pa: 'ਅਨਾਮ ਮਰੀਜ਼ ਕੇਸ',
};

const DAILY_LOG_LABELS: Record<Language, string> = {
  en: 'Daily Dose Log',
  hi: 'दैनिक खुराक लॉग',
  pa: 'ਰੋਜ਼ਾਨਾ ਖੁਰਾਕ ਲੌਗ',
};

const GENDER_MAP: Record<string, Record<Language, string>> = {
  adult: { en: 'Adult', hi: 'वयस्क', pa: 'ਬਾਲਗ' },
  male: { en: 'Male', hi: 'पुरुष', pa: 'ਪੁਰਸ਼' },
  female: { en: 'Female', hi: 'महिला', pa: 'ਔਰਤ' },
  child: { en: 'Child', hi: 'बालक', pa: 'ਬੱਚਾ' },
  infant: { en: 'Infant', hi: 'शिशु', pa: 'ਸ਼ਿਸ਼ੂ' },
  senior: { en: 'Senior', hi: 'वरिष्ठ', pa: 'ਬਜ਼ੁਰਗ' },
  other: { en: 'Other', hi: 'अन्य', pa: 'ਹੋਰ' },
};

const GENDER_KEY_ALIASES: Array<[string, RegExp]> = [
  ['male', /^(male|पुरुष|ਪੁਰਸ਼|पुरुष\s*\(male\)|ਪੁਰਸ਼\s*\(male\))$/i],
  ['female', /^(female|महिला|स्त्री|ਔਰਤ|महिला\s*\(female\)|ਔਰਤ\s*\(female\)|female\s*\/\s*स्त्री)$/i],
  ['child', /^(child|बालक|बच्चा|ਬੱਚਾ|बालक\s*\(child\)|ਬੱਚਾ\s*\(child\)|child\s*\/\s*बालक)$/i],
  ['infant', /^(infant|शिशु|ਸ਼ਿਸ਼ੂ)$/i],
  ['senior', /^(senior|वरिष्ठ|ਬਜ਼ੁਰਗ)$/i],
  ['adult', /^(adult|वयस्क|ਬਾਲਗ)$/i],
  ['other', /^(other|अन्य|ਹੋਰ|अन्य\s*\(other\)|ਹੋਰ\s*\(other\))$/i],
];

export function normalizeGenderKey(raw?: string | null): string {
  const cleaned = (raw || '').trim();
  if (!cleaned) return '';
  for (const [key, pattern] of GENDER_KEY_ALIASES) {
    if (pattern.test(cleaned)) return key;
  }
  const lower = cleaned.toLowerCase();
  if (lower.includes('female') || cleaned.includes('महिला') || cleaned.includes('स्त्री') || cleaned.includes('ਔਰਤ')) {
    return 'female';
  }
  if (lower.includes('male') || cleaned.includes('पुरुष') || cleaned.includes('ਪੁਰਸ਼')) {
    return 'male';
  }
  if (lower.includes('infant') || cleaned.includes('शिशु') || cleaned.includes('ਸ਼ਿਸ਼ੂ')) {
    return 'infant';
  }
  if (lower.includes('child') || cleaned.includes('बालक') || cleaned.includes('ਬੱਚਾ')) {
    return 'child';
  }
  if (lower.includes('senior') || cleaned.includes('वरिष्ठ') || cleaned.includes('ਬਜ਼ੁਰਗ')) {
    return 'senior';
  }
  if (lower.includes('adult') || cleaned.includes('वयस्क') || cleaned.includes('ਬਾਲਗ')) {
    return 'adult';
  }
  if (lower.includes('other') || cleaned.includes('अन्य') || cleaned.includes('ਹੋਰ')) {
    return 'other';
  }
  return cleaned;
}

export function formatGenderForLang(raw: string | undefined | null, lang: Language): string {
  const cleaned = (raw || '').trim();
  if (!cleaned) return GENDER_MAP.adult[lang];
  const key = normalizeGenderKey(cleaned);
  return GENDER_MAP[key]?.[lang] || cleaned;
}

export function getShortSaltCommonName(saltId: string, lang: Language): string {
  const salt = TISSUE_SALTS.find((s) => s.id === saltId);
  if (!salt) return saltId;
  if (lang === 'en') return salt.latinName;
  const rawCommon = salt.commonName[lang] || salt.latinName;
  return rawCommon.split('(')[0].trim();
}

export function formatSaltLabel(
  saltId: string,
  lang: Language,
  role?: 'primary' | 'supportive'
): string {
  const salt = TISSUE_SALTS.find((s) => s.id === saltId);
  const latin = salt ? salt.latinName : saltId;
  const baseName =
    lang === 'en' ? latin : `${getShortSaltCommonName(saltId, lang)} (${latin})`;

  if (!role) return baseName;
  const roleLabel =
    role === 'primary'
      ? lang === 'hi'
        ? 'प्रमुख लवण'
        : lang === 'pa'
        ? 'ਪ੍ਰਮੁੱਖ ਲੂਣ'
        : 'primary'
      : lang === 'hi'
      ? 'सहायक लवण'
      : lang === 'pa'
      ? 'ਸਹਾਇਕ ਲੂਣ'
      : 'supportive';

  return `${baseName} (${roleLabel})`;
}

export function getRoleLabel(role: 'primary' | 'supportive', lang: Language): string {
  if (role === 'primary') {
    return lang === 'hi' ? 'प्रमुख लवण' : lang === 'pa' ? 'ਪ੍ਰਮੁੱਖ ਲੂਣ' : 'primary';
  }
  return lang === 'hi' ? 'सहायक लवण' : lang === 'pa' ? 'ਸਹਾਇਕ ਲੂਣ' : 'supportive';
}

export function formatPatientNameForLang(raw: string | undefined | null, lang: Language): string {
  const name = (raw || '').trim();
  if (!name) return DEFAULT_PATIENT_LABELS[lang];
  const lower = name.toLowerCase();
  if (
    lower === 'primary patient' ||
    name === 'प्राथमिक रोगी' ||
    name === 'ਮੁੱਖ ਮਰੀਜ਼'
  ) {
    return DEFAULT_PATIENT_LABELS[lang];
  }
  if (
    lower === 'case record patient' ||
    name === 'केस रोगी' ||
    name === 'ਕੇਸ ਮਰੀਜ਼'
  ) {
    return CASE_PATIENT_LABELS[lang];
  }
  if (
    lower === 'unnamed case record' ||
    lower === 'unnamed case' ||
    name === 'अनाम रोगी केस' ||
    name === 'ਮਰੀਜ਼ ਕੇਸ' ||
    name === 'ਅਨਾਮ ਮਰੀਜ਼ ਕੇਸ'
  ) {
    return UNNAMED_CASE_LABELS[lang];
  }
  if (
    lower === 'daily dose log' ||
    name === 'दैनिक खुराक लॉग' ||
    name === 'ਰੋਜ਼ਾਨਾ ਖੁਰਾਕ' ||
    name === 'ਰੋਜ਼ਾਨਾ ਖੁਰਾਕ ਲੌਗ'
  ) {
    return DAILY_LOG_LABELS[lang];
  }
  return name;
}

export function parseValidAge(raw: unknown): number | null {
  if (raw === undefined || raw === null) return null;
  const str = String(raw).trim();
  if (!str) return null;
  const match = str.match(/\d+(?:\.\d+)?/);
  if (!match) return null;
  const num = Number(match[0]);
  if (!Number.isFinite(num) || num < 0 || num > 130) return null;
  return num;
}

export function resolvePatientDemographics(
  lang: Language,
  overrides?: {
    patientName?: string;
    age?: number | string;
    gender?: string;
    prakriti?: string;
  },
  fallbackName?: string
): ResolvedPatientDemographics {
  let profileData: StoredProfileData | null = null;
  let activeMember: StoredFamilyMember | null = null;

  if (typeof window !== 'undefined') {
    try {
      const pRaw = localStorage.getItem('biochem_patient_profile');
      if (pRaw) profileData = JSON.parse(pRaw) as PatientProfile;
    } catch {
      profileData = null;
    }

    try {
      const activeId = localStorage.getItem('biochemic_active_family_member_id');
      const famRaw = localStorage.getItem('biochemic_family_profiles_v1');
      if (activeId && famRaw) {
        const list = JSON.parse(famRaw) as StoredFamilyMember[];
        if (Array.isArray(list)) {
          activeMember = list.find((m) => m && m.id === activeId) || null;
        }
      }
    } catch {
      activeMember = null;
    }
  }

  const resolvedName =
    overrides?.patientName?.trim() ||
    profileData?.name?.trim() ||
    activeMember?.name?.trim() ||
    fallbackName?.trim() ||
    DEFAULT_PATIENT_LABELS[lang];

  const overrideAge = parseValidAge(overrides?.age);
  const profileAge = parseValidAge(profileData?.age);
  const memberAge = parseValidAge(activeMember?.ageYears);
  const resolvedAge =
    overrideAge !== null
      ? overrideAge
      : profileAge !== null
      ? profileAge
      : memberAge !== null
      ? memberAge
      : 35;

  const rawGender =
    overrides?.gender?.trim() ||
    profileData?.gender?.trim() ||
    activeMember?.gender?.trim() ||
    activeMember?.ageGroup?.trim() ||
    'Adult';

  return {
    patientName: resolvedName,
    age: resolvedAge,
    gender: formatGenderForLang(rawGender, lang),
    prakriti: overrides?.prakriti || profileData?.prakriti,
    preferredPotency: profileData?.preferredPotency,
  };
}

export function formatFrequencyForLang(raw: string | undefined | null, lang: Language): string {
  const freq = (raw || '').trim();
  if (!freq) {
    return lang === 'hi'
      ? 'दिन में ३ बार'
      : lang === 'pa'
      ? 'ਦਿਨ ਵਿੱਚ 3 ਵਾਰ'
      : 'TDS (3 times daily)';
  }

  const lower = freq.toLowerCase();

  if (lower.includes('bd / tds') || lower.includes('2–3 times') || lower.includes('2-3 times') || freq.includes('२–३ बार') || freq.includes('2–3 ਵਾਰ')) {
    return lang === 'hi'
      ? 'दिन में २–३ बार'
      : lang === 'pa'
      ? 'ਦਿਨ ਵਿੱਚ 2–3 ਵਾਰ'
      : 'BD / TDS (2–3 times daily)';
  }
  if (lower.includes('tds') || lower.includes('3 times daily') || freq.includes('दिन में ३ बार') || freq.includes('ਦਿਨ ਵਿੱਚ 3 ਵਾਰ')) {
    return lang === 'hi'
      ? 'दिन में ३ बार'
      : lang === 'pa'
      ? 'ਦਿਨ ਵਿੱਚ 3 ਵਾਰ'
      : 'TDS (3 times daily)';
  }
  if (lower.includes('qid') || lower.includes('4 times daily') || freq.includes('दिन में ४ बार') || freq.includes('ਦਿਨ ਵਿੱਚ 4 ਵਾਰ')) {
    const isAcute = lower.includes('acute') || freq.includes('तीव्र') || freq.includes('ਤੇਜ਼');
    if (lang === 'hi') return isAcute ? 'दिन में ४ बार (तीव्र अवस्था में)' : 'दिन में ४ बार';
    if (lang === 'pa') return isAcute ? 'ਦਿਨ ਵਿੱਚ 4 ਵਾਰ (ਤੇਜ਼ ਹਾਲਤ ਵਿੱਚ)' : 'ਦਿਨ ਵਿੱਚ 4 ਵਾਰ';
    return isAcute ? 'QID (4 times daily in acute stage)' : 'QID (4 times daily)';
  }
  if (lower.includes('bd') || lower.includes('twice daily') || freq.includes('दिन में २ बार') || freq.includes('ਦਿਨ ਵਿੱਚ 2 ਵਾਰ')) {
    return lang === 'hi'
      ? 'दिन में २ बार'
      : lang === 'pa'
      ? 'ਦਿਨ ਵਿੱਚ 2 ਵਾਰ'
      : 'BD (Twice daily)';
  }
  if (lower.includes('od') || lower.includes('once daily') || freq.includes('दिन में १ बार') || freq.includes('ਦਿਨ ਵਿੱਚ 1 ਵਾਰ')) {
    return lang === 'hi'
      ? 'दिन में १ बार (सोते समय)'
      : lang === 'pa'
      ? 'ਦਿਨ ਵਿੱਚ 1 ਵਾਰ (ਸੌਣ ਵੇਲੇ)'
      : 'OD (Once daily at bedtime)';
  }
  if (lower.includes('sos') || freq.includes('आवश्यकतानुसार') || freq.includes('ਲੋੜ ਅਨੁਸਾਰ')) {
    return lang === 'hi'
      ? 'आवश्यकतानुसार (गर्म पानी में घोलकर)'
      : lang === 'pa'
      ? 'ਲੋੜ ਅਨੁਸਾਰ (ਗਰਮ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ)'
      : 'SOS (dissolved in hot water as needed)';
  }
  if (lower.includes('every 2 hours') || freq.includes('प्रत्येक २ घंटे') || freq.includes('ਹਰ 2 ਘੰਟੇ')) {
    return lang === 'hi'
      ? 'प्रत्येक २ घंटे (तीव्र स्थिति में)'
      : lang === 'pa'
      ? 'ਹਰ 2 ਘੰਟੇ (ਤੇਜ਼ ਹਾਲਤ ਵਿੱਚ)'
      : 'Every 2 hours (acute)';
  }
  if (lower === 'logged dose' || freq === 'दर्ज खुराक' || freq === 'ਦਰਜ ਖੁਰਾਕ') {
    return lang === 'hi'
      ? 'दर्ज खुराक'
      : lang === 'pa'
      ? 'ਦਰਜ ਖੁਰਾਕ'
      : 'Logged dose';
  }
  return freq;
}

export function formatDosageForLang(raw: string | undefined | null, lang: Language): string {
  const txt = (raw || '').trim();
  if (!txt) return '';
  const lower = txt.toLowerCase();

  if (lower === '4 tablets dissolved in lukewarm water before meals') {
    return lang === 'hi'
      ? '४ गोलियां भोजन से पूर्व गुनगुने पानी में घोलकर'
      : lang === 'pa'
      ? '4 ਗੋਲੀਆਂ ਖਾਣੇ ਤੋਂ ਪਹਿਲਾਂ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ'
      : txt;
  }
  if (lower === '4 tablets dissolved in 1/2 cup warm water before meals') {
    return lang === 'hi'
      ? '४ गोलियां भोजन से पूर्व आधे कप गुनगुने पानी में घोलकर'
      : lang === 'pa'
      ? '4 ਗੋਲੀਆਂ ਖਾਣੇ ਤੋਂ ਪਹਿਲਾਂ ਅੱਧੇ ਕੱਪ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ'
      : txt;
  }
  if (lower === '4 tablets dissolved in warm water before meals (per case record)') {
    return lang === 'hi'
      ? '४ गोलियां भोजन से पूर्व गुनगुने पानी में घोलकर (केस प्रपत्र अनुसार)'
      : lang === 'pa'
      ? '4 ਗੋਲੀਆਂ ਖਾਣੇ ਤੋਂ ਪਹਿਲਾਂ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ (ਕੇਸ ਫਾਰਮ ਅਨੁਸਾਰ)'
      : txt;
  }
  if (lower.startsWith('dissolved sublingually (45s timer)')) {
    return lang === 'hi'
      ? 'जीभ के नीचे ४५ सेकंड धीरे-धीरे घोलकर; भोजन/चाय/कॉफी से १५ मिनट का अंतर रखें।'
      : lang === 'pa'
      ? 'ਜੀਭ ਹੇਠਾਂ 45 ਸਕਿੰਟ ਹੌਲੀ-ਹੌਲੀ ਘੋਲ ਕੇ; ਖਾਣੇ/ਚਾਹ/ਕੌਫ਼ੀ ਤੋਂ 15 ਮਿੰਟ ਦਾ ਅੰਤਰ ਰੱਖੋ।'
      : txt;
  }
  return txt;
}

export function formatPrakritiForLang(raw: string | undefined | null, lang: Language): string {
  const val = (raw || '').trim();
  if (!val) {
    return lang === 'hi' ? 'त्रिदोषज (सम)' : lang === 'pa' ? 'ਤ੍ਰਿਦੋਸ਼ਜ (ਸਮ)' : 'Tridoshic (Sama)';
  }
  const map: Record<string, Record<Language, string>> = {
    vata: { en: 'Vata', hi: 'वात', pa: 'ਵਾਤ' },
    pitta: { en: 'Pitta', hi: 'पित्त', pa: 'ਪਿੱਤ' },
    kapha: { en: 'Kapha', hi: 'कफ', pa: 'ਕਫ਼' },
    'vata-pitta': { en: 'Vata-Pitta', hi: 'वात-पित्त', pa: 'ਵਾਤ-ਪਿੱਤ' },
    'pitta-kapha': { en: 'Pitta-Kapha', hi: 'पित्त-कफ', pa: 'ਪਿੱਤ-ਕਫ਼' },
    'vata-kapha': { en: 'Vata-Kapha', hi: 'वात-कफ', pa: 'ਵਾਤ-ਕਫ਼' },
    'tridoshic (sama)': { en: 'Tridoshic (Sama)', hi: 'त्रिदोषज (सम)', pa: 'ਤ੍ਰਿਦੋਸ਼ਜ (ਸਮ)' },
    tridoshic: { en: 'Tridoshic (Sama)', hi: 'त्रिदोषज (सम)', pa: 'ਤ੍ਰਿਦੋਸ਼ਜ (ਸਮ)' },
  };
  return map[val.toLowerCase()]?.[lang] || val;
}

export function formatThirstTypeForLang(raw: string | undefined | null, lang: Language): string {
  const txt = (raw || '').trim();
  if (!txt) return '';
  if (/(normal|सामान्य|ਆਮ)/i.test(txt)) {
    return lang === 'hi' ? 'सामान्य' : lang === 'pa' ? 'ਆਮ' : 'Normal';
  }
  if (/(thirstless|प्यास रहित|ਬਿਨਾਂ ਪਿਆਸ)/i.test(txt)) {
    return lang === 'hi' ? 'प्यास रहित' : lang === 'pa' ? 'ਬਿਨਾਂ ਪਿਆਸ' : 'Thirstless';
  }
  if (/(cold|ठंडा|ਠੰਢਾ)/i.test(txt)) {
    return lang === 'hi' ? 'अत्यधिक ठंडा पानी' : lang === 'pa' ? 'ਬਹੁਤ ਠੰਢਾ ਪਾਣੀ' : 'Excessive Cold';
  }
  if (/(warm|गुनगुना|गर्म|ਕੋਸਾ|ਗਰਮ)/i.test(txt)) {
    return lang === 'hi' ? 'गुनगुना / गर्म पानी' : lang === 'pa' ? 'ਕੋਸਾ / ਗਰਮ ਪਾਣੀ' : 'Excessive Warm';
  }
  return txt;
}

export function buildFaceComplaintText(
  chipIds: string[],
  getChipLabel: (id: string) => string,
  lang: Language
): string {
  const prefix =
    lang === 'hi'
      ? 'मुखाकृति फोटो विश्लेषण:'
      : lang === 'pa'
      ? 'ਫੇਸ ਫੋਟੋ ਵਿਸ਼ਲੇਸ਼ਣ:'
      : 'Face Photo Analysis:';
  const labels = chipIds
    .slice(0, 3)
    .map((id) => getChipLabel(id).trim())
    .filter(Boolean);
  if (labels.length === 0) {
    const emptyNote =
      lang === 'hi'
        ? 'कोई सक्रिय बाह्य संकेत चिह्नित नहीं (सामान्य दैनिक लवण संतुलन हेतु)'
        : lang === 'pa'
        ? 'ਕੋਈ ਸਰਗਰਮ ਬਾਹਰੀ ਸੰਕੇਤ ਚੁਣਿਆ ਨਹੀਂ ਗਿਆ (ਆਮ ਰੋਜ਼ਾਨਾ ਲੂਣ ਸੰਤੁਲਨ ਲਈ)'
        : 'No active external signs marked (for general daily tissue-salt balance)';
    return `${prefix} ${emptyNote}`;
  }
  return `${prefix} ${labels.join(', ')}`;
}

export function buildTongueComplaintText(
  signIds: string[],
  getSignLabel: (id: string) => string,
  lang: Language
): string {
  const prefix =
    lang === 'hi'
      ? 'जिह्वा परीक्षण:'
      : lang === 'pa'
      ? 'ਜੀਭ ਜਾਂਚ:'
      : 'Tongue Diagnosis:';
  const labels = signIds
    .map((id) => getSignLabel(id).trim())
    .filter(Boolean);
  if (labels.length === 0) {
    const emptyNote =
      lang === 'hi'
        ? 'कोई सक्रिय जिह्वा संकेत चिह्नित नहीं (सामान्य दैनिक लवण संतुलन हेतु)'
        : lang === 'pa'
        ? 'ਕੋਈ ਸਰਗਰਮ ਜੀਭ ਸੰਕੇਤ ਚੁਣਿਆ ਨਹੀਂ ਗਿਆ (ਆਮ ਰੋਜ਼ਾਨਾ ਲੂਣ ਸੰਤੁਲਨ ਲਈ)'
        : 'No active tongue signs marked (for general daily tissue-salt balance)';
    return `${prefix} ${emptyNote}`;
  }
  return `${prefix} ${labels.join(', ')}`;
}

export function buildLabComplaintText(findingTexts: string[], lang: Language): string {
  const prefix =
    lang === 'hi'
      ? 'लैब रिपोर्ट सारांश:'
      : lang === 'pa'
      ? 'ਲੈਬ ਰਿਪੋਰਟ ਸਾਰ:'
      : 'Lab Report Summary:';
  const cleaned = findingTexts.map((f) => f.trim()).filter(Boolean);
  if (cleaned.length === 0) {
    const emptyNote =
      lang === 'hi'
        ? 'कोई प्रमुख असामान्य सूचक चिह्नित नहीं (सामान्य दैनिक लवण संतुलन हेतु)'
        : lang === 'pa'
        ? 'ਕੋਈ ਪ੍ਰਮੁੱਖ ਅਸਾਧਾਰਨ ਸੰਕੇਤ ਨਹੀਂ ਮਿਲਿਆ (ਆਮ ਰੋਜ਼ਾਨਾ ਲੂਣ ਸੰਤੁਲਨ ਲਈ)'
        : 'No prominent out-of-range marker detected (for general daily tissue-salt balance)';
    return `${prefix} ${emptyNote}`;
  }
  return `${prefix} ${cleaned.join(', ')}`;
}

export function formatComplaintForDisplay(raw: string | undefined | null, lang: Language): string {
  const txt = (raw || '').trim();
  if (!txt) return '';

  // Fix truncated trailing colon (e.g., "मुखाकृति फोटो विश्लेषण: ")
  if (/[:：]\s*$/.test(txt)) {
    const base = txt.replace(/[:：]\s*$/, '').trim();
    if (/मुखाकृति|फोटो विश्लेषण|face photo|ਫੇਸ ਫੋਟੋ/i.test(base)) {
      return buildFaceComplaintText([], (id) => id, lang);
    }
    if (/जिह्वा|tongue|ਜੀਭ/i.test(base)) {
      return buildTongueComplaintText([], (id) => id, lang);
    }
    if (/लैब|lab report|ਲੈਬ/i.test(base)) {
      return buildLabComplaintText([], lang);
    }
    const emptyGeneric =
      lang === 'hi'
        ? 'कोई सक्रिय संकेत चिह्नित नहीं (सामान्य दैनिक लवण संतुलन हेतु)'
        : lang === 'pa'
        ? 'ਕੋਈ ਸਰਗਰਮ ਸੰਕੇਤ ਚੁਣਿਆ ਨਹੀਂ ਗਿਆ (ਆਮ ਰੋਜ਼ਾਨਾ ਲੂਣ ਸੰਤੁਲਨ ਲਈ)'
        : 'No active signs marked (for general daily tissue-salt balance)';
    return `${base}: ${emptyGeneric}`;
  }

  let out = txt;
  if (lang === 'hi') {
    out = out
      .replace(/^Facial Diagnosis Sign:\s*/i, 'मुखाकृति संकेत: ')
      .replace(/^Face Photo Diagnosis:\s*/i, 'मुखाकृति फोटो विश्लेषण: ')
      .replace(/^Tongue Diagnosis:\s*/i, 'जिह्वा परीक्षण: ')
      .replace(/^Lab Report Summary:\s*/i, 'लैब रिपोर्ट सारांश: ')
      .replace(/^Repertory Indication:\s*/i, 'लक्षण रिपर्टरी संकेत: ')
      .replace(/^Smart Timer Dose:\s*/i, 'स्मार्ट टाइमर खुराक: ')
      .replace(/Biochemic Case Evaluation/gi, 'बायोकेमिक केस मूल्यांकन')
      .replace(/Tissue mineral equilibrium/gi, 'ऊतक खनिज संतुलन')
      .replace(/Repertory Keynote Match/gi, 'प्रमुख रिपर्टरी लक्षण मेल');
  } else if (lang === 'pa') {
    out = out
      .replace(/^Facial Diagnosis Sign:\s*/i, 'ਚਿਹਰਾ ਸੰਕੇਤ: ')
      .replace(/^Face Photo Diagnosis:\s*/i, 'ਫੇਸ ਫੋਟੋ ਵਿਸ਼ਲੇਸ਼ਣ: ')
      .replace(/^Tongue Diagnosis:\s*/i, 'ਜੀਭ ਜਾਂਚ: ')
      .replace(/^Lab Report Summary:\s*/i, 'ਲੈਬ ਰਿਪੋਰਟ ਸਾਰ: ')
      .replace(/^Repertory Indication:\s*/i, 'ਰਿਪਰਟਰੀ ਸੰਕੇਤ: ')
      .replace(/^Smart Timer Dose:\s*/i, 'ਸਮਾਰਟ ਟਾਈਮਰ ਖੁਰਾਕ: ')
      .replace(/Biochemic Case Evaluation/gi, 'ਬਾਇਓਕੈਮਿਕ ਕੇਸ ਮੁਲਾਂਕਣ')
      .replace(/Tissue mineral equilibrium/gi, 'ਟਿਸ਼ੂ ਖਣਿਜ ਸੰਤੁਲਨ')
      .replace(/Repertory Keynote Match/gi, 'ਮੁੱਖ ਰਿਪਰਟਰੀ ਲੱਛਣ ਮੇਲ');
  } else {
    out = out
      .replace(/^मुखाकृति फोटो विश्लेषण:\s*/i, 'Face Photo Analysis: ')
      .replace(/^ਫੇਸ ਫੋਟੋ ਵਿਸ਼ਲੇਸ਼ਣ:\s*/i, 'Face Photo Analysis: ')
      .replace(/^जिह्वा परीक्षण:\s*/i, 'Tongue Diagnosis: ')
      .replace(/^ਜੀਭ ਜਾਂਚ:\s*/i, 'Tongue Diagnosis: ')
      .replace(/^लैब रिपोर्ट सारांश:\s*/i, 'Lab Report Summary: ')
      .replace(/^ਲੈਬ ਰਿਪੋਰਟ ਸਾਰ:\s*/i, 'Lab Report Summary: ');
  }

  return out;
}

export function formatClinicalTextForLang(raw: string | undefined | null, lang: Language): string {
  const txt = (raw || '').trim();
  if (!txt) return '';

  let out = txt;

  if (lang === 'hi') {
    out = out
      .replace(/\(primary\)/gi, '(प्रमुख लवण)')
      .replace(/\(supportive\)/gi, '(सहायक लवण)')
      .replace(/\bBio-Comb\s*:/gi, 'बायो-कॉम्बिनेशन:')
      .replace(/\bBio-Comb\b/gi, 'बायो-कॉम्बिनेशन')
      .replace(/\bBio-Combination\b/gi, 'बायो-कॉम्बिनेशन')
      .replace(/\bBC\s*:/g, 'बायो-कॉम्बिनेशन:')
      .replace(/:\s*None\b/gi, ': कोई नहीं')
      .replace(/\bFacial Indicator\s*:/gi, 'मुखाकृति संकेत:')
      .replace(/\bVisual appearance\s*:/gi, 'बाह्य स्वरूप:')
      .replace(/\bComposition\s*:/gi, 'संरचना:')
      .replace(/\bCase Reg\s*:/gi, 'केस पंजीकरण:')
      .replace(/\bDate\s*:/gi, 'दिनांक:')
      .replace(/\bBP\s*:/g, 'रक्तचाप:')
      .replace(/\bPulse\s*:/gi, 'नाड़ी:')
      .replace(/\bTemp\s*:/g, 'तापमान:')
      .replace(/\bMental\s*:/g, 'मानसिक स्थिति:')
      .replace(/Quick Added from Pothi Folio/gi, 'पोथी पत्र से जोड़ा गया')
      .replace(/Logged via Smart Dosage Timer at/gi, 'स्मार्ट खुराक टाइमर द्वारा दर्ज समय:')
      .replace(
        /Auto-recommended by Symptom Repertory \((\d+) keynotes match\)/gi,
        'लक्षण रिपर्टरी द्वारा स्वतः अनुशंसित ($1 प्रमुख लक्षण मेल)'
      )
      .replace(/\(प्रमुख लवण\)/g, '(प्रमुख लवण)')
      .replace(/\bAdult\b/gi, 'वयस्क');
  } else if (lang === 'pa') {
    out = out
      .replace(/\(primary\)/gi, '(ਪ੍ਰਮੁੱਖ ਲੂਣ)')
      .replace(/\(supportive\)/gi, '(ਸਹਾਇਕ ਲੂਣ)')
      .replace(/\bBio-Comb\s*:/gi, 'ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ:')
      .replace(/\bBio-Comb\b/gi, 'ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ')
      .replace(/\bBio-Combination\b/gi, 'ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ')
      .replace(/\bBC\s*:/g, 'ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ:')
      .replace(/:\s*None\b/gi, ': ਕੋਈ ਨਹੀਂ')
      .replace(/\bFacial Indicator\s*:/gi, 'ਚਿਹਰਾ ਸੰਕੇਤ:')
      .replace(/\bVisual appearance\s*:/gi, 'ਬਾਹਰੀ ਦਿੱਖ:')
      .replace(/\bComposition\s*:/gi, 'ਬਣਤਰ:')
      .replace(/\bCase Reg\s*:/gi, 'ਕੇਸ ਰਜਿਸਟ੍ਰੇਸ਼ਨ:')
      .replace(/\bDate\s*:/g, 'ਮਿਤੀ:')
      .replace(/\bBP\s*:/g, 'ਬੀ.ਪੀ.:')
      .replace(/\bPulse\s*:/g, 'ਨਬਜ਼:')
      .replace(/\bTemp\s*:/g, 'ਤਾਪਮਾਨ:')
      .replace(/\bMental\s*:/g, 'ਮਾਨਸਿਕ ਸਥਿਤੀ:')
      .replace(/Quick Added from Pothi Folio/gi, 'ਪੋਥੀ ਪੱਤਰ ਤੋਂ ਜੋੜਿਆ ਗਿਆ')
      .replace(/Logged via Smart Dosage Timer at/gi, 'ਸਮਾਰਟ ਖੁਰਾਕ ਟਾਈਮਰ ਰਾਹੀਂ ਦਰਜ ਸਮਾਂ:')
      .replace(
        /Auto-recommended by Symptom Repertory \((\d+) keynotes match\)/gi,
        'ਲੱਛਣ ਰਿਪਰਟਰੀ ਵੱਲੋਂ ਸੁਝਾਇਆ ਗਿਆ ($1 ਮੁੱਖ ਲੱਛਣ ਮੇਲ)'
      )
      .replace(/\bAdult\b/gi, 'ਬਾਲਗ');
  } else {
    out = out
      .replace(/\(प्रमुख लवण\)|\(ਪ੍ਰਮੁੱਖ ਲੂਣ\)/g, '(primary)')
      .replace(/\(सहायक लवण\)|\(ਸਹਾਇਕ ਲੂਣ\)/g, '(supportive)')
      .replace(/बायो-कॉम्बिनेशन\s*:|ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ\s*:/g, 'Bio-Combination:')
      .replace(/बायो-कॉम्बिनेशन|ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ/g, 'Bio-Combination')
      .replace(/\bBC\s*:/g, 'Bio-Combination:')
      .replace(/:\s*(कोई नहीं|ਕੋਈ ਨਹੀਂ)/g, ': None');
  }

  return out;
}
