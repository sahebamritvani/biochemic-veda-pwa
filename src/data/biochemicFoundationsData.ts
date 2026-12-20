import { Language } from '../types';

export interface TrilingualText {
  en: string;
  hi: string;
  pa: string;
}

export interface TimelineEntry {
  year: string;
  title: TrilingualText;
  detail: TrilingualText;
}

export interface ChemicalGroupEntry {
  id: string;
  count: number;
  name: TrilingualText;
  role: TrilingualText;
  salts: Array<{
    id: string;
    label: string;
    formula: string;
  }>;
}

export interface PotencyEntry {
  potency: string;
  dilution: string;
  usage: TrilingualText;
}

export interface NewEraComboEntry {
  code: string;
  saltIds: string[];
  saltLabels: string[];
  focus: TrilingualText;
  seasonal?: TrilingualText;
}

export interface CareySpectrumEntry {
  sign: string;
  signLocalized: TrilingualText;
  dates: string;
  planet: TrilingualText;
  element: TrilingualText;
  saltId: string;
  saltLabel: string;
  colorName: TrilingualText;
  colorHex: string;
  wavelength?: string;
  frequency?: string;
  keyTheme: TrilingualText;
  esotericVitamin: string;
  correctionNote?: TrilingualText;
}

export interface SourceAuditEntry {
  id: string;
  sourceLabel: TrilingualText;
  status: 'verified' | 'partial_corrected' | 'rejected';
  statusLabel: TrilingualText;
  extracted: TrilingualText;
  excluded: TrilingualText;
}

export interface VerifiedQuizQuestion {
  id: string;
  saltId?: string;
  topic: 'history' | 'chemistry' | 'tongue' | 'symptom' | 'modality' | 'safety';
  question: TrilingualText;
  options: Array<{
    id: string;
    label: TrilingualText;
  }>;
  correctOptionId: string;
  explanation: TrilingualText;
}

export const BIOCHEMIC_HISTORY = {
  heading: {
    en: 'What is Biochemic Medicine? Origin, Founder & Timeline',
    hi: 'जैव-चिकित्सा (बायोकेमिक मेडिसिन) क्या है? उत्पत्ति, खोजकर्ता और इतिहास',
    pa: 'ਬਾਇਓਕੈਮਿਕ ਮੈਡੀਸਨ ਕੀ ਹੈ? ਉਤਪਤੀ, ਖੋਜਕਰਤਾ ਅਤੇ ਇਤਿਹਾਸ',
  } as TrilingualText,
  definition: {
    en: 'Biochemic Medicine (Dr. Schüssler’s Cellular Therapy) uses 12 inorganic mineral ("tissue" or "cell") salts naturally found in human blood and tissue ash. Roughly 1/20th of body matter consists of these inorganic minerals, while the remainder is water and organic substances. In classical Biochemic theory, water and organic matter remain inert without balanced inorganic cell salts; deficiency disturbs cellular molecular motion and metabolism, so supplying fine triturated doses supports normal tissue function.',
    hi: 'जैव-चिकित्सा (डॉ. शूसलर की कोशिकीय चिकित्सा) मानव रक्त और ऊतकों की राख में प्राकृतिक रूप से पाए जाने वाले 12 अकार्बनिक खनिज (“टिश्यू” या “सेल”) लवणों पर आधारित है। शरीर के कुल पदार्थ का लगभग 1/20वां भाग ये खनिज लवण होते हैं और शेष जल तथा कार्बनिक पदार्थ हैं। शास्त्रीय सिद्धांत के अनुसार, संतुलित अकार्बनिक लवणों के बिना जल व कार्बनिक तत्व निष्क्रिय रहते हैं; इनकी कमी से कोशिकीय आणविक गति बिगड़ती है और सूक्ष्म ट्रिट्यूरेटेड (पिसे हुए) लवण सामान्य ऊतक संतुलन में सहायता करते हैं।',
    pa: 'ਬਾਇਓਕੈਮਿਕ ਮੈਡੀਸਨ (ਡਾ. ਸ਼ੂਸਲਰ ਦੀ ਸੈੱਲ ਥੈਰੇਪੀ) ਮਨੁੱਖੀ ਖੂਨ ਅਤੇ ਟਿਸ਼ੂਆਂ ਦੀ ਰਾਖ ਵਿੱਚ ਕੁਦਰਤੀ ਤੌਰ ’ਤੇ ਮਿਲਣ ਵਾਲੇ 12 ਅਕਾਰਬਨਿਕ ਖਣਿਜ (“ਟਿਸ਼ੂ” ਜਾਂ “ਸੈੱਲ”) ਲੂਣਾਂ ’ਤੇ ਆਧਾਰਿਤ ਹੈ। ਸਰੀਰ ਦੇ ਲਗਭਗ 1/20ਵੇਂ ਹਿੱਸੇ ਵਿੱਚ ਇਹ ਖਣਿਜ ਲੂਣ ਹੁੰਦੇ ਹਨ ਅਤੇ ਬਾਕੀ ਪਾਣੀ ਤੇ ਕਾਰਬਨਿਕ ਪਦਾਰਥ ਹਨ। ਸ਼ਾਸਤਰੀ ਸਿਧਾਂਤ ਅਨੁਸਾਰ, ਸੰਤੁਲਿਤ ਖਣਿਜ ਲੂਣਾਂ ਤੋਂ ਬਿਨਾਂ ਪਾਣੀ ਅਤੇ ਕਾਰਬਨਿਕ ਤੱਤ ਨਿਸ਼ਕ੍ਰਿਅ ਰਹਿੰਦੇ ਹਨ; ਇਨ੍ਹਾਂ ਦੀ ਕਮੀ ਸੈੱਲਾਂ ਦੀ ਗਤੀਵਿਧੀ ਵਿਗਾੜਦੀ ਹੈ ਅਤੇ ਬਾਰੀਕ ਟ੍ਰਿਟਿਊਰੇਟਿਡ ਖੁਰਾਕਾਂ ਸਧਾਰਨ ਟਿਸ਼ੂ ਸੰਤੁਲਨ ਵਿੱਚ ਮਦਦ ਕਰਦੀਆਂ ਹਨ।',
  } as TrilingualText,
  founder: {
    name: 'Dr. Wilhelm Heinrich Schüssler (Schuessler)',
    dates: 'August 21, 1821 – March 30, 1898',
    birthPlace: {
      en: 'Born in Bad Zwischenahn, Germany; practiced in Oldenburg (died aged 76).',
      hi: 'जन्म: बैड ज़्विचेनान, जर्मनी; चिकित्सा अभ्यास: ओल्डेनबर्ग (76 वर्ष की आयु में निधन)।',
      pa: 'ਜਨਮ: ਬੈਡ ਜ਼ਵਿਚੇਨਾਨ, ਜਰਮਨੀ; ਡਾਕਟਰੀ ਅਭਿਆਸ: ਓਲਡੇਨਬਰਗ (76 ਸਾਲ ਦੀ ਉਮਰ ਵਿੱਚ ਦਿਹਾਂਤ)।',
    } as TrilingualText,
    bio: {
      en: 'Originally a schoolteacher and gifted linguist, Schüssler studied medicine in Paris, Berlin, Giessen, and Prague. Licensed in 1859, he practiced homeopathy in Oldenburg. Drawing on cellular pathology and physiological chemistry, he distilled hundreds of remedies down to 12 essential inorganic tissue salts in 1873.',
      hi: 'आरंभ में एक शिक्षक और भाषाविद, डॉ. शूसलर ने पेरिस, बर्लिन, गीसेन और प्राग में चिकित्सा की शिक्षा प्राप्त की। 1859 में लाइसेंस मिलने के बाद उन्होंने ओल्डेनबर्ग में होम्योपैथी का अभ्यास किया। कोशिकीय विकृति विज्ञान और शरीर-रसायन विज्ञान से प्रेरित होकर उन्होंने 1873 में 12 अनिवार्य अकार्बनिक टिश्यू साल्ट्स की प्रणाली प्रस्तुत की।',
      pa: 'ਸ਼ੁਰੂ ਵਿੱਚ ਇੱਕ ਅਧਿਆਪਕ ਅਤੇ ਭਾਸ਼ਾ ਵਿਗਿਆਨੀ, ਡਾ. ਸ਼ੂਸਲਰ ਨੇ ਪੈਰਿਸ, ਬਰਲਿਨ, ਗੀਸਨ ਅਤੇ ਪ੍ਰਾਗ ਵਿੱਚ ਡਾਕਟਰੀ ਦੀ ਪੜ੍ਹਾਈ ਕੀਤੀ। 1859 ਵਿੱਚ ਲਾਇਸੈਂਸ ਮਿਲਣ ਤੋਂ ਬਾਅਦ ਉਨ੍ਹਾਂ ਨੇ ਓਲਡੇਨਬਰਗ ਵਿੱਚ ਹੋਮਿਓਪੈਥੀ ਦਾ ਅਭਿਆਸ ਕੀਤਾ। ਸੈੱਲ ਪੈਥੋਲੋਜੀ ਅਤੇ ਫਿਜ਼ੀਓਲੋਜੀਕਲ ਕੈਮਿਸਟਰੀ ਦੇ ਆਧਾਰ ’ਤੇ ਉਨ੍ਹਾਂ ਨੇ 1873 ਵਿੱਚ 12 ਜ਼ਰੂਰੀ ਅਕਾਰਬਨਿਕ ਟਿਸ਼ੂ ਸਾਲਟਸ ਦੀ ਪ੍ਰਣਾਲੀ ਪੇਸ਼ ਕੀਤੀ।',
    } as TrilingualText,
  },
  precursors: [
    {
      name: 'Jacob Moleschott (1852)',
      note: {
        en: 'Dutch physiologist who emphasized that inorganic mineral salts are indispensable building blocks of living human tissues.',
        hi: 'डच शरीर-विज्ञानी जिन्होंने स्पष्ट किया कि अकार्बनिक खनिज लवण जीवित मानव ऊतकों के अनिवार्य आधार हैं।',
        pa: 'ਡੱਚ ਸਰੀਰ-ਵਿਗਿਆਨੀ ਜਿਨ੍ਹਾਂ ਨੇ ਦੱਸਿਆ ਕਿ ਅਕਾਰਬਨਿਕ ਖਣਿਜ ਲੂਣ ਜੀਵਿਤ ਮਨੁੱਖੀ ਟਿਸ਼ੂਆਂ ਦੇ ਲਾਜ਼ਮੀ ਆਧਾਰ ਹਨ।',
      } as TrilingualText,
    },
    {
      name: 'Rudolf Virchow (1858)',
      note: {
        en: 'German physician whose landmark Cellular Pathology showed that disease originates in altered states of individual living cells.',
        hi: 'जर्मन चिकित्सक जिनकी ‘सेलुलर पैथोलॉजी’ ने सिद्ध किया कि रोग की शुरुआत जीवित कोशिकाओं के असंतुलन से होती है।',
        pa: 'ਜਰਮਨ ਡਾਕਟਰ ਜਿਨ੍ਹਾਂ ਦੀ ‘ਸੈਲੂਲਰ ਪੈਥੋਲੋਜੀ’ ਨੇ ਦਰਸਾਇਆ ਕਿ ਰੋਗ ਦੀ ਸ਼ੁਰੂਆਤ ਜੀਵਿਤ ਸੈੱਲਾਂ ਦੇ ਅਸੰਤੁਲਨ ਨਾਲ ਹੁੰਦੀ ਹੈ।',
      } as TrilingualText,
    },
    {
      name: 'Samuel Hahnemann',
      note: {
        en: 'Founder of homeopathy. Schüssler kept Hahnemann’s gentle decimal trituration process, while substituting minerals physiologically rather than strictly following “like cures like”.',
        hi: 'होम्योपैथी के जनक। डॉ. शूसलर ने हैनिमैन की सूक्ष्म दशमलव ट्रिट्यूरेशन विधि अपनाई, किंतु “समः समं शमयति” के बजाय शरीर-क्रियात्मक खनिज पूर्ति का सिद्धांत चुना।',
        pa: 'ਹੋਮਿਓਪੈਥੀ ਦੇ ਜਨਕ। ਡਾ. ਸ਼ੂਸਲਰ ਨੇ ਹੈਨੀਮੈਨ ਦੀ ਬਾਰੀਕ ਦਸ਼ਮਲਵ ਟ੍ਰਿਟਿਊਰੇਸ਼ਨ ਵਿਧੀ ਅਪਣਾਈ, ਪਰ “ਸਮਾਨ ਹੀ ਸਮਾਨ ਦਾ ਇਲਾਜ” ਦੀ ਬਜਾਏ ਸਰੀਰਕ ਖਣਿਜ ਪੂਰਤੀ ਦਾ ਸਿਧਾਂਤ ਚੁਣਿਆ।',
      } as TrilingualText,
    },
  ],
  timeline: [
    {
      year: '1852',
      title: { en: 'Moleschott’s Mineral Principle', hi: 'मोलेशॉट का खनिज सिद्धांत', pa: 'ਮੋਲੇਸ਼ੌਟ ਦਾ ਖਣਿਜ ਸਿਧਾਂਤ' },
      detail: {
        en: 'Highlighted the vital physiological role of inorganic tissue salts in human structure and vitality.',
        hi: 'मानव शरीर की संरचना और जीवनशक्ति में अकार्बनिक खनिज लवणों की अनिवार्य भूमिका रेखांकित की।',
        pa: 'ਮਨੁੱਖੀ ਢਾਂਚੇ ਅਤੇ ਜੀਵਨ ਸ਼ਕਤੀ ਵਿੱਚ ਅਕਾਰਬਨਿਕ ਖਣਿਜ ਲੂਣਾਂ ਦੀ ਅਹਿਮ ਭੂਮਿਕਾ ਉਜਾਗਰ ਕੀਤੀ।',
      },
    },
    {
      year: '1858',
      title: { en: 'Virchow’s Cellular Pathology', hi: 'विरचो की कोशिकीय पैथोलॉजी', pa: 'ਵਿਰਚੋ ਦੀ ਸੈਲੂਲਰ ਪੈਥੋਲੋਜੀ' },
      detail: {
        en: 'Established that every health disturbance reflects altered function within cells.',
        hi: 'स्थापित किया कि स्वास्थ्य विकार का मूल कोशिकीय स्तर के परिवर्तन में निहित है।',
        pa: 'ਸਥਾਪਿਤ ਕੀਤਾ ਕਿ ਸਿਹਤ ਵਿਗਾੜ ਦੀ ਜੜ੍ਹ ਸੈੱਲਾਂ ਦੇ ਅੰਦਰੂਨੀ ਬਦਲਾਅ ਵਿੱਚ ਹੁੰਦੀ ਹੈ।',
      },
    },
    {
      year: '1859',
      title: { en: 'Dr. Schüssler Licensed', hi: 'डॉ. शूसलर को चिकित्सा लाइसेंस', pa: 'ਡਾ. ਸ਼ੂਸਲਰ ਨੂੰ ਡਾਕਟਰੀ ਲਾਇਸੈਂਸ' },
      detail: {
        en: 'Began homeopathic medical practice in Oldenburg, Germany after training in Paris, Berlin, Giessen & Prague.',
        hi: 'पेरिस, बर्लिन, गीसेन और प्राग में अध्ययन के बाद ओल्डेनबर्ग में अभ्यास आरंभ किया।',
        pa: 'ਪੈਰਿਸ, ਬਰਲਿਨ, ਗੀਸਨ ਅਤੇ ਪ੍ਰਾਗ ਵਿੱਚ ਪੜ੍ਹਾਈ ਮਗਰੋਂ ਓਲਡੇਨਬਰਗ ਵਿੱਚ ਅਭਿਆਸ ਸ਼ੁਰੂ ਕੀਤਾ।',
      },
    },
    {
      year: 'Mar 1873',
      title: { en: 'First Announcement of 12 Salts', hi: '12 लवणों की प्रथम घोषणा', pa: '12 ਲੂਣਾਂ ਦੀ ਪਹਿਲੀ ਘੋਸ਼ਣਾ' },
      detail: {
        en: 'Published his German homeopathic journal paper introducing the 12 Biochemic tissue remedies.',
        hi: 'जर्मन होम्योपैथिक पत्रिका में 12 बायोकेमिक टिश्यू साल्ट्स का पहला शोध लेख प्रकाशित किया।',
        pa: 'ਜਰਮਨ ਹੋਮਿਓਪੈਥਿਕ ਜਰਨਲ ਵਿੱਚ 12 ਬਾਇਓਕੈਮਿਕ ਟਿਸ਼ੂ ਸਾਲਟਸ ਦਾ ਪਹਿਲਾ ਲੇਖ ਪ੍ਰਕਾਸ਼ਿਤ ਕੀਤਾ।',
      },
    },
    {
      year: '1874',
      title: { en: 'Eine abgekürzte Therapie', hi: 'संक्षिप्त चिकित्सा (पुस्तक)', pa: 'ਸੰਖੇਪ ਇਲਾਜ (ਕਿਤਾਬ)' },
      detail: {
        en: 'Published “An Abridged Therapy”, formalizing Biochemic cellular therapeutics worldwide.',
        hi: '“एन एब्रिज्ड थेरेपी” प्रकाशित कर जैव-चिकित्सा पद्धति को विश्वभर में व्यवस्थित किया।',
        pa: '“ਐਨ ਐਬ੍ਰਿਜਡ ਥੈਰੇਪੀ” ਪ੍ਰਕਾਸ਼ਿਤ ਕਰਕੇ ਬਾਇਓਕੈਮਿਕ ਪ੍ਰਣਾਲੀ ਨੂੰ ਦੁਨੀਆ ਭਰ ਵਿੱਚ ਪੇਸ਼ ਕੀਤਾ।',
      },
    },
    {
      year: '1888',
      title: { en: 'Boericke & Dewey Compendium', hi: 'बोरिक एवं ड्यूई का ग्रंथ', pa: 'ਬੋਰਿਕ ਅਤੇ ਡਿਊਈ ਦਾ ਗ੍ਰੰਥ' },
      detail: {
        en: 'Published “The Twelve Tissue Remedies of Schüssler”, bringing the system to English-speaking practitioners.',
        hi: '“द ट्वेल्व टिश्यू रेमेडीज़ ऑफ़ शूसलर” ने इस पद्धति को अंग्रेज़ी जगत में लोकप्रिय बनाया।',
        pa: '“ਦ ਟਵੈਲਵ ਟਿਸ਼ੂ ਰੈਮਿਡੀਜ਼ ਆਫ਼ ਸ਼ੂਸਲਰ” ਨੇ ਇਸ ਪ੍ਰਣਾਲੀ ਨੂੰ ਅੰਗਰੇਜ਼ੀ ਜਗਤ ਵਿੱਚ ਪ੍ਰਸਿੱਧ ਕੀਤਾ।',
      },
    },
    {
      year: '1894',
      title: { en: 'Dr. George W. Carey', hi: 'डॉ. जॉर्ज डब्ल्यू. कैरी', pa: 'ਡਾ. ਜਾਰਜ ਡਬਲਯੂ. ਕੈਰੀ' },
      detail: {
        en: 'Authored “The Biochemic System of Medicine” (1845–1924). Memorial 1932 edition with Inez Eudora Perry added zodiac & color-spectrum symbolism.',
        hi: '“द बायोकेमिक सिस्टम ऑफ़ मेडिसिन” लिखी; 1932 के स्मृति संस्करण में राशि व वर्ण-स्पेक्ट्रम प्रतीकवाद जोड़ा गया।',
        pa: '“ਦ ਬਾਇਓਕੈਮਿਕ ਸਿਸਟਮ ਆਫ਼ ਮੈਡੀਸਨ” ਲਿਖੀ; 1932 ਦੇ ਯਾਦਗਾਰੀ ਐਡੀਸ਼ਨ ਵਿੱਚ ਰਾਸ਼ੀ ਅਤੇ ਰੰਗ-ਸਪੈਕਟ੍ਰਮ ਪ੍ਰਤੀਕਵਾਦ ਜੁੜਿਆ।',
      },
    },
    {
      year: '1897',
      title: { en: 'Dr. William Boericke Treatise', hi: 'डॉ. विलियम बोरिक का ग्रंथ', pa: 'ਡਾ. ਵਿਲੀਅਮ ਬੋਰਿਕ ਦਾ ਗ੍ਰੰਥ' },
      detail: {
        en: 'Published “The Treatment of Disease with the Twelve Tissue Remedies” in San Francisco (public-domain classic).',
        hi: 'सैन फ्रांसिस्को में “द ट्रीटमेंट ऑफ़ डिज़ीज़ विद द ट्वेल्व टिश्यू रेमेडीज़” प्रकाशित हुई (पब्लिक-डोमेन क्लासिक)।',
        pa: 'ਸੈਨ ਫਰਾਂਸਿਸਕੋ ਵਿੱਚ “ਦ ਟ੍ਰੀਟਮੈਂਟ ਆਫ਼ ਡਿਜ਼ੀਜ਼ ਵਿਦ ਦ ਟਵੈਲਵ ਟਿਸ਼ੂ ਰੈਮਿਡੀਜ਼” ਪ੍ਰਕਾਸ਼ਿਤ ਹੋਈ (ਪਬਲਿਕ-ਡੋਮੇਨ ਕਲਾਸਿਕ)।',
      },
    },
  ] as TimelineEntry[],
  searchKeywords: [
    'history', 'discover', 'discovered', 'founder', 'schussler', 'schuessler',
    '1873', '1874', '1821', '1898', '1852', '1858', '1888', '1897', '1894',
    'moleschott', 'virchow', 'hahnemann', 'boericke', 'carey', 'oldenburg',
    'trituration', 'potency', '6x', '3x', '12x', 'chemical group', 'phosphates',
    'chlorides', 'sulphates', 'chlorate', 'poison', 'who made', 'when was',
    'इतिहास', 'खोज', 'किसने', 'कब', 'शूसलर', 'ट्रिट्यूरेशन', 'पोटेंसी', 'पोटेशियम क्लोरेट',
    'ਇਤਿਹਾਸ', 'ਖੋਜ', 'ਕਿਸਨੇ', 'ਕਦੋਂ', 'ਸ਼ੂਸਲਰ', 'ਟ੍ਰਿਟਿਊਰੇਸ਼ਨ', 'ਪੋਟੈਂਸੀ',
  ],
};

