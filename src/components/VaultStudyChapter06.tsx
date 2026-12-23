import React, { useEffect, useState } from 'react';
import {
  AlertOctagon,
  ArrowLeft,
  BookOpen,
  BriefcaseMedical,
  Clock,
  Droplets,
  Flame,
  LayoutGrid,
  ShieldAlert,
  Sparkles,
  Sun,
  Thermometer,
  Utensils,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { Language, VaultTab } from '../types';
import { isTtsSupported, speakText, stopTts } from '../utils/speechTts';

export type StudyChapterSelection = 'index' | 1 | 2 | 3 | 4 | 5 | 6;

interface VaultStudyChapter06Props {
  lang: Language;
  onSelectChapter: (chapter: StudyChapterSelection) => void;
  onNavigateVault: (tab: VaultTab, saltId?: string) => void;
  playChime?: () => void;
}

export const VaultStudyChapter06: React.FC<VaultStudyChapter06Props> = ({
  lang,
  onSelectChapter,
  onNavigateVault,
  playChime,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      stopTts();
    };
  }, []);

  const copy = {
    en: {
      eyebrow: 'Biochemic Veda Study Curriculum · Lesson 06',
      title: 'Chapter 06: Biochemic First Aid & Daily Wellness Guide',
      subtitle:
        'Practical everyday acute first-aid protocols, the essential 6-remedy home & travel kit, seasonal routines, and hospital emergency boundaries.',
      listenBtn: 'Listen Lesson',
      stopBtn: 'Stop Audio',
      dosageBadge:
        'Acute First Aid: 4 Tablets in Lukewarm Water every 15–30 mins until relief',

      sec1Tag: '01 · Immediate Care',
      sec1Title: 'Emergency First Aid Quick-Reference',
      firstAidCards: [
        {
          id: 'cuts',
          saltId: 'ferr-phos',
          remedy: 'Ferrum Phos 6X',
          title: 'Minor Cuts, Bruises & Bleeding',
          guide:
            'Dissolve 4 tablets in lukewarm boiled-cooled water for a gentle clean wash + take 4 tablets orally every 15 mins until calm.',
          accent: 'border-rose-500/35 bg-rose-500/8 text-rose-900 dark:text-rose-200',
        },
        {
          id: 'burns',
          saltId: 'kali-mur',
          remedy: 'Kali Mur 6X + Ferrum Phos 6X',
          title: 'Minor Burns & Scalds',
          guide:
            'Take orally every 15 mins + apply a cool clean paste of Kali Mur tablets gently over the cooled skin to help prevent blisters.',
          accent: 'border-orange-500/35 bg-orange-500/8 text-orange-900 dark:text-orange-200',
        },
        {
          id: 'stings',
          saltId: 'nat-mur',
          remedy: 'Natrum Mur 6X',
          title: 'Insect Bites & Bee Stings',
          guide:
            'Take 4 tablets orally every 15 mins + apply a clean moist paste of crushed Natrum Mur tablets directly over the sting area.',
          accent: 'border-cyan-500/35 bg-cyan-500/8 text-cyan-900 dark:text-cyan-200',
        },
        {
          id: 'cramps',
          saltId: 'mag-phos',
          remedy: 'Magnesia Phos 6X',
          title: 'Sudden Cramps, Sprains & Spasms',
          guide:
            'Dissolve 4–6 tablets in a half cup of warm water and sip slowly every 15 mins for rapid muscle and nerve relaxation.',
          accent: 'border-violet-500/35 bg-violet-500/8 text-violet-900 dark:text-violet-200',
        },
        {
          id: 'sunstroke',
          saltId: 'nat-mur',
          remedy: 'Natrum Mur 6X + Ferrum Phos 6X',
          title: 'Sunstroke & Heat Exhaustion',
          guide:
            'Move to cool shade, sip water steadily, and alternate 4 tablets every 20 mins until throbbing heat and dizziness subside.',
          accent: 'border-amber-500/35 bg-amber-500/8 text-amber-900 dark:text-amber-200',
        },
        {
          id: 'fever',
          saltId: 'ferr-phos',
          remedy: 'Ferrum Phos 6X',
          title: 'Sudden Fever / Sore Throat Onset',
          guide:
            'Give 4 tablets every 30 mins at the very first sign of chill, flushed cheeks, earache, or raw throat.',
          accent: 'border-emerald-500/35 bg-emerald-500/8 text-emerald-900 dark:text-emerald-200',
        },
      ],

      sec2Tag: '02 · Home & Travel Kit',
      sec2Title: 'Family First-Aid Kit',
      sec2Sub:
        'Keep the "Essential 6-Remedy Family Kit" plus BC 28 in a clean dry pouch at home and during travel for safe, gentle everyday preparedness:',
      svgKitCaption: 'Essential 6-Remedy Family First-Aid Box',
      kitItems: [
        { saltId: 'ferr-phos', name: 'Ferrum Phos 6X', role: 'Fevers, cuts, bleeding & early colds' },
        { saltId: 'kali-mur', name: 'Kali Mur 6X', role: 'Minor burns, sore throat & white mucus' },
        { saltId: 'mag-phos', name: 'Mag Phos 6X', role: 'Colic, spasms, cramps & sprain ache' },
        { saltId: 'nat-mur', name: 'Nat Mur 6X', role: 'Insect bites, watery cold & sunstroke' },
        { saltId: 'nat-phos', name: 'Nat Phos 6X', role: 'Travel acidity, sour reflux & indigestion' },
        { saltId: 'kali-phos', name: 'Kali Phos 6X', role: 'Exhaustion, headache & travel stress' },
      ],
      kitTonicHighlight:
        'Daily Vitality Partner — BC 28 (All 12 Tissue Salts): Keep handy as a restorative daily mineral tonic.',

      sec3Tag: '03 · Daily Wellness & Seasons',
      sec3Title: 'Daily Wellness & Seasonal Immunity Routine',
      routines: [
        {
          saltId: 'kali-phos',
          remedy: 'Kali Phos 6X',
          title: 'Morning / Exam / Office Mental Focus',
          desc: 'Nourishes calm nerve clarity, study memory, and steady concentration during demanding workdays.',
        },
        {
          saltId: 'nat-phos',
          remedy: 'Nat Phos 6X',
          title: 'Heavy Meal / Acidity Protection',
          desc: 'Take 4 tablets after rich, oily, or festive meals to neutralize sour acid buildup and bloating.',
        },
        {
          saltId: 'calc-phos',
          remedy: 'Ferrum Phos 6X + Calc Phos 6X',
          title: 'Seasonal Weather Change Immunity',
          desc: 'Strengthens blood oxygenation and cellular tissue resilience across winter, monsoon, and spring transitions.',
        },
      ],

      warningTitle: 'Emergency Warning',
      warningBody:
        'Biochemic First Aid is only for minor everyday support. For deep wounds, heavy uncontrolled bleeding, severe burns, suspected bone fractures, venomous snake/scorpion bites, chest pain, breathing collapse, or high unconscious fever, rush immediately to the nearest hospital or emergency medical service.',

      viewInPothi: 'Open Salt Details',
      prevBtn: 'Previous: Chapter 05',
      backIndexBtn: 'Back to Course Index',
    },
    hi: {
      eyebrow: 'जैव-चिकित्सा वेद अध्ययन पाठ्यक्रम · पाठ ०६',
      title: 'अध्याय 06: दैनिक जीवन एवं आपातकालीन प्राथमिक चिकित्सा',
      subtitle:
        'दैनिक जीवन की आकस्मिक प्राथमिक सहायता, परिवार व यात्रा की ६ प्रमुख औषधियों की किट, ऋतु अनुसार स्वास्थ्य नियम तथा अस्पताल जाने की सीमाएं।',
      listenBtn: 'पाठ सुनें',
      stopBtn: 'रोकें',
      dosageBadge:
        'तीव्र प्राथमिक सहायता: आराम मिलने तक हर १५–३० मिनट में गुनगुने पानी के साथ ४ गोलियां',

      sec1Tag: '०१ · तत्काल प्राथमिक चिकित्सा',
      sec1Title: 'तत्काल प्राथमिक चिकित्सा संक्षिप्त निर्देशिका',
      firstAidCards: [
        {
          id: 'cuts',
          saltId: 'ferr-phos',
          remedy: 'फेरम फॉस 6X',
          title: 'चोट, खरोंच व हल्का खून बहना',
          guide:
            'गुनगुने उबालकर ठंडे किए स्वच्छ पानी में ४ गोलियां घोलकर घाव हल्के से धोएं + हर १५ मिनट में ४ गोलियां मुंह से लें।',
          accent: 'border-rose-500/35 bg-rose-500/8 text-rose-900 dark:text-rose-200',
        },
        {
          id: 'burns',
          saltId: 'kali-mur',
          remedy: 'काली म्यूर 6X + फेरम फॉस 6X',
          title: 'हल्का जलना या गरम भाप लगना',
          guide:
            'हर १५ मिनट में गोलियां मुंह से लें + छाले रोकने के लिए काली म्यूर की गोलियों का ठंडा स्वच्छ लेप जले हिस्से पर लगाएं।',
          accent: 'border-orange-500/35 bg-orange-500/8 text-orange-900 dark:text-orange-200',
        },
        {
          id: 'stings',
          saltId: 'nat-mur',
          remedy: 'नेट्रम म्यूर 6X',
          title: 'कीड़े या मधुमक्खी का डंक',
          guide:
            'हर १५ मिनट में ४ गोलियां मुंह से लें + पीसी हुई गोलियों का स्वच्छ लेप डंक वाले स्थान पर हल्के से लगाएं।',
          accent: 'border-cyan-500/35 bg-cyan-500/8 text-cyan-900 dark:text-cyan-200',
        },
        {
          id: 'cramps',
          saltId: 'mag-phos',
          remedy: 'मैग्नीशिया फॉस 6X',
          title: 'मोच, खिंचाव या अचानक ऐंठन',
          guide:
            'आधे कप गुनगुने पानी में ४–६ गोलियां घोलकर हर १५ मिनट में धीरे-धीरे पिएं ताकि मांसपेशियों को तुरंत आराम मिले।',
          accent: 'border-violet-500/35 bg-violet-500/8 text-violet-900 dark:text-violet-200',
        },
        {
          id: 'sunstroke',
          saltId: 'nat-mur',
          remedy: 'नेट्रम म्यूर 6X + फेरम फॉस 6X',
          title: 'लू लगना व गर्मी से थकावट',
          guide:
            'शीतल छाया में विश्राम करें, थोड़ा-थोड़ा पानी पिएं और हर २० मिनट पर बारी-बारी से ४ गोलियां लें।',
          accent: 'border-amber-500/35 bg-amber-500/8 text-amber-900 dark:text-amber-200',
        },
        {
          id: 'fever',
          saltId: 'ferr-phos',
          remedy: 'फेरम फॉस 6X',
          title: 'अचानक बुखार या गला खराब होना',
          guide:
            'कंपकंपी, गाल लाल होने, कान दर्द या गले की शुरुआती खराश पर तुरंत हर ३० मिनट में ४ गोलियां दें।',
          accent: 'border-emerald-500/35 bg-emerald-500/8 text-emerald-900 dark:text-emerald-200',
        },
      ],

      sec2Tag: '०२ · घर व यात्रा की किट',
      sec2Title: 'पारिवारिक प्राथमिक चिकित्सा किट',
      sec2Sub:
        'घर और यात्रा में सदैव इन ६ आवश्यक लवणों की पारिवारिक किट तथा दैनिक ऊर्जा हेतु BC 28 साथ रखें:',
      svgKitCaption: '६ आवश्यक औषधियों की पारिवारिक प्राथमिक चिकित्सा किट',
      kitItems: [
        { saltId: 'ferr-phos', name: 'फेरम फॉस 6X', role: 'बुखार, चोट, रक्तस्राव व शुरुआती सर्दी' },
        { saltId: 'kali-mur', name: 'काली म्यूर 6X', role: 'हल्का जलना, गला सूजन व सफेद कफ' },
        { saltId: 'mag-phos', name: 'मैग फॉस 6X', role: 'पेट मरोड़, ऐंठन, मोच व तेज़ दर्द' },
        { saltId: 'nat-mur', name: 'नेट म्यूर 6X', role: 'कीड़े का डंक, पानी जैसा ज़ुकाम व लू' },
        { saltId: 'nat-phos', name: 'नेट फॉस 6X', role: 'यात्रा में अम्लता, खट्टी डकार व अपच' },
        { saltId: 'kali-phos', name: 'काली फॉस 6X', role: 'थकान, सिरदर्द व मानसिक तनाव' },
      ],
      kitTonicHighlight:
        'दैनिक शक्तिवर्धक साथी — BC 28 (सभी १२ ऊतक लवण): दैनिक कोशिकीय ऊर्जा व रोग-प्रतिरोध हेतु साथ रखें।',

      sec3Tag: '०३ · दैनिक स्वास्थ्य एवं ऋतुचर्या',
      sec3Title: 'दैनिक स्वास्थ्य एवं ऋतु परिवर्तन सुरक्षा नियम',
      routines: [
        {
          saltId: 'kali-phos',
          remedy: 'काली फॉस 6X',
          title: 'प्रातःकाल, परीक्षा व कार्यालय एकाग्रता',
          desc: 'अध्ययन, परीक्षा व कठिन कार्य के दौरान स्मरण शक्ति, शांत स्नायु और मानसिक स्पष्टता बढ़ाता है।',
        },
        {
          saltId: 'nat-phos',
          remedy: 'नेट फॉस 6X',
          title: 'भारी भोजन व अम्लता से सुरक्षा',
          desc: 'तले-भुने या भारी भोजन के बाद ४ गोलियां लेने से अम्लता, सीने की जलन व गैस शांत रहती है।',
        },
        {
          saltId: 'calc-phos',
          remedy: 'फेरम फॉस 6X + कैल फॉस 6X',
          title: 'ऋतु परिवर्तन पर रोग-प्रतिरोधक सुरक्षा',
          desc: 'सर्दी, वर्षा या बसंत के बदलते मौसम में रक्त व कोशिकीय रक्षा कवच को मज़बूत बनाए रखता है।',
        },
      ],

      warningTitle: 'आपातकालीन चेतावनी',
      warningBody:
        'बायोकेमिक प्राथमिक चिकित्सा केवल सामान्य व हल्के लक्षणों में सहायता हेतु है। गहरे घाव, अनियंत्रित रक्तस्राव, गंभीर जलने, हड्डी टूटने की आशंका, जहरीले सांप या बिच्छू के काटने, सीने में दर्द, सांस रुकने या बेहोशी वाले तेज़ बुखार में बिना देरी किए तुरंत अस्पताल या आपातकालीन चिकित्सक से संपर्क करें।',

      viewInPothi: 'विस्तृत विवरण देखें',
      prevBtn: 'पिछला: अध्याय 05',
      backIndexBtn: 'पाठ्यक्रम सूची पर वापस जाएं',
    },
    pa: {
      eyebrow: 'ਬਾਇਓਕੈਮਿਕ ਵੇਦ ਅਧਿਐਨ ਪਾਠਕ੍ਰਮ · ਪਾਠ ੦੬',
      title: 'ਅਧਿਆਇ 06: ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਅਤੇ ਐਮਰਜੈਂਸੀ ਮੁੱਢਲੀ ਸਹਾਇਤਾ',
      subtitle:
        'ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਦੀ ਤੁਰੰਤ ਮੁੱਢਲੀ ਸਹਾਇਤਾ, ਘਰ ਤੇ ਸਫ਼ਰ ਲਈ ੬ ਜ਼ਰੂਰੀ ਦਵਾਈਆਂ ਦੀ ਕਿੱਟ, ਰੁੱਤ ਬਦਲਣ ਸਮੇਂ ਸਿਹਤ ਨਿਯਮ ਅਤੇ ਹਸਪਤਾਲ ਜਾਣ ਦੀਆਂ ਹੱਦਾਂ।',
      listenBtn: 'ਪਾਠ ਸੁਣੋ',
      stopBtn: 'ਰੋਕੋ',
      dosageBadge:
        'ਤੁਰੰਤ ਮੁੱਢਲੀ ਸਹਾਇਤਾ: ਆਰਾਮ ਮਿਲਣ ਤੱਕ ਹਰ ੧੫–੩੦ ਮਿੰਟ ਬਾਅਦ ਕੋਸੇ ਪਾਣੀ ਨਾਲ ੪ ਗੋਲੀਆਂ',

      sec1Tag: '੦੧ · ਤੁਰੰਤ ਮੁੱਢਲੀ ਸਹਾਇਤਾ',
      sec1Title: 'ਐਮਰਜੈਂਸੀ ਮੁੱਢਲੀ ਸਹਾਇਤਾ ਤੁਰੰਤ ਗਾਈਡ',
      firstAidCards: [
        {
          id: 'cuts',
          saltId: 'ferr-phos',
          remedy: 'ਫੇਰਮ ਫਾਸ 6X',
          title: 'ਮਾਮੂਲੀ ਸੱਟ, ਖਰੋਚ ਅਤੇ ਖੂਨ ਵਗਣਾ',
          guide:
            'ਉਬਾਲ ਕੇ ਕੋਸੇ ਕੀਤੇ ਸਾਫ਼ ਪਾਣੀ ਵਿੱਚ ੪ ਗੋਲੀਆਂ ਘੋਲ ਕੇ ਸੱਟ ਨੂੰ ਹੌਲੀ-ਹੌਲੀ ਧੋਵੋ + ਹਰ ੧੫ ਮਿੰਟ ਵਿੱਚ ੪ ਗੋਲੀਆਂ ਮੂੰਹ ਰਾਹੀਂ ਲਓ।',
          accent: 'border-rose-500/35 bg-rose-500/8 text-rose-900 dark:text-rose-200',
        },
        {
          id: 'burns',
          saltId: 'kali-mur',
          remedy: 'ਕਾਲੀ ਮਿਊਰ 6X + ਫੇਰਮ ਫਾਸ 6X',
          title: 'ਹਲਕਾ ਸੜਨਾ ਜਾਂ ਭਾਫ਼ ਲੱਗਣੀ',
          guide:
            'ਹਰ ੧੫ ਮਿੰਟ ਵਿੱਚ ਗੋਲੀਆਂ ਮੂੰਹ ਰਾਹੀਂ ਲਓ + ਛਾਲੇ ਰੋਕਣ ਲਈ ਕਾਲੀ ਮਿਊਰ ਦੀਆਂ ਗੋਲੀਆਂ ਦਾ ਠੰਢਾ ਸਾਫ਼ ਲੇਪ ਸੜੇ ਹਿੱਸੇ ਉੱਤੇ ਲਗਾਓ।',
          accent: 'border-orange-500/35 bg-orange-500/8 text-orange-900 dark:text-orange-200',
        },
        {
          id: 'stings',
          saltId: 'nat-mur',
          remedy: 'ਨੇਟਰਮ ਮਿਊਰ 6X',
          title: 'ਕੀੜੇ ਜਾਂ ਮਧੂਮੱਖੀ ਦਾ ਡੰਗ',
          guide:
            'ਹਰ ੧੫ ਮਿੰਟ ਵਿੱਚ ੪ ਗੋਲੀਆਂ ਮੂੰਹ ਰਾਹੀਂ ਲਓ + ਪੀਸੀਆਂ ਹੋਈਆਂ ਗੋਲੀਆਂ ਦਾ ਸਾਫ਼ ਲੇਪ ਡੰਗ ਵਾਲੀ ਥਾਂ ਉੱਤੇ ਲਗਾਓ।',
          accent: 'border-cyan-500/35 bg-cyan-500/8 text-cyan-900 dark:text-cyan-200',
        },
        {
          id: 'cramps',
          saltId: 'mag-phos',
          remedy: 'ਮੈਗਨੀਸ਼ੀਆ ਫਾਸ 6X',
          title: 'ਮੋਚ, ਖਿੱਚ ਜਾਂ ਅਚਾਨਕ ਮਰੋੜ',
          guide:
            'ਅੱਧੇ ਕੱਪ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ੪–੬ ਗੋਲੀਆਂ ਘੋਲ ਕੇ ਹਰ ੧੫ ਮਿੰਟ ਬਾਅਦ ਹੌਲੀ-ਹੌਲੀ ਪੀਓ ਤਾਂ ਜੋ ਪੱਠਿਆਂ ਤੇ ਨਸਾਂ ਨੂੰ ਤੁਰੰਤ ਰਾਹਤ ਮਿਲੇ।',
          accent: 'border-violet-500/35 bg-violet-500/8 text-violet-900 dark:text-violet-200',
        },
        {
          id: 'sunstroke',
          saltId: 'nat-mur',
          remedy: 'ਨੇਟਰਮ ਮਿਊਰ 6X + ਫੇਰਮ ਫਾਸ 6X',
          title: 'ਲੂ ਲੱਗਣਾ ਅਤੇ ਗਰਮੀ ਦੀ ਥਕਾਵਟ',
          guide:
            'ਠੰਢੀ ਛਾਂ ਵਿੱਚ ਆਰਾਮ ਕਰੋ, ਹੌਲੀ-ਹੌਲੀ ਪਾਣੀ ਪੀਓ ਅਤੇ ਹਰ ੨੦ ਮਿੰਟ ਬਾਅਦ ਵਾਰੀ-ਵਾਰੀ ੪ ਗੋਲੀਆਂ ਲਓ।',
          accent: 'border-amber-500/35 bg-amber-500/8 text-amber-900 dark:text-amber-200',
        },
        {
          id: 'fever',
          saltId: 'ferr-phos',
          remedy: 'ਫੇਰਮ ਫਾਸ 6X',
          title: 'ਅਚਾਨਕ ਬੁਖਾਰ ਜਾਂ ਗਲਾ ਖ਼ਰਾਬ ਹੋਣਾ',
          guide:
            'ਕੰਬਣੀ, ਗੱਲ੍ਹਾਂ ਲਾਲ ਹੋਣ, ਕੰਨ ਦਰਦ ਜਾਂ ਗਲੇ ਦੀ ਸ਼ੁਰੂਆਤੀ ਖਰਾਸ਼ ਉੱਤੇ ਤੁਰੰਤ ਹਰ ੩੦ ਮਿੰਟ ਵਿੱਚ ੪ ਗੋਲੀਆਂ ਦਿਓ।',
          accent: 'border-emerald-500/35 bg-emerald-500/8 text-emerald-900 dark:text-emerald-200',
        },
      ],

      sec2Tag: '੦੨ · ਘਰ ਅਤੇ ਸਫ਼ਰ ਦੀ ਕਿੱਟ',
      sec2Title: 'ਪਰਿਵਾਰਕ ਮੁੱਢਲੀ ਸਹਾਇਤਾ ਕਿੱਟ',
      sec2Sub:
        'ਘਰ ਅਤੇ ਸਫ਼ਰ ਦੌਰਾਨ ਹਮੇਸ਼ਾ ਇਨ੍ਹਾਂ ੬ ਜ਼ਰੂਰੀ ਲੂਣਾਂ ਦੀ ਪਰਿਵਾਰਕ ਕਿੱਟ ਅਤੇ ਰੋਜ਼ਾਨਾ ਤਾਕਤ ਲਈ BC 28 ਨਾਲ ਰੱਖੋ:',
      svgKitCaption: '੬ ਜ਼ਰੂਰੀ ਦਵਾਈਆਂ ਦੀ ਪਰਿਵਾਰਕ ਮੁੱਢਲੀ ਸਹਾਇਤਾ ਕਿੱਟ',
      kitItems: [
        { saltId: 'ferr-phos', name: 'ਫੇਰਮ ਫਾਸ 6X', role: 'ਬੁਖਾਰ, ਸੱਟ, ਖੂਨ ਵਗਣਾ ਤੇ ਸ਼ੁਰੂਆਤੀ ਜ਼ੁਕਾਮ' },
        { saltId: 'kali-mur', name: 'ਕਾਲੀ ਮਿਊਰ 6X', role: 'ਹਲਕਾ ਸੜਨਾ, ਗਲੇ ਦੀ ਸੋਜ ਤੇ ਸਫ਼ੇਦ ਬਲਗ਼ਮ' },
        { saltId: 'mag-phos', name: 'ਮੈਗ ਫਾਸ 6X', role: 'ਪੇਟ ਮਰੋੜ, ਕੜਵੱਲ, ਮੋਚ ਤੇ ਤੇਜ਼ ਦਰਦ' },
        { saltId: 'nat-mur', name: 'ਨੇਟ ਮਿਊਰ 6X', role: 'ਕੀੜੇ ਦਾ ਡੰਗ, ਪਾਣੀ ਵਾਲਾ ਜ਼ੁਕਾਮ ਤੇ ਲੂ' },
        { saltId: 'nat-phos', name: 'ਨੇਟ ਫਾਸ 6X', role: 'ਸਫ਼ਰ ਵਿੱਚ ਤੇਜ਼ਾਬ, ਖੱਟੇ ਡਕਾਰ ਤੇ ਬਦਹਜ਼ਮੀ' },
        { saltId: 'kali-phos', name: 'ਕਾਲੀ ਫਾਸ 6X', role: 'ਥਕਾਵਟ, ਸਿਰ ਦਰਦ ਤੇ ਮਾਨਸਿਕ ਤਣਾਅ' },
      ],
      kitTonicHighlight:
        'ਰੋਜ਼ਾਨਾ ਤਾਕਤਵਰ ਸਾਥੀ — BC 28 (ਸਾਰੇ ੧੨ ਟਿਸ਼ੂ ਲੂਣ): ਰੋਜ਼ਾਨਾ ਸੈੱਲ ਊਰਜਾ ਅਤੇ ਸੁਰੱਖਿਆ ਲਈ ਨਾਲ ਰੱਖੋ।',

      sec3Tag: '੦੩ · ਰੋਜ਼ਾਨਾ ਸਿਹਤ ਅਤੇ ਰੁੱਤ ਨਿਯਮ',
      sec3Title: 'ਰੋਜ਼ਾਨਾ ਸਿਹਤ ਅਤੇ ਰੁੱਤ ਬਦਲਣ ਸਮੇਂ ਸੁਰੱਖਿਆ',
      routines: [
        {
          saltId: 'kali-phos',
          remedy: 'ਕਾਲੀ ਫਾਸ 6X',
          title: 'ਸਵੇਰ, ਪ੍ਰੀਖਿਆ ਅਤੇ ਦਫ਼ਤਰ ਵਿੱਚ ਦਿਮਾਗੀ ਇਕਾਗਰਤਾ',
          desc: 'ਪੜ੍ਹਾਈ, ਇਮਤਿਹਾਨ ਅਤੇ ਕੰਮ ਦੇ ਦਬਾਅ ਸਮੇਂ ਯਾਦਦਾਸ਼ਤ, ਨਸਾਂ ਦੀ ਸ਼ਾਂਤੀ ਤੇ ਧਿਆਨ ਵਧਾਉਂਦਾ ਹੈ।',
        },
        {
          saltId: 'nat-phos',
          remedy: 'ਨੇਟ ਫਾਸ 6X',
          title: 'ਭਾਰੀ ਭੋਜਨ ਅਤੇ ਤੇਜ਼ਾਬ ਤੋਂ ਸੁਰੱਖਿਆ',
          desc: 'ਤਲੇ ਜਾਂ ਭਾਰੀ ਖਾਣੇ ਤੋਂ ਬਾਅਦ ੪ ਗੋਲੀਆਂ ਲੈਣ ਨਾਲ ਤੇਜ਼ਾਬ, ਛਾਤੀ ਦੀ ਸੜਨ ਅਤੇ ਗੈਸ ਸ਼ਾਂਤ ਰਹਿੰਦੀ ਹੈ।',
        },
        {
          saltId: 'calc-phos',
          remedy: 'ਫੇਰਮ ਫਾਸ 6X + ਕੈਲ ਫਾਸ 6X',
          title: 'ਮੌਸਮ ਬਦਲਣ ਸਮੇਂ ਰੋਗ-ਰੱਖਿਆ ਤਾਕਤ',
          desc: 'ਸਰਦੀ, ਬਰਸਾਤ ਜਾਂ ਬਸੰਤ ਰੁੱਤ ਬਦਲਣ ਸਮੇਂ ਖੂਨ ਅਤੇ ਸੈੱਲਾਂ ਦੀ ਕੁਦਰਤੀ ਸੁਰੱਖਿਆ ਮਜ਼ਬੂਤ ਕਰਦਾ ਹੈ।',
        },
      ],

      warningTitle: 'ਐਮਰਜੈਂਸੀ ਚੇਤਾਵਨੀ',
      warningBody:
        'ਬਾਇਓਕੈਮਿਕ ਮੁੱਢਲੀ ਸਹਾਇਤਾ ਕੇਵਲ ਮਾਮੂਲੀ ਰੋਜ਼ਾਨਾ ਤਕਲੀਫ਼ਾਂ ਵਿੱਚ ਸਹਾਇਤਾ ਲਈ ਹੈ। ਡੂੰਘੇ ਜ਼ਖ਼ਮ, ਨਾ ਰੁਕਣ ਵਾਲਾ ਖੂਨ, ਗੰਭੀਰ ਸੜਨਾ, ਹੱਡੀ ਟੁੱਟਣ ਦਾ ਸ਼ੱਕ, ਜ਼ਹਿਰੀਲੇ ਸੱਪ ਜਾਂ ਬਿੱਛੂ ਦੇ ਡੰਗ, ਛਾਤੀ ਵਿੱਚ ਦਰਦ, ਸਾਹ ਰੁਕਣ ਜਾਂ ਬੇਹੋਸ਼ੀ ਵਾਲੇ ਤੇਜ਼ ਬੁਖਾਰ ਵਿੱਚ ਬਿਨਾਂ ਦੇਰੀ ਕੀਤੇ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਂ ਐਮਰਜੈਂਸੀ ਡਾਕਟਰ ਕੋਲ ਜਾਓ।',

      viewInPothi: 'ਵਿਸਥਾਰ ਜਾਣਕਾਰੀ ਵੇਖੋ',
      prevBtn: 'ਪਿਛਲਾ: ਅਧਿਆਇ 05',
      backIndexBtn: 'ਪਾਠਕ੍ਰਮ ਸੂਚੀ ਉੱਤੇ ਵਾਪਸ ਜਾਓ',
    },
  }[lang];

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stopTts();
      setIsSpeaking(false);
      return;
    }
    const text = [
      copy.title,
      copy.dosageBadge,
      copy.sec1Title,
      ...copy.firstAidCards.map((c) => `${c.title}: ${c.remedy}. ${c.guide}`),
      copy.sec2Title,
      copy.sec2Sub,
      copy.sec3Title,
      ...copy.routines.map((r) => `${r.title}: ${r.remedy}. ${r.desc}`),
      copy.warningTitle,
      copy.warningBody,
    ].join('. ');
    setIsSpeaking(true);
    const ok = speakText(text, lang, {
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
    if (!ok) setIsSpeaking(false);
  };

  const cardIcons = [Droplets, Flame, Sparkles, Zap, Sun, Thermometer];

  return (
    <div className="w-full pb-16 space-y-5">
      {/* Chapter 06 Hero Header */}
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

        {/* Quick Emergency Dosage Visual Badge */}
        <div className="rounded-2xl bg-amber-500/15 border border-amber-500/45 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[var(--text-main)]">
          <Clock className="w-4 h-4 text-amber-800 dark:text-amber-300 shrink-0" />
          <span>{copy.dosageBadge}</span>
        </div>
      </header>

      {/* Section 1: Emergency First Aid Quick-Reference */}
      <section className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">{copy.sec1Tag}</p>
          <h2 className="text-base sm:text-lg font-bold font-serif text-[var(--text-main)]">
            {copy.sec1Title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {copy.firstAidCards.map((item, idx) => {
            const Icon = cardIcons[idx % cardIcons.length];
            return (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <Icon className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
                      <h3 className="text-sm font-black font-serif text-[var(--text-main)] leading-snug">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <span className={`inline-block px-2.5 py-0.5 rounded-lg border text-[11px] font-extrabold ${item.accent}`}>
                    {item.remedy}
                  </span>
                  <p className="text-xs sm:text-sm text-[var(--text-main)] leading-relaxed">
                    {item.guide}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigateVault('pothi', item.saltId)}
                  className="self-start text-[11px] font-bold text-amber-800 dark:text-amber-300 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{copy.viewInPothi}</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 2: Home & Travel Family First-Aid Kit + Custom Offline SVG Illustration */}
      <section className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">{copy.sec2Tag}</p>
          <h2 className="text-base sm:text-lg font-bold font-serif text-[var(--text-main)]">
            {copy.sec2Title}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">{copy.sec2Sub}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          {/* Custom SVG First-Aid Kit Box + App Emblem */}
          <div className="lg:col-span-4 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] p-4 flex flex-col items-center text-center gap-3">
            <div className="flex items-center justify-center gap-3">
              <svg
                viewBox="0 0 120 100"
                className="w-28 h-24 shrink-0"
                role="img"
                aria-label={copy.svgKitCaption}
              >
                {/* Handle */}
                <path
                  d="M42 26 V16 C42 12, 78 12, 78 16 V26"
                  fill="none"
                  stroke="#B45309"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                {/* Box Body */}
                <rect
                  x="14"
                  y="26"
                  width="92"
                  height="60"
                  rx="14"
                  fill="#FFFBEB"
                  stroke="#D97706"
                  strokeWidth="3"
                />
                {/* Lid Line */}
                <line x1="14" y1="43" x2="106" y2="43" stroke="#F59E0B" strokeWidth="2" />
                {/* Cross Emblem */}
                <circle cx="60" cy="64" r="15" fill="#059669" />
                <rect x="57" y="55" width="6" height="18" rx="2" fill="#FFFFFF" />
                <rect x="51" y="61" width="18" height="6" rx="2" fill="#FFFFFF" />
                {/* 6 Remedy Vials Indicator Dots */}
                <circle cx="28" cy="34" r="3" fill="#E11D48" />
                <circle cx="38" cy="34" r="3" fill="#475569" />
                <circle cx="48" cy="34" r="3" fill="#7C3AED" />
                <circle cx="72" cy="34" r="3" fill="#0891B2" />
                <circle cx="82" cy="34" r="3" fill="#65A30D" />
                <circle cx="92" cy="34" r="3" fill="#4F46E5" />
              </svg>

              <img
                src="/images/biochemic-lotus-mortar-3d.png"
                alt={copy.sec2Title}
                className="w-16 h-16 rounded-2xl border border-amber-500/35 bg-transparent object-contain p-1 shrink-0"
              />
            </div>

            <p className="text-xs font-bold text-[var(--text-main)] leading-snug">
              {copy.svgKitCaption}
            </p>
          </div>

          {/* Essential 6 Remedies List + BC 28 Tonic */}
          <div className="lg:col-span-8 space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {copy.kitItems.map((rem) => (
                <button
                  key={rem.saltId}
                  type="button"
                  onClick={() => onNavigateVault('pothi', rem.saltId)}
                  className="p-3 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 text-left flex items-start gap-2.5 cursor-pointer transition-colors"
                >
                  <BriefcaseMedical className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[var(--text-main)]">{rem.name}</p>
                    <p className="text-[11px] text-[var(--text-muted)] leading-snug">{rem.role}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="p-3 rounded-2xl bg-emerald-600/10 border border-emerald-600/30 text-xs font-bold text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>{copy.kitTonicHighlight}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Daily Wellness & Seasonal Immunity Routine */}
      <section className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">{copy.sec3Tag}</p>
          <h2 className="text-base sm:text-lg font-bold font-serif text-[var(--text-main)]">
            {copy.sec3Title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {copy.routines.map((rt, idx) => {
            const Icon = idx === 0 ? Sparkles : idx === 1 ? Utensils : Sun;
            return (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2"
              >
                <div className="flex items-center gap-2 text-xs font-extrabold text-amber-800 dark:text-amber-300">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{rt.remedy}</span>
                </div>
                <h3 className="text-sm font-black font-serif text-[var(--text-main)] leading-snug">
                  {rt.title}
                </h3>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">{rt.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mandatory Red/Amber Emergency Warning Box */}
      <section className="rounded-2xl bg-rose-500/12 border-2 border-rose-500/50 p-4 sm:p-5 flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center shrink-0">
          <AlertOctagon className="w-5 h-5 text-rose-700 dark:text-rose-300" />
        </div>
        <div className="min-w-0 space-y-1">
          <div className="flex items-center gap-1.5 text-sm font-black text-rose-900 dark:text-rose-200">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>{copy.warningTitle}</span>
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-main)] leading-relaxed">
            {copy.warningBody}
          </p>
        </div>
      </section>

      {/* Bottom Navigation: Previous Chapter 05 <-> Back to Course Index */}
      <footer className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={() => {
            onSelectChapter(5);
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
            onSelectChapter('index');
            playChime?.();
          }}
          className="flex-1 min-h-[48px] px-4 py-3 rounded-2xl bg-[var(--accent-primary)] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
        >
          <LayoutGrid className="w-4 h-4 shrink-0" />
          <span>{copy.backIndexBtn}</span>
        </button>
      </footer>
    </div>
  );
};
