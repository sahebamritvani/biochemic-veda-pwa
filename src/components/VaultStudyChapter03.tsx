import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  FilePlus2,
  FlaskConical,
  Search,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { AssistantCaseFormPrefill, Language, VaultTab } from '../types';
import { isTtsSupported, speakText, stopTts } from '../utils/speechTts';

interface VaultStudyChapter03Props {
  lang: Language;
  onSelectChapter: (chapter: 'index' | 1 | 2 | 3 | 4 | 5 | 6) => void;
  onNavigateVault: (tab: VaultTab, saltId?: string) => void;
  onFillCaseForm?: (prefill: AssistantCaseFormPrefill) => void;
  playChime?: () => void;
}

type SaltCategory = 'all' | 'bones' | 'inflammation' | 'nerves' | 'detox';

interface SaltThemeStyle {
  border: string;
  activeBorder: string;
  bgTint: string;
  badgeBg: string;
  badgeText: string;
  iconBg: string;
  accentHex: string;
  softHex: string;
}

interface Chapter03SaltEntry {
  id: string;
  number: number;
  category: Exclude<SaltCategory, 'all'>;
  potency: string;
  theme: SaltThemeStyle;
  name: Record<Language, string>;
  shortName: Record<Language, string>;
  themeBadge: Record<Language, string>;
  svgCaption: Record<Language, string>;
  coreSummary: Record<Language, string>;
  primaryRoleAndAffinity: Record<Language, string>;
  keySymptoms: Record<Language, string[]>;
  worseFrom: Record<Language, string[]>;
  betterFrom: Record<Language, string[]>;
  dosageNote: Record<Language, string>;
}

