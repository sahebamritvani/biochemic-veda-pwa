import { Language, LocalizedString, LocalizedStringArray } from '../types';

export type SkinBodyAreaId =
  | 'face'
  | 'scalp'
  | 'hands_feet'
  | 'neck_back'
  | 'general_skin';

export type SkinSymptomId =
  | 'itching'
  | 'redness_heat'
  | 'yellow_pus'
  | 'watery_fluid'
  | 'dry_flaky'
  | 'painful_boil';

export interface SkinOpticalMetrics {
  avgLuminance: number;
  rednessIndex: number;
  yellownessIndex: number;
  contrastVariance: number;
  lightingStatus: 'good' | 'dark' | 'bright';
}

export interface SkinSaltRecommendation {
  saltId: string;
  role: 'primary' | 'supportive';
  potency: '6X' | '12X';
  score: number;
  dosage: LocalizedString;
  reason: LocalizedString;
}

export interface SkinBioCombinationRecommendation {
  code: string;
  reason: LocalizedString;
}

export interface SkinDiagnosisReport {
  hasEvidence: boolean;
  isUrgentSafetyFlag: boolean;
  isDiabetic: boolean;
  isSpreadingOrFever: boolean;
  bodyArea: SkinBodyAreaId;
  confirmedSymptoms: SkinSymptomId[];
  summary: LocalizedString;
  salts: SkinSaltRecommendation[];
  bioCombinations: SkinBioCombinationRecommendation[];
  pasteMethod: {
    applicable: boolean;
    steps: LocalizedStringArray;
    safetyRule: LocalizedString;
  };
  cautionAlerts: LocalizedStringArray;
}

export interface SkinAreaOption {
  id: SkinBodyAreaId;
  label: LocalizedString;
}

export interface SkinSymptomOption {
  id: SkinSymptomId;
  swatchHex: string;
  label: LocalizedString;
  visualCue: LocalizedString;
}

export const SKIN_BODY_AREAS: SkinAreaOption[] = [
  {
    id: 'face',
    label: { en: 'Face', hi: 'चेहरा', pa: 'ਚਿਹਰਾ' },
  },
  {
    id: 'scalp',
    label: { en: 'Scalp', hi: 'सिर की त्वचा', pa: 'ਸਿਰ ਦੀ ਚਮੜੀ' },
  },
  {
    id: 'hands_feet',
    label: { en: 'Hands / Feet', hi: 'हाथ व पैर', pa: 'ਹੱਥ ਤੇ ਪੈਰ' },
  },
  {
    id: 'neck_back',
    label: { en: 'Neck / Back', hi: 'गर्दन व पीठ', pa: 'ਗਰਦਨ ਤੇ ਪਿੱਠ' },
  },
  {
    id: 'general_skin',
    label: { en: 'General Skin', hi: 'सामान्य त्वचा', pa: 'ਆਮ ਚਮੜੀ' },
  },
];

export const SKIN_SYMPTOMS: SkinSymptomOption[] = [
  {
    id: 'itching',
    swatchHex: '#F59E0B',
    label: { en: 'Itching', hi: 'खुजली व जलन', pa: 'ਖਾਰਸ਼ ਤੇ ਜਲਣ' },
    visualCue: {
      en: 'Tingling, scratch marks, warmth-aggravated itching or hives',
      hi: 'बार-बार खुजलाने की इच्छा, ददोरे या गर्मी में बढ़ती खुजली',
      pa: 'ਵਾਰ-ਵਾਰ ਖੁਜਲੀ, ਧੱਫੜ ਜਾਂ ਗਰਮੀ ਵਿੱਚ ਵਧਦੀ ਖਾਰਸ਼',
    },
  },
  {
    id: 'redness_heat',
    swatchHex: '#EF4444',
    label: { en: 'Redness / Heat', hi: 'लाली व गर्माहट', pa: 'ਲਾਲੀ ਤੇ ਗਰਮਾਹਟ' },
    visualCue: {
      en: 'Fresh bright redness, warm tender skin, early acute rash flare',
      hi: 'ताज़ी लालिमा, छूने पर त्वचा गर्म लगना या शुरुआती सूजन',
      pa: 'ਤਾਜ਼ੀ ਲਾਲੀ, ਛੂਹਣ ਤੇ ਗਰਮ ਚਮੜੀ ਜਾਂ ਸ਼ੁਰੂਆਤੀ ਸੋਜ',
    },
  },
  {
    id: 'yellow_pus',
    swatchHex: '#EAB308',
    label: { en: 'Yellow / Thick Pus', hi: 'पीला गाढ़ा मवाद', pa: 'ਪੀਲਾ ਗਾੜ੍ਹਾ ਰੇਸ਼ਾ' },
    visualCue: {
      en: 'Yellowish creamy head, thick sticky crusts, acne or suppuration',
      hi: 'पीली गाढ़ी पपड़ी, दाने में पीला सिर या मवाद बनना',
      pa: 'ਪੀਲੀ ਗਾੜ੍ਹੀ ਪੇਪੜੀ, ਫਿੰਸੀ ਵਿੱਚ ਪੀਲਾ ਰੇਸ਼ਾ ਜਾਂ ਪੱਸ',
    },
  },
  {
    id: 'watery_fluid',
    swatchHex: '#38BDF8',
    label: { en: 'Watery Fluid', hi: 'पानी जैसा स्राव', pa: 'ਪਾਣੀ ਵਰਗਾ ਰਸਾਅ' },
    visualCue: {
      en: 'Clear fluid blisters, weeping hives, moist allergic skin patches',
      hi: 'साफ़ पानी भरे दाने, गीले चकत्ते या पारदर्शी रिसाव',
      pa: 'ਸਾਫ਼ ਪਾਣੀ ਵਾਲੇ ਛਾਲੇ, ਗਿੱਲੀ ਖਾਰਸ਼ ਜਾਂ ਪਤਲਾ ਰਸਾਅ',
    },
  },
  {
    id: 'dry_flaky',
    swatchHex: '#D97706',
    label: { en: 'Dry / Flaky Scales', hi: 'सूखी पपड़ी व छिलके', pa: 'ਸੁੱਕੀ ਪੇਪੜੀ ਤੇ ਛਿਲਕੇ' },
    visualCue: {
      en: 'White-yellow scales, dry flaking dandruff, rough or peeling skin',
      hi: 'रूखी सफेद या पीली पपड़ी, खुरदरी त्वचा या छिलके उतरना',
      pa: 'ਸੁੱਕੀ ਸਫੇਦ ਜਾਂ ਪੀਲੀ ਪੇਪੜੀ, ਰੁੱਖੀ ਚਮੜੀ ਤੇ ਛਿਲਕੇ ਉਤਰਨਾ',
    },
  },
  {
    id: 'painful_boil',
    swatchHex: '#B91C1C',
    label: { en: 'Painful Boil', hi: 'दर्दनाक फोड़ा व गांठ', pa: 'ਦਰਦਨਾਕ ਫੋੜਾ ਤੇ ਗੰਢ' },
    visualCue: {
      en: 'Throbbing swollen lump, hardened rim, deep sore pimple or boil',
      hi: 'टीस मारती सूजी गांठ, कड़ा फोड़ा या गहरा दर्दनाक दाना',
      pa: 'ਟੀਸ ਮਾਰਦੀ ਸੁੱਜੀ ਗੰਢ, ਸਖ਼ਤ ਫੋੜਾ ਜਾਂ ਡੂੰਘੀ ਦਰਦਨਾਕ ਫਿੰਸੀ',
    },
  },
];