export const CHEMICAL_GROUPS: ChemicalGroupEntry[] = [
  {
    id: 'phosphates',
    count: 5,
    name: { en: '5 Phosphates', hi: '5 फॉस्फेट (Phosphates)', pa: '5 ਫਾਸਫੇਟ (Phosphates)' },
    role: {
      en: 'Cell building, nerve nutrition, bone formation, oxygen binding, muscle relaxation & acid neutralization.',
      hi: 'कोशिका निर्माण, तंत्रिका पोषण, अस्थि विकास, ऑक्सीजन वहन, पेशी शिथिलता और अम्ल संतुलन।',
      pa: 'ਸੈੱਲ ਨਿਰਮਾਣ, ਨਸਾਂ ਦਾ ਪੋਸ਼ਣ, ਹੱਡੀਆਂ ਦਾ ਵਿਕਾਸ, ਆਕਸੀਜਨ ਵਾਹਕ, ਪੱਠਿਆਂ ਦਾ ਆਰਾਮ ਅਤੇ ਐਸਿਡ ਸੰਤੁਲਨ।',
    },
    salts: [
      { id: 'calc-phos', label: 'Calc. Phos.', formula: 'CaHPO₄·2H₂O' },
      { id: 'ferr-phos', label: 'Ferr. Phos.', formula: 'FePO₄·4H₂O' },
      { id: 'kali-phos', label: 'Kali Phos.', formula: 'KH₂PO₄' },
      { id: 'mag-phos', label: 'Mag. Phos.', formula: 'MgHPO₄·3H₂O' },
      { id: 'nat-phos', label: 'Nat. Phos.', formula: 'Na₂HPO₄·12H₂O' },
    ],
  },
  {
    id: 'chlorides',
    count: 2,
    name: { en: '2 Chlorides', hi: '2 क्लोराइड (Chlorides)', pa: '2 ਕਲੋਰਾਈਡ (Chlorides)' },
    role: {
      en: 'Fibrin metabolism (second stage of inflammation) and body-wide water distribution.',
      hi: 'फाइब्रिन संतुलन (सूजन का दूसरा चरण) और पूरे शरीर में जल का वितरण।',
      pa: 'ਫਾਈਬ੍ਰਿਨ ਸੰਤੁਲਨ (ਸੋਜ ਦਾ ਦੂਜਾ ਪੜਾਅ) ਅਤੇ ਸਾਰੇ ਸਰੀਰ ਵਿੱਚ ਪਾਣੀ ਦੀ ਵੰਡ।',
    },
    salts: [
      { id: 'kali-mur', label: 'Kali Mur.', formula: 'KCl' },
      { id: 'nat-mur', label: 'Nat. Mur.', formula: 'NaCl' },
    ],
  },
  {
    id: 'sulphates',
    count: 3,
    name: { en: '3 Sulphates', hi: '3 सल्फेट (Sulphates)', pa: '3 ਸਲਫੇਟ (Sulphates)' },
    role: {
      en: 'Cellular waste clearance, suppuration stage, internal cellular respiration & bile/excess-fluid elimination.',
      hi: 'कोशिकीय अपशिष्ट निस्तारण, पीप का चरण, आंतरिक श्वसन और पित्त व अतिरिक्त द्रव निष्कासन।',
      pa: 'ਸੈੱਲਾਂ ਦੇ ਕਚਰੇ ਦਾ ਨਿਕਾਸ, ਪੀਪ ਦਾ ਪੜਾਅ, ਅੰਦਰੂਨੀ ਸਾਹ ਅਤੇ ਪਿੱਤ/ਵਾਧੂ ਤਰਲ ਦਾ ਨਿਕਾਸ।',
    },
    salts: [
      { id: 'calc-sulph', label: 'Calc. Sulph.', formula: 'CaSO₄·2H₂O' },
      { id: 'kali-sulph', label: 'Kali Sulph.', formula: 'K₂SO₄' },
      { id: 'nat-sulph', label: 'Nat. Sulph.', formula: 'Na₂SO₄' },
    ],
  },
  {
    id: 'fluoride',
    count: 1,
    name: { en: '1 Fluoride', hi: '1 फ्लोराइड (Fluoride)', pa: '1 ਫਲੋਰਾਈਡ (Fluoride)' },
    role: {
      en: 'Elastic fibers, blood vessel walls, ligaments, tooth enamel & outer bone surfaces.',
      hi: 'लचीले ऊतक, रक्तवाहिकाओं की दीवारें, स्नायुबंधन, दाँतों का इनेमल और अस्थि सतह।',
      pa: 'ਲਚਕੀਲੇ ਟਿਸ਼ੂ, ਖੂਨ ਦੀਆਂ ਨਾੜੀਆਂ ਦੀਆਂ ਕੰਧਾਂ, ਲਿਗਾਮੈਂਟ, ਦੰਦਾਂ ਦਾ ਇਨੇਮਲ ਅਤੇ ਹੱਡੀ ਦੀ ਸਤਹ।',
    },
    salts: [{ id: 'calc-fluor', label: 'Calc. Fluor.', formula: 'CaF₂' }],
  },
  {
    id: 'silicate',
    count: 1,
    name: { en: '1 Silicic Oxide', hi: '1 सिलिकिक ऑक्साइड (Silica)', pa: '1 ਸਿਲੀਕਿਕ ਆਕਸਾਈਡ (Silica)' },
    role: {
      en: 'Connective tissue structure, skin, hair, nails, nerve sheaths & maturation of pus/foreign matter.',
      hi: 'संयोजी ऊतक, त्वचा, बाल, नाखून, तंत्रिका आवरण और फोड़े/अवांछित तत्वों को बाहर निकालना।',
      pa: 'ਕਨੈਕਟਿਵ ਟਿਸ਼ੂ, ਚਮੜੀ, ਵਾਲ, ਨਹੁੰ, ਨਸਾਂ ਦੇ ਢੱਕਣ ਅਤੇ ਫੋੜੇ/ਬਾਹਰੀ ਤੱਤਾਂ ਦਾ ਨਿਕਾਸ।',
    },
    salts: [{ id: 'silicea', label: 'Silicea', formula: 'SiO₂·xH₂O' }],
  },
];

