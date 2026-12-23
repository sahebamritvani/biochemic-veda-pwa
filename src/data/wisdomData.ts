import { VedicWisdom } from '../types';
import { getDatewiseRotatingIndex } from '../utils/dailyRotation';

export const VEDIC_WISDOM_LIST: VedicWisdom[] = [
  {
    id: 'wisdom_1',
    sanskritMantra: 'शरीरमाद्यं खलु धर्मसाधनम्',
    principle: {
      en: 'The physical body is the foremost sacred instrument for fulfilling life’s purpose and duty.',
      hi: 'यह स्वस्थ शरीर ही धर्म, सेवा और जीवन के सभी श्रेष्ठ कार्यों को सिद्ध करने का प्रथम साधन है।',
      pa: 'ਇਹ ਤੰਦਰੁਸਤ ਸਰੀਰ ਹੀ ਧਰਮ, ਸੇਵਾ ਅਤੇ ਜੀਵਨ ਦੇ ਸਾਰੇ ਉੱਤਮ ਕਾਰਜਾਂ ਨੂੰ ਪੂਰਾ ਕਰਨ ਦਾ ਪਹਿਲਾ ਸਾਧਨ ਹੈ।',
    },
    author: {
      en: 'Mahakavi Kalidasa (Kumarasambhava 5.33)',
      hi: 'महाकवि कालिदास (कुमारसंभवम् ५.३३)',
      pa: 'ਮਹਾਕਵੀ ਕਾਲੀਦਾਸ (ਕੁਮਾਰਸੰਭਵ ੫.੩੩)',
    },
    insight: {
      en: 'Dr. Schüssler showed that when the 12 inorganic mineral salts within cells fall below balance, the bodily temple weakens. Restoring these salts protects vitality for lifelong purpose.',
      hi: 'डॉ. शूस्लर ने सिद्ध किया कि जब कोशिकाओं में १२ अकार्बनिक ऊतक लवणों का संतुलन बिगड़ता है, तभी शरीर शिथिल पड़ता है। इन लवणों की पूर्ति से शरीर पुनः सबल बनता है।',
      pa: 'ਡਾ. ਸ਼ੂਸਲਰ ਨੇ ਸਿੱਧ ਕੀਤਾ ਕਿ ਜਦੋਂ ਸੈੱਲਾਂ ਵਿੱਚ ੧੨ ਖਣਿਜ ਲੂਣਾਂ ਦਾ ਸੰਤੁਲਨ ਵਿਗੜਦਾ ਹੈ, ਤਾਂ ਹੀ ਸਰੀਰ ਕਮਜ਼ੋਰ ਹੁੰਦਾ ਹੈ। ਇਹਨਾਂ ਦੀ ਪੂਰਤੀ ਸਰੀਰ ਨੂੰ ਮੁੜ ਨਰੋਆ ਕਰਦੀ ਹੈ।',
    },
    practicalTip: {
      en: 'Dissolve tissue salt tablets slowly on the tongue; cellular assimilation begins directly in the mouth mucosa.',
      hi: 'टिशू सॉल्ट की गोलियों को जीभ पर धीरे-धीरे घुलने दें; कोशिकाओं का अवशोषण मुख की झिल्ली से ही आरंभ हो जाता है।',
      pa: 'ਟਿਸ਼ੂ ਲੂਣ ਦੀਆਂ ਗੋਲੀਆਂ ਨੂੰ ਜੀਭ ਉੱਤੇ ਹੌਲੀ-ਹੌਲੀ ਘੁਲਣ ਦਿਓ; ਸੈੱਲਾਂ ਵਿੱਚ ਸੋਖਣ ਮੂੰਹ ਰਾਹੀਂ ਹੀ ਸ਼ੁਰੂ ਹੋ ਜਾਂਦਾ ਹੈ।',
    },
    relatedSaltId: 'calc-phos',
  },
  {
    id: 'wisdom_2',
    sanskritMantra: 'समदोषः समाग्निश्च समधातुमलक्रियः। प्रसन्नात्मेन्द्रियमनाः स्वस्थ इत्यभिधीयते॥',
    principle: {
      en: 'One whose biological energies, metabolic fire, tissues, and eliminations are balanced, and whose mind and senses are serene, is truly healthy.',
      hi: 'जिसके दोष, पाचन अग्नि, सातों धातुएं और मल-क्रियाएं संतुलित हों, तथा जिसकी आत्मा, इंद्रियां व मन प्रसन्न हों, वही सच्चा स्वस्थ व्यक्ति है।',
      pa: 'ਜਿਸਦੇ ਦੋਸ਼, ਪਾਚਨ ਅਗਨੀ, ਧਾਤੂਆਂ ਅਤੇ ਮਲ-ਕਿਰਿਆਵਾਂ ਸੰਤੁਲਿਤ ਹੋਣ ਅਤੇ ਮਨ ਤੇ ਇੰਦਰੀਆਂ ਪ੍ਰਸੰਨ ਹੋਣ, ਉਹੀ ਅਸਲ ਸਿਹਤਮੰਦ ਹੈ।',
    },
    author: {
      en: 'Acharya Sushruta (Sushruta Samhita, Sutrasthana 15.41)',
      hi: 'आचार्य सुश्रुत (सुश्रुत संहिता, सूत्रस्थान १५.४१)',
      pa: 'ਆਚਾਰੀਆ ਸੁਸ਼ਰੁਤ (ਸੁਸ਼ਰੁਤ ਸੰਹਿਤਾ, ਸੂਤਰਸਥਾਨ ੧੫.੪੧)',
    },
    insight: {
      en: 'Biochemic salts act as gentle physiological catalysts, awakening each cell’s natural equilibrium without suppressing vital functions.',
      hi: 'बायोकेमिक लवण शरीर में सौम्य प्राकृतिक उत्प्रेरक का कार्य करते हैं और बिना किसी दबाव के कोशिकाओं की स्वाभाविक समरसता जगाते हैं।',
      pa: 'ਬਾਇਓਕੈਮਿਕ ਲੂਣ ਸਰੀਰ ਵਿੱਚ ਸਹਿਜ ਉਤਪ੍ਰੇਰਕ ਦਾ ਕੰਮ ਕਰਦੇ ਹਨ ਅਤੇ ਬਿਨਾਂ ਕਿਸੇ ਦਬਾਅ ਦੇ ਸੈੱਲਾਂ ਦਾ ਕੁਦਰਤੀ ਸੰਤੁਲਨ ਬਹਾਲ ਕਰਦੇ ਹਨ।',
    },
    practicalTip: {
      en: 'Take acute cramp remedies like Magnesia Phos in lukewarm pure water for rapid cellular diffusion.',
      hi: 'अचानक ऐंठन या शूल में मैग्नीशिया फॉस को स्वच्छ गुनगुने जल में घोलकर लें; उष्णता से अवशोषण शीघ्र होता है।',
      pa: 'ਅਚਾਨਕ ਮਰੋੜ ਜਾਂ ਦਰਦ ਵਿੱਚ ਮੈਗਨੀਸ਼ੀਆ ਫਾਸ ਨੂੰ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਲਓ; ਗਰਮੀ ਨਾਲ ਅਸਰ ਤੇਜ਼ ਹੁੰਦਾ ਹੈ।',
    },
    relatedSaltId: 'mag-phos',
  },
  {
    id: 'wisdom_3',
    sanskritMantra: 'यथा पिण्डे तथा ब्रह्माण्डे, यथा ब्रह्माण्डे तथा पिण्डे',
    principle: {
      en: 'As is the human microcosm, so is the vast cosmos; the very mineral elements shaping creation sustain our living cells.',
      hi: 'जैसा इस सूक्ष्म शरीर के कण-कण में है, वैसा ही इस विराट ब्रह्मांड में है; जिन तत्वों से सृष्टि रची गई, उन्हीं से हमारी कोशिकाएं निर्मित हैं।',
      pa: 'ਜਿਵੇਂ ਇਸ ਸਰੀਰ ਦੇ ਕਣ-ਕਣ ਵਿੱਚ ਹੈ, ਤਿਵੇਂ ਹੀ ਸਾਰੇ ਬ੍ਰਹਿਮੰਡ ਵਿੱਚ ਹੈ; ਜਿਹਨਾਂ ਤੱਤਾਂ ਨਾਲ ਸ੍ਰਿਸ਼ਟੀ ਬਣੀ ਹੈ, ਓਹੀ ਸਾਡੇ ਸੈੱਲਾਂ ਵਿੱਚ ਹਨ।',
    },
    author: {
      en: 'Yajurveda Tradition & Yoga Vasishtha',
      hi: 'यजुर्वेद परंपरा एवं योग वासिष्ठ',
      pa: 'ਯਜੁਰਵੇਦ ਪਰੰਪਰਾ ਅਤੇ ਯੋਗ ਵਸ਼ਿਸ਼ਟ',
    },
    insight: {
      en: 'Dr. Schüssler’s core law: restoring missing inorganic cell-salts re-establishes harmony between bodily tissue and natural law.',
      hi: 'डॉ. शूस्लर का मूल नियम है कि कोशिकाओं में घटे हुए अकार्बनिक लवणों की पूर्ति मात्र से शरीर पुनः प्राकृतिक लय में लौट आता है।',
      pa: 'ਡਾ. ਸ਼ੂਸਲਰ ਦਾ ਮੂਲ ਨਿਯਮ ਹੈ ਕਿ ਸੈੱਲਾਂ ਵਿੱਚ ਘਟੇ ਹੋਏ ਖਣਿਜ ਲੂਣਾਂ ਦੀ ਪੂਰਤੀ ਨਾਲ ਸਰੀਰ ਮੁੜ ਕੁਦਰਤੀ ਲਯ ਵਿੱਚ ਆ ਜਾਂਦਾ ਹੈ।',
    },
    practicalTip: {
      en: 'Pause for three calm breaths before taking any dose so the body receives nutrients in a relaxed state.',
      hi: 'दवा लेने से पहले तीन गहरे शांत श्वास लें ताकि शरीर विश्रांत अवस्था में पूर्ण लाभ ग्रहण करे।',
      pa: 'ਦਵਾਈ ਲੈਣ ਤੋਂ ਪਹਿਲਾਂ ਤਿੰਨ ਸ਼ਾਂਤ ਸਾਹ ਲਓ ਤਾਂ ਜੋ ਸਰੀਰ ਸਹਿਜ ਹਾਲਤ ਵਿੱਚ ਪੂਰਾ ਲਾਭ ਪ੍ਰਾਪਤ ਕਰੇ।',
    },
    relatedSaltId: 'ferr-phos',
  },
  {
    id: 'wisdom_4',
    sanskritMantra: 'प्राणो हि भूतानामायुः',
    principle: {
      en: 'Prana—vital oxygenation and cellular breath—is the true foundation of longevity and vitality.',
      hi: 'प्राणवायु ही समस्त प्राणियों की वास्तविक आयु, ऊर्जा और तेजस्विता का आधार है।',
      pa: 'ਪ੍ਰਾਣਵਾਯੂ ਹੀ ਸਾਰੇ ਜੀਵਾਂ ਦੀ ਅਸਲ ਉਮਰ, ਊਰਜਾ ਅਤੇ ਜੀਵਨ-ਸ਼ਕਤੀ ਦਾ ਆਧਾਰ ਹਨ।',
    },
    author: {
      en: 'Taittiriya Upanishad (2.3.1)',
      hi: 'तैत्तिरीय उपनिषद् (२.३.१)',
      pa: 'ਤੈਤਿਰੀਯ ਉਪਨਿਸ਼ਦ (੨.੩.੧)',
    },
    insight: {
      en: 'Ferrum Phosphoricum carries oxygen through red blood cells, calming early fever and first-stage inflammation naturally.',
      hi: 'फेरम फॉस्फोरिकम लाल रक्त कणिकाओं में प्राणवायु के प्रवाह को संभालता है और प्रारंभिक सूजन व ज्वर को सौम्यता से शांत करता है।',
      pa: 'ਫੇਰਮ ਫਾਸਫੋਰਿਕਮ ਲਾਲ ਲਹੂ ਕਣਾਂ ਵਿੱਚ ਆਕਸੀਜਨ ਦੇ ਸੰਚਾਰ ਨੂੰ ਸੰਭਾਲਦਾ ਹੈ ਅਤੇ ਸ਼ੁਰੂਆਤੀ ਸੋਜ ਤੇ ਬੁਖਾਰ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
    },
    practicalTip: {
      en: 'Practice gentle morning fresh-air breathing alongside balanced nutrition to support healthy oxygenation.',
      hi: 'स्वस्थ ऑक्सीजन प्रवाह के लिए प्रातःकाल खुली ताजी हवा में शांत श्वास-अभ्यास को दिनचर्या का अंग बनाएं।',
      pa: 'ਸਿਹਤਮੰਦ ਆਕਸੀਜਨ ਸੰਚਾਰ ਲਈ ਸਵੇਰੇ ਤਾਜ਼ੀ ਹਵਾ ਵਿੱਚ ਸ਼ਾਂਤ ਸਾਹ-ਅਭਿਆਸ ਨੂੰ ਰੋਜ਼ਾਨਾ ਨਿਯਮ ਬਣਾਓ।',
    },
    relatedSaltId: 'ferr-phos',
  },
  {
    id: 'wisdom_5',
    sanskritMantra: 'मन एव मनुष्याणां कारणं बन्धमोक्षयोः',
    principle: {
      en: 'The mind alone governs exhaustion or peace; a serene mind strengthens every nerve pathway.',
      hi: 'मन ही मनुष्य के बंधन और शांति का मूल कारण है; प्रसन्न व शांत मन से समस्त स्नायु तंत्र पुष्ट होता है।',
      pa: 'ਮਨ ਹੀ ਮਨੁੱਖ ਦੇ ਤਣਾਅ ਅਤੇ ਸ਼ਾਂਤੀ ਦਾ ਮੂਲ ਕਾਰਨ ਹੈ; ਸ਼ਾਂਤ ਤੇ ਅਡੋਲ ਮਨ ਨਾਲ ਸਾਰੀਆਂ ਨਸਾਂ ਮਜ਼ਬੂਤ ਹੁੰਦੀਆਂ ਹਨ।',
    },
    author: {
      en: 'Amritabindu Upanishad (Verse 2)',
      hi: 'अमृतबिन्दु उपनिषद् (श्लोक २)',
      pa: 'ਅੰਮ੍ਰਿਤਬਿੰਦੂ ਉਪਨਿਸ਼ਦ (ਸ਼ਲੋਕ ੨)',
    },
    insight: {
      en: 'Kali Phosphoricum nourishes nerve cells depleted by mental fatigue, study strain, or anxious sleeplessness.',
      hi: 'काली फॉस्फोरिकम अत्यधिक मानसिक परिश्रम, परीक्षा तनाव या अनिद्रा से थकी स्नायु कोशिकाओं को पोषण प्रदान करता है।',
      pa: 'ਕਾਲੀ ਫਾਸਫੋਰਿਕਮ ਦਿਮਾਗੀ ਮਿਹਨਤ, ਚਿੰਤਾ ਜਾਂ ਨੀਂਦ ਦੀ ਕਮੀ ਨਾਲ ਥੱਕੇ ਨਸ ਸੈੱਲਾਂ ਨੂੰ ਨਵੀਂ ਤਾਕਤ ਦਿੰਦਾ ਹੈ।',
    },
    practicalTip: {
      en: 'Avoid screen glare 30 minutes before sleep to let the nervous system restore its natural potassium phosphate rhythm.',
      hi: 'सोने से ३० मिनट पूर्व मोबाइल और तेज प्रकाश से दूरी रखें ताकि स्नायु तंत्र सहज विश्राम पा सके।',
      pa: 'ਸੌਣ ਤੋਂ ੩੦ ਮਿੰਟ ਪਹਿਲਾਂ ਮੋਬਾਈਲ ਅਤੇ ਤੇਜ਼ ਰੋਸ਼ਨੀ ਤੋਂ ਦੂਰੀ ਰੱਖੋ ਤਾਂ ਜੋ ਦਿਮਾਗੀ ਨਸਾਂ ਨੂੰ ਪੂਰਾ ਆਰਾਮ ਮਿਲੇ।',
    },
    relatedSaltId: 'kali-phos',
  },
  {
    id: 'wisdom_6',
    sanskritMantra: 'आपो वा इदं सर्वं विश्वा भूतान्यापः',
    principle: {
      en: 'Water sustains every living organism; balanced cellular hydration preserves both tissues and clarity.',
      hi: 'जल ही समस्त जीवों का जीवनधार है; कोशिकाओं का सम्यक जल संतुलन ही शरीर को स्वस्थ व निर्मल रखता है।',
      pa: 'ਪਾਣੀ ਹੀ ਸਾਰੇ ਜੀਵਾਂ ਦਾ ਮੁੱਖ ਆਧਾਰ ਹੈ; ਸੈੱਲਾਂ ਵਿਚਲਾ ਸਹੀ ਪਾਣੀ ਸੰਤੁਲਨ ਹੀ ਤੰਦਰੁਸਤੀ ਦੀ ਨੀਂਹ ਹੈ।',
    },
    author: {
      en: 'Mahanarayana Upanishad',
      hi: 'महानारायण उपनिषद्',
      pa: 'ਮਹਾਨਾਰਾਇਣ ਉਪਨਿਸ਼ਦ',
    },
    insight: {
      en: 'Natrum Muriaticum regulates water distribution—relieving both excessive watery discharges and deep tissue dryness.',
      hi: 'नेट्रम म्यूरिएटिकम शरीर में जल वितरण का नियमन करता है, जिससे पानी जैसे स्राव व अत्यधिक सूखेपन दोनों में संतुलन आता है।',
      pa: 'ਨੇਟਰਮ ਮਿਊਰੀਐਟਿਕਮ ਸਰੀਰ ਵਿੱਚ ਪਾਣੀ ਦੀ ਵੰਡ ਨੂੰ ਸੰਭਾਲਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਪਾਣੀ ਵਰਗੇ ਰਸਾਅ ਅਤੇ ਖੁਸ਼ਕੀ ਦੋਵਾਂ ਵਿੱਚ ਸੰਤੁਲਨ ਆਉਂਦਾ ਹੈ।',
    },
    practicalTip: {
      en: 'Sip water slowly while seated rather than gulping ice-cold drinks during meals.',
      hi: 'भोजन के बीच बर्फ जैसा ठंडा पानी एक साथ न पीएं; शांत बैठकर घूंट-घूंट सामान्य जल पिएं।',
      pa: 'ਭੋਜਨ ਦੇ ਵਿਚਕਾਰ ਬਰਫ਼ ਵਰਗਾ ਠੰਢਾ ਪਾਣੀ ਇਕੱਠਾ ਨਾ ਪੀਓ; ਬੈਠ ਕੇ ਘੁੱਟ-ਘੁੱਟ ਸਾਦਾ ਪਾਣੀ ਪੀਓ।',
    },
    relatedSaltId: 'nat-mur',
  },
  {
    id: 'wisdom_7',
    sanskritMantra: 'धर्मार्थकाममोक्षाणामारोग्यं मूलमुत्तमम्',
    principle: {
      en: 'Good health is the supreme root of duty, purposeful work, joy, and spiritual realization.',
      hi: 'धर्म, अर्थ, काम और मोक्ष—जीवन के चारों पुरुषार्थों की प्राप्ति का सर्वोत्तम मूल आधार उत्तम आरोग्य ही है।',
      pa: 'ਧਰਮ, ਅਰਥ, ਕਾਮ ਅਤੇ ਮੋਖ—ਜੀਵਨ ਦੇ ਚਾਰਾਂ ਮਨੋਰਥਾਂ ਦੀ ਪ੍ਰਾਪਤੀ ਦਾ ਸਭ ਤੋਂ ਉੱਤਮ ਮੂਲ ਚੰਗੀ ਸਿਹਤ ਹੀ ਹੈ।',
    },
    author: {
      en: 'Acharya Charaka (Charaka Samhita, Sutrasthana 1.15)',
      hi: 'आचार्य चरक (चरक संहिता, सूत्रस्थान १.१५)',
      pa: 'ਆਚਾਰੀਆ ਚਰਕ (ਚਰਕ ਸੰਹਿਤਾ, ਸੂਤਰਸਥਾਨ ੧.੧੫)',
    },
    insight: {
      en: 'Preserving daily cellular mineral nutrition keeps energy steady before chronic deficiencies can set in.',
      hi: 'दैनिक कोशिकीय खनिज पोषण को संतुलित रखने से शरीर में दीर्घकालिक कमियों से पहले ही ऊर्जा बनी रहती है।',
      pa: 'ਰੋਜ਼ਾਨਾ ਸੈੱਲਾਂ ਦੇ ਖਣਿਜ ਪੋਸ਼ਣ ਨੂੰ ਸੰਤੁਲਿਤ ਰੱਖਣ ਨਾਲ ਲੰਬੇ ਸਮੇਂ ਦੀਆਂ ਕਮਜ਼ੋਰੀਆਂ ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਤਾਕਤ ਬਣੀ ਰਹਿੰਦੀ ਹੈ।',
    },
    practicalTip: {
      en: 'Keep a consistent sleep and meal schedule—regularity is half of daily wellness.',
      hi: 'सोने, जागने और भोजन का समय नियमित रखें; नियमित दिनचर्या आधे रोग स्वतः दूर रखती है।',
      pa: 'ਸੌਣ, ਜਾਗਣ ਅਤੇ ਭੋਜਨ ਦਾ ਸਮਾਂ ਨਿਯਮਤ ਰੱਖੋ; ਨਿਯਮਤ ਜੀਵਨ-ਸ਼ੈਲੀ ਅੱਧੇ ਰੋਗਾਂ ਤੋਂ ਆਪਣੇ-ਆਪ ਬਚਾਉਂਦੀ ਹੈ।',
    },
    relatedSaltId: 'calc-phos',
  },
  {
    id: 'wisdom_8',
    sanskritMantra: 'स्वस्थस्य स्वास्थ्यरक्षणमातुरस्य विकारप्रशमनम् च',
    principle: {
      en: 'The dual aim of true medicine is to safeguard the health of the healthy and gently soothe the ailments of the sick.',
      hi: 'सच्चे चिकित्सा विज्ञान के दो उद्देश्य हैं—स्वस्थ व्यक्ति के स्वास्थ्य की रक्षा करना तथा रोगी के विकारों को शांत करना।',
      pa: 'ਸੱਚੇ ਚਿਕਿਤਸਾ ਵਿਗਿਆਨ ਦੇ ਦੋ ਉਦੇਸ਼ ਹਨ—ਤੰਦਰੁਸਤ ਦੀ ਸਿਹਤ ਦੀ ਰੱਖਿਆ ਕਰਨਾ ਅਤੇ ਰੋਗੀ ਦੇ ਵਿਕਾਰਾਂ ਨੂੰ ਸ਼ਾਂਤ ਕਰਨਾ।',
    },
    author: {
      en: 'Charaka Samhita (Sutrasthana 30.26)',
      hi: 'चरक संहिता (सूत्रस्थान ३०.२६)',
      pa: 'ਚਰਕ ਸੰਹਿਤਾ (ਸੂਤਰਸਥਾਨ ੩੦.੨੬)',
    },
    insight: {
      en: 'Biochemic tissue salts embody both roles: daily preventive nourishment and gentle acute support without chemical toxicity.',
      hi: 'बायोकेमिक ऊतक लवण इन दोनों उद्देश्यों को पूर्ण करते हैं—दैनिक सुरक्षात्मक पोषण तथा बिना दुष्प्रभाव के सौम्य उपचार।',
      pa: 'ਬਾਇਓਕੈਮਿਕ ਟਿਸ਼ੂ ਲੂਣ ਇਹਨਾਂ ਦੋਵਾਂ ਉਦੇਸ਼ਾਂ ਨੂੰ ਪੂਰਾ ਕਰਦੇ ਹਨ—ਰੋਜ਼ਾਨਾ ਸੁਰੱਖਿਆ ਪੋਸ਼ਣ ਅਤੇ ਬਿਨਾਂ ਨੁਕਸਾਨ ਦੇ ਸਹਿਜ ਇਲਾਜ।',
    },
    practicalTip: {
      en: 'Preventive seasonal awareness—warm drinks in winter, cool hydration in summer—supports tissue salt balance.',
      hi: 'ऋतु के अनुरूप आहार चुनें—शीत में उष्ण पेय और ग्रीष्म में शीतल जल कोशिकीय संतुलन की रक्षा करते हैं।',
      pa: 'ਮੌਸਮ ਅਨੁਸਾਰ ਖਾਣ-ਪੀਣ ਚੁਣੋ—ਸਰਦੀ ਵਿੱਚ ਕੋਸਾ ਪਾਣੀ ਅਤੇ ਗਰਮੀ ਵਿੱਚ ਤਾਜ਼ਗੀ ਭਰਿਆ ਪਾਣੀ ਸੈੱਲਾਂ ਦੀ ਰੱਖਿਆ ਕਰਦਾ ਹੈ।',
    },
    relatedSaltId: 'kali-mur',
  },
  {
    id: 'wisdom_9',
    sanskritMantra: 'युक्ताहारविहारस्य युक्तचेष्टस्य कर्मसु। युक्तस्वप्नावबोधस्य योगो भवति दुःखहा॥',
    principle: {
      en: 'For one who is temperate in food, recreation, work, sleep, and wakefulness, disciplined living removes sorrow and strain.',
      hi: 'जिसका आहार-विहार, कर्मों में चेष्टा तथा सोना और जागना संतुलित व नियमित है, उसका जीवन रोग और दुःख से मुक्त रहता है।',
      pa: 'ਜਿਸਦਾ ਭੋਜਨ, ਵਿਹਾਰ, ਕੰਮ-ਕਾਜ ਅਤੇ ਸੌਣਾ-ਜਾਗਣਾ ਸੰਤੁਲਿਤ ਹੈ, ਉਸਦਾ ਜੀਵਨ ਦੁੱਖਾਂ ਅਤੇ ਰੋਗਾਂ ਤੋਂ ਮੁਕਤ ਰਹਿੰਦਾ ਹੈ।',
    },
    author: {
      en: 'Shrimad Bhagavad Gita (6.17)',
      hi: 'श्रीमद्भगवद्गीता (अध्याय ६, श्लोक १७)',
      pa: 'ਸ਼੍ਰੀਮਦ ਭਗਵਦ ਗੀਤਾ (ਅਧਿਆਇ ੬, ਸ਼ਲੋਕ ੧੭)',
    },
    insight: {
      en: 'Balanced nourishment and adequate rest allow Natrum Phosphoricum and Kali Phosphoricum to replenish acid and nerve reserves overnight.',
      hi: 'संयमित भोजन और समय पर निद्रा से शरीर में अम्ल व स्नायु लवणों की रात्रिकालीन पुनःपूर्ति सहज रूप से होती है।',
      pa: 'ਸੰਯਮਿਤ ਭੋਜਨ ਅਤੇ ਸਮੇਂ ਸਿਰ ਨੀਂਦ ਨਾਲ ਸਰੀਰ ਵਿੱਚ ਤੇਜ਼ਾਬ ਅਤੇ ਨਸਾਂ ਦੇ ਲੂਣਾਂ ਦੀ ਰਾਤ ਵੇਲੇ ਕੁਦਰਤੀ ਪੂਰਤੀ ਹੁੰਦੀ ਹੈ।',
    },
    practicalTip: {
      en: 'Keep dinner light and finish eating at least two hours before bedtime.',
      hi: 'रात्रि का भोजन हल्का रखें और सोने से कम से कम दो घंटे पहले भोजन पूर्ण कर लें।',
      pa: 'ਰਾਤ ਦਾ ਭੋਜਨ ਹਲਕਾ ਰੱਖੋ ਅਤੇ ਸੌਣ ਤੋਂ ਘੱਟੋ-ਘੱਟ ਦੋ ਘੰਟੇ ਪਹਿਲਾਂ ਖਾਣਾ ਖਤਮ ਕਰੋ।',
    },
    relatedSaltId: 'nat-phos',
  },
  {
    id: 'wisdom_10',
    sanskritMantra: 'हितभुक् मितभुक् ऋतभुक्',
    principle: {
      en: 'Eat what is wholesome (Hitabhuk), eat in moderation (Mitabhuk), and eat according to season and honest living (Ritabhuk).',
      hi: 'सदैव शरीर के लिए हितकर (हितभुक्), सीमित मात्रा में (मितभुक्) तथा ऋतु और शुद्ध परिश्रम के अनुकूल (ऋतभुक्) भोजन करें।',
      pa: 'ਹਮੇਸ਼ਾ ਸਰੀਰ ਲਈ ਹਿਤਕਾਰੀ (ਹਿਤਭੁਕ), ਲੋੜ ਅਨੁਸਾਰ (ਮਿਤਭੁਕ) ਅਤੇ ਰੁੱਤ ਤੇ ਮਿਹਨਤ ਦੇ ਅਨੁਕੂਲ (ਰਿਤਭੁਕ) ਭੋਜਨ ਕਰੋ।',
    },
    author: {
      en: 'Acharya Vagbhata (Ashtanga Hridaya Tradition)',
      hi: 'आचार्य वाग्भट (अष्टांगहृदयम् परंपरा)',
      pa: 'ਆਚਾਰੀਆ ਵਾਗਭੱਟ (ਅਸ਼ਟਾਂਗ ਹਿਰਦਯਮ ਪਰੰਪਰਾ)',
    },
    insight: {
      en: 'Overeating heavy fried foods drains Natrum Phos and Natrum Sulph reserves, sparking acidity and sluggish liver bile.',
      hi: 'अधिक तला-भुना व असमय भोजन करने से नेट्रम फॉस और नेट्रम सल्फ पर दबाव पड़ता है, जिससे अम्लता व पित्त असंतुलन बढ़ता है।',
      pa: 'ਵੱਧ ਤਲਿਆ ਅਤੇ ਬੇਵਕਤ ਖਾਣਾ ਖਾਣ ਨਾਲ ਨੇਟਰਮ ਫਾਸ ਅਤੇ ਨੇਟਰਮ ਸਲਫ ਤੇ ਬੋਝ ਪੈਂਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਤੇਜ਼ਾਬ ਤੇ ਗੈਸ ਵਧਦੇ ਹਨ।',
    },
    practicalTip: {
      en: 'Leave one-quarter of the stomach free for water and digestive movement after each meal.',
      hi: 'भोजन के समय आमाशय का एक चौथाई भाग जल और पाचन गति के लिए सदैव खाली रखें।',
      pa: 'ਭੋਜਨ ਸਮੇਂ ਮਿਹਦੇ ਦਾ ਇੱਕ ਚੌਥਾਈ ਹਿੱਸਾ ਪਾਣੀ ਅਤੇ ਹਜ਼ਮ ਕਿਰਿਆ ਲਈ ਹਮੇਸ਼ਾ ਖਾਲੀ ਰੱਖੋ।',
    },
    relatedSaltId: 'nat-phos',
  },
  {
    id: 'wisdom_11',
    sanskritMantra: 'आहारशुद्धौ सत्त्वशुद्धिः सत्त्वशुद्धौ ध्रुवा स्मृतिः',
    principle: {
      en: 'When nourishment is pure, mental clarity becomes pure; from pure clarity arises steadfast memory and focus.',
      hi: 'आहार की शुद्धता से अंतःकरण और मन शुद्ध होता है, तथा मन की शुद्धता से बुद्धि और स्मरण शक्ति स्थिर होती है।',
      pa: 'ਭੋਜਨ ਦੀ ਸ਼ੁੱਧਤਾ ਨਾਲ ਮਨ ਸ਼ੁੱਧ ਹੁੰਦਾ ਹੈ, ਅਤੇ ਸ਼ੁੱਧ ਮਨ ਨਾਲ ਯਾਦ-ਸ਼ਕਤੀ ਅਤੇ ਬੁੱਧੀ ਅਡੋਲ ਬਣਦੀ ਹੈ।',
    },
    author: {
      en: 'Chandogya Upanishad (7.26.2)',
      hi: 'छान्दोग्य उपनिषद् (७.२६.२)',
      pa: 'ਛਾਂਦੋਗਿਆ ਉਪਨਿਸ਼ਦ (੭.੨੬.੨)',
    },
    insight: {
      en: 'Clean, fresh seasonal food minimizes metabolic waste, letting Calcarea Sulphurica and Kali Muriaticum keep blood and lymph clean.',
      hi: 'ताजा व सात्विक भोजन शरीर में विषैले अपशिष्ट कम करता है, जिससे रक्त व लसीका तंत्र स्वच्छ बने रहते हैं।',
      pa: 'ਤਾਜ਼ਾ ਤੇ ਸਾਦਾ ਭੋਜਨ ਸਰੀਰ ਵਿੱਚ ਗੰਦਗੀ ਘਟਾਉਂਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਲਹੂ ਅਤੇ ਲਸੀਕਾ ਪ੍ਰਣਾਲੀ ਸਾਫ਼ ਰਹਿੰਦੀ ਹੈ।',
    },
    practicalTip: {
      en: 'Wait 15 minutes after meals before taking any Biochemic tablets for clean oral absorption.',
      hi: 'भोजन के १५ मिनट बाद मुख साफ होने पर ही बायोकेमिक गोलियां लें ताकि अवशोषण निर्बाध रहे।',
      pa: 'ਭੋਜਨ ਤੋਂ ੧੫ ਮਿੰਟ ਬਾਅਦ ਮੂੰਹ ਸਾਫ਼ ਹੋਣ ਤੇ ਹੀ ਬਾਇਓਕੈਮਿਕ ਗੋਲੀਆਂ ਲਓ ਤਾਂ ਜੋ ਪੂਰਾ ਅਸਰ ਹੋਵੇ।',
    },
    relatedSaltId: 'calc-sulph',
  },
  {
    id: 'wisdom_12',
    sanskritMantra: 'अन्नं वै प्राणाः',
    principle: {
      en: 'Wholesome food is indeed vital energy; true nutrition rebuilds blood, bone, and tissue daily.',
      hi: 'शुद्ध अन्न ही साक्षात् प्राणशक्ति है; संतुलित पोषण प्रतिदिन रक्त, अस्थि और ऊतकों का नवनिर्माण करता है।',
      pa: 'ਸ਼ੁੱਧ ਅੰਨ ਹੀ ਸਾਖਿਆਤ ਪ੍ਰਾਣ-ਸ਼ਕਤੀ ਹੈ; ਸੰਤੁਲਿਤ ਖੁਰਾਕ ਰੋਜ਼ਾਨਾ ਲਹੂ, ਹੱਡੀਆਂ ਅਤੇ ਸੈੱਲਾਂ ਦਾ ਨਿਰਮਾਣ ਕਰਦੀ ਹੈ।',
    },
    author: {
      en: 'Taittiriya Upanishad (Bhrigu Valli)',
      hi: 'तैत्तिरीय उपनिषद् (भृगुवल्ली)',
      pa: 'ਤੈਤਿਰੀਯ ਉਪਨਿਸ਼ਦ (ਭ੍ਰਿਗੂ ਵਲੀ)',
    },
    insight: {
      en: 'Calcarea Phosphorica helps convert digested protein and minerals into strong growing cells during recovery or childhood.',
      hi: 'कल्केरिया फॉस्फोरिका पाचित पोषक तत्वों को नई अस्थि व रक्त कोशिकाओं में परिवर्तित करने का प्रमुख सहायक लवण है।',
      pa: 'ਕੈਲਕੇਰੀਆ ਫਾਸਫੋਰਿਕਾ ਪਚੇ ਹੋਏ ਪੋਸ਼ਣ ਨੂੰ ਨਵੀਆਂ ਹੱਡੀਆਂ ਅਤੇ ਲਹੂ ਦੇ ਸੈੱਲਾਂ ਵਿੱਚ ਬਦਲਣ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ।',
    },
    practicalTip: {
      en: 'Chew every bite thoroughly so salivary enzymes begin digestion before food reaches the stomach.',
      hi: 'प्रत्येक कौर को अच्छी तरह चबाकर खाएं ताकि पाचन की पहली प्रक्रिया मुख में ही पूर्ण हो जाए।',
      pa: 'ਹਰ ਗ੍ਰਾਹੀ ਨੂੰ ਚੰਗੀ ਤਰ੍ਹਾਂ ਚੱਬ ਕੇ ਖਾਓ ਤਾਂ ਜੋ ਪਾਚਨ ਦੀ ਪਹਿਲੀ ਕਿਰਿਆ ਮੂੰਹ ਵਿੱਚ ਹੀ ਸ਼ੁਰੂ ਹੋ ਜਾਵੇ।',
    },
    relatedSaltId: 'calc-phos',
  },
  {
    id: 'wisdom_13',
    sanskritMantra: 'प्रसन्नचेतसो ह्याशु बुद्धिः पर्यवतिष्ठते',
    principle: {
      en: 'In a calm and cheerful heart, steadiness of mind and wise judgment establish themselves swiftly.',
      hi: 'जिसका चित्त शांत और प्रसन्न रहता है, उसकी बुद्धि और निर्णय शक्ति शीघ्र ही स्थिर व प्रखर हो जाती है।',
      pa: 'ਜਿਸਦਾ ਮਨ ਸ਼ਾਂਤ ਅਤੇ ਪ੍ਰਸੰਨ ਰਹਿੰਦਾ ਹੈ, ਉਸਦੀ ਬੁੱਧੀ ਅਤੇ ਸਮਝ ਜਲਦੀ ਹੀ ਅਡੋਲ ਹੋ ਜਾਂਦੀ ਹੈ।',
    },
    author: {
      en: 'Shrimad Bhagavad Gita (2.65)',
      hi: 'श्रीमद्भगवद्गीता (अध्याय २, श्लोक ६५)',
      pa: 'ਸ਼੍ਰੀਮਦ ਭਗਵਦ ਗੀਤਾ (ਅਧਿਆਇ ੨, ਸ਼ਲੋਕ ੬੫)',
    },
    insight: {
      en: 'Emotional calm conserves nerve electricity; Kali Phosphoricum works synergistically with peaceful reflection during high stress.',
      hi: 'मानसिक प्रसन्नता स्नायु ऊर्जा की रक्षा करती है; तनाव के दिनों में शांत मन व काली फॉस मिलकर थकान मिटाते हैं।',
      pa: 'ਮਨ ਦੀ ਖੁਸ਼ੀ ਨਸਾਂ ਦੀ ਊਰਜਾ ਬਚਾਉਂਦੀ ਹੈ; ਤਣਾਅ ਵਾਲੇ ਦਿਨਾਂ ਵਿੱਚ ਸ਼ਾਂਤ ਚਿੱਤ ਅਤੇ ਕਾਲੀ ਫਾਸ ਮਿਲ ਕੇ ਥਕਾਵਟ ਦੂਰ ਕਰਦੇ ਹਨ।',
    },
    practicalTip: {
      en: 'Step outdoors for 10 minutes of natural daylight each morning to refresh mood and circadian calm.',
      hi: 'मन की प्रफुल्लता व जैविक घड़ी के संतुलन हेतु प्रतिदिन प्रातः १० मिनट प्राकृतिक धूप में टहलें।',
      pa: 'ਮਨ ਦੀ ਤਾਜ਼ਗੀ ਅਤੇ ਕੁਦਰਤੀ ਲਯ ਲਈ ਰੋਜ਼ ਸਵੇਰੇ ੧੦ ਮਿੰਟ ਕੁਦਰਤੀ ਧੁੱਪ ਵਿੱਚ ਸੈਰ ਕਰੋ।',
    },
    relatedSaltId: 'kali-phos',
  },
  {
    id: 'wisdom_14',
    sanskritMantra: 'विनाप्यौषधैर्व्याधिः पथ्यादेव निवर्तते',
    principle: {
      en: 'When proper diet and healthy regimen are observed, many ailments resolve naturally even with minimal medicine.',
      hi: 'उचित पथ्य और संयमित दिनचर्या का पालन करने पर अनेक रोग बिना अधिक औषधियों के भी स्वतः शांत हो जाते हैं।',
      pa: 'ਸਹੀ ਪਰਹੇਜ਼ ਅਤੇ ਸੰਤੁਲਿਤ ਜੀਵਨ-ਸ਼ੈਲੀ ਦੀ ਪਾਲਣਾ ਕਰਨ ਨਾਲ ਕਈ ਰੋਗ ਘੱਟ ਦਵਾਈਆਂ ਨਾਲ ਹੀ ਠੀਕ ਹੋ ਜਾਂਦੇ ਹਨ।',
    },
    author: {
      en: 'Vaidyajivanam (Classical Ayurvedic Maxim)',
      hi: 'वैद्यजीवनम् (शास्त्रीय आयुर्वेद सूक्ति)',
      pa: 'ਵੈਦਯਜੀਵਨਮ (ਕਲਾਸੀਕਲ ਆਯੁਰਵੇਦ ਸੂਤਰ)',
    },
    insight: {
      en: 'Biochemic therapy succeeds fastest when strong coffee, camphor, tobacco, and irregular junk food are kept away from dosing.',
      hi: 'बायोकेमिक चिकित्सा तब सर्वोत्तम फल देती है जब दवा के समय कॉफी, कपूर, तंबाकू व असंतुलित आहार का त्याग किया जाए।',
      pa: 'ਬਾਇਓਕੈਮਿਕ ਇਲਾਜ ਤਦੋਂ ਸਭ ਤੋਂ ਵਧੀਆ ਕੰਮ ਕਰਦਾ ਹੈ ਜਦੋਂ ਦਵਾਈ ਦੇ ਸਮੇਂ ਕੌਫੀ, ਕਪੂਰ, ਤੰਬਾਕੂ ਅਤੇ ਬੇਮੇਲ ਖਾਣੇ ਤੋਂ ਪਰਹੇਜ਼ ਹੋਵੇ।',
    },
    practicalTip: {
      en: 'Keep remedies tightly capped away from strong kitchen spices and aromatic oils.',
      hi: 'दवा की शीशियों का ढक्कन कसकर बंद रखें और उन्हें तेज मसालों व सुगंधित तेलों से दूर रखें।',
      pa: 'ਦਵਾਈ ਦੀਆਂ ਸ਼ੀਸ਼ੀਆਂ ਦਾ ਢੱਕਣ ਕੱਸ ਕੇ ਬੰਦ ਰੱਖੋ ਅਤੇ ਤੇਜ਼ ਮਸਾਲਿਆਂ ਤੇ ਖੁਸ਼ਬੂਆਂ ਤੋਂ ਦੂਰ ਰੱਖੋ।',
    },
    relatedSaltId: 'nat-sulph',
  },
  {
    id: 'wisdom_15',
    sanskritMantra: 'रोगाः सर्वेऽपि मन्दाग्नौ',
    principle: {
      en: 'Weakness of digestive and cellular fire lies behind sluggish metabolism and chronic toxic buildup.',
      hi: 'पाचन व कोशिकीय जठराग्नि के मंद पड़ने से ही शरीर में आलस्य, अपच और विषाक्त तत्वों का संचय आरंभ होता है।',
      pa: 'ਪਾਚਨ ਅਤੇ ਸੈੱਲਾਂ ਦੀ ਅਗਨੀ ਮੱਠੀ ਪੈਣ ਨਾਲ ਹੀ ਸਰੀਰ ਵਿੱਚ ਸੁਸਤੀ, ਬਦਹਜ਼ਮੀ ਅਤੇ ਵਿਕਾਰ ਜਮ੍ਹਾਂ ਹੋਣੇ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹਨ।',
    },
    author: {
      en: 'Acharya Vagbhata (Ashtanga Hridaya, Nidana 12.1)',
      hi: 'आचार्य वाग्भट (अष्टांगहृदयम्, निदानस्थान १२.१)',
      pa: 'ਆਚਾਰੀਆ ਵਾਗਭੱਟ (ਅਸ਼ਟਾਂਗ ਹਿਰਦਯਮ, ਨਿਦਾਨਸਥਾਨ ੧੨.੧)',
    },
    insight: {
      en: 'Natrum Sulphuricum supports liver bile secretion while Natrum Phosphoricum maintains healthy digestive pH balance.',
      hi: 'नेट्रम सल्फ्यूरिकम यकृत के पित्त स्राव को सुचारू रखता है और नेट्रम फॉस्फोरिकम पाचन के अम्ल-क्षार संतुलन को संभालता है।',
      pa: 'ਨੇਟਰਮ ਸਲਫਿਊਰਿਕਮ ਜਿਗਰ ਦੇ ਪਿੱਤ ਵਹਾਅ ਨੂੰ ਸੁਧਾਰਦਾ ਹੈ ਅਤੇ ਨੇਟਰਮ ਫਾਸਫੋਰਿਕਮ ਪਾਚਨ ਦੇ ਤੇਜ਼ਾਬ ਨੂੰ ਸੰਤੁਲਿਤ ਕਰਦਾ ਹੈ।',
    },
    practicalTip: {
      en: 'Sip lukewarm water in the morning to gently awaken digestive motility before breakfast.',
      hi: 'प्रातःकाल गुनगुना सादा जल पीने से पाचन तंत्र और यकृत की क्रिया सहज रूप से जागृत होती है।',
      pa: 'ਸਵੇਰੇ ਖਾਲੀ ਪੇਟ ਕੋਸਾ ਸਾਦਾ ਪਾਣੀ ਪੀਣ ਨਾਲ ਪਾਚਨ ਤੰਤਰ ਅਤੇ ਜਿਗਰ ਦੀ ਕਿਰਿਆ ਸਹਿਜ ਤਰੀਕੇ ਨਾਲ ਜਾਗਦੀ ਹੈ।',
    },
    relatedSaltId: 'nat-sulph',
  },
  {
    id: 'wisdom_16',
    sanskritMantra: 'जीवेम शरदः शतम्',
    principle: {
      en: 'May we live a hundred vibrant autumns with strong vision, clear hearing, and vigorous independent life.',
      hi: 'हम सौ वर्षों तक तेजस्वी नेत्रों, स्पष्ट श्रवण शक्ति और स्वावलंबी उत्तम आरोग्य के साथ जीवन व्यतीत करें।',
      pa: 'ਅਸੀਂ ਸੌ ਸਾਲਾਂ ਤੱਕ ਚੰਗੀ ਨਜ਼ਰ, ਸਾਫ਼ ਸੁਣਨ ਸ਼ਕਤੀ ਅਤੇ ਆਤਮ-ਨਿਰਭਰ ਨਰੋਈ ਸਿਹਤ ਨਾਲ ਜੀਵਨ ਬਿਤਾਈਏ।',
    },
    author: {
      en: 'Shukla Yajurveda (36.24)',
      hi: 'शुक्ल यजुर्वेद (३६.२४)',
      pa: 'ਸ਼ੁਕਲ ਯਜੁਰਵੇਦ (੩੬.੨੪)',
    },
    insight: {
      en: 'Long-term tissue elasticity depends on preserving Calcarea Fluorica in tendons, blood vessels, bones, and eye lenses.',
      hi: 'दीर्घायु में अंगों की लचीली शक्ति कल्केरिया फ्लोरिका द्वारा स्नायु, नसों, हड्डियों और नेत्र ऊतकों में सुरक्षित रहती है।',
      pa: 'ਲੰਬੀ ਉਮਰ ਵਿੱਚ ਅੰਗਾਂ ਦੀ ਲਚਕ ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ ਰਾਹੀਂ ਨਾੜਾਂ, ਹੱਡੀਆਂ ਅਤੇ ਅੱਖਾਂ ਦੇ ਸੈੱਲਾਂ ਵਿੱਚ ਸੁਰੱਖਿਅਤ ਰਹਿੰਦੀ ਹੈ।',
    },
    practicalTip: {
      en: 'Include daily gentle stretching or brisk walking to keep joint circulation elastic at every age.',
      hi: 'हर आयु में जोड़ों व नसों की लोच बनाए रखने के लिए प्रतिदिन हल्का व्यायाम और पैदल चलना जारी रखें।',
      pa: 'ਹਰ ਉਮਰ ਵਿੱਚ ਜੋੜਾਂ ਅਤੇ ਨਸਾਂ ਦੀ ਲਚਕ ਬਣਾਈ ਰੱਖਣ ਲਈ ਰੋਜ਼ਾਨਾ ਹਲਕੀ ਕਸਰਤ ਅਤੇ ਸੈਰ ਜਾਰੀ ਰੱਖੋ।',
    },
    relatedSaltId: 'calc-fluor',
  },
  {
    id: 'wisdom_17',
    sanskritMantra: 'तन्मे मनः शिवसंकल्पमस्तु',
    principle: {
      en: 'May this mind of mine always dwell in serene, auspicious, and constructive resolve.',
      hi: 'मेरा यह मन सदैव कल्याणकारी, शांत और सकारात्मक शुभ संकल्पों से युक्त रहे।',
      pa: 'ਮੇਰਾ ਇਹ ਮਨ ਹਮੇਸ਼ਾ ਭਲੇ, ਸ਼ਾਂਤ ਅਤੇ ਸਕਾਰਾਤਮਕ ਸੰਕਲਪਾਂ ਨਾਲ ਭਰਿਆ ਰਹੇ।',
    },
    author: {
      en: 'Shukla Yajurveda (34.1)',
      hi: 'शुक्ल यजुर्वेद (३४.१)',
      pa: 'ਸ਼ੁਕਲ ਯਜੁਰਵੇਦ (੩੪.੧)',
    },
    insight: {
      en: 'Calm thoughts reduce stress hormones and protect Kali Phosphoricum reserves across brain and spinal nerves.',
      hi: 'शुभ व शांत विचार तनाव के हार्मोन घटाकर मस्तिष्क और मेरुरज्जु की कोशिकाओं की रक्षा करते हैं।',
      pa: 'ਸ਼ੁੱਭ ਤੇ ਸ਼ਾਂਤ ਵਿਚਾਰ ਤਣਾਅ ਘਟਾ ਕੇ ਦਿਮਾਗ ਅਤੇ ਰੀੜ੍ਹ ਦੀਆਂ ਨਸਾਂ ਦੀ ਊਰਜਾ ਦੀ ਰੱਖਿਆ ਕਰਦੇ ਹਨ।',
    },
    practicalTip: {
      en: 'Begin mornings with 5 minutes of silent gratitude or Amritvani reflection before checking urgent messages.',
      hi: 'सुबह फोन देखने से पहले ५ मिनट मौन कृतज्ञता या अमृतवाणी चिंतन से दिन का आरंभ करें।',
      pa: 'ਸਵੇਰੇ ਫੋਨ ਵੇਖਣ ਤੋਂ ਪਹਿਲਾਂ ੫ ਮਿੰਟ ਸ਼ਾਂਤ ਸ਼ੁਕਰਾਨੇ ਜਾਂ ਅੰਮ੍ਰਿਤਵਾਣੀ ਚਿੰਤਨ ਨਾਲ ਦਿਨ ਦੀ ਸ਼ੁਰੂਆਤ ਕਰੋ।',
    },
    relatedSaltId: 'kali-phos',
  },
  {
    id: 'wisdom_18',
    sanskritMantra: 'रक्तं जीवनमुच्यते',
    principle: {
      en: 'Pure, oxygen-rich blood is called life itself—carrying nourishment and defense to every cell.',
      hi: 'शुद्ध और प्राणवायु युक्त रक्त ही जीवन कहलाता है—यही प्रत्येक कोशिका तक पोषण व रक्षा शक्ति पहुंचाता है।',
      pa: 'ਸ਼ੁੱਧ ਅਤੇ ਆਕਸੀਜਨ ਭਰਪੂਰ ਲਹੂ ਹੀ ਜੀਵਨ ਕਹਾਉਂਦਾ ਹੈ—ਇਹੀ ਹਰ ਸੈੱਲ ਤੱਕ ਪੋਸ਼ਣ ਤੇ ਰੱਖਿਆ ਪਹੁੰਚਾਉਂਦਾ ਹੈ।',
    },
    author: {
      en: 'Acharya Sushruta (Sushruta Samhita, Sutrasthana 14)',
      hi: 'आचार्य सुश्रुत (सुश्रुत संहिता, सूत्रस्थान १४)',
      pa: 'ਆਚਾਰੀਆ ਸੁਸ਼ਰੁਤ (ਸੁਸ਼ਰੁਤ ਸੰਹਿਤਾ, ਸੂਤਰਸਥਾਨ ੧੪)',
    },
    insight: {
      en: 'Ferrum Phos oxygenates hemoglobin while Calcarea Sulph clears chronic blood impurities and slow-healing boils.',
      hi: 'फेरम फॉस रक्त में ऑक्सीजन बढ़ाता है तथा कल्केरिया सल्फ रक्त अशुद्धि व पीले मवाद वाले फोड़ों को साफ करता है।',
      pa: 'ਫੇਰਮ ਫਾਸ ਲਹੂ ਵਿੱਚ ਆਕਸੀਜਨ ਵਧਾਉਂਦਾ ਹੈ ਅਤੇ ਕੈਲਕੇਰੀਆ ਸਲਫ ਲਹੂ ਦੀ ਗੰਦਗੀ ਤੇ ਪੁਰਾਣੇ ਫੋੜਿਆਂ ਨੂੰ ਸਾਫ਼ ਕਰਦਾ ਹੈ।',
    },
    practicalTip: {
      en: 'Pair iron-rich green vegetables with natural vitamin C (such as amla or lemon) for natural hemoglobin support.',
      hi: 'लौह-युक्त हरी साग-सब्जियों के साथ आंवला या नींबू लेने से रक्त निर्माण स्वाभाविक रूप से सुधरता है।',
      pa: 'ਲੋਹੇ ਨਾਲ ਭਰਪੂਰ ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ ਨਾਲ ਆਂਵਲਾ ਜਾਂ ਨਿੰਬੂ ਲੈਣ ਨਾਲ ਲਹੂ ਨਿਰਮਾਣ ਕੁਦਰਤੀ ਤੌਰ ਤੇ ਸੁਧਰਦਾ ਹੈ।',
    },
    relatedSaltId: 'calc-sulph',
  },
  {
    id: 'wisdom_19',
    sanskritMantra: 'अतिसर्वत्र वर्जयेत्',
    principle: {
      en: 'Avoid excess in every habit—true balance protects organs from sudden burnout and inflammation.',
      hi: 'प्रत्येक कार्य, भोजन और श्रम में अति का त्याग करें; मध्यमार्गी संतुलन ही अंगों को सुरक्षित रखता है।',
      pa: 'ਹਰ ਕੰਮ, ਭੋਜਨ ਅਤੇ ਮਿਹਨਤ ਵਿੱਚ ਹੱਦ ਤੋਂ ਵੱਧ ਜਾਣ ਤੋਂ ਬਚੋ; ਸੰਤੁਲਨ ਹੀ ਅੰਗਾਂ ਨੂੰ ਸੁਰੱਖਿਅਤ ਰੱਖਦਾ ਹੈ।',
    },
    author: {
      en: 'Classical Sanskrit Subhashita Tradition',
      hi: 'संस्कृत नीति सुभाषित परंपरा',
      pa: 'ਸੰਸਕ੍ਰਿਤ ਨੀਤੀ ਸੁਭਾਸ਼ਿਤ ਪਰੰਪਰਾ',
    },
    insight: {
      en: 'Excess heat, late nights, or spicy excesses trigger first-stage inflammation and second-stage congestion.',
      hi: 'अति जागरण, अति क्रोध या अति मिर्च-मसाले शरीर में प्रदाह, अम्लता व श्लेष्मा असंतुलन को जन्म देते हैं।',
      pa: 'ਵੱਧ ਉਨੀਂਦਰਾ, ਗੁੱਸਾ ਜਾਂ ਤੇਜ਼ ਮਸਾਲੇ ਸਰੀਰ ਵਿੱਚ ਸੋਜ, ਤੇਜ਼ਾਬ ਅਤੇ ਰੇਸ਼ੇ ਦਾ ਅਸੰਤुलन ਪੈਦਾ ਕਰਦੇ ਹਨ।',
    },
    practicalTip: {
      en: 'Take brief micro-breaks during continuous reading or desk work to relax eyes and shoulders.',
      hi: 'लगातार कार्य या पठन के बीच हर घंटे २ मिनट विश्राम लेकर आंखों और कंधों को शिथिल करें।',
      pa: 'ਲਗਾਤਾਰ ਕੰਮ ਜਾਂ ਪੜ੍ਹਾਈ ਦੇ ਵਿਚਕਾਰ ਹਰ ਘੰਟੇ ੨ ਮਿੰਟ ਰੁਕ ਕੇ ਅੱਖਾਂ ਅਤੇ ਮੋਢਿਆਂ ਨੂੰ ਆਰਾਮ ਦਿਓ।',
    },
    relatedSaltId: 'kali-mur',
  },
  {
    id: 'wisdom_20',
    sanskritMantra: 'ओजः सर्वशरीरस्थं स्निग्धं शीतं स्थिरं शुभम्',
    principle: {
      en: 'Vital Ojas pervades the whole body—cool, nourishing, steady, and protective of immunity.',
      hi: 'समस्त शरीर में व्याप्त प्राणतत्व "ओज" ही रोग-प्रतिरोधक क्षमता, कांति और स्थिर बल का आधार है।',
      pa: 'ਪੂਰੇ ਸਰੀਰ ਵਿੱਚ ਵੱਸਿਆ "ਓਜ" ਹੀ ਰੋਗ-ਪ੍ਰਤੀਰੋਧਕ ਸ਼ਕਤੀ, ਚਮਕ ਅਤੇ ਅੰਦਰੂਨੀ ਤਾਕਤ ਦਾ ਆਧਾਰ ਹੈ।',
    },
    author: {
      en: 'Charaka Samhita (Sutrasthana 17)',
      hi: 'चरक संहिता (सूत्रस्थान १७)',
      pa: 'ਚਰਕ ਸੰਹਿਤਾ (ਸੂਤਰਸਥਾਨ ੧੭)',
    },
    insight: {
      en: 'Balanced availability of all 12 salts—as in daily BC 28 nourishment—helps maintain steady vital resistance.',
      hi: 'सभी १२ ऊतक लवणों का संतुलित स्तर शरीर के ओज और प्राकृतिक रोग-प्रतिरोधक बल को सुदृढ़ बनाए रखता है।',
      pa: 'ਸਾਰੇ ੧੨ ਟਿਸ਼ੂ ਲੂਣਾਂ ਦਾ ਸੰਤੁਲਿਤ ਪੱਧਰ ਸਰੀਰ ਦੇ ਓਜ ਅਤੇ ਕੁਦਰਤੀ ਰੱਖਿਆ ਸ਼ਕਤੀ ਨੂੰ ਮਜ਼ਬੂਤ ਰੱਖਦਾ ਹੈ।',
    },
    practicalTip: {
      en: 'Hydrate with fresh water and unrefined seasonal whole foods rather than packaged stimulants.',
      hi: 'डिब्बाबंद उत्तेजक पेयों के स्थान पर ताजा जल व प्राकृतिक मौसमी फलों को प्राथमिकता दें।',
      pa: 'ਡੱਬਾਬੰਦ ਪੀਣ ਵਾਲੀਆਂ ਚੀਜ਼ਾਂ ਦੀ ਥਾਂ ਤਾਜ਼ਾ ਪਾਣੀ ਅਤੇ ਕੁਦਰਤੀ ਮੌਸਮੀ ਫਲਾਂ ਨੂੰ ਤਰਜੀਹ ਦਿਓ।',
    },
    relatedSaltId: 'calc-phos',
  },
  {
    id: 'wisdom_21',
    sanskritMantra: 'नास्ति विद्यासमं चक्षुः नास्ति सत्यसमं तपः',
    principle: {
      en: 'There is no eye equal to clear knowledge, and no discipline equal to truthful awareness.',
      hi: 'सच्चे ज्ञान के समान कोई नेत्र नहीं है, और सत्यनिष्ठ संयम के समान कोई तप नहीं है।',
      pa: 'ਸੱਚੇ ਗਿਆਨ ਦੇ ਸਮਾਨ ਕੋਈ ਅੱਖ ਨਹੀਂ ਹੈ, ਅਤੇ ਸੱਚਾਈ ਵਾਲੇ ਸੰਯਮ ਦੇ ਸਮਾਨ ਕੋਈ ਤਪ ਨਹੀਂ ਹੈ।',
    },
    author: {
      en: 'Mahabharata (Shanti Parva)',
      hi: 'महाभारत (शान्तिपर्व)',
      pa: 'ਮਹਾਭਾਰਤ (ਸ਼ਾਂਤੀ ਪਰਵ)',
    },
    insight: {
      en: 'Understanding Dr. Hickethier’s facial and tongue signs trains you to recognize early mineral needs before acute distress escalates.',
      hi: 'चेहरे और जीभ के बायोकेमिक संकेतों का सही ज्ञान प्रारंभिक खनिज कमी को समय रहते पहचानने की दृष्टि देता है।',
      pa: 'ਚਿਹਰੇ ਅਤੇ ਜੀਭ ਦੇ ਬਾਇਓਕੈਮਿਕ ਸੰਕੇਤਾਂ ਦਾ ਗਿਆਨ ਸ਼ੁਰੂਆਤੀ ਖਣਿਜ ਘਾਟ ਨੂੰ ਸਮੇਂ ਸਿਰ ਪਛਾਣਨ ਦੀ ਸਮਝ ਦਿੰਦਾ ਹੈ।',
    },
    practicalTip: {
      en: 'Observe your tongue naturally in morning daylight before brushing to read hydration and digestive balance.',
      hi: 'सुबह ब्रश करने से पहले प्राकृतिक रोशनी में जीभ देखकर अपनी पाचन व जल स्थिति का सहज अनुमान लगाएं।',
      pa: 'ਸਵੇਰੇ ਬੁਰਸ਼ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਕੁਦਰਤੀ ਰੋਸ਼ਨੀ ਵਿੱਚ ਜੀਭ ਵੇਖ ਕੇ ਆਪਣੇ ਪਾਚਨ ਅਤੇ ਪਾਣੀ ਦੇ ਸੰਤੁਲਨ ਨੂੰ ਸਮਝੋ।',
    },
    relatedSaltId: 'kali-mur',
  },
  {
    id: 'wisdom_22',
    sanskritMantra: 'न हि ज्ञानेन सदृशं पवित्रमिह विद्यते',
    principle: {
      en: 'Nothing in this world purifies as deeply as clear, compassionate wisdom.',
      hi: 'इस संसार में सच्चे और कल्याणकारी ज्ञान के समान पवित्र करने वाला दूसरा कोई साधन नहीं है।',
      pa: 'ਇਸ ਸੰਸਾਰ ਵਿੱਚ ਸੱਚੇ ਅਤੇ ਭਲੇ ਗਿਆਨ ਵਰਗਾ ਪਵਿੱਤਰ ਕਰਨ ਵਾਲਾ ਹੋਰ ਕੋਈ ਸਾਧਨ ਨਹੀਂ ਹੈ।',
    },
    author: {
      en: 'Shrimad Bhagavad Gita (4.38)',
      hi: 'श्रीमद्भगवद्गीता (अध्याय ४, श्लोक ३८)',
      pa: 'ਸ਼੍ਰੀਮਦ ਭਗਵਦ ਗੀਤਾ (ਅਧਿਆਇ ੪, ਸ਼ਲੋਕ ੩੮)',
    },
    insight: {
      en: 'Safe self-education also teaches red-flag humility: knowing both when tissue salts help and when immediate hospital care is essential.',
      hi: 'सच्चा अध्ययन केवल दवा पहचानना ही नहीं, बल्कि यह विवेक भी देता है कि कब तुरंत डॉक्टर व अस्पताल की सहायता अनिवार्य है।',
      pa: 'ਸੱਚੀ ਪੜ੍ਹਾਈ ਕੇਵਲ ਦਵਾਈ ਪਛਾਣਨਾ ਹੀ ਨਹੀਂ, ਸਗੋਂ ਇਹ ਵਿਵੇਕ ਵੀ ਦਿੰਦੀ ਹੈ ਕਿ ਕਦੋਂ ਤੁਰੰਤ ਡਾਕਟਰ ਤੇ ਹਸਪਤਾਲ ਦੀ ਮਦਦ ਜ਼ਰੂਰੀ ਹੈ।',
    },
    practicalTip: {
      en: 'Never replace prescribed emergency or chronic doctor medications without your physician’s supervision.',
      hi: 'गंभीर या नियमित चल रही डॉक्टरी दवाओं को कभी भी चिकित्सक की सलाह के बिना बंद न करें।',
      pa: 'ਗੰਭੀਰ ਜਾਂ ਨਿਯਮਤ ਚੱਲ ਰਹੀਆਂ ਡਾਕਟਰੀ ਦਵਾਈਆਂ ਨੂੰ ਕਦੇ ਵੀ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਤੋਂ ਬਿਨਾਂ ਬੰਦ ਨਾ ਕਰੋ।',
    },
    relatedSaltId: 'silicea',
  },
  {
    id: 'wisdom_23',
    sanskritMantra: 'वायुः पित्तं कफश्चेति त्रयो दोषाः समासतः',
    principle: {
      en: 'In brief, Vata (movement), Pitta (metabolism), and Kapha (structure) are the three pillars governing bodily harmony.',
      hi: 'संक्षेप में वात (गति), पित्त (पाचन-ऊष्मा) और कफ (संरचना व स्नेहन)—ये तीन दोष शरीर के संचालन के मुख्य स्तंभ हैं।',
      pa: 'ਸੰਖੇਪ ਵਿੱਚ ਵਾਤ (ਗਤੀ), ਪਿੱਤ (ਪਾਚਨ-ਤਾਪ) ਅਤੇ ਕਫ਼ (ਬਣਤਰ ਤੇ ਨਮੀ)—ਇਹ ਤਿੰਨ ਦੋਸ਼ ਸਰੀਰ ਨੂੰ ਚਲਾਉਣ ਵਾਲੇ ਮੁੱਖ ਥੰਮ੍ਹ ਹਨ।',
    },
    author: {
      en: 'Ashtanga Hridaya (Sutrasthana 1.6)',
      hi: 'अष्टांगहृदयम् (सूत्रस्थान १.६)',
      pa: 'ਅਸ਼ਟਾਂਗ ਹਿਰਦਯਮ (ਸੂਤਰਸਥਾਨ ੧.੬)',
    },
    insight: {
      en: 'Magnesia Phos soothes Vata nerve spasms; Ferrum Phos & Nat Phos cool Pitta heat; Kali Mur & Kali Sulph clear Kapha congestion.',
      hi: 'मैग फॉस वात की ऐंठन शांत करता है, फेरम व नेट्रम फॉस पित्त की ऊष्मा संभालते हैं, और काली म्यूर कफ के जमाव को साफ करता है।',
      pa: 'ਮੈਗ ਫਾਸ ਵਾਤ ਦੇ ਮਰੋੜ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ, ਫੇਰਮ ਤੇ ਨੇਟਰਮ ਫਾਸ ਪਿੱਤ ਦੀ ਗਰਮੀ ਸੰਭਾਲਦੇ ਹਨ, ਅਤੇ ਕਾਲੀ ਮਿਊਰ ਕਫ਼ ਨੂੰ ਸਾਫ਼ ਕਰਦਾ ਹੈ।',
    },
    practicalTip: {
      en: 'Avoid sleeping immediately after heavy daytime lunches to keep Kapha and liver bile light.',
      hi: 'दोपहर के भारी भोजन के तुरंत बाद न सोएं ताकि कफ और पाचन अग्नि सुस्त न हों।',
      pa: 'ਦੁਪਹਿਰ ਦੇ ਭਾਰੀ ਭੋਜਨ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਨਾ ਸੌਵੋ ਤਾਂ ਜੋ ਕਫ਼ ਅਤੇ ਪਾਚਨ ਅਗਨੀ ਸੁਸਤ ਨਾ ਹੋਣ।',
    },
    relatedSaltId: 'kali-sulph',
  },
  {
    id: 'wisdom_24',
    sanskritMantra: 'त्वचा च सर्वगात्रेभ्यः संरक्षणकरी परा',
    principle: {
      en: 'Healthy skin breathes, protects, and mirrors the purity of internal blood and cellular oxygen.',
      hi: 'स्वस्थ त्वचा भीतर के रक्त, श्वसन और कोशिकीय ऑक्सीजन की शुद्धता का बाहरी दर्पण होती है।',
      pa: 'ਤੰਦਰੁਸਤ ਚਮੜੀ ਅੰਦਰਲੇ ਲਹੂ ਅਤੇ ਸੈੱਲਾਂ ਦੀ ਆਕਸੀਜਨ ਦੀ ਸ਼ੁੱਧਤਾ ਦਾ ਬਾਹਰੀ ਸ਼ੀਸ਼ਾ ਹੁੰਦੀ ਹੈ।',
    },
    author: {
      en: 'Ayurvedic Sharira Rachana Tradition',
      hi: 'आयुर्वेदीय शरीर रचना परंपरा',
      pa: 'ਆਯੁਰਵੇਦਿਕ ਸਰੀਰ ਰਚਨਾ ਪਰੰਪਰਾ',
    },
    insight: {
      en: 'Kali Sulphuricum oxygenates skin renewal, easing flaking, dandruff, and evening heat aggravation.',
      hi: 'काली सल्फ्यूरिकम त्वचा कोशिकाओं तक ऑक्सीजन पहुंचाकर पपड़ी, रूसी और शाम को बढ़ने वाली खुजली को शांत करता है।',
      pa: 'ਕਾਲੀ ਸਲਫਿਊਰਿਕਮ ਚਮੜੀ ਦੇ ਸੈੱਲਾਂ ਤੱਕ ਆਕਸੀਜਨ ਪਹੁੰਚਾ ਕੇ ਛਿਲਕੇ, ਸਿਕਰੀ ਅਤੇ ਸ਼ਾਮ ਨੂੰ ਵਧਣ ਵਾਲੀ ਖਾਰਿਸ਼ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
    },
    practicalTip: {
      en: 'Wear breathable cotton clothing and stay ventilated if skin flares in warm closed rooms.',
      hi: 'गर्म बंद कमरे में त्वचा या सांस में घुटन हो तो खुली ताजी हवा और सूती वस्त्रों का उपयोग करें।',
      pa: 'ਗਰਮ ਬੰਦ ਕਮਰੇ ਵਿੱਚ ਚਮੜੀ ਜਾਂ ਸਾਹ ਵਿੱਚ ਘੁਟਣ ਹੋਵੇ ਤਾਂ ਖੁੱਲ੍ਹੀ ਤਾਜ਼ੀ ਹਵਾ ਅਤੇ ਸੂਤੀ ਕੱਪੜਿਆਂ ਦੀ ਵਰਤੋਂ ਕਰੋ।',
    },
    relatedSaltId: 'kali-sulph',
  },
  {
    id: 'wisdom_25',
    sanskritMantra: 'सर्वं परवशं दुःखं सर्वमात्मवशं सुखम्',
    principle: {
      en: 'Dependence on disorderly habits breeds unrest; mastery over daily choices brings lasting peace and strength.',
      hi: 'असंयमित आदतों के अधीन होना दुःख है, जबकि अपनी दिनचर्या और मन पर संतुलन रखना ही सच्चे सुख का द्वार है।',
      pa: 'ਬੇਕਾਬੂ ਆਦਤਾਂ ਦੇ ਅਧੀਨ ਹੋਣਾ ਦੁੱਖ ਹੈ, ਜਦਕਿ ਆਪਣੀ ਰੋਜ਼ਾਨਾ ਜੀਵਨ-ਸ਼ੈਲੀ ਤੇ ਮਨ ਦਾ ਸੰਤੁਲਨ ਹੀ ਸੱਚੇ ਸੁੱਖ ਦਾ ਰਸਤਾ ਹੈ।',
    },
    author: {
      en: 'Manusmriti (4.160)',
      hi: 'मनुस्मृति (४.१६०)',
      pa: 'ਮਨੂਸਮ੍ਰਿਤੀ (੪.੧੬੦)',
    },
    insight: {
      en: 'Consistent small habits—hygienic cap-to-tongue dosing and clean diet timing—deliver far better results than erratic dosing.',
      hi: 'दवा को हाथ लगाए बिना ढक्कन से लेना और नियमित समय का पालन करना अनियमित प्रयोग से कहीं अधिक प्रभावी सिद्ध होता है।',
      pa: 'ਦਵਾਈ ਨੂੰ ਹੱਥ ਲਾਏ ਬਿਨਾਂ ਢੱਕਣ ਨਾਲ ਲੈਣਾ ਅਤੇ ਨਿਯਮਤ ਸਮੇਂ ਦੀ ਪਾਲਣਾ ਕਰਨਾ ਬੇਤਰਤੀਬ ਵਰਤੋਂ ਨਾਲੋਂ ਕਿਤੇ ਵੱਧ ਅਸਰਦਾਰ ਹੁੰਦਾ ਹੈ।',
    },
    practicalTip: {
      en: 'Keep a small 6-remedy travel pouch organized so acute care is ready during journeys.',
      hi: 'यात्रा के समय ६ आवश्यक बायोकेमिक औषधियों की छोटी स्वच्छ किट साथ रखना परिवार की सुरक्षा बढ़ाता है।',
      pa: 'ਸਫ਼ਰ ਸਮੇਂ ੬ ਜ਼ਰੂਰੀ ਬਾਇਓਕੈਮਿਕ ਦਵਾਈਆਂ ਦੀ ਛੋਟੀ ਸਾਫ਼ ਕਿੱਟ ਨਾਲ ਰੱਖਣਾ ਪਰਿਵਾਰ ਦੀ ਸੁਰੱਖਿਆ ਵਧਾਉਂਦਾ ਹੈ।',
    },
    relatedSaltId: 'mag-phos',
  },
  {
    id: 'wisdom_26',
    sanskritMantra: 'उद्यमेन हि सिध्यन्ति कार्याणि न मनोरथैः',
    principle: {
      en: 'Enduring results are achieved through steady daily action, not mere wishes alone.',
      hi: 'किसी भी उत्तम कार्य की सिद्धि केवल इच्छाओं से नहीं, बल्कि निरंतर विवेकपूर्ण प्रयास से ही होती है।',
      pa: 'ਕਿਸੇ ਵੀ ਚੰਗੇ ਕੰਮ ਦੀ ਸਫਲਤਾ ਕੇਵਲ ਇੱਛਾਵਾਂ ਨਾਲ ਨਹੀਂ, ਸਗੋਂ ਲਗਾਤਾਰ ਸੁਚੱਜੇ ਉਪਰਾਲੇ ਨਾਲ ਹੀ ਮਿਲਦੀ ਹੈ।',
    },
    author: {
      en: 'Panchatantra Tradition',
      hi: 'पञ्चतन्त्र परंपरा',
      pa: 'ਪੰਚਤੰਤਰ ਪਰੰਪਰਾ',
    },
    insight: {
      en: 'Deep connective-tissue recovery with Calcarea Fluorica or Silicea responds patiently to steady, unhurried 6X/12X nourishment.',
      hi: 'कल्केरिया फ्लोरिका और सिलीशिया जैसे गहरे ऊतक लवण धैर्यपूर्ण नियमित सेवन से ही हड्डियों व संयोजी ऊतकों को सबल बनाते हैं।',
      pa: 'ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ ਅਤੇ ਸਿਲੀਸ਼ੀਆ ਵਰਗੇ ਡੂੰਘੇ ਟਿਸ਼ੂ ਲੂਣ ਧੀਰਜ ਭਰੇ ਨਿਯਮਤ ਸੇਵਨ ਨਾਲ ਹੀ ਹੱਡੀਆਂ ਤੇ ਜੋੜਾਂ ਨੂੰ ਮਜ਼ਬੂਤ ਕਰਦੇ ਹਨ।',
    },
    practicalTip: {
      en: 'Do not use Silicea blindly if you have surgical metal implants or pacemakers without medical review.',
      hi: 'शरीर में कृत्रिम प्रत्यारोपण या पेसमेकर होने पर सिलीशिया का उपयोग बिना चिकित्सक परामर्श के न करें।',
      pa: 'ਸਰੀਰ ਵਿੱਚ ਨਕਲੀ ਅੰਗ ਜਾਂ ਪੇਸਮੇਕਰ ਹੋਣ ਤੇ ਸਿਲੀਸ਼ੀਆ ਦੀ ਵਰਤੋਂ ਡਾਕਟਰੀ ਸਲਾਹ ਤੋਂ ਬਿਨਾਂ ਨਾ ਕਰੋ।',
    },
    relatedSaltId: 'silicea',
  },
  {
    id: 'wisdom_27',
    sanskritMantra: 'शान्तिः पुष्टिश्च तुष्टिश्च',
    principle: {
      en: 'True well-being shines through three companions: peace of nerves, cellular nourishment, and joyful contentment.',
      hi: 'संपूर्ण स्वास्थ्य के तीन सुंदर लक्षण हैं—मन की शांति, कोशिकाओं की पुष्टि और जीवन में संतुष्टि।',
      pa: 'ਸੰਪੂਰਨ ਸਿਹਤ ਦੇ ਤਿੰਨ ਸੁੰਦਰ ਲੱਛਣ ਹਨ—ਮਨ ਦੀ ਸ਼ਾਂਤੀ, ਸੈੱਲਾਂ ਦੀ ਪੁਸ਼ਟੀ ਅਤੇ ਜੀਵਨ ਵਿੱਚ ਸੰਤੁਸ਼ਟੀ।',
    },
    author: {
      en: 'Atharvaveda Peace Benediction',
      hi: 'अथर्ववेद शान्ति पाठ परंपरा',
      pa: 'ਅਥਰਵਵੇਦ ਸ਼ਾਂਤੀ ਪਾਠ ਪਰੰਪਰਾ',
    },
    insight: {
      en: 'Every cell responds positively when stress subsides—supporting smooth blood pressure, digestion, and restful sleep.',
      hi: 'जब मानसिक तनाव शांत होता है तो रक्तचाप, पाचन और गहरी निद्रा तीनों में स्वाभाविक सुधार प्रकट होता है।',
      pa: 'ਜਦੋਂ ਦਿਮਾਗੀ ਤਣਾਅ ਘਟਦਾ ਹੈ ਤਾਂ ਬਲੱਡ ਪ੍ਰੈਸ਼ਰ, ਪਾਚਨ ਅਤੇ ਗੂੜ੍ਹੀ ਨੀਂਦ ਤਿੰਨਾਂ ਵਿੱਚ ਕੁਦਰਤੀ ਸੁਧਾਰ ਆਉਂਦਾ ਹੈ।',
    },
    practicalTip: {
      en: 'Keep calm quietness for 15 minutes after dinner before reclining to ease evening heartburn.',
      hi: 'रात्रि भोजन के बाद १५ मिनट शांत टहलें ताकि पाचन सहज रहे और सीने की जलन न हो।',
      pa: 'ਰਾਤ ਦੇ ਖਾਣੇ ਤੋਂ ਬਾਅਦ ੧੫ ਮਿੰਟ ਹੌਲੀ ਸੈਰ ਕਰੋ ਤਾਂ ਜੋ ਪਾਚਨ ਸਹਿਜ ਰਹੇ ਅਤੇ ਛਾਤੀ ਵਿੱਚ ਜਲਣ ਨਾ ਹੋਵੇ।',
    },
    relatedSaltId: 'nat-phos',
  },
  {
    id: 'wisdom_28',
    sanskritMantra: 'अमृतं वै प्राणाः',
    principle: {
      en: 'Clean breath and vibrant vital currents are truly nectar inside the living body.',
      hi: 'शुद्ध श्वास और संतुलित प्राण प्रवाह ही इस जीवित शरीर के भीतर वास्तविक अमृत के समान हैं।',
      pa: 'ਸ਼ੁੱਧ ਸਾਹ ਅਤੇ ਸੰਤੁਲਿਤ ਪ੍ਰਾਣ ਵਹਾਅ ਹੀ ਇਸ ਜੀਵਤ ਸਰੀਰ ਦੇ ਅੰਦਰ ਅਸਲ ਅੰਮ੍ਰਿਤ ਵਾਂਗ ਹਨ।',
    },
    author: {
      en: 'Shatapatha Brahmana',
      hi: 'शतपथ ब्राह्मणम्',
      pa: 'ਸ਼ਤਪਥ ਬ੍ਰਾਹਮਣਮ',
    },
    insight: {
      en: 'Natrum Sulphuricum and Kali Muriaticum help clear damp bronchial phlegm so effortless breathing returns.',
      hi: 'नेट्रम सल्फ्यूरिकम और काली म्यूरिएटिकम श्वसन नलियों की नमी व गाढ़े कफ को साफ कर सहज श्वास लौटाते हैं।',
      pa: 'ਨੇਟਰਮ ਸਲਫਿਊਰਿਕਮ ਅਤੇ ਕਾਲੀ ਮਿਊਰੀਐਟਿਕਮ ਸਾਹ ਦੀਆਂ ਨਾਲੀਆਂ ਦੀ ਨਮੀ ਅਤੇ ਗਾੜ੍ਹੇ ਰੇਸ਼ੇ ਨੂੰ ਸਾਫ਼ ਕਰਕੇ ਸੌਖਾ ਸਾਹ ਵਾਪਸ ਲਿਆਉਂਦੇ ਹਨ।',
    },
    practicalTip: {
      en: 'Stay hydrated with warm herbal fluids rather than chilled carbonated beverages during seasonal colds.',
      hi: 'मौसमी जुकाम या खांसी में ठंडे सोडा पेय से बचें और गुनगुने सादे अथवा तुलसी जल का सेवन करें।',
      pa: 'ਮੌਸਮੀ ਜ਼ੁਕਾਮ ਜਾਂ ਖੰਘ ਵਿੱਚ ਠੰਢੇ ਪੀਣ ਵਾਲੇ ਪਦਾਰਥਾਂ ਤੋਂ ਬਚੋ ਅਤੇ ਕੋਸਾ ਸਾਦਾ ਜਾਂ ਤੁਲਸੀ ਵਾਲਾ ਪਾਣੀ ਪੀਓ।',
    },
    relatedSaltId: 'nat-sulph',
  },
  {
    id: 'wisdom_29',
    sanskritMantra: 'स्नायुसन्धिस्थिरत्वं च बलमायुश्च वर्धते',
    principle: {
      en: 'Firmness of ligaments and joints sustains physical strength, mobility, and graceful aging.',
      hi: 'स्नायुबंधन और जोड़ों की सुदृढ़ता ही जीवन भर की शारीरिक शक्ति, चाल और स्फूर्ति को बनाए रखती है।',
      pa: 'ਨਸਾਂ ਅਤੇ ਜੋੜਾਂ ਦੀ ਮਜ਼ਬੂਤੀ ਹੀ ਉਮਰ ਭਰ ਦੀ ਸਰੀਰਕ ਤਾਕਤ, ਚਾਲ ਅਤੇ ਫੁਰਤੀ ਨੂੰ ਬਣਾਈ ਰੱਖਦੀ ਹੈ।',
    },
    author: {
      en: 'Ayurvedic Asthi-Sandhi Health Principle',
      hi: 'आयुर्वेद अस्थि-सन्धि स्वास्थ्य सूत्र',
      pa: 'ਆਯੁਰਵੇਦ ਅਸਥੀ-ਸੰਧੀ ਸਿਹਤ ਸੂਤਰ',
    },
    insight: {
      en: 'Calcarea Fluorica preserves ligament elasticity while Calcarea Phosphorica supplies mineral strength to bone structure.',
      hi: 'कल्केरिया फ्लोरिका स्नायुओं को लचीला रखता है तथा कल्केरिया फॉस्फोरिका हड्डियों को ठोस खनिज बल प्रदान करता है।',
      pa: 'ਕੈਲਕੇਰੀਆ ਫਲੋਰਿਕਾ ਨਸਾਂ ਨੂੰ ਲਚਕਦਾਰ ਰੱਖਦਾ ਹੈ ਅਤੇ ਕੈਲਕੇਰੀਆ ਫਾਸਫੋਰਿਕਾ ਹੱਡੀਆਂ ਨੂੰ ਮਜ਼ਬੂਤ ਖਣਿਜ ਤਾਕਤ ਦਿੰਦਾ ਹੈ।',
    },
    practicalTip: {
      en: 'Support bone mineral absorption with safe gentle morning sunlight for natural Vitamin D.',
      hi: 'हड्डियों में खनिज अवशोषण के लिए प्रतिदिन प्रातः कोमल धूप का सेवन अत्यंत सहायक होता है।',
      pa: 'ਹੱਡੀਆਂ ਵਿੱਚ ਖਣਿਜ ਸੋਖਣ ਲਈ ਰੋਜ਼ਾਨਾ ਸਵੇਰ ਦੀ ਨਰਮ ਧੁੱਪ ਲੈਣਾ ਬਹੁਤ ਲਾਭਕਾਰੀ ਹੁੰਦਾ ਹੈ।',
    },
    relatedSaltId: 'calc-fluor',
  },
  {
    id: 'wisdom_30',
    sanskritMantra: 'सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः',
    principle: {
      en: 'May all living beings dwell in joy; may every heart and body remain completely free from illness.',
      hi: 'संसार के सभी प्राणी सुखी हों और सभी जन पूर्ण रूप से निरोग व स्वस्थ रहें।',
      pa: 'ਸੰਸਾਰ ਦੇ ਸਾਰੇ ਜੀਵ ਸੁਖੀ ਰਹਿਣ ਅਤੇ ਹਰ ਕੋਈ ਪੂਰੀ ਤਰ੍ਹਾਂ ਰੋਗ-ਮੁਕਤ ਅਤੇ ਤੰਦਰੁਸਤ ਰਹੇ।',
    },
    author: {
      en: 'Brihadaranyaka Upanishad Peace Invocation',
      hi: 'बृहदारण्यक उपनिषद् कल्याण मंत्र',
      pa: 'ਬ੍ਰਿਹਦਾਰਣਯਕ ਉਪਨਿਸ਼ਦ ਸ਼ਾਂਤੀ ਮੰਤਰ',
    },
    insight: {
      en: 'True healing service unites scientific clarity about the 12 tissue salts with humble goodwill toward every person.',
      hi: 'सच्ची सेवा भावना में १२ ऊतक लवणों के वैज्ञानिक ज्ञान के साथ प्रत्येक व्यक्ति के कल्याण की विनम्र प्रार्थना निहित है।',
      pa: 'ਸੱਚੀ ਸੇਵਾ ਭਾਵਨਾ ਵਿੱਚ ੧੨ ਟਿਸ਼ੂ ਲੂਣਾਂ ਦੇ ਵਿਗਿਆਨਕ ਗਿਆਨ ਦੇ ਨਾਲ ਹਰ ਇਨਸਾਨ ਦੀ ਭਲਾਈ ਦੀ ਨਿਮਰ ਅਰਦਾਸ ਸ਼ਾਮਲ ਹੈ।',
    },
    practicalTip: {
      en: 'Share accurate knowledge gently and encourage timely medical attention whenever warning symptoms arise.',
      hi: 'सही स्वास्थ्य ज्ञान विनम्रता से साझा करें और गंभीर लक्षणों में सदैव समय पर चिकित्सक से मिलने की प्रेरणा दें।',
      pa: 'ਸਹੀ ਸਿਹਤ ਜਾਣਕਾਰੀ ਨਿਮਰਤਾ ਨਾਲ ਸਾਂਝੀ ਕਰੋ ਅਤੇ ਗੰਭੀਰ ਲੱਛਣਾਂ ਵਿੱਚ ਹਮੇਸ਼ਾ ਸਮੇਂ ਸਿਰ ਡਾਕਟਰ ਨੂੰ ਮਿਲਣ ਦੀ ਸਲਾਹ ਦਿਓ।',
    },
    relatedSaltId: 'ferr-phos',
  },
];

/**
 * Returns the daily wisdom based on local midnight date (0 = Today, -1 = Yesterday, +1 = Tomorrow).
 */
export function getDailyWisdom(
  forceIndex?: number,
  dayOffset = 0
): {
  wisdom: VedicWisdom;
  index: number;
  total: number;
} {
  const total = VEDIC_WISDOM_LIST.length;

  if (typeof forceIndex === 'number' && forceIndex >= 0 && forceIndex < total) {
    return {
      wisdom: VEDIC_WISDOM_LIST[forceIndex],
      index: forceIndex,
      total,
    };
  }

  const index = getDatewiseRotatingIndex(total, dayOffset);
  return {
    wisdom: VEDIC_WISDOM_LIST[index],
    index,
    total,
  };
}
