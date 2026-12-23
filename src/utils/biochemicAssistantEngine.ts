import {
  AssistantBioCombinationRec,
  AssistantClarifyingQuestion,
  AssistantResponsePayload,
  AssistantSaltRecommendation,
  Language,
} from '../types';
import { TISSUE_SALTS } from '../data/saltsData';
import { BIO_COMBINATIONS } from '../data/bioCombinationsData';
import { REPERTORY_CATEGORIES } from '../data/repertoryData';
import { FACIAL_SIGNS } from '../data/facialSignsData';
import { TONGUE_SIGNS } from '../data/tongueSignsData';
import {
  getActiveAssistantRules,
  getMergedFacialSigns,
  getMergedTongueSigns,
} from './adminOverrides';
import { HOLISTIC_SALTS_DATA } from '../data/holisticSaltsData';
import {
  FIVE_ELEMENTS_HERBS_DATA,
  PREGNANCY_MONTH_GUIDES,
  FOUR_STAGE_SYSTEM,
  MIND_MAP_MNEMONICS,
  DAILY_REGIMEN_8_SLOTS,
} from '../data/extendedHolisticCharts';
import { EMERGENCY_COPY } from '../components/EmergencySafetyBanner';
import {
  BIOCHEMIC_HISTORY,
  NEW_ERA_COMBINATIONS,
  formatHistoryReplyText,
} from '../data/biochemicFoundationsData';
import {
  TEN_ORIGIN_THEORY_STAGES,
  MASTER_CRAVINGS_CATEGORIES,
  POTENCY_SELECTION_TIERS,
  POTENCY_DISCLAIMER,
  TEN_GOLDEN_RULES,
  CLINICAL_SUMMARY_12,
  TRIDOSHA_AND_DHATU_MAP,
  CRAVING_FINAL_REMINDER,
} from '../data/tenOriginAndChartsData';
import {
  YIN_YANG_FIXED_PAIRS,
  YIN_YANG_MASTER_PRINCIPLE,
  JEEVAN_GHADI_24H_CLOCK,
  JEEVAN_GHADI_DISCLAIMER,
  SIX_HEALING_SOUNDS,
  INNER_SMILE_5_STEPS,
  SEVEN_GOLDEN_HABITS,
  DIGITAL_REELS_ADDICTION_REPERTORY,
  AGE_GROUP_SALTS_GUIDE,
  SEASONS_SALTS_GUIDE,
  BIOPLASMA_NOTE,
  HOT_8_MAG_PHOS_NOTE,
  EXTENDED_CRAVINGS_BATCH3,
} from '../data/holisticAtlasBatch3Data';

const RED_FLAG_PATTERNS = [
  'chest pain', 'heart attack', 'can\'t breathe', 'cannot breathe', 'breathing trouble',
  'shortness of breath', 'unconscious', 'fainted', '104', '105', 'seizure',
  'pregnancy bleeding', 'heavy bleeding', 'severe infection', 'suicidal',
  'सीने में दर्द', 'सांस नहीं', 'सांस की तकलीफ', 'बेहोश', '104°', 'गंभीर संक्रमण',
  'ਛਾਤੀ ਵਿੱਚ ਦਰਦ', 'ਸਾਹ ਨਹੀਂ', 'ਬੇਹੋਸ਼',
];

type SymptomDomain =
  | 'respiratory_fever'
  | 'head_nerves'
  | 'digestive'
  | 'pain_joints'
  | 'skin_dental'
  | 'womens_general';

interface KeywordRule {
  keywords: string[];
  salts: Record<string, number>;
  bcs: Record<string, number>;
  domain: SymptomDomain;
}

const KEYWORD_RULES: KeywordRule[] = [
  {
    domain: 'respiratory_fever',
    keywords: [
      'fever', 'bukhar', 'bukhaar', 'tap', 'temperature', 'chill', 'thand', 'बुखार', 'ताप', 'ਬੁਖਾਰ',
    ],
    salts: { 'ferr-phos': 6, 'kali-mur': 3, 'nat-sulph': 2, 'kali-phos': 2 },
    bcs: { 'BC-11': 7, 'BC-6': 2 },
  },
  {
    domain: 'respiratory_fever',
    keywords: [
      'cold', 'cough', 'coryza', 'sneez', 'sardi', 'zukam', 'jukam', 'khansi', 'khasi', 'sinus',
      'phlegm', 'balgam', 'chest', 'asthma', 'wheez', 'breath', 'saans', 'sans',
      'सर्दी', 'जुकाम', 'खांसी', 'बलगम', 'दमा', 'सांस', 'ਜ਼ੁਕਾਮ', 'ਖੰਘ', 'ਦਮਾ',
    ],
    salts: { 'ferr-phos': 4, 'kali-mur': 4, 'kali-sulph': 3, 'nat-mur': 3, 'nat-sulph': 3 },
    bcs: { 'BC-5': 5, 'BC-6': 6, 'BC-2': 4 },
  },
  {
    domain: 'respiratory_fever',
    keywords: [
      'tonsil', 'throat', 'gala', 'kharash', 'hoarse', 'swallow', 'गला', 'टॉन्सिल', 'ਗਲਾ',
    ],
    salts: { 'ferr-phos': 5, 'kali-mur': 5, 'calc-fluor': 2 },
    bcs: { 'BC-10': 7, 'BC-6': 2 },
  },
  {
    domain: 'head_nerves',
    keywords: [
      'headache', 'migraine', 'head', 'sar dard', 'sir dard', 'sardard', 'sirdard', 'chakkar',
      'dizziness', 'vertigo', 'सिरदर्द', 'सिर दर्द', 'माइग्रेन', 'चक्कर', 'ਸਿਰਦਰਦ', 'ਚੱਕਰ',
    ],
    salts: { 'kali-phos': 5, 'nat-mur': 4, 'mag-phos': 4, 'ferr-phos': 3, 'nat-sulph': 2 },
    bcs: { 'BC-12': 7, 'BC-16': 2 },
  },
  {
    domain: 'head_nerves',
    keywords: [
      'stress', 'anxiety', 'worry', 'tension', 'insomnia', 'sleep', 'neend', 'memory', 'brain',
      'exam', 'study', 'weakness', 'fatigue', 'tired', 'kamzori', 'thakan', 'nerve', 'depression',
      'चिंता', 'तनाव', 'नींद', 'अनिद्रा', 'कमजोरी', 'थकान', 'दिमाग', 'ਚਿੰਤਾ', 'ਨੀਂਦ', 'ਕਮਜ਼ੋਰੀ',
    ],
    salts: { 'kali-phos': 6, 'calc-phos': 4, 'nat-mur': 2 },
    bcs: { 'BC-16': 6, 'BC-24': 5, 'BC-27': 4, 'BC-28': 3 },
  },
  {
    domain: 'digestive',
    keywords: [
      'acid', 'acidity', 'gas', 'flatulence', 'bloating', 'indigestion', 'heartburn', 'sour',
      'reflux', 'ulcer', 'stomach', 'pet', 'pait', 'jalan', 'khatti', 'dakar', 'vomit', 'nausea',
      'एसिडिटी', 'गैस', 'पेट', 'जलन', 'अपच', 'खट्टी डकार', 'उल्टी', 'ਐਸਿਡਿਟੀ', 'ਗੈਸ', 'ਪੇਟ',
    ],
    salts: { 'nat-phos': 6, 'nat-sulph': 4, 'mag-phos': 3, 'kali-mur': 2 },
    bcs: { 'BC-25': 7, 'BC-3': 3 },
  },
  {
    domain: 'digestive',
    keywords: [
      'constipation', 'kabz', 'kabj', 'hard stool', 'piles', 'hemorrhoid', 'bawaseer', 'fissure',
      'कब्ज', 'बवासीर', 'ਕਬਜ਼', 'ਬਵਾਸੀਰ',
    ],
    salts: { 'calc-fluor': 5, 'nat-mur': 4, 'silicea': 3, 'ferr-phos': 2 },
    bcs: { 'BC-4': 6, 'BC-17': 6 },
  },
  {
    domain: 'digestive',
    keywords: [
      'diarrhoea', 'diarrhea', 'loose motion', 'dast', 'dysentery', 'marod', 'colic', 'cramp',
      'liver', 'bile', 'jaundice', 'दस्त', 'पेचिश', 'मरोड़', 'लिवर', 'ਦਸਤ', 'ਪੇਚਸ਼',
    ],
    salts: { 'nat-sulph': 5, 'ferr-phos': 4, 'mag-phos': 4, 'kali-phos': 3, 'kali-mur': 3 },
    bcs: { 'BC-8': 5, 'BC-9': 5, 'BC-3': 5 },
  },
  {
    domain: 'pain_joints',
    keywords: [
      'joint', 'arthritis', 'rheumat', 'knee', 'ghutna', 'ghutne', 'back', 'kamar', 'neck',
      'shoulder', 'sciatica', 'gout', 'uric', 'stiff', 'swelling', 'muscle', 'spasm', 'pain', 'dard',
      'जोड़', 'घुटने', 'कमर', 'गठिया', 'दर्द', 'ऐंठन', 'सूजन', 'ਜੋੜ', 'ਗੋਡੇ', 'ਕਮਰ', 'ਦਰਦ',
    ],
    salts: { 'mag-phos': 5, 'calc-fluor': 4, 'nat-phos': 4, 'calc-phos': 3, 'ferr-phos': 3 },
    bcs: { 'BC-19': 7, 'BC-3': 2 },
  },
  {
    domain: 'skin_dental',
    keywords: [
      'skin', 'acne', 'pimple', 'muhase', 'eczema', 'itch', 'khujli', 'rash', 'boil', 'abscess',
      'pus', 'phoda', 'funsi', 'dandruff', 'hair', 'nail', 'crack', 'dry skin', 'psoriasis',
      'त्वचा', 'दाने', 'मुंहासे', 'खुजली', 'फोड़ा', 'पस', 'रूसी', 'बाल', 'ਚਮੜੀ', 'ਖੁਜਲੀ', 'ਫਿਨਸੀ',
    ],
    salts: { 'calc-sulph': 5, 'silicea': 5, 'kali-sulph': 4, 'nat-mur': 3, 'calc-fluor': 3 },
    bcs: { 'BC-20': 7 },
  },
  {
    domain: 'skin_dental',
    keywords: [
      'tooth', 'teeth', 'dant', 'daant', 'dental', 'gum', 'masood', 'pyorrhoea', 'teething',
      'cavity', 'ear', 'kaan', 'eye', 'aankh', 'दांत', 'मसूड़े', 'कान', 'आंख', 'ਦੰਦ', 'ਮਸੂੜੇ', 'ਕੰਨ',
    ],
    salts: { 'calc-phos': 5, 'calc-fluor': 4, 'ferr-phos': 4, 'mag-phos': 3, 'silicea': 3 },
    bcs: { 'BC-23': 5, 'BC-18': 5, 'BC-21': 5 },
  },
  {
    domain: 'womens_general',
    keywords: [
      'period', 'menses', 'menstru', 'mahwari', 'pcod', 'pcos', 'leucorrhoea', 'white discharge',
      'safed pani', 'pregnancy', 'labour', 'anemia', 'anaemia', 'khoon', 'hemoglobin', 'diabetes',
      'sugar', 'माहवारी', 'सफेद पानी', 'खून की कमी', 'मधुमेह', 'शुगर', 'ਮਹਾਵਾਰੀ', 'ਖੂਨ ਦੀ ਕਮੀ', 'ਸ਼ੂਗਰ',
    ],
    salts: { 'mag-phos': 4, 'calc-phos': 4, 'ferr-phos': 4, 'kali-phos': 3, 'nat-sulph': 3 },
    bcs: { 'BC-15': 5, 'BC-13': 5, 'BC-1': 5, 'BC-7': 4, 'BC-26': 3 },
  },
];