export const TRITURATION_AND_DOSING = {
  heading: {
    en: 'Trituration (1X–12X), Classical Dosing & Chemical Safety',
    hi: 'ट्रिट्यूरेशन (1X–12X), शास्त्रीय खुराक और रासायनिक सुरक्षा',
    pa: 'ਟ੍ਰਿਟਿਊਰੇਸ਼ਨ (1X–12X), ਸ਼ਾਸਤਰੀ ਖੁਰਾਕ ਅਤੇ ਰਸਾਇਣਕ ਸੁਰੱਖਿਆ',
  } as TrilingualText,
  potencies: [
    {
      potency: '1X',
      dilution: '1 : 10',
      usage: {
        en: '1 part mineral salt finely ground with 9 parts milk sugar (lactose). Base decimal trituration; usually too coarse for general cellular uptake.',
        hi: '1 भाग खनिज लवण और 9 भाग दुग्ध शर्करा (लैक्टोज़) की सूक्ष्म पिसाई। मूल दशमलव मानक; सामान्यतः सीधे उपयोग से पहले और सूक्ष्म किया जाता है।',
        pa: '1 ਹਿੱਸਾ ਖਣਿਜ ਲੂਣ ਅਤੇ 9 ਹਿੱਸੇ ਲੈਕਟੋਜ਼ ਦੀ ਬਾਰੀਕ ਪਿਸਾਈ। ਮੂਲ ਦਸ਼ਮਲਵ ਮਾਪ; ਆਮ ਤੌਰ ’ਤੇ ਅੱਗੇ ਹੋਰ ਬਾਰੀਕ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।',
      },
    },
    {
      potency: '3X',
      dilution: '1 : 1,000',
      usage: {
        en: 'Lower/nutritional potency traditionally used for acute tissue demand or salts like Calc. Phos. and Kali Mur.',
        hi: 'तीव्र पोषण आवश्यकता और कैल्क फॉस या काली म्यूर जैसे लवणों के लिए पारंपरिक निम्न पोटेंसी।',
        pa: 'ਤੇਜ਼ ਪੋਸ਼ਣ ਲੋੜ ਅਤੇ ਕੈਲਕ ਫਾਸ ਜਾਂ ਕਾਲੀ ਮਿਊਰ ਵਰਗੇ ਲੂਣਾਂ ਲਈ ਰਵਾਇਤੀ ਹੇਠਲੀ ਪੋਟੈਂਸੀ।',
      },
    },
    {
      potency: '6X',
      dilution: '1 : 1,000,000',
      usage: {
        en: 'Standard everyday potency (one-millionth part) recommended across Boericke 1897 and classical New Era handbooks.',
        hi: 'दैनिक व सामान्य उपयोग के लिए मानक पोटेंसी (दस लाखवां भाग) — बोरिक 1897 व न्यू एरा पुस्तिका में सर्वाधिक अनुशंसित।',
        pa: 'ਰੋਜ਼ਾਨਾ ਅਤੇ ਸਧਾਰਨ ਵਰਤੋਂ ਲਈ ਮਿਆਰੀ ਪੋਟੈਂਸੀ (ਦਸ ਲੱਖਵਾਂ ਹਿੱਸਾ) — ਬੋਰਿਕ 1897 ਅਤੇ ਨਿਊ ਐਰਾ ਕਿਤਾਬਾਂ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਸਿਫਾਰਸ਼ ਕੀਤੀ।',
      },
    },
    {
      potency: '12X',
      dilution: '1 : 10¹²',
      usage: {
        en: 'Higher decimal potency traditionally chosen by practitioners for long-standing chronic, nervous, or deep constitutional patterns.',
        hi: 'दीर्घकालिक, तंत्रिका-संबंधी या गहरी संवैधानिक प्रवृत्तियों हेतु पारंपरिक उच्च पोटेंसी।',
        pa: 'ਲੰਬੇ ਸਮੇਂ ਦੀਆਂ, ਨਸਾਂ ਨਾਲ ਜੁੜੀਆਂ ਜਾਂ ਗਹਿਰੀਆਂ ਸਰੀਰਕ ਸਥਿਤੀਆਂ ਲਈ ਰਵਾਇਤੀ ਉੱਚ ਪੋਟੈਂਸੀ।',
      },
    },
  ] as PotencyEntry[],
  classicalRules: [
    {
      en: 'Classical New Era table: Adults 4 tablets · Children 2 tablets · Infants 1 tablet (crush and dissolve in a spoon of clean lukewarm water for ages 0–5; never give dry whole pills to infants).',
      hi: 'शास्त्रीय खुराक नियम: वयस्क 4 गोली · बच्चे 2 गोली · शिशु 1 गोली (0–5 वर्ष के बच्चों को हमेशा साफ़ गुनगुने पानी में घोलकर दें; सूखी साबुत गोली न दें)।',
      pa: 'ਸ਼ਾਸਤਰੀ ਖੁਰਾਕ ਨਿਯਮ: ਬਾਲਗ 4 ਗੋਲੀਆਂ · ਬੱਚੇ 2 ਗੋਲੀਆਂ · ਸ਼ਿਸ਼ੂ 1 ਗੋਲੀ (0–5 ਸਾਲ ਦੇ ਬੱਚਿਆਂ ਨੂੰ ਸਾਫ਼ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਦਿਓ; ਸੁੱਕੀ ਸਾਬਤ ਗੋਲੀ ਨਾ ਦਿਓ)।',
    },
    {
      en: 'Timing & alternation: Acute discomfort — every 30 min to 2 hrs (if alternating 2 salts, A on the hour, B on the half-hour). Chronic support — 3 times daily, at least 15 minutes away from food, coffee, mint, camphor, or strong odors.',
      hi: 'समय और अदल-बदल: तीव्र स्थिति में हर 30 मिनट से 2 घंटे (2 लवण हों तो A घंटे पर, B आधे घंटे पर)। दीर्घकालिक सहयोग में दिन में 3 बार, भोजन, कॉफी, पुदीना या कपूर से 15 मिनट दूर।',
      pa: 'ਸਮਾਂ ਅਤੇ ਵਾਰੀ: ਤੇਜ਼ ਸਥਿਤੀ ਵਿੱਚ ਹਰ 30 ਮਿੰਟ ਤੋਂ 2 ਘੰਟੇ (2 ਲੂਣ ਹੋਣ ਤਾਂ A ਘੰਟੇ ’ਤੇ, B ਅੱਧੇ ਘੰਟੇ ’ਤੇ)। ਲੰਬੇ ਸਮੇਂ ਦੇ ਸਹਿਯੋਗ ਲਈ ਦਿਨ ਵਿੱਚ 3 ਵਾਰ, ਭੋਜਨ, ਕੌਫੀ, ਪੁਦੀਨਾ ਜਾਂ ਕਪੂਰ ਤੋਂ 15 ਮਿੰਟ ਦੂਰ।',
    },
    {
      en: 'Hygiene rule (Boericke 1897): Use separate tumblers and spoons for different dissolved salts, keep tumblers covered, and mix fresh water solutions daily.',
      hi: 'स्वच्छता नियम (बोरिक 1897): अलग-अलग घुले लवणों के लिए अलग गिलास और चम्मच रखें, ढककर रखें और प्रतिदिन ताज़ा घोल बनाएं।',
      pa: 'ਸਫ਼ਾਈ ਨਿਯਮ (ਬੋਰਿਕ 1897): ਵੱਖ-ਵੱਖ ਘੋਲੇ ਲੂਣਾਂ ਲਈ ਵੱਖਰੇ ਗਲਾਸ ਅਤੇ ਚਮਚ ਵਰਤੋ, ਢੱਕ ਕੇ ਰੱਖੋ ਅਤੇ ਰੋਜ਼ ਤਾਜ਼ਾ ਘੋਲ ਬਣਾਓ।',
    },
    {
      en: 'External supportive forms: Dry crushed powder (e.g., Ferr. Phos. on minor cleansed scrapes), lotion (dissolved in cooled boiled water as compress), or simple salve (10 crushed tablets mixed well into 1 tsp petroleum jelly). Seek medical care for deep wounds, severe burns, or spreading infection.',
      hi: 'बाह्य सहयोगी प्रयोग: बारीक चूर्ण (साफ़ की गई हल्की खरोंच पर फेरम फॉस), लोशन (उबालकर ठंडे किए पानी में घोल की पट्टी), या सरल मरहम (10 कुटी गोलियाँ 1 चम्मच पेट्रोलियम जेली में)। गहरे घाव, गंभीर जलन या संक्रमण में तुरंत डॉक्टर से मिलें।',
      pa: 'ਬਾਹਰੀ ਸਹਿਯੋਗੀ ਵਰਤੋਂ: ਬਾਰੀਕ ਪਾਊਡਰ (ਸਾਫ਼ ਕੀਤੀ ਹਲਕੀ ਖਰੋਚ ’ਤੇ ਫੇਰਮ ਫਾਸ), ਲੋਸ਼ਨ (ਉਬਾਲ ਕੇ ਠੰਢੇ ਕੀਤੇ ਪਾਣੀ ਦੀ ਪੱਟੀ), ਜਾਂ ਸਾਦਾ ਮੱਲ੍ਹਮ (10 ਪੀਸੀਆਂ ਗੋਲੀਆਂ 1 ਚਮਚ ਪੈਟਰੋਲੀਅਮ ਜੈਲੀ ਵਿੱਚ)। ਡੂੰਘੇ ਜ਼ਖ਼ਮ, ਗੰਭੀਰ ਸੜਨ ਜਾਂ ਇਨਫੈਕਸ਼ਨ ਵਿੱਚ ਤੁਰੰਤ ਡਾਕਟਰ ਨੂੰ ਦਿਖਾਓ।',
    },
  ] as TrilingualText[],
  safetyWarnings: [
    {
      title: {
        en: 'Critical Warning: Kali Muriaticum (KCl) ≠ Potassium Chlorate',
        hi: 'गंभीर चेतावनी: काली म्यूरिएटिकम (KCl) ≠ पोटेशियम क्लोरेट',
        pa: 'ਗੰਭੀਰ ਚੇਤਾਵਨੀ: ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ (KCl) ≠ ਪੋਟੈਸ਼ੀਅਮ ਕਲੋਰੇਟ',
      },
      detail: {
        en: 'Kali Muriaticum is potassium chloride (KCl). It must NEVER be confused with potassium chlorate, which is a dangerous poison.',
        hi: 'काली म्यूरिएटिकम पोटेशियम क्लोराइड (KCl) है। इसे कभी भी पोटेशियम क्लोरेट न समझें — पोटेशियम क्लोरेट एक खतरनाक विष है।',
        pa: 'ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ ਪੋਟੈਸ਼ੀਅਮ ਕਲੋਰਾਈਡ (KCl) ਹੈ। ਇਸਨੂੰ ਕਦੇ ਵੀ ਪੋਟੈਸ਼ੀਅਮ ਕਲੋਰੇਟ ਨਾ ਸਮਝੋ — ਉਹ ਇੱਕ ਖ਼ਤਰਨਾਕ ਜ਼ਹਿਰ ਹੈ।',
      },
    },
    {
      title: {
        en: 'Chemical Correction: Ferrum Phosphoricum ≠ Ferrous Sulphate',
        hi: 'रासायनिक सुधार: फेरम फॉस्फोरिकम ≠ फेरस सल्फेट',
        pa: 'ਰਸਾਇਣਕ ਸੁਧਾਰ: ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ ≠ ਫੇਰਸ ਸਲਫੇਟ',
      },
      detail: {
        en: 'The Biochemic iron salt is Ferrum Phosphoricum (iron phosphate, FePO₄·4H₂O). Do NOT confuse it with ferrous sulphate (a harsh industrial/iron supplement salt erroneously printed in one reviewed astro-vitamin paper).',
        hi: 'जैव-चिकित्सा का लौह लवण फेरम फॉस्फोरिकम (आयरन फॉस्फेट, FePO₄·4H₂O) है। इसे फेरस सल्फेट से कभी भ्रमित न करें (एक समीक्षा लेख में यह त्रुटिपूर्ण नाम छपा था)।',
        pa: 'ਬਾਇਓਕੈਮਿਕ ਲੋਹ ਲੂਣ ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ (ਆਇਰਨ ਫਾਸਫੇਟ, FePO₄·4H₂O) ਹੈ। ਇਸਨੂੰ ਫੇਰਸ ਸਲਫੇਟ ਨਾਲ ਕਦੇ ਨਾ ਮਿਲਾਓ (ਇੱਕ ਸਮੀਖਿਆ ਲੇਖ ਵਿੱਚ ਇਹ ਗ਼ਲਤ ਨਾਮ ਛਪਿਆ ਸੀ)।',
      },
    },
    {
      title: {
        en: 'Pediatric & Emergency Rule: If in Doubt, Consult Your Doctor',
        hi: 'बाल सुरक्षा नियम: कोई भी संदेह होने पर तुरंत डॉक्टर से मिलें',
        pa: 'ਬਾਲ ਸੁਰੱਖਿਆ ਨਿਯਮ: ਕੋਈ ਵੀ ਸ਼ੱਕ ਹੋਣ ’ਤੇ ਤੁਰੰਤ ਡਾਕਟਰ ਨਾਲ ਸੰਪਰਕ ਕਰੋ',
      },
      detail: {
        en: 'As emphasized in classical family guides: tissue salts are gentle supportive wellness aids. High fever (>104°F), chest pain, breathing distress, blue lips, severe dehydration, stiff neck, unconsciousness, or serious infection require immediate hospital care.',
        hi: 'टिश्यू साल्ट्स केवल कोमल सहायक स्वास्थ्य साधन हैं। तेज़ बुखार (>104°F), सीने में दर्द, साँस लेने में तकलीफ, होंठ नीले पड़ना, गंभीर निर्जलीकरण, बेहोशी या गंभीर संक्रमण में तुरंत अस्पताल जाएं।',
        pa: 'ਟਿਸ਼ੂ ਸਾਲਟਸ ਸਿਰਫ਼ ਨਰਮ ਸਹਿਯੋਗੀ ਸਾਧਨ ਹਨ। ਤੇਜ਼ ਬੁਖਾਰ (>104°F), ਛਾਤੀ ਵਿੱਚ ਦਰਦ, ਸਾਹ ਲੈਣ ਵਿੱਚ ਤਕਲੀਫ਼, ਬੁੱਲ੍ਹ ਨੀਲੇ ਪੈਣਾ, ਪਾਣੀ ਦੀ ਗੰਭੀਰ ਕਮੀ, ਬੇਹੋਸ਼ੀ ਜਾਂ ਗੰਭੀਰ ਇਨਫੈਕਸ਼ਨ ਵਿੱਚ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ।',
      },
    },
  ],
};

export const NEW_ERA_COMBINATIONS: NewEraComboEntry[] = [
  {
    code: 'A',
    saltIds: ['ferr-phos', 'kali-phos', 'mag-phos'],
    saltLabels: ['Ferr. Phos.', 'Kali Phos.', 'Mag. Phos.'],
    focus: {
      en: 'Neuralgia, neuritis, sciatica and nerve-pain comfort.',
      hi: 'तंत्रिकाशूल (न्यूराल्जिया), न्यूरिटिस और साइटिका में आराम।',
      pa: 'ਨਸਾਂ ਦਾ ਦਰਦ (ਨਿਊਰਾਲਜੀਆ), ਨਿਊਰਾਈਟਿਸ ਅਤੇ ਸਾਈਟਿਕਾ ਵਿੱਚ ਆਰਾਮ।',
    },
  },
  {
    code: 'B',
    saltIds: ['calc-phos', 'kali-phos', 'ferr-phos'],
    saltLabels: ['Calc. Phos.', 'Kali Phos.', 'Ferr. Phos.'],
    focus: {
      en: 'General debility, nervous exhaustion and recovery after illness.',
      hi: 'सामान्य कमज़ोरी, मानसिक थकान और बीमारी के बाद स्वास्थ्य लाभ।',
      pa: 'ਆਮ ਕਮਜ਼ੋਰੀ, ਨਸਾਂ ਦੀ ਥਕਾਵਟ ਅਤੇ ਬਿਮਾਰੀ ਤੋਂ ਬਾਅਦ ਰਿਕਵਰੀ।',
    },
  },
  {
    code: 'C',
    saltIds: ['mag-phos', 'nat-phos', 'nat-sulph', 'silicea'],
    saltLabels: ['Mag. Phos.', 'Nat. Phos.', 'Nat. Sulph.', 'Silicea'],
    focus: {
      en: 'Acidity, heartburn and acid dyspepsia support.',
      hi: 'एसिडिटी, सीने की जलन और अम्लीय अपच में सहयोग।',
      pa: 'ਐਸੀਡਿਟੀ, ਛਾਤੀ ਦੀ ਜਲਣ ਅਤੇ ਖੱਟੀ ਬਦਹਜ਼ਮੀ ਵਿੱਚ ਸਹਿਯੋਗ।',
    },
  },
  {
    code: 'D',
    saltIds: ['kali-mur', 'kali-sulph', 'calc-sulph', 'silicea'],
    saltLabels: ['Kali Mur.', 'Kali Sulph.', 'Calc. Sulph.', 'Silicea'],
    focus: {
      en: 'Minor skin ailments, scalp eruptions, eczema, acne and scaling.',
      hi: 'सामान्य त्वचा समस्याएँ, पपड़ी, एक्जिमा और मुँहासे।',
      pa: 'ਆਮ ਚਮੜੀ ਸਮੱਸਿਆਵਾਂ, ਛਿਲਕੇ, ਐਕਜ਼ੀਮਾ ਅਤੇ ਫਿੰਸੀਆਂ।',
    },
  },
  {
    code: 'E',
    saltIds: ['calc-phos', 'mag-phos', 'nat-phos', 'nat-sulph'],
    saltLabels: ['Calc. Phos.', 'Mag. Phos.', 'Nat. Phos.', 'Nat. Sulph.'],
    focus: {
      en: 'Flatulence, simple colic and indigestion comfort.',
      hi: 'गैस, सामान्य पेट दर्द (कोलिक) और अपच में राहत।',
      pa: 'ਗੈਸ, ਸਾਦਾ ਪੇਟ ਦਰਦ (ਕੋਲਿਕ) ਅਤੇ ਬਦਹਜ਼ਮੀ ਵਿੱਚ ਰਾਹਤ।',
    },
  },
  {
    code: 'F',
    saltIds: ['kali-phos', 'mag-phos', 'nat-mur', 'silicea'],
    saltLabels: ['Kali Phos.', 'Mag. Phos.', 'Nat. Mur.', 'Silicea'],
    focus: {
      en: 'Nervous headaches and migraine associated with nervous weakness.',
      hi: 'तनाव/तंत्रिका दुर्बलता से जुड़ा सिरदर्द और माइग्रेन।',
      pa: 'ਤਣਾਅ/ਨਸਾਂ ਦੀ ਕਮਜ਼ੋਰੀ ਨਾਲ ਜੁੜਿਆ ਸਿਰਦਰਦ ਅਤੇ ਮਾਈਗ੍ਰੇਨ।',
    },
  },
  {
    code: 'G',
    saltIds: ['calc-fluor', 'calc-phos', 'kali-phos', 'nat-mur'],
    saltLabels: ['Calc. Fluor.', 'Calc. Phos.', 'Kali Phos.', 'Nat. Mur.'],
    focus: {
      en: 'Backache, lumbago, piles and relaxed elastic tissues.',
      hi: 'कमर दर्द, लम्बेगो, बवासीर और ऊतकों में ढीलापन।',
      pa: 'ਕਮਰ ਦਰਦ, ਲੰਬੇਗੋ, ਬਵਾਸੀਰ ਅਤੇ ਟਿਸ਼ੂਆਂ ਦੀ ਢਿੱਲ।',
    },
  },
  {
    code: 'H',
    saltIds: ['mag-phos', 'nat-mur', 'silicea'],
    saltLabels: ['Mag. Phos.', 'Nat. Mur.', 'Silicea'],
    focus: {
      en: 'Hay fever and allergic sneezing discomfort.',
      hi: 'हे फीवर और एलर्जी से जुड़ी छींकें।',
      pa: 'ਹੇ ਫੀਵਰ ਅਤੇ ਐਲਰਜੀ ਵਾਲੀਆਂ ਛਿੱਕਾਂ।',
    },
  },
  {
    code: 'I',
    saltIds: ['ferr-phos', 'kali-sulph', 'mag-phos'],
    saltLabels: ['Ferr. Phos.', 'Kali Sulph.', 'Mag. Phos.'],
    focus: {
      en: 'Fibrositis and everyday muscular aches.',
      hi: 'फाइब्रोसाइटिस और मांसपेशियों का दर्द।',
      pa: 'ਫਾਈਬਰੋਸਾਈਟਿਸ ਅਤੇ ਪੱਠਿਆਂ ਦਾ ਦਰਦ।',
    },
  },
  {
    code: 'J',
    saltIds: ['ferr-phos', 'kali-mur', 'nat-mur'],
    saltLabels: ['Ferr. Phos.', 'Kali Mur.', 'Nat. Mur.'],
    focus: {
      en: 'Coughs, colds, catarrh and minor chestiness.',
      hi: 'खांसी, जुकाम, नज़ला और सीने में जकड़न।',
      pa: 'ਖੰਘ, ਜ਼ੁਕਾਮ, ਨਜ਼ਲਾ ਅਤੇ ਛਾਤੀ ਵਿੱਚ ਜਕੜਨ।',
    },
    seasonal: { en: 'Winter Seasonal', hi: 'शीतकालीन सूत्र', pa: 'ਸਰਦੀਆਂ ਦਾ ਸੂਤਰ' },
  },
  {
    code: 'K',
    saltIds: ['kali-sulph', 'nat-mur', 'silicea'],
    saltLabels: ['Kali Sulph.', 'Nat. Mur.', 'Silicea'],
    focus: {
      en: 'Brittle nails and falling hair nutrition support.',
      hi: 'कमज़ोर नाखून और झड़ते बालों का पोषण सहयोग।',
      pa: 'ਕਮਜ਼ੋਰ ਨਹੁੰ ਅਤੇ ਝੜਦੇ ਵਾਲਾਂ ਲਈ ਪੋਸ਼ਣ ਸਹਿਯੋਗ।',
    },
  },
  {
    code: 'L',
    saltIds: ['calc-fluor', 'ferr-phos', 'nat-mur'],
    saltLabels: ['Calc. Fluor.', 'Ferr. Phos.', 'Nat. Mur.'],
    focus: {
      en: 'Over-relaxed veins/arteries and sluggish circulation support.',
      hi: 'ढीली नसों और धीमे रक्त संचार के लिए सहयोग।',
      pa: 'ਢਿੱਲੀਆਂ ਨਾੜੀਆਂ ਅਤੇ ਹੌਲੀ ਖੂਨ ਸੰਚਾਰ ਲਈ ਸਹਿਯੋਗ।',
    },
  },
  {
    code: 'M',
    saltIds: ['nat-phos', 'nat-sulph', 'kali-mur', 'calc-phos'],
    saltLabels: ['Nat. Phos.', 'Nat. Sulph.', 'Kali Mur.', 'Calc. Phos.'],
    focus: {
      en: 'Joint stiffness and everyday rheumatic comfort.',
      hi: 'जोड़ों की जकड़न और गठियानुमा दर्द में सहयोग।',
      pa: 'ਜੋੜਾਂ ਦੀ ਜਕੜਨ ਅਤੇ ਗਠੀਏ ਵਰਗੇ ਦਰਦ ਵਿੱਚ ਸਹਿਯੋਗ।',
    },
  },
  {
    code: 'N',
    saltIds: ['calc-phos', 'kali-mur', 'kali-phos', 'mag-phos'],
    saltLabels: ['Calc. Phos.', 'Kali Mur.', 'Kali Phos.', 'Mag. Phos.'],
    focus: {
      en: 'Menstrual cramps and period discomfort.',
      hi: 'मासिक धर्म के दौरान ऐंठन और दर्द में आराम।',
      pa: 'ਮਾਹਵਾਰੀ ਦੇ ਦਰਦ ਅਤੇ ਮਰੋੜਾਂ ਵਿੱਚ ਆਰਾਮ।',
    },
  },
  {
    code: 'P',
    saltIds: ['calc-fluor', 'calc-phos', 'kali-phos', 'mag-phos'],
    saltLabels: ['Calc. Fluor.', 'Calc. Phos.', 'Kali Phos.', 'Mag. Phos.'],
    focus: {
      en: 'Aching feet/legs, poor circulation and minor chilblains.',
      hi: 'पैरों में दर्द, कमजोर रक्त संचार और ठंड से सूजन।',
      pa: 'ਪੈਰਾਂ ਵਿੱਚ ਦਰਦ, ਕਮਜ਼ੋਰ ਸੰਚਾਰ ਅਤੇ ਠੰਢ ਨਾਲ ਸੋਜ।',
    },
  },
  {
    code: 'Q',
    saltIds: ['ferr-phos', 'kali-mur', 'kali-sulph', 'nat-mur'],
    saltLabels: ['Ferr. Phos.', 'Kali Mur.', 'Kali Sulph.', 'Nat. Mur.'],
    focus: {
      en: 'Catarrh and minor sinus congestion comfort.',
      hi: 'नज़ला और साइनस की जकड़न में आराम।',
      pa: 'ਨਜ਼ਲਾ ਅਤੇ ਸਾਈਨਸ ਦੀ ਜਕੜਨ ਵਿੱਚ ਆਰਾਮ।',
    },
  },
  {
    code: 'R',
    saltIds: ['calc-fluor', 'calc-phos', 'ferr-phos', 'mag-phos', 'silicea'],
    saltLabels: ['Calc. Fluor.', 'Calc. Phos.', 'Ferr. Phos.', 'Mag. Phos.', 'Silicea'],
    focus: {
      en: 'Infants’ teething discomfort and healthy dentition support (dissolved in water; consult pediatrician for high fever).',
      hi: 'शिशुओं के दाँत निकलने की परेशानी में सहयोग (पानी में घोलकर दें; तेज़ बुखार होने पर बाल चिकित्सक से मिलें)।',
      pa: 'ਬੱਚਿਆਂ ਦੇ ਦੰਦ ਨਿਕਲਣ ਦੀ ਤਕਲੀਫ਼ ਵਿੱਚ ਸਹਿਯੋਗ (ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਦਿਓ; ਤੇਜ਼ ਬੁਖਾਰ ’ਤੇ ਡਾਕਟਰ ਨੂੰ ਦਿਖਾਓ)।',
    },
  },
  {
    code: 'S',
    saltIds: ['kali-mur', 'nat-phos', 'nat-sulph'],
    saltLabels: ['Kali Mur.', 'Nat. Phos.', 'Nat. Sulph.'],
    focus: {
      en: 'Stomach upset, biliousness and sick headache.',
      hi: 'पेट की खराबी, पित्त विकार और मितली वाला सिरदर्द।',
      pa: 'ਪੇਟ ਦੀ ਖਰਾਬੀ, ਪਿੱਤ ਵਿਗਾੜ ਅਤੇ ਉਲਟੀ ਵਾਲਾ ਸਿਰਦਰਦ।',
    },
    seasonal: { en: 'Summer Seasonal', hi: 'ग्रीष्मकालीन सूत्र', pa: 'ਗਰਮੀਆਂ ਦਾ ਸੂਤਰ' },
  },
];