const SALTS_CHAPTER_DATA: Chapter03SaltEntry[] = [
  {
    id: 'calc-fluor',
    number: 1,
    category: 'bones',
    potency: '6X / 12X',
    theme: {
      border: 'border-amber-500/35',
      activeBorder: 'border-amber-600 ring-2 ring-amber-500/25',
      bgTint: 'bg-amber-500/8',
      badgeBg: 'bg-amber-500/15 border border-amber-500/35',
      badgeText: 'text-amber-900 dark:text-amber-200',
      iconBg: 'bg-amber-50 border border-amber-300 dark:bg-amber-950/40 dark:border-amber-700/50',
      accentHex: '#B45309',
      softHex: '#FEF3C7',
    },
    name: {
      en: 'Calcarea Fluorica',
      hi: 'कैल्केरिया फ्लोरीका',
      pa: 'ਕੈਲਕੇਰੀਆ ਫਲੋਰੀਕਾ',
    },
    shortName: {
      en: 'Calc. Fluor.',
      hi: 'कैल. फ्लोर.',
      pa: 'ਕੈਲ. ਫਲੋਰ.',
    },
    themeBadge: {
      en: 'Amber · Elasticity & Bone',
      hi: 'अस्थि एवं लचीलापन',
      pa: 'ਹੱਡੀ ਅਤੇ ਲਚਕਤਾ',
    },
    svgCaption: {
      en: 'Bone & Elasticity',
      hi: 'हड्डी व लचीलापन',
      pa: 'ਹੱਡੀ ਤੇ ਲਚਕਤਾ',
    },
    coreSummary: {
      en: 'Bones, tooth enamel, varicose veins, hard lumps, cracked heels.',
      hi: 'हड्डियां, दांतों का एनेमल, उभरी शिराएं, कठोर गांठें, फटी एड़ियां।',
      pa: 'ਹੱਡੀਆਂ, ਦੰਦਾਂ ਦੀ ਪਰਤ, ਫੁੱਲੀਆਂ ਨਾੜਾਂ, ਸਖ਼ਤ ਗਿਲਟੀਆਂ, ਫਟੀਆਂ ਅੱਡੀਆਂ।',
    },
    primaryRoleAndAffinity: {
      en: 'Restores natural elasticity and tone in elastic fibers, periosteum (bone surface), tooth enamel, vein walls, and pelvic ligaments.',
      hi: 'शरीर के लोचदार तंतुओं, हड्डियों की बाहरी झिल्ली, दांतों की सुरक्षा परत (एनेमल), शिराओं की दीवारों तथा स्नायु बंधनों में प्राकृतिक कसाव व लचीलापन लौटाता है।',
      pa: 'ਸਰੀਰ ਦੇ ਲਚਕੀਲੇ ਰੇਸ਼ਿਆਂ, ਹੱਡੀਆਂ ਦੀ ਬਾਹਰੀ ਪਰਤ, ਦੰਦਾਂ ਦੇ ਐਨਾਮਲ, ਨਾੜਾਂ ਦੀਆਂ ਕੰਧਾਂ ਅਤੇ ਅੰਦਰੂਨੀ ਪੱਠਿਆਂ ਵਿੱਚ ਕੁਦਰਤੀ ਕਸਾਵਟ ਤੇ ਲਚਕ ਵਾਪਸ ਲਿਆਉਂਦਾ ਹੈ।',
    },
    keySymptoms: {
      en: [
        'Weak tooth enamel, cavities, or loose teeth',
        'Swollen, twisted varicose veins or painful piles',
        'Stony-hard glandular lumps or bone spurs',
        'Deep, dry painful cracks on palms and heels',
      ],
      hi: [
        'दांतों का एनेमल घिसना, सड़न या दांतों का ढीला पड़ना',
        'पैरों की नीली उभरी हुई शिराएं (वैरिकोज़) व कठोर बवासीर',
        'पत्थर जैसी कठोर ग्रंथि गांठें या हड्डी का बढ़ना',
        'हथेलियों और एड़ियों में गहरी दर्दनाक दरारें (बिवाइयां)',
      ],
      pa: [
        'ਦੰਦਾਂ ਦੀ ਬਾਹਰੀ ਪਰਤ ਖੁਰਨਾ, ਕੀੜਾ ਲੱਗਣਾ ਜਾਂ ਦੰਦ ਹਿੱਲਣਾ',
        'ਲੱਤਾਂ ਦੀਆਂ ਫੁੱਲੀਆਂ ਹੋਈਆਂ ਨਸਾਂ ਅਤੇ ਦਰਦਨਾਕ ਬਵਾਸੀਰ',
        'ਪੱਥਰ ਵਰਗੀਆਂ ਸਖ਼ਤ ਗਿਲਟੀਆਂ ਜਾਂ ਹੱਡੀ ਦਾ ਵਧਣਾ',
        'ਤਲੀਆਂ ਅਤੇ ਅੱਡੀਆਂ ਵਿੱਚ ਡੂੰਘੀਆਂ ਦਰਦਨਾਕ ਤਰੇੜਾਂ',
      ],
    },
    worseFrom: {
      en: ['Cold damp weather', 'Starting to move after rest'],
      hi: ['ठंडा व नमी भरा मौसम', 'आराम के बाद चलना शुरू करते समय'],
      pa: ['ਠੰਢਾ ਤੇ ਸਿੱਲ੍ਹਾ ਮੌਸਮ', 'ਆਰਾਮ ਤੋਂ ਬਾਅਦ ਤੁਰਨਾ ਸ਼ੁਰੂ ਕਰਨ ਵੇਲੇ'],
    },
    betterFrom: {
      en: ['Warmth & hot fomentation', 'Continuous gentle movement'],
      hi: ['गर्माहट और हल्की सिंकाई से', 'लगातार धीरे-धीरे चलते रहने से'],
      pa: ['ਨਿੱਘ ਅਤੇ ਗਰਮ ਸੇਕ ਨਾਲ', 'ਲਗਾਤਾਰ ਹੌਲੀ-ਹੌਲੀ ਚੱਲਦੇ ਰਹਿਣ ਨਾਲ'],
    },
    dosageNote: {
      en: '6X for tooth enamel & cracks; 12X for hard lumps & bone spurs (4 tablets, 3 times daily).',
      hi: 'दांतों व एड़ियों हेतु 6X तथा कठोर गांठों हेतु 12X (४ गोलियां दिन में ३ बार)।',
      pa: 'ਦੰਦਾਂ ਤੇ ਅੱਡੀਆਂ ਲਈ 6X ਅਤੇ ਸਖ਼ਤ ਗਿਲਟੀਆਂ ਲਈ 12X (੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩ ਵਾਰ)।',
    },
  },
  {
    id: 'calc-phos',
    number: 2,
    category: 'bones',
    potency: '6X / 12X',
    theme: {
      border: 'border-emerald-500/35',
      activeBorder: 'border-emerald-600 ring-2 ring-emerald-500/25',
      bgTint: 'bg-emerald-500/8',
      badgeBg: 'bg-emerald-500/15 border border-emerald-500/35',
      badgeText: 'text-emerald-900 dark:text-emerald-200',
      iconBg: 'bg-emerald-50 border border-emerald-300 dark:bg-emerald-950/40 dark:border-emerald-700/50',
      accentHex: '#059669',
      softHex: '#D1FAE5',
    },
    name: {
      en: 'Calcarea Phosphorica',
      hi: 'कैल्केरिया फॉस्फोरिका',
      pa: 'ਕੈਲਕੇਰੀਆ ਫਾਸਫੋਰਿਕਾ',
    },
    shortName: {
      en: 'Calc. Phos.',
      hi: 'कैल. फॉस.',
      pa: 'ਕੈਲ. ਫਾਸ.',
    },
    themeBadge: {
      en: 'Emerald · Growth & Blood',
      hi: 'विकास एवं रक्त निर्माण',
      pa: 'ਵਾਧਾ ਅਤੇ ਖੂਨ ਨਿਰਮਾਣ',
    },
    svgCaption: {
      en: 'Growing Cell & Blood',
      hi: 'कोशिका व रक्त विकास',
      pa: 'ਵਧਦਾ ਸੈੱਲ ਤੇ ਖੂਨ',
    },
    coreSummary: {
      en: 'Child growth, teething, anemia, bone healing, recovery tonic.',
      hi: 'बच्चों का विकास, दांत निकलना, रक्ताल्पता, हड्डी जुड़ना, स्वास्थ्यवर्धक टॉनिक।',
      pa: 'ਬੱਚਿਆਂ ਦਾ ਵਾਧਾ, ਦੰਦ ਨਿਕਲਣਾ, ਖੂਨ ਦੀ ਘਾਟ, ਹੱਡੀ ਜੁੜਨਾ, ਤਾਕਤਵਰ ਖੁਰਾਕ।',
    },
    primaryRoleAndAffinity: {
      en: 'Primary cell-builder and nutritional tissue salt acting on bone matrix, marrow, teeth, red blood corpuscles, and digestive assimilation.',
      hi: 'नव-कोशिका निर्माण का प्रमुख खनिज लवण जो हड्डियों के ढांचे, अस्थि-मज्जा, दांतों, लाल रक्त कणों तथा पाचन अवशोषण को सशक्त बनाता है।',
      pa: 'ਨਵੇਂ ਸੈੱਲਾਂ ਦੇ ਨਿਰਮਾਣ ਦਾ ਮੁੱਖ ਖਣਿਜ ਜੋ ਹੱਡੀਆਂ ਦੇ ਢਾਂਚੇ, ਹੱਡੀ-ਮਿੱਝ, ਦੰਦਾਂ, ਲਾਲ ਖੂਨ ਦੇ ਕਣਾਂ ਅਤੇ ਭੋਜਨ ਦੇ ਪਚਣ ਨੂੰ ਤਾਕਤ ਦਿੰਦਾ ਹੈ।',
    },
    keySymptoms: {
      en: [
        'Slow teething or delayed walking in growing children',
        'Slow-healing bone fractures and growing bone pains',
        'Pale face, weakness, anemia, and post-illness exhaustion',
        'Schoolchild headaches from mental growth strain',
      ],
      hi: [
        'बढ़ते बच्चों में देर से दांत निकलना या देरी से चलना सीखना',
        'टूटी हुई हड्डी का धीरे जुड़ना तथा बढ़ते बच्चों में पैरों का दर्द',
        'चेहरे पर पीलापन, खून की कमी और बीमारी के बाद कमज़ोरी',
        'पढ़ाई के मानसिक दबाव से विद्यार्थियों को होने वाला सिरदर्द',
      ],
      pa: [
        'ਬੱਚਿਆਂ ਦੇ ਦੰਦ ਦੇਰ ਨਾਲ ਨਿਕਲਣਾ ਜਾਂ ਦੇਰ ਨਾਲ ਤੁਰਨਾ ਸਿੱਖਣਾ',
        'ਟੁੱਟੀ ਹੋਈ ਹੱਡੀ ਦਾ ਹੌਲੀ ਜੁੜਨਾ ਅਤੇ ਵਧਦੀ ਉਮਰ ਦੇ ਹੱਡੀ ਦਰਦ',
        'ਚਿਹਰੇ ਦਾ ਪੀਲਾਪਣ, ਖੂਨ ਦੀ ਘਾਟ ਅਤੇ ਬੀਮਾਰੀ ਤੋਂ ਬਾਅਦ ਦੀ ਕਮਜ਼ੋਰੀ',
        'ਪੜ੍ਹਾਈ ਦੇ ਬੋਝ ਕਾਰਨ ਬੱਚਿਆਂ ਨੂੰ ਹੋਣ ਵਾਲਾ ਸਿਰ ਦਰਦ',
      ],
    },
    worseFrom: {
      en: ['Cold damp breezes', 'Melting snow and weather shifts'],
      hi: ['ठंडी नम हवा से', 'बदलते मौसम व नमी में'],
      pa: ['ਠੰਢੀ ਤੇ ਸਿੱਲ੍ਹੀ ਹਵਾ ਨਾਲ', 'ਮੌਸਮ ਬਦਲਣ ਤੇ ਨਮੀ ਵਿੱਚ'],
    },
    betterFrom: {
      en: ['Warm dry climate', 'Warm nourishing rest'],
      hi: ['गर्म और शुष्क मौसम में', 'पौष्टिक विश्राम से'],
      pa: ['ਗਰਮ ਅਤੇ ਖੁਸ਼ਕ ਮੌਸਮ ਵਿੱਚ', 'ਪੌਸ਼ਟਿਕ ਆਰਾਮ ਨਾਲ'],
    },
    dosageNote: {
      en: '6X daily tonic (Adults: 4 tabs 3× daily; Children teething/growth: 2 tabs 3× daily).',
      hi: 'दैनिक पोषण शक्ति 6X (वयस्क: ४ गोलियां ३ बार; बच्चे: २ गोलियां ३ बार)।',
      pa: 'ਰੋਜ਼ਾਨਾ ਤਾਕਤ 6X (ਬਾਲਗ: ੪ ਗੋਲੀਆਂ ੩ ਵਾਰ; ਬੱਚੇ: ੨ ਗੋਲੀਆਂ ੩ ਵਾਰ)।',
    },
  },
  {
    id: 'calc-sulph',
    number: 3,
    category: 'detox',
    potency: '6X / 12X',
    theme: {
      border: 'border-yellow-500/40',
      activeBorder: 'border-yellow-600 ring-2 ring-yellow-500/25',
      bgTint: 'bg-yellow-500/10',
      badgeBg: 'bg-yellow-500/18 border border-yellow-500/40',
      badgeText: 'text-yellow-900 dark:text-yellow-200',
      iconBg: 'bg-yellow-50 border border-yellow-300 dark:bg-yellow-950/40 dark:border-yellow-700/50',
      accentHex: '#CA8A04',
      softHex: '#FEF9C3',
    },
    name: {
      en: 'Calcarea Sulphurica',
      hi: 'कैल्केरिया सल्फ्यूरिका',
      pa: 'ਕੈਲਕੇਰੀਆ ਸਲਫਿਊਰਿਕਾ',
    },
    shortName: {
      en: 'Calc. Sulph.',
      hi: 'कैल. सल्फ.',
      pa: 'ਕੈਲ. ਸਲਫ.',
    },
    themeBadge: {
      en: 'Yellow · Blood Purifier',
      hi: 'रक्त शोधक एवं शुद्धि',
      pa: 'ਖੂਨ ਸ਼ੁੱਧਕ ਅਤੇ ਸਫ਼ਾਈ',
    },
    svgCaption: {
      en: 'Skin & Cleansing Drop',
      hi: 'त्वचा व शुद्धि बूंद',
      pa: 'ਚਮੜੀ ਤੇ ਸ਼ੁੱਧੀ ਬੂੰਦ',
    },
    coreSummary: {
      en: 'Blood purifier, thick yellow pus, boils, acne, slow-healing wounds.',
      hi: 'रक्त शोधक, गाढ़ा पीला मवाद, फोड़े-फुंसी, मुंहासे, देर से भरने वाले घाव।',
      pa: 'ਖੂਨ ਸਾਫ਼ ਕਰਨ ਵਾਲਾ, ਗਾੜ੍ਹਾ ਪੀਲਾ ਰੇਸ਼ਾ, ਫੋੜੇ-ਫਿੰਸੀਆਂ, ਮੁਹਾਂਸੇ, ਹੌਲੀ ਭਰਦੇ ਜ਼ਖ਼ਮ।',
    },
    primaryRoleAndAffinity: {
      en: 'Acts as a systemic blood purifier and connective-tissue cleanser, clearing thick yellow purulent discharges once an abscess has opened.',
      hi: 'रक्त को शुद्ध करने और ऊतकों की गंदगी बाहर निकालने वाला लवण, जो घाव या फोड़े के फूटने के बाद गाढ़े पीले मवाद को सुखाकर त्वचा को शीघ्र भरता है।',
      pa: 'ਖੂਨ ਨੂੰ ਸਾਫ਼ ਕਰਨ ਅਤੇ ਚਮੜੀ ਤੇ ਅੰਦਰੂਨੀ ਟਿਸ਼ੂਆਂ ਦੀ ਗੰਦਗੀ ਬਾਹਰ ਕੱਢਣ ਵਾਲਾ ਲੂਣ, ਜੋ ਫੋੜੇ ਫੁੱਟਣ ਮਗਰੋਂ ਗਾੜ੍ਹੇ ਪੀਲੇ ਰੇਸ਼ੇ ਨੂੰ ਸੁਕਾ ਕੇ ਜ਼ਖ਼ਮ ਭਰਦਾ ਹੈ।',
    },
    keySymptoms: {
      en: [
        'Thick, lumpy, yellow pus that continues oozing without healing',
        'Recurrent teenage acne, pimples, and yellow-scabbed eczema',
        'Open boils, slow-healing cuts, or burning soles of feet',
        'Thick yellow discharge from ears, eyes, or nasal sinuses',
      ],
      hi: [
        'लंबे समय तक बहने वाला गाढ़ा, पीला मवाद जो जल्दी न सूखे',
        'बार-बार निकलने वाले कील-मुंहासे तथा पीली पपड़ी वाले चर्म रोग',
        'फूट चुके फोड़े, देर से भरने वाले घाव या तलवों में जलन',
        'नाक, कान या आंखों से गाढ़ा पीला स्राव आना',
      ],
      pa: [
        'ਲੰਬੇ ਸਮੇਂ ਤੱਕ ਵਗਦਾ ਰਹਿਣ ਵਾਲਾ ਗਾੜ੍ਹਾ ਪੀਲਾ ਰੇਸ਼ਾ ਜਾਂ ਪੀਕ',
        'ਵਾਰ-ਵਾਰ ਹੋਣ ਵਾਲੇ ਮੁਹਾਂਸੇ, ਫਿੰਸੀਆਂ ਅਤੇ ਪੀਲੀ ਪਪੜੀ ਵਾਲੇ ਚਮੜੀ ਰੋਗ',
        'ਫੁੱਟੇ ਹੋਏ ਫੋੜੇ, ਦੇਰੀ ਨਾਲ ਭਰਨ ਵਾਲੇ ਜ਼ਖ਼ਮ ਜਾਂ ਪੈਰਾਂ ਦੀਆਂ ਤਲੀਆਂ ਵਿੱਚ ਸੜਨ',
        'ਨੱਕ, ਕੰਨ ਜਾਂ ਅੱਖਾਂ ਵਿੱਚੋਂ ਗਾੜ੍ਹਾ ਪੀਲਾ ਪਾਣੀ ਵਗਣਾ',
      ],
    },
    worseFrom: {
      en: ['Warm stuffy rooms', 'Getting wet or damp heat'],
      hi: ['बंद गर्म कमरों से', 'भीगने या उमस भरी गर्मी से'],
      pa: ['ਬੰਦ ਗਰਮ ਕਮਰੇ ਵਿੱਚ', 'ਭਿੱਜਣ ਜਾਂ ਹੁੰਮਸ ਵਾਲੀ ਗਰਮੀ ਨਾਲ'],
    },
    betterFrom: {
      en: ['Fresh open cool air', 'Dry weather and free drainage'],
      hi: ['ताज़ी खुली ठंडी हवा से', 'स्वच्छ व शुष्क वातावरण में'],
      pa: ['ਤਾਜ਼ੀ ਖੁੱਲ੍ਹੀ ਠੰਢੀ ਹਵਾ ਨਾਲ', 'ਸਾਫ਼ ਤੇ ਖੁਸ਼ਕ ਮੌਸਮ ਵਿੱਚ'],
    },
    dosageNote: {
      en: '6X (4 tablets 3× daily) after pus discharge begins until wound heals cleanly.',
      hi: 'मवाद बहना शुरू होने पर 6X की ४ गोलियां दिन में ३ बार स्वच्छ घाव भरने तक।',
      pa: 'ਰੇਸ਼ਾ ਨਿਕਲਣਾ ਸ਼ੁਰੂ ਹੋਣ ਤੇ 6X ਦੀਆਂ ੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩ ਵਾਰ ਜ਼ਖ਼ਮ ਭਰਨ ਤੱਕ।',
    },
  },
  {
    id: 'ferr-phos',
    number: 4,
    category: 'inflammation',
    potency: '6X / 12X',
    theme: {
      border: 'border-rose-500/35',
      activeBorder: 'border-rose-600 ring-2 ring-rose-500/25',
      bgTint: 'bg-rose-500/8',
      badgeBg: 'bg-rose-500/15 border border-rose-500/35',
      badgeText: 'text-rose-900 dark:text-rose-200',
      iconBg: 'bg-rose-50 border border-rose-300 dark:bg-rose-950/40 dark:border-rose-700/50',
      accentHex: '#E11D48',
      softHex: '#FFE4E6',
    },
    name: {
      en: 'Ferrum Phosphoricum',
      hi: 'फेरम फॉस्फोरिकम',
      pa: 'ਫੇਰਮ ਫਾਸਫੋਰਿਕਾ',
    },
    shortName: {
      en: 'Ferr. Phos.',
      hi: 'फेर. फॉस.',
      pa: 'ਫੇਰ. ਫਾਸ.',
    },
    themeBadge: {
      en: 'Crimson · First-Aid Oxygen',
      hi: 'प्रथम चरण सूजन व ज्वर',
      pa: 'ਪਹਿਲਾ ਪੜਾਅ ਸੋਜ ਤੇ ਬੁਖਾਰ',
    },
    svgCaption: {
      en: 'Red Blood Cell & Shield',
      hi: 'रक्त कण व सुरक्षा ढाल',
      pa: 'ਲਾਲ ਸੈੱਲ ਤੇ ਸੁਰੱਖਿਆ ਢਾਲ',
    },
    coreSummary: {
      en: 'First stage inflammation, early fever, body ache, sore throat, minor bleeding.',
      hi: 'सूजन का पहला चरण, शुरुआती बुखार, बदन दर्द, गले की खराश, हल्का रक्तस्राव।',
      pa: 'ਸੋਜ ਦਾ ਪਹਿਲਾ ਪੜਾਅ, ਸ਼ੁਰੂਆਤੀ ਬੁਖਾਰ, ਸਰੀਰ ਦਰਦ, ਗਲੇ ਦੀ ਖਰਾਸ਼, ਹਲਕਾ ਖੂਨ ਵਗਣਾ।',
    },
    primaryRoleAndAffinity: {
      en: 'Carries oxygen via hemoglobin to red blood cells and cools every first-stage redness, heat, throbbing pain, and acute fever before pus forms.',
      hi: 'रक्त कणों के माध्यम से कोशिकाओं तक प्राणवायु पहुंचाता है और मवाद बनने से पहले ही शुरुआती लाली, गरमाहट, धड़कते दर्द तथा तेज़ ज्वर को शांत करता है।',
      pa: 'ਲਾਲ ਖੂਨ ਦੇ ਕਣਾਂ ਰਾਹੀਂ ਸੈੱਲਾਂ ਤੱਕ ਸਾਹ-ਹਵਾ (ਆਕਸੀਜਨ) ਪਹੁੰਚਾਉਂਦਾ ਹੈ ਅਤੇ ਰੇਸ਼ਾ ਬਣਨ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਲਾਲੀ, ਗਰਮਾਹਟ, ਦਰਦ ਤੇ ਬੁਖਾਰ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
    },
    keySymptoms: {
      en: [
        'First stage of cold, sore throat, earache, or fever with flushed cheeks',
        'Fresh minor bright-red nosebleed or bleeding gums',
        'Throbbing heat, sprains, sore joints, and general body ache',
        'Low stamina or mild iron fatigue without stomach constipation',
      ],
      hi: [
        'ज़ुकाम, गले में खराश, कान दर्द या लाल गालों वाला शुरुआती बुखार',
        'नकसीर (नाक से ताज़ा लाल खून आना) या मसूड़ों से रक्तस्राव',
        'मोच, जोड़ों में गरम धड़कता दर्द और पूरे शरीर में टूटन',
        'बिना कब्ज़ किए शरीर में लौह तत्व व ऊर्जा की पूर्ति',
      ],
      pa: [
        'ਜ਼ੁਕਾਮ, ਗਲੇ ਵਿੱਚ ਖਰਾਸ਼, ਕੰਨ ਦਰਦ ਜਾਂ ਲਾਲ ਗੱਲ੍ਹਾਂ ਵਾਲਾ ਸ਼ੁਰੂਆਤੀ ਬੁਖਾਰ',
        'ਨਕਸੀਰ (ਨੱਕ ਵਿੱਚੋਂ ਤਾਜ਼ਾ ਲਾਲ ਖੂਨ) ਜਾਂ ਮਸੂੜਿਆਂ ਵਿੱਚੋਂ ਖੂਨ ਆਉਣਾ',
        'ਮੋਚ, ਜੋੜਾਂ ਵਿੱਚ ਗਰਮ ਧੜਕਦਾ ਦਰਦ ਅਤੇ ਪੂਰੇ ਸਰੀਰ ਵਿੱਚ ਟੁੱਟਣ',
        'ਕਬਜ਼ ਕੀਤੇ ਬਿਨਾਂ ਸਰੀਰ ਵਿੱਚ ਲੋਹ ਤੱਤ ਅਤੇ ਤਾਕਤ ਦੀ ਪੂਰਤੀ',
      ],
    },
    worseFrom: {
      en: ['Nighttime (4–6 AM)', 'Motion, heat, and jarring touch'],
      hi: ['रात और तड़के (४–६ बजे)', 'हिलने-डुलने और तेज़ गर्मी से'],
      pa: ['ਰਾਤ ਅਤੇ ਸਵੇਰ ਵੇਲੇ', 'ਹਿੱਲਣ-ਜੁੱਲਣ ਅਤੇ ਗਰਮਾਹਟ ਨਾਲ'],
    },
    betterFrom: {
      en: ['Gentle cool compresses', 'Quiet rest in fresh air'],
      hi: ['ठंडी पट्टी व हल्की ठंडक से', 'ताज़ी हवा में शांत विश्राम से'],
      pa: ['ਠੰਢੀ ਪੱਟੀ ਅਤੇ ਠੰਢਕ ਨਾਲ', 'ਤਾਜ਼ੀ ਹਵਾ ਵਿੱਚ ਆਰਾਮ ਕਰਨ ਨਾਲ'],
    },
    dosageNote: {
      en: '6X / 12X: In acute fever or sore throat, repeat 4 tablets every 20–30 mins until ease.',
      hi: 'शुरुआती ज्वर या गले की सूजन में 6X की ४ गोलियां हर २०–३० मिनट में आराम तक दें।',
      pa: 'ਸ਼ੁਰੂਆਤੀ ਬੁਖਾਰ ਜਾਂ ਗਲੇ ਦੇ ਦਰਦ ਵਿੱਚ 6X ਦੀਆਂ ੪ ਗੋਲੀਆਂ ਹਰ ੨੦–੩੦ ਮਿੰਟ ਬਾਅਦ ਦਿਓ।',
    },
  },
  {
    id: 'kali-mur',
    number: 5,
    category: 'inflammation',
    potency: '6X / 12X',
    theme: {
      border: 'border-slate-400/45',
      activeBorder: 'border-slate-600 ring-2 ring-slate-500/25',
      bgTint: 'bg-slate-500/8',
      badgeBg: 'bg-slate-500/15 border border-slate-500/35',
      badgeText: 'text-slate-900 dark:text-slate-200',
      iconBg: 'bg-slate-100 border border-slate-300 dark:bg-slate-900/50 dark:border-slate-600/60',
      accentHex: '#475569',
      softHex: '#F1F5F9',
    },
    name: {
      en: 'Kali Muriaticum',
      hi: 'काली म्यूरिएटिकम',
      pa: 'ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ',
    },
    shortName: {
      en: 'Kali Mur.',
      hi: 'काली म्यूर.',
      pa: 'ਕਾਲੀ ਮਿਊਰ.',
    },
    themeBadge: {
      en: 'Slate · Gland & Mucus',
      hi: 'श्वेत बलगम व द्वितीय चरण',
      pa: 'ਸਫ਼ੇਦ ਬਲਗ਼ਮ ਅਤੇ ਦੂਜਾ ਪੜਾਅ',
    },
    svgCaption: {
      en: 'Throat & Lungs',
      hi: 'गला व फेफड़े',
      pa: 'ਗਲਾ ਤੇ ਫੇਫੜੇ',
    },
    coreSummary: {
      en: 'Second stage inflammation, white/thick mucus, tonsillitis, white-coated tongue.',
      hi: 'सूजन का दूसरा चरण, गाढ़ा सफेद बलगम, टॉन्सिल, सफेद जमी जीभ।',
      pa: 'ਸੋਜ ਦਾ ਦੂਜਾ ਪੜਾਅ, ਗਾੜ੍ਹਾ ਸਫ਼ੇਦ ਬਲਗ਼ਮ, ਗਲੇ ਦੀਆਂ ਗਿਲਟੀਆਂ, ਸਫ਼ੇਦ ਪਰਤ ਵਾਲੀ ਜੀਭ।',
    },
    primaryRoleAndAffinity: {
      en: 'Governs fibrin formation and clears second-stage inflammatory swellings, sluggish glandular congestion, and thick white/grayish mucus.',
      hi: 'कोशिकीय तंतु-प्रोटीन (फाइब्रिन) को नियंत्रित करता है और सूजन के दूसरे चरण में ग्रंथियों की जकड़न व गाढ़े सफेद कफ-बलगम को पिघलाकर बाहर निकालता है।',
      pa: 'ਟਿਸ਼ੂ ਰੇਸ਼ਿਆਂ ਨੂੰ ਸੰਤੁਲਿਤ ਕਰਦਾ ਹੈ ਅਤੇ ਸੋਜ ਦੇ ਦੂਜੇ ਪੜਾਅ ਵਿੱਚ ਗਲੇ ਦੀਆਂ ਗਿਲਟੀਆਂ ਦੀ ਜਕੜਨ ਤੇ ਗਾੜ੍ਹੀ ਸਫ਼ੇਦ ਬਲਗ਼ਮ ਨੂੰ ਸਾਫ਼ ਕਰਦਾ ਹੈ।',
    },
    keySymptoms: {
      en: [
        'White-coated tongue like thick milk or chalk',
        'Swollen tonsils with white-gray patches and sore swallowing',
        'Ear blockage / crackling sound in ears from head cold',
        'Thick white phlegm cough, sluggishness after fatty food',
      ],
      hi: [
        'जीभ पर गाढ़ी सफेद या मलाई जैसी परत जमी रहना',
        'गले में सूजे हुए टॉन्सिल, सफेद धब्बे तथा निगलने में कठिनाई',
        'ज़ुकाम के कारण कान बंद होना या कान में चटकने की आवाज़',
        'सफेद गाढ़े कफ वाली खांसी और तले भोजन के बाद भारीपन',
      ],
      pa: [
        'ਜੀਭ ਉੱਤੇ ਦੁੱਧ ਜਾਂ ਚੂਨੇ ਵਰਗੀ ਸਫ਼ੇਦ ਗਾੜ੍ਹੀ ਪਰਤ ਜੰਮਣਾ',
        'ਗਲੇ ਦੀਆਂ ਗਿਲਟੀਆਂ (ਟੌਂਸਿਲ) ਸੁੱਜਣਾ ਅਤੇ ਨਿਗਲਣ ਵਿੱਚ ਤਕਲੀਫ਼',
        'ਜ਼ੁਕਾਮ ਕਰਕੇ ਕੰਨ ਬੰਦ ਹੋਣਾ ਜਾਂ ਕੰਨਾਂ ਵਿੱਚ ਖੜਾਕ ਸੁਣਾਈ ਦੇਣਾ',
        'ਸਫ਼ੇਦ ਗਾੜ੍ਹੇ ਰੇਸ਼ੇ ਵਾਲੀ ਖੰਘ ਅਤੇ ਤਲੇ ਭੋਜਨ ਤੋਂ ਬਾਅਦ ਭਾਰੀਪਣ',
      ],
    },
    worseFrom: {
      en: ['Rich or greasy foods', 'Cold damp drafts & motion'],
      hi: ['तला-भुना व भारी भोजन', 'ठंडी नमी व हिलने-डुलने से'],
      pa: ['ਤਲਿਆ ਤੇ ਭਾਰੀ ਭੋਜਨ', 'ਠੰਢੀ ਨਮੀ ਅਤੇ ਹਿੱਲਣ ਨਾਲ'],
    },
    betterFrom: {
      en: ['Cold dry drinks & gentle warmth', 'Rubbing and light rest'],
      hi: ['हल्की सिंकाई व हल्का भोजन', 'शांत विश्राम से'],
      pa: ['ਹਲਕੀ ਗਰਮਾਹਟ ਅਤੇ ਸਾਦਾ ਭੋਜਨ', 'ਸ਼ਾਂਤ ਆਰਾਮ ਕਰਨ ਨਾਲ'],
    },
    dosageNote: {
      en: '6X (4 tablets 3–4× daily) for tonsils, ear fullness, and white mucus.',
      hi: 'गले की सूजन, बंद कान व सफेद कफ हेतु 6X की ४ गोलियां दिन में ३–४ बार।',
      pa: 'ਗਲੇ ਦੀ ਸੋਜ, ਬੰਦ ਕੰਨ ਅਤੇ ਸਫ਼ੇਦ ਬਲਗ਼ਮ ਲਈ 6X ਦੀਆਂ ੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ।',
    },
  },
  {
    id: 'kali-phos',
    number: 6,
    category: 'nerves',
    potency: '6X / 30X',
    theme: {
      border: 'border-indigo-500/35',
      activeBorder: 'border-indigo-600 ring-2 ring-indigo-500/25',
      bgTint: 'bg-indigo-500/8',
      badgeBg: 'bg-indigo-500/15 border border-indigo-500/35',
      badgeText: 'text-indigo-900 dark:text-indigo-200',
      iconBg: 'bg-indigo-50 border border-indigo-300 dark:bg-indigo-950/40 dark:border-indigo-700/50',
      accentHex: '#4F46E5',
      softHex: '#E0E7FF',
    },
    name: {
      en: 'Kali Phosphoricum',
      hi: 'काली फॉस्फोरिकम',
      pa: 'ਕਾਲੀ ਫਾਸਫੋਰਿਕਮ',
    },
    shortName: {
      en: 'Kali Phos.',
      hi: 'काली फॉस.',
      pa: 'ਕਾਲੀ ਫਾਸ.',
    },
    themeBadge: {
      en: 'Indigo · Brain & Nerve Tonic',
      hi: 'मस्तिष्क एवं स्नायु बल',
      pa: 'ਦਿਮਾਗ਼ ਅਤੇ ਨਸਾਂ ਦੀ ਤਾਕਤ',
    },
    svgCaption: {
      en: 'Brain & Nerve Spark',
      hi: 'मस्तिष्क व स्नायु ऊर्जा',
      pa: 'ਦਿਮਾਗ਼ ਤੇ ਨਸਾਂ ਦੀ ਚਮਕ',
    },
    coreSummary: {
      en: 'Nerve & brain tonic, stress, anxiety, insomnia, mental fatigue, memory.',
      hi: 'मस्तिष्क व स्नायु टॉनिक, तनाव, चिंता, अनिद्रा, मानसिक थकान, स्मरण शक्ति।',
      pa: 'ਦਿਮਾਗ਼ ਅਤੇ ਨਸਾਂ ਦੀ ਖੁਰਾਕ, ਤਣਾਅ, ਘਬਰਾਹਟ, ਨੀਂਦ ਦੀ ਕਮੀ, ਦਿਮਾਗੀ ਥਕਾਵਟ, ਯਾਦਦਾਸ਼ਤ।',
    },
    primaryRoleAndAffinity: {
      en: 'Essential nutrient of gray brain matter and nerve sheaths; restores calm focus, sleep quality, and cellular vitality after mental or nervous exhaustion.',
      hi: 'मस्तिष्क की धूसर कोशिकाओं और स्नायु तंतुओं का मुख्य पोषक तत्व; मानसिक श्रम के बाद शांति, गहरी नींद, एकाग्रता व स्नायु स्फूर्ति लौटाता है।',
      pa: 'ਦਿਮਾਗ਼ ਦੇ ਸੈੱਲਾਂ ਅਤੇ ਨਸਾਂ ਦੀ ਪਰਤ ਦੀ ਮੁੱਖ ਖੁਰਾਕ; ਮਾਨਸਿਕ ਥਕਾਵਟ ਤੋਂ ਬਾਅਦ ਮਨ ਦੀ ਸ਼ਾਂਤੀ, ਡੂੰਘੀ ਨੀਂਦ, ਯਾਦਦਾਸ਼ਤ ਅਤੇ ਨਸਾਂ ਦੀ ਤਾਕਤ ਬਹਾਲ ਕਰਦਾ ਹੈ।',
    },
    keySymptoms: {
      en: [
        'Nervous exhaustion, irritability, anxiety, or low mood',
        'Sleeplessness after worry or overwork',
        'Brain fog, student exam fatigue, or weak memory',
        'Nervous headache relieved by gentle motion and nourishment',
      ],
      hi: [
        'अत्यधिक मानसिक थकान, चिड़चिड़ापन, घबराहट या उदासी',
        'चिंता या अधिक काम के कारण रात में नींद न आना',
        'स्मरण शक्ति कमज़ोर होना, परीक्षा व पढ़ाई का तनाव',
        'कमज़ोरी वाला सिरदर्द जिसमें आराम व हल्के भोजन से राहत मिले',
      ],
      pa: [
        'ਬਹੁਤ ਜ਼ਿਆਦਾ ਦਿਮਾਗੀ ਥਕਾਵਟ, ਚਿੜਚਿੜਾਪਨ, ਘਬਰਾਹਟ ਜਾਂ ਉਦਾਸੀ',
        'ਚਿੰਤਾ ਜਾਂ ਵਧੇਰੇ ਕੰਮ ਕਾਰਨ ਰਾਤ ਨੂੰ ਨੀਂਦ ਨਾ ਆਉਣਾ',
        'ਯਾਦਦਾਸ਼ਤ ਕਮਜ਼ੋਰ ਹੋਣਾ ਅਤੇ ਪੜ੍ਹਾਈ ਜਾਂ ਇਮਤਿਹਾਨ ਦਾ ਦਬਾਅ',
        'ਕਮਜ਼ੋਰੀ ਕਾਰਨ ਸਿਰ ਦਰਦ ਜਿਸ ਵਿੱਚ ਖੁਰਾਕ ਤੇ ਆਰਾਮ ਨਾਲ ਸੁਧਾਰ ਹੋਵੇ',
      ],
    },
    worseFrom: {
      en: ['Mental overwork & worry', 'Cold air and physical exertion'],
      hi: ['अत्यधिक मानसिक श्रम व चिंता', 'ठंडी हवा व खाली पेट'],
      pa: ['ਵਧੇਰੇ ਮਾਨਸਿਕ ਬੋਝ ਅਤੇ ਚਿੰਤਾ', 'ਠੰਢੀ ਹਵਾ ਅਤੇ ਖਾਲੀ ਪੇਟ'],
    },
    betterFrom: {
      en: ['Restful sleep & warm meals', 'Gentle cheerful company'],
      hi: ['संतुलित नींद व गर्म भोजन', 'प्रसन्न व शांत वातावरण'],
      pa: ['ਪੂਰੀ ਨੀਂਦ ਅਤੇ ਨਿੱਘਾ ਭੋਜਨ', 'ਖੁਸ਼ਗਵਾਰ ਤੇ ਸ਼ਾਂਤ ਮਾਹੌਲ'],
    },
    dosageNote: {
      en: '6X for daily fatigue/students; 30X at bedtime for deep calm sleep & anxiety.',
      hi: 'दैनिक थकान हेतु 6X तथा अनिद्रा व चिंता हेतु रात में 30X की ४ गोलियां।',
      pa: 'ਰੋਜ਼ਾਨਾ ਥਕਾਵਟ ਲਈ 6X ਅਤੇ ਨੀਂਦ ਤੇ ਘਬਰਾਹਟ ਲਈ ਰਾਤ ਵੇਲੇ 30X ਦੀਆਂ ੪ ਗੋਲੀਆਂ।',
    },
  },
  {
    id: 'kali-sulph',
    number: 7,
    category: 'inflammation',
    potency: '6X / 12X',
    theme: {
      border: 'border-orange-500/35',
      activeBorder: 'border-orange-600 ring-2 ring-orange-500/25',
      bgTint: 'bg-orange-500/8',
      badgeBg: 'bg-orange-500/15 border border-orange-500/35',
      badgeText: 'text-orange-900 dark:text-orange-200',
      iconBg: 'bg-orange-50 border border-orange-300 dark:bg-orange-950/40 dark:border-orange-700/50',
      accentHex: '#EA580C',
      softHex: '#FFEDD5',
    },
    name: {
      en: 'Kali Sulphuricum',
      hi: 'काली सल्फ्यूरिकम',
      pa: 'ਕਾਲੀ ਸਲਫਿਊਰਿਕਮ',
    },
    shortName: {
      en: 'Kali Sulph.',
      hi: 'काली सल्फ.',
      pa: 'ਕਾਲੀ ਸਲਫ.',
    },
    themeBadge: {
      en: 'Gold · Skin & Oxygen',
      hi: 'त्वचा व तृतीय चरण',
      pa: 'ਚਮੜੀ ਤੇ ਤੀਜਾ ਪੜਾਅ',
    },
    svgCaption: {
      en: 'Skin Layers & Oxygen',
      hi: 'त्वचा परतें व प्राणवायु',
      pa: 'ਚਮੜੀ ਪਰਤਾਂ ਤੇ ਸਾਹ',
    },
    coreSummary: {
      en: 'Third stage inflammation, yellow scaling skin, dandruff, yellow thin discharge.',
      hi: 'सूजन का तीसरा चरण, पीली पपड़ी वाली त्वचा, रूसी, पतला पीला स्राव।',
      pa: 'ਸੋਜ ਦਾ ਤੀਜਾ ਪੜਾਅ, ਪੀਲੀ ਸਿੱਕਰੀ ਵਾਲੀ ਚਮੜੀ, ਵਾਲਾਂ ਦੀ ਸਿੱਕਰੀ, ਪਤਲਾ ਪੀਲਾ ਰੇਸ਼ਾ।',
    },
    primaryRoleAndAffinity: {
      en: 'Transfers internal oxygen through epithelial skin layers and mucous linings; resolves the final (third) healing stage with yellow slimy secretions or peeling skin.',
      hi: 'त्वचा की परतों और श्लेष्मा झिल्लियों तक सूक्ष्म प्राणवायु पहुंचाता है; रोग के तीसरे चरण में पीले पतले स्राव, रूसी व पपड़ी को साफ कर नई त्वचा बनाता है।',
      pa: 'ਚਮੜੀ ਦੀਆਂ ਪਰਤਾਂ ਅਤੇ ਸਾਹ-ਨਲੀ ਤੱਕ ਸਾਹ-ਹਵਾ ਪਹੁੰਚਾਉਂਦਾ ਹੈ; ਤੀਜੇ ਪੜਾਅ ਦੇ ਪੀਲੇ ਰੇਸ਼ੇ, ਸਿਰ ਦੀ ਸਿੱਕਰੀ ਅਤੇ ਛਿਲਕੇ ਉਤਰਨ ਵਾਲੀ ਚਮੜੀ ਨੂੰ ਨਵਾਂ ਬਣਾਉਂਦਾ ਹੈ।',
    },
    keySymptoms: {
      en: [
        'Thin, watery-yellow or greenish-yellow nasal/ear discharge',
        'Sticky yellow dandruff, scaling eczema, or peeling skin patches',
        'Rattling chest mucus when feeling suffocated in warm rooms',
        'Shifting wandering joint pains worse toward evening',
      ],
      hi: [
        'नाक या कान से पतला पीला या हरापन लिए चिपचिपा स्राव',
        'सिर में चिपचिपी पीली रूसी, छिलके उतरना व पपड़ीदार खुजली',
        'गर्म बंद कमरे में सीने में घरघराहट और दम घुटना',
        'शाम के समय बढ़ने वाले व स्थान बदलने वाले जोड़ों के दर्द',
      ],
      pa: [
        'ਨੱਕ ਜਾਂ ਕੰਨ ਵਿੱਚੋਂ ਪਤਲਾ ਪੀਲਾ ਜਾਂ ਹਰਾ ਜਿਹਾ ਚਿਪਚਿਪਾ ਪਾਣੀ',
        'ਸਿਰ ਵਿੱਚ ਪੀਲੀ ਸਿੱਕਰੀ, ਚਮੜੀ ਦੇ ਛਿਲਕੇ ਉਤਰਨਾ ਅਤੇ ਖੁਜਲੀ',
        'ਗਰਮ ਬੰਦ ਕਮਰੇ ਵਿੱਚ ਛਾਤੀ ਵਿੱਚ ਘਰ-ਘਰ ਹੋਣਾ ਤੇ ਸਾਹ ਘੁੱਟਣਾ',
        'ਸ਼ਾਮ ਵੇਲੇ ਵਧਣ ਵਾਲੇ ਅਤੇ ਥਾਂ ਬਦਲਣ ਵਾਲੇ ਜੋੜਾਂ ਦੇ ਦਰਦ',
      ],
    },
    worseFrom: {
      en: ['Warm closed rooms', 'Evening hours (4–8 PM)'],
      hi: ['गर्म और बंद कमरे में', 'शाम के समय'],
      pa: ['ਗਰਮ ਅਤੇ ਬੰਦ ਕਮਰੇ ਵਿੱਚ', 'ਸ਼ਾਮ ਦੇ ਸਮੇਂ'],
    },
    betterFrom: {
      en: ['Cool fresh open air', 'Light outdoor breeze'],
      hi: ['ताज़ी खुली ठंडी हवा से', 'खुले मौसम में टहलने से'],
      pa: ['ਠੰਢੀ ਖੁੱਲ੍ਹੀ ਤਾਜ਼ੀ ਹਵਾ ਨਾਲ', 'ਬਾਹਰ ਖੁੱਲ੍ਹੇ ਵਿੱਚ ਤੁਰਨ ਨਾਲ'],
    },
    dosageNote: {
      en: '6X (4 tablets 3× daily) for dandruff, scaling skin, and yellow sinus colds.',
      hi: 'रूसी, छिलकेदार त्वचा व पीले ज़ुकाम हेतु 6X की ४ गोलियां दिन में ३ बार।',
      pa: 'ਸਿੱਕਰੀ, ਚਮੜੀ ਦੇ ਛਿਲਕਿਆਂ ਅਤੇ ਪੀਲੇ ਜ਼ੁਕਾਮ ਲਈ 6X ਦੀਆਂ ੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩ ਵਾਰ।',
    },
  },
  {
    id: 'mag-phos',
    number: 8,
    category: 'nerves',
    potency: '6X',
    theme: {
      border: 'border-violet-500/35',
      activeBorder: 'border-violet-600 ring-2 ring-violet-500/25',
      bgTint: 'bg-violet-500/8',
      badgeBg: 'bg-violet-500/15 border border-violet-500/35',
      badgeText: 'text-violet-900 dark:text-violet-200',
      iconBg: 'bg-violet-50 border border-violet-300 dark:bg-violet-950/40 dark:border-violet-700/50',
      accentHex: '#7C3AED',
      softHex: '#EDE9FE',
    },
    name: {
      en: 'Magnesia Phosphorica',
      hi: 'मैग्नीशिया फॉस्फोरिकम',
      pa: 'ਮੈਗਨੀਸ਼ੀਆ ਫਾਸਫੋਰਿਕਮ',
    },
    shortName: {
      en: 'Mag. Phos.',
      hi: 'मैग. फॉस.',
      pa: 'ਮੈਗ. ਫਾਸ.',
    },
    themeBadge: {
      en: 'Violet · Natural Pain-Relief',
      hi: 'प्राकृतिक दर्द व ऐंठन निवारक',
      pa: 'ਕੁਦਰਤੀ ਦਰਦ ਅਤੇ ਮਰੋੜ ਨਿਵਾਰਕ',
    },
    svgCaption: {
      en: 'Muscle & Relief Spark',
      hi: 'मांसपेशी व दर्द निवारण',
      pa: 'ਮਾਸਪੇਸ਼ੀ ਤੇ ਦਰਦ ਰਾਹਤ',
    },
    coreSummary: {
      en: 'Natural antispasmodic/painkiller, cramps, stomach colic, period pain, nerve pain.',
      hi: 'प्राकृतिक ऐंठन व दर्द निवारक, पेट में मरोड़, मासिक धर्म का दर्द, नसों की टीस।',
      pa: 'ਕੁਦਰਤੀ ਮਰੋੜ ਤੇ ਦਰਦ ਨਿਵਾਰਕ, ਪੇਟ ਦੀ ਮਰੋੜ, ਮਾਹਵਾਰੀ ਦਾ ਦਰਦ, ਨਸਾਂ ਦੀ ਚੋਭ।',
    },
    primaryRoleAndAffinity: {
      en: 'The supreme natural antispasmodic tissue salt acting on white nerve fibers and muscle cells to melt away sudden spasms, cramps, and shooting nerve pains.',
      hi: 'सफेद स्नायु तंतुओं और मांसपेशियों को तुरंत शांत करने वाला सर्वोत्तम खनिज; किसी भी अचानक मरोड़, ऐंठन, पेट दर्द तथा बिजली जैसी तेज़ टीस को शांत करता है।',
      pa: 'ਨਸਾਂ ਅਤੇ ਮਾਸਪੇਸ਼ੀਆਂ ਦੀ ਖਿੱਚ ਨੂੰ ਤੁਰੰਤ ਸ਼ਾਂਤ ਕਰਨ ਵਾਲਾ ਉੱਤਮ ਲੂਣ; ਹਰ ਤਰ੍ਹਾਂ ਦੇ ਅਚਾਨਕ ਮਰੋੜ, ਪੇਟ ਦੀ ਐਂਠਣ, ਕੜਵੱਲ ਅਤੇ ਬਿਜਲੀ ਵਰਗੇ ਤਿੱਖੇ ਦਰਦ ਤੋਂ ਰਾਹਤ ਦਿੰਦਾ ਹੈ।',
    },
    keySymptoms: {
      en: [
        'Sharp, shooting, lightning-like nerve pain or sciatica',
        'Spasmodic stomach colic relieved by bending double',
        'Painful menstrual cramps eased immediately by heat',
        'Muscle cramps in calves, writer’s cramp, or dry hiccups',
      ],
      hi: [
        'बिजली के झटके जैसा अचानक उठने वाला नसों का दर्द (सायटिका)',
        'पेट में तेज़ मरोड़ और गैस का दर्द जो झुककर दबाने से कम हो',
        'मासिक धर्म की तीव्र ऐंठन जिसमें गर्म सिंकाई से तुरंत राहत मिले',
        'पिंडलियों में नस चढ़ना, मांसपेशियों की ऐंठन या बार-बार हिचकी आना',
      ],
      pa: [
        'ਬਿਜਲੀ ਦੇ ਝਟਕੇ ਵਾਂਗ ਉੱਠਣ ਵਾਲਾ ਨਸਾਂ ਦਾ ਤਿੱਖਾ ਦਰਦ',
        'ਪੇਟ ਵਿੱਚ ਤੇਜ਼ ਮਰੋੜ ਅਤੇ ਗੈਸ ਦਾ ਦਰਦ ਜੋ ਦੁੱਗਣੇ ਹੋ ਕੇ ਦਬਾਉਣ ਨਾਲ ਘਟੇ',
        'ਮਾਹਵਾਰੀ ਦੀ ਤੇਜ਼ ਐਂਠਣ ਜਿਸ ਨੂੰ ਗਰਮ ਸੇਕ ਨਾਲ ਤੁਰੰਤ ਆਰਾਮ ਮਿਲੇ',
        'ਲੱਤਾਂ ਵਿੱਚ ਕੜਵੱਲ ਪੈਣਾ, ਉਂਗਲਾਂ ਦਾ ਅਕੜਨਾ ਜਾਂ ਵਾਰ-ਵਾਰ ਹਿਚਕੀ ਆਉਣਾ',
      ],
    },
    worseFrom: {
      en: ['Cold air & cold water', 'Light touch or uncovering'],
      hi: ['ठंडी हवा व ठंडा पानी', 'हल्के स्पर्श या कपड़ा हटने से'],
      pa: ['ਠੰਢੀ ਹਵਾ ਤੇ ਠੰਢਾ ਪਾਣੀ', 'ਹਲਕੀ ਛੋਹ ਜਾਂ ਠੰਢ ਲੱਗਣ ਨਾਲ'],
    },
    betterFrom: {
      en: ['Hot sips & warm compress', 'Firm pressure & bending forward'],
      hi: ['गर्म गुनगुना पानी व गरम सिंकाई', 'मज़बूत दबाव व आगे झुकने से'],
      pa: ['ਕੋਸੇ ਪਾਣੀ ਦੀਆਂ ਘੁੱਟਾਂ ਤੇ ਗਰਮ ਸੇਕ', 'ਪੂਰੇ ਦਬਾਅ ਅਤੇ ਅੱਗੇ ਝੁਕਣ ਨਾਲ'],
    },
    dosageNote: {
      en: '“Hot 7” Rescue: Dissolve 4–8 tablets of 6X in half cup hot water and sip slowly for rapid cramp relief.',
      hi: 'त्वरित राहत हेतु 6X की ४–८ गोलियां आधे कप गुनगुने पानी में घोलकर धीरे-धीरे पिएं।',
      pa: 'ਤੁਰੰਤ ਰਾਹਤ ਲਈ 6X ਦੀਆਂ ੪–੮ ਗੋਲੀਆਂ ਅੱਧੇ ਕੱਪ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਹੌਲੀ-ਹੌਲੀ ਪੀਓ।',
    },
  },
  {
    id: 'nat-mur',
    number: 9,
    category: 'detox',
    potency: '6X / 12X',
    theme: {
      border: 'border-cyan-500/35',
      activeBorder: 'border-cyan-600 ring-2 ring-cyan-500/25',
      bgTint: 'bg-cyan-500/8',
      badgeBg: 'bg-cyan-500/15 border border-cyan-500/35',
      badgeText: 'text-cyan-900 dark:text-cyan-200',
      iconBg: 'bg-cyan-50 border border-cyan-300 dark:bg-cyan-950/40 dark:border-cyan-700/50',
      accentHex: '#0891B2',
      softHex: '#CFFAFE',
    },
    name: {
      en: 'Natrum Muriaticum',
      hi: 'नेट्रम म्यूरिएटिकम',
      pa: 'ਨੇਟਰਮ ਮਿਊਰੀਏਟਿਕਮ',
    },
    shortName: {
      en: 'Nat. Mur.',
      hi: 'नेट. म्यूर.',
      pa: 'ਨੇਟ. ਮਿਊਰ.',
    },
    themeBadge: {
      en: 'Cyan · Cellular Hydration',
      hi: 'जल संतुलन व शीतलता',
      pa: 'ਪਾਣੀ ਸੰਤੁਲਨ ਤੇ ਠੰਢਕ',
    },
    svgCaption: {
      en: 'Water Balance Droplet',
      hi: 'जल संतुलन बूंद',
      pa: 'ਪਾਣੀ ਸੰਤੁਲਨ ਬੂੰਦ',
    },
    coreSummary: {
      en: 'Water balance, watery cold/sneezing, extreme thirst, dryness, sun headache.',
      hi: 'जल संतुलन, पानी जैसा ज़ुकाम व छींकें, अत्यधिक प्यास, रूखापन, धूप से सिरदर्द।',
      pa: 'ਸੈੱਲਾਂ ਵਿੱਚ ਪਾਣੀ ਦਾ ਸੰਤੁਲਨ, ਪਾਣੀ ਵਰਗਾ ਜ਼ੁਕਾਮ ਤੇ ਛਿੱਕਾਂ, ਬਹੁਤ ਪਿਆਸ, ਖੁਸ਼ਕੀ, ਧੁੱਪ ਵਾਲਾ ਸਿਰ ਦਰਦ।',
    },
    primaryRoleAndAffinity: {
      en: 'Regulates water distribution between every body cell—correcting both excess watery discharge (sneezing, tears) and extreme tissue dryness.',
      hi: 'प्रत्येक जीवित कोशिका के भीतर और बाहर जल वितरण को संतुलित करता है—अधिक पानी बहने (छींक व आंसू) और अत्यधिक सूखेपन दोनों को ठीक करता है।',
      pa: 'ਸਰੀਰ ਦੇ ਹਰ ਸੈੱਲ ਵਿੱਚ ਪਾਣੀ ਦੀ ਵੰਡ ਨੂੰ ਕਾਬੂ ਕਰਦਾ ਹੈ—ਵੱਧ ਪਾਣੀ ਵਗਣ (ਛਿੱਕਾਂ, ਅੱਖਾਂ ਚੋਂ ਪਾਣੀ) ਅਤੇ ਸਰੀਰ ਦੀ ਵਧੇਰੇ ਖੁਸ਼ਕੀ ਦੋਵਾਂ ਨੂੰ ਠੀਕ ਕਰਦਾ ਹੈ।',
    },
    keySymptoms: {
      en: [
        'Sudden morning fits of sneezing with clear, egg-white nasal fluid',
        'Dry cracked middle of lower lip, fever blisters, and intense thirst',
        'Hammering sun headache from sunrise to sunset',
        'Loss of smell/taste with dry constipation or dry skin',
      ],
      hi: [
        'सुबह उठते ही लगातार छींकें और नाक से पानी जैसा पतला स्राव बहना',
        'निचले होंठ के बीच में सूखी दरार, छाले तथा बार-बार प्यास लगना',
        'सूरज की धूप और गर्मी के साथ बढ़ने वाला हथौड़े जैसा सिरदर्द',
        'गंध व स्वाद का कम होना, सूखी कब्ज़ तथा त्वचा का रूखापन',
      ],
      pa: [
        'ਸਵੇਰ ਵੇਲੇ ਲਗਾਤਾਰ ਛਿੱਕਾਂ ਆਉਣਾ ਅਤੇ ਨੱਕ ਵਿੱਚੋਂ ਪਾਣੀ ਵਰਗਾ ਪਤਲਾ ਰੇਸ਼ਾ ਵਗਣਾ',
        'ਹੇਠਲੇ ਬੁੱਲ੍ਹ ਦੇ ਵਿਚਕਾਰ ਖੁਸ਼ਕ ਤਰੇੜ, ਬੁੱਲ੍ਹਾਂ ਤੇ ਛਾਲੇ ਅਤੇ ਤੇਜ਼ ਪਿਆਸ',
        'ਸੂਰਜ ਦੀ ਧੁੱਪ ਨਾਲ ਵਧਣ ਵਾਲਾ ਹਥੌੜੇ ਵਰਗਾ ਸਿਰ ਦਰਦ',
        'ਸੁਆਦ ਤੇ ਸੁੰਘਣ ਸ਼ਕਤੀ ਘਟਣਾ, ਖੁਸ਼ਕ ਕਬਜ਼ ਅਤੇ ਚਮੜੀ ਦੀ ਖੁਸ਼ਕੀ',
      ],
    },
    worseFrom: {
      en: ['Direct sun heat (10 AM–3 PM)', 'Consolation or seashore damp'],
      hi: ['तेज़ धूप व दोपहर की गर्मी से', 'बंद सीलन भरे स्थान से'],
      pa: ['ਤੇਜ਼ ਧੁੱਪ ਅਤੇ ਦੁਪਹਿਰ ਦੀ ਗਰਮੀ ਨਾਲ', 'ਸਿੱਲ੍ਹੇ ਤੇ ਬੰਦ ਮਾਹੌਲ ਵਿੱਚ'],
    },
    betterFrom: {
      en: ['Cool open air & cool bath', 'Quiet rest & light fasting'],
      hi: ['शीतल ताज़ी हवा व शीतल स्नान से', 'शांत विश्राम से'],
      pa: ['ਠੰਢੀ ਤਾਜ਼ੀ ਹਵਾ ਅਤੇ ਠੰਢੇ ਇਸ਼ਨਾਨ ਨਾਲ', 'ਸ਼ਾਂਤ ਆਰਾਮ ਕਰਨ ਨਾਲ'],
    },
    dosageNote: {
      en: '6X for allergic colds & dryness; 12X for sun headaches & emotional sensitivity.',
      hi: 'छींकें व रूखेपन हेतु 6X तथा धूप वाले सिरदर्द हेतु 12X की ४ गोलियां दिन में ३ बार।',
      pa: 'ਛਿੱਕਾਂ ਤੇ ਖੁਸ਼ਕੀ ਲਈ 6X ਅਤੇ ਧੁੱਪ ਵਾਲੇ ਸਿਰ ਦਰਦ ਲਈ 12X ਦੀਆਂ ੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩ ਵਾਰ।',
    },
  },
  {
    id: 'nat-phos',
    number: 10,
    category: 'detox',
    potency: '6X / 12X',
    theme: {
      border: 'border-lime-500/40',
      activeBorder: 'border-lime-600 ring-2 ring-lime-500/25',
      bgTint: 'bg-lime-500/8',
      badgeBg: 'bg-lime-500/18 border border-lime-500/40',
      badgeText: 'text-lime-900 dark:text-lime-200',
      iconBg: 'bg-lime-50 border border-lime-300 dark:bg-lime-950/40 dark:border-lime-700/50',
      accentHex: '#65A30D',
      softHex: '#ECFCCB',
    },
    name: {
      en: 'Natrum Phosphoricum',
      hi: 'नेट्रम फॉस्फोरिकम',
      pa: 'ਨੇਟਰਮ ਫਾਸਫੋਰਿਕਮ',
    },
    shortName: {
      en: 'Nat. Phos.',
      hi: 'नेट. फॉस.',
      pa: 'ਨੇਟ. ਫਾਸ.',
    },
    themeBadge: {
      en: 'Lime · Acid Neutralizer',
      hi: 'अम्ल-क्षार संतुलन',
      pa: 'ਤੇਜ਼ਾਬ-ਖਾਰ ਸੰਤੁਲਨ',
    },
    svgCaption: {
      en: 'Stomach & Acid Balance',
      hi: 'आमाशय व अम्ल संतुलन',
      pa: 'ਮਿਹਦਾ ਤੇ ਤੇਜ਼ਾਬ ਸੰਤੁਲਨ',
    },
    coreSummary: {
      en: 'Acid neutralizer, acidity, heartburn, sour belching, yellow tongue, uric acid.',
      hi: 'अम्ल नाशक, पेट में जलन, खट्टी डकारें, जीभ पर पीली परत, यूरिक एसिड नियंत्रण।',
      pa: 'ਤੇਜ਼ਾਬ ਸ਼ਾਂਤ ਕਰਨ ਵਾਲਾ, ਛਾਤੀ ਵਿੱਚ ਸੜਨ, ਖੱਟੇ ਡਕਾਰ, ਪੀਲੀ ਜੀਭ, ਯੂਰਿਕ ਐਸਿਡ ਸੰਤੁਲਨ।',
    },
    primaryRoleAndAffinity: {
      en: 'Natural biochemical alkalinizer that breaks down excess lactic and uric acids, balancing stomach digestion, bile flow, and joint acid crystals.',
      hi: 'शरीर में बढ़े हुए अम्ल (एसिड) और यूरिक अम्ल को प्राकृतिक रूप से उदासीन करने वाला लवण, जो पाचन, पित्त और जोड़ों के अम्लीय जमाव को संतुलित रखता है।',
      pa: 'ਸਰੀਰ ਵਿੱਚ ਵਧੇ ਹੋਏ ਤੇਜ਼ਾਬ ਅਤੇ ਯੂਰਿਕ ਐਸਿਡ ਨੂੰ ਕੁਦਰਤੀ ਤੌਰ ਤੇ ਘਟਾਉਣ ਵਾਲਾ ਲੂਣ, ਜੋ ਹਾਜ਼ਮੇ, ਪਿੱਤੇ ਅਤੇ ਜੋੜਾਂ ਦੀ ਤੇਜ਼ਾਬੀ ਸੋਜ ਨੂੰ ਸੰਤੁਲਿਤ ਕਰਦਾ ਹੈ।',
    },
    keySymptoms: {
      en: [
        'Sour belching, sour vomiting, heartburn, and indigestion after rich food',
        'Creamy golden-yellow coating at the back of the tongue',
        'Excess uric acid stiffness in small finger/toe joints',
        'Colic or pinworm irritation in children craving sweets',
      ],
      hi: [
        'खट्टी डकारें, सीने में जलन, खट्टी उल्टी व भारी भोजन के बाद अपच',
        'जीभ के पिछले हिस्से और तालू पर मलाई जैसी पीली परत',
        'उंगलियों और पैरों के छोटे जोड़ों में यूरिक अम्ल से जकड़न व दर्द',
        'बच्चों में पेट के कीड़े, दांत किटकिटाना व बार-बार मीठा खाने की इच्छा',
      ],
      pa: [
        'ਖੱਟੇ ਡਕਾਰ, ਛਾਤੀ ਵਿੱਚ ਸੜਨ, ਖੱਟੀਆਂ ਉਲਟੀਆਂ ਅਤੇ ਤਲੇ ਭੋਜਨ ਪਿੱਛੋਂ ਬਦਹਜ਼ਮੀ',
        'ਜੀਭ ਦੇ ਪਿਛਲੇ ਹਿੱਸੇ ਉੱਤੇ ਮਲਾਈ ਵਰਗੀ ਪੀਲੀ ਪਰਤ ਜੰਮਣਾ',
        'ਉਂਗਲਾਂ ਅਤੇ ਪੈਰਾਂ ਦੇ ਛੋਟੇ ਜੋੜਾਂ ਵਿੱਚ ਯੂਰਿਕ ਐਸਿਡ ਕਾਰਨ ਦਰਦ ਤੇ ਜਕੜਨ',
        'ਬੱਚਿਆਂ ਵਿੱਚ ਪੇਟ ਦੇ ਕੀੜੇ, ਦੰਦ ਕਰੀਚਣਾ ਅਤੇ ਮਿੱਠਾ ਖਾਣ ਦੀ ਇੱਛਾ',
      ],
    },
    worseFrom: {
      en: ['Milk, fats, sweets & sour food', 'Thunderstorms & mental strain'],
      hi: ['दूध, घी-तेल, मिठाई व खट्टे भोजन से', 'देर रात भोजन करने से'],
      pa: ['ਦੁੱਧ, ਘਿਓ, ਮਿੱਠਾ ਅਤੇ ਖੱਟੇ ਭੋਜਨ ਨਾਲ', 'ਰਾਤ ਨੂੰ ਦੇਰ ਨਾਲ ਖਾਣ ਤੇ'],
    },
    betterFrom: {
      en: ['Warm water sips', 'Light easily digested meals'],
      hi: ['गुनगुना पानी पीने व हल्के भोजन से', 'संतुलित अंतराल में खाने से'],
      pa: ['ਕੋਸਾ ਪਾਣੀ ਪੀਣ ਅਤੇ ਹਲਕੇ ਭੋਜਨ ਨਾਲ', 'ਸਮੇਂ ਸਿਰ ਸਾਦਾ ਖਾਣ ਨਾਲ'],
    },
    dosageNote: {
      en: '6X (4 tablets after meals or during acidity) in lukewarm water 3× daily.',
      hi: 'अम्लता व जलन में भोजन के बाद 6X की ४ गोलियां गुनगुने पानी से दिन में ३ बार।',
      pa: 'ਤੇਜ਼ਾਬ ਅਤੇ ਸੜਨ ਵਿੱਚ ਖਾਣੇ ਤੋਂ ਬਾਅਦ 6X ਦੀਆਂ ੪ ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਨਾਲ ਦਿਨ ਵਿੱਚ ੩ ਵਾਰ।',
    },
  },
  {
    id: 'nat-sulph',
    number: 11,
    category: 'detox',
    potency: '6X / 12X',
    theme: {
      border: 'border-teal-500/35',
      activeBorder: 'border-teal-600 ring-2 ring-teal-500/25',
      bgTint: 'bg-teal-500/8',
      badgeBg: 'bg-teal-500/15 border border-teal-500/35',
      badgeText: 'text-teal-900 dark:text-teal-200',
      iconBg: 'bg-teal-50 border border-teal-300 dark:bg-teal-950/40 dark:border-teal-700/50',
      accentHex: '#0D9488',
      softHex: '#CCFBF1',
    },
    name: {
      en: 'Natrum Sulphuricum',
      hi: 'नेट्रम सल्फ्यूरिकम',
      pa: 'ਨੇਟਰਮ ਸਲਫਿਊਰਿਕਮ',
    },
    shortName: {
      en: 'Nat. Sulph.',
      hi: 'नेट. सल्फ.',
      pa: 'ਨੇਟ. ਸਲਫ.',
    },
    themeBadge: {
      en: 'Teal · Liver & Fluid Detox',
      hi: 'यकृत व विषाक्त जल निवारक',
      pa: 'ਜਿਗਰ ਅਤੇ ਵਾਧੂ ਪਾਣੀ ਸਫ਼ਾਈ',
    },
    svgCaption: {
      en: 'Liver & Detox',
      hi: 'यकृत व विष हरण',
      pa: 'ਜਿਗਰ ਤੇ ਜ਼ਹਿਰ-ਮੁਕਤੀ',
    },
    coreSummary: {
      en: 'Liver tonic, excess water/toxin removal, bitter taste, damp-weather asthma.',
      hi: 'यकृत (लिवर) टॉनिक, अतिरिक्त जल व विष निकासी, कड़वा स्वाद, नमी में दमा।',
      pa: 'ਜਿਗਰ ਦੀ ਖੁਰਾਕ, ਵਾਧੂ ਪਾਣੀ ਤੇ ਗੰਦਗੀ ਕੱਢਣਾ, ਮੂੰਹ ਕੌੜਾ ਰਹਿਣਾ, ਸਿੱਲ੍ਹ ਵਿੱਚ ਦਮਾ।',
    },
    primaryRoleAndAffinity: {
      en: 'Primary biochemical liver-cleansing and dehydration salt; removes surplus toxic intercellular water through liver, bile ducts, kidneys, and lungs.',
      hi: 'यकृत (लिवर) को स्वस्थ रखने और कोशिकाओं के बाहर जमा अतिरिक्त गंदे पानी को पित्त व मूत्र मार्ग से बाहर निकालने वाला प्रमुख विष-शोधक लवण।',
      pa: 'ਜਿਗਰ ਨੂੰ ਮਜ਼ਬੂਤ ਰੱਖਣ ਅਤੇ ਸੈੱਲਾਂ ਦੇ ਬਾਹਰ ਜਮ੍ਹਾਂ ਹੋਏ ਵਾਧੂ ਜ਼ਹਿਰੀਲੇ ਪਾਣੀ ਨੂੰ ਪਿੱਤੇ ਤੇ ਪਿਸ਼ਾਬ ਰਾਹੀਂ ਬਾਹਰ ਕੱਢਣ ਵਾਲਾ ਮੁੱਖ ਲੂਣ।',
    },
    keySymptoms: {
      en: [
        'Bitter taste in morning, dirty brownish-green tongue coating',
        'Heavy congested liver tenderness, morning loose stools & gas',
        'Wheezing cough or asthma triggered strictly by rain or damp air',
        'Water retention, puffy ankles, or foggy dullness in damp weather',
      ],
      hi: [
        'सुबह मुंह में कड़वा स्वाद और जीभ पर मटमैली हरी-भूरी परत',
        'यकृत क्षेत्र में भारीपन, सुबह उठते ही पतला दस्त व पेट में गैस',
        'बरसात, सीलन या नमी भरे मौसम में उभरने वाला दमा व घरघराहट',
        'शरीर में पानी भरना, टखनों में सूजन व नमी में सुस्ती',
      ],
      pa: [
        'ਸਵੇਰ ਵੇਲੇ ਮੂੰਹ ਕੌੜਾ ਹੋਣਾ ਅਤੇ ਜੀਭ ਉੱਤੇ ਹਰੀ-ਭੂਰੀ ਗੰਦੀ ਪਰਤ',
        'ਜਿਗਰ ਵਾਲੇ ਪਾਸੇ ਭਾਰੀਪਣ, ਸਵੇਰੇ ਉੱਠਦਿਆਂ ਹੀ ਪਤਲਾ ਪਖਾਨਾ ਤੇ ਗੈਸ',
        'ਮੀਂਹ, ਸਿੱਲ੍ਹ ਜਾਂ ਨਮੀ ਵਾਲੇ ਮੌਸਮ ਵਿੱਚ ਵਧਣ ਵਾਲਾ ਦਮਾ ਅਤੇ ਸਾਹ ਦੀ ਤਕਲੀਫ਼',
        'ਸਰੀਰ ਵਿੱਚ ਪਾਣੀ ਭਰਨਾ, ਗਿੱਟਿਆਂ ਵਿੱਚ ਸੋਜ ਅਤੇ ਸਿੱਲ੍ਹੇ ਮੌਸਮ ਵਿੱਚ ਸੁਸਤੀ',
      ],
    },
    worseFrom: {
      en: ['Damp basements, rain & humidity', 'Lying on the left side'],
      hi: ['बरसात, सीलन और नमी भरे स्थान', 'बाईं करवट लेटने से'],
      pa: ['ਮੀਂਹ, ਸਿੱਲ੍ਹ ਅਤੇ ਨਮੀ ਵਾਲੀ ਥਾਂ', 'ਖੱਬੇ ਪਾਸੇ ਲੇਟਣ ਨਾਲ'],
    },
    betterFrom: {
      en: ['Warm dry climate', 'Open dry sunshine & sitting up'],
      hi: ['शुष्क गर्म मौसम और धूप से', 'खुली हवा में बैठने से'],
      pa: ['ਖੁਸ਼ਕ ਗਰਮ ਮੌਸਮ ਅਤੇ ਧੁੱਪ ਨਾਲ', 'ਖੁੱਲ੍ਹੀ ਹਵਾ ਵਿੱਚ ਬੈਠਣ ਨਾਲ'],
    },
    dosageNote: {
      en: '6X (4 tablets 3× daily) for liver balance, bitter mouth, and damp-weather breathlessness.',
      hi: 'यकृत शुद्धि व कड़वे स्वाद हेतु 6X की ४ गोलियां दिन में ३ बार लें।',
      pa: 'ਜਿਗਰ ਦੀ ਸਫ਼ਾਈ ਅਤੇ ਮੂੰਹ ਦੇ ਕੌੜੇਪਣ ਲਈ 6X ਦੀਆਂ ੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩ ਵਾਰ ਲਓ।',
    },
  },
  {
    id: 'silicea',
    number: 12,
    category: 'bones',
    potency: '6X / 12X',
    theme: {
      border: 'border-zinc-400/50',
      activeBorder: 'border-zinc-600 ring-2 ring-zinc-500/25',
      bgTint: 'bg-zinc-500/8',
      badgeBg: 'bg-zinc-500/15 border border-zinc-500/35',
      badgeText: 'text-zinc-900 dark:text-zinc-200',
      iconBg: 'bg-zinc-100 border border-zinc-300 dark:bg-zinc-900/50 dark:border-zinc-600/60',
      accentHex: '#52525B',
      softHex: '#F4F4F5',
    },
    name: {
      en: 'Silicea',
      hi: 'सिलिसिया',
      pa: 'ਸਿਲਿਸ਼ੀਆ',
    },
    shortName: {
      en: 'Silicea',
      hi: 'सिलिसिया',
      pa: 'ਸਿਲਿਸ਼ੀਆ',
    },
    themeBadge: {
      en: 'Silver · Biochemic Surgeon',
      hi: 'गहरा ऊतक व बायोकेमिक शल्यक',
      pa: 'ਡੂੰਘਾ ਟਿਸ਼ੂ ਤੇ ਕੁਦਰਤੀ ਸਰਜਨ',
    },
    svgCaption: {
      en: 'Deep Tissue, Nail & Hair',
      hi: 'गहरा ऊतक, नाखून व केश',
      pa: 'ਡੂੰਘਾ ਟਿਸ਼ੂ, ਨਹੁੰ ਤੇ ਵਾਲ',
    },
    coreSummary: {
      en: 'Biochemic surgeon, expels deep pus/splinters, weak nails, hair fall, immunity.',
      hi: 'बायोकेमिक शल्यक, गहरा मवाद व कांटा बाहर निकाले, कमज़ोर नाखून, बाल झड़ना, रोग-प्रतिरोधक शक्ति।',
      pa: 'ਬਾਇਓਕੈਮਿਕ ਸਰਜਨ, ਡੂੰਘੀ ਪੀਕ ਤੇ ਕੰਡਾ ਬਾਹਰ ਕੱਢੇ, ਕਮਜ਼ੋਰ ਨਹੁੰ, ਵਾਲ ਝੜਨਾ, ਰੋਗ-ਪ੍ਰਤੀਰੋਧਕ ਤਾਕਤ।',
    },
    primaryRoleAndAffinity: {
      en: 'Known as the "Biochemic Surgeon" — ripens and expels deep trapped pus, splinters, and waste while strengthening hair roots, nails, connective matrix, and immunity.',
      hi: 'इसे "बायोकेमिक शल्य-चिकित्सक" कहा जाता है — बिना चीरा लगाए गहरे फंसे मवाद, कांटे व अशुद्धि को बाहर निकालता है तथा बालों की जड़ों, नाखूनों व रोग-प्रतिरोधक क्षमता को सुदृढ़ करता है।',
      pa: 'ਇਸ ਨੂੰ "ਬਾਇਓਕੈਮਿਕ ਸਰਜਨ" ਕਿਹਾ ਜਾਂਦਾ ਹੈ — ਬਿਨਾਂ ਚੀਰ-ਫਾੜ ਦੇ ਡੂੰਘੀ ਫਸੀ ਪੀਕ, ਕੰਡੇ ਤੇ ਗੰਦਗੀ ਨੂੰ ਬਾਹਰ ਕੱਢਦਾ ਹੈ ਅਤੇ ਵਾਲਾਂ, ਨਹੁੰਆਂ ਤੇ ਸਰੀਰ ਦੀ ਸੁਰੱਖਿਆ ਤਾਕਤ ਨੂੰ ਮਜ਼ਬੂਤ ਕਰਦਾ ਹੈ।',
    },
    keySymptoms: {
      en: [
        'Deep painful boils, abscesses, or styes that refuse to ripen',
        'Brittle nails with white spots, split hair, or premature hair fall',
        'Foul cold foot sweat and general chilliness from low immunity',
        'Expels splinters or ingrown nail suppuration gently',
      ],
      hi: [
        'गहरे दर्दनाक फोड़े, फुंसी या आंख की गुहेरी जो पककर न फूटे',
        'नाखूनों पर सफेद धब्बे, नाखून टूटना तथा जड़ से बालों का झड़ना',
        'पैरों में दुर्गंधयुक्त पसीना, अधिक ठंड लगना व बार-बार संक्रमण',
        'त्वचा में घुसे कांटे या नाखून के पास के मवाद को बाहर निकालना',
      ],
      pa: [
        'ਡੂੰਘੇ ਦਰਦਨਾਕ ਫੋੜੇ, ਗੁਹਾਂਜਣੀ ਜਾਂ ਪੀਕ ਜੋ ਪੱਕ ਕੇ ਬਾਹਰ ਨਾ ਨਿਕਲੇ',
        'ਨਹੁੰਆਂ ਉੱਤੇ ਸਫ਼ੇਦ ਦਾਗ਼, ਕਮਜ਼ੋਰ ਨਹੁੰ ਅਤੇ ਜੜ੍ਹ ਤੋਂ ਵਾਲਾਂ ਦਾ ਝੜਨਾ',
        'ਪੈਰਾਂ ਵਿੱਚ ਬਦਬੂਦਾਰ ਪਸੀਨਾ, ਵਧੇਰੇ ਠੰਢ ਲੱਗਣਾ ਅਤੇ ਕਮਜ਼ੋਰ ਰੋਗ-ਰੱਖਿਆ',
        'ਚਮੜੀ ਵਿੱਚ ਫਸੇ ਕੰਡੇ ਜਾਂ ਨਹੁੰ ਕੋਲ ਦੀ ਪੀਕ ਨੂੰ ਸਹਿਜੇ ਬਾਹਰ ਕੱਢਣਾ',
      ],
    },
    worseFrom: {
      en: ['Cold drafts & damp winter', 'Uncovering the head or feet'],
      hi: ['ठंडी हवा व सर्दी के मौसम से', 'सिर या पैर खुले रहने से'],
      pa: ['ਠੰਢੀ ਹਵਾ ਅਤੇ ਸਰਦੀ ਦੇ ਮੌਸਮ ਨਾਲ', 'ਸਿਰ ਜਾਂ ਪੈਰ ਨੰਗੇ ਰਹਿਣ ਨਾਲ'],
    },
    betterFrom: {
      en: ['Warm wrapping & dry heat', 'Warm nourishing surroundings'],
      hi: ['गर्म कपड़े से ढकने व सिंकाई से', 'गर्म व शुष्क वातावरण में'],
      pa: ['ਗਰਮ ਕੱਪੜੇ ਨਾਲ ਢੱਕਣ ਤੇ ਸੇਕ ਨਾਲ', 'ਗਰਮ ਤੇ ਖੁਸ਼ਕ ਮਾਹੌਲ ਵਿੱਚ'],
    },
    dosageNote: {
      en: '6X to ripen boils/pus; 12X daily for weak nails, hair roots, and deep immunity.',
      hi: 'फोड़े पकाने हेतु 6X तथा नाखून, बालों व प्रतिरोधक शक्ति हेतु 12X की ४ गोलियां ३ बार।',
      pa: 'ਫੋੜੇ ਪਕਾਉਣ ਲਈ 6X ਅਤੇ ਨਹੁੰ, ਵਾਲਾਂ ਤੇ ਤਾਕਤ ਲਈ 12X ਦੀਆਂ ੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩ ਵਾਰ।',
    },
  },
];

