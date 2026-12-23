import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  GraduationCap,
  HeartHandshake,
  Layers,
  Scale,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Language, VaultTab } from '../types';
import { isTtsSupported, speakText, stopTts } from '../utils/speechTts';

interface VaultStudyChapter01Props {
  lang: Language;
  onNavigateVault: (tab: VaultTab, saltId?: string) => void;
  onSelectChapter?: (chapter: 'index' | 1 | 2 | 3 | 4 | 5 | 6) => void;
  playChime?: () => void;
}

export const VaultStudyChapter01: React.FC<VaultStudyChapter01Props> = ({
  lang,
  onNavigateVault,
  onSelectChapter,
  playChime,
}) => {
  const [cellPreviewMode, setCellPreviewMode] = useState<'both' | 'healthy' | 'deficient'>('both');
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      stopTts();
    };
  }, []);

  const copy = {
    en: {
      eyebrow: 'Biochemic Veda Study Curriculum · Foundation Lesson',
      title: 'Chapter 01: What is the Biochemic System of Medicine?',
      subtitle:
        'A clear, visual introduction to Dr. Schüssler’s 12 Tissue Salts, Living Cells, and the Law of Deficiency.',
      listenBtn: 'Listen Lesson',
      stopBtn: 'Stop Audio',
      quickNavLabel: 'Jump to section:',
      sec1Tag: '01 · Etymology & Science',
      sec1Title: 'Meaning of Biochemic',
      sec1Body:
        'The word "Biochemic" combines two roots: "Bio" meaning Life, and "Chemic" meaning Mineral Elements. It is the natural science of vital inorganic mineral processes occurring inside living cells every second.',
      sec1FormulaLeft: 'Bio = Life (Living Cells)',
      sec1FormulaRight: 'Chemic = Mineral Elements',
      sec1FormulaResult: 'Science of Mineral Balance Inside Living Cells',

      sec2Tag: '02 · Origin (1873)',
      sec2Title: 'History & Founder',
      sec2Body:
        'Discovered in 1873 by German physician Dr. Wilhelm Heinrich Schüssler (1821–1898). Studying the pure mineral ash remaining after human tissue combustion, he established that human life depends upon 12 essential inorganic tissue salts.',
      sec2BadgeTop: '1873 · Oldenburg, Germany',
      sec2BadgeTitle: 'Dr. Wilhelm Heinrich Schüssler',
      sec2BadgeSub: 'Founder of the 12 Tissue Salts System',
      sec2BadgeCaption: '12 Essential Inorganic Cell Minerals Identified',

      sec3Tag: '03 · Core Principle',
      sec3Title: 'Law of Deficiency & Living Cells',
      sec3Body:
        'Our body is built from billions of Living Cells. True health means all 12 Tissue Salts remain balanced inside those cells; disease begins when one or more mineral salts become deficient and weaken cellular function.',
      sec3ToggleBoth: 'Compare Both',
      sec3ToggleHealthy: 'Healthy Cell',
      sec3ToggleDeficient: 'Deficient Cell',
      sec3HealthyTitle: 'Balanced 12 Minerals = Healthy Cell',
      sec3HealthySub: 'Full 12 Tissue Salts · Strong Membrane & Vitality',
      sec3DeficientTitle: 'Mineral Deficiency = Weak / Diseased Cell',
      sec3DeficientSub: 'Missing Mineral Salts · Sluggish Cell & Symptoms',

      sec4Tag: '04 · Mechanism of Action',
      sec4Title: 'How Biochemic Medicines Work',
      sec4Body:
        'Micro-potentized 6X, 12X, or 30X mineral tablets dissolve gently on the tongue without needing stomach digestion. Their fine mineral ions pass directly through oral mucosa into the bloodstream and living cells to fulfill deficiency at its root.',
      sec4Step1Title: 'Step 1',
      sec4Step1Label: '6X / 12X Micro-Tablets on Tongue',
      sec4Step2Title: 'Step 2',
      sec4Step2Label: 'Direct Absorption into Blood',
      sec4Step3Title: 'Step 3',
      sec4Step3Label: 'Restores Cell Mineral Balance',

      sec5Tag: '05 · Safety & Advantages',
      sec5Title: 'Key Benefits',
      sec5Points: [
        '100% safe and gentle with zero side effects for infants, pregnant women, and elders.',
        'Non-habit forming natural nourishment rather than chemical suppression.',
        'Strengthens natural immunity and cellular recovery from within.',
        'Safe to take alongside Allopathic, Ayurvedic, or daily routine care.',
      ],

      sec6Tag: '06 · System Comparison',
      sec6Title: 'Difference Between Biochemic & Homeopathy',
      sec6Body:
        'Although both prepare gentle potentized remedies, their scientific foundations differ completely. Homeopathy relies on "Like cures like" across thousands of plant, animal, and chemical substances, whereas Biochemic medicine follows the "Law of Deficiency" using strictly the 12 core human cell minerals.',
      sec6LeftBadge: 'Biochemic System',
      sec6LeftCount: '12 Core Cell Minerals',
      sec6LeftRule: 'Principle: Law of Deficiency',
      sec6LeftDesc: 'Supplies missing physiological cell nutrients found naturally in healthy human tissues.',
      sec6RightBadge: 'Homeopathy',
      sec6RightCount: 'Thousands of Substances',
      sec6RightRule: 'Principle: Like Cures Like',
      sec6RightDesc: 'Selects substances from plants, minerals, or toxins that match symptom totality.',

      svgCount12: '12',
      svgCountMany: '3000+',
      svgDeficitAlert: 'Gap!',
      svgFlow1: '6X / 12X Oral',
      svgFlow2: 'Bloodstream',
      svgFlow3: '12 Cell Balance',
      svgMemorialYear: '1873',

      exploreSaltsBtn: 'Explore 12 Tissue Salts in Pothi',
      takeQuizBtn: 'Practice Clinical Quiz',
      nextHeading: 'Next: Chapter 02 — Science of Potency, Dosage & Precautions',
      nextSub:
        'Open Lesson 02: 6X, 12X & 30X potency scale, age dosage rules & cap-to-tongue hygiene',
    },
    hi: {
      eyebrow: 'जैव-चिकित्सा वेद अध्ययन पाठ्यक्रम · आधारभूत पाठ',
      title: 'अध्याय 01: बायोकेमिक चिकित्सा पद्धति क्या है?',
      subtitle:
        'जीवित कोशिकाओं, डॉ. शूस्लर के 12 ऊतक लवण और कमी की पूर्ति के सिद्धांत का सरल एवं सचित्र परिचय।',
      listenBtn: 'पाठ सुनें',
      stopBtn: 'रोकें',
      quickNavLabel: 'भाग चुनें:',
      sec1Tag: '०१ · अर्थ व विज्ञान',
      sec1Title: 'बायोकेमिक का अर्थ',
      sec1Body:
        '"बायो" का अर्थ है जीवन (जीवित कोशिकाएं) और "केमिक" का अर्थ है खनिज तत्व। अर्थात जीवित कोशिकाओं के भीतर निरंतर चलने वाली प्राकृतिक खनिज प्रक्रियाओं और संतुलन का विज्ञान ही बायोकेमिक चिकित्सा है।',
      sec1FormulaLeft: 'बायो = जीवन (जीवित कोशिकाएं)',
      sec1FormulaRight: 'केमिक = खनिज तत्व',
      sec1FormulaResult: 'जीवित कोशिकाओं के भीतर खनिज संतुलन का विज्ञान',

      sec2Tag: '०२ · इतिहास (१८७३)',
      sec2Title: 'इतिहास एवं आविष्कारक',
      sec2Body:
        'इस पद्धति की खोज वर्ष १८७३ में जर्मन चिकित्सक डॉ. विल्हेम हेनरिक शूस्लर (१८२१–१८९८) ने की थी। मानव ऊतकों की राख का गहन परीक्षण करके उन्होंने सिद्ध किया कि स्वस्थ जीवन १२ अनिवार्य अकार्बनिक ऊतक लवणों पर आधारित है।',
      sec2BadgeTop: '१८७३ · ओल्डेनबर्ग, जर्मनी',
      sec2BadgeTitle: 'डॉ. विल्हेम हेनरिक शूस्लर',
      sec2BadgeSub: '१२ ऊतक लवण चिकित्सा के जनक',
      sec2BadgeCaption: 'मानव कोशिकाओं के १२ मूल खनिज लवणों की खोज',

      sec3Tag: '०३ · मूल सिद्धांत',
      sec3Title: 'कमी की पूर्ति का सिद्धांत एवं जीवित कोशिकाएं',
      sec3Body:
        'हमारा शरीर अरबों जीवित कोशिकाओं से निर्मित है। जब कोशिकाओं में 12 ऊतक लवण संतुलित रहते हैं तो शरीर स्वस्थ रहता है; एक या अधिक लवणों की कमी होते ही कोशिकाएं निर्बल होकर रोग के लक्षण प्रकट करती हैं।',
      sec3ToggleBoth: 'दोनों देखें',
      sec3ToggleHealthy: 'स्वस्थ कोशिका',
      sec3ToggleDeficient: 'कमी ग्रस्त कोशिका',
      sec3HealthyTitle: 'संतुलित १२ लवण = स्वस्थ कोशिका',
      sec3HealthySub: 'पूर्ण 12 ऊतक लवण · मज़बूत झिल्ली व ऊर्जा',
      sec3DeficientTitle: 'खनिज कमी = निर्बल व रोगग्रस्त कोशिका',
      sec3DeficientSub: 'लवणों का अभाव · कमज़ोर कार्यक्षमता व रोग लक्षण',

      sec4Tag: '०४ · कार्य प्रणाली',
      sec4Title: 'बायोकेमिक औषधियां कैसे कार्य करती हैं?',
      sec4Body:
        '6X, 12X या 30X सूक्ष्म शक्ति में तैयार खनिज गोलियां जीभ पर रखते ही बिना पाचन श्रम के घुल जाती हैं। इनके सूक्ष्म कण मुख की नसों से सीधे रक्त और जीवित कोशिकाओं तक पहुंचकर जड़ से खनिज कमी को पूरा करते हैं।',
      sec4Step1Title: 'चरण १',
      sec4Step1Label: 'जीभ पर 6X / 12X सूक्ष्म गोलियां',
      sec4Step2Title: 'चरण २',
      sec4Step2Label: 'रक्त प्रवाह में सीधा अवशोषण',
      sec4Step3Title: 'चरण ३',
      sec4Step3Label: 'कोशिका का खनिज संतुलन पुनः स्थापित',

      sec5Tag: '०५ · प्रमुख लाभ',
      sec5Title: 'मुख्य विशेषताएं एवं लाभ',
      sec5Points: [
        'शिशुओं, गर्भवती महिलाओं तथा बुज़ुर्गों के लिए बिना किसी दुष्प्रभाव के पूर्णतः सुरक्षित।',
        'आदत न डालने वाला शुद्ध कोशिकीय पोषण, जो रोग को दबाता नहीं बल्कि जड़ से सुधारता है।',
        'शरीर की प्राकृतिक रोग-प्रतिरोधक शक्ति और ऊर्जा को भीतर से मज़बूत बनाता है।',
        'आधुनिक चिकित्सा और आयुर्वेदिक दवाओं के साथ भी सुरक्षित रूप से लिया जा सकता है।',
      ],

      sec6Tag: '०६ · तुलनात्मक अध्ययन',
      sec6Title: 'बायोकेमिक तथा होम्योपैथी में अंतर',
      sec6Body:
        'दोनों पद्धतियां सूक्ष्म शक्तियों का उपयोग करती हैं, परंतु इनका आधार भिन्न है। होम्योपैथी हजारों वनस्पतियों, जीवों व पदार्थों द्वारा "समः समं शमयति" (समान ही समान को ठीक करता है) नियम पर चलती है, जबकि बायोकेमिक केवल शरीर की १२ मूल कोशिकीय खनिजों से कमी की पूर्ति का सिद्धांत अपनाती है।',
      sec6LeftBadge: 'बायोकेमिक पद्धति',
      sec6LeftCount: '१२ मूल कोशिकीय लवण',
      sec6LeftRule: 'सिद्धांत: कमी की पूर्ति का सिद्धांत',
      sec6LeftDesc: 'केवल उन्हीं १२ खनिजों की पूर्ति करती है जो स्वस्थ मानव कोशिकाओं में प्राकृतिक रूप से मौजूद हैं।',
      sec6RightBadge: 'होम्योपैथी पद्धति',
      sec6RightCount: 'हजारों विविध पदार्थ',
      sec6RightRule: 'सिद्धांत: समान ही समान को ठीक करता है',
      sec6RightDesc: 'लक्षणों की समानता के आधार पर पौधों, रसायनों व अन्य स्रोतों से औषधि चुनी जाती है।',

      svgCount12: '१२',
      svgCountMany: '३०००+',
      svgDeficitAlert: 'कमी!',
      svgFlow1: 'जीभ पर 6X/12X',
      svgFlow2: 'रक्त प्रवाह',
      svgFlow3: '१२ लवण संतुलन',
      svgMemorialYear: '१८७३',

      exploreSaltsBtn: 'पोथी में 12 ऊतक लवण पढ़ें',
      takeQuizBtn: 'अभ्यास प्रश्नोत्तरी हल करें',
      nextHeading: 'अगला: अध्याय 02 — पोटेंसी का विज्ञान, नियम व परहेज',
      nextSub:
        'पाठ 02 खोलें: 6X, 12X व 30X शक्ति पैमाना, आयु अनुसार खुराक और ढक्कन से जीभ तक सेवन विधि',
    },
    pa: {
      eyebrow: 'ਬਾਇਓਕੈਮਿਕ ਵੇਦ ਅਧਿਐਨ ਪਾਠਕ੍ਰਮ · ਬੁਨਿਆਦੀ ਪਾਠ',
      title: 'ਅਧਿਆਇ 01: ਬਾਇਓਕੈਮਿਕ ਚਿਕਿਤਸਾ ਪ੍ਰਣਾਲੀ ਕੀ ਹੈ?',
      subtitle:
        'ਜੀਵਤ ਸੈੱਲਾਂ, ਡਾ. ਸ਼ੂਸਲਰ ਦੇ 12 ਟਿਸ਼ੂ ਲੂਣ ਅਤੇ ਘਾਟ ਦੀ ਪੂਰਤੀ ਦੇ ਸਿਧਾਂਤ ਦੀ ਸਪੱਸ਼ਟ ਤੇ ਤਸਵੀਰੀ ਜਾਣਕਾਰੀ।',
      listenBtn: 'ਪਾਠ ਸੁਣੋ',
      stopBtn: 'ਰੋਕੋ',
      quickNavLabel: 'ਭਾਗ ਚੁਣੋ:',
      sec1Tag: '੦੧ · ਅਰਥ ਅਤੇ ਵਿਗਿਆਨ',
      sec1Title: 'ਬਾਇਓਕੈਮਿਕ ਦਾ ਅਰਥ',
      sec1Body:
        '"ਬਾਇਓ" ਦਾ ਅਰਥ ਹੈ ਜੀਵਨ (ਜੀਵਤ ਸੈੱਲ) ਅਤੇ "ਕੈਮਿਕ" ਦਾ ਅਰਥ ਹੈ ਖਣਿਜ ਤੱਤ। ਅਰਥਾਤ ਜੀਵਤ ਸੈੱਲਾਂ ਦੇ ਅੰਦਰ ਚੱਲਣ ਵਾਲੀਆਂ ਕੁਦਰਤੀ ਖਣਿਜ ਪ੍ਰਕਿਰਿਆਵਾਂ ਅਤੇ ਸੰਤੁਲਨ ਦਾ ਵਿਗਿਆਨ ਹੀ ਬਾਇਓਕੈਮਿਕ ਚਿਕਿਤਸਾ ਹੈ।',
      sec1FormulaLeft: 'ਬਾਇਓ = ਜੀਵਨ (ਜੀਵਤ ਸੈੱਲ)',
      sec1FormulaRight: 'ਕੈਮਿਕ = ਖਣਿਜ ਤੱਤ',
      sec1FormulaResult: 'ਜੀਵਤ ਸੈੱਲਾਂ ਵਿੱਚ ਖਣਿਜ ਸੰਤੁਲਨ ਦਾ ਵਿਗਿਆਨ',

      sec2Tag: '੦੨ · ਇਤਿਹਾਸ (੧੮੭੩)',
      sec2Title: 'ਇਤਿਹਾਸ ਅਤੇ ਖੋਜਕਰਤਾ',
      sec2Body:
        'ਇਸ ਪ੍ਰਣਾਲੀ ਦੀ ਖੋਜ ਸਾਲ ੧੮੭੩ ਵਿੱਚ ਜਰਮਨ ਡਾਕਟਰ ਵਿਲਹੇਲਮ ਹੈਨਰਿਖ ਸ਼ੂਸਲਰ (੧੮੨੧–੧੮੯੮) ਨੇ ਕੀਤੀ। ਮਨੁੱਖੀ ਸੈੱਲਾਂ ਦੀ ਰਾਖ ਦੀ ਜਾਂਚ ਕਰਕੇ ਉਨ੍ਹਾਂ ਸਾਬਤ ਕੀਤਾ ਕਿ ਸਿਹਤਮੰਦ ਜੀਵਨ ੧੨ ਜ਼ਰੂਰੀ ਅਕਾਰਬਨਿਕ ਟਿਸ਼ੂ ਲੂਣਾਂ ਉੱਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ।',
      sec2BadgeTop: '੧੮੭੩ · ਓਲਡੇਨਬਰਗ, ਜਰਮਨੀ',
      sec2BadgeTitle: 'ਡਾ. ਵਿਲਹੇਲਮ ਹੈਨਰਿਖ ਸ਼ੂਸਲਰ',
      sec2BadgeSub: '੧੨ ਟਿਸ਼ੂ ਲੂਣ ਪ੍ਰਣਾਲੀ ਦੇ ਬਾਨੀ',
      sec2BadgeCaption: 'ਮਨੁੱਖੀ ਸੈੱਲਾਂ ਦੇ ੧੨ ਮੁੱਖ ਖਣਿਜ ਲੂਣਾਂ ਦੀ ਖੋਜ',

      sec3Tag: '੦੩ · ਮੂਲ ਸਿਧਾਂਤ',
      sec3Title: 'ਘਾਟ ਦੀ ਪੂਰਤੀ ਦਾ ਸਿਧਾਂਤ ਅਤੇ ਜੀਵਤ ਸੈੱਲ',
      sec3Body:
        'ਸਾਡਾ ਸਰੀਰ ਅਰਬਾਂ ਜੀਵਤ ਸੈੱਲਾਂ ਦਾ ਬਣਿਆ ਹੋਇਆ ਹੈ। ਜਦੋਂ ਸੈੱਲਾਂ ਵਿੱਚ 12 ਟਿਸ਼ੂ ਲੂਣ ਸੰਤੁਲਿਤ ਰਹਿੰਦੇ ਹਨ ਤਾਂ ਸਰੀਰ ਤੰਦਰੁਸਤ ਰਹਿੰਦਾ ਹੈ; ਇੱਕ ਜਾਂ ਵੱਧ ਲੂਣਾਂ ਦੀ ਘਾਟ ਹੁੰਦਿਆਂ ਹੀ ਸੈੱਲ ਕਮਜ਼ੋਰ ਹੋ ਕੇ ਰੋਗ ਦੇ ਲੱਛਣ ਦਿਖਾਉਂਦੇ ਹਨ।',
      sec3ToggleBoth: 'ਦੋਵੇਂ ਦੇਖੋ',
      sec3ToggleHealthy: 'ਤੰਦਰੁਸਤ ਸੈੱਲ',
      sec3ToggleDeficient: 'ਘਾਟ ਵਾਲਾ ਸੈੱਲ',
      sec3HealthyTitle: 'ਸੰਤੁਲਿਤ ੧੨ ਖਣਿਜ = ਤੰਦਰੁਸਤ ਸੈੱਲ',
      sec3HealthySub: 'ਪੂਰੇ 12 ਟਿਸ਼ੂ ਲੂਣ · ਮਜ਼ਬੂਤ ਸੈੱਲ ਤੇ ਤਾਕਤ',
      sec3DeficientTitle: 'ਖਣਿਜ ਘਾਟ = ਕਮਜ਼ੋਰ ਤੇ ਰੋਗੀ ਸੈੱਲ',
      sec3DeficientSub: 'ਲੂਣਾਂ ਦੀ ਕਮੀ · ਸੁਸਤ ਕਾਰਜ ਤੇ ਰੋਗ ਲੱਛਣ',

      sec4Tag: '੦੪ · ਕੰਮ ਕਰਨ ਦਾ ਤਰੀਕਾ',
      sec4Title: 'ਬਾਇਓਕੈਮਿਕ ਦਵਾਈਆਂ ਕਿਵੇਂ ਕੰਮ ਕਰਦੀਆਂ ਹਨ?',
      sec4Body:
        '6X, 12X ਜਾਂ 30X ਸੂਖਮ ਤਾਕਤ ਵਾਲੀਆਂ ਖਣਿਜ ਗੋਲੀਆਂ ਜੀਭ ਉੱਤੇ ਰੱਖਦਿਆਂ ਹੀ ਬਿਨਾਂ ਪੇਟ ਦੇ ਭਾਰ ਦੇ ਘੁਲ ਜਾਂਦੀਆਂ ਹਨ। ਇਨ੍ਹਾਂ ਦੇ ਬਾਰੀਕ ਕਣ ਸਿੱਧੇ ਖੂਨ ਅਤੇ ਜੀਵਤ ਸੈੱਲਾਂ ਵਿੱਚ ਪਹੁੰਚ ਕੇ ਜੜ੍ਹ ਤੋਂ ਖਣਿਜ ਘਾਟ ਪੂਰੀ ਕਰਦੇ ਹਨ।',
      sec4Step1Title: 'ਪੜਾਅ ੧',
      sec4Step1Label: 'ਜੀਭ ਉੱਤੇ 6X / 12X ਸੂਖਮ ਗੋਲੀਆਂ',
      sec4Step2Title: 'ਪੜਾਅ ੨',
      sec4Step2Label: 'ਖੂਨ ਦੇ ਪ੍ਰਵਾਹ ਵਿੱਚ ਸਿੱਧਾ ਜਜ਼ਬ',
      sec4Step3Title: 'ਪੜਾਅ ੩',
      sec4Step3Label: 'ਸੈੱਲ ਦਾ ਖਣਿਜ ਸੰਤੁਲਨ ਬਹਾਲ',

      sec5Tag: '੦੫ · ਮੁੱਖ ਫਾਇਦੇ',
      sec5Title: 'ਪ੍ਰਮੁੱਖ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਅਤੇ ਲਾਭ',
      sec5Points: [
        'ਛੋਟੇ ਬੱਚਿਆਂ, ਗਰਭਵਤੀ ਔਰਤਾਂ ਅਤੇ ਬਜ਼ੁਰਗਾਂ ਲਈ ਬਿਨਾਂ ਕਿਸੇ ਮਾੜੇ ਅਸਰ ਦੇ ਪੂਰੀ ਤਰ੍ਹਾਂ ਸੁਰੱਖਿਅਤ।',
        'ਆਦਤ ਨਾ ਪਾਉਣ ਵਾਲੀ ਕੁਦਰਤੀ ਸੈੱਲ ਖੁਰਾਕ ਜੋ ਰੋਗ ਨੂੰ ਦਬਾਉਣ ਦੀ ਬਜਾਏ ਜੜ੍ਹ ਤੋਂ ਸੁਧਾਰਦੀ ਹੈ।',
        'ਸਰੀਰ ਦੀ ਕੁਦਰਤੀ ਰੋਗ-ਪ੍ਰਤੀਰੋਧਕ ਤਾਕਤ ਅਤੇ ਸੈੱਲਾਂ ਦੀ ਮੁਰੰਮਤ ਨੂੰ ਮਜ਼ਬੂਤ ਕਰਦੀ ਹੈ।',
        'ਅੰਗਰੇਜ਼ੀ (ਐਲੋਪੈਥੀ) ਅਤੇ ਆਯੁਰਵੈਦਿਕ ਦਵਾਈਆਂ ਦੇ ਨਾਲ ਵੀ ਸੁਰੱਖਿਅਤ ਵਰਤੀ ਜਾ ਸਕਦੀ ਹੈ।',
      ],

      sec6Tag: '੦੬ · ਤੁਲਨਾਤਮਕ ਜਾਣਕਾਰੀ',
      sec6Title: 'ਬਾਇਓਕੈਮਿਕ ਅਤੇ ਹੋਮਿਓਪੈਥੀ ਵਿੱਚ ਅੰਤਰ',
      sec6Body:
        'ਭਾਵੇਂ ਦੋਵੇਂ ਸੂਖਮ ਦਵਾਈਆਂ ਵਰਤਦੀਆਂ ਹਨ, ਪਰ ਇਨ੍ਹਾਂ ਦਾ ਵਿਗਿਆਨਕ ਆਧਾਰ ਵੱਖਰਾ ਹੈ। ਹੋਮਿਓਪੈਥੀ ਹਜ਼ਾਰਾਂ ਬੂਟੀਆਂ ਤੇ ਪਦਾਰਥਾਂ ਨਾਲ "ਸਮਾਨ ਹੀ ਸਮਾਨ ਨੂੰ ਠੀਕ ਕਰਦਾ ਹੈ" ਦੇ ਨਿਯਮ ਉੱਤੇ ਕੰਮ ਕਰਦੀ ਹੈ, ਜਦੋਂ ਕਿ ਬਾਇਓਕੈਮਿਕ ਕੇਵਲ ਮਨੁੱਖੀ ਸੈੱਲਾਂ ਦੇ ੧੨ ਮੁੱਖ ਖਣਿਜਾਂ ਰਾਹੀਂ ਘਾਟ ਦੀ ਪੂਰਤੀ ਦਾ ਸਿਧਾਂਤ ਅਪਣਾਉਂਦੀ ਹੈ।',
      sec6LeftBadge: 'ਬਾਇਓਕੈਮਿਕ ਪ੍ਰਣਾਲੀ',
      sec6LeftCount: '੧੨ ਮੁੱਖ ਸੈੱਲ ਖਣਿਜ',
      sec6LeftRule: 'ਸਿਧਾਂਤ: ਘਾਟ ਦੀ ਪੂਰਤੀ ਦਾ ਸਿਧਾਂਤ',
      sec6LeftDesc: 'ਸਿਰਫ਼ ਉਨ੍ਹਾਂ ੧੨ ਖਣਿਜਾਂ ਦੀ ਪੂਰਤੀ ਕਰਦੀ ਹੈ ਜੋ ਤੰਦਰੁਸਤ ਮਨੁੱਖੀ ਸੈੱਲਾਂ ਵਿੱਚ ਕੁਦਰਤੀ ਤੌਰ ਤੇ ਹੁੰਦੇ ਹਨ।',
      sec6RightBadge: 'ਹੋਮਿਓਪੈਥੀ ਪ੍ਰਣਾਲੀ',
      sec6RightCount: 'ਹਜ਼ਾਰਾਂ ਵੱਖ-ਵੱਖ ਪਦਾਰਥ',
      sec6RightRule: 'ਸਿਧਾਂਤ: ਸਮਾਨ ਹੀ ਸਮਾਨ ਨੂੰ ਠੀਕ ਕਰਦਾ ਹੈ',
      sec6RightDesc: 'ਲੱਛਣਾਂ ਦੀ ਸਮਾਨਤਾ ਅਨੁਸਾਰ ਪੌਦਿਆਂ, ਖਣਿਜਾਂ ਅਤੇ ਹੋਰ ਸਰੋਤਾਂ ਤੋਂ ਦਵਾਈ ਚੁਣੀ ਜਾਂਦੀ ਹੈ।',

      svgCount12: '੧੨',
      svgCountMany: '੩੦੦੦+',
      svgDeficitAlert: 'ਘਾਟ!',
      svgFlow1: 'ਜੀਭ ਉੱਤੇ 6X/12X',
      svgFlow2: 'ਰਕਤ ਪ੍ਰਵਾਹ',
      svgFlow3: '੧੨ ਸੈੱਲ ਸੰਤੁਲਨ',
      svgMemorialYear: '੧੮੭੩',

      exploreSaltsBtn: 'ਪੋਥੀ ਵਿੱਚ 12 ਟਿਸ਼ੂ ਲੂਣ ਦੇਖੋ',
      takeQuizBtn: 'ਅਭਿਆਸ ਕੁਇਜ਼ ਹੱਲ ਕਰੋ',
      nextHeading: 'ਅਗਲਾ: ਅਧਿਆਇ 02 — ਪੋਟੈਂਸੀ ਦਾ ਵਿਗਿਆਨ, ਨਿਯਮ ਅਤੇ ਪਰਹੇਜ਼',
      nextSub:
        'ਪਾਠ 02 ਖੋਲ੍ਹੋ: 6X, 12X ਅਤੇ 30X ਤਾਕਤ ਪੈਮਾਨਾ, ਉਮਰ ਅਨੁਸਾਰ ਖੁਰਾਕ ਅਤੇ ਢੱਕਣ ਤੋਂ ਜੀਭ ਤੱਕ ਵਿਧੀ',
    },
  }[lang];

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stopTts();
      setIsSpeaking(false);
      return;
    }
    const fullSpeech = [
      copy.title,
      copy.sec1Title,
      copy.sec1Body,
      copy.sec2Title,
      copy.sec2Body,
      copy.sec3Title,
      copy.sec3Body,
      copy.sec4Title,
      copy.sec4Body,
      copy.sec5Title,
      ...copy.sec5Points,
      copy.sec6Title,
      copy.sec6Body,
    ].join('. ');
    setIsSpeaking(true);
    const ok = speakText(fullSpeech, lang, {
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
    if (!ok) setIsSpeaking(false);
  };

  const scrollToSection = (id: string) => {
    playChime?.();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const mineralAngles = Array.from({ length: 12 }, (_, idx) => (idx * 30 * Math.PI) / 180);

  return (
    <div className="w-full pb-16 space-y-5">
      {/* Chapter 01 Hero Header */}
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

        {/* Scannable Chapter Section Links */}
        <div className="pt-3 border-t border-[var(--border-color)] flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold text-[var(--text-muted)] mr-1">
            {copy.quickNavLabel}
          </span>
          {[
            { id: 'ch01-sec1', label: copy.sec1Tag },
            { id: 'ch01-sec2', label: copy.sec2Tag },
            { id: 'ch01-sec3', label: copy.sec3Tag },
            { id: 'ch01-sec4', label: copy.sec4Tag },
            { id: 'ch01-sec5', label: copy.sec5Tag },
            { id: 'ch01-sec6', label: copy.sec6Tag },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="min-h-[34px] px-2.5 py-1 rounded-lg bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 text-[11px] font-semibold text-[var(--text-main)] cursor-pointer transition-colors whitespace-nowrap"
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* Section 1: Meaning of Biochemic */}
      <section
        id="ch01-sec1"
        className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 space-y-4"
      >
        <div className="space-y-1">
          <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">{copy.sec1Tag}</p>
          <h2 className="text-base sm:text-lg font-bold font-serif text-[var(--text-main)]">
            {copy.sec1Title}
          </h2>
          <p className="text-sm text-[var(--text-main)] leading-relaxed">{copy.sec1Body}</p>
        </div>

        {/* Clean Visual Equation Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 items-center pt-1">
          <div className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-center space-y-1">
            <Sparkles className="w-5 h-5 mx-auto text-emerald-700 dark:text-emerald-400" />
            <p className="text-xs sm:text-sm font-bold text-[var(--text-main)]">{copy.sec1FormulaLeft}</p>
          </div>
          <div className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-center space-y-1">
            <FlaskConical className="w-5 h-5 mx-auto text-amber-700 dark:text-amber-400" />
            <p className="text-xs sm:text-sm font-bold text-[var(--text-main)]">{copy.sec1FormulaRight}</p>
          </div>
          <div className="p-3.5 rounded-2xl bg-teal-800/10 dark:bg-teal-500/15 border border-teal-700/30 text-center space-y-1">
            <GraduationCap className="w-5 h-5 mx-auto text-teal-800 dark:text-teal-300" />
            <p className="text-xs sm:text-sm font-bold text-teal-950 dark:text-teal-100">
              {copy.sec1FormulaResult}
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: History & Founder (1873) */}
      <section
        id="ch01-sec2"
        className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 space-y-4"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">{copy.sec2Tag}</p>
            <h2 className="text-base sm:text-lg font-bold font-serif text-[var(--text-main)]">
              {copy.sec2Title}
            </h2>
            <p className="text-sm text-[var(--text-main)] leading-relaxed">{copy.sec2Body}</p>
          </div>

          {/* Dignified Vintage Memorial Crest SVG + Lotus Mortar Emblem */}
          <div className="lg:col-span-5 rounded-2xl bg-[var(--bg-card-sub)] border border-amber-500/40 p-4 flex flex-col items-center text-center gap-3">
            <div className="flex items-center justify-center gap-4">
              <svg
                viewBox="0 0 120 120"
                className="w-24 h-24 shrink-0"
                role="img"
                aria-label={copy.sec2BadgeTitle}
              >
                <defs>
                  <linearGradient id="schusslerRing" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#D97706" />
                    <stop offset="50%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#92400E" />
                  </linearGradient>
                  <radialGradient id="schusslerCrestBg" cx="50%" cy="45%" r="55%">
                    <stop offset="0%" stopColor="#FEF3C7" />
                    <stop offset="100%" stopColor="#0F5132" />
                  </radialGradient>
                </defs>
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="url(#schusslerCrestBg)"
                  stroke="url(#schusslerRing)"
                  strokeWidth="4"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="47"
                  fill="none"
                  stroke="#FDE68A"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                {/* Classical Physician Silhouette / Bust & Mortar Motif */}
                <circle cx="60" cy="40" r="12" fill="#FFFBEB" opacity="0.92" />
                <path
                  d="M36 74 C36 58, 84 58, 84 74 L80 82 L40 82 Z"
                  fill="#FFFBEB"
                  opacity="0.92"
                />
                <rect x="33" y="84" width="54" height="15" rx="7.5" fill="#92400E" />
                <text
                  x="60"
                  y="94.5"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill="#FEF3C7"
                  fontFamily="serif"
                >
                  {copy.svgMemorialYear}
                </text>
              </svg>

              <img
                src="/images/biochemic-lotus-mortar-3d.png"
                alt={copy.sec2BadgeTitle}
                className="w-20 h-20 object-contain rounded-full border border-amber-500/40 bg-transparent shrink-0"
              />
            </div>

            <div className="space-y-0.5">
              <p className="text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                {copy.sec2BadgeTop}
              </p>
              <h3 className="text-sm font-bold font-serif text-[var(--text-main)]">
                {copy.sec2BadgeTitle}
              </h3>
              <p className="text-xs text-[var(--text-muted)]">{copy.sec2BadgeSub}</p>
              <p className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 pt-1">
                {copy.sec2BadgeCaption}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Core Principle / Law of Deficiency + Interactive Visual SVG */}
      <section
        id="ch01-sec3"
        className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1 max-w-2xl">
            <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">{copy.sec3Tag}</p>
            <h2 className="text-base sm:text-lg font-bold font-serif text-[var(--text-main)]">
              {copy.sec3Title}
            </h2>
            <p className="text-sm text-[var(--text-main)] leading-relaxed">{copy.sec3Body}</p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] shrink-0 self-start">
            {(
              [
                { id: 'both', label: copy.sec3ToggleBoth },
                { id: 'healthy', label: copy.sec3ToggleHealthy },
                { id: 'deficient', label: copy.sec3ToggleDeficient },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => {
                  setCellPreviewMode(btn.id);
                  playChime?.();
                }}
                className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  cellPreviewMode === btn.id
                    ? 'bg-[var(--accent-primary)] text-white'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Healthy vs Deficient Cell Visual Comparison Diagram */}
        <div
          className={`grid gap-3 ${
            cellPreviewMode === 'both' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 max-w-md mx-auto'
          }`}
        >
          {(cellPreviewMode === 'both' || cellPreviewMode === 'healthy') && (
            <div className="rounded-2xl bg-emerald-600/10 border border-emerald-600/35 p-4 flex flex-col items-center text-center gap-2">
              <svg
                viewBox="0 0 240 165"
                className="w-full max-w-[260px] h-auto"
                role="img"
                aria-label={copy.sec3HealthyTitle}
              >
                <defs>
                  <radialGradient id="healthyMembrane" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#D1FAE5" />
                    <stop offset="80%" stopColor="#6EE7B7" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#059669" stopOpacity="0.85" />
                  </radialGradient>
                </defs>
                {/* Intact Cell Membrane */}
                <circle
                  cx="120"
                  cy="78"
                  r="64"
                  fill="url(#healthyMembrane)"
                  stroke="#047857"
                  strokeWidth="3"
                />
                {/* Cell Nucleus */}
                <circle cx="120" cy="78" r="22" fill="#065F46" />
                <text
                  x="120"
                  y="82"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill="#ECFDF5"
                >
                  {copy.svgCount12}
                </text>
                {/* 12 Balanced Mineral Ions */}
                {mineralAngles.map((ang, i) => {
                  const mx = 120 + Math.cos(ang) * 44;
                  const my = 78 + Math.sin(ang) * 44;
                  return (
                    <circle
                      key={i}
                      cx={mx}
                      cy={my}
                      r="5.5"
                      fill="#F59E0B"
                      stroke="#064E3B"
                      strokeWidth="1.2"
                    />
                  );
                })}
                {/* Check Icon Badge */}
                <circle cx="182" cy="24" r="13" fill="#059669" />
                <path
                  d="M176 24 L180.5 28.5 L188 20"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <h3 className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                {copy.sec3HealthyTitle}
              </h3>
              <p className="text-xs text-[var(--text-muted)]">{copy.sec3HealthySub}</p>
            </div>
          )}

          {(cellPreviewMode === 'both' || cellPreviewMode === 'deficient') && (
            <div className="rounded-2xl bg-rose-500/10 border border-rose-500/35 p-4 flex flex-col items-center text-center gap-2">
              <svg
                viewBox="0 0 240 165"
                className="w-full max-w-[260px] h-auto"
                role="img"
                aria-label={copy.sec3DeficientTitle}
              >
                {/* Irregular Shrunken Cell Membrane */}
                <path
                  d="M120 20 C156 18, 178 46, 170 78 C176 112, 148 136, 118 134 C82 140, 62 110, 70 78 C62 46, 86 22, 120 20 Z"
                  fill="#FECDD3"
                  fillOpacity="0.45"
                  stroke="#BE123C"
                  strokeWidth="3"
                  strokeDasharray="7 4"
                />
                {/* Stressed Nucleus */}
                <circle cx="120" cy="78" r="19" fill="#9F1239" />
                <text
                  x="120"
                  y="83"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#FFF1F2"
                >
                  {copy.svgDeficitAlert}
                </text>
                {/* Missing Mineral Gaps vs Few Remaining */}
                {mineralAngles.map((ang, i) => {
                  const mx = 120 + Math.cos(ang) * 41;
                  const my = 78 + Math.sin(ang) * 41;
                  const missing = i % 3 === 0 || i === 5 || i === 10;
                  return missing ? (
                    <circle
                      key={i}
                      cx={mx}
                      cy={my}
                      r="5.5"
                      fill="none"
                      stroke="#BE123C"
                      strokeWidth="1.5"
                      strokeDasharray="2 2"
                    />
                  ) : (
                    <circle
                      key={i}
                      cx={mx}
                      cy={my}
                      r="4.5"
                      fill="#F59E0B"
                      opacity="0.7"
                    />
                  );
                })}
                {/* Alert Badge */}
                <circle cx="182" cy="24" r="13" fill="#E11D48" />
                <text
                  x="182"
                  y="28.5"
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight="700"
                  fill="#FFFFFF"
                >
                  !
                </text>
              </svg>
              <h3 className="text-sm font-bold text-rose-900 dark:text-rose-200">
                {copy.sec3DeficientTitle}
              </h3>
              <p className="text-xs text-[var(--text-muted)]">{copy.sec3DeficientSub}</p>
            </div>
          )}
        </div>
      </section>

      {/* Section 4: How Biochemic Medicines Work (3-Step Flow SVG) */}
      <section
        id="ch01-sec4"
        className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 space-y-4"
      >
        <div className="space-y-1">
          <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">{copy.sec4Tag}</p>
          <h2 className="text-base sm:text-lg font-bold font-serif text-[var(--text-main)]">
            {copy.sec4Title}
          </h2>
          <p className="text-sm text-[var(--text-main)] leading-relaxed">{copy.sec4Body}</p>
        </div>

        {/* 3-Step Visual Absorption Flow */}
        <div className="rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] p-4 space-y-3">
          <svg
            viewBox="0 0 660 110"
            className="w-full h-auto hidden sm:block"
            role="img"
            aria-label={copy.sec4Title}
          >
            {/* Connecting Flow Arrows */}
            <line
              x1="168"
              y1="55"
              x2="246"
              y2="55"
              stroke="#D97706"
              strokeWidth="3"
              strokeDasharray="6 4"
            />
            <polygon points="244,48 258,55 244,62" fill="#D97706" />

            <line
              x1="402"
              y1="55"
              x2="480"
              y2="55"
              stroke="#059669"
              strokeWidth="3"
              strokeDasharray="6 4"
            />
            <polygon points="478,48 492,55 478,62" fill="#059669" />

            {/* Node 1: Micro-Tablets */}
            <rect x="20" y="16" width="144" height="78" rx="16" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
            <circle cx="74" cy="48" r="10" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.5" />
            <circle cx="96" cy="54" r="9" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.5" />
            <circle cx="114" cy="44" r="7" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.5" />
            <text x="92" y="80" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#78350F">
              {copy.svgFlow1}
            </text>

            {/* Node 2: Bloodstream Absorption */}
            <rect x="260" y="16" width="140" height="78" rx="16" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
            <path
              d="M292 50 Q312 30, 330 50 T368 50"
              fill="none"
              stroke="#E11D48"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="310" cy="44" r="4" fill="#F59E0B" />
            <circle cx="334" cy="53" r="4" fill="#F59E0B" />
            <circle cx="354" cy="45" r="4" fill="#F59E0B" />
            <text x="330" y="80" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#881337">
              {copy.svgFlow2}
            </text>

            {/* Node 3: Balanced Cell */}
            <rect x="496" y="16" width="144" height="78" rx="16" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
            <circle cx="568" cy="46" r="19" fill="#A7F3D0" stroke="#047857" strokeWidth="2" />
            <circle cx="568" cy="46" r="7" fill="#065F46" />
            <circle cx="554" cy="38" r="2.5" fill="#D97706" />
            <circle cx="582" cy="38" r="2.5" fill="#D97706" />
            <circle cx="554" cy="54" r="2.5" fill="#D97706" />
            <circle cx="582" cy="54" r="2.5" fill="#D97706" />
            <text x="568" y="82" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#065F46">
              {copy.svgFlow3}
            </text>
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded-xl bg-[var(--bg-card)] border border-amber-500/35 space-y-1">
              <p className="text-[11px] font-bold text-amber-800 dark:text-amber-300">
                {copy.sec4Step1Title}
              </p>
              <p className="text-xs font-bold text-[var(--text-main)]">{copy.sec4Step1Label}</p>
            </div>
            <div className="p-3 rounded-xl bg-[var(--bg-card)] border border-rose-500/35 space-y-1">
              <p className="text-[11px] font-bold text-rose-800 dark:text-rose-300">
                {copy.sec4Step2Title}
              </p>
              <p className="text-xs font-bold text-[var(--text-main)]">{copy.sec4Step2Label}</p>
            </div>
            <div className="p-3 rounded-xl bg-[var(--bg-card)] border border-emerald-500/35 space-y-1">
              <p className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                {copy.sec4Step3Title}
              </p>
              <p className="text-xs font-bold text-[var(--text-main)]">{copy.sec4Step3Label}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Key Benefits */}
      <section
        id="ch01-sec5"
        className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 space-y-4"
      >
        <div className="space-y-1">
          <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">{copy.sec5Tag}</p>
          <h2 className="text-base sm:text-lg font-bold font-serif text-[var(--text-main)]">
            {copy.sec5Title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {copy.sec5Points.map((point, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex items-start gap-2.5"
            >
              {idx === 0 ? (
                <ShieldCheck className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
              ) : idx === 1 ? (
                <HeartHandshake className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
              ) : idx === 2 ? (
                <Award className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0 mt-0.5" />
              ) : (
                <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
              )}
              <p className="text-xs sm:text-sm text-[var(--text-main)] leading-relaxed">{point}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 6: Difference Between Biochemic & Homeopathy (Visual Comparison Card) */}
      <section
        id="ch01-sec6"
        className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 space-y-4"
      >
        <div className="space-y-1">
          <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">{copy.sec6Tag}</p>
          <h2 className="text-base sm:text-lg font-bold font-serif text-[var(--text-main)]">
            {copy.sec6Title}
          </h2>
          <p className="text-sm text-[var(--text-main)] leading-relaxed">{copy.sec6Body}</p>
        </div>

        {/* Contrast Visual Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-stretch">
          {/* Biochemic Side */}
          <div className="p-4 rounded-2xl bg-emerald-600/10 border border-emerald-600/35 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                  {copy.sec6LeftBadge}
                </p>
                <h3 className="text-base font-black font-serif text-[var(--text-main)]">
                  {copy.sec6LeftCount}
                </h3>
              </div>
              <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
                <circle cx="32" cy="32" r="28" fill="#059669" fillOpacity="0.16" stroke="#059669" strokeWidth="2.5" />
                <text x="32" y="38" textAnchor="middle" fontSize="18" fontWeight="800" fill="#047857">
                  {copy.svgCount12}
                </text>
              </svg>
            </div>
            <p className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
              {copy.sec6LeftRule}
            </p>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              {copy.sec6LeftDesc}
            </p>
          </div>

          {/* Homeopathy Side */}
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/35 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                  {copy.sec6RightBadge}
                </p>
                <h3 className="text-base font-black font-serif text-[var(--text-main)]">
                  {copy.sec6RightCount}
                </h3>
              </div>
              <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
                <circle cx="32" cy="32" r="28" fill="#D97706" fillOpacity="0.16" stroke="#D97706" strokeWidth="2.5" />
                <text x="32" y="37" textAnchor="middle" fontSize="13" fontWeight="800" fill="#B45309">
                  {copy.svgCountMany}
                </text>
              </svg>
            </div>
            <p className="text-xs font-bold text-amber-900 dark:text-amber-200">
              {copy.sec6RightRule}
            </p>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              {copy.sec6RightDesc}
            </p>
          </div>
        </div>

        {/* Action Shortcuts */}
        <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => onNavigateVault('pothi')}
            className="flex-1 min-h-[46px] px-4 py-2 rounded-2xl bg-[var(--accent-primary)] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>{copy.exploreSaltsBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateVault('quiz')}
            className="flex-1 min-h-[46px] px-4 py-2 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Scale className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
            <span>{copy.takeQuizBtn}</span>
          </button>
        </div>
      </section>

      {/* Bottom Action Button: Open Chapter 02 */}
      <button
        type="button"
        onClick={() => {
          onSelectChapter?.(2);
          playChime?.();
        }}
        className="w-full min-h-[56px] rounded-2xl bg-[var(--accent-primary)] text-white p-4 flex items-center justify-between gap-3 cursor-pointer text-left hover:opacity-95 transition-opacity"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
            <Layers className="w-4 h-4 text-white" />
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-bold text-white truncate">
              {copy.nextHeading}
            </p>
            <p className="text-[11px] text-white/85 leading-snug">{copy.nextSub}</p>
          </div>
        </div>
        <ArrowRight className="w-4 h-4 text-white shrink-0" />
      </button>
    </div>
  );
};