export const CAREY_SPECTRUM_GUIDE: CareySpectrumEntry[] = [
  {
    sign: 'Aries',
    signLocalized: { en: 'Aries', hi: 'मेष', pa: 'ਮੇਖ' },
    dates: 'Mar 21 – Apr 21',
    planet: { en: 'Mars', hi: 'मंगल', pa: 'ਮੰਗਲ' },
    element: { en: 'Fire', hi: 'अग्नि', pa: 'ਅੱਗ' },
    saltId: 'kali-phos',
    saltLabel: 'Kali Phos.',
    colorName: { en: 'Red', hi: 'लाल', pa: 'ਲਾਲ' },
    colorHex: '#DC2626',
    wavelength: '620–750 nm',
    frequency: '400–484 THz',
    keyTheme: { en: 'I Am', hi: 'मैं हूँ', pa: 'ਮੈਂ ਹਾਂ' },
    esotericVitamin: 'Vit K (traditional esoteric note)',
  },
  {
    sign: 'Taurus',
    signLocalized: { en: 'Taurus', hi: 'वृषभ', pa: 'ਬ੍ਰਿਖ' },
    dates: 'Apr 21 – May 21',
    planet: { en: 'Venus', hi: 'शुक्र', pa: 'ਸ਼ੁੱਕਰ' },
    element: { en: 'Earth', hi: 'पृथ्वी', pa: 'ਧਰਤੀ' },
    saltId: 'nat-sulph',
    saltLabel: 'Nat. Sulph.',
    colorName: { en: 'Red-Orange', hi: 'लाल-नारंगी', pa: 'ਲਾਲ-ਸੰਤਰੀ' },
    colorHex: '#EA580C',
    keyTheme: { en: 'I Have', hi: 'मेरे पास है', pa: 'ਮੇਰੇ ਕੋਲ ਹੈ' },
    esotericVitamin: 'Vit E (traditional esoteric note)',
  },
  {
    sign: 'Gemini',
    signLocalized: { en: 'Gemini', hi: 'मिथुन', pa: 'ਮਿਥੁਨ' },
    dates: 'May 21 – Jun 21',
    planet: { en: 'Mercury', hi: 'बुध', pa: 'ਬੁੱਧ' },
    element: { en: 'Air', hi: 'वायु', pa: 'ਹਵਾ' },
    saltId: 'kali-mur',
    saltLabel: 'Kali Mur.',
    colorName: { en: 'Orange', hi: 'नारंगी', pa: 'ਸੰਤਰੀ' },
    colorHex: '#F97316',
    wavelength: '590–620 nm',
    frequency: '484–508 THz',
    keyTheme: { en: 'I Think', hi: 'मैं सोचता हूँ', pa: 'ਮੈਂ ਸੋਚਦਾ ਹਾਂ' },
    esotericVitamin: 'Vit C / Thiamine (traditional note)',
  },
  {
    sign: 'Cancer',
    signLocalized: { en: 'Cancer', hi: 'कर्क', pa: 'ਕਰਕ' },
    dates: 'Jun 21 – Jul 22',
    planet: { en: 'Moon', hi: 'चंद्र', pa: 'ਚੰਦਰਮਾ' },
    element: { en: 'Water', hi: 'जल', pa: 'ਪਾਣੀ' },
    saltId: 'calc-fluor',
    saltLabel: 'Calc. Fluor.',
    colorName: { en: 'Orange-Yellow', hi: 'नारंगी-पीला', pa: 'ਸੰਤਰੀ-ਪੀਲਾ' },
    colorHex: '#F59E0B',
    keyTheme: { en: 'I Feel', hi: 'मैं अनुभव करता हूँ', pa: 'ਮੈਂ ਮਹਿਸੂਸ ਕਰਦਾ ਹਾਂ' },
    esotericVitamin: 'Vit B (traditional esoteric note)',
  },
  {
    sign: 'Leo',
    signLocalized: { en: 'Leo', hi: 'सिंह', pa: 'ਸਿੰਘ' },
    dates: 'Jul 22 – Aug 23',
    planet: { en: 'Sun', hi: 'सूर्य', pa: 'ਸੂਰਜ' },
    element: { en: 'Fire', hi: 'अग्नि', pa: 'ਅੱਗ' },
    saltId: 'mag-phos',
    saltLabel: 'Mag. Phos.',
    colorName: { en: 'Yellow', hi: 'पीला', pa: 'ਪੀਲਾ' },
    colorHex: '#EAB308',
    wavelength: '570–590 nm',
    frequency: '508–526 THz',
    keyTheme: { en: 'I Will', hi: 'मैं संकल्प करता हूँ', pa: 'ਮੈਂ ਸੰਕਲਪ ਕਰਦਾ ਹਾਂ' },
    esotericVitamin: 'Vit A (traditional esoteric note)',
  },
  {
    sign: 'Virgo',
    signLocalized: { en: 'Virgo', hi: 'कन्या', pa: 'ਕੰਨਿਆ' },
    dates: 'Aug 23 – Sep 23',
    planet: { en: 'Mercury', hi: 'बुध', pa: 'ਬੁੱਧ' },
    element: { en: 'Earth', hi: 'पृथ्वी', pa: 'ਧਰਤੀ' },
    saltId: 'kali-sulph',
    saltLabel: 'Kali Sulph.',
    colorName: { en: 'Yellow-Green', hi: 'पीला-हरा', pa: 'ਪੀਲਾ-ਹਰਾ' },
    colorHex: '#84CC16',
    keyTheme: { en: 'I Analyze', hi: 'मैं विश्लेषण करता हूँ', pa: 'ਮੈਂ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਦਾ ਹਾਂ' },
    esotericVitamin: 'Vit C / Thiamine (traditional note)',
  },
  {
    sign: 'Libra',
    signLocalized: { en: 'Libra', hi: 'तुला', pa: 'ਤੁਲਾ' },
    dates: 'Sep 23 – Oct 23',
    planet: { en: 'Venus', hi: 'शुक्र', pa: 'ਸ਼ੁੱਕਰ' },
    element: { en: 'Air', hi: 'वायु', pa: 'ਹਵਾ' },
    saltId: 'nat-phos',
    saltLabel: 'Nat. Phos.',
    colorName: { en: 'Green', hi: 'हरा', pa: 'ਹਰਾ' },
    colorHex: '#16A34A',
    wavelength: '495–570 nm',
    frequency: '526–606 THz',
    keyTheme: { en: 'I Balance', hi: 'मैं संतुलन बनाता हूँ', pa: 'ਮੈਂ ਸੰਤੁਲਨ ਰੱਖਦਾ ਹਾਂ' },
    esotericVitamin: 'Vit E (traditional esoteric note)',
  },
  {
    sign: 'Scorpio',
    signLocalized: { en: 'Scorpio', hi: 'वृश्चिक', pa: 'ਬ੍ਰਿਸ਼ਚਕ' },
    dates: 'Oct 23 – Nov 22',
    planet: { en: 'Mars & Pluto', hi: 'मंगल एवं प्लूटो', pa: 'ਮੰਗਲ ਅਤੇ ਪਲੂਟੋ' },
    element: { en: 'Water', hi: 'जल', pa: 'ਪਾਣੀ' },
    saltId: 'calc-sulph',
    saltLabel: 'Calc. Sulph.',
    colorName: { en: 'Green-Blue', hi: 'हरा-नीला', pa: 'ਹਰਾ-ਨੀਲਾ' },
    colorHex: '#0D9488',
    keyTheme: { en: 'I Desire', hi: 'मैं इच्छा रखता हूँ', pa: 'ਮੈਂ ਇੱਛਾ ਰੱਖਦਾ ਹਾਂ' },
    esotericVitamin: 'Vit K / Vit B, E (traditional note)',
  },
  {
    sign: 'Sagittarius',
    signLocalized: { en: 'Sagittarius', hi: 'धनु', pa: 'ਧਨੁ' },
    dates: 'Nov 22 – Dec 22',
    planet: { en: 'Jupiter', hi: 'बृहस्पति', pa: 'ਬ੍ਰਹਿਸਪਤੀ' },
    element: { en: 'Fire', hi: 'अग्नि', pa: 'ਅੱਗ' },
    saltId: 'silicea',
    saltLabel: 'Silicea',
    colorName: { en: 'Blue', hi: 'नीला', pa: 'ਨੀਲਾ' },
    colorHex: '#2563EB',
    wavelength: '450–495 nm',
    frequency: '606–668 THz',
    keyTheme: { en: 'I Perceive', hi: 'मैं बोध करता हूँ', pa: 'ਮੈਂ ਸਮਝਦਾ ਹਾਂ' },
    esotericVitamin: 'Vit P / Flavonoids (traditional note)',
  },
  {
    sign: 'Capricorn',
    signLocalized: { en: 'Capricorn', hi: 'मकर', pa: 'ਮਕਰ' },
    dates: 'Dec 22 – Jan 21',
    planet: { en: 'Saturn', hi: 'शनि', pa: 'ਸ਼ਨੀ' },
    element: { en: 'Earth', hi: 'पृथ्वी', pa: 'ਧਰਤੀ' },
    saltId: 'calc-phos',
    saltLabel: 'Calc. Phos.',
    colorName: { en: 'Blue-Violet-Purple', hi: 'नीला-बैंगनी', pa: 'ਨੀਲਾ-ਜਾਮਣੀ' },
    colorHex: '#6366F1',
    keyTheme: { en: 'I Use', hi: 'मैं उपयोग करता हूँ', pa: 'ਮੈਂ ਵਰਤੋਂ ਕਰਦਾ ਹਾਂ' },
    esotericVitamin: 'Vit D (traditional esoteric note)',
  },
  {
    sign: 'Aquarius',
    signLocalized: { en: 'Aquarius', hi: 'कुंभ', pa: 'ਕੁੰਭ' },
    dates: 'Jan 21 – Feb 20',
    planet: { en: 'Saturn & Uranus', hi: 'शनि एवं यूरेनस', pa: 'ਸ਼ਨੀ ਅਤੇ ਯੂਰੇਨਸ' },
    element: { en: 'Air', hi: 'वायु', pa: 'ਹਵਾ' },
    saltId: 'nat-mur',
    saltLabel: 'Nat. Mur.',
    colorName: { en: 'Violet', hi: 'बैंगनी', pa: 'ਜਾਮਣੀ' },
    colorHex: '#7C3AED',
    wavelength: '380–450 nm',
    frequency: '668–789 THz',
    keyTheme: { en: 'I Know', hi: 'मैं जानता हूँ', pa: 'ਮੈਂ ਜਾਣਦਾ ਹਾਂ' },
    esotericVitamin: 'Vit D / Vit A (traditional note)',
  },
  {
    sign: 'Pisces',
    signLocalized: { en: 'Pisces', hi: 'मीन', pa: 'ਮੀਨ' },
    dates: 'Feb 20 – Mar 21',
    planet: { en: 'Neptune', hi: 'नेप्च्यून (वरुण)', pa: 'ਨੈਪਚਿਊਨ' },
    element: { en: 'Water', hi: 'जल', pa: 'ਪਾਣੀ' },
    saltId: 'ferr-phos',
    saltLabel: 'Ferr. Phos.',
    colorName: { en: 'Purple-Red / Magenta', hi: 'मैजेंटा / बैंगनी-लाल', pa: 'ਮੈਜੈਂਟਾ / ਜਾਮਣੀ-ਲਾਲ' },
    colorHex: '#C026D3',
    keyTheme: { en: 'I Believe', hi: 'मैं विश्वास करता हूँ', pa: 'ਮੈਂ ਵਿਸ਼ਵਾਸ ਕਰਦਾ ਹਾਂ' },
    esotericVitamin: 'Vit C (traditional esoteric note)',
    correctionNote: {
      en: 'Corrected to Ferrum Phosphoricum (Iron Phosphate), rejecting an erroneous “Ferrous sulphate” listing in a reviewed article.',
      hi: 'एक लेख में छपे गलत नाम “फेरस सल्फेट” को सुधारकर सही लवण फेरम फॉस्फोरिकम (आयरन फॉस्फेट) दर्ज किया गया।',
      pa: 'ਇੱਕ ਲੇਖ ਵਿੱਚ ਛਪੇ ਗ਼ਲਤ ਨਾਮ “ਫੇਰਸ ਸਲਫੇਟ” ਨੂੰ ਸੁਧਾਰ ਕੇ ਸਹੀ ਲੂਣ ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ (ਆਇਰਨ ਫਾਸਫੇਟ) ਦਰਜ ਕੀਤਾ ਗਿਆ।',
    },
  },
];