const SaltOrganSvgIcon: React.FC<{ saltId: string; accent: string; soft: string }> = ({
  saltId,
  accent,
  soft,
}) => {
  switch (saltId) {
    case 'calc-fluor': // Bone & Elasticity
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path
            d="M21 20 C17 17, 15 22, 19 25 L39 45 C42 49, 47 47, 44 43 C47 40, 44 36, 40 39 L24 23 C27 19, 24 16, 21 20 Z"
            fill="#FFFFFF"
            stroke={accent}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M16 42 Q26 36, 36 42 T48 42" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeDasharray="3 2" />
        </svg>
      );
    case 'calc-phos': // Growing Cell & Blood
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <circle cx="27" cy="34" r="11" fill="#FFFFFF" stroke={accent} strokeWidth="2.2" />
          <circle cx="27" cy="34" r="4" fill={accent} />
          <circle cx="42" cy="23" r="8" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
          <path d="M42 19 V27 M38 23 H46" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'calc-sulph': // Skin & Cleansing Drop
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path
            d="M32 14 C32 14, 45 29, 45 38 A13 13 0 1 1 19 38 C19 29, 32 14, 32 14 Z"
            fill="#FFFFFF"
            stroke={accent}
            strokeWidth="2.4"
          />
          <path d="M26 39 L30 43 L39 33" fill="none" stroke={accent} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'ferr-phos': // Red Blood Cell & Shield
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path
            d="M32 15 L46 21 V32 C46 41, 39 48, 32 51 C25 48, 18 41, 18 32 V21 Z"
            fill="#FFFFFF"
            stroke={accent}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="7" fill={accent} opacity="0.22" />
          <circle cx="32" cy="32" r="4.5" fill={accent} />
        </svg>
      );
    case 'kali-mur': // Throat & Lungs
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path d="M32 14 V28 M32 28 L25 34 M32 28 L39 34" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M25 29 C17 31, 16 45, 23 47 C27 48, 29 43, 29 36 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
          <path d="M39 29 C47 31, 48 45, 41 47 C37 48, 35 43, 35 36 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
        </svg>
      );
    case 'kali-phos': // Brain & Nerve Spark
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path
            d="M23 22 C17 24, 17 38, 24 41 C26 46, 32 45, 32 41 V21 C29 18, 25 19, 23 22 Z"
            fill="#FFFFFF"
            stroke={accent}
            strokeWidth="2"
          />
          <path
            d="M41 22 C47 24, 47 38, 40 41 C38 46, 32 45, 32 41 V21 C35 18, 39 19, 41 22 Z"
            fill="#FFFFFF"
            stroke={accent}
            strokeWidth="2"
          />
          <path d="M34 25 L29 33 H34 L30 41" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'kali-sulph': // Skin Layers & Oxygen
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <rect x="16" y="37" width="32" height="7" rx="3.5" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
          <rect x="16" y="27" width="32" height="7" rx="3.5" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
          <circle cx="24" cy="20" r="3.5" fill={accent} />
          <circle cx="34" cy="18" r="4" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
          <circle cx="43" cy="21" r="2.8" fill={accent} />
        </svg>
      );
    case 'mag-phos': // Muscle & Lightning Relief
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path
            d="M17 34 Q32 23, 47 34 Q32 45, 17 34 Z"
            fill="#FFFFFF"
            stroke={accent}
            strokeWidth="2.2"
          />
          <path d="M35 18 L28 31 H35 L29 46" fill="none" stroke={accent} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'nat-mur': // Water Balance Droplet
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path
            d="M32 15 C32 15, 44 29, 44 37 A12 12 0 1 1 20 37 C20 29, 32 15, 32 15 Z"
            fill="#FFFFFF"
            stroke={accent}
            strokeWidth="2.3"
          />
          <path d="M23 39 Q32 35, 41 39" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'nat-phos': // Stomach & Acid Balance
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path
            d="M27 17 C27 23, 19 26, 20 37 C21 46, 36 47, 42 40 C46 35, 43 26, 36 27 C32 27, 32 21, 33 17"
            fill="#FFFFFF"
            stroke={accent}
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <line x1="25" y1="36" x2="39" y2="36" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'nat-sulph': // Liver & Detox
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <path
            d="M17 27 C24 20, 44 21, 47 28 C48 34, 38 42, 24 44 C17 45, 14 33, 17 27 Z"
            fill="#FFFFFF"
            stroke={accent}
            strokeWidth="2.3"
          />
          <path d="M32 23 V42" stroke={accent} strokeWidth="2" strokeDasharray="3 2" />
          <circle cx="39" cy="39" r="4.5" fill={soft} stroke={accent} strokeWidth="2" />
        </svg>
      );
    case 'silicea': // Deep Tissue & Nail/Hair
    default:
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill={soft} stroke={accent} strokeWidth="2" />
          <rect x="22" y="18" width="20" height="28" rx="10" fill="#FFFFFF" stroke={accent} strokeWidth="2.3" />
          <path d="M26 29 C26 24, 38 24, 38 29 V39 H26 Z" fill={soft} stroke={accent} strokeWidth="1.8" />
          <line x1="16" y1="46" x2="48" y2="46" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
};

