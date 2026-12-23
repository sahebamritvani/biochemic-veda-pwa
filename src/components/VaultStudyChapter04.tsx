import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  FilePlus2,
  FlaskConical,
  Search,
  ShieldAlert,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { AssistantCaseFormPrefill, Language, VaultTab } from '../types';
import { isTtsSupported, speakText, stopTts } from '../utils/speechTts';

interface VaultStudyChapter04Props {
  lang: Language;
  onSelectChapter: (chapter: 'index' | 1 | 2 | 3 | 4 | 5 | 6) => void;
  onNavigateVault: (tab: VaultTab, saltId?: string) => void;
  onFillCaseForm?: (prefill: AssistantCaseFormPrefill) => void;
  playChime?: () => void;
}

type BcFilterCategory =
  | 'all'
  | 'respiratory'
  | 'digestive'
  | 'fever_pain'
  | 'women_child'
  | 'skin_general';

interface BcSaltChip {
  id: string;
  label: Record<Language, string>;
}

const SALT_MAP: Record<string, BcSaltChip> = {
  'calc-fluor': {
    id: 'calc-fluor',
    label: { en: 'Calc Fluor', hi: 'कैल. फ्लोर.', pa: 'ਕੈਲ. ਫਲੋਰ.' },
  },
  'calc-phos': {
    id: 'calc-phos',
    label: { en: 'Calc Phos', hi: 'कैल. फॉस.', pa: 'ਕੈਲ. ਫਾਸ.' },
  },
  'calc-sulph': {
    id: 'calc-sulph',
    label: { en: 'Calc Sulph', hi: 'कैल. सल्फ.', pa: 'ਕੈਲ. ਸਲਫ.' },
  },
  'ferr-phos': {
    id: 'ferr-phos',
    label: { en: 'Ferr Phos', hi: 'फेर. फॉस.', pa: 'ਫੇਰ. ਫਾਸ.' },
  },
  'kali-mur': {
    id: 'kali-mur',
    label: { en: 'Kali Mur', hi: 'काली म्यूर.', pa: 'ਕਾਲੀ ਮਿਊਰ.' },
  },
  'kali-phos': {
    id: 'kali-phos',
    label: { en: 'Kali Phos', hi: 'काली फॉस.', pa: 'ਕਾਲੀ ਫਾਸ.' },
  },
  'kali-sulph': {
    id: 'kali-sulph',
    label: { en: 'Kali Sulph', hi: 'काली सल्फ.', pa: 'ਕਾਲੀ ਸਲਫ.' },
  },
  'mag-phos': {
    id: 'mag-phos',
    label: { en: 'Mag Phos', hi: 'मैग. फॉस.', pa: 'ਮੈਗ. ਫਾਸ.' },
  },
  'nat-mur': {
    id: 'nat-mur',
    label: { en: 'Nat Mur', hi: 'नेट. म्यूर.', pa: 'ਨੇਟ. ਮਿਊਰ.' },
  },
  'nat-phos': {
    id: 'nat-phos',
    label: { en: 'Nat Phos', hi: 'नेट. फॉस.', pa: 'ਨੇਟ. ਫਾਸ.' },
  },
  'nat-sulph': {
    id: 'nat-sulph',
    label: { en: 'Nat Sulph', hi: 'नेट. सल्फ.', pa: 'ਨੇਟ. ਸਲਫ.' },
  },
  silicea: {
    id: 'silicea',
    label: { en: 'Silicea', hi: 'सिलिसिया', pa: 'ਸਿਲਿਸ਼ੀਆ' },
  },
};

interface Chapter04BcEntry {
  number: number;
  code: string;
  categories: Exclude<BcFilterCategory, 'all'>[];
  salts: (keyof typeof SALT_MAP)[];
  accentHex: string;
  softHex: string;
  borderClass: string;
  badgeClass: string;
  title: Record<Language, string>;
  svgCaption: Record<Language, string>;
  symptoms: Record<Language, string[]>;
  dosage: Record<Language, string>;
}

