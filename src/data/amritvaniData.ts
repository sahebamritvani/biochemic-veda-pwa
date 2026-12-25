import bundledOverrides from './admin_overrides.json';
import { LocalizedString } from '../types';
import { getDatewiseRotatingIndex } from '../utils/dailyRotation';

export interface VaniItem {
  id: string;
  title: LocalizedString;
  vaniText: LocalizedString;
  bhavarth: LocalizedString;
  healthWisdom: LocalizedString;
  isCustom?: boolean;
}

export const CUSTOM_VANIS_STORAGE_KEY = 'biochem_custom_vanis_v2';

export const DAILY_AMRITVANI_30: VaniItem[] = [
  {
    id: 'vani_1',
    title: {
      en: 'Bura Jo Dekhan Main Chala',
      hi: 'बुरा जो देखन मैं चला',
      pa: 'ਬੁਰਾ ਜੋ ਦੇਖਨ ਮੈਂ ਚਲਾ',
    },
    vaniText: {
      en: 'Bura jo dekhan main chala, bura na milya koye; Jo dil khoja aapna, mujhse bura na koye.',
      hi: 'बुरा जो देखन मैं चला, बुरा न मिलिया कोय। जो दिल खोजा आपना, मुझसे बुरा न कोय॥',
      pa: 'ਬੁਰਾ ਜੋ ਦੇਖਨ ਮੈਂ ਚਲਾ, ਬੁਰਾ ਨ ਮਿਲਿਆ ਕੋਇ। ਜੋ ਦਿਲ ਖੋਜਾ ਆਪਨਾ, ਮੁਝਸੇ ਬੁਰਾ ਨ ਕੋਇ॥',
    },
    bhavarth: {
      en: 'When I searched for faults in others, I found none; upon inspecting my own heart honestly, I realized self-reform comes first. Through Satyanaam awareness, humility transforms the mind.',
      hi: 'जब मैंने दूसरों में दोष खोजे तो कोई दोषी न मिला; पर जब अपने मन के भीतर झाँका तो जाना कि सुधार की शुरुआत स्वयं से होती है। सत्यनाम स्मरण और विनम्रता से मन निर्मल बनता है।',
      pa: 'ਜਦੋਂ ਮੈਂ ਦੂਜਿਆਂ ਵਿੱਚ ਦੋਸ਼ ਲੱਭਣ ਚੱਲਿਆ ਤਾਂ ਕੋਈ ਬੁਰਾ ਨਾ ਮਿਲਿਆ; ਪਰ ਜਦੋਂ ਆਪਣਾ ਮਨ ਟਟੋਲਿਆ ਤਾਂ ਸਮਝ ਆਇਆ ਕਿ ਸੁਧਾਰ ਦੀ ਸ਼ੁਰੂਆਤ ਆਪਣੇ ਆਪ ਤੋਂ ਹੁੰਦੀ ਹੈ। ਸਤਯਨਾਮ ਸਿਮਰਨ ਨਾਲ ਨਿਮਰਤਾ ਆਉਂਦੀ ਹੈ।',
    },
    healthWisdom: {
      en: 'Blame and anger agitate the nervous system and elevate heat in the body; calm self-reflection supports restful sleep and steady cellular balance.',
      hi: 'क्रोध और दूसरों में दोष देखने से स्नायु तंत्र अशांत होता है और शरीर में पित्त बढ़ता है; आत्म-निरीक्षण और क्षमाभाव से गहरी नींद और कोशिकीय संतुलन बना रहता है।',
      pa: 'ਗੁੱਸਾ ਤੇ ਨਿੰਦਾ ਨਸਾਂ ਨੂੰ ਥਕਾਉਂਦੇ ਹਨ ਅਤੇ ਸਰੀਰਕ ਤਾਪ ਵਧਾਉਂਦੇ ਹਨ; ਸ਼ਾਂਤ ਆਤਮ-ਚਿੰਤਨ ਨਾਲ ਚੰਗੀ ਨੀਂਦ ਅਤੇ ਸੈੱਲਾਂ ਦਾ ਸੰਤੁਲਨ ਬਣਿਆ ਰਹਿੰਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_2',
    title: {
      en: 'Dukh Mein Simran Sab Kare',
      hi: 'दुख में सुमिरन सब करें',
      pa: 'ਦੁੱਖ ਮੈਂ ਸਿਮਰਨ ਸਭ ਕਰੇਂ',
    },
    vaniText: {
      en: 'Dukh mein simran sab kare, sukh mein kare na koye; Jo sukh mein simran kare, tau dukh kahe ko hoye.',
      hi: 'दुख में सुमिरन सब करें, सुख में करै न कोय। जो सुख में सुमिरन करै, तो दुख काहे को होय॥',
      pa: 'ਦੁੱਖ ਮੈਂ ਸਿਮਰਨ ਸਭ ਕਰੇਂ, ਸੁੱਖ ਮੈਂ ਕਰੈ ਨ ਕੋਇ। ਜੋ ਸੁੱਖ ਮੈਂ ਸਿਮਰਨ ਕਰੈ, ਤੋ ਦੁੱਖ ਕਾਹੇ ਕੋ ਹੋਇ॥',
    },
    bhavarth: {
      en: 'People remember Satyanaam in distress, yet forget in comfort. Steady remembrance of Saheb during healthy, joyful days builds inner resilience against future trials.',
      hi: 'कठिन समय में सभी सत्यनाम को याद करते हैं, परंतु सुख के दिनों में विस्मृत कर देते हैं। जो स्वस्थ और प्रसन्न अवस्था में भी साहेब का स्मरण रखता है, वह सदा शांत रहता है।',
      pa: 'ਮੁਸ਼ਕਿਲ ਵੇਲੇ ਸਭ ਸਤਯਨਾਮ ਨੂੰ ਯਾਦ ਕਰਦੇ ਹਨ, ਪਰ ਸੁੱਖ ਵੇਲੇ ਭੁੱਲ ਜਾਂਦੇ ਹਨ। ਜੋ ਸਿਹਤਮੰਦ ਦਿਨਾਂ ਵਿੱਚ ਵੀ ਸਾਹੇਬ ਦਾ ਸਿਮਰਨ ਕਰਦਾ ਹੈ, ਉਸਦਾ ਮਨ ਸਦਾ ਅਡੋਲ ਰਹਿੰਦਾ ਹੈ।',
    },
    healthWisdom: {
      en: 'Daily preventive habits practiced while healthy protect vital energy far better than rushing only after illness appears.',
      hi: 'स्वस्थ रहते हुए प्रतिदिन संतुलित दिनचर्या, शुद्ध आहार और जल नियम अपनाना रोग होने के बाद भागदौड़ करने से कहीं श्रेष्ठ है।',
      pa: 'ਤੰਦਰੁਸਤ ਹੁੰਦਿਆਂ ਹੀ ਰੋਜ਼ਾਨਾ ਸੰਤੁਲਿਤ ਦਿਨਚਰਿਆ ਤੇ ਸ਼ੁੱਧ ਆਹਾਰ ਅਪਣਾਉਣਾ ਬਿਮਾਰੀ ਮਗਰੋਂ ਭੱਜ-ਦੌੜ ਨਾਲੋਂ ਕਿਤੇ ਚੰਗਾ ਹੈ।',
    },
  },
  {
    id: 'vani_3',
    title: {
      en: 'Dheere Dheere Re Mana',
      hi: 'धीरे-धीरे रे मना',
      pa: 'ਧੀਰੇ-ਧੀਰੇ ਰੇ ਮਨਾ',
    },
    vaniText: {
      en: 'Dheere dheere re mana, dheere sab kuch hoye; Mali seenche sau ghada, ritu aaye phal hoye.',
      hi: 'धीरे-धीरे रे मना, धीरे सब कुछ होय। माली सींचे सौ घड़ा, ऋतु आए फल होय॥',
      pa: 'ਧੀਰੇ-ਧੀਰੇ ਰੇ ਮਨਾ, ਧੀਰੇ ਸਭ ਕੁਛ ਹੋਇ। ਮਾਲੀ ਸੀਂਚੇ ਸੌ ਘੜਾ, ਰੁਤ ਆਏ ਫਲ ਹੋਇ॥',
    },
    bhavarth: {
      en: 'O mind, be patient—every true blossoming follows its natural time. Even if the gardener pours a hundred pitchers of water, fruit arrives only in its proper season.',
      hi: 'हे मन, धैर्य रख—प्रत्येक सार्थक कार्य अपने प्राकृतिक समय पर पूर्ण होता है। माली भले ही सौ घड़े पानी सींचे, फल तो उचित ऋतु आने पर ही लगता है।',
      pa: 'ਹੇ ਮਨ, ਧੀਰਜ ਰੱਖ—ਹਰ ਚੰਗਾ ਕੰਮ ਆਪਣੇ ਕੁਦਰਤੀ ਸਮੇਂ ਤੇ ਹੀ ਪੂਰਾ ਹੁੰਦਾ ਹੈ। ਮਾਲੀ ਚਾਹੇ ਸੌ ਘੜੇ ਪਾਣੀ ਪਾਵੇ, ਫਲ ਤਾਂ ਠੀਕ ਰੁੱਤ ਆਉਣ ਤੇ ਹੀ ਲੱਗਦਾ ਹੈ।',
    },
    healthWisdom: {
      en: 'Deep tissue renewal requires steady patience, consistent hydration, and gentle routines rather than impatience or harsh extremes.',
      hi: 'ऊतकों और शरीर की गहराई से पुनर्स्थापना के लिए धैर्य, नियमित जल सेवन और सरल दिनचर्या आवश्यक है; जल्दबाजी से लाभ घटता है।',
      pa: 'ਸਰੀਰ ਦੇ ਸੈੱਲਾਂ ਦੀ ਡੂੰਘੀ ਮੁਰੰਮਤ ਲਈ ਧੀਰਜ, ਨਿਯਮਤ ਪਾਣੀ ਅਤੇ ਸ਼ਾਂਤ ਦਿਨਚਰਿਆ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ; ਕਾਹਲੀ ਨਾਲ ਅਸਰ ਘਟਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_4',
    title: {
      en: 'Kaal Kare So Aaj Kar',
      hi: 'काल करै सो आज कर',
      pa: 'ਕਾਲ ਕਰੈ ਸੋ ਆਜ ਕਰ',
    },
    vaniText: {
      en: 'Kaal kare so aaj kar, aaj kare so ab; Pal mein parlay hoyegi, bahuri karega kab.',
      hi: 'काल करै सो आज कर, आज करै सो अब। पल में परलय होएगी, बहुरि करैगा कब॥',
      pa: 'ਕਾਲ ਕਰੈ ਸੋ ਆਜ ਕਰ, ਆਜ ਕਰੈ ਸੋ ਅਬ। ਪਲ ਮੈਂ ਪਰਲੈ ਹੋਇਗੀ, ਬਹੁਰਿ ਕਰੈਗਾ ਕਬ॥',
    },
    bhavarth: {
      en: 'Do not postpone righteous duty or remembrance of Satyanaam. Each moment is precious; begin good action right now.',
      hi: 'जो उत्तम कार्य और सत्यनाम स्मरण कल के लिए टाला है, उसे आज ही करो। जीवन का प्रत्येक क्षण अमूल्य है, अतः शुभ आरंभ अभी करो।',
      pa: 'ਜੋ ਚੰਗਾ ਕੰਮ ਅਤੇ ਸਤਯਨਾਮ ਸਿਮਰਨ ਕੱਲ੍ਹ ਲਈ ਰੱਖਿਆ ਹੈ, ਉਹ ਅੱਜ ਹੀ ਕਰੋ। ਸਮੇਂ ਦਾ ਹਰ ਪਲ ਕੀਮਤੀ ਹੈ, ਇਸ ਲਈ ਸ਼ੁਰੂਆਤ ਹੁਣੇ ਕਰੋ।',
    },
    healthWisdom: {
      en: 'Do not delay hydration, balanced meals, stretching, or rest until exhaustion strikes—honor your body’s needs immediately.',
      hi: 'पानी पीने, समय पर भोजन करने, हल्का व्यायाम करने और विश्राम को कल पर न टालें; शरीर की आवश्यकताओं की तुरंत पूर्ति करें।',
      pa: 'ਪਾਣੀ ਪੀਣ, ਸਮੇਂ ਸਿਰ ਭੋਜਨ ਕਰਨ, ਹਲਕੀ ਕਸਰਤ ਅਤੇ ਆਰਾਮ ਨੂੰ ਕੱਲ੍ਹ ਤੇ ਨਾ ਟਾਲੋ; ਸਰੀਰ ਦੀਆਂ ਲੋੜਾਂ ਦਾ ਤੁਰੰਤ ਧਿਆਨ ਰੱਖੋ।',
    },
  },
  {
    id: 'vani_5',
    title: {
      en: 'Aisi Vani Boliye',
      hi: 'ऐसी वाणी बोलिए',
      pa: 'ਐਸੀ ਬਾਣੀ ਬੋਲੀਏ',
    },
    vaniText: {
      en: 'Aisi vani boliye, man ka aapa khoye; Auran ko sheetal kare, aapahu sheetal hoye.',
      hi: 'ऐसी वाणी बोलिए, मन का आपा खोय। औरन को शीतल करे, आपहुं शीतल होय॥',
      pa: 'ਐਸੀ ਬਾਣੀ ਬੋਲੀਏ, ਮਨ ਕਾ ਆਪਾ ਖੋਇ। ਔਰਨ ਕੋ ਸ਼ੀਤਲ ਕਰੇ, ਆਪਹੁਂ ਸ਼ੀਤਲ ਹੋਇ॥',
    },
    bhavarth: {
      en: 'Speak gently without ego so your words bring coolness and peace to listeners while soothing your own heart in the grace of Satguru.',
      hi: 'अहंकार त्यागकर ऐसी मधुर वाणी बोलो जो सुनने वालों के हृदय को शीतल करे और सतगुरु की कृपा से तुम्हारा अपना मन भी शांत रहे।',
      pa: 'ਹੰਕਾਰ ਛੱਡ ਕੇ ਐਸੀ ਮਿੱਠੀ ਬਾਣੀ ਬੋਲੋ ਜੋ ਸੁਣਨ ਵਾਲਿਆਂ ਦੇ ਮਨ ਨੂੰ ਠੰਢਕ ਦੇਵੇ ਅਤੇ ਸਤਗੁਰੂ ਦੀ ਕਿਰਪਾ ਨਾਲ ਤੁਹਾਡਾ ਆਪਣਾ ਦਿਲ ਵੀ ਸ਼ਾਂਤ ਰਹੇ।',
    },
    healthWisdom: {
      en: 'Calm, kind speech slows rapid breathing and relaxes heart and throat tension, supporting emotional poise and digestive comfort.',
      hi: 'मधुर और शांत वाणी से श्वास लयबद्ध होती है, गले व हृदय का तनाव घटता है तथा पाचन क्रिया सुचारु बनी रहती है।',
      pa: 'ਮਿੱਠੀ ਅਤੇ ਸ਼ਾਂਤ ਬਾਣੀ ਨਾਲ ਸਾਹ ਸੰਤੁਲਿਤ ਰਹਿੰਦਾ ਹੈ, ਗਲੇ ਤੇ ਦਿਲ ਦਾ ਤਣਾਅ ਘਟਦਾ ਹੈ ਅਤੇ ਹਾਜ਼ਮਾ ਠੀਕ ਰਹਿੰਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_6',
    title: {
      en: 'Ati Ka Bhala Na Bolna',
      hi: 'अति का भला न बोलना',
      pa: 'ਅਤਿ ਕਾ ਭਲਾ ਨ ਬੋਲਨਾ',
    },
    vaniText: {
      en: 'Ati ka bhala na bolna, ati ki bhali na chup; Ati ka bhala na barasna, ati ki bhali na dhoop.',
      hi: 'अति का भला न बोलना, अति की भली न चुप। अति का भला न बरसना, अति की भली न धूप॥',
      pa: 'ਅਤਿ ਕਾ ਭਲਾ ਨ ਬੋਲਨਾ, ਅਤਿ ਕੀ ਭਲੀ ਨ ਚੁੱਪ। ਅਤਿ ਕਾ ਭਲਾ ਨ ਬਰਸਨਾ, ਅਤਿ ਕੀ ਭਲੀ ਨ ਧੁੱਪ॥',
    },
    bhavarth: {
      en: 'Every extreme causes imbalance—whether excessive speech or rigid silence, endless rain or harsh sun. Harmony resides in the middle path.',
      hi: 'किसी भी वस्तु की अति हानिकारक है—अधिक बोलना या अत्यधिक मौन, अतिवृष्टि या कड़ी धूप। संतुलन ही जीवन का सच्चा सौंदर्य है।',
      pa: 'ਕਿਸੇ ਵੀ ਚੀਜ਼ ਦੀ ਅਤਿ ਨੁਕਸਾਨਦੇਹ ਹੈ—ਬਹੁਤਾ ਬੋਲਣਾ ਜਾਂ ਬਿਲਕੁਲ ਚੁੱਪ, ਜ਼ਿਆਦਾ ਮੀਂਹ ਜਾਂ ਤਿੱਖੀ ਧੁੱਪ। ਸੰਤੁਲਨ ਹੀ ਜੀਵਨ ਦਾ ਸੱਚਾ ਨਿਯਮ ਹੈ।',
    },
    healthWisdom: {
      en: 'Avoid extremes in diet, fasting, cold drinks, screen exposure, or sleep—moderate daily balance sustains cellular vitality.',
      hi: 'आहार, उपवास, ठंडे पेय, परिश्रम और नींद—किसी में भी अति न करें। मध्यम और संतुलित दिनचर्या ही दीर्घायु का आधार है।',
      pa: 'ਭੋਜਨ, ਵਰਤ, ਠੰਢੇ ਪੀਣ ਵਾਲੇ ਪਦਾਰਥਾਂ, ਮਿਹਨਤ ਅਤੇ ਨੀਂਦ ਵਿੱਚ ਅਤਿ ਤੋਂ ਬਚੋ। ਵਿਚਕਾਰਲਾ ਸੰਤੁਲਨ ਹੀ ਲੰਬੀ ਸਿਹਤ ਦਾ ਅਧਾਰ ਹੈ।',
    },
  },
  {
    id: 'vani_7',
    title: {
      en: 'Kasturi Kundal Base',
      hi: 'कस्तूरी कुण्डल बसै',
      pa: 'ਕਸਤੂਰੀ ਕੁੰਡਲ ਬਸੈ',
    },
    vaniText: {
      en: 'Kasturi kundal base, mrig dhoonde ban mahi; Aise ghat ghat Ram hain, duniya dekhe nahi.',
      hi: 'कस्तूरी कुण्डल बसै, मृग ढूंढै बन माहिं। ऐसे घट-घट साहेब हैं, दुनिया देखै नाहिं॥',
      pa: 'ਕਸਤੂਰੀ ਕੁੰਡਲ ਬਸੈ, ਮ੍ਰਿਗ ਢੂੰਢੈ ਬਨ ਮਾਹਿ। ਐਸੇ ਘਟ-ਘਟ ਸਾਹੇਬ ਹੈਂ, ਦੁਨੀਆ ਦੇਖੈ ਨਾਹਿ॥',
    },
    bhavarth: {
      en: 'The musk deer wanders through the forest searching for the fragrance hidden within itself; likewise Saheb dwells within every heart waiting to be recognized through stillness.',
      hi: 'कस्तूरी मृग की नाभि में ही सुगंध होती है पर वह वन में भटकता रहता है; उसी प्रकार साहेब प्रत्येक हृदय में विराजमान हैं, बस शांत होकर भीतर देखने की आवश्यकता है।',
      pa: 'ਕਸਤੂਰੀ ਹਿਰਨ ਦੇ ਆਪਣੇ ਅੰਦਰ ਹੁੰਦੀ ਹੈ ਪਰ ਉਹ ਜੰਗਲ ਵਿੱਚ ਲੱਭਦਾ ਰਹਿੰਦਾ ਹੈ; ਇਸੇ ਤਰ੍ਹਾਂ ਸਾਹੇਬ ਹਰ ਦਿਲ ਵਿੱਚ ਵੱਸਦੇ ਹਨ, ਬਸ ਸ਼ਾਂਤ ਹੋ ਕੇ ਅੰਦਰ ਝਾਕਣ ਦੀ ਲੋੜ ਹੈ।',
    },
    healthWisdom: {
      en: 'The body already carries immense self-healing intelligence; pure air, calm mind, water, and mineral nourishment awaken that innate strength.',
      hi: 'शरीर के भीतर स्वयं को स्वस्थ करने की अद्भुत शक्ति छिपी है; शुद्ध वायु, जल, शांत मन और उचित खनिज पोषण उस शक्ति को जाग्रत करते हैं।',
      pa: 'ਸਰੀਰ ਦੇ ਅੰਦਰ ਆਪਣੇ ਆਪ ਨੂੰ ਠੀਕ ਕਰਨ ਦੀ ਅਦਭੁੱਤ ਸ਼ਕਤੀ ਹੈ; ਸ਼ੁੱਧ ਹਵਾ, ਪਾਣੀ, ਸ਼ਾਂਤ ਮਨ ਅਤੇ ਸਹੀ ਖਣਿਜ ਪੋਸ਼ਣ ਉਸ ਸ਼ਕਤੀ ਨੂੰ ਜਗਾਉਂਦੇ ਹਨ।',
    },
  },
  {
    id: 'vani_8',
    title: {
      en: 'Satguru Sam Koi Nahi',
      hi: 'सतगुरु सम कोई नहीं',
      pa: 'ਸਤਗੁਰੂ ਸਮ ਕੋਈ ਨਹੀਂ',
    },
    vaniText: {
      en: 'Guru Govind dou khade, kaake laagu paay; Balihari Guru aapne, Govind diyo batay.',
      hi: 'गुरु गोविन्द दोऊ खड़े, काके लागूं पाय। बलिहारी गुरु आपने, जिन सत्यनाम दियो बताय॥',
      pa: 'ਗੁਰੂ ਗੋਬਿੰਦ ਦੋਊ ਖੜੇ, ਕਾਕੇ ਲਾਗੂੰ ਪਾਇ। ਬਲਿਹਾਰੀ ਗੁਰੂ ਆਪਨੇ, ਜਿਨ ਸਤਯਨਾਮ ਦਿਓ ਬਤਾਇ॥',
    },
    bhavarth: {
      en: 'True reverence belongs to Satguru, who illuminates the path of Satyanaam and frees the seeker from confusion and darkness.',
      hi: 'सच्चा नमन सतगुरु को है जिन्होंने सत्यनाम का प्रकाश देकर अज्ञान और भ्रम से मुक्त कराया तथा सही जीवन मार्ग दिखाया।',
      pa: 'ਸੱਚੀ ਵੰਦਨਾ ਸਤਗੁਰੂ ਨੂੰ ਹੈ ਜਿਨ੍ਹਾਂ ਨੇ ਸਤਯਨਾਮ ਦਾ ਰਾਹ ਦਿਖਾ ਕੇ ਭਰਮ ਅਤੇ ਹਨੇਰੇ ਤੋਂ ਮੁਕਤੀ ਬਖ਼ਸ਼ੀ।',
    },
    healthWisdom: {
      en: 'Sound guidance prevents costly mistakes—follow trusted knowledge and consult qualified healers whenever symptoms feel unclear.',
      hi: 'सही मार्गदर्शन भ्रम से बचाता है; स्वास्थ्य संबंधी किसी भी शंका में प्रामाणिक ज्ञान अपनाएं और योग्य चिकित्सक से परामर्श लें।',
      pa: 'ਸਹੀ ਮਾਰਗਦਰਸ਼ਨ ਭੁਲੇਖਿਆਂ ਤੋਂ ਬਚਾਉਂਦਾ ਹੈ; ਸਿਹਤ ਬਾਰੇ ਕਿਸੇ ਵੀ ਸ਼ੰਕੇ ਵੇਲੇ ਪ੍ਰਮਾਣਿਤ ਜਾਣਕਾਰੀ ਅਤੇ ਯੋਗ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।',
    },
  },
  {
    id: 'vani_9',
    title: {
      en: 'Pothi Padh Padh Jag Mua',
      hi: 'पोथी पढ़ि-पढ़ि जग मुआ',
      pa: 'ਪੋਥੀ ਪੜ੍ਹਿ-ਪੜ੍ਹਿ ਜਗ ਮੁਆ',
    },
    vaniText: {
      en: 'Pothi padh padh jag mua, pandit bhaya na koye; Dhai aakhar prem ka, padhe so pandit hoye.',
      hi: 'पोथी पढ़ि-पढ़ि जग मुआ, पंडित भया न कोय। ढाई आखर प्रेम का, पढ़े सो पंडित होय॥',
      pa: 'ਪੋਥੀ ਪੜ੍ਹਿ-ਪੜ੍ਹਿ ਜਗ ਮੁਆ, ਪੰਡਿਤ ਭਇਆ ਨ ਕੋਇ। ਢਾਈ ਆਖਰ ਪ੍ਰੇਮ ਕਾ, ਪੜ੍ਹੇ ਸੋ ਪੰਡਿਤ ਹੋਇ॥',
    },
    bhavarth: {
      en: 'Mere bookish pride brings no wisdom; living compassion and love grounded in Satyanaam is the highest learning.',
      hi: 'केवल ग्रंथों को रटकर कोई ज्ञानी नहीं बनता; सत्यनाम से जुड़ा प्रेम, करुणा और विनम्र आचरण ही सच्ची विद्वत्ता है।',
      pa: 'ਕੇਵਲ ਕਿਤਾਬਾਂ ਪੜ੍ਹਨ ਨਾਲ ਕੋਈ ਸਿਆਣਾ ਨਹੀਂ ਬਣਦਾ; ਸਤਯਨਾਮ ਨਾਲ ਜੁੜਿਆ ਪ੍ਰੇਮ ਅਤੇ ਦਇਆ ਹੀ ਅਸਲੀ ਗਿਆਨ ਹੈ।',
    },
    healthWisdom: {
      en: 'Kindness, empathy, and loving care speed recovery alongside proper remedies and practical everyday nursing.',
      hi: 'रोगी की देखभाल में औषधि के साथ सहानुभूति, धैर्य और स्नेहपूर्ण व्यवहार शीघ्र स्वास्थ्य लाभ में अद्वितीय सहायता करते हैं।',
      pa: 'ਰੋਗੀ ਦੀ ਸੇਵਾ ਵਿੱਚ ਦਵਾਈ ਦੇ ਨਾਲ ਹਮਦਰਦੀ, ਧੀਰਜ ਅਤੇ ਪਿਆਰ ਭਰਿਆ ਵਤੀਰਾ ਛੇਤੀ ਤੰਦਰੁਸਤੀ ਲਿਆਉਂਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_10',
    title: {
      en: 'Sai Itna Dijiye',
      hi: 'साँई इतना दीजिए',
      pa: 'ਸਾਂਈ ਇਤਨਾ ਦੀਜੀਏ',
    },
    vaniText: {
      en: 'Sai itna dijiye, ja mein kutumb samay; Main bhi bhookha na rahu, sadhu na bhookha jay.',
      hi: 'साँई इतना दीजिए, जा में कुटुम समाय। मैं भी भूखा न रहूं, साधु न भूखा जाय॥',
      pa: 'ਸਾਂਈ ਇਤਨਾ ਦੀਜੀਏ, ਜਾ ਮੈਂ ਕੁਟੁੰਬ ਸਮਾਇ। ਮੈਂ ਭੀ ਭੂਖਾ ਨ ਰਹੂੰ, ਸਾਧੂ ਨ ਭੂਖਾ ਜਾਇ॥',
    },
    bhavarth: {
      en: 'Pray to Saheb for dignified sufficiency—enough to nourish family and share kindly with guests, free from greed.',
      hi: 'साहेब से इतनी ही संपन्नता माँगें जिससे परिवार का पोषण हो सके और घर आया अतिथि या जरूरतमंद भूखा न लौटे; लोभ से मुक्ति ही सच्चा सुख है।',
      pa: 'ਸਾਹੇਬ ਕੋਲੋਂ ਬਸ ਇੰਨੀ ਹੀ ਬਰਕਤ ਮੰਗੋ ਕਿ ਪਰਿਵਾਰ ਦਾ ਗੁਜ਼ਾਰਾ ਚੱਲੇ ਅਤੇ ਆਇਆ ਮਹਿਮਾਨ ਭੁੱਖਾ ਨਾ ਜਾਵੇ; ਲਾਲਚ ਤੋਂ ਮੁਕਤੀ ਹੀ ਸੁੱਖ ਹੈ।',
    },
    healthWisdom: {
      en: 'Contentment protects the heart from stress-driven overwork, while moderate sattvic meals preserve lightness and clear digestion.',
      hi: 'संतोष से मानसिक तनाव और भागदौड़ की थकान घटती है; सादा और आवश्यकता अनुसार भोजन पाचन व हृदय को हल्का रखता है।',
      pa: 'ਸੰਤੋਖ ਨਾਲ ਮਾਨਸਿਕ ਤਣਾਅ ਅਤੇ ਥਕਾਵਟ ਘਟਦੀ ਹੈ; ਸਾਦਾ ਤੇ ਲੋੜ ਮੁਤਾਬਕ ਭੋਜਨ ਦਿਲ ਤੇ ਹਾਜ਼ਮੇ ਨੂੰ ਠੀਕ ਰੱਖਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_11',
    title: {
      en: 'Jaise Til Mein Tel Hai',
      hi: 'जैसे तिल में तेल है',
      pa: 'ਜੈਸੇ ਤਿਲ ਮੈਂ ਤੇਲ ਹੈ',
    },
    vaniText: {
      en: 'Jaise til mein tel hai, jyon chakmak mein aag; Tera Saheb tujh mein hai, jaag sake to jaag.',
      hi: 'जैसे तिल में तेल है, ज्यों चकमक में आग। तेरा साहेब तुझमें है, जाग सके तो जाग॥',
      pa: 'ਜੈਸੇ ਤਿਲ ਮੈਂ ਤੇਲ ਹੈ, ਜਿਉਂ ਚਕਮਕ ਮੈਂ ਆਗ। ਤੇਰਾ ਸਾਹੇਬ ਤੁਝ ਮੈਂ ਹੈ, ਜਾਗ ਸਕੇ ਤੋ ਜਾਗ॥',
    },
    bhavarth: {
      en: 'As oil rests unseen inside sesame seeds and fire rests in flint, Saheb dwells silently inside you—awaken through mindful awareness.',
      hi: 'जिस प्रकार तिल के भीतर तेल और चकमक पत्थर में अग्नि छिपी है, उसी प्रकार तेरा साहेब तेरे भीतर विद्यमान है—सचेत होकर जाग।',
      pa: 'ਜਿਵੇਂ ਤਿਲ ਵਿੱਚ ਤੇਲ ਅਤੇ ਪੱਥਰ ਵਿੱਚ ਅੱਗ ਲੁਕੀ ਹੈ, ਉਸੇ ਤਰ੍ਹਾਂ ਤੇਰਾ ਸਾਹੇਬ ਤੇਰੇ ਅੰਦਰ ਵੱਸਦਾ ਹੈ—ਜਾਗ ਸਕਦਾ ਹੈਂ ਤਾਂ ਜਾਗ।',
    },
    healthWisdom: {
      en: 'Daily stillness, deep breathing, and sunlight help awaken dormant energy, clearer focus, and balanced vitality.',
      hi: 'प्रतिदिन प्रातः ध्यान, गहरी श्वास और हल्की धूप शरीर की सुप्त ऊर्जा, एकाग्रता और जीवन शक्ति को जाग्रत करते हैं।',
      pa: 'ਰੋਜ਼ ਸਵੇਰੇ ਸ਼ਾਂਤ ਧਿਆਨ, ਡੂੰਘਾ ਸਾਹ ਅਤੇ ਹਲਕੀ ਧੁੱਪ ਸਰੀਰ ਦੀ ਅੰਦਰੂਨੀ ਊਰਜਾ ਤੇ ਇਕਾਗਰਤਾ ਨੂੰ ਜਗਾਉਂਦੇ ਹਨ।',
    },
  },
  {
    id: 'vani_12',
    title: {
      en: 'Nindak Niyare Rakhiye',
      hi: 'निंदक नियरे राखिए',
      pa: 'ਨਿੰਦਕ ਨਿਯਰੇ ਰਾਖੀਏ',
    },
    vaniText: {
      en: 'Nindak niyare rakhiye, aangan kuti chhavay; Bin paani saabun bina, nirmal kare subhay.',
      hi: 'निंदक नियरे राखिए, आंगन कुटी छवाय। बिन पानी साबुन बिना, निर्मल करे सुभाय॥',
      pa: 'ਨਿੰਦਕ ਨਿਯਰੇ ਰਾਖੀਏ, ਆਂਗਨ ਕੁਟੀ ਛਵਾਇ। ਬਿਨ ਪਾਨੀ ਸਾਬੁਨ ਬਿਨਾ, ਨਿਰਮਲ ਕਰੇ ਸੁਭਾਇ॥',
    },
    bhavarth: {
      en: 'A candid critic polishes our character gently like soap and water without taking a drop—welcome honest feedback with humility.',
      hi: 'जो निस्वार्थ रूप से हमारी कमियाँ दिखाता है, उसे आदर दो; वह बिना जल और साबुन के हमारे स्वभाव को निर्मल बना देता है।',
      pa: 'ਜੋ ਸਾਡੀਆਂ ਕਮੀਆਂ ਦੱਸਦਾ ਹੈ, ਉਸ ਦਾ ਸਤਿਕਾਰ ਕਰੋ; ਉਹ ਬਿਨਾਂ ਪਾਣੀ ਤੇ ਸਾਬਣ ਦੇ ਸਾਡੇ ਸੁਭਾਅ ਨੂੰ ਸਾਫ਼ ਕਰ ਦਿੰਦਾ ਹੈ।',
    },
    healthWisdom: {
      en: 'Listening humbly to early warning signs from your body or loved ones lets you correct unhealthy habits before major trouble grows.',
      hi: 'शरीर के छोटे संकेतों या शुभचिंतकों की सलाह को विनम्रता से सुनकर तुरंत सुधार करने से गंभीर स्वास्थ्य समस्याएँ टल जाती हैं।',
      pa: 'ਸਰੀਰ ਦੇ ਛੋਟੇ ਸੰਕੇਤਾਂ ਜਾਂ ਸਿਆਣਿਆਂ ਦੀ ਸਲਾਹ ਨੂੰ ਧਿਆਨ ਨਾਲ ਸੁਣ ਕੇ ਵੇਲੇ ਸਿਰ ਸੁਧਾਰ ਕਰਨ ਨਾਲ ਵੱਡੀ ਪਰੇਸ਼ਾਨੀ ਟਲ ਜਾਂਦੀ ਹੈ।',
    },
  },
  {
    id: 'vani_13',
    title: {
      en: 'Man Ka Mana Phair',
      hi: 'मन का मनका फेर',
      pa: 'ਮਨ ਕਾ ਮਨਕਾ ਫੇਰ',
    },
    vaniText: {
      en: 'Mala pherat jug bhaya, phira na man ka phair; Kar ka manka chhodi de, man ka manka phair.',
      hi: 'माला फेरत जुग भया, फिरा न मन का फेर। कर का मनका छाँड़ि दे, मन का मनका फेर॥',
      pa: 'ਮਾਲਾ ਫੇਰਤ ਜੁਗ ਭਇਆ, ਫਿਰਾ ਨ ਮਨ ਕਾ ਫੇਰ। ਕਰ ਕਾ ਮਨਕਾ ਛਾਂਡਿ ਦੇ, ਮਨ ਕਾ ਮਨਕਾ ਫੇਰ॥',
    },
    bhavarth: {
      en: 'Turning beads while thoughts remain restless brings little transformation; turn the inner mind gently toward Satyanaam and sincerity.',
      hi: 'हाथ में माला फेरते-फेरते युग बीत जाएं पर मन की अशांति न मिटे तो लाभ कम है; सच्ची साधना मन को सत्यनाम में स्थिर करना है।',
      pa: 'ਹੱਥ ਦੀ ਮਾਲਾ ਫੇਰਨ ਨਾਲੋਂ ਮਨ ਦੀ ਭਟਕਣਾ ਨੂੰ ਰੋਕਣਾ ਅਤੇ ਸਤਯਨਾਮ ਵਿੱਚ ਲੀਨ ਹੋਣਾ ਹੀ ਸੱਚੀ ਭਗਤੀ ਹੈ।',
    },
    healthWisdom: {
      en: 'True mental rest comes from letting go of repetitive worry, not merely going through mechanical motions.',
      hi: 'दिखावे की अपेक्षा मन को चिंतामुक्त रखना और विचार शांत करना ही तंत्रिका तंत्र को वास्तविक विश्राम देता है।',
      pa: 'ਦਿਖਾਵੇ ਦੀ ਬਜਾਏ ਮਨ ਦੀਆਂ ਚਿੰਤਾਵਾਂ ਛੱਡ ਕੇ ਅੰਦਰੋਂ ਸ਼ਾਂਤ ਹੋਣਾ ਹੀ ਦਿਮਾਗ਼ ਅਤੇ ਨਸਾਂ ਨੂੰ ਅਸਲੀ ਆਰਾਮ ਦਿੰਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_14',
    title: {
      en: 'Sanch Barabar Tap Nahi',
      hi: 'साँच बराबर तप नहीं',
      pa: 'ਸਾਂਚ ਬਰਾਬਰ ਤਪ ਨਹੀਂ',
    },
    vaniText: {
      en: 'Sanch barabar tap nahi, jhooth barabar paap; Jaake hirde sanch hai, taake hirde Saheb aap.',
      hi: 'साँच बराबर तप नहीं, झूठ बराबर पाप। जाके हिरदै साँच है, ताके हिरदै साहेब आप॥',
      pa: 'ਸਾਂਚ ਬਰਾਬਰ ਤਪ ਨਹੀਂ, ਝੂਠ ਬਰਾਬਰ ਪਾਪ। ਜਾਕੇ ਹਿਰਦੈ ਸਾਂਚ ਹੈ, ਤਾਕੇ ਹਿਰਦੈ ਸਾਹੇਬ ਆਪ॥',
    },
    bhavarth: {
      en: 'No austerity equals truthfulness; where truth resides in the heart, Saheb Himself abides.',
      hi: 'सत्य से बड़ा कोई तप नहीं है। जिसके हृदय में सच्चाई और सरलता बसती है, उसी के हृदय में साहेब का वास होता है।',
      pa: 'ਸੱਚ ਬਰਾਬਰ ਕੋਈ ਤਪ ਨਹੀਂ ਹੈ। ਜਿਸ ਦੇ ਦਿਲ ਵਿੱਚ ਸੱਚਾਈ ਅਤੇ ਸਪਸ਼ਟਤਾ ਹੈ, ਉਸੇ ਦੇ ਹਿਰਦੇ ਵਿੱਚ ਸਾਹੇਬ ਵੱਸਦੇ ਹਨ।',
    },
    healthWisdom: {
      en: 'Honesty about symptoms, sleep, and daily habits clears anxiety and helps any practitioner guide your care accurately.',
      hi: 'अपने लक्षणों, खान-पान और दिनचर्या के बारे में ईमानदारी रखने से मानसिक बोझ घटता है और सही उपचार चुनना आसान होता है।',
      pa: 'ਆਪਣੇ ਲੱਛਣਾਂ ਤੇ ਆਦਤਾਂ ਬਾਰੇ ਸੱਚ ਬੋਲਣ ਨਾਲ ਮਨ ਹਲਕਾ ਰਹਿੰਦਾ ਹੈ ਅਤੇ ਸਹੀ ਸਲਾਹ ਮਿਲਣੀ ਸੌਖੀ ਹੁੰਦੀ ਹੈ।',
    },
  },
  {
    id: 'vani_15',
    title: {
      en: 'Jahan Daya Tahan Dharm Hai',
      hi: 'जहाँ दया तहँ धर्म है',
      pa: 'ਜਹਾਂ ਦਇਆ ਤਹੰ ਧਰਮ ਹੈ',
    },
    vaniText: {
      en: 'Jahan daya tahan dharm hai, jahan lobh tahan paap; Jahan krodh tahan kaal hai, jahan kshama tahan Saheb aap.',
      hi: 'जहाँ दया तहँ धर्म है, जहाँ लोभ तहँ पाप। जहाँ क्रोध तहँ काल है, जहाँ क्षमा तहँ साहेब आप॥',
      pa: 'ਜਹਾਂ ਦਇਆ ਤਹੰ ਧਰਮ ਹੈ, ਜਹਾਂ ਲੋਭ ਤਹੰ ਪਾਪ। ਜਹਾਂ ਕ੍ਰੋਧ ਤਹੰ ਕਾਲ ਹੈ, ਜਹਾਂ ਖਿਮਾ ਤਹੰ ਸਾਹੇਬ ਆਪ॥',
    },
    bhavarth: {
      en: 'Compassion is true righteousness, greed creates suffering, anger consumes vitality, and forgiveness invites the presence of Saheb.',
      hi: 'जहाँ करुणा है वहीं धर्म है, जहाँ लोभ है वहीं दुख है, जहाँ क्रोध है वहीं विनाश है और जहाँ क्षमा है वहीं साहेब विराजमान हैं।',
      pa: 'ਜਿੱਥੇ ਦਇਆ ਹੈ ਉੱਥੇ ਧਰਮ ਹੈ, ਜਿੱਥੇ ਲਾਲਚ ਹੈ ਉੱਥੇ ਦੁੱਖ ਹੈ, ਜਿੱਥੇ ਗੁੱਸਾ ਹੈ ਉੱਥੇ ਨੁਕਸਾਨ ਹੈ ਅਤੇ ਜਿੱਥੇ ਮਾਫ਼ੀ ਹੈ ਉੱਥੇ ਸਾਹੇਬ ਹਨ।',
    },
    healthWisdom: {
      en: 'Letting go of grudges calms stress hormones and steadies pulse rate, protecting cardiovascular and digestive peace.',
      hi: 'क्रोध और द्वेष छोड़कर क्षमाशील बनने से हृदय गति संतुलित रहती है, रक्तचाप नियंत्रित रहता है और पाचन शांत होता है।',
      pa: 'ਵੈਰ-ਵਿਰੋਧ ਛੱਡ ਕੇ ਮਾਫ਼ ਕਰਨ ਨਾਲ ਦਿਲ ਦੀ ਧੜਕਣ ਸੰਤੁਲਿਤ ਰਹਿੰਦੀ ਹੈ ਅਤੇ ਤਣਾਅ ਨਾਲ ਜੁੜੀਆਂ ਤਕਲੀਫ਼ਾਂ ਘਟਦੀਆਂ ਹਨ।',
    },
  },
  {
    id: 'vani_16',
    title: {
      en: 'Pani Kera Budbuda',
      hi: 'पानी केरा बुदबुदा',
      pa: 'ਪਾਨੀ ਕੇਰਾ ਬੁਦਬੁਦਾ',
    },
    vaniText: {
      en: 'Pani kera budbuda, as maanus ki jaat; Dekhat hi chhup jayega, jyon taare parbhaat.',
      hi: 'पानी केरा बुदबुदा, अस मानुस की जात। देखत ही छिप जाएगा, ज्यों तारे परभात॥',
      pa: 'ਪਾਨੀ ਕੇਰਾ ਬੁਦਬੁਦਾ, ਅਸ ਮਾਨੁਸ ਕੀ ਜਾਤ। ਦੇਖਤ ਹੀ ਛਿਪ ਜਾਏਗਾ, ਜਿਉਂ ਤਾਰੇ ਪਰਭਾਤ॥',
    },
    bhavarth: {
      en: 'Human life is delicate like a water bubble or morning star at dawn—cherish every breath with Satyanaam and selfless kindness.',
      hi: 'मानव शरीर जल के बुलबुले और भोर के तारे जैसा क्षणभंगुर है; इसे अहंकार में न गंवाकर सत्यनाम और परोपकार में सार्थक बनाएं।',
      pa: 'ਮਨੁੱਖੀ ਜੀਵਨ ਪਾਣੀ ਦੇ ਬੁਲਬੁਲੇ ਅਤੇ ਸਵੇਰ ਦੇ ਤਾਰੇ ਵਾਂਗ ਨਾਸ਼ਵਾਨ ਹੈ; ਹਰ ਸਾਹ ਨੂੰ ਸਤਯਨਾਮ ਅਤੇ ਭਲੇ ਕੰਮਾਂ ਵਿੱਚ ਲਗਾਓ।',
    },
    healthWisdom: {
      en: 'Remembering life’s fragility encourages caring tenderly for the body through sleep, clean nourishment, and grateful living.',
      hi: 'जीवन की अनमोलता का बोध हमें शरीर का सम्मान करने, समय पर विश्राम लेने और कृतज्ञतापूर्वक जीने की प्रेरणा देता है।',
      pa: 'ਜੀਵਨ ਦੀ ਕੀਮਤ ਸਮਝਣ ਨਾਲ ਅਸੀਂ ਆਪਣੇ ਸਰੀਰ ਦੀ ਸੁਚੱਜੀ ਸੰਭਾਲ, ਚੰਗੀ ਨੀਂਦ ਅਤੇ ਸ਼ੁਕਰਾਨੇ ਵਾਲੀ ਜੀਵਨ-ਸ਼ੈਲੀ ਅਪਣਾਉਂਦੇ ਹਾਂ।',
    },
  },
  {
    id: 'vani_17',
    title: {
      en: 'Bada Hua To Kya Hua',
      hi: 'बड़ा हुआ तो क्या हुआ',
      pa: 'ਬੜਾ ਹੁਆ ਤੋ ਕਿਆ ਹੁਆ',
    },
    vaniText: {
      en: 'Bada hua to kya hua, jaise ped khajoor; Panthi ko chhaya nahi, phal laage ati door.',
      hi: 'बड़ा हुआ तो क्या हुआ, जैसे पेड़ खजूर। पंथी को छाया नहीं, फल लागे अति दूर॥',
      pa: 'ਬੜਾ ਹੁਆ ਤੋ ਕਿਆ ਹੁਆ, ਜੈਸੇ ਪੇੜ ਖਜੂਰ। ਪੰਥੀ ਕੋ ਛਾਇਆ ਨਹੀਂ, ਫਲ ਲਾਗੇ ਅਤਿ ਦੂਰ॥',
    },
    bhavarth: {
      en: 'Height and status mean little if others gain no shade or nourishment from you. True greatness serves humbly.',
      hi: 'खजूर के वृक्ष जैसा ऊँचा होकर भी यदि किसी को छाया और फल न दे सकें, तो ऐसी बड़ाई व्यर्थ है; सच्चा बड़प्पन सेवा में है।',
      pa: 'ਖਜੂਰ ਦੇ ਰੁੱਖ ਵਾਂਗ ਉੱਚੇ ਹੋਣ ਦਾ ਕੀ ਫ਼ਾਇਦਾ ਜੇ ਰਾਹੀ ਨੂੰ ਛਾਂ ਤੇ ਫਲ ਨਾ ਮਿਲੇ; ਅਸਲੀ ਵਡਿਆਈ ਨਿਮਰ ਸੇਵਾ ਵਿੱਚ ਹੈ।',
    },
    healthWisdom: {
      en: 'Strength and vitality gain their highest beauty when used to help family, community, and the vulnerable with gentle care.',
      hi: 'स्वास्थ्य और ऊर्जा की सच्ची सार्थकता परिवार तथा समाज की सेवा में और सबका सहारा बनने में निहित है।',
      pa: 'ਸਿਹਤ ਅਤੇ ਤਾਕਤ ਦਾ ਅਸਲੀ ਸੁੱਖ ਪਰਿਵਾਰ ਅਤੇ ਲੋੜਵੰਦਾਂ ਦੀ ਸੇਵਾ ਕਰਨ ਵਿੱਚ ਹੈ।',
    },
  },
  {
    id: 'vani_18',
    title: {
      en: 'Tinka Kabhu Na Nindiye',
      hi: 'तिनका कबहुँ न निन्दिए',
      pa: 'ਤਿਨਕਾ ਕਬਹੂੰ ਨ ਨਿੰਦੀਏ',
    },
    vaniText: {
      en: 'Tinka kabhu na nindiye, jo paanv tale hoye; Kabhu udi aankhin pade, to peer ghaneri hoye.',
      hi: 'तिनका कबहुँ न निन्दिए, जो पाँव तले होय। कबहुँ उड़ि आँखिन पड़े, तो पीर घनेरी होय॥',
      pa: 'ਤਿਨਕਾ ਕਬਹੂੰ ਨ ਨਿੰਦੀਏ, ਜੋ ਪਾਂਵ ਤਲੇ ਹੋਇ। ਕਬਹੂੰ ਉੜਿ ਆਂਖਿਨ ਪੜੇ, ਤੋ ਪੀਰ ਘਨੇਰੀ ਹੋਇ॥',
    },
    bhavarth: {
      en: 'Never despise even a tiny blade of grass beneath your feet; if it flies into the eye, it causes intense pain. Respect every small being and detail.',
      hi: 'पैरों तले आए छोटे तिनके की भी उपेक्षा न करें; यदि वह उड़कर आँख में पड़ जाए तो भारी कष्ट देता है। प्रत्येक सूक्ष्म वस्तु का सम्मान करें।',
      pa: 'ਪੈਰਾਂ ਹੇਠਲੇ ਛੋਟੇ ਤਿਨਕੇ ਨੂੰ ਵੀ ਘੱਟ ਨਾ ਸਮਝੋ; ਜੇ ਉਹ ਉੱਡ ਕੇ ਅੱਖ ਵਿੱਚ ਪੈ ਜਾਵੇ ਤਾਂ ਬਹੁਤ ਦਰਦ ਦਿੰਦਾ ਹੈ। ਹਰ ਛੋਟੀ ਚੀਜ਼ ਦੀ ਕਦਰ ਕਰੋ।',
    },
    healthWisdom: {
      en: 'Small daily habits—a glass of warm water, 15-minute gap around tablets, or brushing gently—make enormous long-term health differences.',
      hi: 'छोटी-छोटी दैनिक आदतें—गुनगुना पानी, खुराक से पहले व बाद में अंतराल और स्वच्छता—बड़े स्वास्थ्य परिणाम देती हैं।',
      pa: 'ਛੋਟੀਆਂ ਰੋਜ਼ਾਨਾ ਆਦਤਾਂ—ਕੋਸਾ ਪਾਣੀ, ਖੁਰਾਕ ਦੇ ਸਮੇਂ ਦਾ ਖਿਆਲ ਅਤੇ ਸਫ਼ਾਈ—ਲੰਬੇ ਸਮੇਂ ਵਿੱਚ ਵੱਡੀ ਤੰਦਰੁਸਤੀ ਦਿੰਦੀਆਂ ਹਨ।',
    },
  },
  {
    id: 'vani_19',
    title: {
      en: 'Jyon Nainan Mein Putli',
      hi: 'ज्यों नैनन में पुतली',
      pa: 'ਜਿਉਂ ਨੈਨਨ ਮੈਂ ਪੁਤਲੀ',
    },
    vaniText: {
      en: 'Jyon nainan mein putli, tyon Saheb ghat mahi; Moorakh log na janahin, baahar dhoondhan jaahi.',
      hi: 'ज्यों नैनन में पुतली, त्यों साहेब घट माहिं। मूरख लोग न जानहीं, बाहर ढूंढन जाहिं॥',
      pa: 'ਜਿਉਂ ਨੈਨਨ ਮੈਂ ਪੁਤਲੀ, ਤਿਉਂ ਸਾਹੇਬ ਘਟ ਮਾਹਿ। ਮੂਰਖ ਲੋਗ ਨ ਜਾਨਹੀਂ, ਬਾਹਰ ਢੂੰਢਨ ਜਾਹਿ॥',
    },
    bhavarth: {
      en: 'Closer than the pupil of your eye, Saheb dwells silently inside; look within through stillness rather than roaming endlessly outside.',
      hi: 'जैसे आँख में पुतली सदा समीप रहती है, वैसे ही साहेब अंतर्मन में निवास करते हैं; बाहर भटकने की बजाय भीतर शांत भाव से पहचानें।',
      pa: 'ਜਿਵੇਂ ਅੱਖ ਦੀ ਪੁਤਲੀ ਸਭ ਤੋਂ ਨੇੜੇ ਹੈ, ਉਸੇ ਤਰ੍ਹਾਂ ਸਾਹੇਬ ਸਾਡੇ ਅੰਦਰ ਵੱਸਦੇ ਹਨ; ਬਾਹਰ ਭਟਕਣ ਦੀ ਥਾਂ ਅੰਦਰੋਂ ਪਛਾਣੋ।',
    },
    healthWisdom: {
      en: 'Notice your own breath, thirst, fatigue, and digestion signals before chasing endless remedies—your body speaks clearly.',
      hi: 'इधर-उधर भटकने से पहले अपने शरीर की श्वास, प्यास, थकान और पाचन के सूक्ष्म संकेतों को ध्यान से समझना सीखें।',
      pa: 'ਹੋਰ ਪਾਸੇ ਭਟਕਣ ਤੋਂ ਪਹਿਲਾਂ ਆਪਣੇ ਸਾਹ, ਪਿਆਸ, ਥਕਾਵਟ ਅਤੇ ਹਾਜ਼ਮੇ ਦੇ ਸੰਕੇਤਾਂ ਨੂੰ ਸਮਝਣਾ ਸਿੱਖੋ।',
    },
  },
  {
    id: 'vani_20',
    title: {
      en: 'Kar Se Kaam Kare',
      hi: 'कर से काम करे',
      pa: 'ਕਰ ਸੇ ਕਾਮ ਕਰੇ',
    },
    vaniText: {
      en: 'Haath paanv chalte rahen, man mein rahe Satyanaam; Grihasti mein hi Saheb mile, poore sabhi kaam.',
      hi: 'हाथ-पाँव चलते रहें, मन में रहे सत्यनाम। गृहस्थी में ही साहेब मिलें, पूर्ण हों सभी काम॥',
      pa: 'ਹੱਥ-ਪੈਰ ਚੱਲਦੇ ਰਹਿਣ, ਮਨ ਵਿੱਚ ਰਹੇ ਸਤਯਨਾਮ। ਗ੍ਰਿਹਸਥੀ ਵਿੱਚ ਹੀ ਸਾਹੇਬ ਮਿਲਣ, ਪੂਰੇ ਹੋਣ ਸਭ ਕੰਮ॥',
    },
    bhavarth: {
      en: 'Work honestly with your hands while keeping the heart anchored in Satyanaam; family life itself becomes a sacred temple of Saheb.',
      hi: 'हाथ-पैरों से ईमानदार कर्म करते रहें और हृदय में सत्यनाम का स्मरण रखें; गृहस्थ जीवन में ही साहेब की प्राप्ति संभव है।',
      pa: 'ਹੱਥਾਂ-ਪੈਰਾਂ ਨਾਲ ਸੁੱਚੀ ਕਿਰਤ ਕਰਦੇ ਰਹੋ ਅਤੇ ਮਨ ਵਿੱਚ ਸਤਯਨਾਮ ਵਸਾਓ; ਘਰ-ਗ੍ਰਿਹਸਥੀ ਵਿੱਚ ਹੀ ਸਾਹੇਬ ਦੀ ਪ੍ਰਾਪਤੀ ਹੁੰਦੀ ਹੈ।',
    },
    healthWisdom: {
      en: 'Purposeful physical movement combined with peaceful inner focus keeps joints supple and energy steady all day.',
      hi: 'नियमित सक्रिय शारीरिक श्रम और शांत मानसिक ध्यान जोड़ों को लचीला और ऊर्जा को दिन भर स्थिर रखते हैं।',
      pa: 'ਸਰੀਰਕ ਸਰਗਰਮੀ ਅਤੇ ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ ਦਾ ਸੁਮੇਲ ਜੋੜਾਂ ਨੂੰ ਲਚਕੀਲਾ ਅਤੇ ਊਰਜਾ ਨੂੰ ਦਿਨ ਭਰ ਬਣਾਈ ਰੱਖਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_21',
    title: {
      en: 'Sukhia Sab Sansar Hai',
      hi: 'सुखिया सब संसार है',
      pa: 'ਸੁਖੀਆ ਸਭ ਸੰਸਾਰ ਹੈ',
    },
    vaniText: {
      en: 'Sukhia sab sansar hai, khaye aur sove; Dukhiya das Kabir hai, jaage aur rove.',
      hi: 'सुखिया सब संसार है, खाए और सोवै। दुखिया दास कबीर है, जागै और रोवै॥',
      pa: 'ਸੁਖੀਆ ਸਭ ਸੰਸਾਰ ਹੈ, ਖਾਏ ਔਰ ਸੋਵੈ। ਦੁਖੀਆ ਦਾਸ ਕਬੀਰ ਹੈ, ਜਾਗੈ ਔਰ ਰੋਵੈ॥',
    },
    bhavarth: {
      en: 'The heedless drift in mere eating and sleeping; the awakened soul remains alert and compassionate, longing deeply for truth and Satyanaam.',
      hi: 'संसार केवल खाने-पीने और सोने को ही सुख मानता है; पर जाग्रत साधक सत्यनाम की लगन में सचेत और संवेदनशील रहता है।',
      pa: 'ਦੁਨੀਆ ਸਿਰਫ਼ ਖਾਣ-ਪੀਣ ਤੇ ਸੌਣ ਨੂੰ ਸੁੱਖ ਸਮਝਦੀ ਹੈ; ਪਰ ਜਾਗਦੀ ਆਤਮਾ ਸਤਯਨਾਮ ਲਈ ਸਦਾ ਸੁਚੇਤ ਰਹਿੰਦੀ ਹੈ।',
    },
    healthWisdom: {
      en: 'Living consciously—choosing nourishing foods over mindless excess and restorative sleep over late-night strain—protects true wellness.',
      hi: 'बेसुध होकर अधिक खाने या देर रात जागने की अपेक्षा जागरूक आहार और समय पर विश्राम ही सच्चा सुख व स्वास्थ्य देता है।',
      pa: 'ਬੇਸੁੱਧ ਖਾਣ-ਪੀਣ ਤੇ ਦੇਰ ਰਾਤ ਜਾਗਣ ਦੀ ਥਾਂ ਸੁਚੇਤ ਆਹਾਰ ਅਤੇ ਸਮੇਂ ਸਿਰ ਸੌਣਾ ਹੀ ਅਸਲੀ ਤੰਦਰੁਸਤੀ ਦਿੰਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_22',
    title: {
      en: 'Maati Kahe Kumhar Se',
      hi: 'माटी कहै कुम्हार से',
      pa: 'ਮਾਟੀ ਕਹੈ ਕੁਮ੍ਹਾਰ ਸੇ',
    },
    vaniText: {
      en: 'Maati kahe kumhar se, tu kya rondhe moye; Ek din aisa aayega, main rondhoongi toye.',
      hi: 'माटी कहै कुम्हार से, तू क्या रौंदै मोय। एक दिन ऐसा आएगा, मैं रौंदूंगी तोय॥',
      pa: 'ਮਾਟੀ ਕਹੈ ਕੁਮ੍ਹਾਰ ਸੇ, ਤੂ ਕਿਆ ਰੌਂਦੈ ਮੋਇ। ਏਕ ਦਿਨ ਐਸਾ ਆਏਗਾ, ਮੈਂ ਰੌਂਦੂੰਗੀ ਤੋਇ॥',
    },
    bhavarth: {
      en: 'Clay reminds the potter to stay humble: every prideful form returns gently to the earth, leaving only truth and Satyanaam.',
      hi: 'मिट्टी कुम्हार को विनम्रता सिखाती है कि यह पंचतत्व का शरीर अंततः मिट्टी में ही मिल जाता है; अतः अहंकार त्यागकर सत्यनाम में जियो।',
      pa: 'ਮਿੱਟੀ ਘੁਮਿਆਰ ਨੂੰ ਨਿਮਰਤਾ ਸਿਖਾਉਂਦੀ ਹੈ ਕਿ ਇਹ ਸਰੀਰ ਅੰਤ ਵਿੱਚ ਮਿੱਟੀ ਹੋ ਜਾਣਾ ਹੈ; ਹੰਕਾਰ ਛੱਡ ਕੇ ਸਤਯਨਾਮ ਨਾਲ ਜੁੜੋ।',
    },
    healthWisdom: {
      en: 'Our bodies are built of the exact same earth minerals—calcium, iron, potassium, sodium, magnesium, silica—reminding us to live close to nature.',
      hi: 'हमारा शरीर उन्हीं प्राकृतिक खनिज तत्वों से बना है जो धरती में विद्यमान हैं; प्रकृति से जुड़कर जीना ही स्वास्थ्य की कुंजी है।',
      pa: 'ਸਾਡਾ ਸਰੀਰ ਉਨ੍ਹਾਂ ਹੀ ਕੁਦਰਤੀ ਖਣਿਜਾਂ ਤੋਂ ਬਣਿਆ ਹੈ ਜੋ ਧਰਤੀ ਵਿੱਚ ਹਨ; ਕੁਦਰਤ ਦੇ ਨੇੜੇ ਰਹਿਣਾ ਹੀ ਸਿਹਤ ਦਾ ਰਾਜ਼ ਹੈ।',
    },
  },
  {
    id: 'vani_23',
    title: {
      en: 'Jaisa Bhojan Khaiye',
      hi: 'जैसा भोजन खाइए',
      pa: 'ਜੈਸਾ ਭੋਜਨ ਖਾਈਏ',
    },
    vaniText: {
      en: 'Jaisa bhojan khaiye, taisa hi man hoye; Jaisa paani pijiye, taisi vaani hoye.',
      hi: 'जैसा भोजन खाइए, तैसा ही मन होय। जैसा पानी पीजिए, तैसी वाणी होय॥',
      pa: 'ਜੈਸਾ ਭੋਜਨ ਖਾਈਏ, ਤੈਸਾ ਹੀ ਮਨ ਹੋਇ। ਜੈਸਾ ਪਾਨੀ ਪੀਜੀਏ, ਤੈਸੀ ਬਾਣੀ ਹੋਇ॥',
    },
    bhavarth: {
      en: 'Pure nourishment refines the mind, and pure water sweetens speech; choose simplicity in every intake and company.',
      hi: 'जैसा सात्त्विक भोजन हम करते हैं वैसा ही हमारा मन बनता है, और जैसा शुद्ध जल पीते हैं वैसी ही मधुर वाणी निकलती है।',
      pa: 'ਜਿਹੋ ਜਿਹਾ ਸ਼ੁੱਧ ਭੋਜਨ ਖਾਈਦਾ ਹੈ ਉਹੋ ਜਿਹਾ ਮਨ ਬਣਦਾ ਹੈ, ਅਤੇ ਜਿਹੋ ਜਿਹਾ ਸਾਫ਼ ਪਾਣੀ ਪੀਈਦਾ ਹੈ ਉਹੋ ਜਿਹੀ ਬਾਣੀ ਹੁੰਦੀ ਹੈ।',
    },
    healthWisdom: {
      en: 'Fresh, home-cooked sattvic food and clean lukewarm water directly strengthen immunity, digestion, and mental clarity.',
      hi: 'ताज़ा, हल्का और शुद्ध भोजन तथा स्वच्छ जल सीधे प्रतिरोधक क्षमता, पाचन और एकाग्रता को पुष्ट करते हैं।',
      pa: 'ਤਾਜ਼ਾ, ਸਾਦਾ ਘਰੇਲੂ ਭੋਜਨ ਅਤੇ ਸਾਫ਼ ਪਾਣੀ ਹਾਜ਼ਮਾ, ਤਾਕਤ ਅਤੇ ਮਾਨਸਿਕ ਸਪਸ਼ਟਤਾ ਵਧਾਉਂਦੇ ਹਨ।',
    },
  },
  {
    id: 'vani_24',
    title: {
      en: 'Chinta Aisi Dakini',
      hi: 'चिंता ऐसी डाकिनी',
      pa: 'ਚਿੰਤਾ ਐਸੀ ਡਾਕਿਨੀ',
    },
    vaniText: {
      en: 'Chinta aisi dakini, kaat kaleja khaye; Vaid bichara kya kare, kahan tak dava lagaye.',
      hi: 'चिंता ऐसी डाकिनी, काटि कलेजा खाय। वैद्य बिचारा क्या करे, कहाँ तक दवा लगाय॥',
      pa: 'ਚਿੰਤਾ ਐਸੀ ਡਾਕਿਨੀ, ਕਾਟਿ ਕਲੇਜਾ ਖਾਇ। ਵੈਦ ਬਿਚਾਰਾ ਕਿਆ ਕਰੇ, ਕਹਾਂ ਤਕ ਦਵਾ ਲਗਾਇ॥',
    },
    bhavarth: {
      en: 'Relentless worry devours inner peace from within, beyond the reach of outer remedies; surrender anxiety calmly to Satyanaam.',
      hi: 'अत्यधिक चिंता भीतर ही भीतर मन और शरीर को क्षीण कर देती है जहाँ केवल औषधियाँ पर्याप्त नहीं होतीं; सत्यनाम में विश्वास रखकर चिंता त्यागें।',
      pa: 'ਬਹੁਤੀ ਚਿੰਤਾ ਅੰਦਰੋਂ-ਅੰਦਰ ਮਨ ਤੇ ਸਰੀਰ ਨੂੰ ਖੋਖਲਾ ਕਰ ਦਿੰਦੀ ਹੈ ਜਿੱਥੇ ਸਿਰਫ਼ ਦਵਾਈ ਕਾਫ਼ੀ ਨਹੀਂ; ਸਤਯਨਾਮ ਦੇ ਭਰੋਸੇ ਚਿੰਤਾ ਛੱਡੋ।',
    },
    healthWisdom: {
      en: 'Chronic stress drains nervous reserves, disturbs acidity, and weakens sleep—calming the mind supports every healing protocol.',
      hi: 'निरंतर तनाव स्नायु शक्ति को क्षीण करता है, अम्लता बढ़ाता है और नींद बिगाड़ता है; शांत मन हर उपचार को प्रभावी बनाता है।',
      pa: 'ਲਗਾਤਾਰ ਤਣਾਅ ਨਸਾਂ ਨੂੰ ਕਮਜ਼ੋਰ ਕਰਦਾ ਹੈ, ਤੇਜ਼ਾਬੀਪਣ ਵਧਾਉਂਦਾ ਹੈ ਅਤੇ ਨੀਂਦ ਖ਼ਰਾਬ ਕਰਦਾ ਹੈ; ਸ਼ਾਂਤ ਮਨ ਹਰ ਇਲਾਜ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_25',
    title: {
      en: 'Maya Mari Na Man Mara',
      hi: 'माया मरी न मन मरा',
      pa: 'ਮਾਇਆ ਮਰੀ ਨ ਮਨ ਮਰਾ',
    },
    vaniText: {
      en: 'Maya mari na man mara, mar mar gaye shareer; Asha trishna na mari, kah gaye das Kabir.',
      hi: 'माया मरी न मन मरा, मर-मर गए शरीर। आशा तृष्णा ना मरी, कह गए दास कबीर॥',
      pa: 'ਮਾਇਆ ਮਰੀ ਨ ਮਨ ਮਰਾ, ਮਰ-ਮਰ ਗਏ ਸਰੀਰ। ਆਸ਼ਾ ਤ੍ਰਿਸ਼ਨਾ ਨਾ ਮਰੀ, ਕਹਿ ਗਏ ਦਾਸ ਕਬੀਰ॥',
    },
    bhavarth: {
      en: 'Endless craving outlasts countless lifetimes unless quieted by contentment and the steady grace of Satguru.',
      hi: 'शरीर बदलते रहते हैं पर असीमित इच्छाएँ और तृष्णा तब तक शांत नहीं होतीं जब तक सतगुरु की कृपा से संतोष जाग्रत न हो।',
      pa: 'ਅਣਗਿਣਤ ਇੱਛਾਵਾਂ ਅਤੇ ਤ੍ਰਿਸ਼ਨਾ ਸਤਗੁਰੂ ਦੀ ਕਿਰਪਾ ਤੇ ਸੰਤੋਖ ਤੋਂ ਬਿਨਾਂ ਕਦੇ ਸ਼ਾਂਤ ਨਹੀਂ ਹੁੰਦੀਆਂ।',
    },
    healthWisdom: {
      en: 'Over-indulging cravings for heavy sweets, excess salt, or late-night snacks taxes the liver and stomach; gentle restraint restores harmony.',
      hi: 'अतिरिक्त मीठे, नमक या देर रात के भारी भोजन की लालसा को शांत रखने से यकृत और पाचन तंत्र सदा स्वस्थ रहता है।',
      pa: 'ਬਹੁਤੇ ਮਿੱਠੇ, ਲੂਣ ਜਾਂ ਦੇਰ ਰਾਤ ਖਾਣ ਦੀ ਤ੍ਰਿਸ਼ਨਾ ਤੇ ਕਾਬੂ ਰੱਖਣ ਨਾਲ ਜਿਗਰ ਅਤੇ ਹਾਜ਼ਮਾ ਠੀਕ ਰਹਿੰਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_26',
    title: {
      en: 'Karta Tha To Kyon Raha',
      hi: 'करता था तो क्यों रहा',
      pa: 'ਕਰਤਾ ਥਾ ਤੋ ਕਿਉਂ ਰਹਾ',
    },
    vaniText: {
      en: 'Karta tha to kyon raha, ab kari kyon pachhtay; Boya ped babool ka, to aam kahan se khay.',
      hi: 'करता था तो क्यों रहा, अब करि क्यों पछताय। बोया पेड़ बबूल का, तो आम कहाँ से खाय॥',
      pa: 'ਕਰਤਾ ਥਾ ਤੋ ਕਿਉਂ ਰਹਾ, ਅਬ ਕਰਿ ਕਿਉਂ ਪਛਤਾਇ। ਬੋਇਆ ਪੇੜ ਬਬੂਲ ਕਾ, ਤੋ ਆਮ ਕਹਾਂ ਸੇ ਖਾਇ॥',
    },
    bhavarth: {
      en: 'Every action bears its matching fruit; planting thorns cannot yield sweet mangoes. Sow kindness and Satyanaam today.',
      hi: 'प्रत्येक कर्म अपने अनुरूप फल देता है; बबूल बोकर आम की आशा व्यर्थ है। अतः आज से ही शुभ कर्म और सत्यनाम के बीज बोएं।',
      pa: 'ਹਰ ਕਰਮ ਦਾ ਫਲ ਉਸੇ ਅਨੁਸਾਰ ਮਿਲਦਾ ਹੈ; ਕਿੱਕਰ ਬੀਜ ਕੇ ਅੰਬ ਨਹੀਂ ਮਿਲਦੇ। ਅੱਜ ਤੋਂ ਹੀ ਚੰਗੇ ਕਰਮ ਤੇ ਸਤਯਨਾਮ ਦਾ ਬੀਜ ਬੀਜੋ।',
    },
    healthWisdom: {
      en: 'Daily choices seed tomorrow’s health—consistent rest, pure water, and mindful eating steadily grow lasting vitality.',
      hi: 'आज की जीवनशैली ही कल के स्वास्थ्य का निर्माण करती है; शुद्ध जल, संतुलित आहार और समय पर विश्राम सुखद भविष्य देते हैं।',
      pa: 'ਅੱਜ ਦੀਆਂ ਆਦਤਾਂ ਹੀ ਕੱਲ੍ਹ ਦੀ ਸਿਹਤ ਬਣਾਉਂਦੀਆਂ ਹਨ; ਸਾਫ਼ ਪਾਣੀ, ਸੰਤੁਲਿਤ ਖੁਰਾਕ ਤੇ ਪੂਰੀ ਨੀਂਦ ਸੁਖੀ ਭਵਿੱਖ ਦਿੰਦੇ ਹਨ।',
    },
  },
  {
    id: 'vani_27',
    title: {
      en: 'Sangat Soot Samjhaiye',
      hi: 'संगत से गुण होत है',
      pa: 'ਸੰਗਤ ਸੇ ਗੁਣ ਹੋਤ ਹੈ',
    },
    vaniText: {
      en: 'Kabira sangat sadhu ki, hare aur ki byadhi; Sangat buri asadhu ki, aathon pahar upadhi.',
      hi: 'कबीरा संगत साधु की, हरे और की व्याधि। संगत बुरी असाधु की, आठों पहर उपाधि॥',
      pa: 'ਕਬੀਰਾ ਸੰਗਤ ਸਾਧੂ ਕੀ, ਹਰੇ ਔਰ ਕੀ ਬਿਆਧਿ। ਸੰਗਤ ਬੁਰੀ ਅਸਾਧੂ ਕੀ, ਆਠੋਂ ਪਹਿਰ ਉਪਾਧਿ॥',
    },
    bhavarth: {
      en: 'Noble company heals inner restlessness and inspires truth; negative company disturbs the mind around the clock.',
      hi: 'सज्जनों और सत्संग की संगति मन की पीड़ा दूर करती है, जबकि बुरी संगति दिन-रात अशांति और तनाव उत्पन्न करती है।',
      pa: 'ਭਲੇ ਮਨੁੱਖਾਂ ਦੀ ਸੰਗਤ ਮਨ ਦੀ ਤਕਲੀਫ਼ ਦੂਰ ਕਰਦੀ ਹੈ, ਜਦਕਿ ਬੁਰੀ ਸੰਗਤ ਦਿਨ-ਰਾਤ ਅਸ਼ਾਂਤੀ ਪੈਦਾ ਕਰਦੀ ਹੈ।',
    },
    healthWisdom: {
      en: 'Surrounding yourself with calm, supportive people uplifts mood, encourages healthy routines, and eases recovery.',
      hi: 'सकारात्मक और सहयोगी वातावरण मन का उत्साह बढ़ाता है, स्वस्थ आदतों को प्रेरित करता है और रोग से उबरने में सहायक होता है।',
      pa: 'ਸਕਾਰਾਤਮਕ ਤੇ ਸਹਿਯੋਗੀ ਸਾਥ ਮਨ ਦੀ ਖ਼ੁਸ਼ੀ ਵਧਾਉਂਦਾ ਹੈ ਅਤੇ ਚੰਗੀਆਂ ਸਿਹਤ ਆਦਤਾਂ ਨੂੰ ਹੌਸਲਾ ਦਿੰਦਾ ਹੈ।',
    },
  },
  {
    id: 'vani_28',
    title: {
      en: 'Jab Main Tha Tab Hari Nahi',
      hi: 'जब मैं था तब हरि नहीं',
      pa: 'ਜਬ ਮੈਂ ਥਾ ਤਬ ਹਰਿ ਨਹੀਂ',
    },
    vaniText: {
      en: 'Jab main tha tab Satguru nahi, ab Satguru hain main nahi; Prem gali ati saankari, ta mein do na samahi.',
      hi: 'जब मैं था तब साहेब नहीं, अब साहेब हैं मैं नाहिं। प्रेम गली अति साँकरी, ता में दो न समाहिं॥',
      pa: 'ਜਬ ਮੈਂ ਥਾ ਤਬ ਸਾਹੇਬ ਨਹੀਂ, ਅਬ ਸਾਹੇਬ ਹੈਂ ਮੈਂ ਨਾਹਿ। ਪ੍ਰੇਮ ਗਲੀ ਅਤਿ ਸਾਂਕਰੀ, ਤਾ ਮੈਂ ਦੋ ਨ ਸਮਾਹਿ॥',
    },
    bhavarth: {
      en: 'Ego and Saheb cannot coexist in the narrow lane of love; where pride dissolves, peace fills the whole heart.',
      hi: 'जहाँ अहंकार का भाव रहता है वहाँ साहेब की अनुभूति नहीं होती; प्रेम की गली अत्यंत संकरी है, जिसमें केवल विनम्रता ही समाती है।',
      pa: 'ਜਿੱਥੇ ਹੰਕਾਰ ਹੋਵੇ ਉੱਥੇ ਸਾਹੇਬ ਦਾ ਅਹਿਸਾਸ ਨਹੀਂ ਹੁੰਦਾ; ਪ੍ਰੇਮ ਦਾ ਰਾਹ ਬਹੁਤ ਸੂਖਮ ਹੈ, ਜਿੱਥੇ ਸਿਰਫ਼ ਨਿਮਰਤਾ ਹੀ ਟਿਕਦੀ ਹੈ।',
    },
    healthWisdom: {
      en: 'Releasing stubborn ego allows us to rest when tired, ask for help promptly, and accept gentle daily self-care.',
      hi: 'अहंकार छोड़ने पर ही हम थकान में विश्राम ले पाते हैं, आवश्यकता होने पर सहयोग माँग पाते हैं और शरीर की देखभाल स्वीकारते हैं।',
      pa: 'ਹੰਕਾਰ ਛੱਡਣ ਨਾਲ ਹੀ ਅਸੀਂ ਥਕਾਵਟ ਵੇਲੇ ਆਰਾਮ ਕਰਦੇ ਹਾਂ ਅਤੇ ਲੋੜ ਪੈਣ ਤੇ ਸਿਆਣਪ ਨਾਲ ਸਲਾਹ ਤੇ ਮਦਦ ਲੈਂਦੇ ਹਾਂ।',
    },
  },
  {
    id: 'vani_29',
    title: {
      en: 'Chalti Chakki Dekh Kar',
      hi: 'चलती चक्की देख कर',
      pa: 'ਚਲਤੀ ਚੱਕੀ ਦੇਖ ਕਰ',
    },
    vaniText: {
      en: 'Chalti chakki dekh kar, diya Kabira roye; Dui paatan ke beech mein, sabit bacha na koye.',
      hi: 'चलती चक्की देख कर, दिया कबीरा रोय। दो पाटन के बीच में, साबुत बचा न कोय॥',
      pa: 'ਚਲਤੀ ਚੱਕੀ ਦੇਖ ਕਰ, ਦਿਆ ਕਬੀਰਾ ਰੋਇ। ਦੋ ਪਾਟਨ ਕੇ ਬੀਚ ਮੈਂ, ਸਾਬੁਤ ਬਚਾ ਨ ਕੋਇ॥',
    },
    bhavarth: {
      en: 'Between the millstones of time—birth and passing—all outer things grind away; only those anchored near the center pole of Satyanaam stay safe.',
      hi: 'समय और संसार की दो पाटों वाली चक्की में कोई भी अडिग नहीं रहता; केवल जो केंद्र में सत्यनाम के आधार से जुड़ा रहता है, वही सुरक्षित है।',
      pa: 'ਸਮੇਂ ਦੀ ਚੱਕੀ ਦੇ ਦੋ ਪੁੜਾਂ ਵਿਚਕਾਰ ਸਭ ਕੁਝ ਪਿਸ ਜਾਂਦਾ ਹੈ; ਸਿਰਫ਼ ਉਹੀ ਸੁਰੱਖਿਅਤ ਰਹਿੰਦਾ ਹੈ ਜੋ ਸਤਯਨਾਮ ਦੇ ਧੁਰੇ ਨਾਲ ਜੁੜਿਆ ਹੋਵੇ।',
    },
    healthWisdom: {
      en: 'Amidst hectic schedules, anchor yourself with fixed daily basics: steady sleep, clean water, mindful meals, and short breathing breaks.',
      hi: 'व्यस्त जीवन के दबावों के बीच भी नियमित नींद, स्वच्छ जल, शांत भोजन और गहरी श्वास के केंद्र से जुड़े रहें।',
      pa: 'ਰੁਝੇਵਿਆਂ ਭਰੇ ਜੀਵਨ ਵਿੱਚ ਵੀ ਪੂਰੀ ਨੀਂਦ, ਸਾਫ਼ ਪਾਣੀ, ਸ਼ਾਂਤ ਭੋਜਨ ਅਤੇ ਡੂੰਘੇ ਸਾਹ ਦੀ ਨੀਂਹ ਨਾਲ ਜੁੜੇ ਰਹੋ।',
    },
  },
  {
    id: 'vani_30',
    title: {
      en: 'Sab Dharti Kaagaz Karun',
      hi: 'सब धरती कागज़ करूँ',
      pa: 'ਸਭ ਧਰਤੀ ਕਾਗਜ਼ ਕਰੂੰ',
    },
    vaniText: {
      en: 'Sab dharti kaagaz karun, lekhani sab banraye; Saat samundar ki masi karun, guru gun likha na jaye.',
      hi: 'सब धरती कागज़ करूँ, लेखनी सब बनराय। सात समुद्र की मसि करूँ, गुरु गुन लिखा न जाय॥',
      pa: 'ਸਭ ਧਰਤੀ ਕਾਗਜ਼ ਕਰੂੰ, ਲੇਖਨੀ ਸਭ ਬਨਰਾਇ। ਸਾਤ ਸਮੁੰਦਰ ਕੀ ਮਸਿ ਕਰੂੰ, ਗੁਰੂ ਗੁਣ ਲਿਖਾ ਨ ਜਾਇ॥',
    },
    bhavarth: {
      en: 'Even if the entire earth became paper, all forests pens, and seven oceans ink, the infinite grace of Satguru could never be fully written.',
      hi: 'यदि संपूर्ण धरती कागज़ बने, सभी वन कलम बन जाएं और सातों समुद्र स्याही हो जाएं, तब भी सतगुरु के अनंत गुणों की महिमा पूरी नहीं लिखी जा सकती।',
      pa: 'ਜੇ ਸਾਰੀ ਧਰਤੀ ਕਾਗਜ਼ ਬਣੇ, ਸਾਰੇ ਜੰਗਲ ਕਲਮ ਤੇ ਸੱਤ ਸਮੁੰਦਰ ਸਿਆਹੀ ਬਣ ਜਾਣ, ਤਦ ਵੀ ਸਤਗੁਰੂ ਦੀ ਮਹਿਮਾ ਪੂਰੀ ਨਹੀਂ ਲਿਖੀ ਜਾ ਸਕਦੀ।',
    },
    healthWisdom: {
      en: 'Deep gratitude is a gentle tonic for heart and mind—begin and close each day counting simple blessings of breath and vitality.',
      hi: 'कृतज्ञता हृदय और मन के लिए अमूल्य औषधि है; प्रत्येक दिन का आरंभ और अंत श्वास व आरोग्य के धन्यवाद से करें।',
      pa: 'ਸ਼ੁਕਰਾਨਾ ਦਿਲ ਤੇ ਮਨ ਲਈ ਉੱਤਮ ਔਸ਼ਧੀ ਹੈ; ਹਰ ਦਿਨ ਦੀ ਸ਼ੁਰੂਆਤ ਤੇ ਅੰਤ ਸਿਹਤ ਅਤੇ ਸਾਹਾਂ ਦੇ ਸ਼ੁਕਰਾਨੇ ਨਾਲ ਕਰੋ।',
    },
  },
];

function isValidVaniItem(item: unknown): item is VaniItem {
  if (!item || typeof item !== 'object') return false;
  const v = item as Record<string, unknown>;
  return Boolean(
    typeof v.id === 'string' &&
      v.id.trim() &&
      v.title &&
      typeof v.title === 'object' &&
      v.vaniText &&
      typeof v.vaniText === 'object' &&
      v.bhavarth &&
      typeof v.bhavarth === 'object' &&
      v.healthWisdom &&
      typeof v.healthWisdom === 'object'
  );
}

export function loadCustomAmritvaniEntries(): VaniItem[] {
  const byId = new Map<string, VaniItem>();
  const rawBundled = (bundledOverrides as { customVanis?: unknown[] })?.customVanis;
  if (Array.isArray(rawBundled)) {
    for (const item of rawBundled) {
      if (isValidVaniItem(item)) {
        byId.set(item.id, { ...item, isCustom: true });
      }
    }
  }
  try {
    const raw = localStorage.getItem(CUSTOM_VANIS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        for (const item of parsed) {
          if (isValidVaniItem(item)) {
            byId.set(item.id, { ...item, isCustom: true });
          }
        }
      }
    }
  } catch {
    // ignore storage errors
  }
  return Array.from(byId.values());
}

export function saveCustomAmritvaniEntries(entries: VaniItem[]): void {
  try {
    const cleaned = entries.filter(isValidVaniItem).map((item) => ({
      ...item,
      isCustom: true,
    }));
    if (cleaned.length > 0) {
      localStorage.setItem(CUSTOM_VANIS_STORAGE_KEY, JSON.stringify(cleaned));
    } else {
      localStorage.removeItem(CUSTOM_VANIS_STORAGE_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export function getCombinedAmritvaniList(): VaniItem[] {
  const custom = loadCustomAmritvaniEntries();
  if (custom.length === 0) return DAILY_AMRITVANI_30;
  const seen = new Set(DAILY_AMRITVANI_30.map((v) => v.id));
  const uniqueCustom = custom.filter((v) => !seen.has(v.id));
  return [...DAILY_AMRITVANI_30, ...uniqueCustom];
}

export function getDailyAmritvani(
  vanis: VaniItem[],
  dayOffset = 0
): { item: VaniItem; index: number; total: number } {
  const list = vanis.length > 0 ? vanis : DAILY_AMRITVANI_30;
  const index = getDatewiseRotatingIndex(list.length, dayOffset);
  return {
    item: list[index] || list[0],
    index,
    total: list.length,
  };
}
