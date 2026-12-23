import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Baby,
  CheckCircle2,
  Clock,
  Droplets,
  FlaskConical,
  ShieldAlert,
  Sparkles,
  Sun,
  User,
  Users,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { Language, VaultTab } from '../types';
import { isTtsSupported, speakText, stopTts } from '../utils/speechTts';

interface VaultStudyChapter02Props {
  lang: Language;
  onSelectChapter: (chapter: 'index' | 1 | 2 | 3 | 4 | 5 | 6) => void;
  onNavigateVault: (tab: VaultTab, saltId?: string) => void;
  playChime?: () => void;
}

export const VaultStudyChapter02: React.FC<VaultStudyChapter02Props> = ({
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
      eyebrow: 'Biochemic Veda Study Curriculum · Lesson 02',
      title: 'Chapter 02: Science of Potency (6X, 12X, 30X), Dosage Rules & Precautions',
      subtitle:
        'Master the 1:9 decimal trituration scale, age-based tablet dosages, cap-to-tongue hygiene, and essential dietary spacing.',
      listenBtn: 'Listen Lesson',
      stopBtn: 'Stop Audio',
      quickNavLabel: 'Jump to section:',

      sec1Tag: '01 · Science of Potency',
      sec1Title: 'Science of Potency (1:9 Decimal Scale)',
      sec1Body:
        'Biochemic tissue salts are prepared through meticulous trituration on the 1:9 decimal scale (marked with "X"), grinding 1 part pure mineral with 9 parts lactose sugar at each stage so mineral ions pass easily into living cells.',
      tier6Label: '6X Potency',
      tier6Sub: 'Physical & Acute',
      tier6Desc: 'Best starting strength for common daily ailments, skin, digestion, and sudden flares.',
      tier12Label: '12X Potency',
      tier12Sub: 'Chronic & Deep',
      tier12Desc: 'Reaches deep connective tissues, bones, lingering complaints, and slow recovery.',
      tier30Label: '30X Potency',
      tier30Sub: 'Nerves & Mind',
      tier30Desc: 'Ultra-fine cellular potency for nervous exhaustion, emotional strain, and sensitivity.',

      sec2Tag: '02 · Dosage Rules',
      sec2Title: 'Exact Dosage Guide by Age & Need',
      sec2Body:
        'Because Biochemic salts supply natural cellular nutrition rather than suppressing symptoms, frequency adapts safely across all age groups:',
      doseAdultCount: '4 Tablets',
      doseAdultTitle: 'Adults',
      doseAdultRule: '4 tablets, 3–4 times daily',
      doseChildCount: '2 Tablets',
      doseChildTitle: 'Children',
      doseChildRule: '2 tablets, 3 times daily',
      doseInfantCount: '1–2 Tablets',
      doseInfantTitle: 'Infants',
      doseInfantRule: '1–2 tablets dissolved in a spoon of lukewarm water',
      doseAcuteTitle: 'Acute Emergencies & Sudden Flares',
      doseAcuteRule:
        'Repeat the age-appropriate dose every 15–30 minutes until steady comfort returns, then taper back to 3 times daily.',

      sec3Tag: '03 · Method of Intake',
      sec3Title: 'Correct Method of Intake (Cap-to-Tongue Rule)',
      sec3Body:
        'Tiny sugar-milk tissue salt tablets absorb moisture and scent rapidly. Always maintain clean handling so cellular mineral potency remains pure:',
      sec3Steps: [
        'Pour the required tablets cleanly into the bottle cap — never touch them with bare fingers.',
        'Drop directly from the cap onto or under a clean tongue without chewing.',
        'Allow tablets to dissolve slowly in saliva without drinking water immediately, OR dissolve in a spoon/half-cup of lukewarm water for rapid absorption.',
      ],

      sec4Tag: '04 · Precautions & Storage',
      sec4Title: 'Essential Precautions & Safe Storage',
      sec4Body:
        'Oral nerve endings absorb mineral ions best when the mouth is completely clean and free from strong flavors or odors:',
      sec4Points: [
        'Maintain a strict 15-minute gap before and after taking any meal, tea, or beverage.',
        'Avoid raw onion, raw garlic, coffee, tobacco, camphor, and strong mint near dosage timing.',
        'Store bottles tightly capped in a cool, dry place away from direct sunlight and strong perfumes or spices.',
      ],

      visualDoHeader: 'Pour in Cap → Place on Tongue',
      visualDoSub: 'Clean, zero finger contact · Dissolves cleanly',
      visualDontHeader: 'Touching with Fingers / Eating Onion-Coffee within 15 mins',
      visualDontSub: 'Dampens potency & blocks oral absorption',
      svgCap: 'Cap',
      svgTongue: 'Tongue',
      svgFingers: 'Hands',
      svgTimer15: '15 Min Gap',

      prevBtn: 'Previous: Chapter 01',
      nextBtn: 'Next: Chapter 03 (12 Tissue Salts)',
    },
    hi: {
      eyebrow: 'जैव-चिकित्सा वेद अध्ययन पाठ्यक्रम · पाठ ०२',
      title: 'अध्याय 02: पोटेंसी का विज्ञान, दवा लेने के नियम और परहेज',
      subtitle:
        '१:९ दशमलव शक्ति सिद्धांत (6X, 12X, 30X), आयु अनुसार सटीक खुराक, ढक्कन से जीभ तक दवा रखने की विधि तथा ज़रूरी परहेज।',
      listenBtn: 'पाठ सुनें',
      stopBtn: 'रोकें',
      quickNavLabel: 'भाग चुनें:',

      sec1Tag: '०१ · पोटेंसी का विज्ञान',
      sec1Title: 'पोटेंसी का विज्ञान (१:९ दशमलव पैमाना)',
      sec1Body:
        'बायोकेमिक ऊतक लवण १:९ के सूक्ष्म दशमलव अनुपात में घोटकर (ट्रिट्यूरेशन द्वारा) तैयार किए जाते हैं, जहां प्रत्येक चरण में १ भाग शुद्ध खनिज के साथ ९ भाग दुग्ध-शर्करा मिलाई जाती है ताकि कण सीधे जीवित कोशिकाओं में समा सकें।',
      tier6Label: '6X शक्ति',
      tier6Sub: 'शारीरिक व तीव्र लक्षण',
      tier6Desc: 'दैनिक शारीरिक कष्ट, त्वचा, पाचन और अचानक उभरने वाले तीव्र लक्षणों हेतु प्रथम चुनाव।',
      tier12Label: '12X शक्ति',
      tier12Sub: 'पुराने व गहरे ऊतक',
      tier12Desc: 'हड्डियों, संयोजी ऊतकों, पुरानी जकड़न व लंबे समय से चल रहे विकारों हेतु उपयुक्त।',
      tier30Label: '30X शक्ति',
      tier30Sub: 'मस्तिष्क व स्नायु तंत्र',
      tier30Desc: 'अति सूक्ष्म शक्ति जो मानसिक थकावट, तनाव, अनिद्रा व स्नायु संवेदनशीलता शांत करती है।',

      sec2Tag: '०२ · दवा लेने की सही मात्रा',
      sec2Title: 'दवा लेने की सही मात्रा (आयु अनुसार)',
      sec2Body:
        'चूंकि बायोकेमिक गोलियां केवल शुद्ध कोशिकीय पोषण देती हैं, अतः इनकी मात्रा हर आयु वर्ग के लिए स्पष्ट और सुरक्षित है:',
      doseAdultCount: '४ गोलियां',
      doseAdultTitle: 'वयस्क',
      doseAdultRule: '४ गोलियां दिन में ३–४ बार',
      doseChildCount: '२ गोलियां',
      doseChildTitle: 'बच्चे',
      doseChildRule: '२ गोलियां दिन में ३ बार',
      doseInfantCount: '१–२ गोलियां',
      doseInfantTitle: 'शिशु',
      doseInfantRule: '१–२ गोलियां चम्मच भर गुनगुने पानी में पूर्णतः घोलकर',
      doseAcuteTitle: 'अचानक तीव्र कष्ट या आकस्मिक स्थिति',
      doseAcuteRule:
        'तेज़ लक्षणों में आराम मिलने तक आयु अनुसार मात्रा हर १५–३० मिनट में दोहराएं, फिर धीरे-धीरे दिन में ३ बार पर आ जाएं।',

      sec3Tag: '०३ · सेवन विधि',
      sec3Title: 'दवा लेने की सही विधि (ढक्कन से जीभ तक)',
      sec3Body:
        'सूक्ष्म खनिज गोलियां नमी व बाहरी गंध को तुरंत सोख लेती हैं, इसलिए इनकी शुद्धता बनाए रखना अत्यंत आवश्यक है:',
      sec3Steps: [
        'गोलियों को कभी भी खाली हाथों या अंगुलियों से न छुएं — सीधे शीशी के ढक्कन में निकालें।',
        'ढक्कन से सीधे साफ़ जीभ पर या जीभ के नीचे डालें और बिना चबाए धीरे-धीरे घुलने दें।',
        'ऊपर से तुरंत पानी न पिएं, या शीघ्र अवशोषण हेतु स्वच्छ गुनगुने पानी में घोलकर धीरे-धीरे पिएं।',
      ],

      sec4Tag: '०४ · परहेज एवं संरक्षण',
      sec4Title: 'ज़रूरी परहेज एवं सावधानियां',
      sec4Body:
        'मुख की नसों द्वारा खनिजों का पूर्ण अवशोषण तभी होता है जब मुंह साफ़ हो और तेज़ गंध से मुक्त रहे:',
      sec4Points: [
        'दवा लेने से १५ मिनट पहले और १५ मिनट बाद तक कुछ भी खाएं या पिएं नहीं।',
        'खुराक के आसपास कच्चा प्याज़, कच्चा लहसुन, कॉफ़ी, तंबाकू, कपूर और तेज़ पुदीने से बचें।',
        'शीशी को तेज़ धूप, नमी और तेज़ सुगंध वाले मसालों या इत्र से दूर ठंडे व सूखे स्थान पर कसकर बंद रखें।',
      ],

      visualDoHeader: 'ढक्कन में निकालें → जीभ पर रखें',
      visualDoSub: 'बिना हाथ लगाए स्वच्छ सेवन · शीघ्र अवशोषण',
      visualDontHeader: 'अंगुलियों से छूना / १५ मिनट में प्याज़-कॉफ़ी लेना',
      visualDontSub: 'दवा का प्रभाव व अवशोषण कम करता है',
      svgCap: 'ढक्कन',
      svgTongue: 'जीभ',
      svgFingers: 'अंगुलियां',
      svgTimer15: '१५ मि. अंतर',

      prevBtn: 'पिछला: अध्याय 01',
      nextBtn: 'अगला: अध्याय 03 (12 ऊतक लवण)',
    },
    pa: {
      eyebrow: 'ਬਾਇਓਕੈਮਿਕ ਵੇਦ ਅਧਿਐਨ ਪਾਠਕ੍ਰਮ · ਪਾਠ ੦੨',
      title: 'ਅਧਿਆਇ 02: ਪੋਟੈਂਸੀ ਦਾ ਵਿਗਿਆਨ, ਦਵਾਈ ਲੈਣ ਦੇ ਨਿਯਮ ਅਤੇ ਪਰਹੇਜ਼',
      subtitle:
        '੧:੯ ਦਸ਼ਮਲਵ ਤਾਕਤ ਸਿਧਾਂਤ (6X, 12X, 30X), ਉਮਰ ਅਨੁਸਾਰ ਸਹੀ ਖੁਰਾਕ, ਢੱਕਣ ਤੋਂ ਜੀਭ ਤੱਕ ਦਵਾਈ ਲੈਣ ਦੀ ਵਿਧੀ ਅਤੇ ਜ਼ਰੂਰੀ ਪਰਹੇਜ਼।',
      listenBtn: 'ਪਾਠ ਸੁਣੋ',
      stopBtn: 'ਰੋਕੋ',
      quickNavLabel: 'ਭਾਗ ਚੁਣੋ:',

      sec1Tag: '੦੧ · ਪੋਟੈਂਸੀ ਦਾ ਵਿਗਿਆਨ',
      sec1Title: 'ਪੋਟੈਂਸੀ ਦਾ ਵਿਗਿਆਨ (੧:੯ ਦਸ਼ਮਲਵ ਪੈਮਾਨਾ)',
      sec1Body:
        'ਬਾਇਓਕੈਮਿਕ ਟਿਸ਼ੂ ਲੂਣ ੧:੯ ਦੇ ਸੂਖਮ ਦਸ਼ਮਲਵ ਅਨੁਪਾਤ ਵਿੱਚ ਰਗੜ ਕੇ ਤਿਆਰ ਕੀਤੇ ਜਾਂਦੇ ਹਨ, ਜਿੱਥੇ ਹਰ ਪੜਾਅ ਵਿੱਚ ੧ ਹਿੱਸਾ ਸ਼ੁੱਧ ਖਣਿਜ ਨਾਲ ੯ ਹਿੱਸੇ ਦੁੱਧ-ਸ਼ੱਕਰ ਮਿਲਾਈ ਜਾਂਦੀ ਹੈ ਤਾਂ ਜੋ ਕਣ ਸਿੱਧੇ ਜੀਵਤ ਸੈੱਲਾਂ ਵਿੱਚ ਜਜ਼ਬ ਹੋ ਸਕਣ।',
      tier6Label: '6X ਤਾਕਤ',
      tier6Sub: 'ਸਰੀਰਕ ਅਤੇ ਤੇਜ਼ ਲੱਛਣ',
      tier6Desc: 'ਰੋਜ਼ਾਨਾ ਸਰੀਰਕ ਤਕਲੀਫ਼, ਚਮੜੀ, ਹਾਜ਼ਮੇ ਅਤੇ ਅਚਾਨਕ ਆਉਣ ਵਾਲੇ ਲੱਛਣਾਂ ਲਈ ਪਹਿਲੀ ਚੋਣ।',
      tier12Label: '12X ਤਾਕਤ',
      tier12Sub: 'ਪੁਰਾਣੇ ਤੇ ਡੂੰਘੇ ਸੈੱਲ',
      tier12Desc: 'ਹੱਡੀਆਂ, ਜੋੜਾਂ, ਪੁਰਾਣੇ ਦਰਦ ਅਤੇ ਲੰਬੇ ਸਮੇਂ ਤੋਂ ਚੱਲ ਰਹੇ ਰੋਗਾਂ ਲਈ ਉੱਤਮ।',
      tier30Label: '30X ਤਾਕਤ',
      tier30Sub: 'ਦਿਮਾਗ਼ ਅਤੇ ਨਸਾਂ',
      tier30Desc: 'ਅਤਿ ਸੂਖਮ ਤਾਕਤ ਜੋ ਦਿਮਾਗੀ ਥਕਾਵਟ, ਤਣਾਅ, ਨੀਂਦ ਦੀ ਕਮੀ ਅਤੇ ਨਸਾਂ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦੀ ਹੈ।',

      sec2Tag: '੦੨ · ਦਵਾਈ ਲੈਣ ਦੀ ਸਹੀ ਮਾਤਰਾ',
      sec2Title: 'ਦਵਾਈ ਲੈਣ ਦੀ ਸਹੀ ਮਾਤਰਾ (ਉਮਰ ਅਨੁਸਾਰ)',
      sec2Body:
        'ਕਿਉਂਕਿ ਬਾਇਓਕੈਮਿਕ ਗੋਲੀਆਂ ਸਿਰਫ਼ ਕੁਦਰਤੀ ਸੈੱਲ ਖੁਰਾਕ ਦਿੰਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਇਨ੍ਹਾਂ ਦੀ ਮਾਤਰਾ ਹਰ ਉਮਰ ਲਈ ਬਿਲਕੁਲ ਸਪੱਸ਼ਟ ਅਤੇ ਸੁਰੱਖਿਅਤ ਹੈ:',
      doseAdultCount: '੪ ਗੋਲੀਆਂ',
      doseAdultTitle: 'ਬਾਲਗ',
      doseAdultRule: '੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ',
      doseChildCount: '੨ ਗੋਲੀਆਂ',
      doseChildTitle: 'ਬੱਚੇ',
      doseChildRule: '੨ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩ ਵਾਰ',
      doseInfantCount: '੧–੨ ਗੋਲੀਆਂ',
      doseInfantTitle: 'ਨਵਜੰਮੇ / ਸ਼ਿਸ਼ੂ',
      doseInfantRule: '੧–੨ ਗੋਲੀਆਂ ਚਮਚ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਪੂਰੀ ਤਰ੍ਹਾਂ ਘੋਲ ਕੇ',
      doseAcuteTitle: 'ਅਚਾਨਕ ਤੇਜ਼ ਤਕਲੀਫ਼ ਜਾਂ ਐਮਰਜੈਂਸੀ',
      doseAcuteRule:
        'ਤੇਜ਼ ਦਰਦ ਜਾਂ ਬੁਖਾਰ ਵਿੱਚ ਆਰਾਮ ਆਉਣ ਤੱਕ ਹਰ ੧੫–੩੦ ਮਿੰਟ ਬਾਅਦ ਖੁਰਾਕ ਦੁਹਰਾਓ, ਫਿਰ ਆਰਾਮ ਹੋਣ ਤੇ ਦਿਨ ਵਿੱਚ ੩ ਵਾਰ ਕਰ ਦਿਓ।',

      sec3Tag: '੦੩ · ਸੇਵਨ ਵਿਧੀ',
      sec3Title: 'ਦਵਾਈ ਲੈਣ ਦਾ ਸਹੀ ਤਰੀਕਾ (ਢੱਕਣ ਤੋਂ ਜੀਭ ਤੱਕ)',
      sec3Body:
        'ਬਾਰੀਕ ਖਣਿਜ ਗੋਲੀਆਂ ਨਮੀ ਅਤੇ ਬਾਹਰੀ ਖੁਸ਼ਬੂ ਨੂੰ ਤੁਰੰਤ ਫੜ ਲੈਂਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਇਨ੍ਹਾਂ ਨੂੰ ਸਾਫ਼ ਤਰੀਕੇ ਨਾਲ ਲੈਣਾ ਬਹੁਤ ਜ਼ਰੂਰੀ ਹੈ:',
      sec3Steps: [
        'ਗੋਲੀਆਂ ਨੂੰ ਕਦੇ ਵੀ ਨੰਗੇ ਹੱਥਾਂ ਜਾਂ ਉਂਗਲਾਂ ਨਾਲ ਨਾ ਛੂਹੋ — ਸਿੱਧਾ ਸ਼ੀਸ਼ੀ ਦੇ ਢੱਕਣ ਵਿੱਚ ਕੱਢੋ।',
        'ਢੱਕਣ ਤੋਂ ਸਿੱਧਾ ਸਾਫ਼ ਜੀਭ ਉੱਤੇ ਜਾਂ ਜੀਭ ਹੇਠਾਂ ਰੱਖੋ ਅਤੇ ਬਿਨਾਂ ਚੱਬੇ ਹੌਲੀ-ਹੌਲੀ ਘੁਲਣ ਦਿਓ।',
        'ਦਵਾਈ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਪਾਣੀ ਨਾ ਪੀਓ, ਜਾਂ ਤੇਜ਼ ਅਸਰ ਲਈ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਹੌਲੀ-ਹੌਲੀ ਪੀਓ।',
      ],

      sec4Tag: '੦੪ · ਪਰਹੇਜ਼ ਅਤੇ ਸਾਂਭ-ਸੰਭਾਲ',
      sec4Title: 'ਜ਼ਰੂਰੀ ਪਰਹੇਜ਼ ਅਤੇ ਸਾਵਧਾਨੀਆਂ',
      sec4Body:
        'ਮੂੰਹ ਦੀਆਂ ਨਸਾਂ ਖਣਿਜਾਂ ਨੂੰ ਤਦ ਹੀ ਚੰਗੀ ਤਰ੍ਹਾਂ ਜਜ਼ਬ ਕਰਦੀਆਂ ਹਨ ਜਦੋਂ ਮੂੰਹ ਸਾਫ਼ ਅਤੇ ਤੇਜ਼ ਖੁਸ਼ਬੂ ਤੋਂ ਮੁਕਤ ਹੋਵੇ:',
      sec4Points: [
        'ਦਵਾਈ ਲੈਣ ਤੋਂ ੧੫ ਮਿੰਟ ਪਹਿਲਾਂ ਅਤੇ ੧੫ ਮਿੰਟ ਬਾਅਦ ਤੱਕ ਕੁਝ ਵੀ ਖਾਓ ਜਾਂ ਪੀਓ ਨਾ।',
        'ਖੁਰਾਕ ਦੇ ਨੇੜੇ ਕੱਚਾ ਪਿਆਜ਼, ਕੱਚਾ ਲਸਣ, ਕੌਫ਼ੀ, ਤੰਬਾਕੂ, ਕਪੂਰ ਅਤੇ ਤੇਜ਼ ਪੁਦੀਨੇ ਤੋਂ ਪਰਹੇਜ਼ ਰੱਖੋ।',
        'ਸ਼ੀਸ਼ੀ ਨੂੰ ਸਿੱਧੀ ਧੁੱਪ, ਨਮੀ ਅਤੇ ਤੇਜ਼ ਮਸਾਲਿਆਂ ਜਾਂ ਇਤਰ ਦੀ ਖੁਸ਼ਬੂ ਤੋਂ ਦੂਰ ਠੰਢੀ ਥਾਂ ਤੇ ਬੰਦ ਰੱਖੋ।',
      ],

      visualDoHeader: 'ਢੱਕਣ ਵਿੱਚ ਕੱਢੋ → ਜੀਭ ਉੱਤੇ ਰੱਖੋ',
      visualDoSub: 'ਬਿਨਾਂ ਹੱਥ ਲਾਏ ਸ਼ੁੱਧ ਸੇਵਨ · ਪੂਰਾ ਜਜ਼ਬ',
      visualDontHeader: 'ਉਂਗਲਾਂ ਨਾਲ ਛੂਹਣਾ / ੧੫ ਮਿੰਟ ਵਿੱਚ ਪਿਆਜ਼-ਕੌਫ਼ੀ ਲੈਣਾ',
      visualDontSub: 'ਦਵਾਈ ਦੀ ਤਾਕਤ ਤੇ ਅਸਰ ਨੂੰ ਘਟਾਉਂਦਾ ਹੈ',
      svgCap: 'ਢੱਕਣ',
      svgTongue: 'ਜੀਭ',
      svgFingers: 'ਉਂਗਲਾਂ',
      svgTimer15: '੧੫ ਮਿੰਟ ਅੰਤਰ',

      prevBtn: 'ਪਿਛਲਾ: ਅਧਿਆਇ 01',
      nextBtn: 'ਅਗਲਾ: ਅਧਿਆਇ 03 (12 ਟਿਸ਼ੂ ਲੂਣ)',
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
      copy.sec1Title,
      copy.sec1Body,
      `${copy.tier6Label}: ${copy.tier6Desc}`,
      `${copy.tier12Label}: ${copy.tier12Desc}`,
      `${copy.tier30Label}: ${copy.tier30Desc}`,
      copy.sec2Title,
      copy.doseAdultRule,
      copy.doseChildRule,
      copy.doseInfantRule,
      copy.doseAcuteRule,
      copy.sec3Title,
      ...copy.sec3Steps,
      copy.sec4Title,
      ...copy.sec4Points,
    ].join('. ');
    setIsSpeaking(true);
    const ok = speakText(text, lang, {
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
    if (!ok) setIsSpeaking(false);
  };

  const scrollToSection = (id: string) => {
    playChime?.();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full pb-16 space-y-5">
      {/* Chapter 02 Hero Header */}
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

        {/* Scannable Jump Buttons */}
        <div className="pt-3 border-t border-[var(--border-color)] flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold text-[var(--text-muted)] mr-1">
            {copy.quickNavLabel}
          </span>
          {[
            { id: 'ch02-sec1', label: copy.sec1Tag },
            { id: 'ch02-sec2', label: copy.sec2Tag },
            { id: 'ch02-sec3', label: copy.sec3Tag },
            { id: 'ch02-sec4', label: copy.sec4Tag },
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

      {/* Section 1: Science of Potency + 3-Tier Potency Step SVG Diagram */}
      <section
        id="ch02-sec1"
        className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 space-y-4"
      >
        <div className="space-y-1">
          <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">{copy.sec1Tag}</p>
          <h2 className="text-base sm:text-lg font-bold font-serif text-[var(--text-main)]">
            {copy.sec1Title}
          </h2>
          <p className="text-sm text-[var(--text-main)] leading-relaxed">{copy.sec1Body}</p>
        </div>

        {/* 3-Tier Potency Step SVG Visual */}
        <div className="rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] p-4 space-y-3">
          <svg
            viewBox="0 0 660 155"
            className="w-full h-auto"
            role="img"
            aria-label={copy.sec1Title}
          >
            {/* Step 1: 6X */}
            <rect x="16" y="82" width="184" height="58" rx="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
            <text x="108" y="106" textAnchor="middle" fontSize="14" fontWeight="800" fill="#92400E">
              {copy.tier6Label}
            </text>
            <text x="108" y="126" textAnchor="middle" fontSize="11" fontWeight="600" fill="#78350F">
              {copy.tier6Sub}
            </text>

            {/* Arrow 1 -> 2 */}
            <path d="M204 102 L226 84" stroke="#D97706" strokeWidth="2.5" strokeDasharray="4 3" />
            <polygon points="221,79 233,78 228,90" fill="#D97706" />

            {/* Step 2: 12X */}
            <rect x="238" y="48" width="184" height="92" rx="14" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
            <text x="330" y="84" textAnchor="middle" fontSize="14" fontWeight="800" fill="#115E59">
              {copy.tier12Label}
            </text>
            <text x="330" y="106" textAnchor="middle" fontSize="11" fontWeight="600" fill="#134E4A">
              {copy.tier12Sub}
            </text>

            {/* Arrow 2 -> 3 */}
            <path d="M426 68 L448 48" stroke="#059669" strokeWidth="2.5" strokeDasharray="4 3" />
            <polygon points="443,43 455,42 450,54" fill="#059669" />

            {/* Step 3: 30X */}
            <rect x="460" y="14" width="184" height="126" rx="14" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
            <text x="552" y="62" textAnchor="middle" fontSize="15" fontWeight="800" fill="#065F46">
              {copy.tier30Label}
            </text>
            <text x="552" y="84" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#047857">
              {copy.tier30Sub}
            </text>
          </svg>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-[var(--bg-card)] border border-amber-500/35 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
                <FlaskConical className="w-4 h-4 shrink-0" />
                <span>
                  {copy.tier6Label} · {copy.tier6Sub}
                </span>
              </div>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">{copy.tier6Desc}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[var(--bg-card)] border border-teal-500/35 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-teal-800 dark:text-teal-300">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>
                  {copy.tier12Label} · {copy.tier12Sub}
                </span>
              </div>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">{copy.tier12Desc}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[var(--bg-card)] border border-emerald-500/35 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                <Sun className="w-4 h-4 shrink-0" />
                <span>
                  {copy.tier30Label} · {copy.tier30Sub}
                </span>
              </div>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">{copy.tier30Desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Exact Dosage Guide + Visual Tablet Cards */}
      <section
        id="ch02-sec2"
        className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 space-y-4"
      >
        <div className="space-y-1">
          <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">{copy.sec2Tag}</p>
          <h2 className="text-base sm:text-lg font-bold font-serif text-[var(--text-main)]">
            {copy.sec2Title}
          </h2>
          <p className="text-sm text-[var(--text-main)] leading-relaxed">{copy.sec2Body}</p>
        </div>

        {/* Visual Dosage Chart Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Adults: 4 Tablets */}
          <div className="p-4 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex flex-col items-center text-center gap-2">
            <div className="w-11 h-11 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-800 dark:text-amber-300">
              <User className="w-5 h-5" />
            </div>
            {/* 4 Tablet Visual Dots SVG */}
            <svg viewBox="0 0 110 28" className="w-28 h-7" aria-hidden="true">
              <circle cx="19" cy="14" r="9" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
              <circle cx="43" cy="14" r="9" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
              <circle cx="67" cy="14" r="9" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
              <circle cx="91" cy="14" r="9" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
            </svg>
            <h3 className="text-sm font-black font-serif text-[var(--text-main)]">
              {copy.doseAdultTitle} · {copy.doseAdultCount}
            </h3>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">{copy.doseAdultRule}</p>
          </div>

          {/* Children: 2 Tablets */}
          <div className="p-4 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex flex-col items-center text-center gap-2">
            <div className="w-11 h-11 rounded-2xl bg-teal-600/15 border border-teal-600/30 flex items-center justify-center text-teal-800 dark:text-teal-300">
              <Users className="w-5 h-5" />
            </div>
            {/* 2 Tablet Visual Dots SVG */}
            <svg viewBox="0 0 110 28" className="w-28 h-7" aria-hidden="true">
              <circle cx="41" cy="14" r="9" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2" />
              <circle cx="69" cy="14" r="9" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2" />
            </svg>
            <h3 className="text-sm font-black font-serif text-[var(--text-main)]">
              {copy.doseChildTitle} · {copy.doseChildCount}
            </h3>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">{copy.doseChildRule}</p>
          </div>

          {/* Infants: 1-2 Dissolved */}
          <div className="p-4 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex flex-col items-center text-center gap-2">
            <div className="w-11 h-11 rounded-2xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-800 dark:text-sky-300">
              <Baby className="w-5 h-5" />
            </div>
            {/* Spoon + Drop SVG */}
            <svg viewBox="0 0 110 28" className="w-28 h-7" aria-hidden="true">
              <ellipse cx="38" cy="15" rx="18" ry="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
              <line x1="56" y1="15" x2="94" y2="15" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
              <circle cx="33" cy="15" r="3" fill="#0369A1" />
              <circle cx="43" cy="15" r="3" fill="#0369A1" />
            </svg>
            <h3 className="text-sm font-black font-serif text-[var(--text-main)]">
              {copy.doseInfantTitle} · {copy.doseInfantCount}
            </h3>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">{copy.doseInfantRule}</p>
          </div>
        </div>

        {/* Acute Frequency Highlight */}
        <div className="rounded-2xl bg-amber-500/15 border border-amber-500/45 p-3.5 flex items-start gap-2.5 text-xs">
          <Clock className="w-4 h-4 text-amber-800 dark:text-amber-300 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <p className="font-bold text-[var(--text-main)]">{copy.doseAcuteTitle}</p>
            <p className="text-[var(--text-main)] leading-relaxed">{copy.doseAcuteRule}</p>
          </div>
        </div>
      </section>

      {/* Section 3 & 4: Correct Method of Intake + Essential Precautions & Cap-to-Tongue Visual */}
      <section
        id="ch02-sec3"
        className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 space-y-5"
      >
        <div className="space-y-3">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">{copy.sec3Tag}</p>
            <h2 className="text-base sm:text-lg font-bold font-serif text-[var(--text-main)]">
              {copy.sec3Title}
            </h2>
            <p className="text-sm text-[var(--text-main)] leading-relaxed">{copy.sec3Body}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {copy.sec3Steps.map((step, i) => (
              <div
                key={i}
                className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex items-start gap-2.5 text-xs sm:text-sm"
              >
                <Droplets className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                <p className="text-[var(--text-main)] leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4 Precautions */}
        <div id="ch02-sec4" className="pt-4 border-t border-[var(--border-color)] space-y-3">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">{copy.sec4Tag}</p>
            <h2 className="text-base sm:text-lg font-bold font-serif text-[var(--text-main)]">
              {copy.sec4Title}
            </h2>
            <p className="text-sm text-[var(--text-main)] leading-relaxed">{copy.sec4Body}</p>
          </div>

          <div className="space-y-2">
            {copy.sec4Points.map((pt, i) => (
              <div
                key={i}
                className="p-3 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex items-start gap-2.5 text-xs sm:text-sm"
              >
                <ShieldAlert className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                <p className="text-[var(--text-main)] leading-relaxed">{pt}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Cap-to-Tongue Do's & Don'ts Visual SVG Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          {/* DO: Pour in Cap -> Place on Tongue */}
          <div className="p-4 rounded-2xl bg-emerald-600/10 border border-emerald-600/35 flex flex-col items-center text-center gap-2.5">
            <svg
              viewBox="0 0 260 115"
              className="w-full max-w-[270px] h-auto"
              role="img"
              aria-label={copy.visualDoHeader}
            >
              {/* Clean Bottle Cap */}
              <rect x="26" y="42" width="58" height="32" rx="8" fill="#FEF3C7" stroke="#047857" strokeWidth="2.5" />
              <circle cx="48" cy="58" r="5" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
              <circle cx="62" cy="58" r="5" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
              <text x="55" y="94" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065F46">
                {copy.svgCap}
              </text>

              {/* Flow Arrow */}
              <line x1="94" y1="58" x2="142" y2="58" stroke="#059669" strokeWidth="3" strokeDasharray="5 3" />
              <polygon points="140,51 153,58 140,65" fill="#059669" />

              {/* Clean Tongue */}
              <path
                d="M164 46 Q192 34, 218 46 Q226 76, 191 80 Q158 76, 164 46 Z"
                fill="#FDA4AF"
                stroke="#BE123C"
                strokeWidth="2"
              />
              <circle cx="185" cy="58" r="4.5" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
              <circle cx="198" cy="60" r="4.5" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
              <text x="191" y="98" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065F46">
                {copy.svgTongue}
              </text>

              {/* Check Badge */}
              <circle cx="240" cy="20" r="12" fill="#059669" />
              <path
                d="M234 20 L238.5 24.5 L246 16"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="flex items-center gap-1.5 text-sm font-bold text-emerald-900 dark:text-emerald-200">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700 dark:text-emerald-300" />
              <span>{copy.visualDoHeader}</span>
            </div>
            <p className="text-xs text-[var(--text-muted)]">{copy.visualDoSub}</p>
          </div>

          {/* DON'T: Touching with Fingers / Onion-Coffee within 15 mins */}
          <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/35 flex flex-col items-center text-center gap-2.5">
            <svg
              viewBox="0 0 260 115"
              className="w-full max-w-[270px] h-auto"
              role="img"
              aria-label={copy.visualDontHeader}
            >
              {/* Bare Hand Icon + Cross */}
              <rect x="28" y="34" width="52" height="44" rx="12" fill="#FFE4E6" stroke="#BE123C" strokeWidth="2.2" />
              <circle cx="46" cy="56" r="5" fill="#FFFFFF" stroke="#BE123C" strokeWidth="1.5" />
              <circle cx="62" cy="56" r="5" fill="#FFFFFF" stroke="#BE123C" strokeWidth="1.5" />
              <line x1="34" y1="72" x2="74" y2="40" stroke="#E11D48" strokeWidth="3" strokeLinecap="round" />
              <text x="54" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="#9F1239">
                {copy.svgFingers}
              </text>

              {/* 15 Min Clock + Onion/Cup Icon */}
              <circle cx="176" cy="56" r="24" fill="#FFE4E6" stroke="#BE123C" strokeWidth="2.2" />
              <line x1="176" y1="56" x2="176" y2="42" stroke="#9F1239" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="176" y1="56" x2="188" y2="56" stroke="#9F1239" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="158" y1="74" x2="196" y2="38" stroke="#E11D48" strokeWidth="3" strokeLinecap="round" />
              <text x="176" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="#9F1239">
                {copy.svgTimer15}
              </text>

              {/* Cross Badge */}
              <circle cx="240" cy="20" r="12" fill="#E11D48" />
              <path
                d="M235 15 L245 25 M245 15 L235 25"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            <div className="flex items-center gap-1.5 text-sm font-bold text-rose-900 dark:text-rose-200">
              <XCircle className="w-4 h-4 shrink-0 text-rose-700 dark:text-rose-300" />
              <span>{copy.visualDontHeader}</span>
            </div>
            <p className="text-xs text-[var(--text-muted)]">{copy.visualDontSub}</p>
          </div>
        </div>
      </section>

      {/* Bottom Chapter Navigation: Previous Chapter 01 <-> Next Chapter 03 (12 Tissue Salts) */}
      <footer className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={() => {
            onSelectChapter(1);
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
            onSelectChapter(3);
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