// Modality clues from clarifying answers or user free-text
const MODALITY_BOOSTS: Array<{ patterns: string[]; salts: Record<string, number> }> = [
  {
    patterns: [
      'acute', 'sudden', 'just started', 'early', 'red', 'hot', 'throbbing', 'bleed',
      'अचानक', 'ताज़ा', 'शुरुआत', 'लाली', 'गर्म', 'ਅਚਾਨਕ', 'ਸ਼ੁਰੂ', 'ਲਾਲੀ',
    ],
    salts: { 'ferr-phos': 5 },
  },
  {
    patterns: [
      'warmth', 'warm', 'heat', 'pressure', 'pressing', 'rubbing', 'cramp', 'spasm', 'shooting',
      'गर्माहट', 'सिकाई', 'दबाने', 'ऐंठन', 'गरम', 'ਸਿਕਾਈ', 'ਗਰਮਾਹਟ', 'ਦਬਾਉਣ',
    ],
    salts: { 'mag-phos': 6 },
  },
  {
    patterns: [
      'white tongue', 'thick white', 'swollen gland', 'greyish', 'stuffy', 'chronic cold',
      'सफेद लेप', 'गाढ़ा सफेद', 'सूजी ग्रंथि', 'ਚਿੱਟੀ ਪਰਤ', 'ਗਾੜ੍ਹਾ ਚਿੱਟਾ',
    ],
    salts: { 'kali-mur': 6 },
  },
  {
    patterns: [
      'yellow', 'greenish', 'evening', 'warm room', 'open air', 'scaling', 'peeling',
      'पीला', 'हरापन', 'शाम को', 'खुली हवा', 'ਪੀਲਾ', 'ਸ਼ਾਮ ਨੂੰ', 'ਖੁੱਲ੍ਹੀ ਹਵਾ',
    ],
    salts: { 'kali-sulph': 5, 'calc-sulph': 3 },
  },
  {
    patterns: [
      'sour', 'creamy yellow', 'rich food', 'acidic', 'heartburn',
      'खट्टा', 'तली-भुनी', 'सुनहरा पीला', 'ਖੱਟਾ', 'ਤਲਿਆ',
    ],
    salts: { 'nat-phos': 6 },
  },
  {
    patterns: [
      'watery', 'clear', 'sunlight', '10 am', 'dry lips', 'salt', 'grief',
      'पानी जैसा', 'धूप', 'सूखे होंठ', 'ਪਾਣੀ ਵਰਗਾ', 'ਧੁੱਪ', 'ਸੁੱਕੇ ਬੁੱਲ੍ਹ',
    ],
    salts: { 'nat-mur': 6 },
  },
  {
    patterns: [
      'damp', 'rainy', 'humid', 'bitter taste', 'morning loose',
      'नमी', 'बारिश', 'कड़वा स्वाद', 'ਨਮੀ', 'ਮੀਂਹ', 'ਕੌੜਾ ਸੁਆਦ',
    ],
    salts: { 'nat-sulph': 6 },
  },
  {
    patterns: [
      'pus', 'sweaty feet', 'chilly', 'winter', 'weak nail', 'lingering',
      'पस', 'मवाद', 'पसीना', 'ठंड लगना', 'ਪਸ', 'ਪਸੀਨਾ', 'ਠੰਡ ਲੱਗਣੀ',
    ],
    salts: { 'silicea': 5, 'calc-sulph': 4 },
  },
  {
    patterns: [
      'exhaust', 'brain fog', 'insomnia', 'worry', 'overwork', 'nervous',
      'थकावट', 'चिंता', 'नींद न', 'ਦਿਮਾਗੀ ਥਕਾਵਟ', 'ਚਿੰਤਾ',
    ],
    salts: { 'kali-phos': 6 },
  },
  {
    patterns: [
      'hard', 'stone', 'elastic', 'crack', 'varicose', 'sprain',
      'कठोर', 'दरार', 'नस', 'मोच', 'ਸਖ਼ਤ', 'ਤਰੇੜ', 'ਮੋਚ',
    ],
    salts: { 'calc-fluor': 5 },
  },
  {
    patterns: [
      'bone', 'growth', 'child', 'nutrition', 'convalescence', 'recovery',
      'हड्डी', 'बच्चा', 'पोषण', 'कमजोरी से उबरना', 'ਹੱਡੀ', 'ਬੱਚਾ', 'ਪੋਸ਼ਣ',
    ],
    salts: { 'calc-phos': 5 },
  },
];