export async function analyzeSkinImageOffline(dataUrl: string): Promise<{
  metrics: SkinOpticalMetrics;
  suggestedSymptoms: SkinSymptomId[];
}> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const size = 220;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) {
        reject(new Error('Canvas unsupported'));
        return;
      }

      ctx.drawImage(img, 0, 0, size, size);
      // Inspect central 60% skin focus window
      const x0 = Math.floor(size * 0.2);
      const y0 = Math.floor(size * 0.2);
      const w = Math.floor(size * 0.6);
      const h = Math.floor(size * 0.6);
      const pixels = ctx.getImageData(x0, y0, w, h).data;
      const count = w * h;

      let lumSum = 0;
      let redSum = 0;
      let yelSum = 0;
      let brightSpecCount = 0;
      const lums: number[] = [];

      for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        lumSum += lum;
        lums.push(lum);

        const redness = r - (g + b) / 2;
        const yellowness = (r + g) / 2 - b;
        redSum += redness;
        yelSum += yellowness;

        if (lum >= 205 && Math.abs(r - g) < 18) {
          brightSpecCount++;
        }
      }

      const avgLuminance = lumSum / count;
      const rednessIndex = redSum / count;
      const yellownessIndex = yelSum / count;

      let varSum = 0;
      for (let i = 0; i < lums.length; i++) {
        const d = lums[i] - avgLuminance;
        varSum += d * d;
      }
      const contrastVariance = Math.sqrt(varSum / count);

      const lightingStatus: 'good' | 'dark' | 'bright' =
        avgLuminance < 55 ? 'dark' : avgLuminance > 235 ? 'bright' : 'good';

      const suggested = new Set<SkinSymptomId>();
      if (lightingStatus === 'good') {
        if (rednessIndex >= 36) suggested.add('redness_heat');
        if (yellownessIndex >= 42 && rednessIndex < 46) suggested.add('yellow_pus');
        if (contrastVariance >= 38 && rednessIndex < 36) suggested.add('dry_flaky');
        if (brightSpecCount / count >= 0.14 && rednessIndex >= 20) suggested.add('watery_fluid');
      }

      resolve({
        metrics: {
          avgLuminance,
          rednessIndex,
          yellownessIndex,
          contrastVariance,
          lightingStatus,
        },
        suggestedSymptoms: Array.from(suggested),
      });
    };
    img.onerror = () => reject(new Error('Image load failed'));
    img.src = dataUrl;
  });
}

export async function compressSkinPhotoThumbnail(
  dataUrl: string,
  maxDim = 360,
  quality = 0.78
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const ratio = Math.min(1, maxDim / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * ratio));
      const h = Math.max(1, Math.round(img.height * ratio));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas unsupported'));
        return;
      }
      ctx.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => reject(new Error('Compression failed'));
    img.src = dataUrl;
  });
}

export function getSkinLightingNote(
  status: 'good' | 'dark' | 'bright',
  lang: Language
): string {
  if (status === 'dark') {
    return lang === 'hi'
      ? 'फोटो थोड़ा अंधेरा है — कृपया दिन की रोशनी में बिना फ़्लैश के स्पष्ट फोटो लें।'
      : lang === 'pa'
      ? 'ਫੋਟੋ ਥੋੜ੍ਹੀ ਹਨੇਰੀ ਹੈ — ਕਿਰਪਾ ਕਰਕੇ ਦਿਨ ਦੀ ਰੋਸ਼ਨੀ ਵਿੱਚ ਬਿਨਾਂ ਫਲੈਸ਼ ਦੇ ਫੋਟੋ ਲਓ।'
      : 'Photo lighting is slightly dim — try bright natural daylight without flash glare.';
  }
  if (status === 'bright') {
    return lang === 'hi'
      ? 'फोटो में तेज़ चमक है — कृपया फ़्लैश बंद कर कोमल प्राकृतिक रोशनी में लें।'
      : lang === 'pa'
      ? 'ਫੋਟੋ ਵਿੱਚ ਜ਼ਿਆਦਾ ਚਮਕ ਹੈ — ਕਿਰਪਾ ਕਰਕੇ ਫਲੈਸ਼ ਬੰਦ ਕਰਕੇ ਨਰਮ ਰੋਸ਼ਨੀ ਵਿੱਚ ਲਓ।'
      : 'Photo has strong glare — switch off flash and capture in soft natural light.';
  }
  return lang === 'hi'
    ? 'रोशनी उपयुक्त है — नीचे दिखने वाले लक्षणों की पुष्टि करें।'
    : lang === 'pa'
    ? 'ਰੋਸ਼ਨੀ ਬਿਲਕੁਲ ਠੀਕ ਹੈ — ਹੇਠਾਂ ਦਿਸਣ ਵਾਲੇ ਲੱਛਣਾਂ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।'
    : 'Lighting looks clear — please confirm the visible symptoms below.';
}

const SALT_CLINICAL_DATA: Record<
  string,
  {
    potency: '6X' | '12X';
    reason: Record<SkinSymptomId | 'default', LocalizedString>;
    dosage: LocalizedString;
  }
