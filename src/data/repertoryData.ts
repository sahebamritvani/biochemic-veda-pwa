import { RepertoryCategory } from '../types';

export const REPERTORY_CATEGORIES: RepertoryCategory[] = [
  {
    id: 'mind_head',
    name: {
      en: 'Mind & Head',
      hi: 'मन एवं सिर',
      pa: 'ਮਨ ਅਤੇ ਸਿਰ',
    },
    iconName: 'Brain',
    symptoms: [
      {
        id: 'mh_1',
        region: 'mind_head',
        label: {
          en: 'Nervous prostration, brain-fag from overstudy, insomnia from worry',
          hi: 'मानसिक थकावट, पढ़ाई से स्मृति मंदी (ब्रेन-फॉग), चिंता से अनिद्रा',
          pa: 'ਦਿਮਾਗੀ ਥਕਾਵਟ, ਪੜ੍ਹਾਈ ਤੋਂ ਬਾਅਦ ਕਮਜ਼ੋਰੀ, ਚਿੰਤਾ ਕਾਰਨ ਨੀਂਦ ਨਾ ਆਉਣਾ',
        },
        saltWeights: { 'kali-phos': 3, 'calc-phos': 2, 'silicea': 1 },
      },
      {
        id: 'mh_2',
        region: 'mind_head',
        label: {
          en: 'Throbbing bursting headache like little hammers, worse 10 AM to 3 PM',
          hi: 'हथौड़े चलने जैसा धड़कनदार सिरदर्द, जो सुबह १० से दोपहर ३ बजे बढ़ता है',
          pa: 'ਹਥੌੜੇ ਵੱਜਣ ਵਰਗਾ ਸਿਰਦਰਦ, ਸਵੇਰੇ ੧੦ ਤੋਂ ਦੁਪਹਿਰ ੩ ਵਜੇ ਵਧੇ',
        },
        saltWeights: { 'nat-mur': 3, 'ferr-phos': 2 },
      },
      {
        id: 'mh_3',
        region: 'mind_head',
        label: {
          en: 'Headache with red flushed face, throbbing temples, early congestive onset',
          hi: 'चेहरे की लाली, कनपटी में तेज धड़कन, बुखार के शुरू का सिरदर्द',
          pa: 'ਚਿਹਰਾ ਲਾਲ-ਸੂਹਾ, ਕੰਨਪਟੀਆਂ ਵਿੱਚ ਧੜਕਨ, ਬੁਖਾਰ ਦੇ ਸ਼ੁਰੂ ਦਾ ਸਿਰਦਰਦ',
        },
        saltWeights: { 'ferr-phos': 3, 'mag-phos': 1 },
      },
      {
        id: 'mh_4',
        region: 'mind_head',
        label: {
          en: 'Headache or convulsions resulting from old traumatic head injury or falls',
          hi: 'वर्षों पुरानी सिर की चोट या गिरने के बाद होने वाला सिरदर्द व मानसिक भ्रम',
          pa: 'ਸਿਰ ਦੀ ਪੁਰਾਣੀ ਸੱਟ ਤੋਂ ਬਾਅਦ ਦਾ ਸਿਰਦਰਦ ਜਾਂ ਦੌਰੇ',
        },
        saltWeights: { 'nat-sulph': 3, 'silicea': 1 },
      },
      {
        id: 'mh_5',
        region: 'mind_head',
        label: {
          en: 'Cold head sensitive to drafts, must wrap head warmly even in summer',
          hi: 'सिर में अत्यधिक ठंड लगना, सिर को हमेशा गर्म कपड़े से लपेटकर रखना',
          pa: 'ਸਿਰ ਨੂੰ ਠੰਡ ਲੱਗਣੀ, ਸਿਰ ਨੂੰ ਹਮੇਸ਼ਾ ਗਰਮ ਕੱਪੜੇ ਨਾਲ ਢੱਕ ਕੇ ਰੱਖਣਾ',
        },
        saltWeights: { 'silicea': 3, 'mag-phos': 1 },
      },
      {
        id: 'mh_6',
        region: 'mind_head',
        label: {
          en: 'Unfounded dread of financial ruin, poverty, depression over petty trifles',
          hi: 'आर्थिक तंगी व कंगाली का अकारण भय, छोटी बातों पर गहरी उदासी',
          pa: 'ਗਰੀਬੀ ਜਾਂ ਕੰਗਾਲੀ ਦਾ ਬੇਵਜ੍ਹਾ ਡਰ, ਨਿੱਕੀਆਂ ਗੱਲਾਂ ਤੇ ਗਹਿਰੀ ਚਿੰਤਾ',
        },
        saltWeights: { 'calc-fluor': 3, 'kali-phos': 1 },
      },
    ],
  },
  {
    id: 'tongue_mouth',
    name: {
      en: 'Tongue & Oral Cavity',
      hi: 'जीभ एवं मुख',
      pa: 'ਜੀਭ ਅਤੇ ਮੂੰਹ',
    },
    iconName: 'Smile',
    symptoms: [
      {
        id: 'tm_1',
        region: 'tongue_mouth',
        label: {
          en: 'Thick white or grayish-white coated pasty tongue at base',
          hi: 'जीभ की जड़ पर गाढ़ा सफेद या मटमैला सफेद लेप',
          pa: 'ਜੀਭ ਦੀ ਜੜ੍ਹ ਉੱਤੇ ਗਾੜ੍ਹੀ ਚਿੱਟੀ ਆਟੇ ਵਰਗੀ ਪਰਤ',
        },
        saltWeights: { 'kali-mur': 3, 'calc-fluor': 1 },
      },
      {
        id: 'tm_2',
        region: 'tongue_mouth',
        label: {
          en: 'Golden-yellow creamy coating at base of tongue and soft palate',
          hi: 'जीभ की जड़ तथा तालू पर गहरा सुनहरा-पीला या मलाईदार लेप',
          pa: 'ਜੀਭ ਦੀ ਜੜ੍ਹ ਉੱਤੇ ਸੁਨਹਿਰੀ ਪੀਲੀ ਜਾਂ ਮਲਾਈ ਵਰਗੀ ਪਰਤ',
        },
        saltWeights: { 'nat-phos': 3, 'kali-sulph': 1 },
      },
      {
        id: 'tm_3',
        region: 'tongue_mouth',
        label: {
          en: 'Dirty greenish-brown coating on tongue with persistent bitter taste in mouth',
          hi: 'जीभ पर मैला हरापन लिए भूरा लेप तथा मुंह का स्वाद कड़वा रहना',
          pa: 'ਜੀਭ ਤੇ ਗੰਦੀ ਹਰੀ-ਭੂਰੀ ਪਰਤ ਅਤੇ ਮੂੰਹ ਦਾ ਕੌੜਾ ਸੁਆਦ',
        },
        saltWeights: { 'nat-sulph': 3, 'kali-mur': 1 },
      },
      {
        id: 'tm_4',
        region: 'tongue_mouth',
        label: {
          en: 'Yellow, slimy coating on tongue with slippery sensation',
          hi: 'जीभ पर पीला, चिपचिपा लसलसा लेप तथा मुंह में चिकनाहट',
          pa: 'ਜੀਭ ਤੇ ਪੀਲੀ, ਤਿਲਕਵੀਂ ਚਿਪਚਿਪੀ ਪਰਤ',
        },
        saltWeights: { 'kali-sulph': 3, 'calc-sulph': 1 },
      },
      {
        id: 'tm_5',
        region: 'tongue_mouth',
        label: {
          en: 'Mapped tongue with insular patches, frothy saliva bubbles along edges',
          hi: 'मैप जैसी जीभ, किनारों पर झागदार थूक के बुलबुले व गहरे लाल चकत्ते',
          pa: 'ਨਕਸ਼ੇ ਵਰਗੀ ਜੀਭ, ਕਿਨਾਰਿਆਂ ਤੇ ਝੱਗ ਵਾਲੀ ਥੁੱਕ',
        },
        saltWeights: { 'nat-mur': 3, 'kali-phos': 1 },
      },
      {
        id: 'tm_6',
        region: 'tongue_mouth',
        label: {
          en: 'Rapid decay of teeth, loose teeth, deficient tooth enamel',
          hi: 'दांतों के इनेमल की कमी, दांतों का जल्दी सड़ना, हिलना व गिरना',
          pa: 'ਦੰਦਾਂ ਦੇ ਐਨਾਮਲ ਦਾ ਖੁਰਨਾ, ਦੰਦਾਂ ਦਾ ਹਿੱਲਣਾ ਅਤੇ ਛੇਤੀ ਕੀੜਾ ਲੱਗਣਾ',
        },
        saltWeights: { 'calc-fluor': 3, 'calc-phos': 2, 'silicea': 2 },
      },
    ],
  },
  {
    id: 'respiratory_chest',
    name: {
      en: 'Respiratory & Chest',
      hi: 'श्वसन एवं वक्ष',
      pa: 'ਸਾਹ ਪ੍ਰਣਾਲੀ ਅਤੇ ਛਾਤੀ',
    },
    iconName: 'Wind',
    symptoms: [
      {
        id: 'rc_1',
        region: 'respiratory_chest',
        label: {
          en: 'First stage of acute cold/fever with dry hacking cough and painful throat',
          hi: 'जुकाम व खांसी का आरंभिक चरण, सूखी खुरदरी खांसी व गले में दर्द',
          pa: 'ਜ਼ੁਕਾਮ ਤੇ ਖੰਘ ਦੀ ਸ਼ੁਰੂਆਤ, ਸੁੱਕੀ ਖੰਘ ਅਤੇ ਗਲੇ ਦੀ ਪੀੜ',
        },
        saltWeights: { 'ferr-phos': 3, 'kali-mur': 1 },
      },
      {
        id: 'rc_2',
        region: 'respiratory_chest',
        label: {
          en: 'Cough with thick white, milky, fibrinous phlegm; difficult expectoration',
          hi: 'खांसी जिसमें गाढ़ा दूधिया सफेद चिपचिपा बलगम बड़ी कठिनाई से निकले',
          pa: 'ਖੰਘ ਜਿਸ ਵਿੱਚ ਗਾੜ੍ਹਾ ਚਿੱਟਾ ਦੁੱਧ ਵਰਗਾ ਬਲਗਮ ਔਖ ਨਾਲ ਨਿਕਲੇ',
        },
        saltWeights: { 'kali-mur': 3, 'calc-fluor': 1 },
      },
      {
        id: 'rc_3',
        region: 'respiratory_chest',
        label: {
          en: 'Asthma in wet damp weather; soreness in lower left chest, must hold chest',
          hi: 'बरसात व सीलन में दमा बढ़ना; बाएं सीने में दर्द, खांसते समय सीना पकड़ना पड़े',
          pa: 'ਮੀਂਹ-ਸਿਲ੍ਹ ਵਿੱਚ ਦਮਾ ਵਧਣਾ; ਖੰਘਦੇ ਵੇਲੇ ਛਾਤੀ ਨੂੰ ਹੱਥਾਂ ਨਾਲ ਫੜਨਾ ਪੈਣਾ',
        },
        saltWeights: { 'nat-sulph': 3, 'kali-sulph': 1 },
      },
      {
        id: 'rc_4',
        region: 'respiratory_chest',
        label: {
          en: 'Suffocative feeling in warm room; cough with yellow watery slimy mucus in evening',
          hi: 'गर्म कमरे में दम घुटना; शाम को पीला पतला लसलसा कफ निकलना',
          pa: 'ਗਰਮ ਕਮਰੇ ਚ ਸਾਹ ਘੁੱਟਣਾ; ਸ਼ਾਮ ਵੇਲੇ ਪੀਲਾ ਪਤਲਾ ਕਫ਼ ਆਉਣਾ',
        },
        saltWeights: { 'kali-sulph': 3, 'calc-sulph': 2 },
      },
      {
        id: 'rc_5',
        region: 'respiratory_chest',
        label: {
          en: 'Cough with purulent, thick yellowish lumpy pus-like expectoration',
          hi: 'खांसी जिसमें मवाद जैसा गाढ़ा, पीला गांठदार बलगम निकले',
          pa: 'ਖੰਘ ਵਿੱਚ ਪਾਕ ਵਰਗਾ ਗਾੜ੍ਹਾ ਪੀਲਾ ਰੇਸ਼ਾ ਆਉਣਾ',
        },
        saltWeights: { 'calc-sulph': 3, 'silicea': 2 },
      },
    ],
  },
  {
    id: 'stomach_abdomen',
    name: {
      en: 'Digestion & Abdomen',
      hi: 'पाचन एवं उदर',
      pa: 'ਪਾਚਨ ਅਤੇ ਢਿੱਡ',
    },
    iconName: 'Utensils',
    symptoms: [
      {
        id: 'sa_1',
        region: 'stomach_abdomen',
        label: {
          en: 'Sour eructations, heartburn, sour vomiting, indigestion from fats and sweets',
          hi: 'खट्टी डकारें, सीने में जलन, खट्टी उल्टी, मीठी व तली चीजों से अपच',
          pa: 'ਖੱਟੇ ਡਕਾਰ, ਛਾਤੀ ਦੀ ਜਲਣ, ਖੱਟੀ ਉਲਟੀ, ਮਿੱਠੀਆਂ ਤੇ ਤਲੀਆਂ ਚੀਜ਼ਾਂ ਤੋਂ ਬਦਹਜ਼ਮੀ',
        },
        saltWeights: { 'nat-phos': 3, 'kali-mur': 1 },
      },
      {
        id: 'sa_2',
        region: 'stomach_abdomen',
        label: {
          en: 'Spasmodic gripping colic in abdomen forcing patient to bend double, relieved by warmth',
          hi: 'पेट में मरोड़दार ऐंठन का दर्द, आगे झुकने व गर्म सिकाई से आराम',
          pa: 'ਢਿੱਡ ਵਿੱਚ ਮਰੋੜਾਂ ਵਾਲਾ ਤੇਜ਼ ਦਰਦ, ਦੂਹਰੇ ਹੋਣ ਅਤੇ ਗਰਮ ਸੇਕ ਨਾਲ ਰਾਹਤ',
        },
        saltWeights: { 'mag-phos': 3, 'nat-phos': 1 },
      },
      {
        id: 'sa_3',
        region: 'stomach_abdomen',
        label: {
          en: 'Sudden gushing morning diarrhea after rising, with loud sputtering flatus',
          hi: 'सुबह सोकर उठते ही अचानक तेज वेग से पतले दस्त, आवाज के साथ गैस छूटना',
          pa: 'ਸਵੇਰੇ ਉੱਠਦੇ ਸਾਰ ਤੇਜ਼ ਪਤਲੇ ਦਸਤ, ਗੈਸ ਦੀ ਆਵਾਜ਼ ਨਾਲ',
        },
        saltWeights: { 'nat-sulph': 3, 'kali-phos': 1 },
      },
      {
        id: 'sa_4',
        region: 'stomach_abdomen',
        label: {
          en: 'Extreme constipation with dry, hard crumbling stools like sheep dung',
          hi: 'पुरानी कब्ज, सूखा कड़ा मल जो बकरे की मींगणी की तरह टूटता हो',
          pa: 'ਪੁਰਾਣੀ ਕਬਜ਼, ਸੁੱਕਾ ਸਖ਼ਤ ਮਲ ਜੋ ਮੀਂਗਣਾਂ ਵਾਂਗ ਟੁੱਟਦਾ ਹੋਵੇ',
        },
        saltWeights: { 'nat-mur': 3, 'silicea': 2 },
      },
      {
        id: 'sa_5',
        region: 'stomach_abdomen',
        label: {
          en: 'Stool partially expelled then slips back into rectum (bashful stool)',
          hi: 'मल थोड़ा बाहर आकर वापस अंदर खिसक जाना (कठिन संकुचनहीन कब्ज)',
          pa: 'ਮਲ ਥੋੜ੍ਹਾ ਬਾਹਰ ਆ ਕੇ ਵਾਪਸ ਮੁੜ ਜਾਣਾ',
        },
        saltWeights: { 'silicea': 3, 'calc-phos': 1 },
      },
      {
        id: 'sa_6',
        region: 'stomach_abdomen',
        label: {
          en: 'Intense craving for salt, salty snacks, bacon and salted foods',
          hi: 'अत्यधिक नमक, नमकीन खाद्य पदार्थों व आचार की तीव्र तलब',
          pa: 'ਲੂਣ ਅਤੇ ਲੂਣੀਆਂ ਚੀਜ਼ਾਂ ਖਾਣ ਦੀ ਬਹੁਤ ਤੇਜ਼ ਤਾਂਘ',
        },
        saltWeights: { 'nat-mur': 3, 'calc-phos': 2 },
      },
    ],
  },
  {
    id: 'bones_muscles',
    name: {
      en: 'Bones & Musculoskeletal',
      hi: 'अस्थि एवं मांसपेशियां',
      pa: 'ਹੱਡੀਆਂ ਅਤੇ ਮਾਸਪੇਸ਼ੀਆਂ',
    },
    iconName: 'Activity',
    symptoms: [
      {
        id: 'bm_1',
        region: 'bones_muscles',
        label: {
          en: 'Hard, stony, knotty glandular enlargements and bone spurs (exostoses)',
          hi: 'पथरीली कठोर गिल्टियां तथा हड्डियों का बढ़ना (बोन स्पर, कैल्केनियल स्पर)',
          pa: 'ਪੱਥਰ ਵਰਗੀਆਂ ਸਖ਼ਤ ਗਿਲਟੀਆਂ ਅਤੇ ਹੱਡੀਆਂ ਦਾ ਵਧਣਾ (ਬੋਨ ਸਪਰ)',
        },
        saltWeights: { 'calc-fluor': 3, 'silicea': 2 },
      },
      {
        id: 'bm_2',
        region: 'bones_muscles',
        label: {
          en: 'Slow union of bone fractures, weak bone callus, growing pains in youths',
          hi: 'टूटी हड्डी का देर से जुड़ना, कमजोर कैलस, किशोरों में हड्डियों का दर्द',
          pa: 'ਟੁੱਟੀ ਹੱਡੀ ਦਾ ਦੇਰ ਨਾਲ ਜੁੜਨਾ, ਕਮਜ਼ੋਰ ਕੈਲਸ, ਬੱਚਿਆਂ ਦੀਆਂ ਹੱਡੀਆਂ ਚ ਪੀੜ',
        },
        saltWeights: { 'calc-phos': 3, 'calc-fluor': 2 },
      },
      {
        id: 'bm_3',
        region: 'bones_muscles',
        label: {
          en: 'Sudden darting lightning cramps, calf cramps at night, writer’s cramp',
          hi: 'बिजली के झटके जैसी अचानक ऐंठन, रात को पिंडलियों में कड़वल, हाथों में मरोड़',
          pa: 'ਕੜਵੱਲ ਪੈਣਾ, ਰਾਤ ਨੂੰ ਲੱਤਾਂ ਦੀਆਂ ਪਿੰਨੀਆਂ ਚ ਖਿੱਚ, ਉਂਗਲਾਂ ਦੀ ਅਕੜਨ',
        },
        saltWeights: { 'mag-phos': 3, 'kali-phos': 1 },
      },
      {
        id: 'bm_4',
        region: 'bones_muscles',
        label: {
          en: 'Dilated bluish varicose veins, relaxed vascular walls, painful piles',
          hi: 'नीली उभरी हुई वैरिकोज़ नसें, शिथिल नसें तथा तीक्ष्ण दर्द के बवासीर के मस्से',
          pa: 'ਨੀਲੀਆਂ ਫੁੱਲੀਆਂ ਹੋਈਆਂ ਵੈਰੀਕੋਜ਼ ਨਸਾਂ ਅਤੇ ਦਰਦਨਾਕ ਬਵਾਸੀਰ ਦੇ ਮੱਸੇ',
        },
        saltWeights: { 'calc-fluor': 3, 'ferr-phos': 2 },
      },
      {
        id: 'bm_5',
        region: 'bones_muscles',
        label: {
          en: 'Gouty uric acid joint pains, burning joint inflammation, cracking joints',
          hi: 'यूरिक एसिड के कारण जोड़ों में तेज दर्द व जलन, जोड़ों से चटकने की आवाज आना',
          pa: 'ਯੂਰਿਕ ਐਸਿਡ ਕਾਰਨ ਗਠੀਏ ਦੀ ਪੀੜ, ਜੋੜਾਂ ਚੋਂ ਪਟਾਕੇ ਪੈਣੇ',
        },
        saltWeights: { 'nat-phos': 3, 'nat-sulph': 1 },
      },
      {
        id: 'bm_6',
        region: 'bones_muscles',
        label: {
          en: 'Wandering rheumatic pains shifting from one joint to another',
          hi: 'बदलते हुए जोड़ों के दर्द जो एक जोड़ से दूसरे जोड़ में घूमते रहते हैं',
          pa: 'ਬਦਲਵੇਂ ਜੋੜਾਂ ਦੇ ਦਰਦ ਜੋ ਇੱਕ ਜੋੜ ਤੋਂ ਦੂਜੇ ਜੋੜ ਵੱਲ ਘੁੰਮਦੇ ਰਹਿਣ',
        },
        saltWeights: { 'kali-sulph': 3, 'mag-phos': 1 },
      },
    ],
  },
  {
    id: 'skin_nails',
    name: {
      en: 'Skin, Hair & Nails',
      hi: 'त्वचा, बाल एवं नख',
      pa: 'ਚਮੜੀ, ਵਾਲ ਅਤੇ ਨਹੁੰ',
    },
    iconName: 'Feather',
    symptoms: [
      {
        id: 'sn_1',
        region: 'skin_nails',
        label: {
          en: 'Deep painful fissures, chapped hands, cracked soles and palms',
          hi: 'एड़ियों व हथेलियों में गहरे दर्दनाक चीरे (बिवाइयां), कटी-फटी कठोर त्वचा',
          pa: 'ਅੱਡੀਆਂ ਅਤੇ ਹਥੇਲੀਆਂ ਦੇ ਡੂੰਘੇ ਚੀਰੇ, ਖੁਰਦਰੀ ਪਾਟੀ ਹੋਈ ਚਮੜੀ',
        },
        saltWeights: { 'calc-fluor': 3, 'nat-mur': 1 },
      },
      {
        id: 'sn_2',
        region: 'skin_nails',
        label: {
          en: 'Boils and carbuncles with thick, yellow, mattery pus continuing after opening',
          hi: 'फोड़े-फुंसी जिनका मुंह खुलने के बाद भी लगातार गाढ़ा पीला मवाद बहता रहे',
          pa: 'ਫੋੜੇ-ਫਿਣਸੀਆਂ ਜਿਨ੍ਹਾਂ ਚੋਂ ਮੂੰਹ ਖੁੱਲ੍ਹਣ ਤੋਂ ਬਾਅਦ ਵੀ ਗਾੜ੍ਹੀ ਪੀਲੀ ਪਾਕ ਵਗਦੀ ਰਹੇ',
        },
        saltWeights: { 'calc-sulph': 3, 'silicea': 2 },
      },
      {
        id: 'sn_3',
        region: 'skin_nails',
        label: {
          en: 'Deep hard boils that fail to ripen, splinter or foreign body embedded in flesh',
          hi: 'गहरे पके फोड़े जो फूटते नहीं, मांस में चुभा हुआ कांटा या कांच निकालना',
          pa: 'ਡੂੰਘੇ ਪੱਕੇ ਫੋੜੇ ਜੋ ਫੁੱਟਦੇ ਨਹੀਂ, ਮਾਸ ਚ ਖੁੱਭਿਆ ਕੰਡਾ ਜਾਂ ਕੱਚ ਬਾਹਰ ਕੱਢਣਾ',
        },
        saltWeights: { 'silicea': 3, 'calc-sulph': 2 },
      },
      {
        id: 'sn_4',
        region: 'skin_nails',
        label: {
          en: 'Offensive, sour profuse foot sweat with cold feet; brittle nails with white spots',
          hi: 'पैरों में बदबूदार अत्यधिक पसीना व ठंडे पैर; कमजोर चटकने वाले नाखून जिन पर सफेद धब्बे हों',
          pa: 'ਪੈਰਾਂ ਚੋਂ ਬਦਬੂਦਾਰ ਪਸੀਨਾ, ਕਮਜ਼ੋਰ ਟੁੱਟਣ ਵਾਲੇ ਨਹੁੰ ਜਿਨ੍ਹਾਂ ਤੇ ਚਿੱਟੇ ਦਾਗ਼ ਹੋਣ',
        },
        saltWeights: { 'silicea': 3, 'kali-phos': 1 },
      },
      {
        id: 'sn_5',
        region: 'skin_nails',
        label: {
          en: 'Abundant scaling of skin, yellow sticky dandruff, peeling epidermis',
          hi: 'त्वचा से छिलके उतरना, पीली चिपचिपी रूसी (डैंड्रफ), सोरायसिस की पपड़ी',
          pa: 'ਚਮੜੀ ਦੇ ਛਿਲਕੇ ਲਹਿਣਾ, ਪੀਲੀ ਸਿੱਕਰੀ ਅਤੇ ਖੁਸ਼ਕ ਪਰਤਾਂ',
        },
        saltWeights: { 'kali-sulph': 3, 'nat-mur': 1 },
      },
      {
        id: 'sn_6',
        region: 'skin_nails',
        label: {
          en: 'White flour-like scabs, dry skin eruptions with milky contents',
          hi: 'आटे जैसी सफेद पपड़ी वाले दाने, दूधिया स्राव वाले छाले',
          pa: 'ਚਿੱਟੇ ਆਟੇ ਵਰਗੇ ਖਰੀਂਡ, ਦੁੱਧ ਵਰਗੇ ਪਾਣੀ ਵਾਲੇ ਛਾਲੇ',
        },
        saltWeights: { 'kali-mur': 3, 'calc-fluor': 1 },
      },
    ],
  },
];
