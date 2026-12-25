import React, { useMemo, useState } from 'react';
import { Sparkles, Clock, Eye, Droplets, ArrowUpRight, Flame } from 'lucide-react';
import { Language } from '../types';
import {
  ORGAN_CLOCK_12_HOURS,
  PANCHA_MAHABHUTA_LIST,
  OrganClockItem,
  PanchaMahabhutaElement,
} from '../data/referenceLibraryData';

interface SharedSvgProps {
  lang: Language;
  onJumpToSalt?: (saltId: string) => void;
  playChime?: () => void;
}

const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
const GURMUKHI_DIGITS = ['੦', '੧', '੨', '੩', '੪', '੫', '੬', '੭', '੮', '੯'];

function toLocNum(val: string | number, lang: Language): string {
  const s = String(val);
  if (lang === 'hi') return s.replace(/\d/g, (d) => DEVANAGARI_DIGITS[Number(d)] || d);
  if (lang === 'pa') return s.replace(/\d/g, (d) => GURMUKHI_DIGITS[Number(d)] || d);
  return s;
}

// 100% Pure Trilingual Tissue Salt Names (Zero mixed English in Hindi/Punjabi modes)
export const PURE_SALT_LABELS: Record<
  string,
  { number: number; potency: Record<Language, string>; en: string; hi: string; pa: string; shortHi: string; shortPa: string; shortEn: string }
> = {
  'calc-fluor': {
    number: 1,
    potency: { en: '6X / 12X', hi: '६एक्स / १२एक्स', pa: '੬ਐਕਸ / ੧੨ਐਕਸ' },
    en: 'Calcarea Fluorica',
    hi: 'कैल्केरिया फ्लोरिका',
    pa: 'ਕੈਲਕੇਰੀਆ ਫ਼ਲੋਰਿਕਾ',
    shortEn: 'Calc Fluor',
    shortHi: 'कैल्केरिया फ्लोर',
    shortPa: 'ਕੈਲਕੇਰੀਆ ਫ਼ਲੋਰ',
  },
  'calc-phos': {
    number: 2,
    potency: { en: '6X', hi: '६एक्स', pa: '੬ਐਕਸ' },
    en: 'Calcarea Phosphorica',
    hi: 'कैल्केरिया फॉस्फोरिका',
    pa: 'ਕੈਲਕੇਰੀਆ ਫ਼ਾਸਫ਼ੋਰਿਕਾ',
    shortEn: 'Calc Phos',
    shortHi: 'कैल्केरिया फॉस',
    shortPa: 'ਕੈਲਕੇਰੀਆ ਫ਼ਾਸ',
  },
  'calc-sulph': {
    number: 3,
    potency: { en: '6X', hi: '६एक्स', pa: '੬ਐਕਸ' },
    en: 'Calcarea Sulphurica',
    hi: 'कैल्केरिया सल्फ्यूरिका',
    pa: 'ਕੈਲਕੇਰੀਆ ਸਲਫ਼ਿਊਰਿਕਾ',
    shortEn: 'Calc Sulph',
    shortHi: 'कैल्केरिया सल्फ',
    shortPa: 'ਕੈਲਕੇਰੀਆ ਸਲਫ਼',
  },
  'ferr-phos': {
    number: 4,
    potency: { en: '6X / 12X', hi: '६एक्स / १२एक्स', pa: '੬ਐਕਸ / ੧੨ਐਕਸ' },
    en: 'Ferrum Phosphoricum',
    hi: 'फेरम फॉस्फोरिकम',
    pa: 'ਫ਼ੇਰਮ ਫ਼ਾਸਫ਼ੋਰਿਕਮ',
    shortEn: 'Ferr Phos',
    shortHi: 'फेरम फॉस',
    shortPa: 'ਫ਼ੇਰਮ ਫ਼ਾਸ',
  },
  'kali-mur': {
    number: 5,
    potency: { en: '6X', hi: '६एक्स', pa: '੬ਐਕਸ' },
    en: 'Kali Muriaticum',
    hi: 'काली म्यूरिएटिकम',
    pa: 'ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ',
    shortEn: 'Kali Mur',
    shortHi: 'काली म्यूर',
    shortPa: 'ਕਾਲੀ ਮਿਊਰ',
  },
  'kali-phos': {
    number: 6,
    potency: { en: '6X', hi: '६एक्स', pa: '੬ਐਕਸ' },
    en: 'Kali Phosphoricum',
    hi: 'काली फॉस्फोरिकम',
    pa: 'ਕਾਲੀ ਫ਼ਾਸਫ਼ੋਰਿਕਮ',
    shortEn: 'Kali Phos',
    shortHi: 'काली फॉस',
    shortPa: 'ਕਾਲੀ ਫ਼ਾਸ',
  },
  'kali-sulph': {
    number: 7,
    potency: { en: '6X', hi: '६एक्स', pa: '੬ਐਕਸ' },
    en: 'Kali Sulphuricum',
    hi: 'काली सल्फ्यूरिकम',
    pa: 'ਕਾਲੀ ਸਲਫ਼ਿਊਰਿਕਮ',
    shortEn: 'Kali Sulph',
    shortHi: 'काली सल्फ',
    shortPa: 'ਕਾਲੀ ਸਲਫ਼',
  },
  'mag-phos': {
    number: 8,
    potency: { en: '6X', hi: '६एक्स', pa: '੬ਐਕਸ' },
    en: 'Magnesia Phosphorica',
    hi: 'मैग्नेशिया फॉस्फोरिका',
    pa: 'ਮੈਗਨੇਸ਼ੀਆ ਫ਼ਾਸਫ਼ੋਰਿਕਾ',
    shortEn: 'Mag Phos',
    shortHi: 'मैग्नेशिया फॉस',
    shortPa: 'ਮੈਗਨੇਸ਼ੀਆ ਫ਼ਾਸ',
  },
  'nat-mur': {
    number: 9,
    potency: { en: '6X', hi: '६एक्स', pa: '੬ਐਕਸ' },
    en: 'Natrum Muriaticum',
    hi: 'नैट्रम म्यूरिएटिकम',
    pa: 'ਨੈਟ੍ਰਮ ਮਿਊਰੀਏਟਿਕਮ',
    shortEn: 'Nat Mur',
    shortHi: 'नैट्रम मूर',
    shortPa: 'ਨੈਟ੍ਰਮ ਮੂਰ',
  },
  'nat-phos': {
    number: 10,
    potency: { en: '6X', hi: '६एक्स', pa: '੬ਐਕਸ' },
    en: 'Natrum Phosphoricum',
    hi: 'नैट्रम फॉस्फोरिकम',
    pa: 'ਨੈਟ੍ਰਮ ਫ਼ਾਸਫ਼ੋਰਿਕਾ',
    shortEn: 'Nat Phos',
    shortHi: 'नैट्रम फॉस',
    shortPa: 'ਨੈਟ੍ਰਮ ਫ਼ਾਸ',
  },
  'nat-sulph': {
    number: 11,
    potency: { en: '6X', hi: '६एक्स', pa: '੬ਐਕਸ' },
    en: 'Natrum Sulphuricum',
    hi: 'नैट्रम सल्फ्यूरिकम',
    pa: 'ਨੈਟ੍ਰਮ ਸਲਫ਼ਿਊਰਿਕਮ',
    shortEn: 'Nat Sulph',
    shortHi: 'नैट्रम सल्फ',
    shortPa: 'ਨੈਟ੍ਰਮ ਸਲਫ਼',
  },
  silicea: {
    number: 12,
    potency: { en: '6X / 12X', hi: '६एक्स / १२एक्स', pa: '੬ਐਕਸ / ੧੨ਐਕਸ' },
    en: 'Silicea',
    hi: 'सिलीशिया',
    pa: 'ਸਿਲੀਸ਼ੀਆ',
    shortEn: 'Silicea',
    shortHi: 'सिलीशिया',
    shortPa: 'ਸਿਲੀਸ਼ੀਆ',
  },
};

export function getPureSaltShortName(saltId: string, lang: Language): string {
  const entry = PURE_SALT_LABELS[saltId];
  if (!entry) return saltId;
  return lang === 'hi' ? entry.shortHi : lang === 'pa' ? entry.shortPa : entry.shortEn;
}

export function getPureSaltFullName(saltId: string, lang: Language): string {
  const entry = PURE_SALT_LABELS[saltId];
  if (!entry) return saltId;
  return entry[lang];
}

// ============================================================================
// 1. CELL SALT FACE DIAGNOSIS MAP SVG (Forehead, Eyes, Cheeks, Lips, Nose)
// ============================================================================
type FaceZoneId = 'forehead' | 'eyes' | 'cheeks' | 'nose' | 'lips_mouth';

interface FaceZoneSpec {
  id: FaceZoneId;
  title: Record<Language, string>;
  calloutSalt: Record<Language, string>;
  primarySaltId: string;
  companionSaltIds: string[];
  accentColor: string;
  signs: Record<Language, string>;
  careNote: Record<Language, string>;
}

