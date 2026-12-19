import { PrakritiType } from '../types';

export interface PrakritiQuestion {
  id: string;
  topic: { en: string; hi: string; pa: string };
  question: { en: string; hi: string; pa: string };
  options: {
    vata: { en: string; hi: string; pa: string };
    pitta: { en: string; hi: string; pa: string };
    kapha: { en: string; hi: string; pa: string };
  };
}

export const PRAKRITI_QUESTIONS: PrakritiQuestion[] = [
  {
    id: 'frame',
    topic: { en: 'Body Frame & Bones', hi: 'शारीरिक गठन व अस्थि', pa: 'ਸਰੀਰਕ ਬਣਤਰ ਤੇ ਹੱਡੀਆਂ' },
    question: {
      en: 'What best describes your natural body frame and bone structure?',
      hi: 'आपकी प्राकृतिक शारीरिक बनावट और हड्डियों की बनावट कैसी है?',
      pa: 'ਤੁਹਾਡੀ ਕੁਦਰਤੀ ਸਰੀਰਕ ਬਣਤਰ ਅਤੇ ਹੱਡੀਆਂ ਕਿਹੋ ਜਿਹੀਆਂ ਹਨ?',
    },
    options: {
      vata: {
        en: 'Slender, thin, light-boned, hard to gain weight',
        hi: 'दुबला-पतला, हल्की हड्डियाँ, वजन बढ़ाना कठिन',
        pa: 'ਪਤਲਾ-ਛਾਂਟਵਾਂ, ਹਲਕੀਆਂ ਹੱਡੀਆਂ, ਭਾਰ ਵਧਾਉਣਾ ਔਖਾ',
      },
      pitta: {
        en: 'Medium build, athletic, well-proportioned, easily maintains weight',
        hi: 'मध्यम बनावट, सुगठित, संतुलित वजन',
        pa: 'ਦਰਮਿਆਨੀ ਬਣਤਰ, ਚੁਸਤ-ਫੁਰਤ, ਸੰਤੁਲਿਤ ਭਾਰ',
      },
      kapha: {
        en: 'Broad frame, solid, heavy bones, gains weight easily',
        hi: 'चौड़ा ढांचा, भारी हड्डियाँ, वजन जल्दी बढ़ता है',
        pa: 'ਚੌੜਾ ਢਾਂਚਾ, ਭਾਰੀਆਂ ਹੱਡੀਆਂ, ਭਾਰ ਛੇਤੀ ਵਧਦਾ ਹੈ',
      },
    },
  },
  {
    id: 'skin',
    topic: { en: 'Skin & Complexion', hi: 'त्वचा व रंग-रूप', pa: 'ਚਮੜੀ ਤੇ ਰੰਗ-ਰੂਪ' },
    question: {
      en: 'How does your skin typically feel in natural conditions?',
      hi: 'सामान्य अवस्था में आपकी त्वचा की प्रकृति कैसी रहती है?',
      pa: 'ਆਮ ਹਾਲਤਾਂ ਵਿੱਚ ਤੁਹਾਡੀ ਚਮੜੀ ਕਿਹੋ ਜਿਹੀ ਰਹਿੰਦੀ ਹੈ?',
    },
    options: {
      vata: {
        en: 'Dry, rough, thin, cool to touch, prone to cracking',
        hi: 'शुष्क, रूखी, पतली, छूने पर ठंडी, फटने की प्रवृत्ति',
        pa: 'ਖੁਸ਼ਕ, ਰੁੱਖੀ, ਪਤਲੀ, ਛੂਹਣ ਤੇ ਠੰਡੀ, ਫਟਣ ਵਾਲੀ',
      },
      pitta: {
        en: 'Warm, slightly oily in T-zone, prone to redness, moles or freckles',
        hi: 'उष्ण, संवेदनशील, लालिमा, तिल या मुहांसों की प्रवृत्ति',
        pa: 'ਗਰਮ, ਸੰਵੇਦਨਸ਼ੀਲ, ਲਾਲੀ, ਤਿਲ ਜਾਂ ਮੁਹਾਸਿਆਂ ਵਾਲੀ',
      },
      kapha: {
        en: 'Thick, smooth, soft, moist, cool and radiant',
        hi: 'मोटी, चिकनी, कोमल, चमकदार व शीतल',
        pa: 'ਮੋਟੀ, ਮੁਲਾਇਮ, ਕੋਮਲ, ਚਮਕਦਾਰ ਤੇ ਠੰਡੀ',
      },
    },
  },
  {
    id: 'digestion',
    topic: { en: 'Appetite & Digestion (Agni)', hi: 'भूख व पाचन (अग्नि)', pa: 'ਭੁੱਖ ਤੇ ਹਾਜ਼ਮਾ (ਅਗਨੀ)' },
    question: {
      en: 'How would you describe your hunger, thirst, and digestion rhythm?',
      hi: 'आपकी भूख, प्यास और पाचन की प्रकृति कैसी है?',
      pa: 'ਤੁਹਾਡੀ ਭੁੱਖ, ਪਿਆਸ ਅਤੇ ਪਾਚਨ ਕਿਹੋ ਜਿਹਾ ਹੈ?',
    },
    options: {
      vata: {
        en: 'Irregular, unpredictable, prone to bloating, gas and dry constipation',
        hi: 'अनियमित, कभी बहुत तेज कभी मंद, गैस और पेट फूलना',
        pa: 'ਬੇਨੇਮਾ, ਕਦੇ ਜ਼ਿਆਦਾ ਕਦੇ ਘੱਟ, ਗੈਸ ਤੇ ਕਬਜ਼',
      },
      pitta: {
        en: 'Strong, intense hunger, cannot skip meals, prone to acidity and heartburn',
        hi: 'तीव्र भूख, भोजन न मिलने पर बेचैनी, एसिडिटी व जलन',
        pa: 'ਤੇਜ਼ ਭੁੱਖ, ਖਾਣਾ ਨਾ ਮਿਲਣ ਤੇ ਖਿਝ, ਐਸਿਡਿਟੀ ਤੇ ਜਲਨ',
      },
      kapha: {
        en: 'Steady, slow digestion, can easily skip meals, feels heavy after eating',
        hi: 'मंद व स्थिर, भोजन छूटने पर भी सामान्य, खाने के बाद भारीपन',
        pa: 'ਧੀਮਾ ਪਰ ਸਥਿਰ, ਭੋਜਨ ਛੁੱਟਣ ਤੇ ਵੀ ਠੀਕ, ਖਾਣ ਮਗਰੋਂ ਭਾਰਾਪਣ',
      },
    },
  },
  {
    id: 'mind',
    topic: { en: 'Temperament & Stress', hi: 'मानसिक स्वभाव व तनाव', pa: 'ਮਾਨਸਿਕ ਸੁਭਾਅ ਤੇ ਤਣਾਅ' },
    question: {
      en: 'Under pressure or mental stress, what is your immediate tendency?',
      hi: 'मानसिक तनाव या दबाव में आपकी स्वाभाविक प्रतिक्रिया क्या होती है?',
      pa: 'ਮਾਨਸਿਕ ਤਣਾਅ ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਭਾਵਕ ਪ੍ਰਤੀਕਰਮ ਕੀ ਹੁੰਦਾ ਹੈ?',
    },
    options: {
      vata: {
        en: 'Anxiety, racing thoughts, worrying, restlessness, indecisive',
        hi: 'चिंता, घबराहट, अत्यधिक विचार, बेचैनी व अनिर्णय',
        pa: 'ਚਿੰਤਾ, ਘਬਰਾਹਟ, ਤੇਜ਼ ਸੋਚਾਂ, ਬੇਚੈਨੀ ਤੇ ਅਨਿਸ਼ਚਿਤਤਾ',
      },
      pitta: {
        en: 'Irritability, anger, sharp criticism, perfectionism, impatience',
        hi: 'गुस्सा, चिड़चिड़ापन, तीखापन, अधीरता व पूर्णतावाद',
        pa: 'ਗੁੱਸਾ, ਚਿੜਚਿੜਾਪਣ, ਤਿੱਖਾਪਣ, ਕਾਹਲੀ ਤੇ ਸਖ਼ਤੀ',
      },
      kapha: {
        en: 'Withdrawal, resistance to change, procrastination, calm denial',
        hi: 'शांत रहना, आलस्य, बदलाव का विरोध, काम टालना',
        pa: 'ਸ਼ਾਂਤ ਰਹਿਣਾ, ਸੁਸਤੀ, ਬਦਲਾਅ ਦਾ ਵਿਰੋਧ, ਕੰਮ ਟਾਲਣਾ',
      },
    },
  },
  {
    id: 'sleep',
    topic: { en: 'Sleep Rhythm', hi: 'निद्रा की गुणवत्ता', pa: 'ਨੀਂਦ ਦਾ ਸੁਭਾਅ' },
    question: {
      en: 'What is your usual sleep pattern?',
      hi: 'आपकी सामान्य नींद का स्वरूप कैसा रहता है?',
      pa: 'ਤੁਹਾਡੀ ਆਮ ਨੀਂਦ ਕਿਹੋ ਜਿਹੀ ਹੁੰਦੀ ਹੈ?',
    },
    options: {
      vata: {
        en: 'Light, interrupted, waking easily at early morning hours (2-5 AM)',
        hi: 'हल्की, बीच में टूटने वाली, तड़के नींद खुलना (२-५ बजे)',
        pa: 'ਹਲਕੀ, ਵਾਰ-ਵਾਰ ਟੁੱਟਣ ਵਾਲੀ, ਅੰਮ੍ਰਿਤ ਵੇਲੇ ਨੀਂਦ ਖੁੱਲ੍ਹਣਾ',
      },
      pitta: {
        en: 'Moderate (6-7 hrs), wake up refreshed, vivid or heated dreams',
        hi: 'मध्यम (६-७ घंटे), जागने पर ताजगी, स्पष्ट व रंगीन सपने',
        pa: 'ਦਰਮਿਆਨੀ (੬-੭ ਘੰਟੇ), ਜਾਗਣ ਤੇ ਤਾਜ਼ਗੀ, ਰੰਗੀਨ ਸੁਪਨੇ',
      },
      kapha: {
        en: 'Deep, heavy, 8+ hours, difficult to wake up in the morning',
        hi: 'गहरी, भारी, ८+ घंटे, सुबह उठने में भारीपन व आलस्य',
        pa: 'ਗੂੜ੍ਹੀ, ਭਾਰੀ, ੮+ ਘੰਟੇ, ਸਵੇਰੇ ਉੱਠਣ ਵਿੱਚ ਆਲਸ',
      },
    },
  },
  {
    id: 'weather',
    topic: { en: 'Weather Adaptation', hi: 'मौसम अनुकूलता', pa: 'ਮੌਸਮ ਅਨੁਕੂਲਤਾ' },
    question: {
      en: 'Which weather or environmental condition bothers you most?',
      hi: 'कौन सा मौसम या वातावरण आपको सबसे अधिक असुविधा देता है?',
      pa: 'ਕਿਹੜਾ ਮੌਸਮ ਤੁਹਾਨੂੰ ਸਭ ਤੋਂ ਵੱਧ ਪ੍ਰੇਸ਼ਾਨ ਕਰਦਾ ਹੈ?',
    },
    options: {
      vata: {
        en: 'Dislikes cold, dry winds, drafts; loves warm cozy sun',
        hi: 'ठंडी व सूखी हवा नापसंद; गुनगुनी धूप व गर्माहट पसंद',
        pa: 'ਠੰਡੀ ਤੇ ਸੁੱਕੀ ਹਵਾ ਨਾਪਸੰਦ; ਨਿੱਘੀ ਧੁੱਪ ਪਸੰਦ',
      },
      pitta: {
        en: 'Dislikes heat, intense sunlight, humidity; craves cool shade',
        hi: 'तेज गर्मी, तेज धूप, उमस नापसंद; ठंडी छांव पसंद',
        pa: 'ਗਰਮੀ ਤੇ ਤੇਜ਼ ਧੁੱਪ ਨਾਪਸੰਦ; ਠੰਡੀ ਛਾਂ ਪਸੰਦ',
      },
      kapha: {
        en: 'Dislikes cold damp cloudy rainy days; thrives in warm dry breeze',
        hi: 'ठंडा व गीला सीलन भरा मौसम नापसंद; शुष्क धूप पसंद',
        pa: 'ਠੰਡਾ ਤੇ ਸਿੱਲ੍ਹਾ ਮੌਸਮ ਨਾਪਸੰਦ; ਸੁੱਕਾ ਨਿੱਘ ਪਸੰਦ',
      },
    },
  },
];