export const VERIFIED_SOURCE_AUDIT: SourceAuditEntry[] = [
  {
    id: 'boericke_1897',
    sourceLabel: {
      en: '1897 Treatise — Dr. Wm. Boericke, M.D. (Public Domain Classic)',
      hi: '1897 ग्रंथ — डॉ. विलियम बोरिक, एम.डी. (पब्लिक डोमेन क्लासिक)',
      pa: '1897 ਗ੍ਰੰਥ — ਡਾ. ਵਿਲੀਅਮ ਬੋਰਿਕ, ਐਮ.ਡੀ. (ਪਬਲਿਕ ਡੋਮੇਨ ਕਲਾਸਿਕ)',
    },
    status: 'verified',
    statusLabel: { en: 'Cross-Verified', hi: 'सत्यापित', pa: 'ਤਸਦੀਕਸ਼ੁਦਾ' },
    extracted: {
      en: 'Core 1/20th ash cellular principle, 5 chemical groups, decimal trituration (1X–12X), fresh daily water hygiene & clean tongue indicators.',
      hi: '1/20 खनिज राख सिद्धांत, 5 रासायनिक समूह, दशमलव ट्रिट्यूरेशन (1X–12X), स्वच्छ जल विधि और जिह्वा संकेत।',
      pa: '1/20 ਖਣਿਜ ਰਾਖ ਸਿਧਾਂਤ, 5 ਰਸਾਇਣਕ ਸਮੂਹ, ਦਸ਼ਮਲਵ ਟ੍ਰਿਟਿਊਰੇਸ਼ਨ (1X–12X), ਸਾਫ਼ ਪਾਣੀ ਨਿਯਮ ਅਤੇ ਜੀਭ ਸੰਕੇਤ।',
    },
    excluded: {
      en: 'Excluded unsafe 19th-century home-cure claims for cancer, angina, diphtheria, true croup & severe infections, plus alcohol/carbolic-acid tips.',
      hi: 'कैंसर, एंजाइना, डिप्थीरिया, गंभीर संक्रमण के 19वीं सदी के असुरक्षित घरेलू दावे और शराब/कार्बोलिक एसिड सुझाव हटाए गए।',
      pa: 'ਕੈਂਸਰ, ਐਂਜਾਈਨਾ, ਡਿਪਥੀਰੀਆ, ਗੰਭੀਰ ਇਨਫੈਕਸ਼ਨ ਦੇ 19ਵੀਂ ਸਦੀ ਦੇ ਅਸੁਰੱਖਿਅਤ ਦਾਅਵੇ ਅਤੇ ਸ਼ਰਾਬ/ਕਾਰਬੋਲਿਕ ਐਸਿਡ ਸੁਝਾਅ ਹਟਾਏ ਗਏ।',
    },
  },
  {
    id: 'new_era_handbook_bundle',
    sourceLabel: {
      en: 'Classical Biochemic Handbook Compendium (New Era Edition)',
      hi: 'शास्त्रीय बायोकेमिक हैंडबुक संकलन (न्यू एरा संस्करण)',
      pa: 'ਸ਼ਾਸਤਰੀ ਬਾਇਓਕੈਮਿਕ ਹੈਂਡਬੁੱਕ ਸੰਕਲਨ (ਨਿਊ ਐਰਾ ਐਡੀਸ਼ਨ)',
    },
    status: 'verified',
    statusLabel: { en: 'Deduplicated & Verified', hi: 'डुप्लिकेट-मुक्त सत्यापित', pa: 'ਡੁਪਲੀਕੇਟ-ਮੁਕਤ ਤਸਦੀਕਸ਼ੁਦਾ' },
    extracted: {
      en: 'Origin timeline, adult/child/infant dosing rules, alternating acute schedule, external lotion/salve/powder guidance, pediatric “if in doubt, consult your GP” caution & Combinations A–S.',
      hi: 'उत्पत्ति समयरेखा, वयस्क/बच्चे/शिशु खुराक, अदल-बदल समय सारणी, बाह्य लोशन/मरहम/चूर्ण, बाल चेतावनी और संयोजन A–S।',
      pa: 'ਉਤਪਤੀ ਸਮਾਂ-ਰੇਖਾ, ਬਾਲਗ/ਬੱਚੇ/ਸ਼ਿਸ਼ੂ ਖੁਰਾਕ, ਵਾਰੀ ਅਨੁਸਾਰ ਸਮਾਂ, ਬਾਹਰੀ ਲੋਸ਼ਨ/ਮੱਲ੍ਹਮ/ਪਾਊਡਰ, ਬਾਲ ਚੇਤਾਵਨੀ ਅਤੇ ਕੰਬੀਨੇਸ਼ਨ A–S।',
    },
    excluded: {
      en: 'Skipped duplicate 12-salt chapters already in Pothi; excluded unverified radiation-sickness and serious-disease home-cure anecdotes.',
      hi: 'पोथी में पहले से मौजूद दोहराए गए अध्याय छोड़े गए; विकिरण व गंभीर रोगों के असत्यापित किस्से हटाए गए।',
      pa: 'ਪੋਥੀ ਵਿੱਚ ਪਹਿਲਾਂ ਮੌਜੂਦ ਦੁਹਰਾਏ ਅਧਿਆਏ ਛੱਡੇ ਗਏ; ਰੇਡੀਏਸ਼ਨ ਅਤੇ ਗੰਭੀਰ ਬਿਮਾਰੀਆਂ ਦੇ ਅਤਸਦੀਕਸ਼ੁਦਾ ਕਿੱਸੇ ਹਟਾਏ ਗਏ।',
    },
  },
  {
    id: 'quick_ref_bhms',
    sourceLabel: {
      en: 'Quick Reference Table (12 Salts, Formulas & Discharges)',
      hi: 'त्वरित संदर्भ तालिका (12 लवण, सूत्र और स्राव)',
      pa: 'ਤੁਰੰਤ ਹਵਾਲਾ ਸਾਰਣੀ (12 ਲੂਣ, ਫਾਰਮੂਲੇ ਅਤੇ ਸ੍ਰਾਵ)',
    },
    status: 'verified',
    statusLabel: { en: 'Cross-Verified', hi: 'सत्यापित', pa: 'ਤਸਦੀਕਸ਼ੁਦਾ' },
    extracted: {
      en: 'Cross-checked chemical formulas (CaF₂ through SiO₂·xH₂O) and consistent tongue/discharge markers against Boericke 1897.',
      hi: 'सभी 12 रासायनिक सूत्रों और जिह्वा/स्राव संकेतों का बोरिक 1897 के साथ मिलान सत्यापित।',
      pa: 'ਸਾਰੇ 12 ਰਸਾਇਣਕ ਫਾਰਮੂਲਿਆਂ ਅਤੇ ਜੀਭ/ਸ੍ਰਾਵ ਸੰਕੇਤਾਂ ਦਾ ਬੋਰਿਕ 1897 ਨਾਲ ਮਿਲਾਨ ਤਸਦੀਕਸ਼ੁਦਾ।',
    },
    excluded: {
      en: 'Corrected spelling typo “FLOURIDE” → Fluoride (Calcarea Fluorica).',
      hi: 'वर्तनी त्रुटि “FLOURIDE” को सुधारकर सही Fluoride किया गया।',
      pa: 'ਸਪੈਲਿੰਗ ਗ਼ਲਤੀ “FLOURIDE” ਨੂੰ ਸੁਧਾਰ ਕੇ ਸਹੀ Fluoride ਕੀਤਾ ਗਿਆ।',
    },
  },
  {
    id: 'carey_perry_1932',
    sourceLabel: {
      en: 'Zodiac & Salts Memorial Summary — Carey & Perry (1932)',
      hi: 'राशि एवं लवण स्मृति सारांश — कैरी एवं पेरी (1932)',
      pa: 'ਰਾਸ਼ੀ ਅਤੇ ਲੂਣ ਯਾਦਗਾਰੀ ਸਾਰ — ਕੈਰੀ ਅਤੇ ਪੈਰੀ (1932)',
    },
    status: 'verified',
    statusLabel: { en: 'Symbolism + Safety Verified', hi: 'प्रतीकवाद एवं सुरक्षा सत्यापित', pa: 'ਪ੍ਰਤੀਕਵਾਦ ਅਤੇ ਸੁਰੱਖਿਆ ਤਸਦੀਕਸ਼ੁਦਾ' },
    extracted: {
      en: '12 zodiac Key Themes (“I Am”–“I Believe”), color-spectrum wavelengths/frequencies, and the vital safety warning that Kali Mur (KCl) is NOT potassium chlorate.',
      hi: '12 राशि मूल वाक्य (“मैं हूँ”–“मैं विश्वास करता हूँ”), रंग-स्पेक्ट्रम तरंगदैर्घ्य व काली म्यूर (KCl) बनाम पोटेशियम क्लोरेट चेतावनी।',
      pa: '12 ਰਾਸ਼ੀ ਮੂਲ ਵਾਕ (“ਮੈਂ ਹਾਂ”–“ਮੈਂ ਵਿਸ਼ਵਾਸ ਕਰਦਾ ਹਾਂ”), ਰੰਗ-ਸਪੈਕਟ੍ਰਮ ਵੇਵਲੈਂਥ ਅਤੇ ਕਾਲੀ ਮਿਊਰ (KCl) ਬਨਾਮ ਪੋਟੈਸ਼ੀਅਮ ਕਲੋਰੇਟ ਚੇਤਾਵਨੀ।',
    },
    excluded: {
      en: 'Excluded esoteric claims of curing cancer, STIs, heart failure, Bright’s disease, and anti-quarantine/anti-vaccine remarks.',
      hi: 'कैंसर, यौन रोग, हृदय विफलता, ब्राइट रोग के दावे और क्वारंटीन-विरोधी टिप्पणियाँ हटाई गईं।',
      pa: 'ਕੈਂਸਰ, ਜਿਨਸੀ ਰੋਗ, ਹਾਰਟ ਫੇਲ੍ਹ, ਬ੍ਰਾਈਟ ਰੋਗ ਦੇ ਦਾਅਵੇ ਅਤੇ ਕੁਆਰੰਟੀਨ-ਵਿਰੋਧੀ ਟਿੱਪਣੀਆਂ ਹਟਾਈਆਂ ਗਈਆਂ।',
    },
  },
  {
    id: 'dimri_kush_2020',
    sourceLabel: {
      en: 'Astrological Biochemistry of Vitamins Review (2020)',
      hi: 'विटामिनों की ज्योतिषीय जैव-रसायन समीक्षा (2020)',
      pa: 'ਵਿਟਾਮਿਨਾਂ ਦੀ ਜੋਤਿਸ਼ ਬਾਇਓਕੈਮਿਸਟਰੀ ਸਮੀਖਿਆ (2020)',
    },
    status: 'partial_corrected',
    statusLabel: { en: 'Error Corrected · Non-Clinical', hi: 'त्रुटि सुधार · गैर-नैदानिक', pa: 'ਗ਼ਲਤੀ ਸੁਧਾਰੀ · ਗੈਰ-ਨੈਦਾਨਿਕ' },
    extracted: {
      en: 'Planetary-vitamin associations included strictly as traditional esoteric reference notes (not lab or diagnostic replacements).',
      hi: 'ग्रह-विटामिन संबंध केवल पारंपरिक आध्यात्मिक/ज्योतिषीय संदर्भ के रूप में रखे गए हैं (लैब जाँच के विकल्प नहीं)।',
      pa: 'ਗ੍ਰਹਿ-ਵਿਟਾਮਿਨ ਸਬੰਧ ਸਿਰਫ਼ ਰਵਾਇਤੀ ਜੋਤਿਸ਼ ਹਵਾਲੇ ਵਜੋਂ ਰੱਖੇ ਗਏ ਹਨ (ਲੈਬ ਜਾਂਚ ਦਾ ਬਦਲ ਨਹੀਂ)।',
    },
    excluded: {
      en: 'CAUGHT & CORRECTED: Table 1 wrongly listed Pisces as “Ferrous sulphate” instead of Ferrum phosphoricum (iron phosphate).',
      hi: 'पकड़ी व सुधारी गई त्रुटि: तालिका 1 में मीन राशि के लिए गलत “फेरस सल्फेट” लिखा था; सही लवण फेरम फॉस्फोरिकम है।',
      pa: 'ਫੜੀ ਤੇ ਸੁਧਾਰੀ ਗਈ ਗ਼ਲਤੀ: ਸਾਰਣੀ 1 ਵਿੱਚ ਮੀਨ ਰਾਸ਼ੀ ਲਈ ਗ਼ਲਤ “ਫੇਰਸ ਸਲਫੇਟ” ਲਿਖਿਆ ਸੀ; ਸਹੀ ਲੂਣ ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ ਹੈ।',
    },
  },
  {
    id: 'mcq_200_booklet',
    sourceLabel: {
      en: 'Attached 200-Question Tissue Salts MCQ Booklet',
      hi: 'संलग्न 200-प्रश्नीय टिश्यू साल्ट्स MCQ पुस्तिका',
      pa: 'ਨੱਥੀ 200-ਸਵਾਲਾਂ ਵਾਲੀ ਟਿਸ਼ੂ ਸਾਲਟਸ MCQ ਕਿਤਾਬਚੀ',
    },
    status: 'rejected',
    statusLabel: { en: '100% Rejected (Corrupted Key)', hi: '100% अस्वीकृत (दोषपूर्ण उत्तर)', pa: '100% ਰੱਦ (ਗ਼ਲਤ ਉੱਤਰ)' },
    extracted: {
      en: 'None. Replaced completely by our 20-question verified trilingual quiz below.',
      hi: 'कुछ भी नहीं। नीचे दी गई 20-प्रश्नीय सत्यापित त्रिभाषी प्रश्नोत्तरी से पूर्णतः प्रतिस्थापित।',
      pa: 'ਕੁਝ ਵੀ ਨਹੀਂ। ਹੇਠਾਂ ਦਿੱਤੀ 20-ਸਵਾਲਾਂ ਦੀ ਤਸਦੀਕਸ਼ੁਦਾ ਤ੍ਰੈ-ਭਾਸ਼ੀ ਕੁਇਜ਼ ਨਾਲ ਪੂਰੀ ਤਰ੍ਹਾਂ ਬਦਲੀ ਗਈ।',
    },
    excluded: {
      en: 'Its answer key blindly cycled the 12 salts in fixed order (Q1–Q12 repeating), causing dangerous errors like watery discharge → Nat Sulph (true: Nat Mur), cramps → Nat Mur (true: Mag Phos), acidity → Calc Phos (true: Nat Phos).',
      hi: 'इसकी उत्तर-कुंजी बिना पढ़े 12 लवणों को क्रम से दोहरा रही थी, जैसे पतला स्राव → नेट सल्फ (सही: नेट म्यूर), ऐंठन → नेट म्यूर (सही: मैग फॉस), एसिडिटी → कैल्क फॉस (सही: नेट फॉस)।',
      pa: 'ਇਸਦੀ ਉੱਤਰ-ਕੁੰਜੀ ਬਿਨਾਂ ਜਾਂਚੇ 12 ਲੂਣਾਂ ਨੂੰ ਕ੍ਰਮਵਾਰ ਦੁਹਰਾ ਰਹੀ ਸੀ, ਜਿਵੇਂ ਪਤਲਾ ਪਾਣੀ → ਨੈਟ ਸਲਫ (ਸਹੀ: ਨੈਟ ਮਿਊਰ), ਮਰੋੜ → ਨੈਟ ਮਿਊਰ (ਸਹੀ: ਮੈਗ ਫਾਸ), ਐਸੀਡਿਟੀ → ਕੈਲਕ ਫਾਸ (ਸਹੀ: ਨੈਟ ਫਾਸ)।',
    },
  },
];