function detectDomain(text: string): SymptomDomain {
  const lower = text.toLowerCase();
  const domainScores: Record<SymptomDomain, number> = {
    respiratory_fever: 0,
    head_nerves: 0,
    digestive: 0,
    pain_joints: 0,
    skin_dental: 0,
    womens_general: 0,
  };

  for (const rule of KEYWORD_RULES) {
    for (const kw of rule.keywords) {
      if (lower.includes(kw)) {
        domainScores[rule.domain] += 1;
      }
    }
  }

  let best: SymptomDomain = 'womens_general';
  let max = 0;
  (Object.keys(domainScores) as SymptomDomain[]).forEach((d) => {
    if (domainScores[d] > max) {
      max = domainScores[d];
      best = d;
    }
  });
  return best;
}

function buildClarifyingQuestions(
  domain: SymptomDomain,
  lang: Language
): { reply: string; questions: AssistantClarifyingQuestion[] } {
  const replies: Record<Language, string> = {
    hi: 'सटीक बायोकेमिक लवण चुनने के लिए कृपया नीचे दिए 2 छोटे बिंदुओं की पुष्टि करें:',
    pa: 'ਸਹੀ ਬਾਇਓਕੈਮਿਕ ਲੂਣ ਚੁਣਨ ਲਈ ਕਿਰਪਾ ਕਰਕੇ ਹੇਠਾਂ ਦਿੱਤੇ 2 ਛੋਟੇ ਸਵਾਲਾਂ ਦੀ ਚੋਣ ਕਰੋ:',
    en: 'To match the most accurate Schussler tissue salts, please confirm 2 quick details:',
  };

  const qStage: AssistantClarifyingQuestion = ({
    hi: {
      id: 'stage_onset',
      question: '१. यह समस्या कब से और किस अवस्था में है?',
      options: [
        'अचानक / ताज़ा शुरुआत (1–3 दिन)',
        'कुछ दिनों से गाढ़ा स्राव या जकड़न',
        'पुरानी या बार-बार होने वाली समस्या',
        'शारीरिक या मानसिक थकावट के साथ',
      ],
    },
    pa: {
      id: 'stage_onset',
      question: '੧. ਇਹ ਸਮੱਸਿਆ ਕਦੋਂ ਤੋਂ ਅਤੇ ਕਿਸ ਅਵਸਥਾ ਵਿੱਚ ਹੈ?',
      options: [
        'ਅਚਾਨਕ / ਨਵੀਂ ਸ਼ੁਰੂਆਤ (1–3 ਦਿਨ)',
        'ਕੁਝ ਦਿਨਾਂ ਤੋਂ ਗਾੜ੍ਹਾ ਰਸਾਅ ਜਾਂ ਜਕੜਨ',
        'ਪੁਰਾਣੀ ਜਾਂ ਵਾਰ-ਵਾਰ ਹੋਣ ਵਾਲੀ ਸਮੱਸਿਆ',
        'ਸਰੀਰਕ ਜਾਂ ਦਿਮਾਗੀ ਥਕਾਵਟ ਦੇ ਨਾਲ',
      ],
    },
    en: {
      id: 'stage_onset',
      question: '1. How long has this been present and what stage is it?',
      options: [
        'Sudden / early acute onset (1–3 days)',
        'Established stage with thick coating or congestion',
        'Chronic or recurring for weeks/months',
        'Accompanied by fatigue or nervous exhaustion',
      ],
    },
  })[lang];

  const domainQuestionByLang: Record<SymptomDomain, Record<Language, AssistantClarifyingQuestion>> = {
    respiratory_fever: {
      hi: {
        id: 'modality_clue',
        question: '२. कफ, नाक या जीभ का मुख्य लक्षण क्या है?',
        options: [
          'पानी जैसा पतला स्राव, छींकें या सूखे होंठ',
          'गाढ़ा सफेद बलगम या जीभ पर सफेद परत',
          'पीला-हरा स्राव, शाम को या गर्म कमरे में बढ़े',
          'गले में लाली, जकड़न या शुरुआती बुखार',
        ],
      },
      pa: {
        id: 'modality_clue',
        question: '੨. ਬਲਗਮ, ਨੱਕ ਜਾਂ ਜੀਭ ਦਾ ਮੁੱਖ ਲੱਛਣ ਕੀ ਹੈ?',
        options: [
          'ਪਾਣੀ ਵਰਗਾ ਪਤਲਾ ਰਸਾਅ ਜਾਂ ਛਿੱਕਾਂ',
          'ਗਾੜ੍ਹਾ ਚਿੱਟਾ ਬਲਗਮ ਜਾਂ ਜੀਭ ਤੇ ਚਿੱਟੀ ਪਰਤ',
          'ਪੀਲਾ-ਹਰਾ ਰਸਾਅ, ਸ਼ਾਮ ਨੂੰ ਜਾਂ ਗਰਮੀ ਵਿੱਚ ਵਧੇ',
          'ਗਲੇ ਵਿੱਚ ਲਾਲੀ, ਦਰਦ ਜਾਂ ਸ਼ੁਰੂਆਤੀ ਬੁਖਾਰ',
        ],
      },
      en: {
        id: 'modality_clue',
        question: '2. What best describes the discharge, tongue, or trigger?',
        options: [
          'Clear watery discharge, sneezing, or dry lips',
          'Thick white mucus or white-coated tongue',
          'Yellow-greenish discharge, worse in evening/warm room',
          'Early redness, heat, or worse in damp rainy weather',
        ],
      },
    },
    head_nerves: {
      hi: {
        id: 'modality_clue',
        question: '२. दर्द या कमजोरी किस स्थिति में बढ़ती या घटती है?',
        options: [
          'गर्म सिकाई और हल्के दबाव से आराम मिले',
          'चिंता, पढ़ाई या नींद की कमी से बढ़े',
          'धूप या सुबह 10 से दोपहर 3 बजे के बीच धड़कनदार दर्द',
          'नमी/बारिश में बढ़े या मुंह में कड़वा स्वाद रहे',
        ],
      },
      pa: {
        id: 'modality_clue',
        question: '੨. ਦਰਦ ਜਾਂ ਕਮਜ਼ੋਰੀ ਕਿਸ ਹਾਲਤ ਵਿੱਚ ਵਧਦੀ ਜਾਂ ਘਟਦੀ ਹੈ?',
        options: [
          'ਗਰਮ ਸਿਕਾਈ ਅਤੇ ਦਬਾਉਣ ਨਾਲ ਆਰਾਮ ਮਿਲੇ',
          'ਚਿੰਤਾ, ਪੜ੍ਹਾਈ ਜਾਂ ਨੀਂਦ ਦੀ ਕਮੀ ਨਾਲ ਵਧੇ',
          'ਧੁੱਪ ਜਾਂ ਸਵੇਰੇ 10 ਤੋਂ 3 ਵਜੇ ਤੱਕ ਤੇਜ਼ ਸਿਰਦਰਦ',
          'ਨਮੀ/ਮੀਂਹ ਵਿੱਚ ਵਧੇ ਜਾਂ ਮੂੰਹ ਕੌੜਾ ਰਹੇ',
        ],
      },
      en: {
        id: 'modality_clue',
        question: '2. What makes it noticeably better or worse?',
        options: [
          'Better with warmth and firm pressure',
          'Worse with mental stress, overwork, or lack of sleep',
          'Throbbing worse in sunlight or 10 AM–3 PM',
          'Worse in damp weather or with bitter bilious taste',
        ],
      },
    },
    digestive: {
      hi: {
        id: 'modality_clue',
        question: '२. पेट व पाचन से जुड़ा मुख्य संकेत चुनें:',
        options: [
          'खट्टी डकार, जलन व जीभ पर सुनहरा-पीला लेप',
          'तेज मरोड़/ऐंठन जो गर्म सिकाई से शांत हो',
          'नमी में बढ़े, कड़वा स्वाद या सुबह पतले दस्त',
          'सूखापन, कठोर कब्ज या गैस से भारीपन',
        ],
      },
      pa: {
        id: 'modality_clue',
        question: '੨. ਪੇਟ ਅਤੇ ਪਾਚਨ ਦਾ ਮੁੱਖ ਲੱਛਣ ਚੁਣੋ:',
        options: [
          'ਖੱਟੇ ਡਕਾਰ, ਜਲਣ ਅਤੇ ਜੀਭ ਤੇ ਸੁਨਹਿਰੀ ਪੀਲੀ ਪਰਤ',
          'ਤੇਜ਼ ਮਰੋੜ/ਦਰਦ ਜੋ ਗਰਮ ਸਿਕਾਈ ਨਾਲ ਘਟੇ',
          'ਮੂੰਹ ਕੌੜਾ, ਨਮੀ ਵਿੱਚ ਵਧੇ ਜਾਂ ਸਵੇਰੇ ਪਤਲੇ ਦਸਤ',
          'ਸੁੱਕੀ ਸਖ਼ਤ ਕਬਜ਼ ਜਾਂ ਗੈਸ ਨਾਲ ਭਾਰੀਪਨ',
        ],
      },
      en: {
        id: 'modality_clue',
        question: '2. Which digestive clue matches most closely?',
        options: [
          'Sour reflux, heartburn, or creamy yellow tongue',
          'Sharp cramping colic relieved by warmth & pressure',
          'Bitter taste, biliousness, or morning loose stools',
          'Dry hard constipation or sluggish heavy bloating',
        ],
      },
    },
    pain_joints: {
      hi: {
        id: 'modality_clue',
        question: '२. दर्द की प्रकृति और आराम का तरीका बताएं:',
        options: [
          'तीखा खिंचाव/ऐंठन जो गर्म सिकाई से घटे',
          'कठोरपन, मोच या चलने की शुरुआत में दर्द',
          'बारिश/नमी में बढ़े या यूरिक एसिड/खट्टापन हो',
          'हड्डियों की कमजोरी या हल्की सूजन/गर्माहट',
        ],
      },
      pa: {
        id: 'modality_clue',
        question: '੨. ਦਰਦ ਦਾ ਸੁਭਾਅ ਅਤੇ ਆਰਾਮ ਦਾ ਤਰੀਕਾ ਚੁਣੋ:',
        options: [
          'ਤੇਜ਼ ਖਿੱਚ ਜਾਂ ਕੜਵੱਲ ਜੋ ਗਰਮ ਸਿਕਾਈ ਨਾਲ ਘਟੇ',
          'ਜਕੜਨ, ਮੋਚ ਜਾਂ ਤੁਰਨ ਵੇਲੇ ਸ਼ੁਰੂਆਤੀ ਦਰਦ',
          'ਮੀਂਹ/ਨਮੀ ਵਿੱਚ ਵਧੇ ਜਾਂ ਯੂਰਿਕ ਐਸਿਡ ਦੀ ਸ਼ਿਕਾਇਤ',
          'ਹੱਡੀਆਂ ਦੀ ਕਮਜ਼ੋਰੀ ਜਾਂ ਹਲਕੀ ਸੋਜ ਤੇ ਗਰਮੀ',
        ],
      },
      en: {
        id: 'modality_clue',
        question: '2. How does the pain behave?',
        options: [
          'Sharp shooting or cramping pain better with warmth',
          'Stiffness, cracked joints, or pain on first movement',
          'Worse in damp rainy weather or with sour uric tendency',
          'With local heat/redness or general bone weakness',
        ],
      },
    },
    skin_dental: {
      hi: {
        id: 'modality_clue',
        question: '२. त्वचा या दांतों की मुख्य स्थिति कैसी है?',
        options: [
          'फोड़ा/दाने में पीला गाढ़ा पस या खुली फुंसी',
          'पपड़ी/रूसी, पीली चिपचिपी परत या शाम को खुजली',
          'कच्चा फोड़ा पकने की स्थिति या ठंड लगना/कमजोर नाखून',
          'दांतों में टीस, मसूड़ों में सूजन या सूखी दरारें',
        ],
      },
      pa: {
        id: 'modality_clue',
        question: '੨. ਚਮੜੀ ਜਾਂ ਦੰਦਾਂ ਦੀ ਮੁੱਖ ਹਾਲਤ ਕਿਵੇਂ ਦੀ ਹੈ?',
        options: [
          'ਫੋੜੇ/ਦਾਣੇ ਵਿੱਚ ਪੀਲੀ ਗਾੜ੍ਹੀ ਪਸ',
          'ਸਿਕਰੀ, ਪੀਲੀ ਚਿਪਚਿਪੀ ਪਰਤ ਜਾਂ ਸ਼ਾਮ ਨੂੰ ਖੁਜਲੀ',
          'ਪੱਕ ਰਿਹਾ ਫੋੜਾ ਜਾਂ ਠੰਡ ਲੱਗਣੀ ਤੇ ਕਮਜ਼ੋਰ ਨਹੁੰ',
          'ਦੰਦਾਂ ਵਿੱਚ ਟੀਸ, ਮਸੂੜਿਆਂ ਦੀ ਸੋਜ ਜਾਂ ਸੁੱਕੀਆਂ ਤਰੇੜਾਂ',
        ],
      },
      en: {
        id: 'modality_clue',
        question: '2. Which skin or dental sign fits best?',
        options: [
          'Yellow thick pus or slow-healing skin eruptions',
          'Scaling, dandruff, or itching worse in warm room',
          'Lingering boil needing ripening, chilly feeling, weak nails',
          'Toothache, spongy gums, or hard cracked skin',
        ],
      },
    },
    womens_general: {
      hi: {
        id: 'modality_clue',
        question: '२. साथ में मुख्य लक्षण कौन सा है?',
        options: [
          'ऐंठन/मरोड़ दर्द जो गर्म सिकाई से कम हो',
          'खून की कमी, पीलापन या कमजोरी',
          'चिंता, चिड़चिड़ापन या नींद न आना',
          'सफेद/पीला स्राव या हल्की सूजन',
        ],
      },
      pa: {
        id: 'modality_clue',
        question: '੨. ਨਾਲ ਮੁੱਖ ਲੱਛਣ ਕਿਹੜਾ ਹੈ?',
        options: [
          'ਦਰਦ ਜਾਂ ਕੜਵੱਲ ਜੋ ਗਰਮ ਸਿਕਾਈ ਨਾਲ ਘਟੇ',
          'ਖੂਨ ਦੀ ਕਮੀ, ਪੀਲਾਪਨ ਜਾਂ ਸਰੀਰਕ ਕਮਜ਼ੋਰੀ',
          'ਚਿੰਤਾ, ਚਿੜਚਿੜਾਪਨ ਜਾਂ ਨੀਂਦ ਦੀ ਕਮੀ',
          'ਚਿੱਟਾ/ਪੀਲਾ ਰਸਾਅ ਜਾਂ ਹਲਕੀ ਸੋਜ',
        ],
      },
      en: {
        id: 'modality_clue',
        question: '2. Which accompanying symptom is most noticeable?',
        options: [
          'Cramping pain relieved by warmth and rest',
          'Pale fatigue, low vitality, or recovery weakness',
          'Nervous irritability, stress, or restless sleep',
          'White or yellowish discharge or mild inflammation',
        ],
      },
    },
  };

  return {
    reply: replies[lang],
    questions: [qStage, domainQuestionByLang[domain][lang]],
  };
}