> = {
  'ferr-phos': {
    potency: '6X',
    dosage: {
      en: '4 tablets 3–4 times daily dissolved in warm water (first-stage redness/warmth).',
      hi: '४ गोलियां दिन में ३–४ बार गुनगुने पानी में घोलकर (शुरुआती लाली व गर्माहट हेतु)।',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ (ਸ਼ੁਰੂਆਤੀ ਲਾਲੀ ਤੇ ਗਰਮੀ ਲਈ)।',
    },
    reason: {
      redness_heat: {
        en: 'First-stage acute skin inflammation: cools bright redness, throbbing warmth, and early rash flare.',
        hi: 'प्रथम चरण की सूजन: ताज़ी लाली, जलन व त्वचा की गर्माहट को शांत करने वाला प्रमुख लवण।',
        pa: 'ਪਹਿਲੇ ਪੜਾਅ ਦੀ ਸੋਜ: ਤਾਜ਼ੀ ਲਾਲੀ, ਤਪਸ਼ ਅਤੇ ਸ਼ੁਰੂਆਤੀ ਦਾਣਿਆਂ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
      },
      painful_boil: {
        en: 'At boil onset before pus forms: eases vascular throbbing and acute redness.',
        hi: 'फोड़े की शुरुआत में जब मवाद न बना हो, तब धड़कते दर्द व लाली को कम करता है।',
        pa: 'ਫੋੜੇ ਦੀ ਸ਼ੁਰੂਆਤ ਵਿੱਚ ਜਦੋਂ ਰੇਸ਼ਾ ਨਾ ਬਣਿਆ ਹੋਵੇ, ਦਰਦ ਤੇ ਲਾਲੀ ਘਟਾਉਂਦਾ ਹੈ।',
      },
      itching: {
        en: 'Soothes warm reactive skin redness accompanying itching.',
        hi: 'खुजली के साथ होने वाली गर्माहट व लाली को शांत करता है।',
        pa: 'ਖਾਰਸ਼ ਦੇ ਨਾਲ ਹੋਣ ਵਾਲੀ ਗਰਮਾਹਟ ਤੇ ਲਾਲੀ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
      },
      yellow_pus: {
        en: 'Supports inflamed skin border around developing pustules.',
        hi: 'फुंसी के आसपास की लाल व गर्म सूजन में सहायक।',
        pa: 'ਫਿੰਸੀ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਦੀ ਲਾਲ ਸੋਜ ਵਿੱਚ ਸਹਾਇਕ।',
      },
      watery_fluid: {
        en: 'Calms acute congestive flush before fluid accumulation settles.',
        hi: 'शुरुआती तीव्र लाली व सूजन को नियंत्रित करने में सहायक।',
        pa: 'ਸ਼ੁਰੂਆਤੀ ਤੇਜ਼ ਲਾਲੀ ਨੂੰ ਕਾਬੂ ਕਰਨ ਵਿੱਚ ਮਦਦਗਾਰ।',
      },
      dry_flaky: {
        en: 'Calms reactive flare redness on irritated dry patches.',
        hi: 'रूखे चकत्तों पर उभरी लालिमा को कम करने में सहायक।',
        pa: 'ਸੁੱਕੇ ਦਾਗਾਂ ਤੇ ਆਈ ਲਾਲੀ ਨੂੰ ਘਟਾਉਣ ਵਿੱਚ ਸਹਾਇਕ।',
      },
      default: {
        en: 'Oxygenates inflamed skin capillaries in acute flare-ups.',
        hi: 'त्वचा की शुरुआती लाली व सूजन को शांत करता है।',
        pa: 'ਚਮੜੀ ਦੀ ਸ਼ੁਰੂਆਤੀ ਲਾਲੀ ਅਤੇ ਸੋਜ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
      },
    },
  },
  'kali-mur': {
    potency: '6X',
    dosage: {
      en: '4 tablets 3 times daily (second-stage thick white swelling or firm glandular bump).',
      hi: '४ गोलियां दिन में ३ बार गुनगुने पानी के साथ (दूसरे चरण की सूजन व सफेद पपड़ी हेतु)।',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩ ਵਾਰ ਕੋਸੇ ਪਾਣੀ ਨਾਲ (ਦੂਜੇ ਪੜਾਅ ਦੀ ਸੋਜ ਤੇ ਸਫੇਦ ਛਿਲਕਿਆਂ ਲਈ)।',
    },
    reason: {
      painful_boil: {
        en: 'Second-stage hard swelling before suppuration: helps resolve firm, swollen tender nodules and acne bumps.',
        hi: 'दूसरे चरण की सूजन व कड़ी गांठ: मवाद बनने से पहले कठोर सूजे फोड़े को बैठाने में मुख्य सहायक।',
        pa: 'ਦੂਜੇ ਪੜਾਅ ਦੀ ਸਖ਼ਤ ਸੋਜ: ਰੇਸ਼ਾ ਬਣਨ ਤੋਂ ਪਹਿਲਾਂ ਸੁੱਜੀ ਗੰਢ ਤੇ ਫੋੜੇ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
      },
      dry_flaky: {
        en: 'Clears white mealy scales, stubborn whitish crusts, and mild scalp flakes.',
        hi: 'सफेद आटे जैसी पपड़ी, भूसी व सफेद छिलकों वाली त्वचा के लिए श्रेष्ठ।',
        pa: 'ਸਫੇਦ ਪੇਪੜੀ, ਸਿੱਕਰੀ ਅਤੇ ਸਫੇਦ ਛਿਲਕਿਆਂ ਵਾਲੀ ਚਮੜੀ ਲਈ ਉੱਤਮ।',
      },
      redness_heat: {
        en: 'Follows Ferrum Phos when redness develops firm swelling or white exudate.',
        hi: 'लाली के बाद जब सूजन या सफेद परत बने तब सूजन कम करता है।',
        pa: 'ਲਾਲੀ ਤੋਂ ਬਾਅਦ ਜਦੋਂ ਸੋਜ ਜਾਂ ਸਫੇਦ ਤਹਿ ਬਣੇ ਤਾਂ ਸੋਜ ਘਟਾਉਂਦਾ ਹੈ।',
      },
      itching: {
        en: 'Supports firm itchy papules and swollen allergic bumps.',
        hi: 'सूजे हुए खुजलीदार दानों को शांत करने में सहायक।',
        pa: 'ਸੁੱਜੇ ਹੋਏ ਖਾਰਸ਼ ਵਾਲੇ ਦਾਣਿਆਂ ਨੂੰ ਸ਼ਾਂਤ ਕਰਨ ਵਿੱਚ ਮਦਦਗਾਰ।',
      },
      yellow_pus: {
        en: 'Supports surrounding fibrinous swelling around pimples.',
        hi: 'दाने के चारों ओर की कठोर सूजन को नरम करने में सहायक।',
        pa: 'ਫਿੰਸੀ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਦੀ ਸਖ਼ਤ ਸੋਜ ਨੂੰ ਘਟਾਉਂਦਾ ਹੈ।',
      },
      watery_fluid: {
        en: 'Useful when thin blisters turn whitish-thick.',
        hi: 'जब पानी जैसे दाने गाढ़े सफेद होने लगें तब सहायक।',
        pa: 'ਜਦੋਂ ਪਾਣੀ ਵਾਲੇ ਦਾਣੇ ਗਾੜ੍ਹੇ ਸਫੇਦ ਹੋਣ ਲੱਗਣ ਤਾਂ ਸਹਾਇਕ।',
      },
      default: {
        en: 'Reduces localized tissue swelling and fibrinous skin exudates.',
        hi: 'त्वचा की स्थानीय सूजन व सफेदाभ परत को कम करता है।',
        pa: 'ਚਮੜੀ ਦੀ ਸੋਜ ਅਤੇ ਸਫੇਦ ਪਰਤ ਨੂੰ ਘਟਾਉਂਦਾ ਹੈ।',
      },
    },
  },
  'calc-sulph': {
    potency: '6X',
    dosage: {
      en: '4 tablets 3 times daily until crusts and yellow discharge clear completely.',
      hi: '४ गोलियां दिन में ३ बार गुनगुने पानी से (पीले स्राव व पपड़ी सूखने तक)।',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩ ਵਾਰ ਕੋਸੇ ਪਾਣੀ ਨਾਲ (ਪੀਲਾ ਰੇਸ਼ਾ ਤੇ ਪੇਪੜੀ ਸਾਫ਼ ਹੋਣ ਤੱਕ)।',
    },
    reason: {
      yellow_pus: {
        en: 'Primary blood & pus cleanser: indicated whenever thick yellow pus or yellow-crusted pimples are present.',
        hi: 'पीले मवाद का प्रमुख लवण: पीली गाढ़ी पस, पपड़ीदार मुंहासे व पकते दानों की मुख्य औषधि।',
        pa: 'ਪੀਲੇ ਰੇਸ਼ੇ ਦਾ ਮੁੱਖ ਲੂਣ: ਪੀਲੀ ਗਾੜ੍ਹੀ ਪੱਸ, ਪੇਪੜੀਦਾਰ ਕਿੱਲਾਂ ਅਤੇ ਪੱਕੇ ਦਾਣਿਆਂ ਲਈ ਉੱਤਮ।',
      },
      painful_boil: {
        en: 'When a painful boil shows a yellow pus head, helps drain cleanly and soothe soreness.',
        hi: 'जब दर्दनाक फोड़े में पीला मवाद दिखने लगे तो शीघ्र भरने व सूखने में मदद करता है।',
        pa: 'ਜਦੋਂ ਦਰਦਨਾਕ ਫੋੜੇ ਵਿੱਚ ਪੀਲਾ ਰੇਸ਼ਾ ਦਿਸੇ ਤਾਂ ਸਾਫ਼ ਸੁਕਾਉਣ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ।',
      },
      dry_flaky: {
        en: 'Assists healing where dry skin forms stubborn yellow scabs.',
        hi: 'पीली पपड़ी जमने वाली त्वचा को स्वच्छ करने में सहायक।',
        pa: 'ਪੀਲੀ ਪੇਪੜੀ ਵਾਲੀ ਚਮੜੀ ਨੂੰ ਸਾਫ਼ ਕਰਨ ਵਿੱਚ ਸਹਾਇਕ।',
      },
      itching: {
        en: 'Eases crusting skin eruptions that itch and ooze yellowish matter.',
        hi: 'पीला स्राव व खुजली वाले दानों को सुखाने में सहायक।',
        pa: 'ਪੀਲੇ ਰਸਾਅ ਤੇ ਖਾਰਸ਼ ਵਾਲੇ ਦਾਣਿਆਂ ਨੂੰ ਸੁਕਾਉਣ ਵਿੱਚ ਸਹਾਇਕ।',
      },
      redness_heat: {
        en: 'Clears lingering inflamed spots transitioning toward yellow crusting.',
        hi: 'लाली से पकने की अवस्था में जा रहे दानों के लिए सहायक।',
        pa: 'ਲਾਲੀ ਤੋਂ ਪੱਕਣ ਵੱਲ ਜਾ ਰਹੇ ਦਾਣਿਆਂ ਲਈ ਸਹਾਇਕ।',
      },
      watery_fluid: {
        en: 'Helps when fluid becomes cloudy or yellowish.',
        hi: 'स्राव गाढ़ा या पीला होने पर सहायक।',
        pa: 'ਰਸਾਅ ਗਾੜ੍ਹਾ ਜਾਂ ਪੀਲਾ ਹੋਣ ਤੇ ਸਹਾਇਕ।',
      },
      default: {
        en: 'Dr. Schüssler’s classic connective-tissue cleanser for suppuration.',
        hi: 'मवाद व पपड़ीदार चर्म विकारों का प्रमुख शोधक लवण।',
        pa: 'ਰੇਸ਼ੇ ਤੇ ਪੇਪੜੀ ਵਾਲੇ ਚਮੜੀ ਰੋਗਾਂ ਦਾ ਮੁੱਖ ਸ਼ੋਧਕ ਲੂਣ।',
      },
    },
  },
  silicea: {
    potency: '12X',
    dosage: {
      en: '4 tablets twice or thrice daily (deep-seated boils; note diabetic red-flag alert below).',
      hi: '४ गोलियां दिन में २–३ बार गुनगुने पानी से (गहरे फोड़े व त्वचा पुनर्निर्माण हेतु; नीचे मधुमेह चेतावनी अवश्य पढ़ें)।',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੨–੩ ਵਾਰ ਕੋਸੇ ਪਾਣੀ ਨਾਲ (ਡੂੰਘੇ ਫੋੜੇ ਲਈ; ਹੇਠਾਂ ਸ਼ੂਗਰ ਚੇਤਾਵਨੀ ਜ਼ਰੂਰ ਪੜ੍ਹੋ)।',
    },
    reason: {
      painful_boil: {
        en: 'Deep tissue cleanser & collagen support: aids deep-seated boils and slow-healing spots naturally without squeezing.',
        hi: 'गहरे फोड़े का सहायक लवण: बिना दबाए या फोड़े गहरे दर्दनाक फोड़े को स्वाभाविक रूप से पकाकर ठीक करने में सहायक।',
        pa: 'ਡੂੰਘੇ ਫੋੜੇ ਦਾ ਸਹਾਇਕ ਲੂਣ: ਬਿਨਾਂ ਦਬਾਏ ਡੂੰਘੇ ਫੋੜੇ ਨੂੰ ਕੁਦਰਤੀ ਤਰੀਕੇ ਨਾਲ ਠੀਕ ਕਰਨ ਵਿੱਚ ਸਹਾਇਕ।',
      },
      yellow_pus: {
        en: 'Completes clearance of deep lingering suppuration alongside Calc Sulph.',
        hi: 'गहरे जमे मवाद को जड़ से साफ़ कर स्वस्थ त्वचा बनाने में सहायक।',
        pa: 'ਡੂੰਘੇ ਜੰਮੇ ਰੇਸ਼ੇ ਨੂੰ ਸਾਫ਼ ਕਰਕੇ ਨਵੀਂ ਚਮੜੀ ਬਣਾਉਣ ਵਿੱਚ ਮਦਦਗਾਰ।',
      },
      dry_flaky: {
        en: 'Strengthens brittle skin, nail ridges, and tender sensitive spots.',
        hi: 'कमज़ोर संवेदनशील त्वचा व नाखूनों को पोषण देता है।',
        pa: 'ਕਮਜ਼ੋਰ ਤੇ ਸੰਵੇਦਨਸ਼ੀਲ ਚਮੜੀ ਨੂੰ ਮਜ਼ਬੂਤੀ ਦਿੰਦਾ ਹੈ।',
      },
      itching: {
        en: 'Supports slow-healing irritated spots prone to sensitivity.',
        hi: 'देर से भरने वाले संवेदनशील दानों में सहायक।',
        pa: 'ਦੇਰ ਨਾਲ ਭਰਨ ਵਾਲੇ ਸੰਵੇਦਨਸ਼ੀਲ ਦਾਣਿਆਂ ਵਿੱਚ ਸਹਾਇਕ।',
      },
      redness_heat: {
        en: 'Helpful when a localized sore knot remains tender and slow to settle.',
        hi: 'जब कोई सूजी गांठ लंबे समय तक संवेदनशील रहे तब सहायक।',
        pa: 'ਜਦੋਂ ਕੋਈ ਸੁੱਜੀ ਗੰਢ ਲੰਬੇ ਸਮੇਂ ਤੱਕ ਨਾ ਬੈਠੇ ਤਾਂ ਸਹਾਇਕ।',
      },
      watery_fluid: {
        en: 'Supports skin barrier repair after fluid eruptions dry down.',
        hi: 'दाने सूखने के बाद त्वचा की मरम्मत में सहायक।',
        pa: 'ਦਾਣੇ ਸੁੱਕਣ ਤੋਂ ਬਾਅਦ ਚਮੜੀ ਦੀ ਮੁਰੰਮਤ ਵਿੱਚ ਸਹਾਇਕ।',
      },
      default: {
        en: 'Promotes cellular connective-tissue repair and natural abscess resolution.',
        hi: 'त्वचा के ऊतकों की मरम्मत व गहरे दानों के शांत होने में सहायक।',
        pa: 'ਚਮੜੀ ਦੇ ਸੈੱਲਾਂ ਦੀ ਮੁਰੰਮਤ ਵਿੱਚ ਸਹਾਇਕ।',
      },
    },
  },
  'nat-mur': {
    potency: '6X',
    dosage: {
      en: '4 tablets 3 times daily (watery blisters, eczema moisture balance, or dry hydration deficit).',
      hi: '४ गोलियां दिन में ३ बार (पानी भरे दाने, नमी असंतुलन व एलर्जी खुजली हेतु)।',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩ ਵਾਰ (ਪਾਣੀ ਵਾਲੇ ਛਾਲੇ, ਨਮੀ ਸੰਤੁਲਨ ਤੇ ਐਲਰਜੀ ਖਾਰਸ਼ ਲਈ)।',
    },
    reason: {
      watery_fluid: {
        en: 'Master cellular moisture balancer: specifically targets clear watery blisters, oozing allergy hives, and insect-like welts.',
        hi: 'जल-संतुलन का मुख्य लवण: साफ़ पानी भरे छाले, पित्ती व पानी जैसे रिसाव वाली एलर्जी की श्रेष्ठ औषधि।',
        pa: 'ਪਾਣੀ ਸੰਤੁਲਨ ਦਾ ਮੁੱਖ ਲੂਣ: ਸਾਫ਼ ਪਾਣੀ ਵਾਲੇ ਛਾਲੇ, ਪਿੱਤੀ ਅਤੇ ਪਾਣੀ ਵਰਗੇ ਰਸਾਅ ਲਈ ਉੱਤਮ।',
      },
      itching: {
        en: 'Calms stinging, watery allergic itching on bends of joints, face, or scalp.',
        hi: 'पित्ती जैसी तेज़ खुजली व एलर्जी वाले दानों को शांत करता है।',
        pa: 'ਪਿੱਤੀ ਵਰਗੀ ਤੇਜ਼ ਖਾਰਸ਼ ਤੇ ਐਲਰਜੀ ਵਾਲੇ ਧੱਫੜਾਂ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
      },
      dry_flaky: {
        en: 'Restores cellular hydration when skin alternates between parched dryness and watery flare.',
        hi: 'त्वचा के अत्यधिक रूखेपन व नमी की कमी को संतुलित करता है।',
        pa: 'ਚਮੜੀ ਦੇ ਜ਼ਿਆਦਾ ਰੁੱਖੇਪਣ ਅਤੇ ਨਮੀ ਦੀ ਕਮੀ ਨੂੰ ਠੀਕ ਕਰਦਾ ਹੈ।',
      },
      redness_heat: {
        en: 'Helpful for sun-triggered redness and prickly heat hives.',
        hi: 'धूप या गर्मी से होने वाली घमौरियों व एलर्जी लाली में सहायक।',
        pa: 'ਧੁੱਪ ਜਾਂ ਗਰਮੀ ਨਾਲ ਹੋਣ ਵਾਲੀ ਲਾਲੀ ਤੇ ਪਿੱਤੀ ਵਿੱਚ ਸਹਾਇਕ।',
      },
      yellow_pus: {
        en: 'Balances tissue hydration around healing eruptions.',
        hi: 'त्वचा की नमी को संतुलित रखने में सहायक।',
        pa: 'ਚਮੜੀ ਦੀ ਨਮੀ ਨੂੰ ਸੰਤੁਲਿਤ ਰੱਖਣ ਵਿੱਚ ਸਹਾਇਕ।',
      },
      painful_boil: {
        en: 'Balances interstitial fluid around localized swelling.',
        hi: 'सूजन के आसपास के तरल संतुलन में सहायक।',
        pa: 'ਸੋਜ ਦੇ ਆਸ-ਪਾਸ ਤਰਲ ਸੰਤੁਲਨ ਵਿੱਚ ਮਦਦਗਾਰ।',
      },
      default: {
        en: 'Regulates water distribution across epithelial skin cells.',
        hi: 'त्वचा की कोशिकाओं में जल व नमी का संतुलन बनाए रखता है।',
        pa: 'ਚਮੜੀ ਦੇ ਸੈੱਲਾਂ ਵਿੱਚ ਨਮੀ ਦਾ ਸੰਤੁਲਨ ਬਣਾਈ ਰੱਖਦਾ ਹੈ।',
      },
    },
  },
  'kali-sulph': {
    potency: '6X',
    dosage: {
      en: '4 tablets 3 times daily for 4–8 weeks (chronic peeling, yellow flakes, warmth-worse itching).',
      hi: '४ गोलियां दिन में ३ बार गुनगुने पानी से (पपड़ी, भूसी व शाम को बढ़ती खुजली हेतु)।',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩ ਵਾਰ ਕੋਸੇ ਪਾਣੀ ਨਾਲ (ਪੇਪੜੀ, ਸਿੱਕਰੀ ਤੇ ਸ਼ਾਮ ਦੀ ਖਾਰਸ਼ ਲਈ)।',
    },
    reason: {
      dry_flaky: {
        en: 'Primary epithelial desquamation salt: clears dry peeling skin, sticky yellowish flakes, scalp dandruff, and psoriasis scales.',
        hi: 'पपड़ी व छिलके उतरने का मुख्य लवण: पीली-सूखी पपड़ी, सिर की रूसी व सोरायसिस जैसे छिलकों की प्रमुख औषधि।',
        pa: 'ਪੇਪੜੀ ਤੇ ਛਿਲਕੇ ਉਤਰਨ ਦਾ ਮੁੱਖ ਲੂਣ: ਸੁੱਕੀ-ਪੀਲੀ ਪੇਪੜੀ, ਸਿੱਕਰੀ ਅਤੇ ਛਿਲਕੇ ਵਾਲੀ ਚਮੜੀ ਲਈ ਉੱਤਮ।',
      },
      itching: {
        en: 'Classic indicator: skin itching that intensifies in warm rooms or at night.',
        hi: 'विशेष लक्षण: बंद कमरे या बिस्तर की गर्माहट से बढ़ने वाली खुजली में तुरंत लाभकारी।',
        pa: 'ਖਾਸ ਲੱਛਣ: ਬਿਸਤਰੇ ਦੀ ਗਰਮੀ ਜਾਂ ਸ਼ਾਮ ਵੇਲੇ ਵਧਣ ਵਾਲੀ ਖਾਰਸ਼ ਵਿੱਚ ਬਹੁਤ ਲਾਭਦਾਇਕ।',
      },
      yellow_pus: {
        en: 'Supports slimy yellow-crust healing in the third stage of skin inflammation.',
        hi: 'तीसरे चरण की पीली चिपचिपी परत को साफ़ कर नई त्वचा लाता है।',
        pa: 'ਤੀਜੇ ਪੜਾਅ ਦੀ ਪੀਲੀ ਚਿਪਚਿਪੀ ਤਹਿ ਨੂੰ ਸਾਫ਼ ਕਰਕੇ ਨਵੀਂ ਚਮੜੀ ਲਿਆਉਂਦਾ ਹੈ।',
      },
      redness_heat: {
        en: 'Brings oxygen to epidermal layers during lingering warm flares.',
        hi: 'त्वचा की ऊपरी परत में प्राणवायु बढ़ाकर रंगत व स्वास्थ्य सुधारता है।',
        pa: 'ਚਮੜੀ ਦੀ ਉੱਪਰਲੀ ਪਰਤ ਵਿੱਚ ਆਕਸੀਜਨ ਵਧਾ ਕੇ ਤੰਦਰੁਸਤੀ ਲਿਆਉਂਦਾ ਹੈ।',
      },
      watery_fluid: {
        en: 'Supports skin shedding smoothly once blisters subside.',
        hi: 'दाने बैठने के बाद त्वचा की सफाई में सहायक।',
        pa: 'ਦਾਣੇ ਬੈਠਣ ਤੋਂ ਬਾਅਦ ਚਮੜੀ ਦੀ ਸਫਾਈ ਵਿੱਚ ਸਹਾਇਕ।',
      },
      painful_boil: {
        en: 'Aids epidermal turnover as boils resolve.',
        hi: 'फोड़ा ठीक होने के बाद त्वचा की परत को सामान्य करने में सहायक।',
        pa: 'ਫੋੜਾ ਠੀਕ ਹੋਣ ਤੋਂ ਬਾਅਦ ਚਮੜੀ ਨੂੰ ਆਮ ਬਣਾਉਣ ਵਿੱਚ ਸਹਾਇਕ।',
      },
      default: {
        en: 'Restores oxygen exchange in epidermal layers and clears scales.',
        hi: 'त्वचा की ऊपरी परत का नवीनीकरण कर पपड़ी हटाता है।',
        pa: 'ਚਮੜੀ ਦੀ ਉੱਪਰਲੀ ਪਰਤ ਨੂੰ ਨਵਾਂ ਬਣਾਉਂਦਾ ਹੈ।',
      },
    },
  },
};