export const VaultStudyChapter03: React.FC<VaultStudyChapter03Props> = ({
  lang,
  onSelectChapter,
  onNavigateVault,
  onFillCaseForm,
  playChime,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<SaltCategory>('all');
  const [expandedSaltId, setExpandedSaltId] = useState<string>('calc-fluor');
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      stopTts();
    };
  }, []);

  const copy = {
    en: {
      eyebrow: 'Biochemic Veda Study Curriculum · Lesson 03',
      title: 'Chapter 03: Complete Guide to All 12 Biochemic Tissue Salts',
      subtitle:
        'Explore Dr. Schüssler’s 12 essential mineral remedies with color-coded organ icons, tissue roles, symptoms, and modalities.',
      listenBtn: 'Listen Lesson',
      stopBtn: 'Stop Audio',
      searchPlaceholder: 'Search by salt name, organ, or symptom (e.g. fever, cramps, skin)...',
      clearSearch: 'Clear',
      categories: [
        { id: 'all' as SaltCategory, label: 'All 12 Salts' },
        { id: 'bones' as SaltCategory, label: 'Bones & Tissue' },
        { id: 'inflammation' as SaltCategory, label: 'Inflammation & Fever' },
        { id: 'nerves' as SaltCategory, label: 'Nerves & Pain' },
        { id: 'detox' as SaltCategory, label: 'Skin, Digestion & Detox' },
      ],
      showingCount: (n: number) => `Showing ${n} of 12 Tissue Salts`,
      noMatches: 'No tissue salt matched your search. Try another word or reset the filter.',
      resetFilter: 'Show All 12 Salts',
      primaryRoleLabel: 'Primary Role & Tissue Affinity',
      keySymptomsLabel: 'Key Symptoms',
      worseFromLabel: 'Worse From',
      betterFromLabel: 'Better From',
      standardPotencyLabel: 'Standard Potency & Dosage',
      viewMateriaBtn: 'View in Materia Medica',
      addPrescriptionBtn: 'Add to Prescription',
      tapToExpand: 'Tap for Details',
      tapToCollapse: 'Hide Details',
      prevBtn: 'Previous: Chapter 02',
      nextBtn: 'Next: Chapter 04 (BC 1–28 Combinations)',
    },
    hi: {
      eyebrow: 'जैव-चिकित्सा वेद अध्ययन पाठ्यक्रम · पाठ ०३',
      title: 'अध्याय 03: सभी 12 टिशू सॉल्ट्स का संपूर्ण परिचय',
      subtitle:
        'डॉ. शूस्लर के सभी १२ प्रमुख खनिज लवणों का रंग-संकेतित चित्रों, अंग-प्रभाव, लक्षणों व परिस्थितियों सहित पूर्ण अध्ययन।',
      listenBtn: 'पाठ सुनें',
      stopBtn: 'रोकें',
      searchPlaceholder: 'लवण का नाम, अंग या लक्षण खोजें (जैसे बुखार, दर्द, त्वचा, बलगम)...',
      clearSearch: 'हटाएं',
      categories: [
        { id: 'all' as SaltCategory, label: 'सभी 12 लवण' },
        { id: 'bones' as SaltCategory, label: 'हड्डियां व ऊतक' },
        { id: 'inflammation' as SaltCategory, label: 'सूजन व ज्वर' },
        { id: 'nerves' as SaltCategory, label: 'स्नायु व दर्द' },
        { id: 'detox' as SaltCategory, label: 'त्वचा, पाचन व शुद्धि' },
      ],
      showingCount: (n: number) => `१२ में से ${n} ऊतक लवण प्रदर्शित`,
      noMatches: 'खोज से कोई लवण नहीं मिला। कृपया दूसरा शब्द लिखें या सभी लवण देखें।',
      resetFilter: 'सभी 12 लवण देखें',
      primaryRoleLabel: 'मुख्य कार्य और प्रभावित अंग',
      keySymptomsLabel: 'प्रमुख लक्षण',
      worseFromLabel: 'कब बढ़ता है',
      betterFromLabel: 'कब आराम मिलता है',
      standardPotencyLabel: 'मानक शक्ति एवं खुराक',
      viewMateriaBtn: 'विस्तृत पोथी में पढ़ें',
      addPrescriptionBtn: 'नुस्खा पर्ची में जोड़ें',
      tapToExpand: 'विवरण देखें',
      tapToCollapse: 'विवरण समेटें',
      prevBtn: 'पिछला: अध्याय 02',
      nextBtn: 'अगला: अध्याय 04 (BC 1–28 संयोजन)',
    },
    pa: {
      eyebrow: 'ਬਾਇਓਕੈਮਿਕ ਵੇਦ ਅਧਿਐਨ ਪਾਠਕ੍ਰਮ · ਪਾਠ ੦੩',
      title: 'ਅਧਿਆਇ 03: ਸਾਰੇ 12 ਟਿਸ਼ੂ ਲੂਣਾਂ ਦੀ ਸੰਪੂਰਨ ਜਾਣਕਾਰੀ',
      subtitle:
        'ਡਾ. ਸ਼ੂਸਲਰ ਦੇ ਸਾਰੇ ੧੨ ਜ਼ਰੂਰੀ ਖਣਿਜ ਲੂਣਾਂ ਦੀ ਰੰਗ-ਸੰਕੇਤਕ ਤਸਵੀਰਾਂ, ਅੰਗ-ਅਸਰ, ਲੱਛਣਾਂ ਤੇ ਹਾਲਤਾਂ ਸਮੇਤ ਮੁਕੰਮਲ ਜਾਣਕਾਰੀ।',
      listenBtn: 'ਪਾਠ ਸੁਣੋ',
      stopBtn: 'ਰੋਕੋ',
      searchPlaceholder: 'ਲੂਣ ਦਾ ਨਾਮ, ਅੰਗ ਜਾਂ ਲੱਛਣ ਲੱਭੋ (ਜਿਵੇਂ ਬੁਖਾਰ, ਦਰਦ, ਚਮੜੀ, ਬਲਗ਼ਮ)...',
      clearSearch: 'ਸਾਫ਼ ਕਰੋ',
      categories: [
        { id: 'all' as SaltCategory, label: 'ਸਾਰੇ 12 ਲੂਣ' },
        { id: 'bones' as SaltCategory, label: 'ਹੱਡੀਆਂ ਤੇ ਟਿਸ਼ੂ' },
        { id: 'inflammation' as SaltCategory, label: 'ਸੋਜ ਤੇ ਬੁਖਾਰ' },
        { id: 'nerves' as SaltCategory, label: 'ਨਸਾਂ ਤੇ ਦਰਦ' },
        { id: 'detox' as SaltCategory, label: 'ਚਮੜੀ, ਹਾਜ਼ਮਾ ਤੇ ਸ਼ੁੱਧੀ' },
      ],
      showingCount: (n: number) => `੧੨ ਵਿੱਚੋਂ ${n} ਟਿਸ਼ੂ ਲੂਣ ਦਿਖਾਏ ਗਏ`,
      noMatches: 'ਤੁਹਾਡੀ ਖੋਜ ਨਾਲ ਕੋਈ ਲੂਣ ਨਹੀਂ ਮਿਲਿਆ। ਕੋਈ ਹੋਰ ਸ਼ਬਦ ਲਿਖੋ ਜਾਂ ਸਾਰੇ ਲੂਣ ਵੇਖੋ।',
      resetFilter: 'ਸਾਰੇ 12 ਲੂਣ ਵੇਖੋ',
      primaryRoleLabel: 'ਮੁੱਖ ਕੰਮ ਅਤੇ ਪ੍ਰਭਾਵਿਤ ਅੰਗ',
      keySymptomsLabel: 'ਮੁੱਖ ਲੱਛਣ',
      worseFromLabel: 'ਕਦੋਂ ਵਧਦਾ ਹੈ',
      betterFromLabel: 'ਕਦੋਂ ਆਰਾਮ ਮਿਲਦਾ ਹੈ',
      standardPotencyLabel: 'ਮਿਆਰੀ ਤਾਕਤ ਅਤੇ ਖੁਰਾਕ',
      viewMateriaBtn: 'ਵਿਸਥਾਰ ਪੋਥੀ ਵਿੱਚ ਪੜ੍ਹੋ',
      addPrescriptionBtn: 'ਨੁਸਖ਼ਾ ਪਰਚੀ ਵਿੱਚ ਜੋੜੋ',
      tapToExpand: 'ਵੇਰਵਾ ਵੇਖੋ',
      tapToCollapse: 'ਵੇਰਵਾ ਬੰਦ ਕਰੋ',
      prevBtn: 'ਪਿਛਲਾ: ਅਧਿਆਇ 02',
      nextBtn: 'ਅਗਲਾ: ਅਧਿਆਇ 04 (BC 1–28 ਮਿਸ਼ਰਣ)',
    },
  }[lang];

  const filteredSalts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SALTS_CHAPTER_DATA.filter((salt) => {
      if (categoryFilter !== 'all' && salt.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      const haystacks = [
        salt.name.en,
        salt.name.hi,
        salt.name.pa,
        salt.shortName.en,
        salt.shortName.hi,
        salt.shortName.pa,
        salt.coreSummary[lang],
        salt.primaryRoleAndAffinity[lang],
        ...salt.keySymptoms[lang],
        ...salt.worseFrom[lang],
        ...salt.betterFrom[lang],
      ]
        .join(' ')
        .toLowerCase();
      return haystacks.includes(q);
    });
  }, [categoryFilter, searchQuery, lang]);

  const handleToggleSalt = (saltId: string) => {
    playChime?.();
    setExpandedSaltId((prev) => (prev === saltId ? '' : saltId));
  };

  const handleAddToPrescription = (salt: Chapter03SaltEntry) => {
    playChime?.();
    if (onFillCaseForm) {
      onFillCaseForm({
        chiefComplaint: `${salt.name[lang]} (${salt.shortName[lang]}) — ${salt.coreSummary[lang]}`,
        modalitiesText: `${copy.worseFromLabel}: ${salt.worseFrom[lang].join(', ')} | ${copy.betterFromLabel}: ${salt.betterFrom[lang].join(', ')}`,
        potencyBioCombNotes: `${salt.name[lang]} ${salt.potency} — ${salt.dosageNote[lang]}`,
        dietRegimenAdvice:
          lang === 'hi'
            ? 'दवा से १५ मिनट पहले व बाद कुछ न खाएं; कच्चा प्याज़, लहसुन व कॉफ़ी से बचें।'
            : lang === 'pa'
            ? 'ਦਵਾਈ ਤੋਂ ੧੫ ਮਿੰਟ ਪਹਿਲਾਂ ਤੇ ਬਾਅਦ ਕੁਝ ਨਾ ਖਾਓ; ਕੱਚਾ ਪਿਆਜ਼, ਲਸਣ ਤੇ ਕੌਫ਼ੀ ਤੋਂ ਪਰਹੇਜ਼ ਰੱਖੋ।'
            : 'Keep a strict 15-minute gap before/after meals; avoid raw onion, garlic, coffee, and mint.',
        timestamp: Date.now(),
      });
      return;
    }
    onNavigateVault('caseform', salt.id);
  };

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stopTts();
      setIsSpeaking(false);
      return;
    }
    const targetSalts = filteredSalts.length > 0 ? filteredSalts : SALTS_CHAPTER_DATA;
    const text = [
      copy.title,
      copy.subtitle,
      ...targetSalts.map((s) => `${s.number}. ${s.name[lang]}: ${s.coreSummary[lang]}`),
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
      {/* Chapter 03 Hero Header */}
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
              {copy.showingCount(filteredSalts.length)}
            </span>
          </div>
        </div>
      </header>

      {/* 12 Tissue Salts Color-Coded Directory Grid */}
      {filteredSalts.length === 0 ? (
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredSalts.map((salt) => {
            const isExpanded = expandedSaltId === salt.id;
            return (
              <article
                key={salt.id}
                className={`rounded-3xl bg-[var(--bg-card)] border transition-all overflow-hidden ${
                  isExpanded
                    ? `${salt.theme.activeBorder} md:col-span-2`
                    : `${salt.theme.border} hover:border-amber-500/70`
                }`}
              >
                {/* Clickable Card Header */}
                <button
                  type="button"
                  onClick={() => handleToggleSalt(salt.id)}
                  aria-expanded={isExpanded}
                  className={`w-full p-4 sm:p-5 text-left flex items-start gap-3.5 cursor-pointer transition-colors ${
                    isExpanded ? salt.theme.bgTint : 'hover:bg-[var(--bg-card-sub)]/60'
                  }`}
                >
                  {/* Custom Offline SVG Organ/Symptom Icon */}
                  <div className="flex flex-col items-center gap-1 shrink-0">
                    <div className={`p-1.5 rounded-2xl ${salt.theme.iconBg}`}>
                      <SaltOrganSvgIcon
                        saltId={salt.id}
                        accent={salt.theme.accentHex}
                        soft={salt.theme.softHex}
                      />
                    </div>
                    <span className="text-[10px] font-bold text-[var(--text-muted)] text-center max-w-[74px] leading-tight">
                      {salt.svgCaption[lang]}
                    </span>
                  </div>

                  {/* Card Core Info */}
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                        <span
                          className={`px-2 py-0.5 rounded-lg text-[11px] font-extrabold ${salt.theme.badgeBg} ${salt.theme.badgeText}`}
                        >
                          #{String(salt.number).padStart(2, '0')} · {salt.shortName[lang]}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-lg text-[11px] font-bold ${salt.theme.badgeBg} ${salt.theme.badgeText}`}
                        >
                          {salt.themeBadge[lang]}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--text-muted)] shrink-0">
                        <span>{isExpanded ? copy.tapToCollapse : copy.tapToExpand}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </span>
                    </div>

                    <h2 className="text-base sm:text-lg font-black font-serif text-[var(--text-main)] leading-snug">
                      {salt.name[lang]}
                    </h2>

                    <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                      {salt.coreSummary[lang]}
                    </p>
                  </div>
                </button>

                {/* Expandable Detailed Clinical View */}
                {isExpanded && (
                  <div className="px-4 sm:px-5 pb-5 pt-4 border-t border-[var(--border-color)] space-y-4">
                    {/* Primary Role & Tissue Affinity */}
                    <div className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-1">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-800 dark:text-amber-300">
                        <Sparkles className="w-3.5 h-3.5 shrink-0" />
                        <span>{copy.primaryRoleLabel}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--text-main)] leading-relaxed">
                        {salt.primaryRoleAndAffinity[lang]}
                      </p>
                    </div>

                    {/* Key Symptoms + Modalities */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                      {/* Key Symptoms */}
                      <div className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2">
                        <p className="text-xs font-extrabold text-[var(--text-main)]">
                          {copy.keySymptomsLabel}
                        </p>
                        <ul className="space-y-1.5">
                          {salt.keySymptoms[lang].map((symptom, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-main)] leading-snug"
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                                style={{ backgroundColor: salt.theme.accentHex }}
                              />
                              <span>{symptom}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Modalities: Worse From & Better From */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                        <div className="p-3.5 rounded-2xl bg-rose-500/8 border border-rose-500/30 space-y-1.5">
                          <div className="flex items-center gap-1.5 text-xs font-extrabold text-rose-900 dark:text-rose-200">
                            <ThumbsDown className="w-3.5 h-3.5 shrink-0" />
                            <span>{copy.worseFromLabel}</span>
                          </div>
                          <ul className="space-y-1">
                            {salt.worseFrom[lang].map((w, idx) => (
                              <li key={idx} className="text-xs text-[var(--text-main)] leading-snug">
                                • {w}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-3.5 rounded-2xl bg-emerald-500/8 border border-emerald-500/30 space-y-1.5">
                          <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-900 dark:text-emerald-200">
                            <ThumbsUp className="w-3.5 h-3.5 shrink-0" />
                            <span>{copy.betterFromLabel}</span>
                          </div>
                          <ul className="space-y-1">
                            {salt.betterFrom[lang].map((b, idx) => (
                              <li key={idx} className="text-xs text-[var(--text-main)] leading-snug">
                                • {b}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Standard Potency & Quick Action Shortcuts */}
                    <div className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <FlaskConical className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                        <div className="space-y-0.5">
                          <p className="text-xs font-extrabold text-[var(--text-main)]">
                            {copy.standardPotencyLabel} · {salt.potency}
                          </p>
                          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                            {salt.dosageNote[lang]}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onNavigateVault('pothi', salt.id)}
                          className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-500 text-xs font-bold text-[var(--text-main)] flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                        >
                          <BookOpen className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
                          <span>{copy.viewMateriaBtn}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleAddToPrescription(salt)}
                          className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[var(--accent-primary)] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                        >
                          <FilePlus2 className="w-4 h-4 shrink-0" />
                          <span>{copy.addPrescriptionBtn}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Bottom Navigation: Previous Chapter 02 <-> Next Chapter 04 (BC 1–28 Combinations) */}
      <footer className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={() => {
            onSelectChapter(2);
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
            onSelectChapter(4);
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