const FACE_ZONES: FaceZoneSpec[] = [
  {
    id: 'forehead',
    title: { en: 'Forehead & Temples', hi: 'माथा व कनपटी', pa: 'ਮੱਥਾ ਤੇ ਪੁੜਪੁੜੀਆਂ' },
    calloutSalt: { en: 'Kali Phos', hi: 'काली फॉस', pa: 'ਕਾਲੀ ਫ਼ਾਸ' },
    primarySaltId: 'kali-phos',
    companionSaltIds: ['silicea', 'calc-fluor'],
    accentColor: '#7C3AED',
    signs: {
      en: 'Ashy greyish-pale tint on temples, sunken hollows, mental worry creases, and evening brow tension.',
      hi: 'माथे व कनपटी पर मटमैला-धूसर पीलापन, चिंता की आड़ी रेखाएं तथा मानसिक थकावट से खिंचाव।',
      pa: 'ਮੱਥੇ ਤੇ ਪੁੜਪੁੜੀਆਂ ਉੱਤੇ ਧੁੰਦਲਾ-ਸਲੇਟੀ ਰੰਗ, ਚਿੰਤਾ ਦੀਆਂ ਲਕੀਰਾਂ ਅਤੇ ਦਿਮਾਗ਼ੀ ਥਕਾਵਟ ਦਾ ਤਣਾਅ।',
    },
    careNote: {
      en: 'Replenishes brain gray matter; relieves mental strain and nervous headache.',
      hi: 'मस्तिष्क स्नायुओं को पोषण देता है; मानसिक दबाव व थकावट दूर करता है।',
      pa: 'ਦਿਮਾਗ਼ ਦੀਆਂ ਨਸਾਂ ਨੂੰ ਤਾਕਤ ਦਿੰਦਾ ਹੈ; ਮਾਨਸਿਕ ਤਣਾਅ ਅਤੇ ਸਿਰਦਰਦ ਘਟਾਉਂਦਾ ਹੈ।',
    },
  },
  {
    id: 'eyes',
    title: { en: 'Eyes & Under-Eye Rings', hi: 'आँखें व नीचे के घेरे', pa: 'ਅੱਖਾਂ ਤੇ ਹੇਠਲੇ ਘੇਰੇ' },
    calloutSalt: { en: 'Calc Phos · Ferr Phos', hi: 'कैल्केरिया फॉस', pa: 'ਕੈਲਕੇਰੀਆ ਫ਼ਾਸ' },
    primarySaltId: 'calc-phos',
    companionSaltIds: ['ferr-phos', 'nat-mur'],
    accentColor: '#0284C7',
    signs: {
      en: 'Waxy-white upper eyelids or sunken lower lids (Calc Phos); dark bluish-black rings at inner eye corners (Ferr Phos).',
      hi: 'आँखों के नीचे धंसे व मोमी-सफेद घेरे (कैल्केरिया फॉस); भीतरी कोनों पर नीली-काली छाया (फेरम फॉस)।',
      pa: 'ਅੱਖਾਂ ਹੇਠ ਧਸੇ ਤੇ ਮੋਮੀ-ਚਿੱਟੇ ਘੇਰੇ (ਕੈਲਕੇਰੀਆ ਫ਼ਾਸ); ਅੰਦਰਲੇ ਕੋਨਿਆਂ ਵਿੱਚ ਨੀਲੀ-ਕਾਲੀ ਛਾਂ (ਫ਼ੇਰਮ ਫ਼ਾਸ)।',
    },
    careNote: {
      en: 'Restores bone-marrow nutrition, blood oxygenation, and gentle ocular moisture.',
      hi: 'रक्त पोषण व ऑक्सीजन प्रवाह सुधारता है; आँखों की जलन व थकान शांत करता है।',
      pa: 'ਖ਼ੂਨ ਦੀ ਪੋਸ਼ਟਿਕਤਾ ਤੇ ਆਕਸੀਜਨ ਵਧਾਉਂਦਾ ਹੈ; ਅੱਖਾਂ ਦੀ ਥਕਾਵਟ ਦੂਰ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    id: 'cheeks',
    title: { en: 'Cheeks & Facial Flush', hi: 'गाल व लालिमा', pa: 'ਗੱਲ੍ਹਾਂ ਤੇ ਲਾਲੀ' },
    calloutSalt: { en: 'Mag Phos · Ferr Phos', hi: 'मैग्नेशिया / फेरम फॉस', pa: 'ਮੈਗਨੇਸ਼ੀਆ / ਫ਼ੇਰਮ ਫ਼ਾਸ' },
    primarySaltId: 'ferr-phos',
    companionSaltIds: ['mag-phos', 'kali-mur'],
    accentColor: '#DC2626',
    signs: {
      en: 'Hot flushed red cheeks during acute heat or fever (Ferr Phos); nervous pink blotches or cheek twitching (Mag Phos).',
      hi: 'गालों व कानों पर तेज गर्म लालिमा (फेरम फॉस); तंत्रिका तनाव से गुलाबी धब्बे या कंपन (मैग्नेशिया फॉस)।',
      pa: 'ਗੱਲ੍ਹਾਂ ਤੇ ਕੰਨਾਂ ਉੱਤੇ ਗਰਮ ਲਾਲੀ (ਫ਼ੇਰਮ ਫ਼ਾਸ); ਨਸਾਂ ਦੇ ਤਣਾਅ ਕਾਰਨ ਗੁਲਾਬੀ ਧੱਬੇ ਜਾਂ ਫੜਕਣਾ (ਮੈਗਨੇਸ਼ੀਆ ਫ਼ਾਸ)।',
    },
    careNote: {
      en: 'Cools first-stage vascular congestion and calms facial nerve spasms.',
      hi: 'रक्त वाहिकाओं की आरंभिक सूजन-गर्मी व चेहरे के स्नायु तनाव को शांत करता है।',
      pa: 'ਖ਼ੂਨ ਦੀਆਂ ਨਾੜੀਆਂ ਦੀ ਸ਼ੁਰੂਆਤੀ ਗਰਮੀ ਅਤੇ ਚਿਹਰੇ ਦੀਆਂ ਨਸਾਂ ਦੇ ਖਿੱਚ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    id: 'nose',
    title: { en: 'Nose Bridge & Oily Skin', hi: 'नाक व तैलीय त्वचा', pa: 'ਨੱਕ ਤੇ ਚਿਕਨਾਈ' },
    calloutSalt: { en: 'Nat Phos · Nat Sulph', hi: 'नैट्रम फॉस', pa: 'ਨੈਟ੍ਰਮ ਫ਼ਾਸ' },
    primarySaltId: 'nat-phos',
    companionSaltIds: ['nat-sulph', 'kali-mur'],
    accentColor: '#D97706',
    signs: {
      en: 'Greasy oily shine across nose bridge and forehead, blackheads, or open pores (Nat Phos); greenish-yellow tint at nose wings (Nat Sulph).',
      hi: 'नाक की डंडी व त्वचा पर चिकनी तैलीय चमक, मुहासे व खुले रोमछिद्र (नैट्रम फॉस); नाक के किनारों पर पीला-हरापन (नैट्रम सल्फ)।',
      pa: 'ਨੱਕ ਉੱਤੇ ਚਿਕਨਾਈ ਵਾਲੀ ਚਮਕ, ਕਿੱਲ ਤੇ ਖੁੱਲ੍ਹੇ ਮੁਸਾਮ (ਨੈਟ੍ਰਮ ਫ਼ਾਸ); ਨੱਕ ਦੇ ਪਾਸਿਆਂ ਤੇ ਪੀਲਾ-ਹਰਾਪਣ (ਨੈਟ੍ਰਮ ਸਲਫ਼)।',
    },
    careNote: {
      en: 'Neutralizes lactic/gastric acid buildup and supports liver bile filtration.',
      hi: 'शरीर में बढ़े अम्ल को संतुलित करता है व यकृत-पित्त शुद्ध करता है।',
      pa: 'ਸਰੀਰ ਵਿੱਚ ਵਧੇ ਤੇਜ਼ਾਬ ਨੂੰ ਘਟਾਉਂਦਾ ਹੈ ਅਤੇ ਜਿਗਰ-ਪਿੱਤ ਨੂੰ ਸਾਫ਼ ਰੱਖਦਾ ਹੈ।',
    },
  },
  {
    id: 'lips_mouth',
    title: { en: 'Lips & Mouth Corners', hi: 'होंठ व मुख के कोने', pa: 'ਬੁੱਲ੍ਹ ਤੇ ਮੂੰਹ ਦੇ ਕੋਨੇ' },
    calloutSalt: { en: 'Calc Fluor · Nat Mur', hi: 'कैल्केरिया फ्लोर', pa: 'ਕੈਲਕੇਰੀਆ ਫ਼ਲੋਰ' },
    primarySaltId: 'calc-fluor',
    companionSaltIds: ['nat-mur', 'calc-sulph'],
    accentColor: '#059669',
    signs: {
      en: 'Cracked chapped lips or vertical fissures and brownish shadow at corners (Calc Fluor); watery cold-sore blisters along lip border (Nat Mur).',
      hi: 'होंठों का फटना व मुख के कोनों पर खड़ी दरारें या भूरा-काला निशान (कैल्केरिया फ्लोर); किनारों पर छोटे पानी वाले छाले (नैट्रम मूर)।',
      pa: 'ਬੁੱਲ੍ਹਾਂ ਦਾ ਫਟਣਾ ਤੇ ਮੂੰਹ ਦੇ ਕੋਨਿਆਂ ਵਿੱਚ ਲੰਬੀਆਂ ਤਰੇੜਾਂ (ਕੈਲਕੇਰੀਆ ਫ਼ਲੋਰ); ਬੁੱਲ੍ਹਾਂ ਤੇ ਪਾਣੀ ਵਾਲੇ ਛਾਲੇ (ਨੈਟ੍ਰਮ ਮੂਰ)।',
    },
    careNote: {
      en: 'Restores connective tissue elasticity and balances mucosal hydration.',
      hi: 'त्वचा व ऊतकों की लचीलता लौटाता है तथा सूखेपन का जल संतुलन सुधारता है।',
      pa: 'ਚਮੜੀ ਦੀ ਲਚਕ ਵਾਪਸ ਲਿਆਉਂਦਾ ਹੈ ਅਤੇ ਸੁੱਕੇਪਣ ਵਿੱਚ ਪਾਣੀ ਸੰਤੁਲਿਤ ਕਰਦਾ ਹੈ।',
    },
  },
];

export const FaceDiagnosisMapSvg: React.FC<SharedSvgProps> = ({ lang, onJumpToSalt, playChime }) => {
  const [selectedZoneId, setSelectedZoneId] = useState<FaceZoneId>('forehead');
  const activeZone = useMemo(
    () => FACE_ZONES.find((z) => z.id === selectedZoneId) || FACE_ZONES[0],
    [selectedZoneId]
  );

  const selectZone = (id: FaceZoneId) => {
    setSelectedZoneId(id);
    playChime?.();
  };

  const title =
    lang === 'hi'
      ? 'चेहरे से ऊतक लवण पहचान (अंतर्क्रियात्मक मानचित्र)'
      : lang === 'pa'
      ? 'ਚਿਹਰੇ ਤੋਂ ਟਿਸ਼ੂ ਲੂਣ ਪਛਾਣ (ਸਚਿੱਤਰ ਨਕਸ਼ਾ)'
      : 'Cell Salt Face Diagnosis Map (Interactive Diagram)';

  const subtitle =
    lang === 'hi'
      ? 'चेहरे के किसी भी क्षेत्र पर टैप करें — त्वरित लक्षण व मुख्य लवण देखें'
      : lang === 'pa'
      ? 'ਚਿਹਰੇ ਦੇ ਕਿਸੇ ਵੀ ਹਿੱਸੇ ਉੱਤੇ ਟੈਪ ਕਰੋ — ਲੱਛਣ ਤੇ ਮੁੱਖ ਲੂਣ ਦੇਖੋ'
      : 'Tap any facial zone on the diagram to view key deficiency signs and tissue salts';

  const jumpText =
    lang === 'hi' ? 'लवण पोथी खोलें' : lang === 'pa' ? 'ਲੂਣ ਪੋਥੀ ਖੋਲ੍ਹੋ' : 'Open in Salt Pothi';

  return (
    <div className="p-3.5 sm:p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-3 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-color)] pb-2.5">
        <div>
          <h4 className="text-sm sm:text-base font-bold font-serif text-[var(--text-main)] flex items-center gap-2">
            <Eye className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span>{title}</span>
          </h4>
          <p className="text-[11px] text-[var(--text-muted)] mt-0.5">{subtitle}</p>
        </div>
        <span className="self-start sm:self-auto px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/12 text-emerald-800 dark:text-emerald-300 border border-emerald-500/25">
          {lang === 'hi' ? '५ प्रमुख मुख क्षेत्र' : lang === 'pa' ? '੫ ਮੁੱਖ ਚਿਹਰਾ ਖੇਤਰ' : '5 Key Face Zones'}
        </span>
      </div>

      {/* Zone Quick Buttons */}
      <div className="flex flex-wrap gap-1.5">
        {FACE_ZONES.map((z) => {
          const isSelected = z.id === selectedZoneId;
          return (
            <button
              key={z.id}
              type="button"
              onClick={() => selectZone(z.id)}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                isSelected
                  ? 'text-white shadow-xs'
                  : 'bg-[var(--bg-card-sub)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-400'
              }`}
              style={isSelected ? { backgroundColor: z.accentColor, borderColor: z.accentColor } : undefined}
            >
              {z.title[lang]}
            </button>
          );
        })}
      </div>

      {/* Interactive Anatomical SVG */}
      <div className="rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] p-2 sm:p-3 flex justify-center">
        <svg
          viewBox="0 0 560 360"
          className="w-full max-w-[540px] h-auto select-none"
          role="img"
          aria-label={title}
        >
          <defs>
            <radialGradient id="face_skin_grad" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#FDF3E7" />
              <stop offset="70%" stopColor="#F5DEC3" />
              <stop offset="100%" stopColor="#E6C39E" />
            </radialGradient>
            <radialGradient id="zone_glow_amber" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle Decorative Botanical Frame */}
          <rect
            x="8"
            y="8"
            width="544"
            height="344"
            rx="18"
            fill="var(--bg-card)"
            stroke="var(--border-color)"
            strokeWidth="1.5"
          />

          {/* Shoulders & Neck */}
          <path
            d="M 225 278 C 225 304, 198 320, 175 338 L 385 338 C 362 320, 335 304, 335 278 Z"
            fill="#EAC5A1"
            stroke="#92623A"
            strokeWidth="1.4"
          />
          {/* Ears */}
          <ellipse cx="197" cy="182" rx="11" ry="26" fill="#E8BE96" stroke="#92623A" strokeWidth="1.5" />
          <ellipse cx="363" cy="182" rx="11" ry="26" fill="#E8BE96" stroke="#92623A" strokeWidth="1.5" />

          {/* Main Face Contour */}
          <path
            d="M 280 56 C 334 56, 360 100, 358 172 C 356 238, 326 292, 280 296 C 234 292, 204 238, 202 172 C 200 100, 226 56, 280 56 Z"
            fill="url(#face_skin_grad)"
            stroke="#7C4F2B"
            strokeWidth="2"
          />
          {/* Soft Hairline Crown */}
          <path
            d="M 203 142 C 200 84, 232 46, 280 46 C 328 46, 360 84, 357 142 C 346 106, 318 88, 280 88 C 242 88, 214 106, 203 142 Z"
            fill="#2B2118"
            opacity="0.88"
          />

          {/* Eyebrows */}
          <path d="M 225 144 Q 246 135 266 144" fill="none" stroke="#3E2B1D" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M 294 144 Q 314 135 335 144" fill="none" stroke="#3E2B1D" strokeWidth="3.2" strokeLinecap="round" />

          {/* Eyes */}
          <g>
            <ellipse cx="246" cy="161" rx="16" ry="7.5" fill="#FFFFFF" stroke="#5A3D28" strokeWidth="1.4" />
            <circle cx="246" cy="161" r="5" fill="#3B2314" />
            <circle cx="247.5" cy="159.5" r="1.4" fill="#FFFFFF" />

            <ellipse cx="314" cy="161" rx="16" ry="7.5" fill="#FFFFFF" stroke="#5A3D28" strokeWidth="1.4" />
            <circle cx="314" cy="161" r="5" fill="#3B2314" />
            <circle cx="315.5" cy="159.5" r="1.4" fill="#FFFFFF" />
          </g>

          {/* Nose */}
          <path
            d="M 280 156 L 275 204 C 272 211, 276 215, 280 215 C 284 215, 288 211, 285 204"
            fill="none"
            stroke="#8B5A36"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path d="M 268 209 Q 273 215 279 213" fill="none" stroke="#8B5A36" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M 292 209 Q 287 215 281 213" fill="none" stroke="#8B5A36" strokeWidth="1.4" strokeLinecap="round" />

          {/* Lips & Mouth */}
          <path
            d="M 255 242 Q 268 234 280 238 Q 292 234 305 242 Q 280 247 255 242 Z"
            fill="#C9736D"
            stroke="#7F3936"
            strokeWidth="1.2"
          />
          <path
            d="M 257 243 Q 280 259 303 243 Q 280 248 257 243 Z"
            fill="#BA615B"
            stroke="#7F3936"
            strokeWidth="1.2"
          />

          {/* ================= INTERACTIVE CLICKABLE ZONES ================= */}
          {/* 1. Forehead Zone */}
          <g onClick={() => selectZone('forehead')} className="cursor-pointer">
            <rect
              x="222"
              y="92"
              width="116"
              height="36"
              rx="14"
              fill={selectedZoneId === 'forehead' ? '#7C3AED' : 'transparent'}
              fillOpacity={selectedZoneId === 'forehead' ? 0.25 : 0}
              stroke={selectedZoneId === 'forehead' ? '#7C3AED' : '#7C3AED'}
              strokeWidth={selectedZoneId === 'forehead' ? 2.2 : 1}
              strokeDasharray={selectedZoneId === 'forehead' ? undefined : '4 3'}
            />
          </g>

          {/* 2. Eyes & Under-Eye Zone */}
          <g onClick={() => selectZone('eyes')} className="cursor-pointer">
            <rect
              x="221"
              y="149"
              width="50"
              height="29"
              rx="11"
              fill={selectedZoneId === 'eyes' ? '#0284C7' : 'transparent'}
              fillOpacity={selectedZoneId === 'eyes' ? 0.25 : 0}
              stroke="#0284C7"
              strokeWidth={selectedZoneId === 'eyes' ? 2.2 : 1}
              strokeDasharray={selectedZoneId === 'eyes' ? undefined : '4 3'}
            />
            <rect
              x="289"
              y="149"
              width="50"
              height="29"
              rx="11"
              fill={selectedZoneId === 'eyes' ? '#0284C7' : 'transparent'}
              fillOpacity={selectedZoneId === 'eyes' ? 0.25 : 0}
              stroke="#0284C7"
              strokeWidth={selectedZoneId === 'eyes' ? 2.2 : 1}
              strokeDasharray={selectedZoneId === 'eyes' ? undefined : '4 3'}
            />
          </g>

          {/* 3. Cheeks Zone */}
          <g onClick={() => selectZone('cheeks')} className="cursor-pointer">
            <ellipse
              cx="231"
              cy="205"
              rx="22"
              ry="16"
              fill={selectedZoneId === 'cheeks' ? '#DC2626' : '#DC2626'}
              fillOpacity={selectedZoneId === 'cheeks' ? 0.3 : 0.08}
              stroke="#DC2626"
              strokeWidth={selectedZoneId === 'cheeks' ? 2.2 : 1}
              strokeDasharray={selectedZoneId === 'cheeks' ? undefined : '4 3'}
            />
            <ellipse
              cx="329"
              cy="205"
              rx="22"
              ry="16"
              fill={selectedZoneId === 'cheeks' ? '#DC2626' : '#DC2626'}
              fillOpacity={selectedZoneId === 'cheeks' ? 0.3 : 0.08}
              stroke="#DC2626"
              strokeWidth={selectedZoneId === 'cheeks' ? 2.2 : 1}
              strokeDasharray={selectedZoneId === 'cheeks' ? undefined : '4 3'}
            />
          </g>

          {/* 4. Nose Zone */}
          <g onClick={() => selectZone('nose')} className="cursor-pointer">
            <rect
              x="266"
              y="165"
              width="28"
              height="55"
              rx="12"
              fill={selectedZoneId === 'nose' ? '#D97706' : 'transparent'}
              fillOpacity={selectedZoneId === 'nose' ? 0.28 : 0}
              stroke="#D97706"
              strokeWidth={selectedZoneId === 'nose' ? 2.2 : 1}
              strokeDasharray={selectedZoneId === 'nose' ? undefined : '4 3'}
            />
          </g>

          {/* 5. Lips & Mouth Corners Zone */}
          <g onClick={() => selectZone('lips_mouth')} className="cursor-pointer">
            <rect
              x="246"
              y="229"
              width="68"
              height="31"
              rx="14"
              fill={selectedZoneId === 'lips_mouth' ? '#059669' : 'transparent'}
              fillOpacity={selectedZoneId === 'lips_mouth' ? 0.26 : 0}
              stroke="#059669"
              strokeWidth={selectedZoneId === 'lips_mouth' ? 2.2 : 1}
              strokeDasharray={selectedZoneId === 'lips_mouth' ? undefined : '4 3'}
            />
          </g>

          {/* ================= LABELED CALLOUTS & LEADER LINES ================= */}
          {/* Top-Left: Forehead */}
          <g onClick={() => selectZone('forehead')} className="cursor-pointer">
            <polyline points="222,110 175,92 156,92" fill="none" stroke="#7C3AED" strokeWidth="1.8" />
            <circle cx="222" cy="110" r="3.5" fill="#7C3AED" />
            <rect
              x="18"
              y="66"
              width="138"
              height="48"
              rx="10"
              fill={selectedZoneId === 'forehead' ? '#7C3AED' : 'var(--bg-card-sub)'}
              stroke="#7C3AED"
              strokeWidth="1.8"
            />
            <text
              x="87"
              y="86"
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill={selectedZoneId === 'forehead' ? '#FFFFFF' : 'var(--text-main)'}
            >
              {FACE_ZONES[0].title[lang]}
            </text>
            <text
              x="87"
              y="104"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill={selectedZoneId === 'forehead' ? '#FDE68A' : '#7C3AED'}
            >
              {FACE_ZONES[0].calloutSalt[lang]}
            </text>
          </g>

          {/* Top-Right: Eyes */}
          <g onClick={() => selectZone('eyes')} className="cursor-pointer">
            <polyline points="339,161 386,120 404,120" fill="none" stroke="#0284C7" strokeWidth="1.8" />
            <circle cx="339" cy="161" r="3.5" fill="#0284C7" />
            <rect
              x="404"
              y="94"
              width="138"
              height="48"
              rx="10"
              fill={selectedZoneId === 'eyes' ? '#0284C7' : 'var(--bg-card-sub)'}
              stroke="#0284C7"
              strokeWidth="1.8"
            />
            <text
              x="473"
              y="114"
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill={selectedZoneId === 'eyes' ? '#FFFFFF' : 'var(--text-main)'}
            >
              {FACE_ZONES[1].title[lang]}
            </text>
            <text
              x="473"
              y="132"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill={selectedZoneId === 'eyes' ? '#FDE68A' : '#0284C7'}
            >
              {FACE_ZONES[1].calloutSalt[lang]}
            </text>
          </g>

          {/* Mid-Left: Cheeks */}
          <g onClick={() => selectZone('cheeks')} className="cursor-pointer">
            <polyline points="209,205 170,205 156,205" fill="none" stroke="#DC2626" strokeWidth="1.8" />
            <circle cx="209" cy="205" r="3.5" fill="#DC2626" />
            <rect
              x="18"
              y="181"
              width="138"
              height="48"
              rx="10"
              fill={selectedZoneId === 'cheeks' ? '#DC2626' : 'var(--bg-card-sub)'}
              stroke="#DC2626"
              strokeWidth="1.8"
            />
            <text
              x="87"
              y="201"
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill={selectedZoneId === 'cheeks' ? '#FFFFFF' : 'var(--text-main)'}
            >
              {FACE_ZONES[2].title[lang]}
            </text>
            <text
              x="87"
              y="219"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill={selectedZoneId === 'cheeks' ? '#FDE68A' : '#DC2626'}
            >
              {FACE_ZONES[2].calloutSalt[lang]}
            </text>
          </g>

          {/* Mid-Right: Nose */}
          <g onClick={() => selectZone('nose')} className="cursor-pointer">
            <polyline points="294,196 385,206 404,206" fill="none" stroke="#D97706" strokeWidth="1.8" />
            <circle cx="294" cy="196" r="3.5" fill="#D97706" />
            <rect
              x="404"
              y="182"
              width="138"
              height="48"
              rx="10"
              fill={selectedZoneId === 'nose' ? '#D97706' : 'var(--bg-card-sub)'}
              stroke="#D97706"
              strokeWidth="1.8"
            />
            <text
              x="473"
              y="202"
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill={selectedZoneId === 'nose' ? '#FFFFFF' : 'var(--text-main)'}
            >
              {FACE_ZONES[3].title[lang]}
            </text>
            <text
              x="473"
              y="220"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill={selectedZoneId === 'nose' ? '#FEF3C7' : '#D97706'}
            >
              {FACE_ZONES[3].calloutSalt[lang]}
            </text>
          </g>

          {/* Bottom-Right: Lips & Mouth Corners */}
          <g onClick={() => selectZone('lips_mouth')} className="cursor-pointer">
            <polyline points="314,246 378,284 404,284" fill="none" stroke="#059669" strokeWidth="1.8" />
            <circle cx="314" cy="246" r="3.5" fill="#059669" />
            <rect
              x="404"
              y="260"
              width="138"
              height="48"
              rx="10"
              fill={selectedZoneId === 'lips_mouth' ? '#059669' : 'var(--bg-card-sub)'}
              stroke="#059669"
              strokeWidth="1.8"
            />
            <text
              x="473"
              y="280"
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill={selectedZoneId === 'lips_mouth' ? '#FFFFFF' : 'var(--text-main)'}
            >
              {FACE_ZONES[4].title[lang]}
            </text>
            <text
              x="473"
              y="298"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill={selectedZoneId === 'lips_mouth' ? '#D1FAE5' : '#059669'}
            >
              {FACE_ZONES[4].calloutSalt[lang]}
            </text>
          </g>
        </svg>
      </div>

      {/* Selected Zone Clinical Detail Card */}
      <div
        className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border space-y-2.5"
        style={{ borderColor: activeZone.accentColor }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: activeZone.accentColor }}
            />
            <h5 className="text-sm font-bold font-serif text-[var(--text-main)]">
              {activeZone.title[lang]}
            </h5>
          </div>
          {onJumpToSalt && (
            <button
              type="button"
              onClick={() => onJumpToSalt(activeZone.primarySaltId)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold text-white cursor-pointer hover:opacity-90"
              style={{ backgroundColor: activeZone.accentColor }}
            >
              <span>{getPureSaltShortName(activeZone.primarySaltId, lang)}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <p className="text-xs text-[var(--text-main)] leading-relaxed">{activeZone.signs[lang]}</p>
        <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">{activeZone.careNote[lang]}</p>

        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[var(--border-color)]">
          <span className="text-[10.5px] font-bold text-[var(--text-muted)]">
            {lang === 'hi' ? 'संबंधित ऊतक लवण:' : lang === 'pa' ? 'ਸੰਬੰਧਿਤ ਟਿਸ਼ੂ ਲੂਣ:' : 'Indicated Salts:'}
          </span>
          {[activeZone.primarySaltId, ...activeZone.companionSaltIds].map((sid, idx) => (
            <button
              key={sid}
              type="button"
              onClick={() => onJumpToSalt?.(sid)}
              className={`px-2 py-0.5 rounded-lg text-[11px] font-bold border cursor-pointer transition-colors ${
                idx === 0
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-400'
              }`}
            >
              #{toLocNum(PURE_SALT_LABELS[sid]?.number || '', lang)} {getPureSaltShortName(sid, lang)}
            </button>
          ))}
          {onJumpToSalt && (
            <button
              type="button"
              onClick={() => onJumpToSalt(activeZone.primarySaltId)}
              className="ml-auto text-[11px] font-bold text-amber-700 dark:text-amber-300 hover:underline cursor-pointer"
            >
              {jumpText} →
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 2. TONGUE COATING CONFIRMATION SVG (White, Yellow, Golden, Red, Dry, Pale)
// ============================================================================
type TongueCoatingId = 'white' | 'yellow' | 'golden' | 'red' | 'dry' | 'pale';

interface TongueCoatingSpec {
  id: TongueCoatingId;
  colorName: Record<Language, string>;
  saltId: string;
  swatchHex: string;
  tongueBaseHex: string;
  coatingHex: string;
  coatingOpacity: number;
  regionLabel: Record<Language, string>;
  appearance: Record<Language, string>;
  clinicalMeaning: Record<Language, string>;
}

const TONGUE_COATINGS: TongueCoatingSpec[] = [
  {
    id: 'white',
    colorName: { en: 'White Coating', hi: 'सफ़ेद परत', pa: 'ਚਿੱਟੀ ਪਰਤ' },
    saltId: 'kali-mur',
    swatchHex: '#E5E7EB',
    tongueBaseHex: '#E5989B',
    coatingHex: '#F9FAFB',
    coatingOpacity: 0.88,
    regionLabel: { en: 'Center & Dorsum', hi: 'मध्य जीभ पृष्ठ', pa: 'ਵਿਚਕਾਰਲੀ ਜੀਭ' },
    appearance: {
      en: 'Thick, greyish-white, slimy or pasty flour-like layer covering the tongue body.',
      hi: 'जीभ पर मलाईदार, गाढ़ी सफ़ेद या आटे जैसी चिपचिपी परत का जमाव।',
      pa: 'ਜੀਭ ਉੱਤੇ ਗਾੜ੍ਹੀ ਚਿੱਟੀ, ਮਲਾਈ ਜਾਂ ਆਟੇ ਵਰਗੀ ਚਿਪਚਿਪੀ ਪਰਤ।',
    },
    clinicalMeaning: {
      en: 'Second stage inflammation; excess fibrin, sluggish liver-lymph, sinus or gland congestion.',
      hi: 'द्वितीय चरण सूजन; गाढ़े तंतु व कफ संचय, टॉन्सिल, साइनस व पाचन मंदता।',
      pa: 'ਦੂਜੇ ਪੜਾਅ ਦੀ ਸੋਜ; ਰੇਸ਼ਾ ਜੰਮਣਾ, ਗਲ਼ੇ ਦੀਆਂ ਗਿਲਟੀਆਂ, ਜ਼ੁਕਾਮ ਅਤੇ ਹਾਜ਼ਮੇ ਦੀ ਕਮਜ਼ੋਰੀ।',
    },
  },
  {
    id: 'yellow',
    colorName: { en: 'Yellow Coating', hi: 'पीली परत', pa: 'ਪੀਲੀ ਪਰਤ' },
    saltId: 'kali-sulph',
    swatchHex: '#FACC15',
    tongueBaseHex: '#E5989B',
    coatingHex: '#FDE047',
    coatingOpacity: 0.82,
    regionLabel: { en: 'Slimy Yellow Surface', hi: 'चिकनी पीली सतह', pa: 'ਚਿਕਨੀ ਪੀਲੀ ਸਤ੍ਹਾ' },
    appearance: {
      en: 'Yellowish, slimy, sticky, moist coating often worse in warm rooms towards evening.',
      hi: 'चिकनी, चिपचिपी हल्की पीली परत जो शाम व गर्म कमरे में अधिक महसूस हो।',
      pa: 'ਚਿਪਚਿਪੀ ਤੇ ਨਮ ਪੀਲੀ ਪਰਤ ਜੋ ਸ਼ਾਮ ਨੂੰ ਜਾਂ ਗਰਮ ਕਮਰੇ ਵਿੱਚ ਵਧਦੀ ਹੈ।',
    },
    clinicalMeaning: {
      en: 'Third stage cellular healing; poor oxygen transfer to skin & respiratory mucosa.',
      hi: 'तृतीय चरण निवारण; त्वचा व श्वसन कोशिकाओं में ऑक्सीजन संवहन की कमी।',
      pa: 'ਤੀਜਾ ਪੜਾਅ; ਚਮੜੀ ਤੇ ਸਾਹ ਨਲੀਆਂ ਵਿੱਚ ਆਕਸੀਜਨ ਦੀ ਕਮੀ ਅਤੇ ਪੀਲਾ ਰੇਸ਼ਾ।',
    },
  },
  {
    id: 'golden',
    colorName: { en: 'Golden Creamy', hi: 'सुनहरी मलाईदार', pa: 'ਸੁਨਹਿਰੀ ਮਲਾਈਦਾਰ' },
    saltId: 'nat-phos',
    swatchHex: '#F59E0B',
    tongueBaseHex: '#E5989B',
    coatingHex: '#FBBF24',
    coatingOpacity: 0.86,
    regionLabel: { en: 'Root & Back of Tongue', hi: 'जीभ का पिछला मूल भाग', pa: 'ਜੀਭ ਦਾ ਪਿਛਲਾ ਹਿੱਸਾ' },
    appearance: {
      en: 'Moist, rich golden-yellow creamy coating concentrated at the back/root and palate.',
      hi: 'जीभ के पिछले भाग व तालु पर सुनहरी-पीली मलाईदार नम परत एवं खट्टा स्वाद।',
      pa: 'ਜੀਭ ਦੇ ਪਿਛਲੇ ਹਿੱਸੇ ਉੱਤੇ ਸੁਨਹਿਰੀ-ਪੀਲੀ ਮਲਾਈ ਵਰਗੀ ਪਰਤ ਅਤੇ ਖੱਟਾ ਸੁਆਦ।',
    },
    clinicalMeaning: {
      en: 'Acidosis & excess lactic acid; sour burps, heartburn, indigestion after fats/sweets.',
      hi: 'अम्लता व लैक्टिक एसिड आधिक्य; खट्टी डकार, सीने में जलन व मीठे के बाद अपच।',
      pa: 'ਤੇਜ਼ਾਬ ਦੀ ਬਹੁਤਾਤ; ਖੱਟੇ ਡਕਾਰ, ਛਾਤੀ ਦੀ ਜਲਣ ਅਤੇ ਮਿੱਠੇ-ਤਲੇ ਮਗਰੋਂ ਬਦਹਜ਼ਮੀ।',
    },
  },
  {
    id: 'red',
    colorName: { en: 'Red Inflamed', hi: 'लाल नोक व किनारे', pa: 'ਲਾਲ ਨੋਕ ਤੇ ਕੰਢੇ' },
    saltId: 'ferr-phos',
    swatchHex: '#EF4444',
    tongueBaseHex: '#EF4444',
    coatingHex: '#DC2626',
    coatingOpacity: 0.65,
    regionLabel: { en: 'Clean Fiery Tip & Borders', hi: 'चमकदार लाल नोक व किनारे', pa: 'ਚਮਕਦਾਰ ਲਾਲ ਨੋਕ' },
    appearance: {
      en: 'Clean, smooth, deep fiery-red tongue with visibly inflamed edges and tip.',
      hi: 'बिना परत की स्वच्छ किंतु गहरी लाल, गर्म जीभ की नोक व सूजे हुए किनारे।',
      pa: 'ਬਿਨਾਂ ਪਰਤ ਤੋਂ ਸਾਫ਼ ਪਰ ਗੂੜ੍ਹੀ ਲਾਲ, ਗਰਮ ਜੀਭ ਦੀ ਨੋਕ ਅਤੇ ਸੁੱਜੇ ਕੰਢੇ।',
    },
    clinicalMeaning: {
      en: 'First stage acute inflammation; fever onset, vascular heat, congestion, iron need.',
      hi: 'प्रथम चरण तीव्र प्रदाह; ज्वर की शुरुआत, रक्त में गर्माहट व ऑक्सीजन-लौह न्यूनता।',
      pa: 'ਪਹਿਲੇ ਪੜਾਅ ਦੀ ਤੇਜ਼ ਸੋਜ; ਬੁਖ਼ਾਰ ਦੀ ਸ਼ੁਰੂਆਤ, ਖ਼ੂਨ ਦੀ ਗਰਮੀ ਅਤੇ ਆਇਰਨ ਦੀ ਕਮੀ।',
    },
  },
  {
    id: 'dry',
    colorName: { en: 'Dry & Bubbly', hi: 'सूखी व झागदार किनारे', pa: 'ਸੁੱਕੀ ਤੇ ਝੱਗਦਾਰ' },
    saltId: 'nat-mur',
    swatchHex: '#38BDF8',
    tongueBaseHex: '#D88C94',
    coatingHex: '#E0F2FE',
    coatingOpacity: 0.72,
    regionLabel: { en: 'Mapped Center & Frothy Edges', hi: 'शुष्क मध्य व किनारे बुलबुले', pa: 'ਸੁੱਕਾ ਵਿਚਕਾਰ ਤੇ ਕੰਢੇ ਬੁਲਬੁਲੇ' },
    appearance: {
      en: 'Parched dry tongue surface or mapped patches, edged by tiny clear frothy saliva bubbles.',
      hi: 'सूखी-चटखी जीभ या मानचित्र जैसे धब्बे तथा किनारों पर पानी जैसे छोटे झागदार बुलबुले।',
      pa: 'ਸੁੱਕੀ-ਫਟੀ ਜੀਭ ਜਾਂ ਨਕਸ਼ੇ ਵਰਗੇ ਨਿਸ਼ਾਨ ਅਤੇ ਕੰਢਿਆਂ ਤੇ ਪਾਣੀ ਵਰਗੇ ਨਿੱਕੇ ਬੁਲਬੁਲੇ।',
    },
    clinicalMeaning: {
      en: 'Cellular hydration imbalance; dryness coupled with watery discharge or weeping.',
      hi: 'कोशिकीय जल असंतुलन; कहीं अत्यधिक सूखापन तो कहीं पानी का असमय रिसाव।',
      pa: 'ਸੈੱਲਾਂ ਵਿੱਚ ਪਾਣੀ ਦਾ ਅਸੰਤੁਲਨ; ਇੱਕ ਪਾਸੇ ਸੁੱਕਾਪਣ ਤੇ ਦੂਜੇ ਪਾਸੇ ਪਾਣੀ ਵਗਣਾ।',
    },
  },
  {
    id: 'pale',
    colorName: { en: 'Pale & Waxy', hi: 'फीकी व मोमी पीली', pa: 'ਫਿੱਕੀ ਤੇ ਮੋਮੀ' },
    saltId: 'calc-phos',
    swatchHex: '#F3E8D2',
    tongueBaseHex: '#F2D7D5',
    coatingHex: '#FAF3E8',
    coatingOpacity: 0.72,
    regionLabel: { en: 'Flabby & Pale Entire Body', hi: 'रक्तहीन व शिथिल सम्पूर्ण जीभ', pa: 'ਖ਼ੂਨ-ਰਹਿਤ ਫਿੱਕੀ ਜੀਭ' },
    appearance: {
      en: 'Noticeably pale, bloodless, cold, slightly flabby tongue showing tooth indents.',
      hi: 'रक्तहीन, फीकी, मोमी-सफ़ेद व शिथिल जीभ जिस पर दांतों के निशान बन जाएं।',
      pa: 'ਖ਼ੂਨ ਤੋਂ ਸੱਖਣੀ ਫਿੱਕੀ, ਮੋਮੀ ਤੇ ਢਿੱਲੀ ਜੀਭ ਜਿਸ ਉੱਤੇ ਦੰਦਾਂ ਦੇ ਨਿਸ਼ਾਨ ਪੈ ਜਾਣ।',
    },
    clinicalMeaning: {
      en: 'Anaemia, convalescent weakness, calcium-phosphate deficit, poor nutrient uptake.',
      hi: 'रक्तक्षीणता, कमजोरी, हड्डियों व कैल्शियम की कमी तथा पोषण का धीमा अवशोषण।',
      pa: 'ਖ਼ੂਨ ਦੀ ਕਮੀ, ਸਰੀਰਕ ਕਮਜ਼ੋਰੀ, ਹੱਡੀਆਂ ਦੀ ਘਾਟ ਅਤੇ ਖ਼ੁਰਾਕ ਦਾ ਹਜ਼ਮ ਨਾ ਹੋਣਾ।',
    },
  },
];

export const TongueCoatingMapSvg: React.FC<SharedSvgProps> = ({ lang, onJumpToSalt, playChime }) => {
  const [selectedCoatingId, setSelectedCoatingId] = useState<TongueCoatingId>('white');
  const activeCoating = useMemo(
    () => TONGUE_COATINGS.find((c) => c.id === selectedCoatingId) || TONGUE_COATINGS[0],
    [selectedCoatingId]
  );

  const selectCoating = (id: TongueCoatingId) => {
    setSelectedCoatingId(id);
    playChime?.();
  };

  const title =
    lang === 'hi'
      ? 'जीभ की परत से ऊतक लवण पुष्टि (सचित्र मानचित्र)'
      : lang === 'pa'
      ? 'ਜੀਭ ਦੀ ਪਰਤ ਤੋਂ ਟਿਸ਼ੂ ਲੂਣ ਪੁਸ਼ਟੀ (ਸਚਿੱਤਰ ਨਕਸ਼ਾ)'
      : 'Tongue Coating Confirmation Map (Interactive Diagram)';

  const subtitle =
    lang === 'hi'
      ? 'रंग चुनें या जीभ के भाग पर टैप करें — सटीक लवण की पुष्टि देखें'
      : lang === 'pa'
      ? 'ਰੰਗ ਚੁਣੋ ਜਾਂ ਜੀਭ ਦੇ ਹਿੱਸੇ ਤੇ ਟੈਪ ਕਰੋ — ਸਹੀ ਲੂਣ ਦੀ ਪੁਸ਼ਟੀ ਦੇਖੋ'
      : 'Tap any coating swatch or tongue region to inspect matching tissue salt confirmation';

  return (
    <div className="p-3.5 sm:p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-3 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-color)] pb-2.5">
        <div>
          <h4 className="text-sm sm:text-base font-bold font-serif text-[var(--text-main)] flex items-center gap-2">
            <Droplets className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{title}</span>
          </h4>
          <p className="text-[11px] text-[var(--text-muted)] mt-0.5">{subtitle}</p>
        </div>
        <span className="self-start sm:self-auto px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/12 text-rose-800 dark:text-rose-300 border border-rose-500/25">
          {lang === 'hi' ? '६ जीभ लक्षण संकेत' : lang === 'pa' ? '੬ ਜੀਭ ਲੱਛਣ ਸੰਕੇਤ' : '6 Tongue Coatings'}
        </span>
      </div>

      {/* 6 Coating Selector Swatches */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5">
        {TONGUE_COATINGS.map((c) => {
          const isSelected = c.id === selectedCoatingId;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => selectCoating(c.id)}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border flex items-center gap-1.5 cursor-pointer transition-all ${
                isSelected
                  ? 'bg-teal-800 text-white border-teal-700 shadow-xs'
                  : 'bg-[var(--bg-card-sub)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-400'
              }`}
            >
              <span
                className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                style={{ backgroundColor: c.swatchHex }}
              />
              <span className="truncate">{c.colorName[lang]}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Anatomical Tongue SVG */}
      <div className="rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] p-2 sm:p-3 flex justify-center">
        <svg
          viewBox="0 0 540 320"
          className="w-full max-w-[520px] h-auto select-none"
          role="img"
          aria-label={title}
        >
          <defs>
            <linearGradient id="oral_cavity_bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4A1D24" />
              <stop offset="100%" stopColor="#7C2D36" />
            </linearGradient>
            <radialGradient id="tongue_surface_grad" cx="50%" cy="48%" r="55%">
              <stop offset="0%" stopColor={activeCoating.tongueBaseHex} />
              <stop offset="100%" stopColor="#B95D66" />
            </radialGradient>
          </defs>

          <rect
            x="8"
            y="8"
            width="524"
            height="304"
            rx="18"
            fill="var(--bg-card)"
            stroke="var(--border-color)"
            strokeWidth="1.5"
          />

          {/* Outer Lips Arch */}
          <path
            d="M 162 110 C 190 52, 350 52, 378 110 C 378 168, 340 248, 270 258 C 200 248, 162 168, 162 110 Z"
            fill="url(#oral_cavity_bg)"
            stroke="#9D444D"
            strokeWidth="4"
          />
          {/* Upper Teeth Row Silhouette */}
          <path
            d="M 192 92 Q 270 72 348 92 L 340 108 Q 270 92 200 108 Z"
            fill="#F8FAFC"
            opacity="0.92"
          />

          {/* Tongue Body Silhouette */}
          <path
            d="M 206 112 C 202 182, 214 268, 270 282 C 326 268, 338 182, 334 112 C 310 98, 230 98, 206 112 Z"
            fill="url(#tongue_surface_grad)"
            stroke="#883A44"
            strokeWidth="2.4"
          />

          {/* Dynamic Coating Overlays according to active coating */}
          {selectedCoatingId === 'golden' && (
            <ellipse
              cx="270"
              cy="144"
              rx="48"
              ry="34"
              fill={activeCoating.coatingHex}
              opacity={activeCoating.coatingOpacity}
            />
          )}
          {(selectedCoatingId === 'white' || selectedCoatingId === 'yellow' || selectedCoatingId === 'pale') && (
            <path
              d="M 218 122 C 216 176, 226 244, 270 256 C 314 244, 324 176, 322 122 C 300 112, 240 112, 218 122 Z"
              fill={activeCoating.coatingHex}
              opacity={activeCoating.coatingOpacity}
            />
          )}
          {selectedCoatingId === 'red' && (
            <path
              d="M 216 205 C 224 252, 250 278, 270 280 C 290 278, 316 252, 324 205 C 312 246, 290 264, 270 266 C 250 264, 228 246, 216 205 Z"
              fill="#DC2626"
              opacity="0.72"
            />
          )}
          {selectedCoatingId === 'dry' && (
            <g>
              {/* Cracked dry fissures */}
              <path d="M 270 125 L 270 245" stroke="#883A44" strokeWidth="1.6" strokeDasharray="5 3" />
              <path d="M 244 164 L 268 178 M 296 184 L 272 198 M 248 212 L 269 224" stroke="#883A44" strokeWidth="1.2" />
              {/* Frothy clear bubbles along edges */}
              {[
                [214, 168],
                [216, 192],
                [222, 216],
                [326, 168],
                [324, 192],
                [318, 216],
              ].map(([bx, by], i) => (
                <circle key={i} cx={bx} cy={by} r="4.2" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1" />
              ))}
            </g>
          )}

          {/* Central Tongue Sulcus Line */}
          <path d="M 270 118 L 270 250" stroke="#7A2E38" strokeWidth="1.3" opacity="0.45" />

          {/* Interactive Clickable Hotspots Around Tongue -> Select Coatings Directly */}
          {/* Top-Left: Golden (Base/Back) */}
          <g onClick={() => selectCoating('golden')} className="cursor-pointer">
            <polyline points="244,132 168,84 146,84" fill="none" stroke="#D97706" strokeWidth="1.8" />
            <circle cx="244" cy="132" r="4" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1" />
            <rect
              x="18"
              y="58"
              width="128"
              height="46"
              rx="10"
              fill={selectedCoatingId === 'golden' ? '#D97706' : 'var(--bg-card-sub)'}
              stroke="#F59E0B"
              strokeWidth="1.8"
            />
            <text
              x="82"
              y="77"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="800"
              fill={selectedCoatingId === 'golden' ? '#FFFFFF' : 'var(--text-main)'}
            >
              {TONGUE_COATINGS[2].colorName[lang]}
            </text>
            <text
              x="82"
              y="95"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill={selectedCoatingId === 'golden' ? '#FEF3C7' : '#B45309'}
            >
              {getPureSaltShortName('nat-phos', lang)}
            </text>
          </g>

          {/* Mid-Left: White (Center Dorsum) */}
          <g onClick={() => selectCoating('white')} className="cursor-pointer">
            <polyline points="236,184 166,162 146,162" fill="none" stroke="#64748B" strokeWidth="1.8" />
            <circle cx="236" cy="184" r="4" fill="#E5E7EB" stroke="#475569" strokeWidth="1" />
            <rect
              x="18"
              y="138"
              width="128"
              height="46"
              rx="10"
              fill={selectedCoatingId === 'white' ? '#334155' : 'var(--bg-card-sub)'}
              stroke="#64748B"
              strokeWidth="1.8"
            />
            <text
              x="82"
              y="157"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="800"
              fill={selectedCoatingId === 'white' ? '#FFFFFF' : 'var(--text-main)'}
            >
              {TONGUE_COATINGS[0].colorName[lang]}
            </text>
            <text
              x="82"
              y="175"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill={selectedCoatingId === 'white' ? '#FDE68A' : '#334155'}
            >
              {getPureSaltShortName('kali-mur', lang)}
            </text>
          </g>

          {/* Bottom-Left: Dry & Frothy (Lateral Edge) */}
          <g onClick={() => selectCoating('dry')} className="cursor-pointer">
            <polyline points="222,218 166,242 146,242" fill="none" stroke="#0284C7" strokeWidth="1.8" />
            <circle cx="222" cy="218" r="4" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1" />
            <rect
              x="18"
              y="218"
              width="128"
              height="46"
              rx="10"
              fill={selectedCoatingId === 'dry' ? '#0284C7' : 'var(--bg-card-sub)'}
              stroke="#0284C7"
              strokeWidth="1.8"
            />
            <text
              x="82"
              y="237"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="800"
              fill={selectedCoatingId === 'dry' ? '#FFFFFF' : 'var(--text-main)'}
            >
              {TONGUE_COATINGS[4].colorName[lang]}
            </text>
            <text
              x="82"
              y="255"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill={selectedCoatingId === 'dry' ? '#E0F2FE' : '#0284C7'}
            >
              {getPureSaltShortName('nat-mur', lang)}
            </text>
          </g>

          {/* Top-Right: Yellow */}
          <g onClick={() => selectCoating('yellow')} className="cursor-pointer">
            <polyline points="296,154 374,84 394,84" fill="none" stroke="#CA8A04" strokeWidth="1.8" />
            <circle cx="296" cy="154" r="4" fill="#FACC15" stroke="#854D0E" strokeWidth="1" />
            <rect
              x="394"
              y="58"
              width="128"
              height="46"
              rx="10"
              fill={selectedCoatingId === 'yellow' ? '#CA8A04' : 'var(--bg-card-sub)'}
              stroke="#EAB308"
              strokeWidth="1.8"
            />
            <text
              x="458"
              y="77"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="800"
              fill={selectedCoatingId === 'yellow' ? '#FFFFFF' : 'var(--text-main)'}
            >
              {TONGUE_COATINGS[1].colorName[lang]}
            </text>
            <text
              x="458"
              y="95"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill={selectedCoatingId === 'yellow' ? '#FEF08A' : '#A16207'}
            >
              {getPureSaltShortName('kali-sulph', lang)}
            </text>
          </g>

          {/* Mid-Right: Pale & Waxy */}
          <g onClick={() => selectCoating('pale')} className="cursor-pointer">
            <polyline points="304,194 374,162 394,162" fill="none" stroke="#9333EA" strokeWidth="1.8" />
            <circle cx="304" cy="194" r="4" fill="#F3E8D2" stroke="#7E22CE" strokeWidth="1" />
            <rect
              x="394"
              y="138"
              width="128"
              height="46"
              rx="10"
              fill={selectedCoatingId === 'pale' ? '#7E22CE' : 'var(--bg-card-sub)'}
              stroke="#9333EA"
              strokeWidth="1.8"
            />
            <text
              x="458"
              y="157"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="800"
              fill={selectedCoatingId === 'pale' ? '#FFFFFF' : 'var(--text-main)'}
            >
              {TONGUE_COATINGS[5].colorName[lang]}
            </text>
            <text
              x="458"
              y="175"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill={selectedCoatingId === 'pale' ? '#FDE68A' : '#7E22CE'}
            >
              {getPureSaltShortName('calc-phos', lang)}
            </text>
          </g>

          {/* Bottom-Right: Red Tip / Borders */}
          <g onClick={() => selectCoating('red')} className="cursor-pointer">
            <polyline points="282,262 374,242 394,242" fill="none" stroke="#DC2626" strokeWidth="1.8" />
            <circle cx="282" cy="262" r="4" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1" />
            <rect
              x="394"
              y="218"
              width="128"
              height="46"
              rx="10"
              fill={selectedCoatingId === 'red' ? '#DC2626' : 'var(--bg-card-sub)'}
              stroke="#DC2626"
              strokeWidth="1.8"
            />
            <text
              x="458"
              y="237"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="800"
              fill={selectedCoatingId === 'red' ? '#FFFFFF' : 'var(--text-main)'}
            >
              {TONGUE_COATINGS[3].colorName[lang]}
            </text>
            <text
              x="458"
              y="255"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill={selectedCoatingId === 'red' ? '#FEE2E2' : '#DC2626'}
            >
              {getPureSaltShortName('ferr-phos', lang)}
            </text>
          </g>
        </svg>
      </div>

      {/* Selected Tongue Coating Details */}
      <div className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-amber-500/35 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="w-4 h-4 rounded-full border border-black/20 shrink-0"
              style={{ backgroundColor: activeCoating.swatchHex }}
            />
            <h5 className="text-sm font-bold font-serif text-[var(--text-main)]">
              {activeCoating.colorName[lang]} · <span className="text-amber-700 dark:text-amber-300">{activeCoating.regionLabel[lang]}</span>
            </h5>
          </div>
          {onJumpToSalt && (
            <button
              type="button"
              onClick={() => onJumpToSalt(activeCoating.saltId)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-600 text-white hover:bg-amber-700 cursor-pointer"
            >
              <span>
                #{toLocNum(PURE_SALT_LABELS[activeCoating.saltId]?.number || '', lang)}{' '}
                {getPureSaltFullName(activeCoating.saltId, lang)} ({PURE_SALT_LABELS[activeCoating.saltId]?.potency[lang]})
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        <p className="text-xs text-[var(--text-main)] leading-relaxed">{activeCoating.appearance[lang]}</p>
        <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">{activeCoating.clinicalMeaning[lang]}</p>
      </div>
    </div>
  );
};

// ============================================================================
// 3. 24-HOUR BODY CLOCK & 5 ELEMENTS WHEEL SVG
// ============================================================================
interface BodyClockWheelProps extends SharedSvgProps {
  selectedHourRange?: string;
  onSelectHourRange?: (hourRange: string) => void;
  selectedElementId?: 'earth' | 'water' | 'fire' | 'air' | 'space';
  onSelectElementId?: (elId: 'earth' | 'water' | 'fire' | 'air' | 'space') => void;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeAnnularSector(
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  startDeg: number,
  endDeg: number
): string {
  const p1 = polarToCartesian(cx, cy, rOuter, endDeg);
  const p2 = polarToCartesian(cx, cy, rOuter, startDeg);
  const p3 = polarToCartesian(cx, cy, rInner, startDeg);
  const p4 = polarToCartesian(cx, cy, rInner, endDeg);
  const largeArc = endDeg - startDeg <= 180 ? '0' : '1';
  return [
    'M',
    p1.x.toFixed(2),
    p1.y.toFixed(2),
    'A',
    rOuter,
    rOuter,
    0,
    largeArc,
    0,
    p2.x.toFixed(2),
    p2.y.toFixed(2),
    'L',
    p3.x.toFixed(2),
    p3.y.toFixed(2),
    'A',
    rInner,
    rInner,
    0,
    largeArc,
    1,
    p4.x.toFixed(2),
    p4.y.toFixed(2),
    'Z',
  ].join(' ');
}

const CIRCADIAN_QUADRANTS: Array<{
  id: string;
  startDeg: number;
  endDeg: number;
  color: string;
  label: Record<Language, string>;
}> = [
  {
    id: 'morning',
    startDeg: 0,
    endDeg: 90,
    color: '#D97706',
    label: { en: 'Morning 5–11', hi: 'सुबह ५–११', pa: 'ਸਵੇਰ ੫–੧੧' },
  },
  {
    id: 'day',
    startDeg: 90,
    endDeg: 180,
    color: '#DC2626',
    label: { en: 'Day 11–5', hi: 'दिन ११–५', pa: 'ਦਿਨ ੧੧–੫' },
  },
  {
    id: 'evening',
    startDeg: 180,
    endDeg: 270,
    color: '#0284C7',
    label: { en: 'Evening 5–11', hi: 'शाम ५–११', pa: 'ਸ਼ਾਮ ੫–੧੧' },
  },
  {
    id: 'night',
    startDeg: 270,
    endDeg: 360,
    color: '#0F766E',
    label: { en: 'Night 11–5', hi: 'रात ११–५', pa: 'ਰਾਤ ੧੧–੫' },
  },
];

// Order organ hours starting at 05:00 – 07:00 clockwise around the 4 quadrants
const ORDERED_CLOCK_SLOTS: OrganClockItem[] = [
  ...ORGAN_CLOCK_12_HOURS.slice(1), // 05-07 up to 01-03
  ORGAN_CLOCK_12_HOURS[0],          // 03-05
];

function shortClockSlot(hourRange: string, lang: Language): string {
  // e.g. '05:00 – 07:00' -> '५–७' / '੫–੭' / '5–7'
  const parts = hourRange.split('–').map((p) => p.trim().slice(0, 2));
  const startN = Number(parts[0]);
  const endN = Number(parts[1]);
  const displayStart = startN === 0 ? 12 : startN > 12 ? startN - 12 : startN;
  const displayEnd = endN === 0 ? 12 : endN > 12 ? endN - 12 : endN;
  return toLocNum(`${displayStart}–${displayEnd}`, lang);
}

export const BodyClock5ElementsWheelSvg: React.FC<BodyClockWheelProps> = ({
  lang,
  onJumpToSalt,
  playChime,
  selectedHourRange: controlledHour,
  onSelectHourRange,
  selectedElementId: controlledElement,
  onSelectElementId,
}) => {
  const [internalHour, setInternalHour] = useState<string>('07:00 – 09:00');
  const [internalElement, setInternalElement] = useState<'earth' | 'water' | 'fire' | 'air' | 'space'>('fire');

  const activeHourRange = controlledHour ?? internalHour;
  const activeElementId = controlledElement ?? internalElement;

  const activeOrgan: OrganClockItem = useMemo(
    () => ORGAN_CLOCK_12_HOURS.find((o) => o.hourRange === activeHourRange) || ORGAN_CLOCK_12_HOURS[2],
    [activeHourRange]
  );

  const activeElement: PanchaMahabhutaElement = useMemo(
    () => PANCHA_MAHABHUTA_LIST.find((e) => e.id === activeElementId) || PANCHA_MAHABHUTA_LIST[2],
    [activeElementId]
  );

  const pickHour = (item: OrganClockItem) => {
    if (onSelectHourRange) onSelectHourRange(item.hourRange);
    else setInternalHour(item.hourRange);

    if (onSelectElementId) onSelectElementId(item.elementId);
    else setInternalElement(item.elementId);

    playChime?.();
  };

  const pickElement = (elId: 'earth' | 'water' | 'fire' | 'air' | 'space') => {
    if (onSelectElementId) onSelectElementId(elId);
    else setInternalElement(elId);
    playChime?.();
  };

  const title =
    lang === 'hi'
      ? '२४-घंटे की जीवन-घड़ी एवं पंचतत्व चक्र'
      : lang === 'pa'
      ? '੨੪-ਘੰਟੇ ਦੀ ਜੀਵਨ-ਘੜੀ ਅਤੇ ਪੰਚਤੱਤ ਚੱਕਰ'
      : '24-Hour Body Clock & 5 Elements Wheel';

  const subtitle =
    lang === 'hi'
      ? 'घड़ी के किसी भी २-घंटे के खंड या भीतर के पंचतत्व पर टैप करें'
      : lang === 'pa'
      ? 'ਘੜੀ ਦੇ ਕਿਸੇ ਵੀ ੨-ਘੰਟੇ ਦੇ ਹਿੱਸੇ ਜਾਂ ਅੰਦਰਲੇ ਪੰਚਤੱਤ ਉੱਤੇ ਟੈਪ ਕਰੋ'
      : 'Tap any 2-hour circadian organ slice or inner Pancha Mahabhuta element ring';

  const cx = 250;
  const cy = 250;

  return (
    <div className="p-3.5 sm:p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-3 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-color)] pb-2.5">
        <div>
          <h4 className="text-sm sm:text-base font-bold font-serif text-[var(--text-main)] flex items-center gap-2">
            <Clock className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
            <span>{title}</span>
          </h4>
          <p className="text-[11px] text-[var(--text-muted)] mt-0.5">{subtitle}</p>
        </div>
        <span className="self-start sm:self-auto px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-500/12 text-teal-800 dark:text-teal-300 border border-teal-500/25">
          {lang === 'hi' ? '१२ अंग पहर · ५ महाभूत' : lang === 'pa' ? '੧੨ ਅੰਗ ਪਹਿਰ · ੫ ਮਹਾਭੂਤ' : '12 Organ Hours · 5 Elements'}
        </span>
      </div>

      {/* Circular Wheel + Side Detail Stack */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* SVG Wheel */}
        <div className="lg:col-span-6 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] p-2 flex justify-center">
          <svg
            viewBox="0 0 500 500"
            className="w-full max-w-[400px] h-auto select-none"
            role="img"
            aria-label={title}
          >
            {/* 1. Outer Ring: 4 Circadian Quadrants */}
            {CIRCADIAN_QUADRANTS.map((q) => {
              const midDeg = (q.startDeg + q.endDeg) / 2;
              const labelPos = polarToCartesian(cx, cy, 218, midDeg);
              return (
                <g key={q.id}>
                  <path
                    d={describeAnnularSector(cx, cy, 198, 238, q.startDeg + 1, q.endDeg - 1)}
                    fill={q.color}
                    fillOpacity="0.16"
                    stroke={q.color}
                    strokeWidth="1.5"
                  />
                  <text
                    x={labelPos.x}
                    y={labelPos.y + 4}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="800"
                    fill={q.color}
                  >
                    {q.label[lang]}
                  </text>
                </g>
              );
            })}

            {/* 2. Middle Ring: 12 Organ 2-Hour Sectors */}
            {ORDERED_CLOCK_SLOTS.map((slot, idx) => {
              const startDeg = idx * 30;
              const endDeg = (idx + 1) * 30;
              const midDeg = startDeg + 15;
              const isSelected = slot.hourRange === activeHourRange;
              const labelPos = polarToCartesian(cx, cy, 160, midDeg);
              const shortText = shortClockSlot(slot.hourRange, lang);
              return (
                <g
                  key={slot.hourRange}
                  onClick={() => pickHour(slot)}
                  className="cursor-pointer"
                >
                  <path
                    d={describeAnnularSector(cx, cy, 126, 194, startDeg + 0.8, endDeg - 0.8)}
                    fill={slot.color}
                    fillOpacity={isSelected ? 0.92 : 0.24}
                    stroke={isSelected ? '#F59E0B' : slot.color}
                    strokeWidth={isSelected ? 3 : 1.2}
                  />
                  <text
                    x={labelPos.x}
                    y={labelPos.y + 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="900"
                    fill={isSelected ? '#FFFFFF' : 'var(--text-main)'}
                  >
                    {shortText}
                  </text>
                </g>
              );
            })}

            {/* 3. Inner Ring: 5 Pancha Mahabhuta Elements */}
            {PANCHA_MAHABHUTA_LIST.map((el, idx) => {
              const startDeg = idx * 72;
              const endDeg = (idx + 1) * 72;
              const midDeg = startDeg + 36;
              const isSelected = el.id === activeElementId;
              const labelPos = polarToCartesian(cx, cy, 94, midDeg);
              const elementShort = el.name[lang].split(' ')[0];
              return (
                <g
                  key={el.id}
                  onClick={() => pickElement(el.id)}
                  className="cursor-pointer"
                >
                  <path
                    d={describeAnnularSector(cx, cy, 62, 122, startDeg + 1, endDeg - 1)}
                    fill={el.color}
                    fillOpacity={isSelected ? 0.9 : 0.22}
                    stroke={isSelected ? '#FBBF24' : el.color}
                    strokeWidth={isSelected ? 2.8 : 1.2}
                  />
                  <text
                    x={labelPos.x}
                    y={labelPos.y + 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="800"
                    fill={isSelected ? '#FFFFFF' : 'var(--text-main)'}
                  >
                    {elementShort}
                  </text>
                </g>
              );
            })}

            {/* 4. Center Sacred Hub */}
            <circle
              cx={cx}
              cy={cy}
              r="58"
              fill="var(--bg-card)"
              stroke="#D97706"
              strokeWidth="2.5"
            />
            <text
              x={cx}
              y={cy - 14}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="800"
              fill="#D97706"
            >
              {toLocNum(activeOrgan.hourRange, lang)}
            </text>
            <text
              x={cx}
              y={cy + 4}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="900"
              fill="var(--text-main)"
            >
              {getPureSaltShortName(activeOrgan.primarySaltId, lang)}
            </text>
            <text
              x={cx}
              y={cy + 22}
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill={activeElement.color}
            >
              {activeElement.name[lang]}
            </text>
          </svg>
        </div>

        {/* Active Organ + Active Element Details Column */}
        <div className="lg:col-span-6 space-y-3">
          {/* Active 2-Hour Organ Card */}
          <div className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-amber-500/35 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-lg text-xs font-bold bg-teal-700 text-white">
                {toLocNum(activeOrgan.hourRange, lang)}
              </span>
              <span className="text-xs font-bold" style={{ color: activeOrgan.color }}>
                {activeOrgan.elementName[lang]}
              </span>
            </div>
            <h5 className="text-sm font-bold font-serif text-[var(--text-main)]">
              {activeOrgan.organName[lang]}
            </h5>
            <p className="text-xs text-[var(--text-main)] leading-relaxed">{activeOrgan.peakAction[lang]}</p>
            <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">{activeOrgan.lifestyleTip[lang]}</p>

            <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[var(--border-color)]">
              <span className="text-[10.5px] font-bold text-[var(--text-muted)]">
                {lang === 'hi' ? 'सक्रिय लवण:' : lang === 'pa' ? 'ਸਰਗਰਮ ਲੂਣ:' : 'Active Salts:'}
              </span>
              {[activeOrgan.primarySaltId, activeOrgan.supportSaltId].map((sid, idx) => (
                <button
                  key={sid}
                  type="button"
                  onClick={() => onJumpToSalt?.(sid)}
                  className={`px-2.5 py-0.5 rounded-lg text-[11px] font-bold cursor-pointer border ${
                    idx === 0
                      ? 'bg-amber-600 text-white border-amber-600'
                      : 'bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-400'
                  }`}
                >
                  {getPureSaltShortName(sid, lang)}
                </button>
              ))}
            </div>
          </div>

          {/* Active 5-Element Pancha Mahabhuta Card */}
          <div
            className="p-3.5 rounded-2xl border space-y-2"
            style={{
              backgroundColor: activeElement.bgColor,
              borderColor: activeElement.borderColor,
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="text-sm font-bold font-serif flex items-center gap-1.5" style={{ color: activeElement.color }}>
                <Flame className="w-4 h-4 shrink-0" />
                <span>
                  {activeElement.name[lang]} ({activeElement.sanskritTerm[lang]})
                </span>
              </h5>
              <span className="text-[11px] font-bold text-[var(--text-main)]">{activeElement.bodyDhatu[lang]}</span>
            </div>
            <p className="text-xs text-[var(--text-main)] leading-relaxed">{activeElement.governedTissues[lang]}</p>
            <p className="text-[11px] italic text-[var(--text-muted)]">
              <Sparkles className="w-3 h-3 inline mr-1" />
              {activeElement.balanceMantra[lang]}
            </p>
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {activeElement.linkedSalts.map((sid) => (
                <button
                  key={sid}
                  type="button"
                  onClick={() => onJumpToSalt?.(sid)}
                  className="px-2.5 py-0.5 rounded-lg text-[11px] font-bold bg-[var(--bg-card)] text-[var(--text-main)] border border-[var(--border-color)] hover:border-amber-400 cursor-pointer"
                >
                  {getPureSaltShortName(sid, lang)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