export function buildSkinDiagnosisReport(params: {
  bodyArea: SkinBodyAreaId;
  selectedSymptoms: SkinSymptomId[];
  isDiabetic: boolean;
  isSpreadingOrFever: boolean;
  metrics: SkinOpticalMetrics | null;
}): SkinDiagnosisReport {
  const { bodyArea, selectedSymptoms, isDiabetic, isSpreadingOrFever, metrics } = params;
  const hasEvidence = selectedSymptoms.length > 0;
  const isUrgentSafetyFlag = isDiabetic || isSpreadingOrFever;

  const scores = new Map<string, { score: number; topSymptom: SkinSymptomId | 'default' }>();
  const bump = (saltId: string, pts: number, symptom: SkinSymptomId | 'default') => {
    const prev = scores.get(saltId);
    if (!prev) {
      scores.set(saltId, { score: pts, topSymptom: symptom });
    } else {
      scores.set(saltId, {
        score: prev.score + pts,
        topSymptom: pts >= 4 || prev.topSymptom === 'default' ? symptom : prev.topSymptom,
      });
    }
  };

  for (const sym of selectedSymptoms) {
    if (sym === 'itching') {
      bump('nat-mur', 4, 'itching');
      bump('kali-sulph', 4, 'itching');
      bump('kali-mur', 2, 'itching');
    } else if (sym === 'redness_heat') {
      bump('ferr-phos', 5, 'redness_heat');
      bump('kali-mur', 2, 'redness_heat');
    } else if (sym === 'yellow_pus') {
      bump('calc-sulph', 5, 'yellow_pus');
      bump('silicea', 4, 'yellow_pus');
      bump('kali-sulph', 2, 'yellow_pus');
    } else if (sym === 'watery_fluid') {
      bump('nat-mur', 5, 'watery_fluid');
      bump('kali-mur', 2, 'watery_fluid');
    } else if (sym === 'dry_flaky') {
      bump('kali-sulph', 5, 'dry_flaky');
      bump('kali-mur', 4, 'dry_flaky');
      bump('nat-mur', 2, 'dry_flaky');
    } else if (sym === 'painful_boil') {
      bump('silicea', 5, 'painful_boil');
      bump('calc-sulph', 4, 'painful_boil');
      bump('ferr-phos', 3, 'painful_boil');
      bump('kali-mur', 3, 'painful_boil');
    }
  }

  // Body area gentle refinement only when user selected symptoms
  if (hasEvidence) {
    if (bodyArea === 'scalp') bump('kali-sulph', 1, 'dry_flaky');
    if (bodyArea === 'hands_feet' && selectedSymptoms.includes('dry_flaky')) {
      bump('nat-mur', 1, 'dry_flaky');
    }
    if (metrics && metrics.lightingStatus === 'good') {
      if (metrics.rednessIndex >= 38) bump('ferr-phos', 1, 'redness_heat');
      if (metrics.yellownessIndex >= 42) bump('calc-sulph', 1, 'yellow_pus');
    }
  }

  const rankedSalts: SkinSaltRecommendation[] = Array.from(scores.entries())
    .sort((a, b) => b[1].score - a[1].score)
    .slice(0, 4)
    .map(([saltId, meta], idx) => {
      const def = SALT_CLINICAL_DATA[saltId] || SALT_CLINICAL_DATA['kali-sulph'];
      return {
        saltId,
        role: idx === 0 ? 'primary' : 'supportive',
        potency: def.potency,
        score: meta.score,
        dosage: def.dosage,
        reason: def.reason[meta.topSymptom] || def.reason.default,
      };
    });

  // Always consider BC-20 for skin disorders alongside symptom-specific BCs (BC-11 if fever/redness, BC-22 for scrofulous/boils)
  const bioCombinations: SkinBioCombinationRecommendation[] = [];
  if (hasEvidence) {
    bioCombinations.push({
      code: 'BC-20',
      reason: {
        en: 'Core Schüssler skin formula (Calc Fluor, Calc Sulph, Nat Mur, Kali Sulph, Nat Sulph) for eczema, rashes, boils, and flaking.',
        hi: 'चर्म रोगों का मुख्य बायो-कॉम्बिनेशन २० (एक्जिमा, खुजली, दाने व पपड़ी हेतु)।',
        pa: 'ਚਮੜੀ ਰੋਗਾਂ ਦਾ ਮੁੱਖ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ੨੦ (ਖਾਰਸ਼, ਦਾਣੇ, ਫਿੰਸੀਆਂ ਤੇ ਪੇਪੜੀ ਲਈ)।',
      },
    });
    if (selectedSymptoms.includes('redness_heat') || isSpreadingOrFever) {
      bioCombinations.push({
        code: 'BC-11',
        reason: {
          en: 'Supports inflammatory heat and acute tissue redness (confirm fever medically).',
          hi: 'तीव्र लाली, सूजन व गर्माहट में सहायक (तेज़ बुखार होने पर तुरंत चिकित्सक से मिलें)।',
          pa: 'ਤੇਜ਼ ਲਾਲੀ, ਤਪਸ਼ ਤੇ ਸੋਜ ਵਿੱਚ ਸਹਾਇਕ (ਬੁਖਾਰ ਹੋਣ ਤੇ ਤੁਰੰਤ ਡਾਕਟਰ ਨੂੰ ਮਿਲੋ)।',
        },
      });
    }
    if (selectedSymptoms.includes('painful_boil') || selectedSymptoms.includes('yellow_pus')) {
      bioCombinations.push({
        code: 'BC-22',
        reason: {
          en: 'Supportive blend for suppurative boils, glandular swellings, and recurring skin eruptions.',
          hi: 'पस वाले फोड़े, गांठें व बार-बार निकलने वाले दानों में सहायक संयोजन।',
          pa: 'ਰੇਸ਼ੇ ਵਾਲੇ ਫੋੜੇ, ਗੰਢਾਂ ਤੇ ਵਾਰ-ਵਾਰ ਹੋਣ ਵਾਲੀਆਂ ਫਿੰਸੀਆਂ ਵਿੱਚ ਸਹਾਇਕ।',
        },
      });
    }
  }

  // Build pure-trilingual clinical summary
  const areaObj = SKIN_BODY_AREAS.find((a) => a.id === bodyArea) || SKIN_BODY_AREAS[4];
  const symptomNamesEn = selectedSymptoms
    .map((id) => SKIN_SYMPTOMS.find((s) => s.id === id)?.label.en || id)
    .join(', ');
  const symptomNamesHi = selectedSymptoms
    .map((id) => SKIN_SYMPTOMS.find((s) => s.id === id)?.label.hi || id)
    .join(', ');
  const symptomNamesPa = selectedSymptoms
    .map((id) => SKIN_SYMPTOMS.find((s) => s.id === id)?.label.pa || id)
    .join(', ');

  const summary: LocalizedString = !hasEvidence
    ? {
        en: 'Select at least one visible skin symptom above to view Dr. Schüssler tissue salt guidance.',
        hi: 'डॉ. शूस्लर लवण मार्गदर्शन देखने के लिए कृपया ऊपर कम से कम एक स्पष्ट त्वचा लक्षण चुनें।',
        pa: 'ਡਾ. ਸ਼ੂਸਲਰ ਲੂਣ ਜਾਣਕਾਰੀ ਦੇਖਣ ਲਈ ਕਿਰਪਾ ਕਰਕੇ ਉੱਪਰ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਸਪੱਸ਼ਟ ਲੱਛਣ ਚੁਣੋ।',
      }
    : isUrgentSafetyFlag
    ? {
        en: `Important Safety Notice for ${areaObj.label.en} (${symptomNamesEn}): Because diabetes or fever/spreading redness is marked, seek prompt in-person medical evaluation alongside any educational tissue salt notes.`,
        hi: `${areaObj.label.hi} (${symptomNamesHi}) हेतु महत्वपूर्ण सुरक्षा सूचना: मधुमेह या बुखार/फैलती लाली दर्ज होने के कारण कृपया तुरंत प्रत्यक्ष चिकित्सकीय जांच अवश्य कराएं।`,
        pa: `${areaObj.label.pa} (${symptomNamesPa}) ਲਈ ਜ਼ਰੂਰੀ ਸੁਰੱਖਿਆ ਸੂਚਨਾ: ਸ਼ੂਗਰ ਜਾਂ ਬੁਖਾਰ/ਫੈਲਦੀ ਲਾਲੀ ਹੋਣ ਕਰਕੇ ਕਿਰਪਾ ਕਰਕੇ ਤੁਰੰਤ ਯੋਗ ਡਾਕਟਰ ਕੋਲੋਂ ਸਿੱਧੀ ਜਾਂਚ ਕਰਵਾਓ।`,
      }
    : {
        en: `${areaObj.label.en} skin pattern matched for: ${symptomNamesEn}. Matched Dr. Schüssler cellular tissue salts and Bio-Combination 20 are listed below.`,
        hi: `${areaObj.label.hi} पर चुने गए लक्षण (${symptomNamesHi}) के अनुसार उपयुक्त डॉ. शूस्लर लवण व बायो-कॉम्बिनेशन २० नीचे दिए गए हैं।`,
        pa: `${areaObj.label.pa} ਉੱਤੇ ਚੁਣੇ ਗਏ ਲੱਛਣਾਂ (${symptomNamesPa}) ਅਨੁਸਾਰ ਢੁਕਵੇਂ ਡਾ. ਸ਼ੂਸਲਰ ਲੂਣ ਅਤੇ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ੨੦ ਹੇਠਾਂ ਦਰਜ ਹਨ।`,
      };

  const canSuggestPaste =
    hasEvidence &&
    !isSpreadingOrFever &&
    !(isDiabetic && bodyArea === 'hands_feet');

  const pasteSteps: LocalizedStringArray = canSuggestPaste
    ? {
        en: [
          'Wash your hands gently with clean soap and lukewarm water before touching the skin area.',
          'Crush 4–5 tablets of Kali Mur 6X (or Ferrum Phos 6X for hot redness / Calc Sulph 6X for minor crusting) using a clean spoon.',
          'Mix with a few drops of cooled boiled water (for weeping/moist rashes) OR pure virgin coconut oil (for dry/flaky patches) into a smooth external paste.',
          'Apply lightly AROUND intact outer skin — keep away from eyes, deep open cuts, or bleeding sores, and rinse gently after 20–30 minutes.',
        ],
        hi: [
          'त्वचा को छूने से पहले अपने हाथ स्वच्छ साबुन व गुनगुने पानी से अच्छी तरह धो लें।',
          'स्वच्छ चम्मच से काली म्यूर ६एक्स (या लाली हेतु फेरम फॉस ६एक्स / सूखी पपड़ी हेतु काली सल्फ ६एक्स) की ४–५ गोलियां बारीक पीस लें।',
          'गीले या रिसते दानों पर कुछ बूंद उबालकर ठंडा किया स्वच्छ पानी मिलाएं, अथवा रूखी पपड़ी पर शुद्ध नारियल तेल मिलाकर हल्का लेप तैयार करें।',
          'यह लेप केवल बाहरी साबुत त्वचा पर हल्के हाथ से लगाएं — आंखों, गहरे खुले घाव या बहते रक्त पर न लगाएं, और २०–३० मिनट बाद साफ़ पानी से धो लें।',
        ],
        pa: [
          'ਚਮੜੀ ਨੂੰ ਛੂਹਣ ਤੋਂ ਪਹਿਲਾਂ ਆਪਣੇ ਹੱਥ ਸਾਫ਼ ਸਾਬਣ ਅਤੇ ਕੋਸੇ ਪਾਣੀ ਨਾਲ ਚੰਗੀ ਤਰ੍ਹਾਂ ਧੋ ਲਓ।',
          'ਸਾਫ਼ ਚਮਚ ਨਾਲ ਕਾਲੀ ਮਿਊਰ ੬ਐਕਸ (ਜਾਂ ਲਾਲੀ ਲਈ ਫੇਰਮ ਫੌਸ ੬ਐਕਸ / ਸੁੱਕੀ ਪੇਪੜੀ ਲਈ ਕਾਲੀ ਸਲਫ ੬ਐਕਸ) ਦੀਆਂ ੪–੫ ਗੋਲੀਆਂ ਬਾਰੀਕ ਪੀਸ ਲਓ।',
          'ਗਿੱਲੇ ਦਾਣਿਆਂ ਉੱਤੇ ਉਬਾਲ ਕੇ ਠੰਢੇ ਕੀਤੇ ਸਾਫ਼ ਪਾਣੀ ਦੀਆਂ ਕੁਝ ਬੂੰਦਾਂ ਮਿਲਾਓ, ਜਾਂ ਸੁੱਕੀ ਪੇਪੜੀ ਲਈ ਸ਼ੁੱਧ ਨਾਰੀਅਲ ਤੇਲ ਵਿੱਚ ਮਿਲਾ ਕੇ ਹਲਕਾ ਲੇਪ ਬਣਾਓ।',
          'ਇਹ ਲੇਪ ਸਿਰਫ਼ ਬਾਹਰੀ ਸਾਬਤ ਚਮੜੀ ਉੱਤੇ ਹਲਕੇ ਹੱਥ ਨਾਲ ਲਗਾਓ — ਅੱਖਾਂ, ਡੂੰਘੇ ਖੁੱਲ੍ਹੇ ਜ਼ਖ਼ਮ ਜਾਂ ਖੂਨ ਵਾਲੀ ਥਾਂ ਤੋਂ ਦੂਰ ਰੱਖੋ ਅਤੇ ੨੦–੩੦ ਮਿੰਟ ਬਾਅਦ ਸਾਫ਼ ਪਾਣੀ ਨਾਲ ਧੋ ਲਓ।',
        ],
      }
    : {
        en: [
          'External paste application is paused automatically when diabetes (especially on hands/feet), high fever, or rapidly spreading redness is flagged.',
          'Keep the area clean, dry, and uncovered or lightly covered with sterile gauze until examined in person by a qualified physician.',
        ],
        hi: [
          'मधुमेह (विशेषकर हाथ-पैर के घाव), तेज़ बुखार या तेज़ी से फैलती लाली होने पर बाहरी लेप न लगाएं।',
          'जब तक चिकित्सक प्रत्यक्ष जांच न कर लें, प्रभावित हिस्से को स्वच्छ व सूखा रखें तथा किसी भी घरेलू या बाहरी लेप का प्रयोग न करें।',
        ],
        pa: [
          'ਸ਼ੂਗਰ (ਖਾਸ ਕਰਕੇ ਹੱਥਾਂ-ਪੈਰਾਂ ਤੇ), ਤੇਜ਼ ਬੁਖਾਰ ਜਾਂ ਤੇਜ਼ੀ ਨਾਲ ਫੈਲਦੀ ਲਾਲੀ ਹੋਣ ਤੇ ਬਾਹਰੀ ਲੇਪ ਨਾ ਲਗਾਓ।',
          'ਡਾਕਟਰ ਵੱਲੋਂ ਸਿੱਧੀ ਜਾਂਚ ਹੋਣ ਤੱਕ ਇਸ ਥਾਂ ਨੂੰ ਸਾਫ਼ ਅਤੇ ਸੁੱਕਾ ਰੱਖੋ ਅਤੇ ਕੋਈ ਵੀ ਬਾਹਰੀ ਲੇਪ ਨਾ ਲਗਾਓ।',
        ],
      };

  const pasteSafetyRule: LocalizedString = canSuggestPaste
    ? {
        en: 'For external intact-skin soothing only. Discontinue immediately if tingling increases.',
        hi: 'केवल बाहरी साबुत त्वचा की शांति हेतु। जलन बढ़ने पर तुरंत धोकर बंद करें।',
        pa: 'ਸਿਰਫ਼ ਬਾਹਰੀ ਸਾਬਤ ਚਮੜੀ ਦੇ ਆਰਾਮ ਲਈ। ਜਲਣ ਵਧਣ ਤੇ ਤੁਰੰਤ ਧੋ ਕੇ ਬੰਦ ਕਰੋ।',
      }
    : {
        en: 'Do NOT apply pastes or home mixtures onto diabetic foot/hand lesions or spreading infections.',
        hi: 'मधुमेह रोगी या फैलते संक्रमण पर कोई भी बाहरी लेप कदापि न लगाएं।',
        pa: 'ਸ਼ੂਗਰ ਦੇ ਮਰੀਜ਼ ਜਾਂ ਫੈਲਦੇ ਇਨਫੈਕਸ਼ਨ ਉੱਤੇ ਕੋਈ ਵੀ ਬਾਹਰੀ ਲੇਪ ਬਿਲਕੁਲ ਨਾ ਲਗਾਓ।',
      };

  const cautionAlerts: LocalizedStringArray = {
    en: [
      'Never squeeze, prick, scratch, or pop boils, blisters, or pimples — doing so pushes infection deeper into tissues.',
      'Seek urgent in-person medical care if the patient has diabetes, high fever, severe swelling, unbearable pain, pus with foul odor, or rapidly spreading red streaks.',
      'Educational & wellness reference only: visual screening does not replace a qualified doctor’s physical skin examination.',
    ],
    hi: [
      'फोड़े, छाले या मुंहासों को कभी न दबाएं, न नोंचें और न ही पिन से फोड़ें — ऐसा करने से संक्रमण शरीर के भीतर गहराई तक फैल सकता है।',
      'मधुमेह रोगी होने, तेज़ बुखार आने, भारी सूजन, असहनीय दर्द या तेज़ी से फैलती लाल धारियां दिखने पर बिना विलंब तुरंत अस्पताल व योग्य चिकित्सक के पास जाएं।',
      'यह केवल शैक्षणिक एवं स्वास्थ्य संदर्भ सहायता है — यह योग्य चिकित्सक की प्रत्यक्ष शारीरिक जांच का विकल्प नहीं है।',
    ],
    pa: [
      'ਫੋੜੇ, ਛਾਲੇ ਜਾਂ ਫਿੰਸੀਆਂ ਨੂੰ ਕਦੇ ਨਾ ਦਬਾਓ, ਨਾ ਖੁਰਕੋ ਅਤੇ ਨਾ ਹੀ ਸੂਈ ਨਾਲ ਫੋੜੋ — ਅਜਿਹਾ ਕਰਨ ਨਾਲ ਇਨਫੈਕਸ਼ਨ ਅੰਦਰ ਤੱਕ ਫੈਲ ਸਕਦੀ ਹੈ।',
      'ਜੇ ਮਰੀਜ਼ ਨੂੰ ਸ਼ੂਗਰ ਹੋਵੇ, ਤੇਜ਼ ਬੁਖਾਰ, ਭਾਰੀ ਸੋਜ, ਅਸਹਿ ਦਰਦ ਜਾਂ ਤੇਜ਼ੀ ਨਾਲ ਫੈਲਦੀਆਂ ਲਾਲ ਧਾਰੀਆਂ ਦਿਸਣ, ਤਾਂ ਤੁਰੰਤ ਹਸਪਤਾਲ ਵਿੱਚ ਡਾਕਟਰ ਤੋਂ ਜਾਂਚ ਕਰਵਾਓ।',
      'ਇਹ ਸਿਰਫ਼ ਸਿੱਖਿਆ ਤੇ ਸਿਹਤ ਜਾਣਕਾਰੀ ਲਈ ਹੈ — ਇਹ ਯੋਗ ਡਾਕਟਰ ਦੀ ਸਿੱਧੀ ਸਰੀਰਕ ਜਾਂਚ ਦਾ ਬਦਲ ਨਹੀਂ ਹੈ।',
    ],
  };

  return {
    hasEvidence,
    isUrgentSafetyFlag,
    isDiabetic,
    isSpreadingOrFever,
    bodyArea,
    confirmedSymptoms: selectedSymptoms,
    summary,
    salts: rankedSalts,
    bioCombinations,
    pasteMethod: {
      applicable: canSuggestPaste,
      steps: pasteSteps,
      safetyRule: pasteSafetyRule,
    },
    cautionAlerts,
  };
}