export const VERIFIED_QUIZ_QUESTIONS: VerifiedQuizQuestion[] = [
  {
    id: 'q1',
    topic: 'history',
    question: {
      en: 'Who introduced the 12 Biochemic Tissue Salts and in which year did he first publish them?',
      hi: '12 बायोकेमिक टिश्यू साल्ट्स की प्रणाली किसने और किस वर्ष प्रस्तुत की?',
      pa: '12 ਬਾਇਓਕੈਮਿਕ ਟਿਸ਼ੂ ਸਾਲਟਸ ਦੀ ਪ੍ਰਣਾਲੀ ਕਿਸਨੇ ਅਤੇ ਕਿਸ ਸਾਲ ਪੇਸ਼ ਕੀਤੀ?',
    },
    options: [
      { id: 'a', label: { en: 'Dr. W. H. Schüssler in 1873', hi: 'डॉ. डब्ल्यू. एच. शूसलर, 1873', pa: 'ਡਾ. ਡਬਲਯੂ. ਐਚ. ਸ਼ੂਸਲਰ, 1873' } },
      { id: 'b', label: { en: 'Dr. William Boericke in 1852', hi: 'डॉ. विलियम बोरिक, 1852', pa: 'ਡਾ. ਵਿਲੀਅਮ ਬੋਰਿਕ, 1852' } },
      { id: 'c', label: { en: 'Rudolf Virchow in 1897', hi: 'रुडोल्फ विरचो, 1897', pa: 'ਰੁਡੋਲਫ ਵਿਰਚੋ, 1897' } },
      { id: 'd', label: { en: 'Dr. George W. Carey in 1859', hi: 'डॉ. जॉर्ज डब्ल्यू. कैरी, 1859', pa: 'ਡਾ. ਜਾਰਜ ਡਬਲਯੂ. ਕੈਰੀ, 1859' } },
    ],
    correctOptionId: 'a',
    explanation: {
      en: 'Dr. Wilhelm Heinrich Schüssler of Oldenburg, Germany published his 12-salt system in March 1873, followed by “Eine abgekürzte Therapie” in 1874.',
      hi: 'जर्मनी के डॉ. विल्हेम हेनरिक शूसलर ने मार्च 1873 में 12 लवणों की घोषणा की और 1874 में अपनी पुस्तक प्रकाशित की।',
      pa: 'ਜਰਮਨੀ ਦੇ ਡਾ. ਵਿਲਹੈਮ ਹੈਨਰਿਕ ਸ਼ੂਸਲਰ ਨੇ ਮਾਰਚ 1873 ਵਿੱਚ 12 ਲੂਣਾਂ ਦੀ ਘੋਸ਼ਣਾ ਕੀਤੀ ਅਤੇ 1874 ਵਿੱਚ ਆਪਣੀ ਕਿਤਾਬ ਪ੍ਰਕਾਸ਼ਿਤ ਕੀਤੀ।',
    },
  },
  {
    id: 'q2',
    topic: 'chemistry',
    question: {
      en: 'According to Boericke (1897), how are the 12 tissue salts grouped chemically?',
      hi: 'बोरिक (1897) के अनुसार 12 टिश्यू साल्ट्स का सही रासायनिक वर्गीकरण क्या है?',
      pa: 'ਬੋਰਿਕ (1897) ਅਨੁਸਾਰ 12 ਟਿਸ਼ੂ ਸਾਲਟਸ ਦਾ ਸਹੀ ਰਸਾਇਣਕ ਵਰਗੀਕਰਨ ਕੀ ਹੈ?',
    },
    options: [
      { id: 'a', label: { en: '4 Phosphates, 4 Chlorides, 4 Sulphates', hi: '4 फॉस्फेट, 4 क्लोराइड, 4 सल्फेट', pa: '4 ਫਾਸਫੇਟ, 4 ਕਲੋਰਾਈਡ, 4 ਸਲਫੇਟ' } },
      { id: 'b', label: { en: '5 Phosphates, 2 Chlorides, 3 Sulphates, 1 Fluoride, 1 Silicic Oxide', hi: '5 फॉस्फेट, 2 क्लोराइड, 3 सल्फेट, 1 फ्लोराइड, 1 सिलिकिक ऑक्साइड', pa: '5 ਫਾਸਫੇਟ, 2 ਕਲੋਰਾਈਡ, 3 ਸਲਫੇਟ, 1 ਫਲੋਰਾਈਡ, 1 ਸਿਲੀਕਿਕ ਆਕਸਾਈਡ' } },
      { id: 'c', label: { en: '6 Phosphates, 3 Chlorides, 3 Oxides', hi: '6 फॉस्फेट, 3 क्लोराइड, 3 ऑक्साइड', pa: '6 ਫਾਸਫੇਟ, 3 ਕਲੋਰਾਈਡ, 3 ਆਕਸਾਈਡ' } },
      { id: 'd', label: { en: '3 Phosphates, 5 Sulphates, 2 Fluorides, 2 Chlorides', hi: '3 फॉस्फेट, 5 सल्फेट, 2 फ्लोराइड, 2 क्लोराइड', pa: '3 ਫਾਸਫੇਟ, 5 ਸਲਫੇਟ, 2 ਫਲੋਰਾਈਡ, 2 ਕਲੋਰਾਈਡ' } },
    ],
    correctOptionId: 'b',
    explanation: {
      en: '5 + 2 + 3 + 1 + 1 = 12: five phosphates, two chlorides, three sulphates, calcium fluoride, and silicic oxide (Silicea).',
      hi: '5 + 2 + 3 + 1 + 1 = 12: पाँच फॉस्फेट, दो क्लोराइड, तीन सल्फेट, एक फ्लोराइड और एक सिलिकिक ऑक्साइड।',
      pa: '5 + 2 + 3 + 1 + 1 = 12: ਪੰਜ ਫਾਸਫੇਟ, ਦੋ ਕਲੋਰਾਈਡ, ਤਿੰਨ ਸਲਫੇਟ, ਇੱਕ ਫਲੋਰਾਈਡ ਅਤੇ ਇੱਕ ਸਿਲੀਕਿਕ ਆਕਸਾਈਡ।',
    },
  },
  {
    id: 'q3',
    saltId: 'ferr-phos',
    topic: 'symptom',
    question: {
      en: 'Which tissue salt is the first-stage inflammatory & oxygen-carrying aid with a clean, red tongue?',
      hi: 'सूजन/हल्के बुखार के प्रथम चरण और साफ़ लाल जिह्वा के लिए कौन-सा ऑक्सीजन-वाहक लवण है?',
      pa: 'ਸੋਜ/ਹਲਕੇ ਬੁਖਾਰ ਦੇ ਪਹਿਲੇ ਪੜਾਅ ਅਤੇ ਸਾਫ਼ ਲਾਲ ਜੀਭ ਲਈ ਕਿਹੜਾ ਆਕਸੀਜਨ-ਵਾਹਕ ਲੂਣ ਹੈ?',
    },
    options: [
      { id: 'a', label: { en: 'Ferrum Phosphoricum', hi: 'फेरम फॉस्फोरिकम', pa: 'ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ' } },
      { id: 'b', label: { en: 'Kali Sulphuricum', hi: 'काली सल्फ्यूरिकम', pa: 'ਕਾਲੀ ਸਲਫਿਊਰੀਕਮ' } },
      { id: 'c', label: { en: 'Silicea', hi: 'सिलिसिया', pa: 'ਸਿਲੀਸੀਆ' } },
      { id: 'd', label: { en: 'Calcarea Fluorica', hi: 'कैल्केरिया फ्लोरिका', pa: 'ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ' } },
    ],
    correctOptionId: 'a',
    explanation: {
      en: 'Ferrum Phosphoricum (FePO₄·4H₂O) corresponds to the initial stage of inflammation with redness, heat, and a clean red tongue.',
      hi: 'फेरम फॉस्फोरिकम (FePO₄·4H₂O) सूजन की प्रथम अवस्था, लाली और साफ़ लाल जीभ का मुख्य लवण है।',
      pa: 'ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ (FePO₄·4H₂O) ਸੋਜ ਦੇ ਪਹਿਲੇ ਪੜਾਅ, ਲਾਲੀ ਅਤੇ ਸਾਫ਼ ਲਾਲ ਜੀਭ ਦਾ ਮੁੱਖ ਲੂਣ ਹੈ।',
    },
  },
  {
    id: 'q4',
    saltId: 'kali-mur',
    topic: 'tongue',
    question: {
      en: 'Thick white/milky mucus discharge with a grayish-white coated tongue points to which salt?',
      hi: 'गाढ़ा सफ़ेद कफ और सफ़ेद/सलेटी परत वाली जिह्वा किस लवण का संकेत है?',
      pa: 'ਗਾੜ੍ਹਾ ਚਿੱਟਾ ਬਲਗਮ ਅਤੇ ਚਿੱਟੀ/ਸਲੇਟੀ ਪਰਤ ਵਾਲੀ ਜੀਭ ਕਿਸ ਲੂਣ ਦਾ ਸੰਕੇਤ ਹੈ?',
    },
    options: [
      { id: 'a', label: { en: 'Natrum Sulphuricum', hi: 'नेट्रम सल्फ्यूरिकम', pa: 'ਨੈਟ੍ਰਮ ਸਲਫਿਊਰੀਕਮ' } },
      { id: 'b', label: { en: 'Kali Muriaticum', hi: 'काली म्यूरिएटिकम', pa: 'ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ' } },
      { id: 'c', label: { en: 'Natrum Phosphoricum', hi: 'नेट्रम फॉस्फोरिकम', pa: 'ਨੈਟ੍ਰਮ ਫਾਸਫੋਰਿਕਮ' } },
      { id: 'd', label: { en: 'Magnesia Phosphorica', hi: 'मैग्नीशिया फॉस्फोरिका', pa: 'ਮੈਗਨੀਸ਼ੀਆ ਫਾਸਫੋਰਿਕਾ' } },
    ],
    correctOptionId: 'b',
    explanation: {
      en: 'Kali Muriaticum (KCl) is the classic second-stage remedy with thick white fibrinous discharges and a white/grayish-white tongue coating.',
      hi: 'काली म्यूरिएटिकम (KCl) दूसरे चरण की सूजन, गाढ़े सफ़ेद स्राव और सफ़ेद परत वाली जीभ से जुड़ा है।',
      pa: 'ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ (KCl) ਦੂਜੇ ਪੜਾਅ ਦੀ ਸੋਜ, ਗਾੜ੍ਹੇ ਚਿੱਟੇ ਸ੍ਰਾਵ ਅਤੇ ਚਿੱਟੀ ਪਰਤ ਵਾਲੀ ਜੀਭ ਨਾਲ ਜੁੜਿਆ ਹੈ।',
    },
  },
  {
    id: 'q5',
    saltId: 'kali-sulph',
    topic: 'tongue',
    question: {
      en: 'A slimy yellow tongue coating, peeling skin & symptoms worse in warm rooms indicate:',
      hi: 'चिपचिपी पीली परत, त्वचा का छिलना और गर्म कमरे में परेशानी बढ़ना किसका संकेत है?',
      pa: 'ਚਿਪਚਿਪੀ ਪੀਲੀ ਪਰਤ, ਚਮੜੀ ਦਾ ਛਿੱਲਣਾ ਅਤੇ ਗਰਮ ਕਮਰੇ ਵਿੱਚ ਤਕਲੀਫ਼ ਵਧਣਾ ਕਿਸਦਾ ਸੰਕੇਤ ਹੈ?',
    },
    options: [
      { id: 'a', label: { en: 'Natrum Muriaticum', hi: 'नेट्रम म्यूरिएटिकम', pa: 'ਨੈਟ੍ਰਮ ਮਿਊਰੀਏਟਿਕਮ' } },
      { id: 'b', label: { en: 'Calcarea Phosphorica', hi: 'कैल्केरिया फॉस्फोरिका', pa: 'ਕੈਲਕੇਰੀਆ ਫਾਸਫੋਰਿਕਾ' } },
      { id: 'c', label: { en: 'Kali Sulphuricum', hi: 'काली सल्फ्यूरिकम', pa: 'ਕਾਲੀ ਸਲਫਿਊਰੀਕਮ' } },
      { id: 'd', label: { en: 'Ferrum Phosphoricum', hi: 'फेरम फॉस्फोरिकम', pa: 'ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ' } },
    ],
    correctOptionId: 'c',
    explanation: {
      en: 'Kali Sulphuricum (K₂SO₄) matches the third stage with yellow slimy discharge, scaling skin, and evening/warm-room aggravation (better in cool open air).',
      hi: 'काली सल्फ्यूरिकम (K₂SO₄) पीले चिपचिपे स्राव, पपड़ीदार त्वचा और शाम/गर्म कमरे में बढ़ने वाले लक्षणों का लवण है।',
      pa: 'ਕਾਲੀ ਸਲਫਿਊਰੀਕਮ (K₂SO₄) ਪੀਲੇ ਚਿਪਚਿਪੇ ਸ੍ਰਾਵ, ਛਿਲਕੇ ਵਾਲੀ ਚਮੜੀ ਅਤੇ ਸ਼ਾਮ/ਗਰਮ ਕਮਰੇ ਵਿੱਚ ਵਧਣ ਵਾਲੇ ਲੱਛਣਾਂ ਦਾ ਲੂਣ ਹੈ।',
    },
  },
  {
    id: 'q6',
    saltId: 'nat-mur',
    topic: 'symptom',
    question: {
      en: 'Profuse, clear, watery nasal discharge with frothy bubbles at the edges of the tongue points to:',
      hi: 'अत्यधिक साफ़ पानी जैसा नज़ला और जीभ के किनारों पर झागदार बुलबुले किस लवण से जुड़ते हैं?',
      pa: 'ਬਹੁਤ ਜ਼ਿਆਦਾ ਸਾਫ਼ ਪਾਣੀ ਵਰਗਾ ਨਜ਼ਲਾ ਅਤੇ ਜੀਭ ਦੇ ਕਿਨਾਰਿਆਂ ’ਤੇ ਝੱਗਦਾਰ ਬੁਲਬੁਲੇ ਕਿਸ ਲੂਣ ਨਾਲ ਜੁੜਦੇ ਹਨ?',
    },
    options: [
      { id: 'a', label: { en: 'Natrum Sulphuricum', hi: 'नेट्रम सल्फ्यूरिकम', pa: 'ਨੈਟ੍ਰਮ ਸਲਫਿਊਰੀਕਮ' } },
      { id: 'b', label: { en: 'Natrum Muriaticum', hi: 'नेट्रम म्यूरिएटिकम', pa: 'ਨੈਟ੍ਰਮ ਮਿਊਰੀਏਟਿਕਮ' } },
      { id: 'c', label: { en: 'Kali Phosphoricum', hi: 'काली फॉस्फोरिकम', pa: 'ਕਾਲੀ ਫਾਸਫੋਰਿਕਮ' } },
      { id: 'd', label: { en: 'Calcarea Sulphurica', hi: 'कैल्केरिया सल्फ्यूरिका', pa: 'ਕੈਲਕੇਰੀਆ ਸਲਫਿਊਰੀਕਾ' } },
    ],
    correctOptionId: 'b',
    explanation: {
      en: 'Natrum Muriaticum (NaCl) is the water-distributing salt — watery, clear discharges or dryness and frothy bubbles along the tongue edges.',
      hi: 'नेट्रम म्यूरिएटिकम (NaCl) जल-वितरक लवण है; साफ़ पानी जैसे स्राव और जीभ पर झागदार बुलबुले इसके मुख्य संकेत हैं।',
      pa: 'ਨੈਟ੍ਰਮ ਮਿਊਰੀਏਟਿਕਮ (NaCl) ਪਾਣੀ-ਵੰਡਣ ਵਾਲਾ ਲੂਣ ਹੈ; ਸਾਫ਼ ਪਾਣੀ ਵਰਗੇ ਸ੍ਰਾਵ ਅਤੇ ਜੀਭ ’ਤੇ ਝੱਗਦਾਰ ਬੁਲਬੁਲੇ ਇਸਦੇ ਮੁੱਖ ਸੰਕੇਤ ਹਨ।',
    },
  },
  {
    id: 'q7',
    saltId: 'mag-phos',
    topic: 'modality',
    question: {
      en: 'Sharp, shooting cramps and colic relieved by warmth and firm pressure indicate:',
      hi: 'तेज़ ऐंठन और मरोड़ वाला दर्द जिसमें गरमाहट और दबाव से आराम मिले:',
      pa: 'ਤੇਜ਼ ਮਰੋੜ ਅਤੇ ਚੁੱਭਣ ਵਾਲਾ ਦਰਦ ਜਿਸ ਵਿੱਚ ਗਰਮੀ ਅਤੇ ਦਬਾਅ ਨਾਲ ਆਰਾਮ ਮਿਲੇ:',
    },
    options: [
      { id: 'a', label: { en: 'Natrum Muriaticum', hi: 'नेट्रम म्यूरिएटिकम', pa: 'ਨੈਟ੍ਰਮ ਮਿਊਰੀਏਟਿਕਮ' } },
      { id: 'b', label: { en: 'Calcarea Fluorica', hi: 'कैल्केरिया फ्लोरिका', pa: 'ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ' } },
      { id: 'c', label: { en: 'Magnesia Phosphorica', hi: 'मैग्नीशिया फॉस्फोरिका', pa: 'ਮੈਗਨੀਸ਼ੀਆ ਫਾਸਫੋਰਿਕਾ' } },
      { id: 'd', label: { en: 'Kali Muriaticum', hi: 'काली म्यूरिएटिकम', pa: 'ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ' } },
    ],
    correctOptionId: 'c',
    explanation: {
      en: 'Magnesia Phosphorica (MgHPO₄·3H₂O) is the anti-spasmodic tissue salt, classically taken in warm water for cramps and colic.',
      hi: 'मैग्नीशिया फॉस्फोरिका (MgHPO₄·3H₂O) ऐंठन-रोधी लवण है; इसे गुनगुने पानी में लेने की परंपरा है।',
      pa: 'ਮੈਗਨੀਸ਼ੀਆ ਫਾਸਫੋਰਿਕਾ (MgHPO₄·3H₂O) ਮਰੋੜ-ਰੋਧੀ ਲੂਣ ਹੈ; ਇਸਨੂੰ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਲੈਣ ਦੀ ਪਰੰਪਰਾ ਹੈ।',
    },
  },
  {
    id: 'q8',
    saltId: 'kali-phos',
    topic: 'symptom',
    question: {
      en: 'Mental fatigue (“brain-fag”), irritability, sleeplessness & a brownish dry tongue match:',
      hi: 'मानसिक थकान, चिड़चिड़ापन, अनिद्रा और सूखी भूरी जीभ किस लवण से संबंधित हैं?',
      pa: 'ਮਾਨਸਿਕ ਥਕਾਵਟ, ਚਿੜਚਿੜਾਪਨ, ਨੀਂਦ ਨਾ ਆਉਣਾ ਅਤੇ ਸੁੱਕੀ ਭੂਰੀ ਜੀਭ ਕਿਸ ਲੂਣ ਨਾਲ ਸਬੰਧਤ ਹਨ?',
    },
    options: [
      { id: 'a', label: { en: 'Kali Muriaticum', hi: 'काली म्यूरिएटिकम', pa: 'ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ' } },
      { id: 'b', label: { en: 'Kali Phosphoricum', hi: 'काली फॉस्फोरिकम', pa: 'ਕਾਲੀ ਫਾਸਫੋਰਿਕਮ' } },
      { id: 'c', label: { en: 'Natrum Sulphuricum', hi: 'नेट्रम सल्फ्यूरिकम', pa: 'ਨੈਟ੍ਰਮ ਸਲਫਿਊਰੀਕਮ' } },
      { id: 'd', label: { en: 'Calcarea Sulphurica', hi: 'कैल्केरिया सल्फ्यूरिका', pa: 'ਕੈਲਕੇਰੀਆ ਸਲਫਿਊਰੀਕਾ' } },
    ],
    correctOptionId: 'b',
    explanation: {
      en: 'Kali Phosphoricum (KH₂PO₄) is the classic nerve nutrient for exhaustion, restlessness, sleeplessness, and a dry brownish tongue.',
      hi: 'काली फॉस्फोरिकम (KH₂PO₄) तंत्रिका पोषक लवण है — मानसिक थकान, बेचैनी और सूखी भूरी जीभ के लिए प्रसिद्ध।',
      pa: 'ਕਾਲੀ ਫਾਸਫੋਰਿਕਮ (KH₂PO₄) ਨਸਾਂ ਦਾ ਪੋਸ਼ਕ ਲੂਣ ਹੈ — ਮਾਨਸਿਕ ਥਕਾਵਟ, ਬੇਚੈਨੀ ਅਤੇ ਸੁੱਕੀ ਭੂਰੀ ਜੀਭ ਲਈ ਪ੍ਰਸਿੱਧ।',
    },
  },
  {
    id: 'q9',
    saltId: 'nat-phos',
    topic: 'tongue',
    question: {
      en: 'Acid heartburn, sour taste & a moist, golden-yellow creamy coating on the back of the tongue indicate:',
      hi: 'खट्टी डकार/जलन और जीभ के पिछले भाग पर सुनहरी-पीली मलाईदार परत किसका संकेत है?',
      pa: 'ਖੱਟੇ ਡਕਾਰ/ਜਲਣ ਅਤੇ ਜੀਭ ਦੇ ਪਿਛਲੇ ਹਿੱਸੇ ’ਤੇ ਸੁਨਹਿਰੀ-ਪੀਲੀ ਮਲਾਈਦਾਰ ਪਰਤ ਕਿਸਦਾ ਸੰਕੇਤ ਹੈ?',
    },
    options: [
      { id: 'a', label: { en: 'Natrum Phosphoricum', hi: 'नेट्रम फॉस्फोरिकम', pa: 'ਨੈਟ੍ਰਮ ਫਾਸਫੋਰਿਕਮ' } },
      { id: 'b', label: { en: 'Calcarea Phosphorica', hi: 'कैल्केरिया फॉस्फोरिका', pa: 'ਕੈਲਕੇਰੀਆ ਫਾਸਫੋਰਿਕਾ' } },
      { id: 'c', label: { en: 'Silicea', hi: 'सिलिसिया', pa: 'ਸਿਲੀਸੀਆ' } },
      { id: 'd', label: { en: 'Ferrum Phosphoricum', hi: 'फेरम फॉस्फोरिकम', pa: 'ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ' } },
    ],
    correctOptionId: 'a',
    explanation: {
      en: 'Natrum Phosphoricum (Na₂HPO₄·12H₂O) is the Biochemic acid neutralizer with the signature golden-yellow creamy tongue coating.',
      hi: 'नेट्रम फॉस्फोरिकम (Na₂HPO₄·12H₂O) अम्ल-संतुलक लवण है; इसकी मुख्य पहचान सुनहरी-पीली मलाईदार जीभ परत है।',
      pa: 'ਨੈਟ੍ਰਮ ਫਾਸਫੋਰਿਕਮ (Na₂HPO₄·12H₂O) ਐਸਿਡ-ਸੰਤੁਲਕ ਲੂਣ ਹੈ; ਇਸਦੀ ਮੁੱਖ ਪਛਾਣ ਸੁਨਹਿਰੀ-ਪੀਲੀ ਮਲਾਈਦਾਰ ਜੀਭ ਪਰਤ ਹੈ।',
    },
  },
  {
    id: 'q10',
    saltId: 'nat-sulph',
    topic: 'tongue',
    question: {
      en: 'A greenish-brown coating, bitter taste, biliousness & aggravation in damp weather point to:',
      hi: 'हरी-भूरी परत, मुँह का कड़वा स्वाद, पित्त विकार और नम मौसम में तकलीਫ਼ बढ़ना:',
      pa: 'ਹਰੀ-ਭੂਰੀ ਪਰਤ, ਮੂੰਹ ਦਾ ਕੌੜਾ ਸਵਾਦ, ਪਿੱਤ ਵਿਗਾੜ ਅਤੇ ਨਮੀ ਵਾਲੇ ਮੌਸਮ ਵਿੱਚ ਤਕਲੀਫ਼ ਵਧਣਾ:',
    },
    options: [
      { id: 'a', label: { en: 'Calcarea Fluorica', hi: 'कैल्केरिया फ्लोरिका', pa: 'ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ' } },
      { id: 'b', label: { en: 'Natrum Sulphuricum', hi: 'नेट्रम सल्फ्यूरिकम', pa: 'ਨੈਟ੍ਰਮ ਸਲਫਿਊਰੀਕਮ' } },
      { id: 'c', label: { en: 'Kali Muriaticum', hi: 'काली म्यूरिएटिकम', pa: 'ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ' } },
      { id: 'd', label: { en: 'Calcarea Phosphorica', hi: 'कैल्केरिया फॉस्फोरिका', pa: 'ਕੈਲਕੇਰੀਆ ਫਾਸਫੋਰਿਕਾ' } },
    ],
    correctOptionId: 'b',
    explanation: {
      en: 'Natrum Sulphuricum (Na₂SO₄) regulates intercellular water removal and bile flow, worse in damp/rainy weather.',
      hi: 'नेट्रम सल्फ्यूरिकम (Na₂SO₄) अतिरिक्त द्रव व पित्त निष्कासन में सहायक है और नमी/वर्षा में तकलीफ बढ़ने पर उपयोगी है।',
      pa: 'ਨੈਟ੍ਰਮ ਸਲਫਿਊਰੀਕਮ (Na₂SO₄) ਵਾਧੂ ਤਰਲ ਅਤੇ ਪਿੱਤ ਦੇ ਨਿਕਾਸ ਵਿੱਚ ਸਹਾਇਕ ਹੈ ਅਤੇ ਨਮੀ/ਮੀਂਹ ਵਿੱਚ ਤਕਲੀਫ਼ ਵਧਣ ’ਤੇ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ।',
    },
  },
  {
    id: 'q11',
    saltId: 'calc-phos',
    topic: 'symptom',
    question: {
      en: 'Which tissue salt primarily supports bone growth, delayed dentition & convalescence?',
      hi: 'हड्डियों की वृद्धि, बच्चों में देर से दाँत निकलना और कमजोरी से उबरने का मुख्य लवण कौन-सा है?',
      pa: 'ਹੱਡੀਆਂ ਦੇ ਵਾਧੇ, ਬੱਚਿਆਂ ਵਿੱਚ ਦੇਰ ਨਾਲ ਦੰਦ ਨਿਕਲਣ ਅਤੇ ਕਮਜ਼ੋਰੀ ਤੋਂ ਉਭਰਨ ਦਾ ਮੁੱਖ ਲੂਣ ਕਿਹੜਾ ਹੈ?',
    },
    options: [
      { id: 'a', label: { en: 'Calcarea Sulphurica', hi: 'कैल्केरिया सल्फ्यूरिका', pa: 'ਕੈਲਕੇਰੀਆ ਸਲਫਿਊਰੀਕਾ' } },
      { id: 'b', label: { en: 'Calcarea Phosphorica', hi: 'कैल्केरिया फॉस्फोरिका', pa: 'ਕੈਲਕੇਰੀਆ ਫਾਸਫੋਰਿਕਾ' } },
      { id: 'c', label: { en: 'Natrum Phosphoricum', hi: 'नेट्रम फॉस्फोरिकम', pa: 'ਨੈਟ੍ਰਮ ਫਾਸਫੋਰਿਕਮ' } },
      { id: 'd', label: { en: 'Kali Sulphuricum', hi: 'काली सल्फ्यूरिकम', pa: 'ਕਾਲੀ ਸਲਫਿਊਰੀਕਮ' } },
    ],
    correctOptionId: 'b',
    explanation: {
      en: 'Calcarea Phosphorica (CaHPO₄·2H₂O) is the primary bone and nutrition salt, essential during growth, teething, and recovery.',
      hi: 'कैल्केरिया फॉस्फोरिका (CaHPO₄·2H₂O) मुख्य अस्थि एवं पोषण लवण है।',
      pa: 'ਕੈਲਕੇਰੀਆ ਫਾਸਫੋਰਿਕਾ (CaHPO₄·2H₂O) ਮੁੱਖ ਹੱਡੀ ਅਤੇ ਪੋਸ਼ਣ ਲੂਣ ਹੈ।',
    },
  },
  {
    id: 'q12',
    saltId: 'calc-fluor',
    topic: 'symptom',
    question: {
      en: 'Loss of tissue elasticity, varicose veins, cracked palms & thin tooth enamel indicate:',
      hi: 'ऊतकों में लचीलेपन की कमी, उभरी नसें (वैरिकोज़), फटी हथेलियाँ और कमज़ोर दाँत का इनेमल:',
      pa: 'ਟਿਸ਼ੂਆਂ ਦੀ ਲਚਕ ਵਿੱਚ ਕਮੀ, ਉਭਰੀਆਂ ਨਾੜੀਆਂ (ਵੈਰੀਕੋਜ਼), ਫਟੀਆਂ ਹਥੇਲੀਆਂ ਅਤੇ ਕਮਜ਼ੋਰ ਦੰਦਾਂ ਦਾ ਇਨੇਮਲ:',
    },
    options: [
      { id: 'a', label: { en: 'Silicea', hi: 'सिलिसिया', pa: 'ਸਿਲੀਸੀਆ' } },
      { id: 'b', label: { en: 'Ferrum Phosphoricum', hi: 'फेरम फॉस्फोरिकम', pa: 'ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ' } },
      { id: 'c', label: { en: 'Calcarea Fluorica', hi: 'कैल्केरिया फ्लोरिका', pa: 'ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ' } },
      { id: 'd', label: { en: 'Kali Muriaticum', hi: 'काली म्यूरिएटिकम', pa: 'ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ' } },
    ],
    correctOptionId: 'c',
    explanation: {
      en: 'Calcarea Fluorica (CaF₂) preserves elastic fibers, vessel walls, ligaments, and tooth enamel.',
      hi: 'कैल्केरिया फ्लोरिका (CaF₂) लचीले ऊतकों, रक्तवाहिकाओं और दाँतों के इनेमल की रक्षा करता है।',
      pa: 'ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ (CaF₂) ਲਚਕੀਲੇ ਟਿਸ਼ੂਆਂ, ਖੂਨ ਦੀਆਂ ਨਾੜੀਆਂ ਅਤੇ ਦੰਦਾਂ ਦੇ ਇਨੇਮਲ ਦੀ ਰੱਖਿਆ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    id: 'q13',
    saltId: 'calc-sulph',
    topic: 'symptom',
    question: {
      en: 'Thick yellow pus discharge with a vent/opening that heals slowly calls for:',
      hi: 'खुले घाव/फोड़े से लगातार गाढ़ा पीला पीप निकलना और धीमे भरना किस लवण का संकेत है?',
      pa: 'ਖੁੱਲ੍ਹੇ ਜ਼ਖ਼ਮ/ਫੋੜੇ ਤੋਂ ਲਗਾਤਾਰ ਗਾੜ੍ਹੀ ਪੀਲੀ ਪੀਪ ਨਿਕਲਣਾ ਅਤੇ ਹੌਲੀ ਭਰਨਾ ਕਿਸ ਲੂਣ ਦਾ ਸੰਕੇਤ ਹੈ?',
    },
    options: [
      { id: 'a', label: { en: 'Natrum Phosphoricum', hi: 'नेट्रम फॉस्फोरिकम', pa: 'ਨੈਟ੍ਰਮ ਫਾਸਫੋਰਿਕਮ' } },
      { id: 'b', label: { en: 'Calcarea Sulphurica', hi: 'कैल्केरिया सल्फ्यूरिका', pa: 'ਕੈਲਕੇਰੀਆ ਸਲਫਿਊਰੀਕਾ' } },
      { id: 'c', label: { en: 'Magnesia Phosphorica', hi: 'मैग्नीशिया फॉस्फोरिका', pa: 'ਮੈਗਨੀਸ਼ੀਆ ਫਾਸਫੋਰਿਕਾ' } },
      { id: 'd', label: { en: 'Kali Phosphoricum', hi: 'काली फॉस्फोरिकम', pa: 'ਕਾਲੀ ਫਾਸਫੋਰਿਕਮ' } },
    ],
    correctOptionId: 'b',
    explanation: {
      en: 'Calcarea Sulphurica (CaSO₄·2H₂O) corresponds to lingering suppuration where pus has a clear vent to discharge.',
      hi: 'कैल्केरिया सल्फ्यूरिका (CaSO₄·2H₂O) तब उपयोगी होता है जब पीप बाहर निकलने का मार्ग खुल चुका हो।',
      pa: 'ਕੈਲਕੇਰੀਆ ਸਲਫਿਊਰੀਕਾ (CaSO₄·2H₂O) ਤਦ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ ਜਦੋਂ ਪੀਪ ਨਿਕਲਣ ਦਾ ਰਾਹ ਖੁੱਲ੍ਹ ਚੁੱਕਾ ਹੋਵੇ।',
    },
  },
  {
    id: 'q14',
    saltId: 'silicea',
    topic: 'symptom',
    question: {
      en: 'Brittle nails, dull/falling hair, chilliness & ripening an unopened boil indicate:',
      hi: 'भंगुर नाखून, कमज़ोर बाल, अत्यधिक ठंड लगना और बिना फूटे फोड़े को पकाना:',
      pa: 'ਟੁੱਟਦੇ ਨਹੁੰ, ਕਮਜ਼ੋਰ ਵਾਲ, ਬਹੁਤ ਠੰਢ ਲੱਗਣਾ ਅਤੇ ਬਿਨਾਂ ਫੁੱਟੇ ਫੋੜੇ ਨੂੰ ਪਕਾਉਣਾ:',
    },
    options: [
      { id: 'a', label: { en: 'Ferrum Phosphoricum', hi: 'फेरम फॉस्फोरिकम', pa: 'ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ' } },
      { id: 'b', label: { en: 'Silicea', hi: 'सिलिसिया', pa: 'ਸਿਲੀਸੀਆ' } },
      { id: 'c', label: { en: 'Natrum Muriaticum', hi: 'नेट्रम म्यूरिएटिकम', pa: 'ਨੈਟ੍ਰਮ ਮਿਊਰੀਏਟਿਕਮ' } },
      { id: 'd', label: { en: 'Natrum Sulphuricum', hi: 'नेट्रम सल्फ्यूरिकम', pa: 'ਨੈਟ੍ਰਮ ਸਲਫਿਊਰੀਕਮ' } },
    ],
    correctOptionId: 'b',
    explanation: {
      en: 'Silicea (SiO₂·xH₂O) supports hair, nails, connective tissue, and acts as the classic “cleanser & eliminator” (seek medical advice for deep abscesses/foreign bodies).',
      hi: 'सिलिसिया (SiO₂·xH₂O) बाल, नाखून और संयोजी ऊतक को सहारा देता है और अपशिष्ट निष्कासन में सहायक है।',
      pa: 'ਸਿਲੀਸੀਆ (SiO₂·xH₂O) ਵਾਲ, ਨਹੁੰ ਅਤੇ ਕਨੈਕਟਿਵ ਟਿਸ਼ੂ ਨੂੰ ਸਹਾਰਾ ਦਿੰਦਾ ਹੈ ਅਤੇ ਕਚਰੇ ਦੇ ਨਿਕਾਸ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    id: 'q15',
    topic: 'chemistry',
    question: {
      en: 'What is the standard everyday decimal potency (dilution ratio) in classical Biochemic guides?',
      hi: 'शास्त्रीय बायोकेमिक पुस्तिकाओं में सामान्य दैनिक उपयोग की मानक पोटेंसी कौन-सी है?',
      pa: 'ਸ਼ਾਸਤਰੀ ਬਾਇਓਕੈਮਿਕ ਕਿਤਾਬਾਂ ਵਿੱਚ ਆਮ ਰੋਜ਼ਾਨਾ ਵਰਤੋਂ ਦੀ ਮਿਆਰੀ ਪੋਟੈਂਸੀ ਕਿਹੜੀ ਹੈ?',
    },
    options: [
      { id: 'a', label: { en: '6X (1 part in 1,000,000)', hi: '6X (दस लाख में 1 भाग)', pa: '6X (ਦਸ ਲੱਖ ਵਿੱਚ 1 ਹਿੱਸਾ)' } },
      { id: 'b', label: { en: '1X crude raw mineral', hi: '1X अपरिष्कृत खनिज', pa: '1X ਕੱਚਾ ਖਣਿਜ' } },
      { id: 'c', label: { en: '100% pure crystal', hi: '100% शुद्ध क्रिस्टल', pa: '100% ਸ਼ੁੱਧ ਕ੍ਰਿਸਟਲ' } },
      { id: 'd', label: { en: '50X', hi: '50X', pa: '50X' } },
    ],
    correctOptionId: 'a',
    explanation: {
      en: 'Both Boericke (1897) and the New Era Handbook recommend 6X (one-millionth decimal trituration) as the most generally useful potency.',
      hi: 'बोरिक (1897) और न्यू एरा पुस्तिका दोनों ने 6X को सामान्य दैनिक उपयोग हेतु सबसे उपयोगी बताया है।',
      pa: 'ਬੋਰਿਕ (1897) ਅਤੇ ਨਿਊ ਐਰਾ ਕਿਤਾਬ ਦੋਵਾਂ ਨੇ 6X ਨੂੰ ਆਮ ਵਰਤੋਂ ਲਈ ਸਭ ਤੋਂ ਵਧੀਆ ਦੱਸਿਆ ਹੈ।',
    },
  },
  {
    id: 'q16',
    topic: 'safety',
    question: {
      en: 'Which critical safety distinction applies to Kali Muriaticum (KCl)?',
      hi: 'काली म्यूरिएटिकम (KCl) के विषय में कौन-सी गंभीर सुरक्षा सावधानी अनिवार्य है?',
      pa: 'ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ (KCl) ਬਾਰੇ ਕਿਹੜੀ ਗੰਭੀਰ ਸੁਰੱਖਿਆ ਸਾਵਧਾਨੀ ਲਾਜ਼ਮੀ ਹੈ?',
    },
    options: [
      { id: 'a', label: { en: 'It is the same as potassium chlorate', hi: 'यह पोटेशियम क्लोरेट के समान है', pa: 'ਇਹ ਪੋਟੈਸ਼ੀਅਮ ਕਲੋਰੇਟ ਦੇ ਸਮਾਨ ਹੈ' } },
      { id: 'b', label: { en: 'It must NEVER be confused with potassium chlorate, which is poisonous', hi: 'इसे कभी पोटेशियम क्लोरेट न समझें — वह विष है', pa: 'ਇਸਨੂੰ ਕਦੇ ਪੋਟੈਸ਼ੀਅਮ ਕਲੋਰੇਟ ਨਾ ਸਮਝੋ — ਉਹ ਜ਼ਹਿਰ ਹੈ' } },
      { id: 'c', label: { en: 'It should replace blood-pressure medicines', hi: 'इससे ब्लड प्रेशर की दवा बंद कर देनी चाहिए', pa: 'ਇਸ ਨਾਲ ਬਲੱਡ ਪ੍ਰੈਸ਼ਰ ਦੀ ਦਵਾਈ ਬੰਦ ਕਰ ਦੇਣੀ ਚਾਹੀਦੀ ਹੈ' } },
      { id: 'd', label: { en: 'It must be given dry whole to newborns', hi: 'इसे नवजात को सूखी साबुत देना चाहिए', pa: 'ਇਸਨੂੰ ਨਵਜੰਮੇ ਬੱਚੇ ਨੂੰ ਸੁੱਕੀ ਸਾਬਤ ਦੇਣਾ ਚਾਹੀਦਾ ਹੈ' } },
    ],
    correctOptionId: 'b',
    explanation: {
      en: 'Kali Muriaticum is potassium chloride (KCl). Potassium chlorate is a completely different toxic chemical — never confuse them.',
      hi: 'काली म्यूरिएटिकम पोटेशियम क्लोराइड (KCl) है; पोटेशियम क्लोरेट एक खतरनाक विषैला रसायन है।',
      pa: 'ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ ਪੋਟੈਸ਼ੀਅਮ ਕਲੋਰਾਈਡ (KCl) ਹੈ; ਪੋਟੈਸ਼ੀਅਮ ਕਲੋਰੇਟ ਇੱਕ ਖ਼ਤਰਨਾਕ ਜ਼ਹਿਰੀਲਾ ਰਸਾਇਣ ਹੈ।',
    },
  },
  {
    id: 'q17',
    saltId: 'ferr-phos',
    topic: 'safety',
    question: {
      en: 'What is the correct chemical identity of the Biochemic iron salt linked to Pisces?',
      hi: 'मीन राशि से संबंधित सही जैव-चिकित्सा लौह लवण का रासायनिक नाम क्या है?',
      pa: 'ਮੀਨ ਰਾਸ਼ੀ ਨਾਲ ਸਬੰਧਤ ਸਹੀ ਬਾਇਓਕੈਮਿਕ ਲੋਹ ਲੂਣ ਦਾ ਰਸਾਇਣਕ ਨਾਮ ਕੀ ਹੈ?',
    },
    options: [
      { id: 'a', label: { en: 'Ferrous sulphate', hi: 'फेरस सल्फेट', pa: 'ਫੇਰਸ ਸਲਫੇਟ' } },
      { id: 'b', label: { en: 'Ferrum phosphoricum (Iron phosphate)', hi: 'फेरम फॉस्फोरिकम (आयरन फॉस्फेट)', pa: 'ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ (ਆਇਰਨ ਫਾਸਫੇਟ)' } },
      { id: 'c', label: { en: 'Ferric chloride', hi: 'फेरिक क्लोराइड', pa: 'ਫੇਰਿਕ ਕਲੋਰਾਈਡ' } },
      { id: 'd', label: { en: 'Potassium chlorate', hi: 'पोटेशियम क्लोरेट', pa: 'ਪੋਟੈਸ਼ੀਅਮ ਕਲੋਰੇਟ' } },
    ],
    correctOptionId: 'b',
    explanation: {
      en: 'Dr. Schüssler’s iron tissue salt is Ferrum phosphoricum (FePO₄·4H₂O), NOT ferrous sulphate.',
      hi: 'डॉ. शूसलर का लौह टिश्यू साल्ट फेरम फॉस्फोरिकम (FePO₄·4H₂O) है, फेरस सल्फेट नहीं।',
      pa: 'ਡਾ. ਸ਼ੂਸਲਰ ਦਾ ਲੋਹ ਟਿਸ਼ੂ ਸਾਲਟ ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ (FePO₄·4H₂O) ਹੈ, ਫੇਰਸ ਸਲਫੇਟ ਨਹੀਂ।',
    },
  },
  {
    id: 'q18',
    topic: 'safety',
    question: {
      en: 'How should Biochemic tissue salt tablets be given to infants and toddlers (ages 0–5)?',
      hi: '0–5 वर्ष के शिशुओं और छोटे बच्चों को टिश्यू साल्ट्स कैसे देना चाहिए?',
      pa: '0–5 ਸਾਲ ਦੇ ਸ਼ਿਸ਼ੂਆਂ ਅਤੇ ਛੋਟੇ ਬੱਚਿਆਂ ਨੂੰ ਟਿਸ਼ੂ ਸਾਲਟਸ ਕਿਵੇਂ ਦੇਣੇ ਚਾਹੀਦੇ ਹਨ?',
    },
    options: [
      { id: 'a', label: { en: 'Crushed & dissolved in clean lukewarm water (never dry whole pills)', hi: 'पीसकर साफ़ गुनगुने पानी में घोलकर (साबुत सूखी गोली नहीं)', pa: 'ਪੀਸ ਕੇ ਸਾਫ਼ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ (ਸਾਬਤ ਸੁੱਕੀ ਗੋਲੀ ਨਹੀਂ)' } },
      { id: 'b', label: { en: 'Mixed into strong coffee', hi: 'तेज़ कॉफी में मिलाकर', pa: 'ਤੇਜ਼ ਕੌਫੀ ਵਿੱਚ ਮਿਲਾ ਕੇ' } },
      { id: 'c', label: { en: 'Triple the adult dose', hi: 'वयस्क की तिगुनी खुराक', pa: 'ਬਾਲਗ ਦੀ ਤਿੰਨ ਗੁਣਾ ਖੁਰਾਕ' } },
      { id: 'd', label: { en: 'Used instead of emergency hospital care for high fever', hi: 'तेज़ बुखार में अस्पताल जाने के बजाय', pa: 'ਤੇਜ਼ ਬੁਖਾਰ ਵਿੱਚ ਹਸਪਤਾਲ ਜਾਣ ਦੀ ਬਜਾਏ' } },
    ],
    correctOptionId: 'a',
    explanation: {
      en: 'Crushing and dissolving the tablet in a spoon of clean lukewarm water prevents choking risk; always consult a doctor if unsure.',
      hi: 'गुनगुने पानी में घोलकर देने से गले में अटकने का खतरा नहीं होता; कोई संदेह हो तो तुरंत बाल चिकित्सक से मिलें।',
      pa: 'ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਦੇਣ ਨਾਲ ਗਲੇ ਵਿੱਚ ਅਟਕਣ ਦਾ ਖ਼ਤਰਾ ਨਹੀਂ ਰਹਿੰਦਾ; ਸ਼ੱਕ ਹੋਣ ’ਤੇ ਤੁਰੰਤ ਡਾਕਟਰ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।',
    },
  },
  {
    id: 'q19',
    topic: 'safety',
    question: {
      en: 'If someone has chest pain, breathing distress, blue lips, or fever above 104°F, what is the ONLY safe action?',
      hi: 'सीने में दर्द, साँस की तकलीफ, होंठ नीले पड़ना या >104°F बुखार में एकमात्र सुरक्षित कदम क्या है?',
      pa: 'ਛਾਤੀ ਵਿੱਚ ਦਰਦ, ਸਾਹ ਦੀ ਤਕਲੀਫ਼, ਬੁੱਲ੍ਹ ਨੀਲੇ ਪੈਣਾ ਜਾਂ >104°F ਬੁਖਾਰ ਵਿੱਚ ਇੱਕੋ-ਇੱਕ ਸੁਰੱਖਿਅਤ ਕਦਮ ਕੀ ਹੈ?',
    },
    options: [
      { id: 'a', label: { en: 'Take cell salts every 5 minutes at home', hi: 'घर पर हर 5 मिनट में गोली लें', pa: 'ਘਰ ਵਿੱਚ ਹਰ 5 ਮਿੰਟ ਬਾਅਦ ਗੋਲੀ ਲਓ' } },
      { id: 'b', label: { en: 'Seek immediate emergency hospital / qualified doctor care', hi: 'तुरंत आपातकालीन अस्पताल / योग्य डॉक्टर से संपर्क करें', pa: 'ਤੁਰੰਤ ਐਮਰਜੈਂਸੀ ਹਸਪਤਾਲ / ਯੋਗ ਡਾਕਟਰ ਨਾਲ ਸੰਪਰਕ ਕਰੋ' } },
      { id: 'c', label: { en: 'Wait 3 days for home improvement', hi: '3 दिन घर पर इंतज़ार करें', pa: '3 ਦਿਨ ਘਰ ਵਿੱਚ ਉਡੀਕ ਕਰੋ' } },
      { id: 'd', label: { en: 'Stop all prescribed hospital medicines', hi: 'डॉक्टर की दवाएँ तुरंत रोक दें', pa: 'ਡਾਕਟਰ ਦੀਆਂ ਦਵਾਈਆਂ ਤੁਰੰਤ ਰੋਕ ਦਿਓ' } },
    ],
    correctOptionId: 'b',
    explanation: {
      en: 'Emergency red flags always require immediate professional hospital care. Biochemic salts are supportive wellness aids and never replace doctors.',
      hi: 'आपातकालीन लक्षणों में सदैव तुरंत अस्पताल जाएं। बायोकेमिक लवण कभी डॉक्टर के इलाज का विकल्प नहीं हैं।',
      pa: 'ਐਮਰਜੈਂਸੀ ਲੱਛਣਾਂ ਵਿੱਚ ਹਮੇਸ਼ਾ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ। ਬਾਇਓਕੈਮਿਕ ਲੂਣ ਕਦੇ ਵੀ ਡਾਕਟਰੀ ਇਲਾਜ ਦਾ ਬਦਲ ਨਹੀਂ ਹਨ।',
    },
  },
  {
    id: 'q20',
    topic: 'history',
    question: {
      en: 'Which classical New Era combination letter is the winter seasonal formula for coughs, colds & catarrh?',
      hi: 'खांसी, जुकाम और नज़ले के लिए न्यू एरा का कौन-सा शीतकालीन संयोजन (कॉम्बिनेशन) प्रसिद्ध है?',
      pa: 'ਖੰਘ, ਜ਼ੁਕਾਮ ਅਤੇ ਨਜ਼ਲੇ ਲਈ ਨਿਊ ਐਰਾ ਦਾ ਕਿਹੜਾ ਸਰਦੀਆਂ ਦਾ ਕੰਬੀਨੇਸ਼ਨ ਪ੍ਰਸਿੱਧ ਹੈ?',
    },
    options: [
      { id: 'a', label: { en: 'Combination J (Ferr. Phos., Kali Mur., Nat. Mur.)', hi: 'कॉम्बिनेशन J (फेरम फॉस, काली म्यूर, नेट म्यूर)', pa: 'ਕੰਬੀਨੇਸ਼ਨ J (ਫੇਰਮ ਫਾਸ, ਕਾਲੀ ਮਿਊਰ, ਨੈਟ ਮਿਊਰ)' } },
      { id: 'b', label: { en: 'Combination S (Summer seasonal)', hi: 'कॉम्बिनेशन S (ग्रीष्मकालीन)', pa: 'ਕੰਬੀਨੇਸ਼ਨ S (ਗਰਮੀਆਂ ਵਾਲਾ)' } },
      { id: 'c', label: { en: 'Combination K (Brittle nails & hair)', hi: 'कॉम्बिनेशन K (नाखून और बाल)', pa: 'ਕੰਬੀਨੇਸ਼ਨ K (ਨਹੁੰ ਅਤੇ ਵਾਲ)' } },
      { id: 'd', label: { en: 'Combination R (Teething)', hi: 'कॉम्बिनेशन R (दाँत निकलना)', pa: 'ਕੰਬੀਨੇਸ਼ਨ R (ਦੰਦ ਨਿਕਲਣਾ)' } },
    ],
    correctOptionId: 'a',
    explanation: {
      en: 'Combination J (Ferr. Phos., Kali Mur., Nat. Mur.) is the classical winter seasonal formula; Combination S is the summer seasonal formula.',
      hi: 'कॉम्बिनेशन J (फेरम फॉस, काली म्यूर, नेट म्यूर) शीतकालीन सूत्र है; कॉम्बिनेशन S ग्रीष्मकालीन सूत्र है।',
      pa: 'ਕੰਬੀਨੇਸ਼ਨ J (ਫੇਰਮ ਫਾਸ, ਕਾਲੀ ਮਿਊਰ, ਨੈਟ ਮਿਊਰ) ਸਰਦੀਆਂ ਦਾ ਸੂਤਰ ਹੈ; ਕੰਬੀਨੇਸ਼ਨ S ਗਰਮੀਆਂ ਦਾ ਸੂਤਰ ਹੈ।',
    },
  },
];

export function formatHistoryReplyText(lang: Language): string {
  const timelineSummary = BIOCHEMIC_HISTORY.timeline
    .slice(0, 6)
    .map((t) => `${t.year}: ${t.title[lang]}`)
    .join(' · ');
  if (lang === 'hi') {
    return `${BIOCHEMIC_HISTORY.heading.hi}\n\n${BIOCHEMIC_HISTORY.definition.hi}\n\nप्रमुख समयरेखा: ${timelineSummary} · 1894 (कैरी) · 1897 (बोरिक)।\n\nसुरक्षा नियम: मानक पोटेंसी 6X (1:10,00,000)। काली म्यूरिएटिकम (KCl) को कभी भी पोटेशियम क्लोरेट (विष) न समझें, और फेरम फॉस्फोरिकम को फेरस सल्फेट न समझें।`;
  }
  if (lang === 'pa') {
    return `${BIOCHEMIC_HISTORY.heading.pa}\n\n${BIOCHEMIC_HISTORY.definition.pa}\n\nਮੁੱਖ ਸਮਾਂ-ਰੇਖਾ: ${timelineSummary} · 1894 (ਕੈਰੀ) · 1897 (ਬੋਰਿਕ)।\n\nਸੁਰੱਖਿਆ ਨਿਯਮ: ਮਿਆਰੀ ਪੋਟੈਂਸੀ 6X (1:10,00,000)। ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ (KCl) ਨੂੰ ਕਦੇ ਵੀ ਪੋਟੈਸ਼ੀਅਮ ਕਲੋਰੇਟ (ਜ਼ਹਿਰ) ਨਾ ਸਮਝੋ, ਅਤੇ ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ ਨੂੰ ਫੇਰਸ ਸਲਫੇਟ ਨਾ ਸਮਝੋ।`;
  }
  return `${BIOCHEMIC_HISTORY.heading.en}\n\n${BIOCHEMIC_HISTORY.definition.en}\n\nKey Timeline: ${timelineSummary} · 1894 (Carey) · 1897 (Boericke).\n\nSafety Rule: Standard potency is 6X (1 in 1,000,000). Never confuse Kali Muriaticum (KCl) with potassium chlorate (a poison), nor Ferrum Phosphoricum with ferrous sulphate.`;
}