const BC_PART1_DATA: Chapter04BcEntry[] = [
  {
    number: 1,
    code: 'BC 1',
    categories: ['skin_general'],
    salts: ['calc-phos', 'ferr-phos', 'kali-phos', 'nat-mur'],
    accentHex: '#DC2626',
    softHex: '#FEE2E2',
    borderClass: 'border-rose-500/35 hover:border-rose-500/70',
    badgeClass: 'bg-rose-500/15 border border-rose-500/35 text-rose-900 dark:text-rose-200',
    title: {
      en: 'Anemia',
      hi: 'खून की कमी (रक्ताल्पता)',
      pa: 'ਖੂਨ ਦੀ ਕਮੀ (ਅਨੀਮੀਆ)',
    },
    svgCaption: {
      en: 'Red Blood Drops',
      hi: 'लाल रक्त बूंदें',
      pa: 'ਲਾਲ ਖੂਨ ਦੀਆਂ ਬੂੰਦਾਂ',
    },
    symptoms: {
      en: [
        'Pale face, low hemoglobin, tiredness, and poor appetite',
        'Weakness after prolonged illness or growth exhaustion',
      ],
      hi: [
        'चेहरा पीला पड़ना, हीमोग्लोबिन की कमी, थकान व भूख कम लगना',
        'लंबे रोग या शारीरिक कमज़ोरी के बाद रक्त निर्माण में सहायता',
      ],
      pa: [
        'ਚਿਹਰਾ ਪੀਲਾ ਪੈਣਾ, ਖੂਨ ਦੀ ਕਮੀ, ਥਕਾਵਟ ਅਤੇ ਭੁੱਖ ਘਟਣਾ',
        'ਲੰਬੀ ਬੀਮਾਰੀ ਜਾਂ ਕਮਜ਼ੋਰੀ ਤੋਂ ਬਾਅਦ ਖੂਨ ਵਧਾਉਣ ਵਿੱਚ ਸਹਾਇਕ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily (Children: 2 tablets)',
      hi: '४ गोलियां दिन में ३–४ बार (बच्चे: २ गोलियां)',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ (ਬੱਚੇ: ੨ ਗੋਲੀਆਂ)',
    },
  },
  {
    number: 2,
    code: 'BC 2',
    categories: ['respiratory'],
    salts: ['kali-phos', 'mag-phos', 'nat-mur', 'nat-sulph'],
    accentHex: '#0284C7',
    softHex: '#E0F2FE',
    borderClass: 'border-sky-500/35 hover:border-sky-500/70',
    badgeClass: 'bg-sky-500/15 border border-sky-500/35 text-sky-900 dark:text-sky-200',
    title: {
      en: 'Asthma',
      hi: 'दमा व श्वास कष्ट',
      pa: 'ਦਮਾ ਅਤੇ ਸਾਹ ਦੀ ਤਕਲੀਫ਼',
    },
    svgCaption: {
      en: 'Lungs & Breath',
      hi: 'फेफड़े व श्वास',
      pa: 'ਫੇਫੜੇ ਤੇ ਸਾਹ',
    },
    symptoms: {
      en: [
        'Tight chest, wheezing breathlessness, and spasmodic cough',
        'Aggravation in damp weather or late-night breathing strain',
      ],
      hi: [
        'सीने में जकड़न, सांस फूलना, घरघराहट और ऐंठन भरी खांसी',
        'नमी या सीलन भरे मौसम और रात में सांस लेने की कठिनाई',
      ],
      pa: [
        'ਛਾਤੀ ਵਿੱਚ ਜਕੜਨ, ਸਾਹ ਫੁੱਲਣਾ, ਘਰ-ਘਰ ਅਤੇ ਦਮੇ ਦਾ ਦੌਰਾ',
        'ਸਿੱਲ੍ਹੇ ਮੌਸਮ ਜਾਂ ਰਾਤ ਸਮੇਂ ਸਾਹ ਲੈਣ ਵਿੱਚ ਦਿੱਕਤ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily (Acute: in lukewarm water)',
      hi: '४ गोलियां दिन में ३–४ बार (तीव्र अवस्था में गुनगुने पानी से)',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ (ਤੇਜ਼ ਤਕਲੀਫ਼ ਵਿੱਚ ਕੋਸੇ ਪਾਣੀ ਨਾਲ)',
    },
  },
  {
    number: 3,
    code: 'BC 3',
    categories: ['digestive', 'fever_pain'],
    salts: ['mag-phos', 'calc-phos', 'ferr-phos', 'nat-sulph'],
    accentHex: '#7C3AED',
    softHex: '#EDE9FE',
    borderClass: 'border-violet-500/35 hover:border-violet-500/70',
    badgeClass: 'bg-violet-500/15 border border-violet-500/35 text-violet-900 dark:text-violet-200',
    title: {
      en: 'Colic',
      hi: 'पेट दर्द व मरोड़',
      pa: 'ਪੇਟ ਦਰਦ ਤੇ ਮਰੋੜ',
    },
    svgCaption: {
      en: 'Stomach Wave',
      hi: 'उदर तरंग',
      pa: 'ਪੇਟ ਦੀ ਲਹਿਰ',
    },
    symptoms: {
      en: [
        'Sudden griping abdominal cramps, trapped gas, and bloating',
        'Flatulent colic in adults or infants eased by warmth',
      ],
      hi: [
        'अचानक उठने वाला पेट का मरोड़, गैस फंसना और पेट फूलना',
        'बच्चों व वयस्कों का उदर दर्द जिसमें गरम सिंकाई से राहत मिले',
      ],
      pa: [
        'ਅਚਾਨਕ ਉੱਠਣ ਵਾਲਾ ਪੇਟ ਦਾ ਮਰੋੜ, ਗੈਸ ਰੁਕਣਾ ਅਤੇ ਅਫ਼ਾਰਾ',
        'ਬੱਚਿਆਂ ਤੇ ਬਾਲਗਾਂ ਦਾ ਪੇਟ ਦਰਦ ਜਿਸ ਨੂੰ ਗਰਮ ਸੇਕ ਨਾਲ ਆਰਾਮ ਮਿਲੇ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily (Acute: every 20 mins in warm water)',
      hi: '४ गोलियां दिन में ३–४ बार (तेज़ दर्द में हर २० मिनट गुनगुने पानी से)',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ (ਤੇਜ਼ ਦਰਦ ਵਿੱਚ ਹਰ ੨੦ ਮਿੰਟ ਕੋਸੇ ਪਾਣੀ ਨਾਲ)',
    },
  },
  {
    number: 4,
    code: 'BC 4',
    categories: ['digestive'],
    salts: ['calc-fluor', 'kali-mur', 'nat-mur', 'silicea'],
    accentHex: '#B45309',
    softHex: '#FEF3C7',
    borderClass: 'border-amber-500/35 hover:border-amber-500/70',
    badgeClass: 'bg-amber-500/15 border border-amber-500/35 text-amber-900 dark:text-amber-200',
    title: {
      en: 'Constipation',
      hi: 'कब्ज़ व मल कठोरता',
      pa: 'ਕਬਜ਼ ਅਤੇ ਸਖ਼ਤ ਟੱਟੀ',
    },
    svgCaption: {
      en: 'Digestive Tract',
      hi: 'पाचन नलिका',
      pa: 'ਪਾਚਨ ਨਾਲੀ',
    },
    symptoms: {
      en: [
        'Dry, hard, difficult stools with sluggish bowel movement',
        'Coated tongue, dull headache, and abdominal heaviness',
      ],
      hi: [
        'सूखा व कठोर मल, आंतों की सुस्ती और पेट ठीक से साफ न होना',
        'जीभ पर सफेदी, सिर में भारीपन तथा पेट में अटकाव महसूस होना',
      ],
      pa: [
        'ਖੁਸ਼ਕ ਤੇ ਸਖ਼ਤ ਟੱਟੀ, ਅੰਤੜੀਆਂ ਦੀ ਸੁਸਤੀ ਅਤੇ ਪੇਟ ਸਾਫ਼ ਨਾ ਹੋਣਾ',
        'ਜੀਭ ਤੇ ਪਰਤ, ਸਿਰ ਭਾਰੀ ਰਹਿਣਾ ਅਤੇ ਪੇਟ ਵਿੱਚ ਬੋਝ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily with lukewarm water',
      hi: '४ गोलियां दिन में ३–४ बार गुनगुने पानी के साथ',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ ਕੋਸੇ ਪਾਣੀ ਨਾਲ',
    },
  },
  {
    number: 5,
    code: 'BC 5',
    categories: ['respiratory'],
    salts: ['ferr-phos', 'kali-mur', 'nat-mur', 'kali-sulph'],
    accentHex: '#0891B2',
    softHex: '#CFFAFE',
    borderClass: 'border-cyan-500/35 hover:border-cyan-500/70',
    badgeClass: 'bg-cyan-500/15 border border-cyan-500/35 text-cyan-900 dark:text-cyan-200',
    title: {
      en: 'Coryza',
      hi: 'सर्दी-ज़ुकाम व छींकें',
      pa: 'ਸਰਦੀ-ਜ਼ੁਕਾਮ ਤੇ ਛਿੱਕਾਂ',
    },
    svgCaption: {
      en: 'Nose & Sinus',
      hi: 'नासिका व साइनस',
      pa: 'ਨੱਕ ਤੇ ਸਾਹ-ਰਾਹ',
    },
    symptoms: {
      en: [
        'Frequent sneezing, watery or thick nasal mucus, and blocked nose',
        'Heavy forehead sinus congestion with mild body chill',
      ],
      hi: [
        'लगातार छींकें आना, नाक से पानी या गाढ़ा स्राव व नाक बंद होना',
        'माथे व नासिका में भारीपन और हल्की ठंड लगना',
      ],
      pa: [
        'ਲਗਾਤਾਰ ਛਿੱਕਾਂ ਆਉਣਾ, ਨੱਕ ਵਗਣਾ ਜਾਂ ਨੱਕ ਬੰਦ ਹੋਣਾ',
        'ਮੱਥੇ ਵਿੱਚ ਭਾਰੀਪਣ ਅਤੇ ਹਲਕੀ ਠੰਢ ਲੱਗਣੀ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily',
      hi: '४ गोलियां दिन में ३–४ बार',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ',
    },
  },
  {
    number: 6,
    code: 'BC 6',
    categories: ['respiratory'],
    salts: ['ferr-phos', 'kali-mur', 'mag-phos', 'nat-mur', 'nat-sulph'],
    accentHex: '#475569',
    softHex: '#F1F5F9',
    borderClass: 'border-slate-400/45 hover:border-slate-500/70',
    badgeClass: 'bg-slate-500/15 border border-slate-500/35 text-slate-900 dark:text-slate-200',
    title: {
      en: 'Cough, Cold & Catarrh',
      hi: 'खांसी, ज़ुकाम व कफ',
      pa: 'ਖੰਘ, ਜ਼ੁਕਾਮ ਅਤੇ ਰੇਸ਼ਾ',
    },
    svgCaption: {
      en: 'Throat & Chest',
      hi: 'कंठ व वक्ष',
      pa: 'ਗਲਾ ਤੇ ਛਾਤੀ',
    },
    symptoms: {
      en: [
        'Dry or rattling chest cough, sore throat, and phlegm buildup',
        'Shortness of breath during chest congestion and cold',
      ],
      hi: [
        'सूखी या बलगम वाली खांसी, गले में खराश और सीने में कफ जमना',
        'ज़ुकाम के साथ गले व छाती में घरघराहट और भारीपन',
      ],
      pa: [
        'ਸੁੱਕੀ ਜਾਂ ਬਲਗ਼ਮ ਵਾਲੀ ਖੰਘ, ਗਲੇ ਵਿੱਚ ਖਰਾਸ਼ ਤੇ ਛਾਤੀ ਵਿੱਚ ਰੇਸ਼ਾ',
        'ਜ਼ੁਕਾਮ ਸਮੇਂ ਛਾਤੀ ਵਿੱਚ ਘਰ-ਘਰ ਅਤੇ ਸਾਹ ਦੀ ਤਕਲੀਫ਼',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily (dissolve slowly or take warm sips)',
      hi: '४ गोलियां दिन में ३–४ बार (गुनगुने पानी या जीभ पर घोलकर)',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ (ਕੋਸੇ ਪਾਣੀ ਨਾਲ ਜਾਂ ਜੀਭ ਉੱਤੇ ਘੋਲ ਕੇ)',
    },
  },
  {
    number: 7,
    code: 'BC 7',
    categories: ['skin_general'],
    salts: ['calc-phos', 'ferr-phos', 'kali-phos', 'nat-phos', 'nat-sulph'],
    accentHex: '#0D9488',
    softHex: '#CCFBF1',
    borderClass: 'border-teal-500/35 hover:border-teal-500/70',
    badgeClass: 'bg-teal-500/15 border border-teal-500/35 text-teal-900 dark:text-teal-200',
    title: {
      en: 'Diabetes Support',
      hi: 'मधुमेह सहायक',
      pa: 'ਸ਼ੂਗਰ (ਮਧੂਮੇਹ) ਸਹਾਇਕ',
    },
    svgCaption: {
      en: 'Pancreas & Balance',
      hi: 'अग्न्याशय संतुलन',
      pa: 'ਪਾਚਕ ਗ੍ਰੰਥੀ ਸੰਤੁਲਨ',
    },
    symptoms: {
      en: [
        'Excessive thirst, frequent urination, and calf fatigue',
        'Supportive mineral assimilation alongside prescribed medical care',
      ],
      hi: [
        'बार-बार प्यास लगना, अधिक मूत्र आना व पिंडलियों में थकान',
        'नियमित डॉक्टरी उपचार के साथ कोशिकीय चयापचय व ऊर्जा में सहायक',
      ],
      pa: [
        'ਵਾਰ-ਵਾਰ ਪਿਆਸ ਲੱਗਣਾ, ਵੱਧ ਪਿਸ਼ਾਬ ਆਉਣਾ ਅਤੇ ਲੱਤਾਂ ਵਿੱਚ ਥਕਾਵਟ',
        'ਡਾਕਟਰੀ ਇਲਾਜ ਦੇ ਨਾਲ-ਨਾਲ ਸਰੀਰਕ ਤਾਕਤ ਤੇ ਸੰਤੁਲਨ ਵਿੱਚ ਸਹਾਇਕ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily (alongside routine medical supervision)',
      hi: '४ गोलियां दिन में ३–४ बार (नियमित चिकित्सकीय देखरेख के साथ)',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ (ਨਿਯਮਿਤ ਡਾਕਟਰੀ ਸਲਾਹ ਦੇ ਨਾਲ)',
    },
  },
  {
    number: 8,
    code: 'BC 8',
    categories: ['digestive'],
    salts: ['calc-phos', 'ferr-phos', 'kali-phos', 'kali-sulph', 'nat-sulph'],
    accentHex: '#65A30D',
    softHex: '#ECFCCB',
    borderClass: 'border-lime-500/40 hover:border-lime-500/70',
    badgeClass: 'bg-lime-500/18 border border-lime-500/40 text-lime-900 dark:text-lime-200',
    title: {
      en: 'Diarrhea',
      hi: 'दस्त व पतला मल',
      pa: 'ਦਸਤ (ਮੋਕ) ਰੋਗ',
    },
    svgCaption: {
      en: 'Intestine Calm',
      hi: 'आंतों की शांति',
      pa: 'ਅੰਤੜੀਆਂ ਦੀ ਸ਼ਾਂਤੀ',
    },
    symptoms: {
      en: [
        'Frequent watery, loose, or greenish stools with weakness',
        'Loss of vital fluids and intestinal irritation after food',
      ],
      hi: [
        'बार-बार पानी जैसा पतला दस्त आना व शरीर में कमज़ोरी',
        'भोजन के बाद आंतों में हलचल तथा शरीर से आवश्यक लवणों की हानि',
      ],
      pa: [
        'ਵਾਰ-ਵਾਰ ਪਾਣੀ ਵਰਗੇ ਪਤਲੇ ਦਸਤ ਆਉਣਾ ਅਤੇ ਸਰੀਰਕ ਕਮਜ਼ੋਰੀ',
        'ਭੋਜਨ ਤੋਂ ਬਾਅਦ ਪੇਟ ਗੜਬੜ ਹੋਣਾ ਅਤੇ ਸਰੀਰ ਵਿੱਚ ਲੂਣ-ਪਾਣੀ ਦੀ ਘਾਟ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily (with boiled cooled water hydration)',
      hi: '४ गोलियां दिन में ३–४ बार (उबले व ठंडे किए स्वच्छ पानी के साथ)',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ (ਉਬਾਲ ਕੇ ਠੰਢੇ ਕੀਤੇ ਪਾਣੀ ਨਾਲ)',
    },
  },
  {
    number: 9,
    code: 'BC 9',
    categories: ['digestive'],
    salts: ['ferr-phos', 'kali-mur', 'kali-phos', 'mag-phos'],
    accentHex: '#059669',
    softHex: '#D1FAE5',
    borderClass: 'border-emerald-500/35 hover:border-emerald-500/70',
    badgeClass: 'bg-emerald-500/15 border border-emerald-500/35 text-emerald-900 dark:text-emerald-200',
    title: {
      en: 'Dysentery',
      hi: 'पेचिश (आंव व मरोड़)',
      pa: 'ਪੇਚਸ਼ (ਆਂਵ ਅਤੇ ਮਰੋੜ)',
    },
    svgCaption: {
      en: 'Gut Shield',
      hi: 'आंत्र सुरक्षा ढाल',
      pa: 'ਅੰਤੜੀ ਸੁਰੱਖਿਆ ਢਾਲ',
    },
    symptoms: {
      en: [
        'Scanty stools with white mucus, straining, and lower belly cramps',
        'Inflammatory tenderness in the colon relieved by soothing care',
      ],
      hi: [
        'मरोड़ के साथ थोड़ा-थोड़ा सफेद आंव युक्त मल और लगातार दबाव',
        'निचले पेट में ऐंठन, सूजन तथा मल त्याग के समय कष्ट',
      ],
      pa: [
        'ਮਰੋੜ ਨਾਲ ਥੋੜ੍ਹੀ-ਥੋੜ੍ਹੀ ਸਫ਼ੇਦ ਆਂਵ ਵਾਲੀ ਟੱਟੀ ਅਤੇ ਪੇਟ ਵਿੱਚ ਖਿੱਚ',
        'ਹੇਠਲੇ ਪੇਟ ਵਿੱਚ ਸੋਜ ਅਤੇ ਟੱਟੀ ਸਮੇਂ ਦਰਦ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily',
      hi: '४ गोलियां दिन में ३–४ बार',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ',
    },
  },
  {
    number: 10,
    code: 'BC 10',
    categories: ['respiratory', 'women_child'],
    salts: ['calc-phos', 'ferr-phos', 'kali-mur'],
    accentHex: '#EA580C',
    softHex: '#FFEDD5',
    borderClass: 'border-orange-500/35 hover:border-orange-500/70',
    badgeClass: 'bg-orange-500/15 border border-orange-500/35 text-orange-900 dark:text-orange-200',
    title: {
      en: 'Enlarged Tonsils',
      hi: 'टॉन्सिल व गले की सूजन',
      pa: 'ਟੌਂਸਿਲ (ਗਲੇ ਦੀਆਂ ਗਿਲਟੀਆਂ) ਦੀ ਸੋਜ',
    },
    svgCaption: {
      en: 'Throat Glands',
      hi: 'कंठ ग्रंथियां',
      pa: 'ਗਲੇ ਦੀਆਂ ਗ੍ਰੰਥੀਆਂ',
    },
    symptoms: {
      en: [
        'Red, swollen throat glands with pain on swallowing food or saliva',
        'White grayish spots on tonsils and hoarse voice in children/adults',
      ],
      hi: [
        'गले की ग्रंथियों में लाल सूजन तथा निगलने में दर्द व अटकाव',
        'टॉन्सिल पर सफेद धब्बे, आवाज़ भारी होना व बार-बार गला खराब रहना',
      ],
      pa: [
        'ਗਲੇ ਦੀਆਂ ਗਿਲਟੀਆਂ ਵਿੱਚ ਲਾਲੀ, ਸੋਜ ਅਤੇ ਨਿਗਲਣ ਵੇਲੇ ਦਰਦ',
        'ਗਲੇ ਉੱਤੇ ਸਫ਼ੇਦ ਦਾਗ਼, ਆਵਾਜ਼ ਬੈਠਣਾ ਅਤੇ ਵਾਰ-ਵਾਰ ਗਲਾ ਖ਼ਰਾਬ ਹੋਣਾ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily (Children: 2 tablets 3 times daily)',
      hi: '४ गोलियां दिन में ३–४ बार (बच्चे: २ गोलियां दिन में ३ बार)',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ (ਬੱਚੇ: ੨ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩ ਵਾਰ)',
    },
  },
  {
    number: 11,
    code: 'BC 11',
    categories: ['fever_pain'],
    salts: ['ferr-phos', 'kali-mur', 'kali-sulph', 'nat-mur', 'nat-sulph'],
    accentHex: '#E11D48',
    softHex: '#FFE4E6',
    borderClass: 'border-rose-500/40 hover:border-rose-500/75',
    badgeClass: 'bg-rose-500/15 border border-rose-500/35 text-rose-900 dark:text-rose-200',
    title: {
      en: 'Fever',
      hi: 'बुखार व ज्वर',
      pa: 'ਬੁਖਾਰ ਅਤੇ ਤਾਪ',
    },
    svgCaption: {
      en: 'Thermometer & Shield',
      hi: 'तापमान व रक्षा ढाल',
      pa: 'ਤਾਪਮਾਨ ਤੇ ਰੱਖਿਆ ਢਾਲ',
    },
    symptoms: {
      en: [
        'Chills, rising body temperature, flushed cheeks, and body ache',
        'Supports gentle perspiration and recovery across fever stages',
      ],
      hi: [
        'कंपकंपी, शरीर का तापमान बढ़ना, लाल गाल तथा बदन में टूटन',
        'बुखार के सभी चरणों में हल्के पसीने द्वारा तापमान संतुलन में सहायक',
      ],
      pa: [
        'ਕੰਬਣੀ, ਸਰੀਰ ਗਰਮ ਹੋਣਾ, ਗੱਲ੍ਹਾਂ ਲਾਲ ਹੋਣੀਆਂ ਅਤੇ ਸਰੀਰ ਵਿੱਚ ਟੁੱਟਣ',
        'ਬੁਖਾਰ ਦੇ ਹਰ ਪੜਾਅ ਵਿੱਚ ਪਸੀਨੇ ਰਾਹੀਂ ਤਾਪਮਾਨ ਠੀਕ ਰੱਖਣ ਵਿੱਚ ਸਹਾਇਕ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily (Acute fever: every 30 mins until relief)',
      hi: '४ गोलियां दिन में ३–४ बार (तेज़ बुखार में हर ३० मिनट पर आराम तक)',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ (ਤੇਜ਼ ਬੁਖਾਰ ਵਿੱਚ ਹਰ ੩੦ ਮਿੰਟ ਬਾਅਦ)',
    },
  },
  {
    number: 12,
    code: 'BC 12',
    categories: ['fever_pain'],
    salts: ['ferr-phos', 'kali-phos', 'mag-phos', 'nat-mur'],
    accentHex: '#4F46E5',
    softHex: '#E0E7FF',
    borderClass: 'border-indigo-500/35 hover:border-indigo-500/70',
    badgeClass: 'bg-indigo-500/15 border border-indigo-500/35 text-indigo-900 dark:text-indigo-200',
    title: {
      en: 'Headache',
      hi: 'सिरदर्द व आधाशीशी',
      pa: 'ਸਿਰ ਦਰਦ ਅਤੇ ਅਧਰੰਗੀ ਦਰਦ',
    },
    svgCaption: {
      en: 'Head & Nerve Calm',
      hi: 'सिर व स्नायु शांति',
      pa: 'ਸਿਰ ਤੇ ਨਸਾਂ ਦੀ ਸ਼ਾਂਤੀ',
    },
    symptoms: {
      en: [
        'Throbbing sun headache, nervous tension ache, or temple neuralgia',
        'Head heaviness triggered by mental study strain or sleeplessness',
      ],
      hi: [
        'धूप से होने वाला धड़कता सिरदर्द, मानसिक तनाव व कनपटी में दर्द',
        'अधिक पढ़ाई, थकान या नींद पूरी न होने के कारण सिर में भारीपन',
      ],
      pa: [
        'ਧੁੱਪ ਵਾਲਾ ਧੜਕਦਾ ਸਿਰ ਦਰਦ, ਮਾਨਸਿਕ ਤਣਾਅ ਜਾਂ ਪੁੜਪੁੜੀਆਂ ਵਿੱਚ ਦਰਦ',
        'ਵਧੇਰੇ ਪੜ੍ਹਾਈ, ਥਕਾਵਟ ਜਾਂ ਨੀਂਦ ਦੀ ਕਮੀ ਕਾਰਨ ਸਿਰ ਭਾਰੀ ਹੋਣਾ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily (Acute ache: dissolve in lukewarm water)',
      hi: '४ गोलियां दिन में ३–४ बार (तीव्र दर्द में गुनगुने पानी में घोलकर)',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ (ਤੇਜ਼ ਦਰਦ ਵਿੱਚ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ)',
    },
  },
  {
    number: 13,
    code: 'BC 13',
    categories: ['women_child'],
    salts: ['calc-phos', 'kali-phos', 'kali-sulph', 'nat-mur'],
    accentHex: '#DB2777',
    softHex: '#FCE7F3',
    borderClass: 'border-pink-500/35 hover:border-pink-500/70',
    badgeClass: 'bg-pink-500/15 border border-pink-500/35 text-pink-900 dark:text-pink-200',
    title: {
      en: 'Leucorrhea',
      hi: 'श्वेत प्रदर (सफेद पानी)',
      pa: 'ਸ਼ਵੇਤ ਪ੍ਰਦਰ (ਸਫ਼ੇਦ ਪਾਣੀ)',
    },
    svgCaption: {
      en: 'Female Wellness Lotus',
      hi: 'नारी स्वास्थ्य कमल',
      pa: 'ਇਸਤਰੀ ਸਿਹਤ ਕਮਲ',
    },
    symptoms: {
      en: [
        'White, watery, or yellowish vaginal discharge with backache',
        'General pelvic weakness, dragging fatigue, and nervous debility',
      ],
      hi: [
        'कमर दर्द व कमज़ोरी के साथ सफेद या हल्का पीला स्राव आना',
        'थकावट, निचले हिस्से में भारीपन तथा शारीरिक ऊर्जा की कमी',
      ],
      pa: [
        'ਲੱਕ ਦਰਦ ਅਤੇ ਕਮਜ਼ੋਰੀ ਦੇ ਨਾਲ ਸਫ਼ੇਦ ਜਾਂ ਪੀਲਾ ਪਾਣੀ ਪੈਣਾ',
        'ਥਕਾਵਟ, ਹੇਠਲੇ ਹਿੱਸੇ ਵਿੱਚ ਭਾਰ ਅਤੇ ਸਰੀਰਕ ਤਾਕਤ ਦੀ ਕਮੀ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily',
      hi: '४ गोलियां दिन में ३–४ बार',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ',
    },
  },
  {
    number: 14,
    code: 'BC 14',
    categories: ['skin_general', 'women_child', 'fever_pain'],
    salts: ['ferr-phos', 'kali-mur', 'kali-sulph'],
    accentHex: '#CA8A04',
    softHex: '#FEF9C3',
    borderClass: 'border-yellow-500/40 hover:border-yellow-500/75',
    badgeClass: 'bg-yellow-500/18 border border-yellow-500/40 text-yellow-900 dark:text-yellow-200',
    title: {
      en: 'Measles',
      hi: 'खसरा व दानेदार बुखार',
      pa: 'ਖਸਰਾ ਅਤੇ ਦਾਣਿਆਂ ਵਾਲਾ ਬੁਖਾਰ',
    },
    svgCaption: {
      en: 'Skin & Fever Care',
      hi: 'त्वचा व ज्वर सुरक्षा',
      pa: 'ਚਮੜੀ ਤੇ ਬੁਖਾਰ ਸੰਭਾਲ',
    },
    symptoms: {
      en: [
        'Skin eruptions with red eyes, sneezing, dry cough, and fever',
        'Supports gentle skin clearing across early and peeling rash stages',
      ],
      hi: [
        'लाल आंखें, छींकें व बुखार के साथ त्वचा पर लाल दाने उभरना',
        'शुरुआती ज्वर से लेकर त्वचा साफ होने तक सुरक्षित कोशिकीय सहायता',
      ],
      pa: [
        'ਲਾਲ ਅੱਖਾਂ, ਛਿੱਕਾਂ ਅਤੇ ਬੁਖਾਰ ਦੇ ਨਾਲ ਚਮੜੀ ਤੇ ਲਾਲ ਦਾਣੇ ਨਿਕਲਣਾ',
        'ਸ਼ੁਰੂਆਤੀ ਬੁਖਾਰ ਤੋਂ ਲੈ ਕੇ ਚਮੜੀ ਸਾਫ਼ ਹੋਣ ਤੱਕ ਸੁਰੱਖਿਅਤ ਸਹਾਇਤਾ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily (Children: 2 tablets in lukewarm water)',
      hi: '४ गोलियां दिन में ३–४ बार (बच्चे: २ गोलियां गुनगुने पानी में घोलकर)',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ (ਬੱਚੇ: ੨ ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ)',
    },
  },
  {
    number: 15,
    code: 'BC 15',
    categories: ['women_child'],
    salts: ['calc-phos', 'ferr-phos', 'kali-phos', 'kali-sulph', 'mag-phos'],
    accentHex: '#DB2777',
    softHex: '#FCE7F3',
    borderClass: 'border-pink-500/35 hover:border-pink-500/70',
    badgeClass: 'bg-pink-500/15 border border-pink-500/35 text-pink-900 dark:text-pink-200',
    title: {
      en: 'Menstruation Troubles',
      hi: 'मासिक धर्म विकार व अनियमितता',
      pa: 'ਮਾਹਵਾਰੀ ਦੇ ਵਿਕਾਰ ਤੇ ਬੇਨਿਯਮੀ',
    },
    svgCaption: {
      en: 'Cycle Balance',
      hi: 'मासिक चक्र संतुलन',
      pa: 'ਮਾਹਵਾਰੀ ਚੱਕਰ ਸੰਤੁਲਨ',
    },
    symptoms: {
      en: [
        'Irregular, painful, scanty, or overly profuse monthly cycles',
        'Backache, pelvic cramps, and fatigue around monthly periods',
      ],
      hi: [
        'अनियमित, कम या अधिक रक्तस्राव तथा मासिक धर्म के दौरान कष्ट',
        'कमर दर्द, पेट के निचले हिस्से में ऐंठन और शारीरिक थकावट',
      ],
      pa: [
        'ਮਾਹਵਾਰੀ ਦਾ ਸਮੇਂ ਸਿਰ ਨਾ ਆਉਣਾ, ਘੱਟ ਜਾਂ ਵੱਧ ਵਗਣਾ ਅਤੇ ਦਰਦ',
        'ਲੱਕ ਦਰਦ, ਹੇਠਲੇ ਪੇਟ ਵਿੱਚ ਮਰੋੜ ਅਤੇ ਕਮਜ਼ੋਰੀ ਮਹਿਸੂਸ ਹੋਣੀ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily',
      hi: '४ गोलियां दिन में ३–४ बार',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ',
    },
  },
  {
    number: 16,
    code: 'BC 16',
    categories: ['fever_pain', 'skin_general'],
    salts: ['calc-phos', 'ferr-phos', 'kali-phos', 'mag-phos', 'nat-mur'],
    accentHex: '#4F46E5',
    softHex: '#E0E7FF',
    borderClass: 'border-indigo-500/35 hover:border-indigo-500/70',
    badgeClass: 'bg-indigo-500/15 border border-indigo-500/35 text-indigo-900 dark:text-indigo-200',
    title: {
      en: 'Nervous Exhaustion',
      hi: 'स्नायु दुर्बलता व थकान',
      pa: 'ਨਸਾਂ ਦੀ ਕਮਜ਼ੋਰੀ ਤੇ ਥਕਾਵਟ',
    },
    svgCaption: {
      en: 'Brain & Nerves',
      hi: 'मस्तिष्क व स्नायु',
      pa: 'ਦਿਮਾਗ਼ ਤੇ ਨਸਾਂ',
    },
    symptoms: {
      en: [
        'Mental strain, restlessness, disturbed sleep, and nervous fatigue',
        'Loss of focus, trembling weakness, and emotional overwork',
      ],
      hi: [
        'मानसिक थकान, बेचैनी, अधूरी नींद तथा स्नायु तंत्र की कमज़ोरी',
        'एकाग्रता में कमी, हल्की कंपकंपी और अधिक परिश्रम के बाद थकावट',
      ],
      pa: [
        'ਦਿਮਾਗੀ ਥਕਾਵਟ, ਬੇਚੈਨੀ, ਨੀਂਦ ਦੀ ਘਾਟ ਅਤੇ ਨਸਾਂ ਦੀ ਕਮਜ਼ੋਰੀ',
        'ਧਿਆਨ ਭਟਕਣਾ, ਹੱਥਾਂ-ਪੈਰਾਂ ਵਿੱਚ ਕੰਬਣੀ ਅਤੇ ਜ਼ਿਆਦਾ ਕੰਮ ਕਾਰਨ ਥੱਕਣਾ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily',
      hi: '४ गोलियां दिन में ३–४ बार',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ',
    },
  },
  {
    number: 17,
    code: 'BC 17',
    categories: ['digestive'],
    salts: ['calc-fluor', 'ferr-phos', 'kali-mur', 'kali-phos'],
    accentHex: '#B45309',
    softHex: '#FEF3C7',
    borderClass: 'border-amber-500/35 hover:border-amber-500/70',
    badgeClass: 'bg-amber-500/15 border border-amber-500/35 text-amber-900 dark:text-amber-200',
    title: {
      en: 'Piles',
      hi: 'बवासीर (मस्से व रक्तस्राव)',
      pa: 'ਬਵਾਸੀਰ (ਮੱਸੇ ਅਤੇ ਖੂਨ)',
    },
    svgCaption: {
      en: 'Vein Relief',
      hi: 'शिरा व मस्सा शांति',
      pa: 'ਨਾੜਾਂ ਤੇ ਮੱਸਿਆਂ ਤੋਂ ਰਾਹਤ',
    },
    symptoms: {
      en: [
        'Bleeding or blind hemorrhoids with piercing pain and soreness',
        'Anal itching, venous engorgement, and discomfort after stool',
      ],
      hi: [
        'खूनी या बादी बवासीर के मस्से, चुभन वाला दर्द और सूजन',
        'मल त्याग के बाद जलन, खुजली तथा निचले हिस्से में भारीपन',
      ],
      pa: [
        'ਖੂਨੀ ਜਾਂ ਬਾਦੀ ਬਵਾਸੀਰ ਦੇ ਮੱਸੇ, ਚੋਭ ਵਾਲਾ ਦਰਦ ਅਤੇ ਸੋਜ',
        'ਟੱਟੀ ਤੋਂ ਬਾਅਦ ਜਲਣ, ਖੁਜਲੀ ਅਤੇ ਹੇਠਲੇ ਹਿੱਸੇ ਵਿੱਚ ਭਾਰ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily',
      hi: '४ गोलियां दिन में ३–४ बार',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ',
    },
  },
  {
    number: 18,
    code: 'BC 18',
    categories: ['skin_general', 'digestive'],
    salts: ['calc-fluor', 'calc-sulph', 'silicea'],
    accentHex: '#CA8A04',
    softHex: '#FEF9C3',
    borderClass: 'border-yellow-500/40 hover:border-yellow-500/75',
    badgeClass: 'bg-yellow-500/18 border border-yellow-500/40 text-yellow-900 dark:text-yellow-200',
    title: {
      en: 'Pyorrhea',
      hi: 'पायरिया व मसूड़ों के रोग',
      pa: 'ਪਾਇਰੀਆ ਅਤੇ ਮਸੂੜਿਆਂ ਦੇ ਰੋਗ',
    },
    svgCaption: {
      en: 'Tooth & Gums',
      hi: 'दांत व मसूड़े',
      pa: 'ਦੰਦ ਤੇ ਮਸੂੜੇ',
    },
    symptoms: {
      en: [
        'Spongy, bleeding gums with pus pockets and foul breath',
        'Loose teeth and sensitive gum margins prone to infection',
      ],
      hi: [
        'मसूड़ों से मवाद व खून आना, सूजन तथा मुंह से दुर्गंध आना',
        'दांतों का ढीला पड़ना और मसूड़ों की जड़ों में बार-बार संक्रमण',
      ],
      pa: [
        'ਮਸੂੜਿਆਂ ਵਿੱਚੋਂ ਪੀਕ ਤੇ ਖੂਨ ਆਉਣਾ, ਸੋਜ ਅਤੇ ਮੂੰਹ ਚੋਂ ਬਦਬੂ',
        'ਦੰਦਾਂ ਦਾ ਹਿੱਲਣਾ ਅਤੇ ਮਸੂੜਿਆਂ ਦੀਆਂ ਜੜ੍ਹਾਂ ਵਿੱਚ ਕਮਜ਼ੋਰੀ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily',
      hi: '४ गोलियां दिन में ३–४ बार',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ',
    },
  },
  {
    number: 19,
    code: 'BC 19',
    categories: ['fever_pain', 'skin_general'],
    salts: ['ferr-phos', 'kali-sulph', 'mag-phos', 'nat-sulph'],
    accentHex: '#EA580C',
    softHex: '#FFEDD5',
    borderClass: 'border-orange-500/35 hover:border-orange-500/70',
    badgeClass: 'bg-orange-500/15 border border-orange-500/35 text-orange-900 dark:text-orange-200',
    title: {
      en: 'Rheumatism & Joint Pain',
      hi: 'गठिया व जोड़ों का दर्द',
      pa: 'ਗਠੀਆ ਅਤੇ ਜੋੜਾਂ ਦਾ ਦਰਦ',
    },
    svgCaption: {
      en: 'Joint Mobility',
      hi: 'जोड़ों की गतिशीलता',
      pa: 'ਜੋੜਾਂ ਦੀ ਲਚਕ ਤੇ ਚਾਲ',
    },
    symptoms: {
      en: [
        'Shifting joint pains, stiffness in knees, shoulders, or back',
        'Pain aggravated by damp rainy weather or early morning rest',
      ],
      hi: [
        'घुटनों, कंधों व कमर के जोड़ों में स्थान बदलने वाला दर्द व जकड़न',
        'बरसात, सीलन या सुबह उठते समय जोड़ों में अकड़न व सूजन',
      ],
      pa: [
        'ਗੋਡਿਆਂ, ਮੋਢਿਆਂ ਤੇ ਲੱਕ ਦੇ ਜੋੜਾਂ ਵਿੱਚ ਥਾਂ ਬਦਲਣ ਵਾਲਾ ਦਰਦ ਤੇ ਅਕੜਨ',
        'ਮੀਂਹ, ਸਿੱਲ੍ਹ ਜਾਂ ਸਵੇਰੇ ਉੱਠਣ ਵੇਲੇ ਜੋੜਾਂ ਵਿੱਚ ਦਰਦ ਵਧਣਾ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily in lukewarm water',
      hi: '४ गोलियां दिन में ३–४ बार गुनगुने पानी के साथ',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ ਕੋਸੇ ਪਾਣੀ ਨਾਲ',
    },
  },
  {
    number: 20,
    code: 'BC 20',
    categories: ['skin_general'],
    salts: ['calc-fluor', 'calc-sulph', 'kali-sulph', 'nat-mur', 'nat-sulph'],
    accentHex: '#059669',
    softHex: '#D1FAE5',
    borderClass: 'border-emerald-500/35 hover:border-emerald-500/70',
    badgeClass: 'bg-emerald-500/15 border border-emerald-500/35 text-emerald-900 dark:text-emerald-200',
    title: {
      en: 'Skin Diseases',
      hi: 'चर्म रोग, खुजली व दाद',
      pa: 'ਚਮੜੀ ਦੇ ਰੋਗ, ਖੁਜਲੀ ਤੇ ਦਾਦ',
    },
    svgCaption: {
      en: 'Healthy Skin Layer',
      hi: 'स्वस्थ त्वचा परत',
      pa: 'ਤੰਦਰੁਸਤ ਚਮੜੀ ਦੀ ਪਰਤ',
    },
    symptoms: {
      en: [
        'Eczema, cracks, scurfs, pimples, and itchy skin eruptions',
        'Supports blood purification and clear skin cell renewal',
      ],
      hi: [
        'दाद, खाज-खुजली, फोड़े-फुंसी, सूखी पपड़ी व त्वचा में दरारें',
        'रक्त शुद्धि तथा स्वस्थ नई त्वचा निर्माण में सहायक',
      ],
      pa: [
        'ਦਾਦ, ਖੁਜਲੀ, ਫੋੜੇ-ਫਿੰਸੀਆਂ, ਸਿੱਕਰੀ ਅਤੇ ਚਮੜੀ ਦੀਆਂ ਤਰੇੜਾਂ',
        'ਖੂਨ ਦੀ ਸਫ਼ਾਈ ਅਤੇ ਨਵੀਂ ਸਾਫ਼ ਚਮੜੀ ਬਣਾਉਣ ਵਿੱਚ ਸਹਾਇਕ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily',
      hi: '४ गोलियां दिन में ३–४ बार',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ',
    },
  },
  {
    number: 21,
    code: 'BC 21',
    categories: ['women_child'],
    salts: ['calc-phos', 'ferr-phos'],
    accentHex: '#0891B2',
    softHex: '#CFFAFE',
    borderClass: 'border-cyan-500/35 hover:border-cyan-500/70',
    badgeClass: 'bg-cyan-500/15 border border-cyan-500/35 text-cyan-900 dark:text-cyan-200',
    title: {
      en: 'Teething Troubles',
      hi: 'बच्चों के दांत निकलना',
      pa: 'ਬੱਚਿਆਂ ਦੇ ਦੰਦ ਨਿਕਲਣ ਦੀ ਤਕਲੀਫ਼',
    },
    svgCaption: {
      en: 'Baby Tooth Spark',
      hi: 'शिशु दंत विकास',
      pa: 'ਬਾਲ ਦੰਦ ਵਿਕਾਸ',
    },
    symptoms: {
      en: [
        'Crying, drooling, swollen gums, and mild fever during teething',
        'Promotes strong baby teeth and calm digestive balance',
      ],
      hi: [
        'दांत निकलते समय शिशु का रोना, लार टपकना, मसूड़ों में सूजन व हल्का ज्वर',
        'मज़बूत दांतों के सहज विकास तथा पाचन संतुलन में सहायक',
      ],
      pa: [
        'ਦੰਦ ਨਿਕਲਣ ਵੇਲੇ ਬੱਚੇ ਦਾ ਰੋਣਾ, ਰਾਲਾਂ ਵਗਣਾ, ਮਸੂੜੇ ਸੁੱਜਣਾ ਤੇ ਹਲਕਾ ਬੁਖਾਰ',
        'ਮਜ਼ਬੂਤ ਦੰਦਾਂ ਦੇ ਸਹਿਜ ਵਾਧੇ ਅਤੇ ਹਾਜ਼ਮੇ ਵਿੱਚ ਸਹਾਇਕ',
      ],
    },
    dosage: {
      en: 'Infants: 1–2 tablets dissolved in a spoon of lukewarm water 3–4 times daily',
      hi: 'शिशु: १–२ गोलियां चम्मच भर गुनगुने पानी में घोलकर दिन में ३–४ बार',
      pa: 'ਸ਼ਿਸ਼ੂ: ੧–੨ ਗੋਲੀਆਂ ਚਮਚ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ',
    },
  },
  {
    number: 22,
    code: 'BC 22',
    categories: ['respiratory', 'skin_general'],
    salts: ['calc-phos', 'ferr-phos', 'kali-mur', 'silicea'],
    accentHex: '#475569',
    softHex: '#F1F5F9',
    borderClass: 'border-slate-400/45 hover:border-slate-500/70',
    badgeClass: 'bg-slate-500/15 border border-slate-500/35 text-slate-900 dark:text-slate-200',
    title: {
      en: 'Scrofula & Glandular Swelling',
      hi: 'गले व लसीका की गांठें',
      pa: 'ਗਲੇ ਅਤੇ ਗਿਲਟੀਆਂ ਦੀ ਸੋਜ',
    },
    svgCaption: {
      en: 'Lymph Nodes',
      hi: 'लसीका ग्रंथियां',
      pa: 'ਲਿੰਫ ਗਿਲਟੀਆਂ',
    },
    symptoms: {
      en: [
        'Swollen, hardened lymph glands along neck, jaw, or ear line',
        'Supports gentle resolution of discharging or dry glandular lumps',
      ],
      hi: [
        'गर्दन, जबड़े या कान के नीचे सूजी व कठोर लसीका ग्रंथियों की गांठें',
        'सूखी अथवा स्राव वाली ग्रंथि सूजन को धीरे-धीरे शांत करने में सहायक',
      ],
      pa: [
        'ਗਰਦਨ, ਜਬਾੜੇ ਜਾਂ ਕੰਨ ਕੋਲ ਸੁੱਜੀਆਂ ਤੇ ਸਖ਼ਤ ਗਿਲਟੀਆਂ',
        'ਸੁੱਕੀਆਂ ਜਾਂ ਵਗਣ ਵਾਲੀਆਂ ਗਿਲਟੀਆਂ ਦੀ ਸੋਜ ਨੂੰ ਹੌਲੀ-ਹੌਲੀ ਠੀਕ ਕਰਨ ਵਿੱਚ ਸਹਾਇਕ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily',
      hi: '४ गोलियां दिन में ३–४ बार',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ',
    },
  },
  {
    number: 23,
    code: 'BC 23',
    categories: ['fever_pain'],
    salts: ['calc-fluor', 'ferr-phos', 'kali-mur', 'kali-phos', 'mag-phos'],
    accentHex: '#7C3AED',
    softHex: '#EDE9FE',
    borderClass: 'border-violet-500/35 hover:border-violet-500/70',
    badgeClass: 'bg-violet-500/15 border border-violet-500/35 text-violet-900 dark:text-violet-200',
    title: {
      en: 'Toothache',
      hi: 'दांत दर्द व मसूड़ों की टीस',
      pa: 'ਦੰਦ ਦਰਦ ਅਤੇ ਜਾੜ੍ਹ ਦੀ ਚੋਭ',
    },
    svgCaption: {
      en: 'Tooth Calm',
      hi: 'दंत दर्द शांति',
      pa: 'ਦੰਦ ਦਰਦ ਸ਼ਾਂਤੀ',
    },
    symptoms: {
      en: [
        'Sharp, throbbing toothache sensitive to hot or cold liquids',
        'Calms inflamed dental nerves and swollen cheek tenderness',
      ],
      hi: [
        'ठंडा या गर्म लगने से होने वाला तेज़, धड़कता हुआ दांत दर्द',
        'दंत नसों की सूजन व गाल की सूजन को शांत करने में सहायक',
      ],
      pa: [
        'ਠੰਢਾ ਜਾਂ ਗਰਮ ਲੱਗਣ ਨਾਲ ਉੱਠਣ ਵਾਲਾ ਤੇਜ਼ ਧੜਕਦਾ ਦੰਦ ਦਰਦ',
        'ਦੰਦਾਂ ਦੀਆਂ ਨਸਾਂ ਦੀ ਸੋਜ ਅਤੇ ਗੱਲ੍ਹ ਦੀ ਸੁੱਜਣ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily (Acute ache: dissolve in warm water)',
      hi: '४ गोलियां दिन में ३–४ बार (तेज़ दर्द में गुनगुने पानी में घोलकर)',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ (ਤੇਜ਼ ਦਰਦ ਵਿੱਚ ਕੋਸੇ ਪਾਣੀ ਨਾਲ)',
    },
  },
  {
    number: 24,
    code: 'BC 24',
    categories: ['skin_general'],
    salts: ['calc-phos', 'ferr-phos', 'kali-phos', 'mag-phos', 'nat-phos'],
    accentHex: '#0284C7',
    softHex: '#E0F2FE',
    borderClass: 'border-sky-500/35 hover:border-sky-500/70',
    badgeClass: 'bg-sky-500/15 border border-sky-500/35 text-sky-900 dark:text-sky-200',
    title: {
      en: 'Nerve & Brain Tonic',
      hi: 'मस्तिष्क व शारीरिक शक्तिवर्धक',
      pa: 'ਦਿਮਾਗ਼ ਅਤੇ ਸਰੀਰਕ ਤਾਕਤਵਰ ਯੋਗ',
    },
    svgCaption: {
      en: 'Vitality Spark',
      hi: 'ऊर्जा एवं ओज',
      pa: 'ਤਾਕਤ ਤੇ ਚਮਕ',
    },
    symptoms: {
      en: [
        'Daily restorative mineral tonic for students, elders, and recovery',
        'Boosts cellular stamina, mental clarity, and nerve nutrition',
      ],
      hi: [
        'विद्यार्थियों, बुज़ुर्गों व थकान से उबरने वालों हेतु दैनिक शक्तिवर्धक योग',
        'कोशिकीय ऊर्जा, मानसिक स्पष्टता व स्नायु पोषण बढ़ाने में सहायक',
      ],
      pa: [
        'ਵਿਦਿਆਰਥੀਆਂ, ਬਜ਼ੁਰਗਾਂ ਅਤੇ ਕਮਜ਼ੋਰੀ ਤੋਂ ਉੱਭਰਨ ਵਾਲਿਆਂ ਲਈ ਰੋਜ਼ਾਨਾ ਤਾਕਤਵਰ ਯੋਗ',
        'ਸੈੱਲਾਂ ਦੀ ਤਾਕਤ, ਦਿਮਾਗੀ ਫੁਰਤੀ ਅਤੇ ਨਸਾਂ ਨੂੰ ਮਜ਼ਬੂਤ ਬਣਾਉਂਦਾ ਹੈ',
      ],
    },
    dosage: {
      en: '4 tablets 3 times daily (Children: 2 tablets 3 times daily)',
      hi: '४ गोलियां दिन में ३ बार (बच्चे: २ गोलियां दिन में ३ बार)',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩ ਵਾਰ (ਬੱਚੇ: ੨ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩ ਵਾਰ)',
    },
  },
  {
    number: 25,
    code: 'BC 25',
    categories: ['digestive'],
    salts: ['nat-phos', 'nat-sulph', 'silicea'],
    accentHex: '#65A30D',
    softHex: '#ECFCCB',
    borderClass: 'border-lime-500/40 hover:border-lime-500/70',
    badgeClass: 'bg-lime-500/18 border border-lime-500/40 text-lime-900 dark:text-lime-200',
    title: {
      en: 'Acidity, Flatulence & Indigestion',
      hi: 'गैस, अम्लता व अपच',
      pa: 'ਗੈਸ, ਤੇਜ਼ਾਬ ਅਤੇ ਬਦਹਜ਼ਮੀ',
    },
    svgCaption: {
      en: 'Stomach pH Balance',
      hi: 'आमाशय व अम्ल संतुलन',
      pa: 'ਮਿਹਦਾ ਤੇ ਤੇਜ਼ਾਬ ਸੰਤੁਲਨ',
    },
    symptoms: {
      en: [
        'Sour belching, heartburn, gastric acidity, and bloated abdomen',
        'Heaviness after meals with sluggish liver bile and flatulence',
      ],
      hi: [
        'खट्टी डकारें, सीने में जलन, पेट में गैस और अम्लता की अधिकता',
        'भोजन के बाद पेट भारी होना, अपच तथा पित्ताशय की सुस्ती',
      ],
      pa: [
        'ਖੱਟੇ ਡਕਾਰ, ਛਾਤੀ ਵਿੱਚ ਸੜਨ, ਪੇਟ ਵਿੱਚ ਗੈਸ ਅਤੇ ਤੇਜ਼ਾਬ ਵਧਣਾ',
        'ਖਾਣੇ ਤੋਂ ਬਾਅਦ ਪੇਟ ਭਾਰੀ ਰਹਿਣਾ, ਬਦਹਜ਼ਮੀ ਅਤੇ ਅਫ਼ਾਰਾ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily after meals with lukewarm water',
      hi: '४ गोलियां दिन में ३–४ बार भोजन के बाद गुनगुने पानी से',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ ਖਾਣੇ ਤੋਂ ਬਾਅਦ ਕੋਸੇ ਪਾਣੀ ਨਾਲ',
    },
  },
  {
    number: 26,
    code: 'BC 26',
    categories: ['women_child'],
    salts: ['calc-fluor', 'calc-phos', 'kali-phos', 'mag-phos'],
    accentHex: '#0D9488',
    softHex: '#CCFBF1',
    borderClass: 'border-teal-500/35 hover:border-teal-500/70',
    badgeClass: 'bg-teal-500/15 border border-teal-500/35 text-teal-900 dark:text-teal-200',
    title: {
      en: 'Easy Parturition',
      hi: 'सुखद प्रसव सहायक',
      pa: 'ਸੁਖਦਾਈ ਜਣੇਪੇ ਲਈ ਸਹਾਇਕ',
    },
    svgCaption: {
      en: 'Motherhood Care',
      hi: 'मातृत्व देखभाल',
      pa: 'ਮਾਂ ਦੀ ਸਿਹਤ ਸੰਭਾਲ',
    },
    symptoms: {
      en: [
        'Supports pelvic tissue elasticity, uterine strength, and calm nerves',
        'Use strictly under qualified prenatal/practitioner supervision',
      ],
      hi: [
        'प्रसव पूर्व श्रोणि ऊतकों के लचीलेपन, गर्भाशय बल व स्नायु शांति में सहायक',
        'गर्भावस्था में केवल योग्य चिकित्सक के परामर्श अनुसार ही उपयोग करें',
      ],
      pa: [
        'ਜਣੇਪੇ ਤੋਂ ਪਹਿਲਾਂ ਸਰੀਰਕ ਲਚਕਤਾ, ਤਾਕਤ ਅਤੇ ਮਨ ਦੀ ਸ਼ਾਂਤੀ ਵਿੱਚ ਸਹਾਇਕ',
        'ਗਰਭ ਅਵਸਥਾ ਦੌਰਾਨ ਕੇਵਲ ਯੋਗ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਨਾਲ ਹੀ ਵਰਤੋਂ ਕਰੋ',
      ],
    },
    dosage: {
      en: '4 tablets 2–3 times daily under practitioner supervision',
      hi: 'चिकित्सक के मार्गदर्शन में ४ गोलियां दिन में २–३ बार',
      pa: 'ਡਾਕਟਰੀ ਨਿਗਰਾਨੀ ਹੇਠ ੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੨–੩ ਵਾਰ',
    },
  },
  {
    number: 27,
    code: 'BC 27',
    categories: ['skin_general'],
    salts: ['calc-phos', 'kali-phos', 'nat-mur'],
    accentHex: '#E11D48',
    softHex: '#FFE4E6',
    borderClass: 'border-rose-500/35 hover:border-rose-500/70',
    badgeClass: 'bg-rose-500/15 border border-rose-500/35 text-rose-900 dark:text-rose-200',
    title: {
      en: 'Lack of Vitality & Weakness',
      hi: 'शारीरिक कमज़ोरी व शिथिलता',
      pa: 'ਸਰੀਰਕ ਕਮਜ਼ੋਰੀ ਅਤੇ ਢਿੱਲਾਪਣ',
    },
    svgCaption: {
      en: 'Energy Shield',
      hi: 'शक्ति सुरक्षा कवच',
      pa: 'ਤਾਕਤ ਸੁਰੱਖਿਆ ਢਾਲ',
    },
    symptoms: {
      en: [
        'General debility, loss of stamina, premature fatigue, and low vigor',
        'Restores tissue nutrition and steady vitality naturally',
      ],
      hi: [
        'सामान्य शारीरिक दुर्बलता, जल्दी थकान लगना व कार्यक्षमता में कमी',
        'कोशिकीय पोषण बढ़ाकर प्राकृतिक स्फूर्ति और ऊर्जा लौटाने में सहायक',
      ],
      pa: [
        'ਆਮ ਸਰੀਰਕ ਕਮਜ਼ੋਰੀ, ਜਲਦੀ ਥੱਕ ਜਾਣਾ ਅਤੇ ਤਾਕਤ ਦੀ ਘਾਟ',
        'ਸੈੱਲਾਂ ਦੀ ਖੁਰਾਕ ਪੂਰੀ ਕਰਕੇ ਕੁਦਰਤੀ ਜੋਸ਼ ਤੇ ਊਰਜਾ ਵਧਾਉਂਦਾ ਹੈ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily',
      hi: '४ गोलियां दिन में ३–४ बार',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ',
    },
  },
  {
    number: 28,
    code: 'BC 28',
    categories: ['skin_general'],
    salts: [
      'calc-fluor',
      'calc-phos',
      'calc-sulph',
      'ferr-phos',
      'kali-mur',
      'kali-phos',
      'kali-sulph',
      'mag-phos',
      'nat-mur',
      'nat-phos',
      'nat-sulph',
      'silicea',
    ],
    accentHex: '#D97706',
    softHex: '#FEF3C7',
    borderClass: 'border-amber-500/50 hover:border-amber-600',
    badgeClass: 'bg-amber-500/20 border border-amber-500/45 text-amber-900 dark:text-amber-200',
    title: {
      en: 'General Tonic — All 12 Salts',
      hi: 'संपूर्ण शारीरिक टॉनिक (सभी १२ लवण)',
      pa: 'ਸੰਪੂਰਨ ਸਰੀਰਕ ਤਾਕਤਵਰ ਯੋਗ (ਸਾਰੇ ੧੨ ਲੂਣ)',
    },
    svgCaption: {
      en: '12-Star Wellness Emblem',
      hi: '१२-नक्षत्र संपूर्ण स्वास्थ्य चिह्न',
      pa: '੧੨-ਤਾਰਾ ਸੰਪੂਰਨ ਸਿਹਤ ਚਿੰਨ੍ਹ',
    },
    symptoms: {
      en: [
        'All 12 Schüssler Tissue Salts combined for complete cellular wellness',
        'Replenishes vital minerals in weakness, convalescence, and low immunity',
      ],
      hi: [
        'डॉ. शूस्लर के सभी १२ ऊतक लवणों का अद्वितीय संपूर्ण स्वास्थ्य संगम',
        'दुर्बलता, बीमारी से उबरने व रोग-प्रतिरोधक शक्ति बढ़ाने हेतु उत्तम पोषक योग',
      ],
      pa: [
        'ਡਾ. ਸ਼ੂਸਲਰ ਦੇ ਸਾਰੇ ੧੨ ਟਿਸ਼ੂ ਲੂਣਾਂ ਦਾ ਮੁਕੰਮਲ ਸਿਹਤਮੰਦ ਸੁਮੇਲ',
        'ਕਮਜ਼ੋਰੀ, ਬੀਮਾਰੀ ਤੋਂ ਬਾਅਦ ਦੀ ਤੰਦਰੁਸਤੀ ਅਤੇ ਰੋਗ-ਰੱਖਿਆ ਵਧਾਉਣ ਲਈ ਉੱਤਮ',
      ],
    },
    dosage: {
      en: '4 tablets 3–4 times daily (Children: 2 tablets 3 times daily)',
      hi: '४ गोलियां दिन में ३–४ बार (बच्चे: २ गोलियां दिन में ३ बार)',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ (ਬੱਚੇ: ੨ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩ ਵਾਰ)',
    },
  },
];

const BcOrganSvgIcon: React.FC<{ bcNumber: number; accent: string; soft: string }> = ({
  bcNumber,
  accent,
  soft,
}) => {
  switch (bcNumber) {
    case 1: // Red Blood Drops
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path d="M27 16 C27 16, 37 28, 37 35 A10 10 0 1 1 17 35 C17 28, 27 16, 27 16 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" />
          <path d="M43 26 C43 26, 49 33, 49 38 A6 6 0 1 1 37 38 C37 33, 43 26, 43 26 Z" fill={accent} />
        </svg>
      );
    case 2: // Lungs & Breath
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path d="M32 14 V28 M32 28 L25 33 M32 28 L39 33" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M25 26 C16 29, 15 44, 23 47 C27 48, 29 43, 29 35 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
          <path d="M39 26 C48 29, 49 44, 41 47 C37 48, 35 43, 35 35 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
        </svg>
      );
    case 3: // Stomach Wave
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path d="M28 16 C28 22, 19 25, 20 37 C21 46, 36 47, 42 40 C46 34, 43 25, 36 26 C32 27, 32 21, 33 16" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M23 36 Q28 31, 33 36 T41 36" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 4: // Digestive Tract
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path d="M22 19 H42 C46 19, 46 27, 40 27 H24 C18 27, 18 35, 24 35 H40 C46 35, 46 43, 38 43 H26 V49" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22 19 H42 C46 19, 46 27, 40 27 H24 C18 27, 18 35, 24 35 H40 C46 35, 46 43, 38 43 H26 V49" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 5: // Nose & Sinus
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path d="M32 16 V34 C32 39, 25 40, 23 36 M32 34 C32 39, 39 40, 41 36" fill="none" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="24" cy="24" r="4" fill="#FFFFFF" stroke={accent} strokeWidth="1.8" />
          <circle cx="40" cy="24" r="4" fill="#FFFFFF" stroke={accent} strokeWidth="1.8" />
          <path d="M26 45 C26 45, 29 48, 29 50 A3 3 0 1 1 23 50 C23 48, 26 45, 26 45 Z" fill={accent} />
          <path d="M38 45 C38 45, 41 48, 41 50 A3 3 0 1 1 35 50 C35 48, 38 45, 38 45 Z" fill={accent} />
        </svg>
      );
    case 6: // Throat & Chest
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <rect x="27" y="15" width="10" height="16" rx="4" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
          <path d="M18 36 C24 31, 40 31, 46 36 L44 47 C36 49, 28 49, 20 47 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M26 40 Q32 44, 38 40" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 7: // Pancreas & Balance
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path d="M17 37 C21 26, 36 22, 47 26 C49 27, 48 33, 41 35 C34 37, 25 43, 19 41 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="21" y1="47" x2="43" y2="47" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="32" cy="47" r="3" fill={accent} />
        </svg>
      );
    case 8: // Intestine Calm
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <rect x="19" y="20" width="26" height="24" rx="8" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" />
          <path d="M24 28 Q28 24, 32 28 T40 28 M24 36 Q28 32, 32 36 T40 36" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 9: // Gut Shield
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path d="M32 15 L46 21 V32 C46 41, 39 48, 32 51 C25 48, 18 41, 18 32 V21 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M26 33 L30 37 L39 28" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 10: // Throat Glands
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path d="M23 17 V45 M41 17 V45" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="26" cy="31" rx="5.5" ry="7.5" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" />
          <ellipse cx="38" cy="31" rx="5.5" ry="7.5" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" />
        </svg>
      );
    case 11: // Thermometer & Shield
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path d="M29 17 A3 3 0 0 1 35 17 V35 A7 7 0 1 1 29 35 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" />
          <circle cx="32" cy="41" r="4" fill={accent} />
          <line x1="32" y1="26" x2="32" y2="39" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 12: // Head & Nerve Calm
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <circle cx="32" cy="30" r="13" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" />
          <path d="M23 30 Q27 25, 32 30 T41 30" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M27 45 H37" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 13: // Female Wellness Lotus
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path d="M32 16 C37 24, 37 35, 32 42 C27 35, 27 24, 32 16 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
          <path d="M32 42 C22 40, 17 31, 20 24 C26 26, 30 33, 32 42 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
          <path d="M32 42 C42 40, 47 31, 44 24 C38 26, 34 33, 32 42 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
          <path d="M21 46 H43" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 14: // Skin & Fever Care
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <rect x="18" y="21" width="28" height="22" rx="7" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" />
          <circle cx="26" cy="29" r="2.2" fill={accent} />
          <circle cx="35" cy="27" r="2" fill={accent} />
          <circle cx="38" cy="35" r="2.2" fill={accent} />
          <circle cx="28" cy="36" r="1.8" fill={accent} />
        </svg>
      );
    case 15: // Cycle Balance
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <circle cx="32" cy="32" r="14" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" strokeDasharray="6 3" />
          <circle cx="32" cy="18" r="3" fill={accent} />
          <circle cx="46" cy="32" r="3" fill={accent} />
          <circle cx="32" cy="46" r="3" fill={accent} />
          <circle cx="18" cy="32" r="3" fill={accent} />
        </svg>
      );
    case 16: // Brain & Nerves
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path d="M23 22 C17 24, 17 38, 24 41 C26 46, 32 45, 32 41 V21 C29 18, 25 19, 23 22 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
          <path d="M41 22 C47 24, 47 38, 40 41 C38 46, 32 45, 32 41 V21 C35 18, 39 19, 41 22 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
          <path d="M25 32 H39" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 17: // Vein Relief
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path d="M21 47 C24 35, 30 35, 32 28 C34 21, 40 21, 43 17" fill="none" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M21 47 C24 35, 30 35, 32 28 C34 21, 40 21, 43 17" fill="none" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="32" cy="32" r="5" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
        </svg>
      );
    case 18: // Tooth & Gums
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path d="M23 21 C23 17, 30 17, 32 20 C34 17, 41 17, 41 21 C41 31, 38 44, 35 44 C33 44, 33 36, 32 36 C31 36, 31 44, 29 44 C26 44, 23 31, 23 21 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" />
          <path d="M18 35 Q32 41, 46 35" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 19: // Joint Mobility
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path d="M23 17 V27 C23 30, 41 30, 41 27 V17" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="32" cy="32" r="4.5" fill={accent} />
          <path d="M23 47 V37 C23 34, 41 34, 41 37 V47" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 20: // Healthy Skin Layer
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <rect x="16" y="21" width="32" height="7" rx="3.5" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
          <rect x="16" y="31" width="32" height="7" rx="3.5" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
          <rect x="16" y="41" width="32" height="7" rx="3.5" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
        </svg>
      );
    case 21: // Baby Tooth Spark
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path d="M24 26 C24 22, 30 22, 32 25 C34 22, 40 22, 40 26 C40 35, 37 45, 35 45 C33 45, 33 38, 32 38 C31 38, 31 45, 29 45 C27 45, 24 35, 24 26 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" />
          <path d="M32 14 V19 M24 16 L26 20 M40 16 L38 20" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 22: // Lymph Nodes
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path d="M32 16 V48 M32 28 L22 22 M32 35 L42 29 M32 41 L23 45" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="22" cy="22" r="4.5" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
          <circle cx="42" cy="29" r="4.5" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
          <circle cx="23" cy="45" r="4.5" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
        </svg>
      );
    case 23: // Tooth Calm
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path d="M23 22 C23 18, 30 18, 32 21 C34 18, 41 18, 41 22 C41 32, 38 45, 35 45 C33 45, 33 37, 32 37 C31 37, 31 45, 29 45 C26 45, 23 32, 23 22 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" />
          <path d="M27 29 L30.5 32.5 L37 25.5" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 24: // Vitality Spark
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <polygon points="32,14 36,27 49,32 36,37 32,50 28,37 15,32 28,27" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="32" cy="32" r="3.5" fill={accent} />
        </svg>
      );
    case 25: // Stomach pH Balance
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path d="M27 17 C27 23, 19 26, 20 37 C21 46, 36 47, 42 40 C46 35, 43 26, 36 27 C32 27, 32 21, 33 17" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="25" y1="36" x2="39" y2="36" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="32" cy="36" r="2.5" fill={accent} />
        </svg>
      );
    case 26: // Motherhood Care
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path d="M32 47 C21 39, 17 32, 17 26 A7 7 0 0 1 32 24 A7 7 0 0 1 47 26 C47 32, 43 39, 32 47 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="32" cy="32" r="4.5" fill={soft} stroke={accent} strokeWidth="1.8" />
        </svg>
      );
    case 27: // Energy Shield
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path d="M32 15 L46 21 V32 C46 41, 39 48, 32 51 C25 48, 18 41, 18 32 V21 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M34 22 L27 33 H33 L30 43" fill="none" stroke={accent} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 28: // 12-Star Wellness Emblem
    default:
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2.2" />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const cx = 32 + Math.cos(angle) * 20;
            const cy = 32 + Math.sin(angle) * 20;
            return <circle key={i} cx={cx} cy={cy} r="2.1" fill={accent} />;
          })}
          <circle cx="32" cy="32" r="11" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" />
          <text x="32" y="36" textAnchor="middle" fontSize="11" fontWeight="800" fill={accent}>
            12
          </text>
        </svg>
      );
  }
};

export const VaultStudyChapter04: React.FC<VaultStudyChapter04Props> = ({
  lang,
  onSelectChapter,
  onNavigateVault,
  onFillCaseForm,
  playChime,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<BcFilterCategory>('all');
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      stopTts();
    };
  }, []);

  const copy = {
    en: {
      eyebrow: 'Biochemic Veda Study Curriculum · Complete Lesson 04 (BC 1–28)',
      title: 'Chapter 04: Complete Guide to Bio-Combinations (BC 1–28)',
      subtitle:
        'Explore all 28 synergistic Schüssler Bio-Combinations with constituent tissue salts, key symptoms, standard dosage, and 1-click prescription slip support.',
      listenBtn: 'Listen Lesson',
      stopBtn: 'Stop Audio',
      searchPlaceholder: 'Search by BC number, condition, symptom, or salt (e.g. BC 19, acidity, piles)...',
      clearSearch: 'Clear',
      categories: [
        { id: 'all' as BcFilterCategory, label: 'All (BC 1–28)' },
        { id: 'respiratory' as BcFilterCategory, label: 'Respiratory' },
        { id: 'digestive' as BcFilterCategory, label: 'Digestive' },
        { id: 'fever_pain' as BcFilterCategory, label: 'Fever & Pain' },
        { id: 'women_child' as BcFilterCategory, label: 'Women & Child' },
        { id: 'skin_general' as BcFilterCategory, label: 'Skin & General' },
      ],
      showingCount: (n: number) => `Showing ${n} of 28 Combinations`,
      noMatches: 'No Bio-Combination matched your search. Try another term or reset filters.',
      resetFilter: 'Show All BC 1–28',
      constituentSaltsLabel: 'Constituent Tissue Salts',
      keySymptomsLabel: 'Key Symptoms',
      standardDosageLabel: 'Standard Dosage',
      addSlipBtn: 'Add to Prescription Slip',
      cautionTitle: 'Clinical Caution & Practitioner Supervision',
      cautionBody:
        'Bio-Combinations gently nourish cellular balance, yet chronic, acute emergency, or sensitive conditions—especially BC 7 (Diabetes support) and BC 26 (Pregnancy / Parturition)—must always be evaluated and supervised by a qualified healthcare practitioner alongside routine medical care.',
      prevBtn: 'Previous: Chapter 03',
      nextBtn: 'Next: Chapter 05 — Face & Tongue Diagnosis',
    },
    hi: {
      eyebrow: 'जैव-चिकित्सा वेद अध्ययन पाठ्यक्रम · संपूर्ण पाठ ०४ (BC 1–28)',
      title: 'अध्याय 04: बायो-कॉम्बिनेशन (BC 1–28) संपूर्ण निर्देशिका',
      subtitle:
        'BC 1 से BC 28 तक के सभी २८ संयुक्त ऊतक लवण योग, उनके घटक ऊतक लवण, प्रमुख लक्षण, मानक खुराक तथा एक-स्पर्श नुस्खा पर्ची सुविधा।',
      listenBtn: 'पाठ सुनें',
      stopBtn: 'रोकें',
      searchPlaceholder: 'BC संख्या, रोग, लक्षण या लवण खोजें (जैसे BC 19, अम्लता, बवासीर)...',
      clearSearch: 'हटाएं',
      categories: [
        { id: 'all' as BcFilterCategory, label: 'सभी (BC 1–28)' },
        { id: 'respiratory' as BcFilterCategory, label: 'श्वसन तंत्र' },
        { id: 'digestive' as BcFilterCategory, label: 'पाचन तंत्र' },
        { id: 'fever_pain' as BcFilterCategory, label: 'बुखार व दर्द' },
        { id: 'women_child' as BcFilterCategory, label: 'महिला एवं बाल' },
        { id: 'skin_general' as BcFilterCategory, label: 'त्वचा व सामान्य' },
      ],
      showingCount: (n: number) => `२८ में से ${n} बायो-कॉम्बिनेशन प्रदर्शित`,
      noMatches: 'खोज से कोई बायो-कॉम्बिनेशन नहीं मिला। कृपया दूसरा शब्द लिखें या सभी देखें।',
      resetFilter: 'सभी BC 1–28 देखें',
      constituentSaltsLabel: 'घटक ऊतक लवण',
      keySymptomsLabel: 'प्रमुख लक्षण',
      standardDosageLabel: 'मानक खुराक',
      addSlipBtn: 'नुस्खा पर्ची में जोड़ें',
      cautionTitle: 'चिकित्सकीय सावधानी एवं परामर्श चेतावनी',
      cautionBody:
        'बायो-कॉम्बिनेशन कोशिकीय पोषण को संतुलित करते हैं, किंतु पुराने, गंभीर या संवेदनशील रोगों—विशेषकर BC 7 (मधुमेह सहायक) तथा BC 26 (गर्भावस्था एवं प्रसव)—का उपयोग सदैव किसी योग्य चिकित्सक की देखरेख व नियमित उपचार के साथ ही करें।',
      prevBtn: 'पिछला: अध्याय 03',
      nextBtn: 'अगला: अध्याय 05 — चेहरा व जीभ निदान',
    },
    pa: {
      eyebrow: 'ਬਾਇਓਕੈਮਿਕ ਵੇਦ ਅਧਿਐਨ ਪਾਠਕ੍ਰਮ · ਸੰਪੂਰਨ ਪਾਠ ੦੪ (BC 1–28)',
      title: 'ਅਧਿਆਇ 04: ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ (BC 1–28) ਸੰਪੂਰਨ ਨਿਰਦੇਸ਼ਿਕਾ',
      subtitle:
        'BC 1 ਤੋਂ BC 28 ਤੱਕ ਦੇ ਸਾਰੇ ੨੮ ਟਿਸ਼ੂ ਲੂਣ ਮਿਸ਼ਰਣ, ਉਨ੍ਹਾਂ ਦੇ ਸਹਾਇਕ ਟਿਸ਼ੂ ਲੂਣ, ਮੁੱਖ ਲੱਛਣ, ਮਿਆਰੀ ਖੁਰਾਕ ਅਤੇ ਤੁਰੰਤ ਨੁਸਖ਼ਾ ਪਰਚੀ ਸੁਵਿਧਾ।',
      listenBtn: 'ਪਾਠ ਸੁਣੋ',
      stopBtn: 'ਰੋਕੋ',
      searchPlaceholder: 'BC ਨੰਬਰ, ਰੋਗ, ਲੱਛਣ ਜਾਂ ਲੂਣ ਖੋਜੋ (ਜਿਵੇਂ BC 19, ਤੇਜ਼ਾਬ, ਬਵਾਸੀਰ)...',
      clearSearch: 'ਸਾਫ਼ ਕਰੋ',
      categories: [
        { id: 'all' as BcFilterCategory, label: 'ਸਾਰੇ (BC 1–28)' },
        { id: 'respiratory' as BcFilterCategory, label: 'ਸਾਹ ਪ੍ਰਣਾਲੀ' },
        { id: 'digestive' as BcFilterCategory, label: 'ਪਾਚਨ ਪ੍ਰਣਾਲੀ' },
        { id: 'fever_pain' as BcFilterCategory, label: 'ਬੁਖਾਰ ਤੇ ਦਰਦ' },
        { id: 'women_child' as BcFilterCategory, label: 'ਔਰਤਾਂ ਤੇ ਬੱਚੇ' },
        { id: 'skin_general' as BcFilterCategory, label: 'ਚਮੜੀ ਤੇ ਆਮ' },
      ],
      showingCount: (n: number) => `੨੮ ਵਿੱਚੋਂ ${n} ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ਦਿਖਾਏ ਗਏ`,
      noMatches: 'ਤੁਹਾਡੀ ਖੋਜ ਨਾਲ ਕੋਈ ਮਿਸ਼ਰਣ ਨਹੀਂ ਮਿਲਿਆ। ਕੋਈ ਹੋਰ ਸ਼ਬਦ ਲਿਖੋ ਜਾਂ ਸਾਰੇ ਵੇਖੋ।',
      resetFilter: 'ਸਾਰੇ BC 1–28 ਵੇਖੋ',
      constituentSaltsLabel: 'ਸਹਾਇਕ ਟਿਸ਼ੂ ਲੂਣ',
      keySymptomsLabel: 'ਮੁੱਖ ਲੱਛਣ',
      standardDosageLabel: 'ਮਿਆਰੀ ਖੁਰਾਕ',
      addSlipBtn: 'ਨੁਸਖ਼ਾ ਪਰਚੀ ਵਿੱਚ ਜੋੜੋ',
      cautionTitle: 'ਡਾਕਟਰੀ ਸਾਵਧਾਨੀ ਅਤੇ ਸਲਾਹ ਚੇਤਾਵਨੀ',
      cautionBody:
        'ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ਸੈੱਲਾਂ ਦੇ ਸੰਤੁਲਨ ਵਿੱਚ ਸਹਾਇਕ ਹਨ, ਪਰ ਪੁਰਾਣੇ, ਗੰਭੀਰ ਜਾਂ ਸੰਵੇਦਨਸ਼ੀਲ ਮਾਮਲਿਆਂ—ਖ਼ਾਸ ਕਰਕੇ BC 7 (ਸ਼ੂਗਰ ਸਹਾਇਕ) ਅਤੇ BC 26 (ਗਰਭ ਅਵਸਥਾ ਤੇ ਜਣੇਪੇ)—ਵਿੱਚ ਹਮੇਸ਼ਾ ਕਿਸੇ ਯੋਗ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਅਤੇ ਨਿਯਮਿਤ ਜਾਂਚ ਅਧੀਨ ਹੀ ਵਰਤੋਂ ਕਰੋ।',
      prevBtn: 'ਪਿਛਲਾ: ਅਧਿਆਇ 03',
      nextBtn: 'ਅਗਲਾ: ਅਧਿਆਇ 05 — ਚਿਹਰਾ ਤੇ ਜੀਭ ਨਿਦਾਨ',
    },
  }[lang];

  const filteredList = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BC_PART1_DATA.filter((bc) => {
      if (categoryFilter !== 'all' && !bc.categories.includes(categoryFilter)) {
        return false;
      }
      if (!q) return true;
      const saltLabels = bc.salts
        .map((id) => `${SALT_MAP[id].label.en} ${SALT_MAP[id].label[lang]}`)
        .join(' ');
      const haystack = [
        bc.code,
        `bc-${bc.number}`,
        String(bc.number),
        bc.title.en,
        bc.title.hi,
        bc.title.pa,
        saltLabels,
        ...bc.symptoms[lang],
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [categoryFilter, searchQuery, lang]);

  const handleAddToPrescriptionSlip = (bc: Chapter04BcEntry) => {
    playChime?.();
    const saltsLine = bc.salts.map((id) => SALT_MAP[id].label[lang]).join(', ');
    if (onFillCaseForm) {
      onFillCaseForm({
        chiefComplaint: `${bc.code} — ${bc.title[lang]}`,
        potencyBioCombNotes: `${bc.code} (${bc.title[lang]}) | ${copy.constituentSaltsLabel}: ${saltsLine} | ${bc.dosage[lang]}`,
        dietRegimenAdvice:
          lang === 'hi'
            ? 'दवा से १५ मिनट पहले व बाद कुछ न खाएं; कच्चा प्याज़, लहसुन व कॉफ़ी से बचें।'
            : lang === 'pa'
            ? 'ਦਵਾਈ ਤੋਂ ੧੫ ਮਿੰਟ ਪਹਿਲਾਂ ਤੇ ਬਾਅਦ ਕੁਝ ਨਾ ਖਾਓ; ਕੱਚਾ ਪਿਆਜ਼, ਲਸਣ ਤੇ ਕੌਫ਼ੀ ਤੋਂ ਪਰਹੇਜ਼ ਰੱਖੋ।'
            : 'Keep a 15-minute gap before and after meals; avoid raw onion, garlic, coffee, and mint.',
        timestamp: Date.now(),
      });
      return;
    }
    onNavigateVault('caseform', bc.salts[0]);
  };

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stopTts();
      setIsSpeaking(false);
      return;
    }
    const items = filteredList.length > 0 ? filteredList : BC_PART1_DATA;
    const text = [
      copy.title,
      copy.subtitle,
      ...items.map((bc) => `${bc.code}: ${bc.title[lang]} — ${bc.symptoms[lang][0]}`),
    ].join('. ');
    setIsSpeaking(true);
    const ok = speakText(text, lang, {
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
    if (!ok) setIsSpeaking(false);
  };

  return (
    <div className="w-full pb-16 space-y-5">
      {/* Chapter 04 Hero Header */}
      <header className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <img
              src="/images/biochemic-lotus-mortar-3d.png"
              alt={copy.title}
              className="w-14 h-14 rounded-2xl border border-amber-500/35 bg-transparent object-contain p-1 shrink-0"
            />
            <div className="min-w-0 space-y-1">
              <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                {copy.eyebrow}
              </p>
              <h1 className="text-lg sm:text-2xl font-black font-serif text-[var(--text-main)] leading-snug text-balance">
                {copy.title}
              </h1>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed max-w-2xl">
                {copy.subtitle}
              </p>
            </div>
          </div>

          {isTtsSupported() && (
            <button
              type="button"
              onClick={handleToggleSpeech}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 text-xs font-bold text-[var(--text-main)] flex items-center gap-2 cursor-pointer shrink-0 self-start sm:self-center whitespace-nowrap"
            >
              {isSpeaking ? (
                <VolumeX className="w-4 h-4 text-rose-600 shrink-0" />
              ) : (
                <Volume2 className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
              )}
              <span>{isSpeaking ? copy.stopBtn : copy.listenBtn}</span>
            </button>
          )}
        </div>

        {/* Search & Category Filter Controls */}
        <div className="pt-3 border-t border-[var(--border-color)] space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              className="w-full min-h-[44px] pl-10 pr-20 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] focus:border-amber-500 outline-none text-xs sm:text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[32px] px-2.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-[11px] font-semibold text-[var(--text-main)] flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3 h-3" />
                <span>{copy.clearSearch}</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {copy.categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    playChime?.();
                    setCategoryFilter(cat.id);
                  }}
                  aria-pressed={categoryFilter === cat.id}
                  className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    categoryFilter === cat.id
                      ? 'bg-[var(--accent-primary)] text-white'
                      : 'bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] hover:border-amber-500'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <span className="text-[11px] font-semibold text-[var(--text-muted)]">
              {copy.showingCount(filteredList.length)}
            </span>
          </div>
        </div>
      </header>

      {/* BC 1–14 Cards Grid */}
      {filteredList.length === 0 ? (
        <div className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-8 text-center space-y-3">
          <p className="text-sm font-semibold text-[var(--text-main)]">{copy.noMatches}</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setCategoryFilter('all');
            }}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-[var(--accent-primary)] text-white text-xs font-bold cursor-pointer"
          >
            {copy.resetFilter}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredList.map((bc) => (
            <article
              key={bc.code}
              className={`rounded-3xl bg-[var(--bg-card)] border p-5 flex flex-col justify-between gap-4 transition-colors ${bc.borderClass}`}
            >
              <div className="space-y-3.5">
                {/* Top Row: Custom Offline SVG Icon + BC Number Badge + Title */}
                <div className="flex items-start gap-3.5">
                  <div className="flex flex-col items-center gap-1 shrink-0">
                    <div className="p-1.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]">
                      <BcOrganSvgIcon
                        bcNumber={bc.number}
                        accent={bc.accentHex}
                        soft={bc.softHex}
                      />
                    </div>
                    <span className="text-[10px] font-bold text-[var(--text-muted)] text-center max-w-[74px] leading-tight">
                      {bc.svgCaption[lang]}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0 space-y-1.5">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold ${bc.badgeClass}`}
                    >
                      {bc.code}
                    </span>
                    <h2 className="text-base sm:text-lg font-black font-serif text-[var(--text-main)] leading-snug">
                      {bc.title[lang]}
                    </h2>
                  </div>
                </div>

                {/* Constituent Tissue Salts */}
                <div className="p-3 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-amber-800 dark:text-amber-300">
                    <FlaskConical className="w-3.5 h-3.5 shrink-0" />
                    <span>{copy.constituentSaltsLabel}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {bc.salts.map((saltId) => (
                      <span
                        key={saltId}
                        className="px-2.5 py-1 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-[11px] font-bold text-[var(--text-main)]"
                      >
                        {SALT_MAP[saltId].label[lang]}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Symptoms */}
                <div className="space-y-1.5">
                  <p className="text-xs font-extrabold text-[var(--text-main)]">
                    {copy.keySymptomsLabel}
                  </p>
                  <ul className="space-y-1">
                    {bc.symptoms[lang].map((sym, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-main)] leading-snug"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                          style={{ backgroundColor: bc.accentHex }}
                        />
                        <span>{sym}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer: Standard Dosage + 1-Click Add to Prescription Slip */}
              <div className="pt-3 border-t border-[var(--border-color)] space-y-3">
                <div className="flex items-start gap-2 text-xs text-[var(--text-muted)]">
                  <Clock className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[var(--text-main)]">
                      {copy.standardDosageLabel}:{' '}
                    </span>
                    <span>{bc.dosage[lang]}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleAddToPrescriptionSlip(bc)}
                  className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[var(--accent-primary)] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer hover:opacity-95 transition-opacity"
                >
                  <FilePlus2 className="w-4 h-4 shrink-0" />
                  <span>{copy.addSlipBtn}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Highlighted Clinical Caution Box */}
      <section className="rounded-2xl bg-amber-500/12 border border-amber-500/45 p-4 flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
          <ShieldAlert className="w-4 h-4 text-amber-800 dark:text-amber-300" />
        </div>
        <div className="min-w-0 space-y-1">
          <p className="text-xs sm:text-sm font-extrabold text-[var(--text-main)]">
            {copy.cautionTitle}
          </p>
          <p className="text-xs text-[var(--text-main)] leading-relaxed">
            {copy.cautionBody}
          </p>
        </div>
      </section>

      {/* Bottom Chapter Navigation: Previous Chapter 03 <-> Next Chapter 05 (Coming Soon) */}
      <footer className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={() => {
            onSelectChapter(3);
            playChime?.();
          }}
          className="flex-1 min-h-[48px] px-4 py-3 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-500 text-xs sm:text-sm font-bold text-[var(--text-main)] flex items-center justify-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
          <span>{copy.prevBtn}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            onSelectChapter(5);
            playChime?.();
          }}
          className="flex-1 min-h-[48px] px-4 py-3 rounded-2xl bg-[var(--accent-primary)] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>{copy.nextBtn}</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      </footer>
    </div>
  );
};
