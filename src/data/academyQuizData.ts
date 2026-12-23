import { LocalizedString } from '../types';

export interface AcademyQuizQuestion {
  id: number;
  chapter: 1 | 2 | 3 | 4 | 5 | 6;
  question: LocalizedString;
  options: {
    en: [string, string, string, string];
    hi: [string, string, string, string];
    pa: [string, string, string, string];
  };
  correctIndex: 0 | 1 | 2 | 3;
  explanation: LocalizedString;
}

export const ACADEMY_QUIZ_QUESTIONS: AcademyQuizQuestion[] = [
  // ==========================================
  // CHAPTER 01: BIOCHEMIC SYSTEM (Q1 - Q8)
  // ==========================================
  {
    id: 1,
    chapter: 1,
    question: {
      en: 'Who discovered the Biochemic System of Medicine in 1873?',
      hi: '१८७३ में बायोकेमिक चिकित्सा पद्धति की खोज किसने की थी?',
      pa: '੧੮੭੩ ਵਿੱਚ ਬਾਇਓਕੈਮਿਕ ਚਿਕਿਤਸਾ ਪ੍ਰਣਾਲੀ ਦੀ ਖੋਜ ਕਿਸਨੇ ਕੀਤੀ ਸੀ?',
    },
    options: {
      en: [
        'Dr. Samuel Hahnemann',
        'Dr. Wilhelm Heinrich Schüssler',
        'Dr. Kurt Hickethier',
        'Dr. Edward Bach',
      ],
      hi: [
        'डॉ. सैमुअल हैनिमैन',
        'डॉ. विल्हेम हेनरिक शूस्लर',
        'डॉ. कर्ट हिकथियर',
        'डॉ. एडवर्ड बाख',
      ],
      pa: [
        'ਡਾ. ਸੈਮੂਅਲ ਹੈਨੀਮੈਨ',
        'ਡਾ. ਵਿਲਹੈਮ ਹੇਨਰਿਕ ਸ਼ੂਸਲਰ',
        'ਡਾ. ਕਰਟ ਹਿਕਥੀਅਰ',
        'ਡਾ. ਐਡਵਰਡ ਬਾਖ',
      ],
    },
    correctIndex: 1,
    explanation: {
      en: 'German physician Dr. Wilhelm Heinrich Schüssler introduced the 12 Tissue Salt Biochemic System in 1873.',
      hi: 'जर्मन चिकित्सक डॉ. विल्हेम हेनरिक शूस्लर ने १८७३ में १२ ऊतक लवणों की बायोकेमिक चिकित्सा पद्धति की खोज की थी।',
      pa: 'ਜਰਮਨ ਡਾਕਟਰ ਵਿਲਹੈਮ ਹੇਨਰਿਕ ਸ਼ੂਸਲਰ ਨੇ ੧੮੭੩ ਵਿੱਚ ੧੨ ਟਿਸ਼ੂ ਲੂਣਾਂ ਦੀ ਬਾਇਓਕੈਮਿਕ ਪ੍ਰਣਾਲੀ ਦੀ ਖੋਜ ਕੀਤੀ ਸੀ।',
    },
  },
  {
    id: 2,
    chapter: 1,
    question: {
      en: 'What does the word "Biochemic" literally mean?',
      hi: '"बायोकेमिक" शब्द का शाब्दिक अर्थ क्या है?',
      pa: '"ਬਾਇਓਕੈਮਿਕ" ਸ਼ਬਦ ਦਾ ਸ਼ਾਬਦਿਕ ਅਰਥ ਕੀ ਹੈ?',
    },
    options: {
      en: [
        'Herbs and Roots',
        'Life and Mineral Elements',
        'Surgery and Radiation',
        'Water and Fasting',
      ],
      hi: [
        'जड़ी-बूटियां और मूल',
        'जीवन और खनिज तत्व',
        'शल्य चिकित्सा और विकिरण',
        'जल और उपवास',
      ],
      pa: [
        'ਜੜ੍ਹੀ-ਬੂਟੀਆਂ ਅਤੇ ਮੂਲ',
        'ਜੀਵਨ ਅਤੇ ਖਣਿਜ ਤੱਤ',
        'ਸਰਜਰੀ ਅਤੇ ਕਿਰਨਾਂ',
        'ਪਾਣੀ ਅਤੇ ਵਰਤ',
      ],
    },
    correctIndex: 1,
    explanation: {
      en: '"Bio" means life and "Chemic" refers to natural mineral chemistry inside living human cells.',
      hi: '"बायो" का अर्थ जीवन और "केमिक" का अर्थ जीवित कोशिकाओं के भीतर मौजूद प्राकृतिक खनिज रसायन है।',
      pa: '"ਬਾਇਓ" ਦਾ ਅਰਥ ਜੀਵਨ ਅਤੇ "ਕੈਮਿਕ" ਦਾ ਅਰਥ ਜੀਵਤ ਸੈੱਲਾਂ ਦੇ ਅੰਦਰ ਕੁਦਰਤੀ ਖਣਿਜ ਰਸਾਇਣ ਹੈ।',
    },
  },
  {
    id: 3,
    chapter: 1,
    question: {
      en: 'How many essential inorganic tissue salts did Dr. Schüssler identify in human body ash?',
      hi: 'डॉ. शूस्लर ने मानव शरीर की भस्म में कितने आवश्यक अकार्बनिक ऊतक लवण खोजे थे?',
      pa: 'ਡਾ. ਸ਼ੂਸਲਰ ਨੇ ਮਨੁੱਖੀ ਸਰੀਰ ਦੀ ਰਾਖ ਵਿੱਚ ਕਿੰਨੇ ਜ਼ਰੂਰੀ ਅਕਾਰਬਨਿਕ ਟਿਸ਼ੂ ਲੂਣ ਪਛਾਣੇ ਸਨ?',
    },
    options: {
      en: ['6 Tissue Salts', '12 Tissue Salts', '24 Tissue Salts', '36 Tissue Salts'],
      hi: ['६ ऊतक लवण', '१२ ऊतक लवण', '२४ ऊतक लवण', '३६ ऊतक लवण'],
      pa: ['੬ ਟਿਸ਼ੂ ਲੂਣ', '੧੨ ਟਿਸ਼ੂ ਲੂਣ', '੨੪ ਟਿਸ਼ੂ ਲੂਣ', '੩੬ ਟਿਸ਼ੂ ਲੂਣ'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Every human cell requires a balanced supply of 12 fundamental inorganic mineral tissue salts.',
      hi: 'मानव शरीर की प्रत्येक कोशिका के स्वस्थ संचालन के लिए १२ मूलभूत अकार्बनिक ऊतक लवण आवश्यक होते हैं।',
      pa: 'ਮਨੁੱਖੀ ਸਰੀਰ ਦੇ ਹਰ ਸੈੱਲ ਦੀ ਸਿਹਤ ਲਈ ੧੨ ਬੁਨਿਆਦੀ ਅਕਾਰਬਨਿਕ ਟਿਸ਼ੂ ਲੂਣ ਜ਼ਰੂਰੀ ਹੁੰਦੇ ਹਨ।',
    },
  },
  {
    id: 4,
    chapter: 1,
    question: {
      en: 'According to the Biochemic Law of Deficiency, what is the root cause of disease?',
      hi: 'बायोकेमिक "कमी के सिद्धांत" के अनुसार रोग का मूल कारण क्या है?',
      pa: 'ਬਾਇਓਕੈਮਿਕ "ਘਾਟ ਦੇ ਸਿਧਾਂਤ" ਅਨੁਸਾਰ ਬਿਮਾਰੀ ਦਾ ਮੂਲ ਕਾਰਨ ਕੀ ਹੁੰਦਾ ਹੈ?',
    },
    options: {
      en: [
        'Deficiency of one or more mineral salts inside cells',
        'Drinking cold water only',
        'Lack of sleep for one night',
        'Excess sunlight exposure',
      ],
      hi: [
        'कोशिकाओं में एक या अधिक खनिज लवणों की कमी',
        'केवल ठंडा पानी पीना',
        'एक रात नींद न आना',
        'अधिक धूप में बैठना',
      ],
      pa: [
        'ਸੈੱਲਾਂ ਵਿੱਚ ਇੱਕ ਜਾਂ ਵੱਧ ਖਣਿਜ ਲੂਣਾਂ ਦੀ ਘਾਟ',
        'ਸਿਰਫ਼ ਠੰਢਾ ਪਾਣੀ ਪੀਣਾ',
        'ਇੱਕ ਰਾਤ ਨੀਂਦ ਨਾ ਆਉਣਾ',
        'ਜ਼ਿਆਦਾ ਧੁੱਪ ਵਿੱਚ ਬੈਠਣਾ',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'Health equals cellular mineral balance; disease develops when one or more of the 12 salts fall deficient in living tissues.',
      hi: 'कोशिकीय खनिज संतुलन ही स्वास्थ्य है; किसी एक या अधिक लवण की कमी होने पर कोशिकाएं दुर्बल होकर रोग उत्पन्न करती हैं।',
      pa: 'ਸੈੱਲਾਂ ਵਿੱਚ ਖਣਿਜ ਸੰਤੁਲਨ ਹੀ ਸਿਹਤ ਹੈ; ਜਦੋਂ ਕਿਸੇ ਲੂਣ ਦੀ ਘਾਟ ਆਉਂਦੀ ਹੈ ਤਾਂ ਬਿਮਾਰੀ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ।',
    },
  },
  {
    id: 5,
    chapter: 1,
    question: {
      en: 'Where do potentized Biochemic tablets primarily get absorbed after melting on the tongue?',
      hi: 'जीभ पर घुलने के बाद सूक्ष्मीकृत बायोकेमिक गोलियां मुख्य रूप से कहाँ अवशोषित होती हैं?',
      pa: 'ਜੀਭ ਉੱਤੇ ਘੁਲਣ ਤੋਂ ਬਾਅਦ ਸੂਖਮ ਬਾਇਓਕੈਮਿਕ ਗੋਲੀਆਂ ਮੁੱਖ ਤੌਰ ਤੇ ਕਿੱਥੇ ਜਜ਼ਬ ਹੁੰਦੀਆਂ ਹਨ?',
    },
    options: {
      en: [
        'Only in the colon after 6 hours',
        'Directly through mouth mucosa into the bloodstream and cells',
        'Through the skin pores only',
        'Inside the gallbladder',
      ],
      hi: [
        'केवल ६ घंटे बाद बड़ी आंत में',
        'मुख की श्लेष्मा झिल्ली से सीधे रक्त व कोशिकाओं में',
        'केवल त्वचा के रोमछिद्रों द्वारा',
        'केवल पित्ताशय के भीतर',
      ],
      pa: [
        'ਸਿਰਫ਼ ੬ ਘੰਟੇ ਬਾਅਦ ਵੱਡੀ ਅੰਤੜੀ ਵਿੱਚ',
        'ਮੂੰਹ ਦੀ ਝਿੱਲੀ ਰਾਹੀਂ ਸਿੱਧਾ ਲਹੂ ਅਤੇ ਸੈੱਲਾਂ ਵਿੱਚ',
        'ਸਿਰਫ਼ ਚਮੜੀ ਦੇ ਮੁਸਾਮਾਂ ਰਾਹੀਂ',
        'ਸਿਰਫ਼ ਪਿੱਤੇ ਦੇ ਅੰਦਰ',
      ],
    },
    correctIndex: 1,
    explanation: {
      en: 'Micro-triturated Biochemic minerals dissolve on the tongue and enter capillary blood vessels directly, bypassing heavy stomach digestion.',
      hi: 'सूक्ष्म रूप से घोंटे गए खनिज जीभ पर घुलकर सीधे रक्त केशिकाओं द्वारा कोशिकाओं तक पहुंचते हैं।',
      pa: 'ਸੂਖਮ ਕੀਤੇ ਖਣਿਜ ਜੀਭ ਉੱਤੇ ਘੁਲ ਕੇ ਸਿੱਧਾ ਲਹੂ ਨਾੜੀਆਂ ਰਾਹੀਂ ਸੈੱਲਾਂ ਤੱਕ ਪਹੁੰਚਦੇ ਹਨ।',
    },
  },
  {
    id: 6,
    chapter: 1,
    question: {
      en: 'How does the Biochemic System differ fundamentally from classical Homeopathy?',
      hi: 'बायोकेमिक चिकित्सा पद्धति होम्योपैथी से मूल रूप से किस प्रकार भिन्न है?',
      pa: 'ਬਾਇਓਕੈਮਿਕ ਪ੍ਰਣਾਲੀ ਹੋਮਿਓਪੈਥੀ ਨਾਲੋਂ ਬੁਨਿਆਦੀ ਤੌਰ ਤੇ ਕਿਵੇਂ ਵੱਖਰੀ ਹੈ?',
    },
    options: {
      en: [
        'Biochemic uses 12 natural cell nutrients to refill deficiencies rather than the "like cures like" law',
        'Biochemic only uses bitter liquid tinctures',
        'Biochemic requires surgical injections',
        'Biochemic uses 500 plant extracts',
      ],
      hi: [
        'बायोकेमिक "समान से समान" नियम के बजाय शरीर के १२ प्राकृतिक पोषक लवणों की कमी पूरी करती है',
        'बायोकेमिक केवल कड़वे तरल अर्क उपयोग करती है',
        'बायोकेमिक में शल्य सुइयों की आवश्यकता होती है',
        'बायोकेमिक ५०० वनस्पतियों पर आधारित है',
      ],
      pa: [
        'ਬਾਇਓਕੈਮਿਕ "ਸਮਾਨ ਨਾਲ ਸਮਾਨ" ਸਿਧਾਂਤ ਦੀ ਬਜਾਏ ਸਰੀਰ ਦੇ ੧੨ ਕੁਦਰਤੀ ਖਣਿਜਾਂ ਦੀ ਘਾਟ ਪੂਰੀ ਕਰਦੀ ਹੈ',
        'ਬਾਇਓਕੈਮਿਕ ਸਿਰਫ਼ ਕੌੜੇ ਤਰਲ ਅਰਕ ਵਰਤਦੀ ਹੈ',
        'ਬਾਇਓਕੈਮਿਕ ਵਿੱਚ ਟੀਕਿਆਂ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ',
        'ਬਾਇਓਕੈਮਿਕ ੫੦੦ ਬੂਟੀਆਂ ਤੇ ਆਧਾਰਿਤ ਹੈ',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'Homeopathy applies the Law of Similars using plant, animal, and mineral toxins/substances, whereas Biochemistry strictly replenishes 12 physiological cell salts.',
      hi: 'होम्योपैथी "समान से समान की चिकित्सा" पर चलती है, जबकि बायोकेमिक केवल शरीर के १२ आवश्यक खनिज लवणों की पूर्ति करती है।',
      pa: 'ਹੋਮਿਓਪੈਥੀ "ਸਮਾਨ ਨਾਲ ਸਮਾਨ" ਨਿਯਮ ਤੇ ਚੱਲਦੀ ਹੈ, ਜਦਕਿ ਬਾਇਓਕੈਮਿਕ ਸਿਰਫ਼ ਸਰੀਰ ਦੇ ੧੨ ਖਣਿਜ ਲੂਣਾਂ ਦੀ ਘਾਟ ਪੂਰੀ ਕਰਦੀ ਹੈ।',
    },
  },
  {
    id: 7,
    chapter: 1,
    question: {
      en: 'Why can Biochemic medicines not simply be replaced by eating crude chalk or iron powder?',
      hi: 'बायोकेमिक औषधियों के स्थान पर सामान्य मोटा चूना या लोह चूर्ण क्यों नहीं लिया जा सकता?',
      pa: 'ਬਾਇਓਕੈਮਿਕ ਦਵਾਈਆਂ ਦੀ ਥਾਂ ਆਮ ਮੋਟਾ ਚੂਨਾ ਜਾਂ ਲੋਹੇ ਦਾ ਚੂਰਨ ਕਿਉਂ ਨਹੀਂ ਖਾਧਾ ਜਾ ਸਕਦਾ?',
    },
    options: {
      en: [
        'Crude minerals are too large to pass through microscopic cell walls',
        'Crude minerals dissolve too fast in air',
        'Crude minerals taste sweet',
        'Cells only accept hot food',
      ],
      hi: [
        'स्थूल (मोटे) खनिज कण सूक्ष्म कोशिका भित्ति से पार नहीं जा सकते',
        'मोटे खनिज हवा में तुरंत उड़ जाते हैं',
        'स्थूल खनिजों का स्वाद मीठा होता है',
        'कोशिकाएं केवल गर्म भोजन ही लेती हैं',
      ],
      pa: [
        'ਮੋਟੇ ਖਣਿਜ ਕਣ ਸੂਖਮ ਸੈੱਲ ਦੀ ਕੰਧ ਦੇ ਪਾਰ ਨਹੀਂ ਜਾ ਸਕਦੇ',
        'ਮੋਟੇ ਖਣਿਜ ਹਵਾ ਵਿੱਚ ਉੱਡ ਜਾਂਦੇ ਹਨ',
        'ਮੋਟੇ ਖਣਿਜਾਂ ਦਾ ਸੁਆਦ ਮਿੱਠਾ ਹੁੰਦਾ ਹੈ',
        'ਸੈੱਲ ਸਿਰਫ਼ ਗਰਮ ਭੋਜਨ ਹੀ ਲੈਂਦੇ ਹਨ',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'Only micro-potentized (triturated) mineral molecules are fine enough to penetrate cellular membranes and rebuild tissue.',
      hi: 'केवल दूध-शर्करा के साथ घोंटे गए सूक्ष्म कण ही इतने महीन होते हैं कि वे कोशिका झिल्ली के भीतर प्रवेश कर सकें।',
      pa: 'ਸਿਰਫ਼ ਦੁੱਧ-ਸ਼ੱਕਰ ਨਾਲ ਘੋਟੇ ਗਏ ਸੂਖਮ ਕਣ ਹੀ ਇੰਨੇ ਬਰੀਕ ਹੁੰਦੇ ਹਨ ਕਿ ਸੈੱਲ ਝਿੱਲੀ ਦੇ ਅੰਦਰ ਜਾ ਸਕਣ।',
    },
  },
  {
    id: 8,
    chapter: 1,
    question: {
      en: 'In what city in Germany did Dr. Schüssler publish his foundational Biochemic work?',
      hi: 'जर्मनी के किस नगर में डॉ. शूस्लर ने अपनी बायोकेमिक खोज प्रकाशित की थी?',
      pa: 'ਜਰਮਨੀ ਦੇ ਕਿਸ ਸ਼ਹਿਰ ਵਿੱਚ ਡਾ. ਸ਼ੂਸਲਰ ਨੇ ਆਪਣੀ ਬਾਇਓਕੈਮਿਕ ਖੋਜ ਪ੍ਰਕਾਸ਼ਿਤ ਕੀਤੀ ਸੀ?',
    },
    options: {
      en: ['Munich', 'Oldenburg', 'Hamburg', 'Frankfurt'],
      hi: ['म्यूनिख', 'ओल्डेनबर्ग', 'हैम्बर्ग', 'फ्रैंकफर्ट'],
      pa: ['ਮਿਊਨਿਖ', 'ਓਲਡਨਬਰਗ', 'ਹੈਮਬਰਗ', 'ਫਰੈਂਕਫਰਟ'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Dr. Schüssler practiced and published "An Abridged Therapy" (Biochemic Medicine) in Oldenburg, Germany.',
      hi: 'डॉ. शूस्लर ने जर्मनी के ओल्डेनबर्ग नगर में अभ्यास करते हुए यह पद्धति विश्व को दी थी।',
      pa: 'ਡਾ. ਸ਼ੂਸਲਰ ਨੇ ਜਰਮਨੀ ਦੇ ਓਲਡਨਬਰਗ ਸ਼ਹਿਰ ਵਿੱਚ ਅਭਿਆਸ ਕਰਦਿਆਂ ਇਹ ਪ੍ਰਣਾਲੀ ਦੁਨੀਆ ਨੂੰ ਦਿੱਤੀ ਸੀ।',
    },
  },

  // ==========================================
  // CHAPTER 02: POTENCY, DOSAGE & PRECAUTIONS (Q9 - Q16)
  // ==========================================
  {
    id: 9,
    chapter: 2,
    question: {
      en: 'What dilution ratio does the Biochemic Decimal ("X") potency scale use during trituration?',
      hi: 'बायोकेमिक की दशमलव ("X") पोटेंसी घोटाई में कौन-सा अनुपात प्रयोग किया जाता है?',
      pa: 'ਬਾਇਓਕੈਮਿਕ ਦੀ ਦਸ਼ਮਲਵ ("X") ਪੋਟੈਂਸੀ ਘੋਟਾਈ ਵਿੱਚ ਕਿਹੜਾ ਅਨੁਪਾਤ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?',
    },
    options: {
      en: ['1 : 9 ratio', '1 : 99 ratio', '1 : 500 ratio', '1 : 1 ratio'],
      hi: ['१ : ९ अनुपात', '१ : ९९ अनुपात', '१ : ५०० अनुपात', '१ : १ अनुपात'],
      pa: ['੧ : ੯ ਅਨੁਪਾਤ', '੧ : ੯੯ ਅਨੁਪਾਤ', '੧ : ੫੦੦ ਅਨੁਪਾਤ', '੧ : ੧ ਅਨੁਪਾਤ'],
    },
    correctIndex: 0,
    explanation: {
      en: 'The Decimal "X" scale triturates 1 part pure mineral salt with 9 parts sugar of milk (1:9) at every step.',
      hi: 'दशमलव "X" पैमाने में प्रत्येक चरण पर १ भाग शुद्ध खनिज लवण को ९ भाग दुग्ध-शर्करा (१:९) के साथ घोंटा जाता है।',
      pa: 'ਦਸ਼ਮਲਵ "X" ਪੈਮਾਨੇ ਵਿੱਚ ਹਰ ਪੜਾਅ ਤੇ ੧ ਹਿੱਸਾ ਸ਼ੁੱਧ ਖਣਿਜ ਨੂੰ ੯ ਹਿੱਸੇ ਦੁੱਧ-ਸ਼ੱਕਰ (੧:੯) ਨਾਲ ਘੋਟਿਆ ਜਾਂਦਾ ਹੈ।',
    },
  },
  {
    id: 10,
    chapter: 2,
    question: {
      en: 'Which potency is the universal standard for everyday physical and acute Biochemic ailments?',
      hi: 'दैनिक शारीरिक और सामान्य रोगों के लिए सबसे मानक व प्रचलित बायोकेमिक पोटेंसी कौन-सी है?',
      pa: 'ਰੋਜ਼ਾਨਾ ਸਰੀਰਕ ਅਤੇ ਆਮ ਬਿਮਾਰੀਆਂ ਲਈ ਸਭ ਤੋਂ ਮਿਆਰੀ ਬਾਇਓਕੈਮਿਕ ਪੋਟੈਂਸੀ ਕਿਹੜੀ ਹੈ?',
    },
    options: {
      en: ['6X potency', '200C potency', '1M potency', 'Mother tincture'],
      hi: ['6X पोटेंसी', '200C पोटेंसी', '1M पोटेंसी', 'मूल अर्क'],
      pa: ['6X ਪੋਟੈਂਸੀ', '200C ਪੋਟੈਂਸੀ', '1M ਪੋਟੈਂਸੀ', 'ਮੂਲ ਅਰਕ'],
    },
    correctIndex: 0,
    explanation: {
      en: '6X is the primary everyday Biochemic potency for general tissue repair and acute care; 12X suits chronic issues and 30X supports nerves/mind.',
      hi: '6X दैनिक व सामान्य शारीरिक उपचार की सर्वोत्तम शक्ति है; जीर्ण रोगों में 12X तथा मानसिक/स्नायु रोगों में 30X उपयोगी होती है।',
      pa: '6X ਰੋਜ਼ਾਨਾ ਅਤੇ ਸਧਾਰਨ ਸਰੀਰਕ ਇਲਾਜ ਲਈ ਮਿਆਰੀ ਤਾਕਤ ਹੈ; ਪੁਰਾਣੇ ਰੋਗਾਂ ਵਿੱਚ 12X ਅਤੇ ਨਸਾਂ ਲਈ 30X ਵਰਤੀ ਜਾਂਦੀ ਹੈ।',
    },
  },
  {
    id: 11,
    chapter: 2,
    question: {
      en: 'What is the standard adult dose for routine Biochemic tissue salt tablets?',
      hi: 'सामान्य अवस्था में वयस्कों के लिए बायोकेमिक गोलियों की मानक खुराक क्या है?',
      pa: 'ਆਮ ਹਾਲਤ ਵਿੱਚ ਬਾਲਗਾਂ ਲਈ ਬਾਇਓਕੈਮਿਕ ਗੋਲੀਆਂ ਦੀ ਮਿਆਰੀ ਖੁਰਾਕ ਕਿੰਨੀ ਹੁੰਦੀ ਹੈ?',
    },
    options: {
      en: [
        '4 tablets, 3 to 4 times daily',
        '15 tablets once a week',
        '1/2 tablet once a month',
        '10 tablets with every meal',
      ],
      hi: [
        '४ गोलियां, दिन में ३ से ४ बार',
        '१५ गोलियां सप्ताह में एक बार',
        'आधी गोली महीने में एक बार',
        'भोजन के साथ १० गोलियां',
      ],
      pa: [
        '੪ ਗੋਲੀਆਂ, ਦਿਨ ਵਿੱਚ ੩ ਤੋਂ ੪ ਵਾਰ',
        '੧੫ ਗੋਲੀਆਂ ਹਫ਼ਤੇ ਵਿੱਚ ਇੱਕ ਵਾਰ',
        'ਅੱਧੀ ਗੋਲੀ ਮਹੀਨੇ ਵਿੱਚ ਇੱਕ ਵਾਰ',
        'ਭੋਜਨ ਦੇ ਨਾਲ ੧੦ ਗੋਲੀਆਂ',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'Adults typically take 4 tablets 3–4 times a day, children take 2 tablets 3 times a day, and infants take 1–2 tablets dissolved in warm water.',
      hi: 'वयस्कों को ४ गोलियां दिन में ३–४ बार, बच्चों को २ गोलियां ३ बार तथा शिशुओं को १–२ गोलियां गुनगुने पानी में घोलकर दी जाती हैं।',
      pa: 'ਬਾਲਗਾਂ ਨੂੰ ੪ ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ ੩–੪ ਵਾਰ, ਬੱਚਿਆਂ ਨੂੰ ੨ ਗੋਲੀਆਂ ੩ ਵਾਰ ਅਤੇ ਛੋਟੇ ਬੱਚਿਆਂ ਨੂੰ ੧–੨ ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਦਿੱਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ।',
    },
  },
  {
    id: 12,
    chapter: 2,
    question: {
      en: 'How should Biochemic tablets be safely given to infants (0–2 years)?',
      hi: 'शिशुओं (०–२ वर्ष) को बायोकेमिक गोलियां सुरक्षित रूप से कैसे देनी चाहिए?',
      pa: 'ਛੋਟੇ ਬੱਚਿਆਂ (੦–੨ ਸਾਲ) ਨੂੰ ਬਾਇਓਕੈਮਿਕ ਗੋਲੀਆਂ ਸੁਰੱਖਿਅਤ ਢੰਗ ਨਾਲ ਕਿਵੇਂ ਦੇਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ?',
    },
    options: {
      en: [
        'Crush and dissolve 1–2 tablets in a clean spoon of lukewarm water',
        'Give 4 dry whole tablets to swallow',
        'Mix with black coffee',
        'Give only at midnight',
      ],
      hi: [
        '१–२ गोलियां साफ चम्मच में गुनगुने पानी में घोलकर पिलाएं',
        '४ सूखी साबुत गोलियां निगलने को दें',
        'काली कॉफी में मिलाकर दें',
        'केवल आधी रात को दें',
      ],
      pa: [
        '੧–੨ ਗੋਲੀਆਂ ਸਾਫ਼ ਚਮਚ ਵਿੱਚ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਪਿਲਾਓ',
        '੪ ਸੁੱਕੀਆਂ ਸਾਬਤ ਗੋਲੀਆਂ ਨਿਗਲਣ ਲਈ ਦਿਓ',
        'ਕਾਲੀ ਕੌਫੀ ਵਿੱਚ ਮਿਲਾ ਕੇ ਦਿਓ',
        'ਸਿਰਫ਼ ਅੱਧੀ ਰਾਤ ਨੂੰ ਦਿਓ',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'Always dissolve tablets completely in a clean spoon of lukewarm water for infants so there is zero choking risk.',
      hi: 'शिशुओं के लिए सदैव गोलियों को गुनगुने पानी में पूरी तरह घोलकर ही दें ताकि गले में अटकने का कोई जोखिम न रहे।',
      pa: 'ਛੋਟੇ ਬੱਚਿਆਂ ਨੂੰ ਹਮੇਸ਼ਾ ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਪੂਰੀ ਤਰ੍ਹਾਂ ਘੋਲ ਕੇ ਹੀ ਦਿਓ ਤਾਂ ਜੋ ਗਲੇ ਵਿੱਚ ਫਸਣ ਦਾ ਖ਼ਤਰਾ ਨਾ ਰਹੇ।',
    },
  },
  {
    id: 13,
    chapter: 2,
    question: {
      en: 'What is the hygienic method to take Biochemic tablets from the bottle?',
      hi: 'शीशी से बायोकेमिक गोलियां लेने की सही व स्वच्छ विधि क्या है?',
      pa: 'ਸ਼ੀਸ਼ੀ ਵਿੱਚੋਂ ਬਾਇਓਕੈਮਿਕ ਗੋਲੀਆਂ ਲੈਣ ਦਾ ਸਹੀ ਅਤੇ ਸਾਫ਼ ਤਰੀਕਾ ਕੀ ਹੈ?',
    },
    options: {
      en: [
        'Pick them out using wet fingers',
        'Pour into the bottle cap and drop directly onto the tongue without touching by hand',
        'Chew them together with lunch',
        'Store them loose in a trouser pocket',
      ],
      hi: [
        'गीली उंगलियों से बाहर निकालें',
        'शीशी के ढक्कन में निकालकर हाथ लगाए बिना सीधे जीभ पर डालें',
        'दोपहर के भोजन के साथ चबा लें',
        'जेब में खुली रख लें',
      ],
      pa: [
        'ਗਿੱਲੀਆਂ ਉਂਗਲਾਂ ਨਾਲ ਕੱਢੋ',
        'ਸ਼ੀਸ਼ੀ ਦੇ ਢੱਕਣ ਵਿੱਚ ਕੱਢ ਕੇ ਹੱਥ ਲਾਏ ਬਿਨਾਂ ਸਿੱਧਾ ਜੀਭ ਤੇ ਰੱਖੋ',
        'ਦੁਪਹਿਰ ਦੇ ਖਾਣੇ ਨਾਲ ਚੱਬ ਲਓ',
        'ਜੇਬ ਵਿੱਚ ਖੁੱਲ੍ਹੀਆਂ ਰੱਖ ਲਓ',
      ],
    },
    correctIndex: 1,
    explanation: {
      en: 'Touching tablets with bare fingers risks moisture and contamination; pour into the cap and drop onto a clean tongue to melt slowly.',
      hi: 'नंगे हाथों से छूने पर नमी व सूक्ष्म गुण प्रभावित हो सकते हैं; इसलिए गोलियां ढक्कन में लेकर सीधे जीभ पर डालें।',
      pa: 'ਨੰਗੇ ਹੱਥਾਂ ਨਾਲ ਛੂਹਣ ਤੇ ਨਮੀ ਨਾਲ ਅਸਰ ਘੱਟ ਹੋ ਸਕਦਾ ਹੈ; ਇਸ ਲਈ ਗੋਲੀਆਂ ਢੱਕਣ ਵਿੱਚ ਲੈ ਕੇ ਸਿੱਧਾ ਜੀਭ ਤੇ ਪਾਓ।',
    },
  },
  {
    id: 14,
    chapter: 2,
    question: {
      en: 'How long should the mouth stay free from food or strong drinks before and after taking Biochemic tablets?',
      hi: 'बायोकेमिक दवा लेने से पहले और बाद में खाने-पीने से कितने समय का अंतर रखना आवश्यक है?',
      pa: 'ਬਾਇਓਕੈਮਿਕ ਦਵਾਈ ਲੈਣ ਤੋਂ ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ ਵਿੱਚ ਖਾਣ-ਪੀਣ ਤੋਂ ਕਿੰਨੇ ਸਮੇਂ ਦਾ ਫ਼ਰਕ ਰੱਖਣਾ ਜ਼ਰੂਰੀ ਹੈ?',
    },
    options: {
      en: ['1 minute', '5 minutes', 'At least 15 minutes', '4 hours'],
      hi: ['१ मिनट', '५ मिनट', 'कम से कम १५ मिनट', '४ घंटे'],
      pa: ['੧ ਮਿੰਟ', '੫ ਮਿੰਟ', 'ਘੱਟੋ-ਘੱਟ ੧੫ ਮਿੰਟ', '੪ ਘੰਟੇ'],
    },
    correctIndex: 2,
    explanation: {
      en: 'A clean mouth with a strict 15-minute gap before and after eating/drinking ensures unobstructed mucosal absorption.',
      hi: 'दवा लेने के १५ मिनट पहले व १५ मिनट बाद तक कुछ न खाने-पीने से मुख की झिल्ली द्वारा पूरा अवशोषण होता है।',
      pa: 'ਦਵਾਈ ਲੈਣ ਤੋਂ ੧੫ ਮਿੰਟ ਪਹਿਲਾਂ ਅਤੇ ੧੫ ਮਿੰਟ ਬਾਅਦ ਤੱਕ ਕੁਝ ਨਾ ਖਾਣ-ਪੀਣ ਨਾਲ ਮੂੰਹ ਰਾਹੀਂ ਪੂਰਾ ਅਸਰ ਹੁੰਦਾ ਹੈ।',
    },
  },
  {
    id: 15,
    chapter: 2,
    question: {
      en: 'Which items should be strictly avoided close to Biochemic dosing because they interfere with absorption?',
      hi: 'दवा के आसपास किन तीव्र गंध वाली वस्तुओं से परहेज करना चाहिए?',
      pa: 'ਦਵਾਈ ਦੇ ਨੇੜੇ ਕਿਹੜੀਆਂ ਤੇਜ਼ ਗੰਧ ਵਾਲੀਆਂ ਚੀਜ਼ਾਂ ਤੋਂ ਪਰਹੇਜ਼ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ?',
    },
    options: {
      en: [
        'Plain lukewarm water',
        'Raw onion, garlic, coffee, tobacco, camphor, and strong mint',
        'Cooked rice and pulses',
        'Apple and banana',
      ],
      hi: [
        'सादा गुनगुना पानी',
        'कच्चा प्याज, लहसुन, कॉफी, तंबाकू, कपूर और तेज पुदीना',
        'पके चावल और दाल',
        'सेब और केला',
      ],
      pa: [
        'ਸਾਦਾ ਕੋਸਾ ਪਾਣੀ',
        'ਕੱਚਾ ਪਿਆਜ਼, ਲਸਣ, ਕੌਫੀ, ਤੰਬਾਕੂ, ਕਪੂਰ ਅਤੇ ਤੇਜ਼ ਪੁਦੀਨਾ',
        'ਪੱਕੇ ਚੌਲ ਅਤੇ ਦਾਲ',
        'ਸੇਬ ਅਤੇ ਕੇਲਾ',
      ],
    },
    correctIndex: 1,
    explanation: {
      en: 'Strong volatile aromas like coffee, camphor, mint, raw onion/garlic, and tobacco blunt delicate tongue-mucosal absorption.',
      hi: 'तेज गंध वाले पदार्थ जैसे कॉफी, कपूर, पुदीना, कच्चा प्याज-लहसुन और तंबाकू सूक्ष्म अवशोषण को बाधित करते हैं।',
      pa: 'ਤੇਜ਼ ਗੰਧ ਵਾਲੀਆਂ ਚੀਜ਼ਾਂ ਜਿਵੇਂ ਕੌਫੀ, ਕਪੂਰ, ਪੁਦੀਨਾ, ਕੱਚਾ ਪਿਆਜ਼-ਲਸਣ ਅਤੇ ਤੰਬਾਕੂ ਦਵਾਈ ਦੇ ਸੂਖਮ ਅਸਰ ਨੂੰ ਰੋਕਦੀਆਂ ਹਨ।',
    },
  },
  {
    id: 16,
    chapter: 2,
    question: {
      en: 'In sudden acute discomfort (e.g., fresh fever chill or spasm), how often may 6X tablets be repeated?',
      hi: 'आकस्मिक तीव्र कष्ट (जैसे अचानक बुखार की शुरुआत या ऐंठन) में 6X गोलियां कितनी देर में दोहराई जा सकती हैं?',
      pa: 'ਅਚਾਨਕ ਤੇਜ਼ ਤਕਲੀਫ਼ (ਜਿਵੇਂ ਬੁਖਾਰ ਦੀ ਸ਼ੁਰੂਆਤ ਜਾਂ ਮਰੋੜ) ਵਿੱਚ 6X ਗੋਲੀਆਂ ਕਿੰਨੀ ਦੇਰ ਬਾਅਦ ਦੁਹਰਾਈਆਂ ਜਾ ਸਕਦੀਆਂ ਹਨ?',
    },
    options: {
      en: [
        'Every 15 to 30 minutes until relief begins, then space out',
        'Once every 3 days',
        'Only once a week',
        'Only after surgery',
      ],
      hi: [
        'राहत शुरू होने तक हर १५–३० मिनट में, फिर अंतराल बढ़ाएं',
        'हर ३ दिन में एक बार',
        'सप्ताह में केवल एक बार',
        'केवल शल्य क्रिया के बाद',
      ],
      pa: [
        'ਰਾਹਤ ਮਿਲਣ ਤੱਕ ਹਰ ੧੫–੩੦ ਮਿੰਟ ਬਾਅਦ, ਫਿਰ ਸਮਾਂ ਵਧਾਓ',
        'ਹਰ ੩ ਦਿਨਾਂ ਵਿੱਚ ਇੱਕ ਵਾਰ',
        'ਹਫ਼ਤੇ ਵਿੱਚ ਸਿਰਫ਼ ਇੱਕ ਵਾਰ',
        'ਸਿਰਫ਼ ਸਰਜਰੀ ਤੋਂ ਬਾਅਦ',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'In acute flare-ups, 4 tablets every 15–30 minutes (or sipped in warm water) give quick cellular support, then reduce to 3–4 times daily.',
      hi: 'तीव्र स्थिति में हर १५–३० मिनट में ४ गोलियां ली जाती हैं और आराम मिलते ही खुराक की दूरी बढ़ा दी जाती है।',
      pa: 'ਤੇਜ਼ ਹਾਲਤ ਵਿੱਚ ਹਰ ੧੫–੩੦ ਮਿੰਟ ਬਾਅਦ ੪ ਗੋਲੀਆਂ ਲਈਆਂ ਜਾਂਦੀਆਂ ਹਨ ਅਤੇ ਆਰਾਮ ਆਉਣ ਤੇ ਸਮਾਂ ਵਧਾ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ।',
    },
  },

  // ==========================================
  // CHAPTER 03: ALL 12 TISSUE SALTS (Q17 - Q28)
  // ==========================================
  {
    id: 17,
    chapter: 3,
    question: {
      en: 'Which Tissue Salt restores elasticity to ligaments, veins, cracked heels, and tooth enamel?',
      hi: 'कौन-सा ऊतक लवण स्नायुबंधन, नसों, फटी एड़ियों और दांतों की ऊपरी परत की लोच को बहाल करता है?',
      pa: 'ਕਿਹੜਾ ਟਿਸ਼ੂ ਲੂਣ ਨਸਾਂ, ਫਟੀਆਂ ਅੱਡੀਆਂ ਅਤੇ ਦੰਦਾਂ ਦੀ ਉੱਪਰਲੀ ਪਰਤ ਦੀ ਲਚਕ ਨੂੰ ਬਹਾਲ ਕਰਦਾ ਹੈ?',
    },
    options: {
      en: ['Calcarea Fluorica', 'Natrum Phosphoricum', 'Kali Sulphuricum', 'Ferrum Phosphoricum'],
      hi: ['कल्केरिया फ्लोरिका', 'नेट्रम फॉस्फोरिकम', 'काली सल्फ्यूरिकम', 'फेरम फॉस्फोरिकम'],
      pa: ['ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ', 'ਨੇਟਰਮ ਫਾਸਫੋਰਿਕਮ', 'ਕਾਲੀ ਸਲਫਿਊਰਿਕਮ', 'ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Calcarea Fluorica is the chief elasticity salt for hard lumps, varicose veins, tooth enamel, and cracked skin.',
      hi: 'कल्केरिया फ्लोरिका ऊतकों की लोच, फटी एड़ियों, उभरी नसों, सख्त गांठों और दांतों की मजबूती का प्रमुख लवण है।',
      pa: 'ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ ਸਰੀਰ ਦੀ ਲਚਕ, ਫਟੀਆਂ ਅੱਡੀਆਂ, ਫੁੱਲੀਆਂ ਨਾੜੀਆਂ, ਸਖ਼ਤ ਗੰਢਾਂ ਅਤੇ ਦੰਦਾਂ ਦੀ ਮਜ਼ਬੂਤੀ ਦਾ ਮੁੱਖ ਲੂਣ ਹੈ।',
    },
  },
  {
    id: 18,
    chapter: 3,
    question: {
      en: 'Which salt is the primary cell-building tonic for child growth, teething, fracture healing, and anemia recovery?',
      hi: 'बच्चों के विकास, दांत निकलने, हड्डी जुड़ने और कमजोरी से उबरने के लिए मुख्य कोशिका-निर्माण लवण कौन-सा है?',
      pa: 'ਬੱਚਿਆਂ ਦੇ ਵਾਧੇ, ਦੰਦ ਨਿਕਲਣ, ਹੱਡੀ ਜੁੜਨ ਅਤੇ ਕਮਜ਼ੋਰੀ ਤੋਂ ਉੱਭਰਨ ਲਈ ਮੁੱਖ ਸੈੱਲ-ਨਿਰਮਾਣ ਲੂਣ ਕਿਹੜਾ ਹੈ?',
    },
    options: {
      en: ['Natrum Sulphuricum', 'Calcarea Phosphorica', 'Silicea', 'Kali Muriaticum'],
      hi: ['नेट्रम सल्फ्यूरिकम', 'कल्केरिया फॉस्फोरिका', 'सिलीशिया', 'काली म्यूरिएटिकम'],
      pa: ['ਨੇਟਰਮ ਸਲਫਿਊਰਿਕਮ', 'ਕੈਲਕੇਰੀਆ ਫਾਸਫੋਰਿਕਾ', 'ਸਿਲੀਸ਼ੀਆ', 'ਕਾਲੀ ਮਿਊਰੀਐਟਿਕਮ'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Calcarea Phosphorica builds new bone and blood cells, making it essential during childhood growth and convalescence.',
      hi: 'कल्केरिया फॉस्फोरिका नई हड्डी और रक्त कोशिकाओं का निर्माण करता है, इसलिए बच्चों के बढ़ने और स्वास्थ्य लाभ में प्रमुख है।',
      pa: 'ਕੈਲਕੇਰੀਆ ਫਾਸਫੋਰਿਕਾ ਨਵੀਆਂ ਹੱਡੀਆਂ ਅਤੇ ਲਹੂ ਦੇ ਸੈੱਲ ਬਣਾਉਂਦਾ ਹੈ, ਜੋ ਬੱਚਿਆਂ ਦੇ ਵਾਧੇ ਅਤੇ ਸਿਹਤ ਸੁਧਾਰ ਲਈ ਮੁੱਖ ਹੈ।',
    },
  },
  {
    id: 19,
    chapter: 3,
    question: {
      en: 'Which Tissue Salt acts as a blood purifier specifically when boils or acne discharge thick yellow pus?',
      hi: 'फोड़े-फुंसियों या मुहांसों से गाढ़ा पीला मवाद निकलने पर रक्त शुद्ध करने वाला प्रमुख लवण कौन-सा है?',
      pa: 'ਫੋੜੇ-ਫਿਨਸੀਆਂ ਜਾਂ ਕਿੱਲਾਂ ਵਿੱਚੋਂ ਗਾੜ੍ਹਾ ਪੀਲਾ ਰੇਸ਼ਾ ਨਿਕਲਣ ਤੇ ਲਹੂ ਸ਼ੁੱਧ ਕਰਨ ਵਾਲਾ ਮੁੱਖ ਲੂਣ ਕਿਹੜਾ ਹੈ?',
    },
    options: {
      en: ['Calcarea Sulphurica', 'Magnesia Phosphorica', 'Ferrum Phosphoricum', 'Kali Phosphoricum'],
      hi: ['कल्केरिया सल्फ्यूरिका', 'मैग्नीशिया फॉस्फोरिका', 'फेरम फॉस्फोरिकम', 'काली फॉस्फोरिकम'],
      pa: ['ਕੈਲਕੇਰੀਆ ਸਲਫਿਊਰਿਕਾ', 'ਮੈਗਨੀਸ਼ੀਆ ਫਾਸਫੋਰਿਕਾ', 'ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ', 'ਕਾਲੀ ਫਾਸਫੋਰਿਕਮ'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Calcarea Sulphurica clears stubborn suppuration with thick yellow pus and speeds slow-healing skin eruptions.',
      hi: 'कल्केरिया सल्फ्यूरिका गाढ़े पीले मवाद वाले फोड़े-फुंसियों और देर से भरने वाले घावों को भीतर से साफ करता है।',
      pa: 'ਕੈਲਕੇਰੀਆ ਸਲਫਿਊਰਿਕਾ ਗਾੜ੍ਹੇ ਪੀਲੇ ਰੇਸ਼ੇ ਵਾਲੇ ਫੋੜਿਆਂ ਅਤੇ ਦੇਰ ਨਾਲ ਭਰਨ ਵਾਲੇ ਜ਼ਖ਼ਮਾਂ ਨੂੰ ਅੰਦਰੋਂ ਸਾਫ਼ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    id: 20,
    chapter: 3,
    question: {
      en: 'Which salt is always the first choice for the FIRST stage of any acute inflammation, heat, redness, or early fever?',
      hi: 'किसी भी तीव्र सूजन, गर्मी, लालिमा या बुखार के "प्रथम चरण" की सर्वप्रथम औषधि कौन-सी है?',
      pa: 'ਕਿਸੇ ਵੀ ਤੇਜ਼ ਸੋਜ, ਗਰਮੀ, ਲਾਲੀ ਜਾਂ ਬੁਖਾਰ ਦੇ "ਪਹਿਲੇ ਪੜਾਅ" ਦੀ ਸਭ ਤੋਂ ਪਹਿਲੀ ਦਵਾਈ ਕਿਹੜੀ ਹੈ?',
    },
    options: {
      en: ['Ferrum Phosphoricum', 'Silicea', 'Calcarea Fluorica', 'Natrum Sulphuricum'],
      hi: ['फेरम फॉस्फोरिकम', 'सिलीशिया', 'कल्केरिया फ्लोरिका', 'नेट्रम सल्फ्यूरिकम'],
      pa: ['ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ', 'ਸਿਲੀਸ਼ੀਆ', 'ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ', 'ਨੇਟਰਮ ਸਲਫਿਊਰਿਕਮ'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Ferrum Phos carries oxygen to inflamed tissues and halts first-stage acute inflammation, redness, and minor fresh bleeding.',
      hi: 'फेरम फॉस ऊतकों में ऑक्सीजन पहुंचाता है और प्रथम चरण की सूजन, बुखार व ताजे रक्तस्राव को रोकता है।',
      pa: 'ਫੇਰਮ ਫਾਸ ਸੈੱਲਾਂ ਵਿੱਚ ਆਕਸੀਜਨ ਪਹੁੰਚਾਉਂਦਾ ਹੈ ਅਤੇ ਪਹਿਲੇ ਪੜਾਅ ਦੀ ਸੋਜ, ਬੁਖਾਰ ਤੇ ਤਾਜ਼ੇ ਖੂਨ ਵਗਣ ਨੂੰ ਰੋਕਦਾ ਹੈ।',
    },
  },
  {
    id: 21,
    chapter: 3,
    question: {
      en: 'Which Tissue Salt treats the SECOND stage of inflammation marked by thick white phlegm, swollen tonsils, and a white tongue?',
      hi: 'सूजन के दूसरे चरण—गाढ़े सफेद कफ, सूजे हुए टॉन्सिल और सफेद जीभ—में कौन-सा लवण दिया जाता है?',
      pa: 'ਸੋਜ ਦੇ ਦੂਜੇ ਪੜਾਅ—ਗਾੜ੍ਹੇ ਚਿੱਟੇ ਬਲਗਮ, ਸੁੱਜੇ ਟੌਂਸਿਲ ਅਤੇ ਚਿੱਟੀ ਜੀਭ—ਵਿੱਚ ਕਿਹੜਾ ਲੂਣ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ?',
    },
    options: {
      en: ['Kali Muriaticum', 'Natrum Muriaticum', 'Calcarea Phosphorica', 'Magnesia Phosphorica'],
      hi: ['काली म्यूरिएटिकम', 'नेट्रम म्यूरिएटिकम', 'कल्केरिया फॉस्फोरिका', 'मैग्नीशिया फॉस्फोरिका'],
      pa: ['ਕਾਲੀ ਮਿਊਰੀਐਟਿਕਮ', 'ਨੇਟਰਮ ਮਿਊਰੀਐਟਿਕਮ', 'ਕੈਲਕੇਰੀਆ ਫਾਸਫੋਰਿਕਾ', 'ਮੈਗਨੀਸ਼ੀਆ ਫਾਸਫੋਰਿਕਮ'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Kali Muriaticum dissolves fibrinous exudates and clears second-stage gland swelling, thick white mucus, and eustachian ear blockage.',
      hi: 'काली म्यूरिएटिकम द्वितीय चरण की ग्रंथि सूजन, गाढ़े सफेद कफ और कान बंद होने की समस्या को ठीक करता है।',
      pa: 'ਕाली ਮਿਊਰੀਐਟਿਕਮ ਦੂਜੇ ਪੜਾਅ ਦੀ ਗਿਲਟੀ ਸੋਜ, ਗਾੜ੍ਹੇ ਚਿੱਟੇ ਰੇਸ਼ੇ ਅਤੇ ਕੰਨ ਬੰਦ ਹੋਣ ਦੀ ਸਮੱਸਿਆ ਨੂੰ ਠੀਕ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    id: 22,
    chapter: 3,
    question: {
      en: 'Which salt is known as the supreme Brain & Nerve Nutrient for exam stress, anxiety, and mental exhaustion?',
      hi: 'परीक्षा के तनाव, चिंता और मानसिक थकान में "मस्तिष्क एवं स्नायु पोषक" के रूप में कौन-सा लवण प्रसिद्ध है?',
      pa: 'ਪ੍ਰੀਖਿਆ ਦੇ ਤਣਾਅ, ਚਿੰਤਾ ਅਤੇ ਦਿਮਾਗੀ ਥਕਾਵਟ ਵਿੱਚ "ਦਿਮਾਗ ਅਤੇ ਨਸਾਂ ਦੇ ਪੋਸ਼ਕ" ਵਜੋਂ ਕਿਹੜਾ ਲੂਣ ਪ੍ਰਸਿੱਧ ਹੈ?',
    },
    options: {
      en: ['Kali Phosphoricum', 'Calcarea Sulphurica', 'Natrum Phosphoricum', 'Silicea'],
      hi: ['काली फॉस्फोरिकम', 'कल्केरिया सल्फ्यूरिका', 'नेट्रम फॉस्फोरिकम', 'सिलीशिया'],
      pa: ['ਕਾਲੀ ਫਾਸਫੋਰਿਕਮ', 'ਕੈਲਕੇਰੀਆ ਸਲਫਿਊਰਿਕਾ', 'ਨੇਟਰਮ ਫਾਸਫੋਰਿਕਮ', 'ਸਿਲੀਸ਼ੀਆ'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Kali Phos nourishes tired gray brain matter and restores calm focus during nervous fatigue, insomnia, and burnout.',
      hi: 'काली फॉस थकी हुई नसों और मस्तिष्क को शक्ति देता है तथा अनिद्रा, घबराहट व मानसिक थकावट दूर करता है।',
      pa: 'ਕਾਲੀ ਫਾਸ ਥੱਕੀਆਂ ਨਸਾਂ ਅਤੇ ਦਿਮਾਗ ਨੂੰ ਤਾਕਤ ਦਿੰਦਾ ਹੈ ਅਤੇ ਨੀਂਦ ਦੀ ਕਮੀ, ਘਬਰਾਹਟ ਤੇ ਦਿਮਾਗੀ ਥਕਾਵਟ ਦੂਰ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    id: 23,
    chapter: 3,
    question: {
      en: 'Which salt suits the THIRD stage of inflammation with slimy yellow-greenish discharge, peeling skin, and worsening in a warm closed room?',
      hi: 'सूजन के तीसरे चरण—चिकने पीले-हरे स्राव, पपड़ीदार त्वचा और गर्म बंद कमरे में कष्ट बढ़ने—के लिए कौन-सा लवण है?',
      pa: 'ਸੋਜ ਦੇ ਤੀਜੇ ਪੜਾਅ—ਚਿਕਨੇ ਪੀਲੇ-ਹਰੇ ਰੇਸ਼ੇ, ਛਿੱਲਦੀ ਚਮੜੀ ਅਤੇ ਗਰਮ ਬੰਦ ਕਮਰੇ ਵਿੱਚ ਤਕਲੀਫ਼ ਵਧਣ—ਲਈ ਕਿਹੜਾ ਲੂਣ ਹੈ?',
    },
    options: {
      en: ['Kali Sulphuricum', 'Ferrum Phosphoricum', 'Calcarea Fluorica', 'Magnesia Phosphorica'],
      hi: ['काली सल्फ्यूरिकम', 'फेरम फॉस्फोरिकम', 'कल्केरिया फ्लोरिका', 'मैग्नीशिया फॉस्फोरिका'],
      pa: ['ਕਾਲੀ ਸਲਫਿਊਰਿਕਮ', 'ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ', 'ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ', 'ਮੈਗਨੀਸ਼ੀਆ ਫਾਸਫੋਰਿਕਮ'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Kali Sulph carries oxygen into skin and epithelium, clearing third-stage yellow-green discharges and evening warmth aggravations.',
      hi: 'काली सल्फ तीसरे चरण के पीले-हरे स्राव, रूसी/पपड़ीदार त्वचा और शाम को बंद कमरे में होने वाली घुटन को शांत करता है।',
      pa: 'ਕਾਲੀ ਸਲਫ ਤੀਜੇ ਪੜਾਅ ਦੇ ਪੀਲੇ-ਹਰੇ ਰੇਸ਼ੇ, ਸਿਕਰੀ ਅਤੇ ਸ਼ਾਮ ਨੂੰ ਗਰਮ ਬੰਦ ਕਮਰੇ ਵਿੱਚ ਵਧਣ ਵਾਲੀ ਤਕਲੀਫ਼ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    id: 24,
    chapter: 3,
    question: {
      en: 'Which Tissue Salt is famous as the "Natural Biochemic Painkiller & Anti-Spasmodic" better from warmth and pressure?',
      hi: '"प्राकृतिक बायोकेमिक दर्द निवारक एवं ऐंठन-रोधी" के रूप में प्रसिद्ध कौन-सा लवण सिकाई और दबाने से आराम देता है?',
      pa: '"ਕੁਦਰਤੀ ਬਾਇਓਕੈਮਿਕ ਦਰਦ ਨਿਵਾਰਕ ਅਤੇ ਮਰੋੜ-ਰੋਕੂ" ਵਜੋਂ ਪ੍ਰਸਿੱਧ ਕਿਹੜਾ ਲੂਣ ਸੇਕ ਅਤੇ ਦਬਾਉਣ ਨਾਲ ਆਰਾਮ ਦਿੰਦਾ ਹੈ?',
    },
    options: {
      en: ['Magnesia Phosphorica', 'Natrum Muriaticum', 'Kali Muriaticum', 'Calcarea Sulphurica'],
      hi: ['मैग्नीशिया फॉस्फोरिका', 'नेट्रम म्यूरिएटिकम', 'काली म्यूरिएटिकम', 'कल्केरिया सल्फ्यूरिका'],
      pa: ['ਮੈਗਨੀਸ਼ੀਆ ਫਾਸਫੋਰਿਕਾ', 'ਨੇਟਰਮ ਮਿਊਰੀਐਟਿਕਮ', 'ਕਾਲੀ ਮਿਊਰੀਐਟਿਕਮ', 'ਕੈਲਕੇਰੀਆ ਸਲਫਿਊਰਿਕਾ'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Magnesia Phos (especially dissolved in warm water) rapidly relaxes cramping, neuralgic, menstrual, and colicky spasms.',
      hi: 'मैग्नीशिया फॉस (विशेषतः गुनगुने पानी में घोलकर लेने पर) मांसपेशियों की ऐंठन, पेट मरोड़ और नसों के तेज दर्द को तुरंत शांत करता है।',
      pa: 'ਮੈਗਨੀਸ਼ੀਆ ਫਾਸ (ਖ਼ਾਸਕਰ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਲੈਣ ਤੇ) ਮਾਸਪੇਸ਼ੀਆਂ ਦੇ ਮਰੋੜ, ਪੇਟ ਦਰਦ ਅਤੇ ਨਸਾਂ ਦੀ ਪੀੜ ਨੂੰ ਤੁਰੰਤ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    id: 25,
    chapter: 3,
    question: {
      en: 'Which Tissue Salt regulates cell hydration—helping both excessive watery cold discharges and extreme dryness/constipation?',
      hi: 'कोशिकाओं के जल संतुलन को नियंत्रित कर अत्यधिक पानी जैसे जुकाम और सूखेपन/कब्ज दोनों को ठीक करने वाला लवण कौन-सा है?',
      pa: 'ਸੈੱਲਾਂ ਦੇ ਪਾਣੀ ਸੰਤੁਲਨ ਨੂੰ ਠੀਕ ਕਰਕੇ ਪਾਣੀ ਵਰਗੇ ਜ਼ੁਕਾਮ ਅਤੇ ਖੁਸ਼ਕੀ/ਕਬਜ਼ ਦੋਵਾਂ ਨੂੰ ਠੀਕ ਕਰਨ ਵਾਲਾ ਲੂਣ ਕਿਹੜਾ ਹੈ?',
    },
    options: {
      en: ['Natrum Muriaticum', 'Kali Phosphoricum', 'Ferrum Phosphoricum', 'Calcarea Fluorica'],
      hi: ['नेट्रम म्यूरिएटिकम', 'काली फॉस्फोरिकम', 'फेरम फॉस्फोरिकम', 'कल्केरिया फ्लोरिका'],
      pa: ['ਨੇਟਰਮ ਮਿਊਰੀਐਟਿਕਮ', 'ਕਾਲੀ ਫਾਸਫੋਰਿਕਮ', 'ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ', 'ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Natrum Muriaticum is the water-distribution master salt for watery sneezing, dry cracked lips, sun headaches, and dry hard stools.',
      hi: 'नेट्रम म्यूरिएटिकम जल वितरण का प्रमुख लवण है, जो पानी जैसे जुकाम, सूखे फटे होंठ व धूप के सिरदर्द में उपयोगी है।',
      pa: 'ਨੇਟਰਮ ਮਿਊਰੀਐਟਿਕਮ ਪਾਣੀ ਦੇ ਸੰਤੁਲਨ ਦਾ ਮੁੱਖ ਲੂਣ ਹੈ, ਜੋ ਪਾਣੀ ਵਰਗੀਆਂ ਛਿੱਕਾਂ, ਸੁੱਕੇ ਬੁੱਲ੍ਹਾਂ ਤੇ ਧੁੱਪ ਦੇ ਸਿਰਦਰਦ ਵਿੱਚ ਲਾਭਕਾਰੀ ਹੈ।',
    },
  },
  {
    id: 26,
    chapter: 3,
    question: {
      en: 'Which salt is the natural Acid Neutralizer for heartburn, sour belching, indigestion after rich meals, and uric acid?',
      hi: 'सीने की जलन, खट्टी डकारों, भारी भोजन के बाद अपच और यूरिक अम्ल को संतुलित करने वाला लवण कौन-सा है?',
      pa: 'ਛਾਤੀ ਦੀ ਜਲਣ, ਖੱਟੇ ਡਕਾਰ, ਭਾਰੀ ਭੋਜਨ ਤੋਂ ਬਾਅਦ ਬਦਹਜ਼ਮੀ ਅਤੇ ਯੂਰਿਕ ਤੇਜ਼ਾਬ ਨੂੰ ਸ਼ਾਂਤ ਕਰਨ ਵਾਲਾ ਲੂਣ ਕਿਹੜਾ ਹੈ?',
    },
    options: {
      en: ['Natrum Phosphoricum', 'Silicea', 'Calcarea Phosphorica', 'Kali Muriaticum'],
      hi: ['नेट्रम फॉस्फोरिकम', 'सिलीशिया', 'कल्केरिया फॉस्फोरिका', 'काली म्यूरिएटिकम'],
      pa: ['ਨੇਟਰਮ ਫਾਸਫੋਰਿਕਮ', 'ਸਿਲੀਸ਼ੀਆ', 'ਕੈਲਕੇਰੀਆ ਫਾਸਫੋਰਿਕਾ', 'ਕਾਲੀ ਮਿਊਰੀਐਟਿਕਮ'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Natrum Phos breaks down excess lactic and uric acids, calming sour reflux, bloating, and gastric acidity.',
      hi: 'नेट्रम फॉस अतिरिक्त अम्ल को निष्क्रिय कर खट्टी डकार, पेट फूलने और अम्लता में शीघ्र राहत देता है।',
      pa: 'ਨੇਟਰਮ ਫਾਸ ਵਾਧੂ ਤੇਜ਼ਾਬ ਨੂੰ ਸੰਤੁਲਿਤ ਕਰਕੇ ਖੱਟੇ ਡਕਾਰ, ਗੈਸ ਅਤੇ ਤੇਜ਼ਾਬਪਣ ਵਿੱਚ ਤੁਰੰਤ ਰਾਹਤ ਦਿੰਦਾ ਹੈ।',
    },
  },
  {
    id: 27,
    chapter: 3,
    question: {
      en: 'Which Tissue Salt supports liver bile flow and relieves asthma/headaches that worsen in damp or rainy weather?',
      hi: 'यकृत व पित्त प्रवाह को सुधारने तथा नमी या बरसात में बढ़ने वाले दमा और सिरदर्द के लिए कौन-सा लवण उपयुक्त है?',
      pa: 'ਜਿਗਰ ਅਤੇ ਪਿੱਤ ਦੇ ਵਹਾਅ ਨੂੰ ਸੁਧਾਰਨ ਅਤੇ ਨਮੀ ਜਾਂ ਮੀਂਹ ਵਿੱਚ ਵਧਣ ਵਾਲੇ ਦਮੇ ਤੇ ਸਿਰਦਰਦ ਲਈ ਕਿਹੜਾ ਲੂਣ ਢੁਕਵਾਂ ਹੈ?',
    },
    options: {
      en: ['Natrum Sulphuricum', 'Ferrum Phosphoricum', 'Calcarea Fluorica', 'Kali Phosphoricum'],
      hi: ['नेट्रम सल्फ्यूरिकम', 'फेरम फॉस्फोरिकम', 'कल्केरिया फ्लोरिका', 'काली फॉस्फोरिकम'],
      pa: ['ਨੇਟਰਮ ਸਲਫਿਊਰਿਕਮ', 'ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ', 'ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ', 'ਕਾਲੀ ਫਾਸਫੋਰਿਕਮ'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Natrum Sulph removes excess toxic water from the liver and lymphatic system, making it essential in humid/rainy aggravations.',
      hi: 'नेट्रम सल्फ शरीर से अतिरिक्त दूषित जल व पित्त विकार बाहर निकालकर नमी से बढ़ने वाले दमा व सिरदर्द को संभालता है।',
      pa: 'ਨੇਟਰਮ ਸਲਫ ਸਰੀਰ ਵਿੱਚੋਂ ਵਾਧੂ ਗੰਦਾ ਪਾਣੀ ਅਤੇ ਪਿੱਤ ਵਿਕਾਰ ਬਾਹਰ ਕੱਢ ਕੇ ਨਮੀ ਨਾਲ ਵਧਣ ਵਾਲੇ ਦਮੇ ਨੂੰ ਸੰਭਾਲਦਾ ਹੈ।',
    },
  },
  {
    id: 28,
    chapter: 3,
    question: {
      en: 'Which salt is called the "Biochemic Cleanser & Expeller" for ripening closed boils, expelling splinters, and brittle nails?',
      hi: 'बिना मुंह वाले फोड़े को पकाने, फंसी कांटा-किरच बाहर निकालने और भंगुर नाखूनों को मजबूत करने वाला लवण कौन-सा है?',
      pa: 'ਬੰਦ ਫੋੜੇ ਨੂੰ ਪਕਾਉਣ, ਚੁੱਭੇ ਕੰਡੇ ਨੂੰ ਬਾਹਰ ਕੱਢਣ ਅਤੇ ਕਮਜ਼ੋਰ ਨਹੁੰਆਂ ਨੂੰ ਮਜ਼ਬੂਤ ਕਰਨ ਵਾਲਾ ਲੂਣ ਕਿਹੜਾ ਹੈ?',
    },
    options: {
      en: ['Silicea', 'Natrum Muriaticum', 'Kali Sulphuricum', 'Magnesia Phosphorica'],
      hi: ['सिलीशिया', 'नेट्रम म्यूरिएटिकम', 'काली सल्फ्यूरिकम', 'मैग्नीशिया फॉस्फोरिका'],
      pa: ['ਸਿਲੀਸ਼ੀਆ', 'ਨੇਟਰਮ ਮਿਊਰੀਐਟਿਕਮ', 'ਕਾਲੀ ਸਲਫਿਊਰਿਕਮ', 'ਮੈਗਨੀਸ਼ੀਆ ਫਾਸਫੋਰਿਕਮ'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Silicea strengthens connective tissue and gently clears deep-seated pus, foreign splinters, and weak nails/hair.',
      hi: 'सिलीशिया संयोजी ऊतकों का गहरा शोधक है जो बंद फोड़े, बाहरी किरच तथा कमजोर नाखून-बालों को ठीक करता है (कृत्रिम प्रत्यारोपण वाले सावधानी बरतें)।',
      pa: 'ਸਿਲੀਸ਼ੀਆ ਸਰੀਰ ਦੀ ਡੂੰਘੀ ਸਫ਼ਾਈ ਕਰਕੇ ਬੰਦ ਫੋੜੇ, ਫਸੇ ਕੰਡੇ ਅਤੇ ਕਮਜ਼ੋਰ ਨਹੁੰ-ਵਾਲਾਂ ਨੂੰ ਠੀਕ ਕਰਦਾ ਹੈ।',
    },
  },

  // ==========================================
  // CHAPTER 04: BIO-COMBINATIONS BC 1-28 (Q29 - Q36)
  // ==========================================
  {
    id: 29,
    chapter: 4,
    question: {
      en: 'How many classical Bio-Combination compound formulas exist in standard Biochemic practice?',
      hi: 'मानक बायोकेमिक चिकित्सा में कुल कितने पारंपरिक बायो-कॉम्बिनेशन योग प्रचलित हैं?',
      pa: 'ਮਿਆਰੀ ਬਾਇਓਕੈਮਿਕ ਚਿਕਿਤਸਾ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੇ ਰਵਾਇਤੀ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ਮਿਸ਼ਰਣ ਪ੍ਰਚਲਿਤ ਹਨ?',
    },
    options: {
      en: ['12 formulas', '28 formulas (BC 1–28)', '50 formulas', '100 formulas'],
      hi: ['१२ योग', '२८ योग (BC 1–28)', '५० योग', '१०० योग'],
      pa: ['੧੨ ਮਿਸ਼ਰਣ', '੨੮ ਮਿਸ਼ਰਣ (BC 1–28)', '੫੦ ਮਿਸ਼ਰਣ', '੧੦੦ ਮਿਸ਼ਰਣ'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Bio-Combinations BC 1 through BC 28 combine synergistic tissue salts for common multi-symptom conditions.',
      hi: 'BC 1 से BC 28 तक कुल २८ संयुक्त योग हैं जो एक से अधिक लक्षणों वाली समस्याओं में सरल सहायता देते हैं।',
      pa: 'BC 1 ਤੋਂ BC 28 ਤੱਕ ਕੁੱਲ ੨੮ ਸਾਂਝੇ ਮਿਸ਼ਰਣ ਹਨ ਜੋ ਬਹੁ-ਲੱਛਣ ਰੋਗਾਂ ਵਿੱਚ ਸੌਖਾ ਸਹਾਰਾ ਦਿੰਦੇ ਹਨ।',
    },
  },
  {
    id: 30,
    chapter: 4,
    question: {
      en: 'Which Bio-Combination supports Hemoglobin, Oxygenation, and Anemia recovery?',
      hi: 'खून की कमी (रक्ताल्पता), कमजोरी और हीमोग्लोबिन सुधार के लिए कौन-सा बायो-कॉम्बिनेशन प्रयोग होता है?',
      pa: 'ਖੂਨ ਦੀ ਕਮੀ, ਕਮਜ਼ੋਰੀ ਅਤੇ ਹੀਮੋਗਲੋਬਿਨ ਸੁਧਾਰ ਲਈ ਕਿਹੜਾ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?',
    },
    options: {
      en: ['BC 1', 'BC 10', 'BC 17', 'BC 23'],
      hi: ['BC 1', 'BC 10', 'BC 17', 'BC 23'],
      pa: ['BC 1', 'BC 10', 'BC 17', 'BC 23'],
    },
    correctIndex: 0,
    explanation: {
      en: 'BC 1 combines Calc Phos, Ferrum Phos, Kali Phos, and Nat Mur to build healthy red blood cells and stamina.',
      hi: 'BC 1 में कल्केरिया फॉस, फेरम फॉस, काली फॉस व नेट्रम म्यूर मिलकर रक्त निर्माण और ऊर्जा बढ़ाते हैं।',
      pa: 'BC 1 ਵਿੱਚ ਕੈਲਕੇਰੀਆ ਫਾਸ, ਫੇਰਮ ਫਾਸ, ਕਾਲੀ ਫਾਸ ਅਤੇ ਨੇਟਰਮ ਮਿਊਰ ਮਿਲ ਕੇ ਲਹੂ ਨਿਰਮਾਣ ਵਧਾਉਂਦੇ ਹਨ।',
    },
  },
  {
    id: 31,
    chapter: 4,
    question: {
      en: 'Which Bio-Combination is specifically indicated for dry hard Constipation and sluggish bowels?',
      hi: 'सूखे सख्त मल, कब्ज और आंतों की सुस्ती के लिए विशेष रूप से कौन-सा बायो-कॉम्बिनेशन है?',
      pa: 'ਸੁੱਕੇ ਸਖ਼ਤ ਪਖਾਨੇ, ਕਬਜ਼ ਅਤੇ ਅੰਤੜੀਆਂ ਦੀ ਸੁਸਤੀ ਲਈ ਖ਼ਾਸ ਤੌਰ ਤੇ ਕਿਹੜਾ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ਹੈ?',
    },
    options: {
      en: ['BC 2', 'BC 4', 'BC 11', 'BC 18'],
      hi: ['BC 2', 'BC 4', 'BC 11', 'BC 18'],
      pa: ['BC 2', 'BC 4', 'BC 11', 'BC 18'],
    },
    correctIndex: 1,
    explanation: {
      en: 'BC 4 (Calc Fluor, Kali Mur, Nat Mur, Silicea) softens hard stools and restores natural bowel tone.',
      hi: 'BC 4 (कल्केरिया फ्लोर, काली म्यूर, नेट्रम म्यूर, सिलीशिया) मल को नरम कर आंतों की गति को सुचारू बनाता है।',
      pa: 'BC 4 (ਕੈਲਕੇਰੀਆ ਫਲੋਰ, ਕਾਲੀ ਮਿਊਰ, ਨੇਟਰਮ ਮਿਊਰ, ਸਿਲੀਸ਼ੀਆ) ਪਖਾਨੇ ਨੂੰ ਨਰਮ ਕਰਕੇ ਅੰਤੜੀਆਂ ਦੀ ਗਤੀ ਸੁਧਾਰਦਾ ਹੈ।',
    },
  },
  {
    id: 32,
    chapter: 4,
    question: {
      en: 'Which Bio-Combination pairs best with infant Teething gum irritation, drooling, and loose motions?',
      hi: 'शिशुओं के दांत निकलते समय मसूड़ों की जलन, लार और दस्त के लिए कौन-सा बायो-कॉम्बिनेशन है?',
      pa: 'ਛੋਟੇ ਬੱਚਿਆਂ ਦੇ ਦੰਦ ਨਿਕਲਣ ਸਮੇਂ ਮਸੂੜਿਆਂ ਦੀ ਖਾਰਿਸ਼, ਲਾਰ ਅਤੇ ਦਸਤਾਂ ਲਈ ਕਿਹੜਾ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ਹੈ?',
    },
    options: {
      en: ['BC 21', 'BC 14', 'BC 7', 'BC 17'],
      hi: ['BC 21', 'BC 14', 'BC 7', 'BC 17'],
      pa: ['BC 21', 'BC 14', 'BC 7', 'BC 17'],
    },
    correctIndex: 0,
    explanation: {
      en: 'BC 21 (Calc Phos + Ferrum Phos) eases teething pain, helps clean tooth eruption, and calms teething crankiness.',
      hi: 'BC 21 (कल्केरिया फॉस व फेरम फॉस) दांत निकलने का दर्द कम कर दांतों को सहज बाहर आने में सहायता करता है।',
      pa: 'BC 21 (ਕੈਲਕੇਰੀਆ ਫਾਸ ਅਤੇ ਫੇਰਮ ਫਾਸ) ਦੰਦ ਨਿਕਲਣ ਦਾ ਦਰਦ ਘਟਾ ਕੇ ਦੰਦਾਂ ਨੂੰ ਆਸਾਨੀ ਨਾਲ ਨਿਕਲਣ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    id: 33,
    chapter: 4,
    question: {
      en: 'Which Bio-Combination targets chronic and acute Skin Diseases like eczema, itching eruptions, and acne?',
      hi: 'एक्जिमा, खुजली, दाने और मुंहासों जैसे चर्म रोगों के लिए कौन-सा बायो-कॉम्बिनेशन प्रयोग किया जाता है?',
      pa: 'ਖਾਰਿਸ਼, ਦਾਣੇ, ਫਿਨਸੀਆਂ ਅਤੇ ਚਮੜੀ ਰੋਗਾਂ ਲਈ ਕਿਹੜਾ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ?',
    },
    options: {
      en: ['BC 12', 'BC 19', 'BC 20', 'BC 25'],
      hi: ['BC 12', 'BC 19', 'BC 20', 'BC 25'],
      pa: ['BC 12', 'BC 19', 'BC 20', 'BC 25'],
    },
    correctIndex: 2,
    explanation: {
      en: 'BC 20 (Calc Fluor, Calc Sulph, Kali Sulph, Nat Mur, Nat Sulph) addresses dryness, itching, scaling, and pus-prone skin issues.',
      hi: 'BC 20 त्वचा के रूखेपन, खुजली, पपड़ी और मुंहासे-फोड़ों को भीतर से शांत करने वाला प्रमुख योग है।',
      pa: 'BC 20 ਚਮੜੀ ਦੀ ਖੁਸ਼ਕੀ, ਖਾਰਿਸ਼, ਛਿਲਕੇ ਅਤੇ ਫਿਨਸੀਆਂ ਨੂੰ ਅੰਦਰੋਂ ਸ਼ਾਂਤ ਕਰਨ ਵਾਲਾ ਮੁੱਖ ਮਿਸ਼ਰਣ ਹੈ।',
    },
  },
  {
    id: 34,
    chapter: 4,
    question: {
      en: 'Which Bio-Combination relieves joint stiffness, Rheumatism, and muscular aches?',
      hi: 'गठिया, जोड़ों की जकड़न और मांसपेशियों के दर्द में कौन-सा बायो-कॉम्बिनेशन लाभदायक है?',
      pa: 'ਗਠੀਆ, ਜੋੜਾਂ ਦੀ ਅਕੜਨ ਅਤੇ ਮਾਸਪੇਸ਼ੀਆਂ ਦੇ ਦਰਦ ਵਿੱਚ ਕਿਹੜਾ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ਲਾਭਕਾਰੀ ਹੈ?',
    },
    options: {
      en: ['BC 5', 'BC 9', 'BC 19', 'BC 24'],
      hi: ['BC 5', 'BC 9', 'BC 19', 'BC 24'],
      pa: ['BC 5', 'BC 9', 'BC 19', 'BC 24'],
    },
    correctIndex: 2,
    explanation: {
      en: 'BC 19 combines Ferrum Phos, Kali Sulph, Mag Phos, and Nat Sulph to calm joint inflammation and stiffness.',
      hi: 'BC 19 जोड़ों की सूजन, दर्द और मौसम बदलने पर होने वाली अकड़न में उपयोगी संयुक्त योग है।',
      pa: 'BC 19 ਜੋੜਾਂ ਦੀ ਸੋਜ, ਦਰਦ ਅਤੇ ਮੌਸਮ ਬਦਲਣ ਤੇ ਹੋਣ ਵਾਲੀ ਅਕੜਨ ਵਿੱਚ ਲਾਭਕਾਰੀ ਸਾਂਝਾ ਮਿਸ਼ਰਣ ਹੈ।',
    },
  },
  {
    id: 35,
    chapter: 4,
    question: {
      en: 'Which Bio-Combination is formulated for Acidity, Flatulence, Heartburn, and Indigestion?',
      hi: 'अम्लता (एसिडिटी), गैस, पेट फूलना और अपच के लिए कौन-सा बायो-कॉम्बिनेशन बनाया गया है?',
      pa: 'ਤੇਜ਼ਾਬਪਣ, ਗੈਸ, ਪੇਟ ਫੁੱਲਣਾ ਅਤੇ ਬਦਹਜ਼ਮੀ ਲਈ ਕਿਹੜਾ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ਬਣਾਇਆ ਗਿਆ ਹੈ?',
    },
    options: {
      en: ['BC 3', 'BC 15', 'BC 22', 'BC 25'],
      hi: ['BC 3', 'BC 15', 'BC 22', 'BC 25'],
      pa: ['BC 3', 'BC 15', 'BC 22', 'BC 25'],
    },
    correctIndex: 3,
    explanation: {
      en: 'BC 25 (Nat Phos, Nat Sulph, Silicea) neutralizes stomach acidity, eases sour reflux, and relieves sluggish digestion.',
      hi: 'BC 25 पेट की जलन, खट्टी डकार और भोजन के बाद बनने वाली गैस को शांत करता है।',
      pa: 'BC 25 ਪੇਟ ਦੀ ਜਲਣ, ਖੱਟੇ ਡਕਾਰ ਅਤੇ ਖਾਣੇ ਤੋਂ ਬਾਅਦ ਬਣਨ ਵਾਲੀ ਗੈਸ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    id: 36,
    chapter: 4,
    question: {
      en: 'Which Bio-Combination contains all 12 Tissue Salts in balanced proportion as a General Daily Tonic?',
      hi: 'किस बायो-कॉम्बिनेशन में सभी १२ ऊतक लवण संतुलित मात्रा में "सामान्य दैनिक शक्तिवर्धक टॉनिक" के रूप में होते हैं?',
      pa: 'ਕਿਸ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ਵਿੱਚ ਸਾਰੇ ੧੨ ਟਿਸ਼ੂ ਲੂਣ ਸੰਤੁਲਿਤ ਮਾਤਰਾ ਵਿੱਚ "ਆਮ ਰੋਜ਼ਾਨਾ ਤਾਕਤਵਰ ਟਾਨਿਕ" ਵਜੋਂ ਹੁੰਦੇ ਹਨ?',
    },
    options: {
      en: ['BC 11', 'BC 16', 'BC 27', 'BC 28'],
      hi: ['BC 11', 'BC 16', 'BC 27', 'BC 28'],
      pa: ['BC 11', 'BC 16', 'BC 27', 'BC 28'],
    },
    correctIndex: 3,
    explanation: {
      en: 'BC 28 includes all 12 Dr. Schüssler Tissue Salts to replenish broad mineral reserves and daily cellular vitality.',
      hi: 'BC 28 में सभी १२ टिशू सॉल्ट समान अनुपात में होते हैं, जो समग्र शरीर की कोशिकीय ऊर्जा बनाए रखते हैं।',
      pa: 'BC 28 ਵਿੱਚ ਸਾਰੇ ੧੨ ਟਿਸ਼ੂ ਲੂਣ ਬਰਾਬਰ ਅਨੁਪਾਤ ਵਿੱਚ ਹੁੰਦੇ ਹਨ, ਜੋ ਪੂਰੇ ਸਰੀਰ ਦੀ ਸੈੱਲ ਊਰਜਾ ਬਣਾਈ ਰੱਖਦੇ ਹਨ।',
    },
  },

  // ==========================================
  // CHAPTER 05: FACE & TONGUE DIAGNOSIS (Q37 - Q43)
  // ==========================================
  {
    id: 37,
    chapter: 5,
    question: {
      en: 'Which German practitioner pioneered Biochemic Facial Diagnosis ("Antlitzanalyse")?',
      hi: 'बायोकेमिक मुख-निदान विज्ञान का व्यवस्थित विकास किस जर्मन चिकित्सक ने किया था?',
      pa: 'ਬਾਇਓਕੈਮਿਕ ਚਿਹਰਾ-ਨਿਦਾਨ ਵਿਗਿਆਨ ਦਾ ਵਿਵਸਥਿਤ ਵਿਕਾਸ ਕਿਸ ਜਰਮਨ ਪ੍ਰੈਕਟੀਸ਼ਨਰ ਨੇ ਕੀਤਾ ਸੀ?',
    },
    options: {
      en: [
        'Dr. Kurt Hickethier',
        'Dr. Louis Pasteur',
        'Dr. Robert Koch',
        'Dr. Alexander Fleming',
      ],
      hi: [
        'डॉ. कर्ट हिकथियर',
        'डॉ. लुई पाश्चर',
        'डॉ. रॉबर्ट कोच',
        'डॉ. अलेक्जेंडर फ्लेमिंग',
      ],
      pa: [
        'ਡਾ. ਕਰਟ ਹਿਕਥੀਅਰ',
        'ਡਾ. ਲੁਈ ਪਾਸਚਰ',
        'ਡਾ. ਰਾਬਰਟ ਕੋਚ',
        'ਡਾ. ਅਲੈਗਜ਼ੈਂਡਰ ਫਲੇਮਿੰਗ',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'Dr. Kurt Hickethier mapped how early cellular mineral deficiencies create distinct facial shadows, shine, and lines before severe illness.',
      hi: 'डॉ. कर्ट हिकथियर ने सिद्ध किया कि गंभीर रोग से पहले ही कोशिकीय खनिज कमी चेहरे की चमक, रंगत व रेखाओं पर झलकने लगती है।',
      pa: 'ਡਾ. ਕਰਟ ਹਿਕਥੀਅਰ ਨੇ ਦਰਸਾਇਆ ਕਿ ਗੰਭੀਰ ਬਿਮਾਰੀ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਸੈੱਲਾਂ ਦੀ ਖਣਿਜ ਘਾਟ ਚਿਹਰੇ ਦੀ ਰੰਗਤ ਅਤੇ ਲਕੀਰਾਂ ਤੇ ਦਿਸਣ ਲੱਗਦੀ ਹੈ।',
    },
  },
  {
    id: 38,
    chapter: 5,
    question: {
      en: 'Fan-shaped wrinkles around the eyes and brownish-black discoloration at the inner eye corners point to which salt?',
      hi: 'आंखों के आसपास पंखे जैसी झुर्रियां और कोनों पर भूरा-कालापन किस लवण की कमी का संकेत है?',
      pa: 'ਅੱਖਾਂ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਪੱਖੇ ਵਰਗੀਆਂ ਝੁਰੜੀਆਂ ਅਤੇ ਕੋਨਿਆਂ ਤੇ ਭੂਰਾ-ਕਾਲਾਪਨ ਕਿਸ ਲੂਣ ਦੀ ਘਾਟ ਦਾ ਸੰਕੇਤ ਹੈ?',
    },
    options: {
      en: ['Calcarea Fluorica', 'Natrum Sulphuricum', 'Kali Phosphoricum', 'Ferrum Phosphoricum'],
      hi: ['कल्केरिया फ्लोरिका', 'नेट्रम सल्फ्यूरिकम', 'काली फॉस्फोरिकम', 'फेरम फॉस्फोरिकम'],
      pa: ['ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ', 'ਨੇਟਰਮ ਸਲਫਿਊਰਿਕਮ', 'ਕਾਲੀ ਫਾਸਫੋਰਿਕਮ', 'ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Loss of elastic fibers around the eyelids produces characteristic criss-cross/fan wrinkles of Calc Fluor deficiency.',
      hi: 'पलकों के आसपास लोचदार तंतुओं की कमी से कल्केरिया फ्लोरिका की पंखे जैसी झुर्रियां व गहरा रंग दिखाई देता है।',
      pa: 'ਪਲਕਾਂ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਲਚਕਦਾਰ ਰੇਸ਼ਿਆਂ ਦੀ ਘਾਟ ਕਾਰਨ ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ ਦੀਆਂ ਪੱਖੇ ਵਰਗੀਆਂ ਝੁਰੜੀਆਂ ਦਿਸਦੀਆਂ ਹਨ।',
    },
  },
  {
    id: 39,
    chapter: 5,
    question: {
      en: 'Dark bluish-red circles under the eyes ("Ferrum shadow") with warm flushed cheeks or ears indicate which salt?',
      hi: 'आंखों के नीचे गहरे नीले-लाल घेरे तथा गर्म लाल गाल या कान किस लवण की कमी दर्शाते हैं?',
      pa: 'ਅੱਖਾਂ ਦੇ ਹੇਠਾਂ ਗੂੜ੍ਹੇ ਨੀਲੇ-ਲਾਲ ਘੇਰੇ ਅਤੇ ਗਰਮ ਲਾਲ ਗੱਲ੍ਹਾਂ ਜਾਂ ਕੰਨ ਕਿਸ ਲੂਣ ਦੀ ਘਾਟ ਦਰਸਾਉਂਦੇ ਹਨ?',
    },
    options: {
      en: ['Ferrum Phosphoricum', 'Silicea', 'Calcarea Phosphorica', 'Kali Muriaticum'],
      hi: ['फेरम फॉस्फोरिकम', 'सिलीशिया', 'कल्केरिया फॉस्फोरिका', 'काली म्यूरिएटिकम'],
      pa: ['ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ', 'ਸਿਲੀਸ਼ੀਆ', 'ਕੈਲਕੇਰੀਆ ਫਾਸਫੋਰਿਕਾ', 'ਕਾਲੀ ਮਿਊਰੀਐਟਿਕਮ'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Low cellular oxygen/iron reserves show as the "Ferrum shadow" beneath the eyes and sudden redness on the ears or cheeks.',
      hi: 'कोशिकाओं में लौह व ऑक्सीजन कमी होने पर आंखों के नीचे गहरी छाया और कान-गाल पर लाली उभरती है।',
      pa: 'ਸੈੱਲਾਂ ਵਿੱਚ ਲੋਹੇ ਅਤੇ ਆਕਸੀਜਨ ਦੀ ਘਾਟ ਹੋਣ ਤੇ ਅੱਖਾਂ ਹੇਠਾਂ ਗੂੜ੍ਹੀ ਛਾਂ ਅਤੇ ਕੰਨ-ਗੱਲ੍ਹਾਂ ਤੇ ਲਾਲੀ ਦਿਸਦੀ ਹੈ।',
    },
  },
  {
    id: 40,
    chapter: 5,
    question: {
      en: 'An ashy-grey complexion around the chin/temples and sunken dull eyes reflect a deficiency of which nerve salt?',
      hi: 'ठुड्डी व कनपटियों के पास राख जैसी धूसर रंगत और धंसी हुई थकी आंखें किस स्नायु लवण की कमी बताती हैं?',
      pa: 'ਠੋਡੀ ਅਤੇ ਪੁੜਪੁੜੀਆਂ ਕੋਲ ਸੁਆਹ ਵਰਗੀ ਸਲੇਟੀ ਰੰਗਤ ਅਤੇ ਧਸੀਆਂ ਥੱਕੀਆਂ ਅੱਖਾਂ ਕਿਸ ਨਸ ਲੂਣ ਦੀ ਘਾਟ ਦੱਸਦੀਆਂ ਹਨ?',
    },
    options: {
      en: ['Kali Phosphoricum', 'Natrum Phosphoricum', 'Calcarea Sulphurica', 'Magnesia Phosphorica'],
      hi: ['काली फॉस्फोरिकम', 'नेट्रम फॉस्फोरिकम', 'कल्केरिया सल्फ्यूरिका', 'मैग्नीशिया फॉस्फोरिका'],
      pa: ['ਕਾਲੀ ਫਾਸਫੋਰਿਕਮ', 'ਨੇਟਰਮ ਫਾਸਫੋਰਿਕਮ', 'ਕੈਲਕੇਰੀਆ ਸਲਫਿਊਰਿਕਾ', 'ਮੈਗਨੀਸ਼ੀਆ ਫਾਸਫੋਰਿਕਮ'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Severe mental fatigue and depleted Kali Phos produce an unmistakable grayish, exhausted pallor around the lower face.',
      hi: 'मानसिक थकावट व काली फॉस की कमी से चेहरे व ठुड्डी के आसपास थका हुआ धूसर रंग प्रकट होता है।',
      pa: 'ਦਿਮਾਗੀ ਥਕਾਵਟ ਅਤੇ ਕਾਲੀ ਫਾਸ ਦੀ ਘਾਟ ਕਾਰਨ ਚਿਹਰੇ ਅਤੇ ਠੋਡੀ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਥੱਕੀ ਹੋਈ ਸਲੇਟੀ ਰੰਗਤ ਦਿਸਦੀ ਹੈ।',
    },
  },
  {
    id: 41,
    chapter: 5,
    question: {
      en: 'A greasy, oily shine across the forehead and nose tip—like excess butter on skin—indicates which acid-balancing salt?',
      hi: 'माथे व नाक पर मक्खन जैसी तैलीय चिकनाई और मुहांसे किस अम्ल-संतुलक लवण की कमी बताते हैं?',
      pa: 'ਮੱਥੇ ਅਤੇ ਨੱਕ ਤੇ ਮੱਖਣ ਵਰਗੀ ਤੇਲਯੁਕਤ ਚਿਕਨਾਈ ਅਤੇ ਕਿੱਲ ਕਿਸ ਤੇਜ਼ਾਬ-ਸੰਤੁਲਕ ਲੂਣ ਦੀ ਘਾਟ ਦੱਸਦੇ ਹਨ?',
    },
    options: {
      en: ['Natrum Phosphoricum', 'Ferrum Phosphoricum', 'Calcarea Fluorica', 'Silicea'],
      hi: ['नेट्रम फॉस्फोरिकम', 'फेरम फॉस्फोरिकम', 'कल्केरिया फ्लोरिका', 'सिलीशिया'],
      pa: ['ਨੇਟਰਮ ਫਾਸਫੋਰਿਕਮ', 'ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ', 'ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ', 'ਸਿਲੀਸ਼ੀਆ'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Natrum Phos deficiency leads to acid-fatty imbalance, visible as a dull greasy T-zone shine, blackheads, and open pores.',
      hi: 'नेट्रम फॉस की कमी से शरीर में वसा-अम्ल असंतुलन होता है, जिससे माथे-नाक पर चिकनी चमक व कील-मुहांसे दिखते हैं।',
      pa: 'ਨੇਟਰਮ ਫਾਸ ਦੀ ਘਾਟ ਨਾਲ ਸਰੀਰ ਵਿੱਚ ਚਰਬੀ-ਤੇਜ਼ਾਬ ਦਾ ਅਸੰਤੁਲਨ ਹੁੰਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਮੱਥੇ-ਨੱਕ ਤੇ ਚਿਕਨੀ ਚਮਕ ਦਿਸਦੀ ਹੈ।',
    },
  },
  {
    id: 42,
    chapter: 5,
    question: {
      en: 'On tongue examination, a thick milky-white or grayish coating points directly to which Tissue Salt?',
      hi: 'जीभ परीक्षण में गाढ़ी दूधिया सफेद या मटमैली परत सीधे किस ऊतक लवण की ओर संकेत करती है?',
      pa: 'ਜੀਭ ਦੀ ਜਾਂਚ ਵਿੱਚ ਗਾੜ੍ਹੀ ਦੁੱਧ ਵਰਗੀ ਚਿੱਟੀ ਜਾਂ ਸਲੇਟੀ ਪਰਤ ਸਿੱਧਾ ਕਿਸ ਟਿਸ਼ੂ ਲੂਣ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦੀ ਹੈ?',
    },
    options: {
      en: ['Kali Muriaticum', 'Natrum Sulphuricum', 'Calcarea Phosphorica', 'Kali Sulphuricum'],
      hi: ['काली म्यूरिएटिकम', 'नेट्रम सल्फ्यूरिकम', 'कल्केरिया फॉस्फोरिका', 'काली सल्फ्यूरिकम'],
      pa: ['ਕਾਲੀ ਮਿਊਰੀਐਟਿਕਮ', 'ਨੇਟਰਮ ਸਲਫਿਊਰਿਕਮ', 'ਕੈਲਕੇਰੀਆ ਫਾਸਫੋਰਿਕਾ', 'ਕਾਲੀ ਸਲਫਿਊਰਿਕਮ'],
    },
    correctIndex: 0,
    explanation: {
      en: 'A milky white-gray tongue coating is the classic textbook keynote for Kali Muriaticum.',
      hi: 'जीभ पर सफेद दूधिया परत काली म्यूरिएटिकम का सबसे प्रमुख और स्पष्ट पहचान लक्षण है।',
      pa: 'ਜੀਭ ਉੱਤੇ ਚਿੱਟੀ ਦੁੱਧ ਵਰਗੀ ਪਰਤ ਕਾਲੀ ਮਿਊਰੀਐਟਿਕਮ ਦੀ ਸਭ ਤੋਂ ਪ੍ਰਮੁੱਖ ਅਤੇ ਸਪਸ਼ਟ ਪਛਾਣ ਹੈ।',
    },
  },
  {
    id: 43,
    chapter: 5,
    question: {
      en: 'A golden-yellow creamy coating at the back of the tongue indicates Nat Phos, whereas a greenish-brown bitter coating indicates:',
      hi: 'जीभ के पिछले भाग में पीली मलाईदार परत नेट्रम फॉस बताती है, जबकि हरी-भूरी कड़वी परत किस लवण को दर्शाती है?',
      pa: 'ਜੀਭ ਦੇ ਪਿਛਲੇ ਹਿੱਸੇ ਤੇ ਪੀਲੀ ਮਲਾਈ ਵਰਗੀ ਪਰਤ ਨੇਟਰਮ ਫਾਸ ਦੱਸਦੀ ਹੈ, ਜਦਕਿ ਹਰੀ-ਭੂਰੀ ਕੌੜੀ ਪਰਤ ਕਿਸ ਲੂਣ ਨੂੰ ਦਰਸਾਉਂਦੀ ਹੈ?',
    },
    options: {
      en: ['Natrum Sulphuricum', 'Calcarea Fluorica', 'Ferrum Phosphoricum', 'Magnesia Phosphorica'],
      hi: ['नेट्रम सल्फ्यूरिकम', 'कल्केरिया फ्लोरिका', 'फेरम फॉस्फोरिकम', 'मैग्नीशिया फॉस्फोरिका'],
      pa: ['ਨੇਟਰਮ ਸਲਫਿਊਰਿਕਮ', 'ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ', 'ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ', 'ਮੈਗਨੀਸ਼ੀਆ ਫਾਸਫੋਰਿਕਮ'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Bile and hepatic congestion create a greenish-gray or brownish coating at the tongue base, calling for Natrum Sulphuricum.',
      hi: 'पित्त व यकृत के अवरोध से जीभ के आधार पर हरी-भूरी कड़वी परत बनती है, जो नेट्रम सल्फ्यूरिकम का प्रमुख संकेत है।',
      pa: 'ਪਿੱਤ ਅਤੇ ਜਿਗਰ ਦੀ ਰੁਕਾਵਟ ਕਾਰਨ ਜੀਭ ਦੇ ਪਿੱਛੇ ਹਰੀ-ਭੂਰੀ ਕੌੜੀ ਪਰਤ ਬਣਦੀ ਹੈ, ਜੋ ਨੇਟਰਮ ਸਲਫਿਊਰਿਕਮ ਦਾ ਸੰਕੇਤ ਹੈ।',
    },
  },

  // ==========================================
  // CHAPTER 06: FIRST AID & DAILY WELLNESS (Q44 - Q50)
  // ==========================================
  {
    id: 44,
    chapter: 6,
    question: {
      en: 'For minor cuts, fresh scratches, and minor bleeding, which Biochemic salt works both orally and as a gentle dissolved wash?',
      hi: 'मामूली कटने, खरोंच और हल्के रक्तस्राव में कौन-सा बायोकेमिक लवण खाने तथा पानी में घोलकर धोने दोनों में उपयोगी है?',
      pa: 'ਮਾਮੂਲੀ ਕੱਟ ਲੱਗਣ, ਖਰੋਂਚ ਅਤੇ ਹਲਕੇ ਖੂਨ ਵਗਣ ਤੇ ਕਿਹੜਾ ਲੂਣ ਖਾਣ ਅਤੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਧੋਣ ਦੋਵਾਂ ਵਿੱਚ ਕੰਮ ਆਉਂਦਾ ਹੈ?',
    },
    options: {
      en: ['Ferrum Phos 6X', 'Natrum Phos 6X', 'Calcarea Sulph 6X', 'Kali Phos 6X'],
      hi: ['फेरम फॉस 6X', 'नेट्रम फॉस 6X', 'कल्केरिया सल्फ 6X', 'काली फॉस 6X'],
      pa: ['ਫੇਰਮ ਫਾਸ 6X', 'ਨੇਟਰਮ ਫਾਸ 6X', 'ਕੈਲਕੇਰੀਆ ਸਲਫ 6X', 'ਕਾਲੀ ਫਾਸ 6X'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Dissolving 4 tablets of Ferrum Phos 6X in cooled boiled water for gentle cleaning + oral dosing helps calm fresh minor bleeding quickly.',
      hi: 'गुनगुने साफ पानी में फेरम फॉस 6X की ४ गोलियां घोलकर हल्के घाव धोने व खाने से ताजा रक्तस्राव व सूजन शीघ्र शांत होती है।',
      pa: 'ਸਾਫ਼ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਫੇਰਮ ਫਾਸ 6X ਦੀਆਂ ੪ ਗੋਲੀਆਂ ਘੋਲ ਕੇ ਹਲਕਾ ਜ਼ਖ਼ਮ ਧੋਣ ਅਤੇ ਖਾਣ ਨਾਲ ਖੂਨ ਵਗਣਾ ਤੇ ਸੋਜ ਜਲਦੀ ਰੁਕਦੇ ਹਨ।',
    },
  },
  {
    id: 45,
    chapter: 6,
    question: {
      en: 'For a minor kitchen burn or scald, which salt is taken orally and applied as a cool clean paste to help prevent blisters?',
      hi: 'रसोई में हल्का जलने पर फफोले पड़ने से रोकने के लिए किस लवण का सेवन व ठंडा लेप किया जाता है?',
      pa: 'ਰਸੋਈ ਵਿੱਚ ਹਲਕਾ ਸੜਨ ਤੇ ਛਾਲੇ ਪੈਣ ਤੋਂ ਰੋਕਣ ਲਈ ਕਿਸ ਲੂਣ ਦਾ ਸੇਵਨ ਅਤੇ ਠੰਢਾ ਲੇਪ ਕੀਤਾ ਜਾਂਦਾ ਹੈ?',
    },
    options: {
      en: [
        'Kali Mur 6X (paired with Ferrum Phos 6X)',
        'Silicea 6X',
        'Natrum Sulph 6X',
        'Calcarea Phos 6X',
      ],
      hi: [
        'काली म्यूर 6X (फेरम फॉस 6X के साथ)',
        'सिलीशिया 6X',
        'नेट्रम सल्फ 6X',
        'कल्केरिया फॉस 6X',
      ],
      pa: [
        'ਕਾਲੀ ਮਿਊਰ 6X (ਫੇਰਮ ਫਾਸ 6X ਦੇ ਨਾਲ)',
        'ਸਿਲੀਸ਼ੀਆ 6X',
        'ਨੇਟਰਮ ਸਲਫ 6X',
        'ਕੈਲਕੇਰੀਆ ਫਾਸ 6X',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'After cooling minor burns under clean running water, Kali Mur 6X + Ferrum Phos 6X orally plus a gentle cool Kali Mur paste soothes the burn.',
      hi: 'साफ ठंडे पानी से ठंडा करने के बाद काली म्यूर 6X व फेरम फॉस 6X लेने और काली म्यूर का साफ ठंडा लेप लगाने से फफोले बनने से बचाव होता है।',
      pa: 'ਸਾਫ਼ ਠੰਢੇ ਪਾਣੀ ਨਾਲ ਠੰਢਾ ਕਰਨ ਤੋਂ ਬਾਅਦ ਕਾਲੀ ਮਿਊਰ 6X ਤੇ ਫੇਰਮ ਫਾਸ 6X ਲੈਣ ਅਤੇ ਕਾਲੀ ਮਿਊਰ ਦਾ ਠੰਢਾ ਲੇਪ ਲਾਉਣ ਨਾਲ ਛਾਲਿਆਂ ਤੋਂ ਬਚਾਅ ਹੁੰਦਾ ਹੈ।',
    },
  },
  {
    id: 46,
    chapter: 6,
    question: {
      en: 'What is the immediate Biochemic first-aid salt for common insect bites and honeybee stings (oral + external paste)?',
      hi: 'सामान्य कीड़े या मधुमक्खी के डंक में तुरंत सेवन और बाहरी लेप के लिए कौन-सा बायोकेमिक लवण उपयोगी है?',
      pa: 'ਆਮ ਕੀੜੇ ਜਾਂ ਸ਼ਹਿਦ ਦੀ ਮੱਖੀ ਦੇ ਡੰਗ ਵਿੱਚ ਤੁਰੰਤ ਸੇਵਨ ਅਤੇ ਬਾਹਰੀ ਲੇਪ ਲਈ ਕਿਹੜਾ ਬਾਇਓਕੈਮਿਕ ਲੂਣ ਫਾਇਦੇਮੰਦ ਹੈ?',
    },
    options: {
      en: ['Natrum Mur 6X', 'Calcarea Fluor 6X', 'Kali Phos 6X', 'Natrum Phos 6X'],
      hi: ['नेट्रम म्यूर 6X', 'कल्केरिया फ्लोर 6X', 'काली फॉस 6X', 'नेट्रम फॉस 6X'],
      pa: ['ਨੇਟਰਮ ਮਿਊਰ 6X', 'ਕੈਲਕੇਰੀਆ ਫਲੋਰ 6X', 'ਕਾਲੀ ਫਾਸ 6X', 'ਨੇਟਰਮ ਫਾਸ 6X'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Natrum Mur 6X rapidly neutralizes watery stinging swelling when taken every 15 mins and applied moistly over non-venomous stings.',
      hi: 'नेट्रम म्यूर 6X को हर १५ मिनट में लेने और डंक पर गीला लेप लगाने से डंक की जलन व सूजन तुरंत कम होती है।',
      pa: 'ਨੇਟਰਮ ਮਿਊਰ 6X ਨੂੰ ਹਰ ੧੫ ਮਿੰਟ ਬਾਅਦ ਲੈਣ ਅਤੇ ਡੰਗ ਤੇ ਗਿੱਲਾ ਲੇਪ ਲਾਉਣ ਨਾਲ ਜਲਣ ਤੇ ਸੋਜ ਜਲਦੀ ਘਟਦੇ ਹਨ।',
    },
  },
  {
    id: 47,
    chapter: 6,
    question: {
      en: 'In summer sunstroke or heat exhaustion, which two Tissue Salts restore fluid balance and calm throbbing head heat?',
      hi: 'गर्मियों में लू लगने पर जल संतुलन लौटाने और सिर की गर्मी शांत करने के लिए कौन-से दो ऊतक लवण साथ दिए जाते हैं?',
      pa: 'ਗਰਮੀਆਂ ਵਿੱਚ ਲੂ ਲੱਗਣ ਤੇ ਪਾਣੀ ਸੰਤੁਲਨ ਵਾਪਸ ਲਿਆਉਣ ਅਤੇ ਸਿਰ ਦੀ ਗਰਮੀ ਸ਼ਾਂਤ ਕਰਨ ਲਈ ਕਿਹੜੇ ਦੋ ਟਿਸ਼ੂ ਲੂਣ ਦਿੱਤੇ ਜਾਂਦੇ ਹਨ?',
    },
    options: {
      en: [
        'Natrum Mur 6X + Ferrum Phos 6X',
        'Silicea 6X + Calc Fluor 6X',
        'Kali Mur 6X + Calc Sulph 6X',
        'Nat Sulph 6X + Silicea 6X',
      ],
      hi: [
        'नेट्रम म्यूर 6X + फेरम फॉस 6X',
        'सिलीशिया 6X + कल्केरिया फ्लोर 6X',
        'काली म्यूर 6X + कल्केरिया सल्फ 6X',
        'नेट्रम सल्फ 6X + सिलीशिया 6X',
      ],
      pa: [
        'ਨੇਟਰਮ ਮਿਊਰ 6X + ਫੇਰਮ ਫਾਸ 6X',
        'ਸਿਲੀਸ਼ੀਆ 6X + ਕੈਲਕੇਰੀਆ ਫਲੋਰ 6X',
        'ਕਾਲੀ ਮਿਊਰ 6X + ਕੈਲਕੇਰੀਆ ਸਲਫ 6X',
        'ਨੇਟਰਮ ਸਲਫ 6X + ਸਿਲੀਸ਼ੀਆ 6X',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'Resting in shade with hydration plus alternating Natrum Mur 6X and Ferrum Phos 6X helps restore heat and water equilibrium.',
      hi: 'छांव में आराम और पर्याप्त जल के साथ नेट्रम म्यूर 6X व फेरम फॉस 6X बारी-बारी लेने से लू के प्रभाव में शीघ्र राहत मिलती है।',
      pa: 'ਛਾਂ ਵਿੱਚ ਆਰਾਮ ਅਤੇ ਪਾਣੀ ਦੇ ਨਾਲ ਨੇਟਰਮ ਮਿਊਰ 6X ਅਤੇ ਫੇਰਮ ਫਾਸ 6X ਵਾਰੀ-ਵਾਰੀ ਲੈਣ ਨਾਲ ਲੂ ਵਿੱਚ ਜਲਦੀ ਆਰਾਮ ਮਿਲਦਾ ਹੈ।',
    },
  },
  {
    id: 48,
    chapter: 6,
    question: {
      en: 'Which group forms the core "Essential 6-Remedy Home & Travel Family Kit"?',
      hi: '"आवश्यक ६-औषधि पारिवारिक प्राथमिक चिकित्सा किट" में कौन-से ६ प्रमुख लवण शामिल होते हैं?',
      pa: '"ਜ਼ਰੂਰੀ ੬-ਦਵਾਈਆਂ ਵਾਲੀ ਪਰਿਵਾਰਕ ਮੁੱਢਲੀ ਸਹਾਇਤਾ ਕਿੱਟ" ਵਿੱਚ ਕਿਹੜੇ ੬ ਮੁੱਖ ਲੂਣ ਸ਼ਾਮਲ ਹੁੰਦੇ ਹਨ?',
    },
    options: {
      en: [
        'Ferrum Phos, Kali Mur, Mag Phos, Nat Mur, Nat Phos, and Kali Phos (all 6X)',
        'Only Calc Fluor and Silicea',
        'Only antibiotics and painkillers',
        'Six bottles of BC 1 only',
      ],
      hi: [
        'फेरम फॉस, काली म्यूर, मैग फॉस, नेट्रम म्यूर, नेट्रम फॉस और काली फॉस (सभी 6X)',
        'केवल कल्केरिया फ्लोर और सिलीशिया',
        'केवल तीव्र रसायन और दर्द निवारक',
        'केवल BC 1 की छह शीशियां',
      ],
      pa: [
        'ਫੇਰਮ ਫਾਸ, ਕਾਲੀ ਮਿਊਰ, ਮੈਗ ਫਾਸ, ਨੇਟਰਮ ਮਿਊਰ, ਨੇਟਰਮ ਫਾਸ ਅਤੇ ਕਾਲੀ ਫਾਸ (ਸਾਰੇ 6X)',
        'ਸਿਰਫ਼ ਕੈਲਕੇਰੀਆ ਫਲੋਰ ਅਤੇ ਸਿਲੀਸ਼ੀਆ',
        'ਸਿਰਫ਼ ਤੇਜ਼ ਰਸਾਇਣਕ ਗੋਲੀਆਂ',
        'ਸਿਰਫ਼ BC 1 ਦੀਆਂ ਛੇ ਸ਼ੀਸ਼ੀਆਂ',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'These 6 remedies (plus BC 28 daily vitality) cover acute fever, congestion, cramps, dehydration/colds, acidity, and travel fatigue.',
      hi: 'ये ६ लवण (तथा BC 28 टॉनिक) बुखार, कफ, ऐंठन, जुकाम-लू, अम्लता और सफर की थकान जैसी दैनिक स्थितियों को संभालते हैं।',
      pa: 'ਇਹ ੬ ਲੂਣ (ਅਤੇ BC 28 ਟਾਨਿਕ) ਬੁਖਾਰ, ਰੇਸ਼ਾ, ਮਰੋੜ, ਜ਼ੁਕਾਮ-ਲੂ, ਤੇਜ਼ਾਬ ਅਤੇ ਸਫ਼ਰ ਦੀ ਥਕਾਵਟ ਵਰਗੀਆਂ ਰੋਜ਼ਾਨਾ ਸਥਿਤੀਆਂ ਸੰਭਾਲਦੇ ਹਨ।',
    },
  },
  {
    id: 49,
    chapter: 6,
    question: {
      en: 'In a daily wellness routine, which two salts best protect against heavy rich-meal acidity AND student/office mental fatigue?',
      hi: 'दैनिक दिनचर्या में भारी भोजन की अम्लता तथा पढ़ाई/कार्यालय की मानसिक थकान से रक्षा के लिए कौन-से दो लवण सर्वश्रेष्ठ हैं?',
      pa: 'ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਵਿੱਚ ਭਾਰੀ ਭੋਜਨ ਦੇ ਤੇਜ਼ਾਬ ਅਤੇ ਪੜ੍ਹਾਈ/ਦਫ਼ਤਰ ਦੀ ਦਿਮਾਗੀ ਥਕਾਵਟ ਤੋਂ ਬਚਾਅ ਲਈ ਕਿਹੜੇ ਦੋ ਲੂਣ ਸਭ ਤੋਂ ਵਧੀਆ ਹਨ?',
    },
    options: {
      en: [
        'Natrum Phos 6X (after heavy meals) & Kali Phos 6X (for mental focus)',
        'Calcarea Sulph 6X & Silicea 6X',
        'Calcarea Fluor 12X & Nat Sulph 6X',
        'Kali Sulph 6X & Ferrum Phos 12X',
      ],
      hi: [
        'नेट्रम फॉस 6X (भारी भोजन के बाद) व काली फॉस 6X (मानसिक एकाग्रता हेतु)',
        'कल्केरिया सल्फ 6X व सिलीशिया 6X',
        'कल्केरिया फ्लोर 12X व नेट्रम सल्फ 6X',
        'काली सल्फ 6X व फेरम फॉस 12X',
      ],
      pa: [
        'ਨੇਟਰਮ ਫਾਸ 6X (ਭਾਰੀ ਖਾਣੇ ਤੋਂ ਬਾਅਦ) ਅਤੇ ਕਾਲੀ ਫਾਸ 6X (ਦਿਮਾਗੀ ਇਕਾਗਰਤਾ ਲਈ)',
        'ਕੈਲਕੇਰੀਆ ਸਲਫ 6X ਅਤੇ ਸਿਲੀਸ਼ੀਆ 6X',
        'ਕੈਲਕੇਰੀਆ ਫਲੋਰ 12X ਅਤੇ ਨੇਟਰਮ ਸਲਫ 6X',
        'ਕਾਲੀ ਸਲਫ 6X ਅਤੇ ਫੇਰਮ ਫਾਸ 12X',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'Kali Phos 6X nourishes daytime mental clarity, while Nat Phos 6X keeps gastric acid balanced after rich meals.',
      hi: 'काली फॉस 6X दिन में मानसिक ऊर्जा व एकाग्रता बढ़ाता है, तथा नेट्रम फॉस 6X भारी भोजन के बाद अम्लता को शांत रखता है।',
      pa: 'ਕਾਲੀ ਫਾਸ 6X ਦਿਨ ਵਿੱਚ ਦਿਮਾਗੀ ਤਾਕਤ ਤੇ ਇਕਾਗਰਤਾ ਵਧਾਉਂਦਾ ਹੈ, ਅਤੇ ਨੇਟਰਮ ਫਾਸ 6X ਭਾਰੀ ਖਾਣੇ ਤੋਂ ਬਾਅਦ ਤੇਜ਼ਾਬ ਨੂੰ ਸ਼ਾਂਤ ਰੱਖਦਾ ਹੈ।',
    },
  },
  {
    id: 50,
    chapter: 6,
    question: {
      en: 'When must Biochemic first aid be bypassed in favor of immediate emergency hospital care?',
      hi: 'किन परिस्थितियों में बायोकेमिक प्राथमिक चिकित्सा के बजाय तुरंत आपातकालीन अस्पताल जाना अनिवार्य है?',
      pa: 'ਕਿਹੜੀਆਂ ਹਾਲਤਾਂ ਵਿੱਚ ਬਾਇਓਕੈਮਿਕ ਮੁੱਢਲੀ ਸਹਾਇਤਾ ਦੀ ਬਜਾਏ ਤੁਰੰਤ ਐਮਰਜੈਂਸੀ ਹਸਪਤਾਲ ਜਾਣਾ ਲਾਜ਼ਮੀ ਹੈ?',
    },
    options: {
      en: [
        'Deep wounds, severe burns, bone fractures, snake/scorpion bites, chest pain, or high unconscious fever',
        'Mild sneezing in morning',
        'Routine tiredness after reading',
        'Minor dry lips in winter',
      ],
      hi: [
        'गहरे घाव, गंभीर जलना, हड्डी टूटना, विषैले डंक, सीने का दर्द या बेहोशी वाला तेज बुखार',
        'सुबह की हल्की छींकें',
        'पढ़ने के बाद सामान्य थकान',
        'सर्दियों में होंठों का हल्का सूखना',
      ],
      pa: [
        'ਡੂੰਘੇ ਜ਼ਖ਼ਮ, ਗੰਭੀਰ ਸੜਨਾ, ਹੱਡੀ ਟੁੱਟਣਾ, ਜ਼ਹਿਰੀਲਾ ਡੰਗ, ਛਾਤੀ ਦਾ ਦਰਦ ਜਾਂ ਬੇਹੋਸ਼ੀ ਵਾਲਾ ਤੇਜ਼ ਬੁਖਾਰ',
        'ਸਵੇਰ ਦੀਆਂ ਹਲਕੀਆਂ ਛਿੱਕਾਂ',
        'ਪੜ੍ਹਨ ਤੋਂ ਬਾਅਦ ਆਮ ਥਕਾਵਟ',
        'ਸਰਦੀਆਂ ਵਿੱਚ ਬੁੱਲ੍ਹਾਂ ਦਾ ਹਲਕਾ ਸੁੱਕਣਾ',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'Biochemic remedies are supportive care for mild acute and wellness needs; life-threatening trauma, severe burns, poisoning, or chest pain require urgent hospital intervention.',
      hi: 'बायोकेमिक केवल हल्की समस्याओं में सहायक है; गंभीर चोट, हड्डी टूटने, विषैले डंक, सीने के दर्द या बेहोशी में बिना देरी अस्पताल पहुंचना अत्यंत आवश्यक है।',
      pa: 'ਬਾਇਓਕੈਮਿਕ ਸਿਰਫ਼ ਹਲਕੀਆਂ ਹਾਲਤਾਂ ਵਿੱਚ ਸਹਾਇਕ ਹੈ; ਗੰਭੀਰ ਸੱਟ, ਹੱਡੀ ਟੁੱਟਣ, ਜ਼ਹਿਰੀਲੇ ਡੰਗ, ਛਾਤੀ ਦੇ ਦਰਦ ਜਾਂ ਬੇਹੋਸ਼ੀ ਵਿੱਚ ਬਿਨਾਂ ਦੇਰੀ ਹਸਪਤਾਲ ਜਾਣਾ ਜ਼ਰੂਰੀ ਹੈ।',
    },
  },
];