export function runOfflineBiochemicEngine(params: {
  messages: Array<{ sender: 'user' | 'assistant'; text: string }>;
  lang: Language;
  prakriti?: string;
  forceRecommend?: boolean;
}): AssistantResponsePayload {
  const { messages, lang, prakriti, forceRecommend } = params;
  const userMessages = messages.filter((m) => m.sender === 'user');
  const combinedText = userMessages.map((m) => m.text).join(' ').toLowerCase();
  const domain = detectDomain(combinedText);
  const hasRedFlag = RED_FLAG_PATTERNS.some((kw) => combinedText.includes(kw));

  // Immediate emergency red-flag response (bypass clarifying questions!)
  if (hasRedFlag) {
    const emergency = EMERGENCY_COPY[lang];
    return {
      stage: 'recommend',
      reply: `🚨 ${emergency.title}: ${emergency.redFlags}`,
      primarySalts: [],
      supportiveSalts: [],
      bioCombinations: [],
      medicalConsultNote: emergency.disclaimer,
    };
  }

  // Verified Biochemic origin, history, trituration & chemical-safety Q&A
  if (BIOCHEMIC_HISTORY.searchKeywords.some((kw) => combinedText.includes(kw.toLowerCase()))) {
    return {
      stage: 'recommend',
      reply: formatHistoryReplyText(lang),
      primarySalts: [],
      supportiveSalts: [],
      bioCombinations: [],
      medicalConsultNote: EMERGENCY_COPY[lang].disclaimer,
    };
  }

  // Ten Origin Theory (TAM) — Yin/Yang/Balanced 10-stage framework
  if (
    /ten origin|\btam\b|yin\s*\/?\s*yang|origin stage|atma stage|दस मूल|यिन|यांग|ਦਸ ਮੂਲ/.test(
      combinedText
    )
  ) {
    const lines = TEN_ORIGIN_THEORY_STAGES.map(
      (st) => `• ${st.title[lang]} [${st.natureLabel[lang]}] → ${st.saltIds.join(', ')}: ${st.matchReason[lang]}`
    ).join('\n');
    return {
      stage: 'recommend',
      reply:
        lang === 'hi'
          ? `दस मूल सिद्धांत (TAM) एवं 12 टिश्यू सॉल्ट्स:\n${lines}`
          : lang === 'pa'
          ? `ਦਸ ਮੂਲ ਸਿਧਾਂਤ (TAM) ਅਤੇ 12 ਟਿਸ਼ੂ ਸਾਲਟਸ:\n${lines}`
          : `Ten Origin Theory (TAM) — 12 Tissue Salts:\n${lines}`,
      primarySalts: [],
      supportiveSalts: [],
      bioCombinations: [],
      medicalConsultNote: EMERGENCY_COPY[lang].disclaimer,
    };
  }

  // Homeopathic Potency Selection Clinical Guide (High/Medium/Low)
  if (
    /potency selection|high potency|medium potency|low potency|\b1m\b|\b10m\b|\b200c\b|\b30c\b|\blm potency\b|पोटेंसी चयन|उच्च पोटेंसी|निम्न पोटेंसी|ਪੋਟੈਂਸੀ ਚੋਣ/.test(
      combinedText
    )
  ) {
    const summary = POTENCY_SELECTION_TIERS.map(
      (tier) => `• ${tier.title[lang]} (${tier.range}): ${tier.points.map((p) => p[lang]).join('; ')}`
    ).join('\n');
    return {
      stage: 'recommend',
      reply: `${summary}\n\n${POTENCY_DISCLAIMER[lang]}`,
      primarySalts: [],
      supportiveSalts: [],
      bioCombinations: [],
      medicalConsultNote: POTENCY_DISCLAIMER[lang],
    };
  }

  // 10 Golden Rules quick guide
  if (/10 golden rules|golden rules|ten rules|सुनहरे नियम|ਸੁਨਹਿਰੀ ਨਿਯਮ/.test(combinedText)) {
    return {
      stage: 'recommend',
      reply: TEN_GOLDEN_RULES.map((r) => r[lang]).join('\n'),
      primarySalts: [],
      supportiveSalts: [],
      bioCombinations: [],
      medicalConsultNote: EMERGENCY_COPY[lang].disclaimer,
    };
  }

  // Ayurveda Sangam (Tridosha / Dhatu / Mental-Spiritual) quick guide
  if (/ayurveda sangam|tridosha|sapta dhatu|dhatu nourishment|त्रिदोष|आयुर्वेद संगम|ਤ੍ਰਿਦੋਸ਼/.test(combinedText)) {
    const dText = TRIDOSHA_AND_DHATU_MAP.tridosha
      .map((d) => `• ${d.label[lang]} (${d.numbers.join(', ')}): ${d.saltIds.join(', ')}`)
      .join('\n');
    const dhText = TRIDOSHA_AND_DHATU_MAP.dhatus
      .map((d) => `• ${d.label[lang]}: ${d.saltIds.join(', ')}`)
      .join('\n');
    return {
      stage: 'recommend',
      reply: `${dText}\n\n${dhText}`,
      primarySalts: [],
      supportiveSalts: [],
      bioCombinations: [],
      medicalConsultNote: EMERGENCY_COPY[lang].disclaimer,
    };
  }

  // Batch 3: Fixed Yin-Yang Pairing Atlas
  if (/pairing atlas|fixed pair|yin.?yang pair|यिन.?यांग जोड़ी|ਯਿਨ.?ਯਾਂਗ ਜੋੜੀ/.test(combinedText)) {
    const lines = YIN_YANG_FIXED_PAIRS.map(
      (p) => `• ${p.theme[lang]} (${p.axis[lang]}): ${p.yinSaltId} (YIN) ↔ ${p.yangSaltId} (YANG) — ${p.balanceInsight[lang]}`
    ).join('\n');
    return {
      stage: 'recommend',
      reply: `${YIN_YANG_MASTER_PRINCIPLE[lang]}\n\n${lines}`,
      primarySalts: [],
      supportiveSalts: [],
      bioCombinations: [],
      medicalConsultNote: EMERGENCY_COPY[lang].disclaimer,
    };
  }

  // Batch 3: 24-Hour Jeevan Ghadi, 6 Healing Sounds, Inner Smile, 7 Golden Habits
  if (/jeevan ghadi|organ clock|body clock|healing sound|inner smile|7 golden habits|जीवन.?घड़ी|उपचारक ध्वनि|स्वर्णिम आदत|ਜੀਵਨ.?ਘੜੀ/.test(combinedText)) {
    const clock = JEEVAN_GHADI_24H_CLOCK.map((s) => `• ${s.timeRange} ${s.organ[lang]}: ${s.focus[lang]}`).join('\n');
    const sounds = SIX_HEALING_SOUNDS.map((h) => `• ${h.element[lang]} (${h.sound}): ${h.quality[lang]}`).join('\n');
    const smile = INNER_SMILE_5_STEPS.map((st) => st[lang]).join(' · ');
    const habits = SEVEN_GOLDEN_HABITS.map((h) => h[lang]).join(' · ');
    return {
      stage: 'recommend',
      reply: `${JEEVAN_GHADI_DISCLAIMER[lang]}\n\n${clock}\n\n${sounds}\n\nInner Smile: ${smile}\n\n${habits}`,
      primarySalts: [],
      supportiveSalts: [],
      bioCombinations: [],
      medicalConsultNote: JEEVAN_GHADI_DISCLAIMER[lang],
    };
  }

  // Batch 3: Digital / Reels / Mobile Addiction
  if (/reels|mobile addiction|screen addiction|scrolling|doomscroll|notification check|रील्स|मोबाइल लत|ਸਕ੍ਰੀਨ ਆਦਤ|ਰੀਲਜ਼/.test(combinedText)) {
    const lines = DIGITAL_REELS_ADDICTION_REPERTORY.map(
      (d) => `• ${d.pattern[lang]} → ${d.saltIds.join(', ')} (${d.tip[lang]})`
    ).join('\n');
    return {
      stage: 'recommend',
      reply: lines,
      primarySalts: [
        { saltId: 'kali-phos', role: 'primary', reason: DIGITAL_REELS_ADDICTION_REPERTORY[0].tip[lang] },
      ],
      supportiveSalts: [
        { saltId: 'mag-phos', role: 'supportive', reason: DIGITAL_REELS_ADDICTION_REPERTORY[2].tip[lang] },
      ],
      bioCombinations: [],
      medicalConsultNote: EMERGENCY_COPY[lang].disclaimer,
    };
  }

  // Batch 3: Bioplasma & Hot 8 Method
  if (/bioplasma|hot 8|hot eight|hot mag phos|बायोप्लाज्मा|हॉट 8|ਬਾਇਓਪਲਾਜ਼ਮਾ/.test(combinedText)) {
    return {
      stage: 'recommend',
      reply: `${BIOPLASMA_NOTE[lang]}\n\n${HOT_8_MAG_PHOS_NOTE[lang]}`,
      primarySalts: [],
      supportiveSalts: [],
      bioCombinations: [{ code: 'BC-28', reason: BIOPLASMA_NOTE[lang] }],
      medicalConsultNote: EMERGENCY_COPY[lang].disclaimer,
    };
  }

  // Batch 3: Age Groups & Seasons quick guide
  if (/age group|which salt for elderly|salts by season|आयु वर्ग|ऋतु.*लवण|ਉਮਰ ਵਰਗ/.test(combinedText)) {
    const ages = AGE_GROUP_SALTS_GUIDE.map((a) => `• ${a.ageLabel[lang]}: ${a.saltIds.join(', ')} — ${a.guidance[lang]}`).join('\n');
    const seasons = SEASONS_SALTS_GUIDE.map((s) => `• ${s.season[lang]}: ${s.saltIds.join(', ')} — ${s.focus[lang]}`).join('\n');
    return {
      stage: 'recommend',
      reply: `${ages}\n\n${seasons}`,
      primarySalts: [],
      supportiveSalts: [],
      bioCombinations: [],
      medicalConsultNote: EMERGENCY_COPY[lang].disclaimer,
    };
  }

  // Stage 1: Interactive clarifying intake before recommending (unless already clarified or forced)
  const hasRichClues =
    combinedText.length > 90 &&
    MODALITY_BOOSTS.some((b) => b.patterns.some((p) => combinedText.includes(p)));

  if (userMessages.length === 1 && !forceRecommend && !hasRichClues) {
    const { reply, questions } = buildClarifyingQuestions(domain, lang);
    return {
      stage: 'clarify',
      reply,
      clarifyingQuestions: questions,
    };
  }

  // Stage 2: Score all 12 Tissue Salts & 28 Bio-Combinations
  const saltScores: Record<string, number> = {};
  const saltReasons: Record<string, Set<string>> = {};
  const bcScores: Record<string, number> = {};

  TISSUE_SALTS.forEach((s) => {
    saltScores[s.id] = 0;
    saltReasons[s.id] = new Set();
  });

  // 1. Keyword rule matching (built-in + enabled Admin Assistant rules)
  for (const rule of KEYWORD_RULES) {
    const hits = rule.keywords.filter((kw) => combinedText.includes(kw));
    if (hits.length > 0) {
      const weight = Math.min(2, hits.length);
      Object.entries(rule.salts).forEach(([id, score]) => {
        saltScores[id] = (saltScores[id] || 0) + score * weight;
      });
      Object.entries(rule.bcs).forEach(([code, score]) => {
        bcScores[code] = (bcScores[code] || 0) + score * weight;
      });
    }
  }

  // 1b. Admin-editable Assistant Knowledge Rules (applied when customized/enabled)
  const adminRules = getActiveAssistantRules();
  for (const rule of adminRules) {
    if (!rule.enabled || !rule.keywords?.length) continue;
    const hits = rule.keywords.filter((kw) => kw && combinedText.includes(kw.toLowerCase()));
    if (hits.length > 0) {
      const weight = Math.min(2, hits.length);
      rule.saltIds.forEach((id, idx) => {
        saltScores[id] = (saltScores[id] || 0) + (idx === 0 ? 5 : 3) * weight;
        if (rule.guidance[lang]) {
          if (!saltReasons[id]) saltReasons[id] = new Set();
          saltReasons[id].add(rule.guidance[lang]!);
        }
      });
      rule.bcCodes.forEach((code) => {
        bcScores[code] = (bcScores[code] || 0) + 4 * weight;
      });
    }
  }

  // 2. Modality & stage boosts
  for (const mod of MODALITY_BOOSTS) {
    if (mod.patterns.some((p) => combinedText.includes(p))) {
      Object.entries(mod.salts).forEach(([id, score]) => {
        saltScores[id] = (saltScores[id] || 0) + score;
      });
    }
  }

  // 3. Token overlap with Repertory, Salts guiding symptoms, Facial signs & Bio-Combinations
  const tokens = combinedText
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 3);

  for (const cat of REPERTORY_CATEGORIES) {
    for (const sym of cat.symptoms) {
      const hay = `${sym.label.en} ${sym.label.hi} ${sym.label.pa}`.toLowerCase();
      let overlap = 0;
      for (const tok of tokens) {
        if (hay.includes(tok)) overlap++;
      }
      if (overlap >= 2) {
        Object.entries(sym.saltWeights).forEach(([id, w]) => {
          saltScores[id] = (saltScores[id] || 0) + w * Math.min(3, overlap);
        });
      }
    }
  }

  for (const sign of getMergedFacialSigns()) {
    const hay = `${sign.signName.en} ${sign.signName.hi} ${sign.visualDescription.en} ${sign.visualDescription.hi}`.toLowerCase();
    let overlap = 0;
    for (const tok of tokens) {
      if (hay.includes(tok)) overlap++;
    }
    if (overlap >= 2) {
      saltScores[sign.saltDeficiencyId] = (saltScores[sign.saltDeficiencyId] || 0) + 4;
    }
  }

  // 3b. Verified Tongue Diagnosis indicator matching
  for (const ts of getMergedTongueSigns()) {
    const hay = `${ts.shortLabel.en} ${ts.shortLabel.hi} ${ts.shortLabel.pa} ${ts.appearance.en} ${ts.tasteOrSensation.en}`.toLowerCase();
    let overlap = 0;
    for (const tok of tokens) {
      if (hay.includes(tok)) overlap++;
    }
    if (overlap >= 2) {
      Object.entries(ts.saltWeights).forEach(([id, w]) => {
        saltScores[id] = (saltScores[id] || 0) + w * 1.5;
      });
      ts.bcCodes.forEach((c) => {
        bcScores[c] = (bcScores[c] || 0) + 3;
      });
    }
  }

  // 3c. Expandable Holistic Encyclopedia (cravings, seasons, zodiac, education, lab terms)
  for (const [sId, rec] of Object.entries(HOLISTIC_SALTS_DATA)) {
    const hay = `${rec.cravingsAversions.en} ${rec.cravingsAversions.hi} ${rec.cravingsAversions.pa} ${rec.educationLearning.en} ${rec.timeSeasonsAges.season.en} ${rec.zodiacInfo.signName.en} ${rec.zodiacInfo.signName.hi} ${rec.zodiacInfo.signName.pa} ${rec.labCorrelations.en} ${rec.ayurvedaElementsChakras.dosha.en}`.toLowerCase();
    let overlap = 0;
    for (const tok of tokens) {
      if (tok.length >= 4 && hay.includes(tok)) overlap++;
    }
    if (overlap >= 2) {
      saltScores[sId] = (saltScores[sId] || 0) + Math.min(6, overlap * 1.5);
    }
  }

  // 3d. Five Elements (Wu Xing), Meridians, Chakras, Whole Foods & Ayurvedic Herbs matching
  for (const [sId, entry] of Object.entries(FIVE_ELEMENTS_HERBS_DATA)) {
    const hay = `${entry.wuXingElement.en} ${entry.wuXingElement.hi} ${entry.wuXingElement.pa} ${entry.organPair.en} ${entry.meridianClock.en} ${entry.chakra.en} ${entry.ayurvedicHerbs.en} ${entry.ayurvedicHerbs.hi} ${entry.ayurvedicHerbs.pa} ${entry.wholeFoodSources.en} ${entry.wholeFoodSources.hi} ${entry.wholeFoodSources.pa}`.toLowerCase();
    let overlap = 0;
    for (const tok of tokens) {
      if (tok.length >= 4 && hay.includes(tok)) overlap++;
    }
    if (overlap >= 1) {
      saltScores[sId] = (saltScores[sId] || 0) + Math.min(5, overlap * 2);
    }
  }

  // 3d2. 4-Stage System, Daily 8-Slot & Mind-Map Mnemonics matching
  for (const st of FOUR_STAGE_SYSTEM) {
    const hay = `${st.title.en} ${st.title.hi} ${st.title.pa} ${st.subtitle.en}`.toLowerCase();
    if (tokens.some((tok) => tok.length >= 4 && hay.includes(tok))) {
      st.saltIds.forEach((id) => {
        saltScores[id] = (saltScores[id] || 0) + 2;
      });
    }
  }
  for (const m of MIND_MAP_MNEMONICS) {
    const hay = `${m.hook.en} ${m.hook.hi} ${m.hook.pa}`.toLowerCase();
    if (tokens.some((tok) => tok.length >= 4 && hay.includes(tok))) {
      saltScores[m.saltId] = (saltScores[m.saltId] || 0) + 2;
    }
  }
  for (const slot of DAILY_REGIMEN_8_SLOTS) {
    const hay = `${slot.slotLabel.en} ${slot.slotLabel.hi} ${slot.slotLabel.pa} ${slot.focus.en}`.toLowerCase();
    if (tokens.some((tok) => tok.length >= 5 && hay.includes(tok))) {
      saltScores[slot.saltId] = (saltScores[slot.saltId] || 0) + 2;
    }
  }

  // 3d3. Audited Batch 2: Food Cravings (11 categories), Clinical Summary & Mental/Spiritual Indications
  const cravingStopWords = new Set([
    'food', 'foods', 'items', 'item', 'drink', 'drinks', 'very', 'mix', 'high', 'protein',
    'general', 'water', 'cold', 'hot', 'rich', 'fatty', 'sweet', 'sour', 'salt', 'table',
    'soft', 'red', 'raw', 'eat', 'eating', 'stress', 'emotional', 'repeated', 'flavours',
    'excess', 'things', 'check', 'too', 'doctor', 'medical', 'review', 'required', 'consult',
    'diabetes', 'anemia', 'iron', 'for', 'and', 'the', 'with', 'bhajan',
    'भोजन', 'चीज़ें', 'पेय', 'आइटम', 'वाला', 'कराएं', 'आवश्यक', 'जांच', 'इच्छा', 'मीठे', 'खट्टी',
    'खारा', 'अधिक', 'कुछ', 'बार', 'खाने', 'तनाव', 'रात्रि', 'पानी', 'पीना', 'ठंडा', 'ठंडे', 'बहुत',
    'ਭੋਜਨ', 'ਚੀਜ਼ਾਂ', 'ਇੱਛਾ', 'ਪਾਣੀ', 'ਪੀਣਾ', 'ਠੰਢੇ', 'ਠੰਢਾ', 'ਵਾਲਾ', 'ਜ਼ਰੂਰੀ', 'ਜਾਂਚ',
  ]);
  let cravingMatched = false;
  for (const cat of MASTER_CRAVINGS_CATEGORIES) {
    for (const item of cat.items) {
      const stripNotes = (txt: string) => txt.replace(/\([^)]*\)/g, ' ');
      const rawHay = `${stripNotes(item.item.en)} ${stripNotes(item.item.hi)} ${stripNotes(item.item.pa)}`.toLowerCase();
      const distinctiveTokens = rawHay
        .split(/[\s/,&-]+/)
        .map((w) => w.trim())
        .filter((w) => w.length >= 3 && !cravingStopWords.has(w));
      if (distinctiveTokens.some((w) => combinedText.includes(w))) {
        cravingMatched = true;
        item.saltIds.forEach((id) => {
          saltScores[id] = (saltScores[id] || 0) + 4.5;
        });
      }
    }
  }
  for (const [sId, info] of Object.entries(CLINICAL_SUMMARY_12)) {
    const hay = `${info.constitutionalDisorder.en} ${info.worseBy.en} ${info.betterBy.en} ${info.mentalSpiritual
      .map((m) => `${m.en} ${m.hi} ${m.pa}`)
      .join(' ')} ${info.faceQuickSigns.en} ${info.faceQuickSigns.hi}`.toLowerCase();
    let overlap = 0;
    for (const tok of tokens) {
      if (tok.length >= 4 && hay.includes(tok)) overlap++;
    }
    if (overlap >= 2) {
      saltScores[sId] = (saltScores[sId] || 0) + Math.min(5, overlap * 1.5);
    }
  }

  // 3d4. Batch 3 Extended Cravings (banana, ice chewing w/ anemia flag, bitter, pungent, starch)
  let iceAnemiaFlag = false;
  for (const ec of EXTENDED_CRAVINGS_BATCH3) {
    const rawHay = `${ec.craving.en} ${ec.craving.hi} ${ec.craving.pa}`.toLowerCase();
    const distinctive = rawHay
      .split(/[\s/,&-]+/)
      .map((w) => w.trim())
      .filter((w) => w.length >= 3 && !cravingStopWords.has(w));
    if (distinctive.some((w) => combinedText.includes(w))) {
      cravingMatched = true;
      if (ec.id === 'ec_ice') iceAnemiaFlag = true;
      ec.saltIds.forEach((id) => {
        saltScores[id] = (saltScores[id] || 0) + 4;
      });
    }
  }

  // 3e. Pregnancy Months 1–9 schedule matching (safety-first educational context)
  const isPregnancyQuery =
    combinedText.includes('pregnancy') ||
    combinedText.includes('pregnant') ||
    combinedText.includes('trimester') ||
    combinedText.includes('गर्भ') ||
    combinedText.includes('ਗਰਭ');
  if (isPregnancyQuery) {
    for (const m of PREGNANCY_MONTH_GUIDES) {
      const monthMatch =
        new RegExp(`\\bmonth\\s*${m.month}\\b`, 'i').test(combinedText) ||
        combinedText.includes(`माह ${m.month}`) ||
        combinedText.includes(`ਮਹੀਨਾ ${m.month}`);
      if (monthMatch) {
        m.recommendedSalts.forEach((id) => {
          saltScores[id] = (saltScores[id] || 0) + 5;
        });
      }
    }
  }

  for (const bc of BIO_COMBINATIONS) {
    const hay = `${bc.title.en} ${bc.title.hi} ${bc.indications.en.join(' ')} ${bc.indications.hi.join(' ')}`.toLowerCase();
    let overlap = 0;
    for (const tok of tokens) {
      if (hay.includes(tok)) overlap++;
    }
    if (overlap >= 1) {
      bcScores[bc.code] = (bcScores[bc.code] || 0) + overlap * 2;
    }
  }

  for (const combo of NEW_ERA_COMBINATIONS) {
    const hay = `${combo.focus.en} ${combo.focus.hi} ${combo.focus.pa}`.toLowerCase();
    let overlap = 0;
    for (const tok of tokens) {
      if (hay.includes(tok)) overlap++;
    }
    if (overlap >= 2) {
      const boost = Math.min(4, overlap * 1.5);
      for (const saltId of combo.saltIds) {
        if (saltScores[saltId] !== undefined) {
          saltScores[saltId] += boost;
        }
      }
    }
  }

  // 4. Gentle Prakriti constitutional alignment
  if (prakriti) {
    const p = prakriti.toLowerCase();
    if (p.includes('vata')) {
      saltScores['kali-phos'] += 1.5;
      saltScores['mag-phos'] += 1.5;
      saltScores['calc-fluor'] += 1;
    }
    if (p.includes('pitta')) {
      saltScores['nat-phos'] += 1.5;
      saltScores['ferr-phos'] += 1.5;
      saltScores['nat-sulph'] += 1;
    }
    if (p.includes('kapha')) {
      saltScores['kali-mur'] += 1.5;
      saltScores['kali-sulph'] += 1.5;
      saltScores['calc-sulph'] += 1;
    }
  }

  // Fallback if query is very broad/unmatched -> constitutional vitality triad
  const maxSaltScore = Math.max(...Object.values(saltScores));
  if (maxSaltScore < 2) {
    saltScores['ferr-phos'] += 4;
    saltScores['kali-phos'] += 4;
    saltScores['calc-phos'] += 3;
    bcScores['BC-28'] = (bcScores['BC-28'] || 0) + 6;
  }

  const rankedSalts = TISSUE_SALTS.map((salt) => ({
    salt,
    score: saltScores[salt.id] || 0,
  }))
    .sort((a, b) => b.score - a.score)
    .filter((item) => item.score > 0);

  const primaryList = rankedSalts.slice(0, 2);
  const supportiveList = rankedSalts.slice(2, 4);

  const primarySalts: AssistantSaltRecommendation[] = primaryList.map(({ salt }) => ({
    saltId: salt.id,
    role: 'primary',
    reason: `${salt.tagline[lang]} — ${salt.guidingSymptoms[lang][0] || salt.physiologicalAffinity[lang]}`,
  }));

  const supportiveSalts: AssistantSaltRecommendation[] = supportiveList.map(({ salt }) => ({
    saltId: salt.id,
    role: 'supportive',
    reason: `${salt.tagline[lang]} — ${salt.guidingSymptoms[lang][0] || salt.physiologicalAffinity[lang]}`,
  }));

  const rankedBcs = Object.entries(bcScores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([code]) => BIO_COMBINATIONS.find((b) => b.code === code))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  const bioCombinations: AssistantBioCombinationRec[] = rankedBcs.map((bc) => ({
    code: bc.code,
    reason: `${bc.title[lang]} — ${bc.indications[lang].slice(0, 2).join(', ')}`,
  }));

  const replyText: Record<Language, string> = {
    hi: 'आपके लक्षणों और अवस्था के आधार पर डॉ. शूस्लर बायोकेमिक पद्धति के अनुसार ये प्रमुख ऊतक लवण व बायो-योग उपयुक्त हैं:',
    pa: 'ਤੁਹਾਡੇ ਲੱਛਣਾਂ ਅਤੇ ਅਵਸਥਾ ਦੇ ਆਧਾਰ ਤੇ ਡਾ. ਸ਼ੂਸਲਰ ਬਾਇਓਕੈਮਿਕ ਪ੍ਰਣਾਲੀ ਅਨੁਸਾਰ ਇਹ ਲੂਣ ਅਤੇ ਬਾਇਓ-ਯੋਗ ਢੁਕਵੇਂ ਹਨ:',
    en: 'Based on your symptoms and modalities, here is the matched Dr. Schussler Biochemic tissue salt and Bio-Combination guidance:',
  };

  const potencyText: Record<Language, string> = {
    hi: 'सामान्य शैक्षिक मार्गदर्शन: 6X क्षमता अधिकांश दैनिक व सामान्य लक्षणों में उपयोगी मानी जाती है (हल्के गुनगुने पानी में घोलकर या चिकित्सक के निर्देशानुसार लें)। तीव्र शुरुआत में चिकित्सक 3X/6X की अंतराल खुराक की सलाह देते हैं।',
    pa: 'ਆਮ ਜਾਣਕਾਰੀ: 6X ਸ਼ਕਤੀ ਰੋਜ਼ਾਨਾ ਤੇ ਆਮ ਲੱਛਣਾਂ ਲਈ ਸਟੈਂਡਰਡ ਮੰਨੀ ਜਾਂਦੀ ਹੈ (ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਜਾਂ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਅਨੁਸਾਰ ਲਓ)।',
    en: 'General educational reference: 6X potency is standard for everyday tissue replenishment (dissolved in warm water or taken under practitioner guidance); 3X/12X is chosen according to acute vs. nerve affinity.',
  };

  const pediatricText: Record<Language, string> = {
    hi: 'शिशु/बाल सुरक्षा: 0–5 वर्ष के छोटे बच्चों को कभी भी सूखी साबुत गोली न दें—गोलियां हमेशा स्वच्छ गुनगुने पानी में पूरी तरह घोलकर चम्मच से दें।',
    pa: 'ਬਾਲ ਸੁਰੱਖਿਆ: 0–5 ਸਾਲ ਦੇ ਛੋਟੇ ਬੱਚਿਆਂ ਨੂੰ ਕਦੇ ਵੀ ਸੁੱਕੀ ਗੋਲੀ ਨਾ ਦਿਓ—ਹਮੇਸ਼ਾ ਸਾਫ਼ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਚੰਗੀ ਤਰ੍ਹਾਂ ਘੋਲ ਕੇ ਚਮਚ ਨਾਲ ਦਿਓ।',
    en: 'Pediatric Safety: Never give whole dry tablets to children aged 0–5 years—always dissolve tablets completely in clean lukewarm water first.',
  };

  const lifestyleText: Record<Language, string> = {
    hi: cravingMatched
      ? `${CRAVING_FINAL_REMINDER.hi} · भोजन, चाय, कॉफी से 15–30 मिनट अंतर रखें।`
      : 'सहायक नियम: दवा लेने से 15 मिनट पहले और बाद में तेज गंध (कॉफी, कच्चा प्याज, पुदीना) से बचें तथा गुनगुना जल पिएं।',
    pa: cravingMatched
      ? `${CRAVING_FINAL_REMINDER.pa} · ਖਾਣੇ ਤੇ ਚਾਹ/ਕੌਫੀ ਤੋਂ 15–30 ਮਿੰਟ ਫ਼ਰਕ ਰੱਖੋ।`
      : 'ਸਹਾਇਕ ਨਿਯਮ: ਦਵਾਈ ਤੋਂ 15 ਮਿੰਟ ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ ਵਿੱਚ ਤੇਜ਼ ਖੁਸ਼ਬੂ/ਕੌਫੀ ਤੋਂ ਪਰਹੇਜ਼ ਕਰੋ ਅਤੇ ਕੋਸਾ ਪਾਣੀ ਪੀਓ।',
    en: cravingMatched
      ? `${CRAVING_FINAL_REMINDER.en} · Keep a 15–30 min gap from food, coffee, and mint.`
      : 'Supportive Care: Keep a 15-minute gap from strong flavors (coffee, mint, raw onion) and maintain steady warm hydration.',
  };

  const consultText: Record<Language, string> = {
    hi: iceAnemiaFlag
      ? '⚠️ अनिवार्य डॉक्टरी जांच: बर्फ चबाने की इच्छा (Pagophagia) आयरन की कमी / एनीमिया का संकेत हो सकती है—कृपया हीमोग्लोबिन व फेरिटिन जांच अवश्य कराएं।'
      : 'स्वास्थ्य अस्वीकरण: यह जानकारी केवल शैक्षिक मार्गदर्शन है। तेज बुखार, सांस की तकलीफ, सीने में दर्द, बेहोशी या 3 दिन से अधिक बने रहने वाले लक्षणों में तुरंत योग्य डॉक्टर से परामर्श लें।',
    pa: iceAnemiaFlag
      ? '⚠️ ਲਾਜ਼ਮੀ ਡਾਕਟਰੀ ਜਾਂਚ: ਬਰਫ਼ ਚਬਾਉਣ ਦੀ ਇੱਛਾ ਆਇਰਨ ਦੀ ਕਮੀ / ਅਨੀਮੀਆ ਦਾ ਸੰਕੇਤ ਹੋ ਸਕਦੀ ਹੈ—ਕਿਰਪਾ ਕਰਕੇ ਹੀਮੋਗਲੋਬਿਨ ਟੈਸਟ ਕਰਵਾਓ।'
      : 'ਸਿਹਤ ਸਲਾਹ: ਇਹ ਜਾਣਕਾਰੀ ਸਿਰਫ਼ ਸਿੱਖਿਆ ਲਈ ਹੈ। ਤੇਜ਼ ਬੁਖਾਰ, ਸਾਹ ਦੀ ਤਕਲੀਫ਼, ਛਾਤੀ ਵਿੱਚ ਦਰਦ ਜਾਂ ਗੰਭੀਰ ਲੱਛਣਾਂ ਵਿੱਚ ਤੁਰੰਤ ਯੋਗ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।',
    en: iceAnemiaFlag
      ? '⚠️ Mandatory Medical Check: Craving/chewing ice (pagophagia) may indicate iron-deficiency anemia—please check Hemoglobin & Ferritin with a physician.'
      : 'Wellness Disclaimer: Educational reference only. Consult a qualified physician promptly for high fever, chest pain, breathing trouble, severe pain, or persistent symptoms.',
  };

  return {
    stage: 'recommend',
    reply: replyText[lang],
    primarySalts,
    supportiveSalts,
    bioCombinations,
    potencyGuidance: potencyText[lang],
    pediatricSafety: pediatricText[lang],
    lifestyleTip: lifestyleText[lang],
    medicalConsultNote: consultText[lang],
  };
}