export const calculatePrakriti = (currentAnswers: Record<string, 'vata' | 'pitta' | 'kapha'>) => {
  let vataCount = 0;
  let pittaCount = 0;
  let kaphaCount = 0;

  Object.values(currentAnswers).forEach((val) => {
    if (val === 'vata') vataCount++;
    if (val === 'pitta') pittaCount++;
    if (val === 'kapha') kaphaCount++;
  });

  const total = vataCount + pittaCount + kaphaCount || 1;
  const vScore = Math.round((vataCount / total) * 100);
  const pScore = Math.round((pittaCount / total) * 100);
  const kScore = 100 - vScore - pScore;

  let determinedPrakriti: PrakritiType = 'Vata-Pitta';
  const sorted = [
    { type: 'Vata', count: vataCount },
    { type: 'Pitta', count: pittaCount },
    { type: 'Kapha', count: kaphaCount },
  ].sort((a, b) => b.count - a.count);

  if (sorted[0].count >= total * 0.6) {
    determinedPrakriti = sorted[0].type as PrakritiType;
  } else if (sorted[0].count === sorted[1].count && sorted[1].count === sorted[2].count) {
    determinedPrakriti = 'Tridoshic (Sama)';
  } else {
    determinedPrakriti = `${sorted[0].type}-${sorted[1].type}` as PrakritiType;
  }

  return {
    prakriti: determinedPrakriti,
    scores: { vata: vScore, pitta: pScore, kapha: kScore },
  };
};
