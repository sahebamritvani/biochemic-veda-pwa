import { LocalizedString, LocalizedStringArray } from '../types';

export interface HolisticSaltRecord {
  saltId: string;
  physicalFacialTongue: LocalizedString;
  mentalEmotional: LocalizedString;
  educationLearning: LocalizedString;
  relationshipsHarmony: LocalizedString;
  cravingsAversions: LocalizedString;
  saltRelationships: {
    synergyIds: string[];
    followUpIds: string[];
    cautionNote: LocalizedString;
    potencyCompare: LocalizedString;
    recommendedBCs: string[];
  };
  timeSeasonsAges: {
    peakMonths: LocalizedString;
    season: LocalizedString;
    worstTime: LocalizedString;
    ageGuidance: LocalizedString;
  };
  ayurvedaElementsChakras: {
    element: LocalizedString;
    dosha: LocalizedString;
    dhatu: LocalizedString;
    chakra: LocalizedString;
    dinacharya: LocalizedString;
  };
  zodiacInfo: {
    signKey: string;
    signName: LocalizedString;
    dateRange: string;
    birthTrait: LocalizedString;
  };
  labCorrelations: LocalizedString;
}

export interface ZodiacSaltMapping {
  key: string;
  signName: LocalizedString;
  symbol: string;
  saltId: string;
  dateRangeLabel: LocalizedString;
  startMonth: number;
  startDay: number;
  endMonth: number;
  endDay: number;
  trait: LocalizedString;
}

export interface FirstAidQuickCard {
  id: string;
  title: LocalizedString;
  situation: LocalizedString;
  saltIds: string[];
  bcCode?: string;
  actionTip: LocalizedString;
  redFlag: LocalizedString;
}

export const HOLISTIC_SALTS_DATA: Record<string, HolisticSaltRecord> = {
  'calc-fluor': {
    saltId: 'calc-fluor',
    physicalFacialTongue: {
      en: 'Face: Fan-shaped criss-cross wrinkles around inner eye corners, brownish-blackish under-eye tint, cracked dry lips. Tongue: Hard, cracked, or fissured surface. Tissues: Loss of elasticity, bone spurs, varicose veins, enamel weakness.',
      hi: 'चेहरा: आंखों के नीचे जालीदार झुर्रियां, हल्का कालापन/भूरापन, फटे होंठ। जीभ: फटी या दरारदार सतह। ऊतक: लचीलेपन में कमी, नसों का फूलना, दांतों के इनेमल की कमजोरी।',
      pa: 'ਚਿਹਰਾ: ਅੱਖਾਂ ਹੇਠ ਜਾਲੀਦਾਰ ਝੁਰੜੀਆਂ, ਫਟੇ ਬੁੱਲ੍ਹ। ਜੀਭ: ਤਰੇੜਾਂ ਵਾਲੀ ਸਤਹ। ਟਿਸ਼ੂ: ਲਚਕ ਦੀ ਕਮੀ, ਨਸਾਂ ਦਾ ਫੁੱਲਣਾ, ਦੰਦਾਂ ਦੀ ਕਮਜ਼ੋਰੀ।',
    },
    mentalEmotional: {
      en: 'Fear of financial loss, rigid thinking, stubbornness, or feeling unsupported when facing change. Supports emotional flexibility and grounded resilience.',
      hi: 'असुरक्षा या आर्थिक नुकसान का भय, जिद्दी स्वभाव और बदलाव स्वीकार करने में कठिनाई। यह मन में लचीलापन व स्थिरता लाता है।',
      pa: 'ਆਰਥਿਕ ਚਿੰਤਾ, ਜ਼ਿੱਦੀ ਸੁਭਾਅ ਅਤੇ ਬਦਲਾਅ ਤੋਂ ਡਰ। ਮਨ ਵਿੱਚ ਲਚਕ ਅਤੇ ਸਥਿਰਤਾ ਲਈ ਸਹਾਇਕ।',
    },
    educationLearning: {
      en: 'Helps learners who struggle with rigid memorization by encouraging steady mental adaptability and sustained focus on practical subjects.',
      hi: 'रटने में कठिनाई या मानसिक जकड़न वाले छात्रों में व्यावहारिक समझ और स्थिर एकाग्रता को बढ़ाता है।',
      pa: 'ਪੜ੍ਹਾਈ ਵਿੱਚ ਲਚਕਦਾਰ ਸਮਝ ਅਤੇ ਲਗਾਤਾਰ ਧਿਆਨ ਲਈ ਸਹਾਇਕ।',
    },
    relationshipsHarmony: {
      en: 'Softens defensive rigidity and helps build trusting, flexible bonds within family responsibilities.',
      hi: 'पारिवारिक जिम्मेदारियों के बीच कठोरता कम करके आपसी विश्वास और सहयोग बढ़ाता है।',
      pa: 'ਪਰਿਵਾਰਕ ਰਿਸ਼ਤਿਆਂ ਵਿੱਚ ਲਚਕ ਅਤੇ ਭਰੋਸਾ ਵਧਾਉਂਦਾ ਹੈ।',
    },
    cravingsAversions: {
      en: 'Often craves warm soups/broths and nourishing fats; sensitive to very cold dry drafts and hard-to-digest foods.',
      hi: 'गर्म सूप/तरल व हल्के स्निग्ध भोजन की इच्छा; ठंडी सूखी हवा से असुविधा।',
      pa: 'ਗਰਮ ਸੂਪ ਦੀ ਇੱਛਾ; ਠੰਢੀ ਸੁੱਕੀ ਹਵਾ ਨਾਲ ਤਕਲੀਫ਼।',
    },
    saltRelationships: {
      synergyIds: ['silicea', 'calc-phos'],
      followUpIds: ['kali-phos', 'nat-mur'],
      cautionNote: {
        en: 'Slow-acting tissue builder; combine thoughtfully with Silicea only for connective strength, spacing doses cleanly from strong coffee/mint.',
        hi: 'धीमे कार्य करने वाला संयोजी ऊतक लवण; सिलीशिया के साथ समझदारी से क्रमबद्ध उपयोग करें तथा कॉफी/पुदीना से १५ मिनट अंतर रखें।',
        pa: 'ਹੌਲੀ ਕੰਮ ਕਰਨ ਵਾਲਾ ਲੂਣ; ਸਿਲੀਸ਼ੀਆ ਨਾਲ ਸਹੀ ਅੰਤਰ ਤੇ ਵਰਤੋ ਅਤੇ ਕੌਫੀ/ਪੁਦੀਨੇ ਤੋਂ 15 ਮਿੰਟ ਦਾ ਫਰਕ ਰੱਖੋ।',
      },
      potencyCompare: {
        en: '6X for chronic structural elasticity (skin/veins/teeth); 12X for slow stubborn thickenings under practitioner advice.',
        hi: '6X पुरानी लचीलेपन की कमी (त्वचा/नस/दांत) हेतु; 12X कठोर गांठों या पुरानी जकड़न हेतु चिकित्सक की सलाह से।',
        pa: '6X ਆਮ ਲਚਕ ਲਈ; 12X ਪੁਰਾਣੀ ਸਖ਼ਤੀ ਲਈ ਮਾਹਿਰ ਦੀ ਸਲਾਹ ਨਾਲ।',
      },
      recommendedBCs: ['BC-17', 'BC-19', 'BC-20'],
    },
    timeSeasonsAges: {
      peakMonths: { en: 'April–May (Late Spring)', hi: 'अप्रैल–मई', pa: 'ਅਪ੍ਰੈਲ–ਮਈ' },
      season: { en: 'Cold, damp, changeable weather aggravates stiffness', hi: 'ठंडी नम और बदलती ऋतु में जकड़न बढ़े', pa: 'ਠੰਢੇ ਤੇ ਬਦਲਦੇ ਮੌਸਮ ਵਿੱਚ ਜਕੜਨ ਵਧੇ' },
      worstTime: { en: 'On first movement after rest; evening', hi: 'विश्राम के बाद पहली चाल पर; शाम को', pa: 'ਆਰਾਮ ਤੋਂ ਬਾਅਦ ਪਹਿਲੀ ਹਿੱਲਜੁਲ ਤੇ' },
      ageGuidance: {
        en: 'Child: enamel/posture support (dissolved); Adult: tendons/veins; Pregnancy: gentle skin/pelvic elasticity (doctor-approved); Senior: joint mobility & skin fissures.',
        hi: 'बालक: दांत व आसन; वयस्क: नस व लिगामेंट; गर्भावस्था: चिकित्सक की सलाह से त्वचा लचीलापन; वरिष्ठ: जोड़ व फटी एड़ियां।',
        pa: 'ਬੱਚੇ: ਦੰਦ; ਬਾਲਗ: ਨਸਾਂ; ਬਜ਼ੁਰਗ: ਜੋੜਾਂ ਦੀ ਲਚਕ ਤੇ ਫਟੀਆਂ ਅੱਡੀਆਂ।',
      },
    },
    ayurvedaElementsChakras: {
      element: { en: 'Earth (Prithvi)', hi: 'पृथ्वी तत्व', pa: 'ਧਰਤੀ ਤੱਤ' },
      dosha: { en: 'Balances Vata dryness & rigidity', hi: 'वात रूक्षता व कठोरता शांत करे', pa: 'ਵਾਤ ਸੁੱਕਾਪਨ ਸੰਤੁਲਿਤ ਕਰੇ' },
      dhatu: { en: 'Asthi (Bone) & Mamsa/Snayu (Ligaments)', hi: 'अस्थि व स्नायु धातु', pa: 'ਅਸਥੀ ਤੇ ਨਾੜਾਂ' },
      chakra: { en: 'Muladhara (Root Chakra)', hi: 'मूलाधार चक्र', pa: 'ਮੂਲਾਧਾਰ ਚੱਕਰ' },
      dinacharya: { en: 'Warm sesame oil self-massage (Abhyanga) and gentle joint stretching.', hi: 'गुनगुने तिल तेल की मालिश (अभ्यंग) व हल्का योग।', pa: 'ਕੋਸੇ ਤਿਲ ਤੇਲ ਦੀ ਮਾਲਿਸ਼ ਅਤੇ ਹਲਕੀ ਕਸਰਤ।' },
    },
    zodiacInfo: {
      signKey: 'pisces',
      signName: { en: 'Pisces (Meen)', hi: 'मीन राशि', pa: 'ਮੀਨ ਰਾਸ਼ੀ' },
      dateRange: 'Feb 19 – Mar 20',
      birthTrait: { en: 'Deeply empathetic and intuitive; needs structural grounding and elastic resilience.', hi: 'संवेदनशील व दयालु स्वभाव; शारीरिक-मानसिक स्थिरता व लचीलेपन की आवश्यकता।', pa: 'ਸੰਵੇਦਨਸ਼ੀਲ ਸੁਭਾਅ; ਮਜ਼ਬੂਤੀ ਅਤੇ ਲਚਕ ਦੀ ਲੋੜ।' },
    },
    labCorrelations: {
      en: 'Supports wellness study alongside Serum Calcium/Bone Density (DEXA) and vascular/uric-acid stiffness evaluations.',
      hi: 'कैल्शियम, बोन डेंसिटी (DEXA) व यूरिक एसिड से जुड़ी जकड़न रिपोर्ट के साथ सहायक अध्ययन।',
      pa: 'ਕੈਲਸ਼ੀਅਮ, ਬੋਨ ਡੈਂਸਿਟੀ ਅਤੇ ਯੂਰਿਕ ਐਸਿਡ ਰਿਪੋਰਟ ਨਾਲ ਸਹਾਇਕ ਅਧਿਐਨ।',
    },
  },
  'calc-phos': {
    saltId: 'calc-phos',
    physicalFacialTongue: {
      en: 'Face: Waxy, pale-white translucent tint on ears, nose wings, and forehead; thin/delicate build. Tongue: Pale, flabby, slightly white-coated. Tissues: Bones, teeth, blood cells, digestion/assimilation.',
      hi: 'चेहरा: कान, नाक व माथे पर मोम जैसी सफेद/फीकी चमक; दुबली संरचना। जीभ: फीकी व ढीली। ऊतक: हड्डी, दांत, रक्त निर्माण व पोषण अवशोषण।',
      pa: 'ਚਿਹਰਾ: ਕੰਨ ਤੇ ਨੱਕ ਕੋਲ ਮੋਮੀ ਚਿੱਟੀ ਰੰਗਤ। ਜੀਭ: ਫਿੱਕੀ ਤੇ ਢਿੱਲੀ। ਟਿਸ਼ੂ: ਹੱਡੀਆਂ, ਦੰਦ ਤੇ ਖੂਨ ਨਿਰਮਾਣ।',
    },
    mentalEmotional: {
      en: 'Restless dissatisfaction, homesickness, longing to travel, fatigue after grief or growth spurts. Restores quiet contentment and stamina.',
      hi: 'अशांति, बार-बार घर/स्थान बदलने की इच्छा, शोक या बढ़ने की उम्र में थकावट। मन में संतोष व ऊर्जा लाता है।',
      pa: 'ਬੇਚੈਨੀ, ਥਕਾਵਟ ਜਾਂ ਮਾਨਸਿਕ ਉਦਾਸੀ। ਮਨ ਵਿੱਚ ਸੰਤੋਸ਼ ਤੇ ਤਾਕਤ ਵਧਾਉਂਦਾ ਹੈ।',
    },
    educationLearning: {
      en: 'Classic growing-student tonic: aids memory retention, mental stamina during exams, and children who tire quickly from schoolwork or screen fatigue.',
      hi: 'बढ़ते बच्चों व छात्रों का प्रमुख टॉनिक: पढ़ाई में थकान, ध्यान भंग व परीक्षा समय की कमजोरी में सहायक।',
      pa: 'ਵਧ ਰਹੇ ਬੱਚਿਆਂ ਤੇ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਯਾਦਦਾਸ਼ਤ ਅਤੇ ਸਟੇਮਿਨਾ ਵਧਾਉਣ ਵਿੱਚ ਸਹਾਇਕ।',
    },
    relationshipsHarmony: {
      en: 'Helps restore warmth when emotional depletion or constant caregiving makes someone feel drained and restless.',
      hi: 'थकान या भावनात्मक खिंचाव के समय पारिवारिक संबंधों में नई ऊर्जा और धैर्य भरता है।',
      pa: 'ਭਾਵਨਾਤਮਕ ਥਕਾਵਟ ਵਿੱਚ ਪਰਿਵਾਰਕ ਸਾਂਝ ਤੇ ਸਬਰ ਵਧਾਉਂਦਾ ਹੈ।',
    },
    cravingsAversions: {
      en: 'Craves salty, smoked, or savory foods; children may have poor appetite for milk or get stomach aches after cold fruit/juices.',
      hi: 'नमकीन व चटपटे भोजन की इच्छा; कुछ बच्चों को दूध से अरुचि या ठंडे फलों के बाद पेट दर्द।',
      pa: 'ਨਮਕੀਨ ਚੀਜ਼ਾਂ ਦੀ ਇੱਛਾ; ਠੰਢੇ ਫਲਾਂ ਜਾਂ ਦੁੱਧ ਤੋਂ ਬਾਅਦ ਪੇਟ ਦਰਦ।',
    },
    saltRelationships: {
      synergyIds: ['ferr-phos', 'kali-phos'],
      followUpIds: ['calc-fluor', 'nat-mur'],
      cautionNote: {
        en: 'Foundational nutritive salt—pairs smoothly with Ferrum Phos for iron/calcium recovery. Do not substitute prescribed Vitamin D/calcium therapy.',
        hi: 'पोषण का आधारभूत लवण—फेरम फॉस के साथ बेहतरीन जोड़ी। डॉक्टर द्वारा दिए विटामिन-D या कैल्शियम का विकल्प नहीं है।',
        pa: 'ਪੋਸ਼ਣ ਦਾ ਮੁੱਖ ਲੂਣ—ਫੇਰਮ ਫ਼ਾਸ ਨਾਲ ਵਧੀਆ ਮੇਲ। ਡਾਕਟਰੀ ਵਿਟਾਮਿਨ-D ਦਾ ਬਦਲ ਨਹੀਂ।',
      },
      potencyCompare: {
        en: '6X for growth, teething, recovery & daily nutrition; 12X for deep constitutional debility under guidance.',
        hi: '6X बाल विकास, दांत निकलने व कमजोरी से उबरने हेतु; 12X गहरी संवैधानिक थकान हेतु।',
        pa: '6X ਬਾਲ ਵਿਕਾਸ ਤੇ ਰਿਕਵਰੀ ਲਈ; 12X ਡੂੰਘੀ ਕਮਜ਼ੋਰੀ ਲਈ।',
      },
      recommendedBCs: ['BC-1', 'BC-21', 'BC-28'],
    },
    timeSeasonsAges: {
      peakMonths: { en: 'March–April (Spring Renewal)', hi: 'मार्च–अप्रैल (वसंत)', pa: 'ਮਾਰਚ–ਅਪ੍ਰੈਲ' },
      season: { en: 'Melting snow, damp cold spring winds aggravate', hi: 'ठंडी नम हवाओं व मौसम बदलने पर बढ़े', pa: 'ਠੰਢੀਆਂ ਨਮ ਹਵਾਵਾਂ ਵਿੱਚ ਵਧੇ' },
      worstTime: { en: 'Nighttime growing pains & morning fatigue', hi: 'रात में बढ़ने का दर्द व सुबह सुस्ती', pa: 'ਰਾਤ ਦਾ ਦਰਦ ਤੇ ਸਵੇਰ ਦੀ ਥਕਾਵਟ' },
      ageGuidance: {
        en: 'Infant/Child: teething & growth (dissolved in warm water!); Student: focus; Pregnancy: nutritional companion (OB-approved); Senior: bone strength.',
        hi: 'शिशु/बालक: दांत व विकास (पानी में घोलकर); छात्र: ऊर्जा; गर्भावस्था: डॉक्टर से पूछकर; वरिष्ठ: अस्थि पोषण।',
        pa: 'ਬੱਚੇ: ਦੰਦ ਤੇ ਵਾਧਾ (ਪਾਣੀ ਚ ਘੋਲ ਕੇ); ਵਿਦਿਆਰਥੀ: ਤਾਕਤ; ਬਜ਼ੁਰਗ: ਹੱਡੀਆਂ।'
      },
    },
    ayurvedaElementsChakras: {
      element: { en: 'Earth + Water', hi: 'पृथ्वी व जल तत्व', pa: 'ਧਰਤੀ ਤੇ ਪਾਣੀ' },
      dosha: { en: 'Nourishes depleted Vata & builds Ojas', hi: 'क्षीण वात को पुष्ट करे व ओज बढ़ाए', pa: 'ਵਾਤ ਨੂੰ ਪੁਸ਼ਟ ਕਰੇ ਤੇ ਓਜ ਵਧਾਏ' },
      dhatu: { en: 'Asthi (Bone), Majja (Marrow) & Rasa', hi: 'अस्थि, मज्जा व रस धातु', pa: 'ਅਸਥੀ ਤੇ ਰਸ ਧਾਤੂ' },
      chakra: { en: 'Svadhisthana & Muladhara', hi: 'स्वाधिष्ठान व मूलाधार चक्र', pa: 'ਸਵਾਧਿਸ਼ਠਾਨ ਤੇ ਮੂਲਾਧਾਰ' },
      dinacharya: { en: 'Safe morning sunlight, warm freshly cooked meals, soaked almonds & sesame.', hi: 'हल्की सुबह की धूप, ताजा गर्म भोजन, भीगे बादाम व तिल।', pa: 'ਸਵੇਰ ਦੀ ਧੁੱਪ, ਤਾਜ਼ਾ ਗਰਮ ਖਾਣਾ, ਭਿੱਜੇ ਬਦਾਮ ਤੇ ਤਿਲ।' },
    },
    zodiacInfo: {
      signKey: 'capricorn',
      signName: { en: 'Capricorn (Makar)', hi: 'मकर राशि', pa: 'ਮਕਰ ਰਾਸ਼ੀ' },
      dateRange: 'Dec 22 – Jan 19',
      birthTrait: { en: 'Ambitious, enduring builder; benefits from steady bone & nutritional replenishment.', hi: 'मेहनती व धैर्यवान व्यक्तित्व; हड्डी व पोषण संतुलन विशेष रूप से हितकर।', pa: 'ਮਿਹਨਤੀ ਤੇ ਟਿਕਾਊ ਸੁਭਾਅ; ਹੱਡੀਆਂ ਤੇ ਪੋਸ਼ਣ ਸੰਤੁਲਨ ਲਾਭਕਾਰੀ।' },
    },
    labCorrelations: {
      en: 'Classical wellness partner when reviewing Serum Calcium, Vitamin D (25-OH), Hemoglobin, and Alkaline Phosphatase.',
      hi: 'कैल्शियम, विटामिन-D, हीमोग्लोबिन व हड्डी स्वास्थ्य रिपोर्ट के साथ सहायक अध्ययन।',
      pa: 'ਕੈਲਸ਼ੀਅਮ, ਵਿਟਾਮਿਨ-D ਅਤੇ ਹੀਮੋਗਲੋਬਿਨ ਰਿਪੋਰਟ ਨਾਲ ਸਹਾਇਕ ਅਧਿਐਨ।',
    },
  },
  'calc-sulph': {
    saltId: 'calc-sulph',
    physicalFacialTongue: {
      en: 'Face: Alabaster/pale-yellowish dull tint, acne/pimples with yellow pus, age spots. Tongue: Clay-colored or yellowish-white thick coating at base. Tissues: Skin & blood purification.',
      hi: 'चेहरा: हल्का पीला-सफेद रंग, मवाद/पीले मुंहासे, दाग। जीभ: मिट्टी या पीले रंग का लेप। ऊतक: त्वचा व रक्त शुद्धि।',
      pa: 'ਚਿਹਰਾ: ਹਲਕਾ ਪੀਲਾਪਨ, ਪੀਲੀ ਪਸ ਵਾਲੇ ਫਿਨਸੀਆਂ। ਜੀਭ: ਮਿੱਟੀ ਵਰਗਾ ਪੀਲਾ ਲੇਪ।',
    },
    mentalEmotional: {
      en: 'Feeling unappreciated, brooding irritability, stubborn resentment, or wanting constant affirmation. Supports clearing old emotional baggage.',
      hi: 'उपेक्षा की भावना, चिड़चिड़ापन व पुराने क्रोध को मन में दबाना। भावनात्मक स्वच्छता व सहजता लाता है।',
      pa: 'ਅਣਗੌਲੇ ਮਹਿਸੂਸ ਕਰਨਾ ਜਾਂ ਚਿੜਚਿੜਾਪਨ। ਮਨ ਦੀ ਸਫਾਈ ਤੇ ਸਹਿਜਤਾ ਲਈ ਸਹਾਇਕ।',
    },
    educationLearning: {
      en: 'Helps restore clear enthusiasm when lingering fatigue or sluggish health slows creative expression.',
      hi: 'सुस्ती या पुरानी थकान के कारण रचनात्मक पढ़ाई में कमी आने पर उत्साह लौटाता है।',
      pa: 'ਸੁਸਤੀ ਦੂਰ ਕਰਕੇ ਪੜ੍ਹਾਈ ਵਿੱਚ ਰਚਨਾਤਮਕ ਉਤਸ਼ਾਹ ਵਧਾਉਂਦਾ ਹੈ।',
    },
    relationshipsHarmony: {
      en: 'Encourages open, calm communication instead of silent resentment or sudden frustration.',
      hi: 'मनमुटाव व दबाई नाराजगी के स्थान पर शांत व स्पष्ट संवाद को बढ़ावा देता है।',
      pa: 'ਨਾਰਾਜ਼ਗੀ ਘਟਾ ਕੇ ਸ਼ਾਂਤ ਤੇ ਸਾਫ਼ ਗੱਲਬਾਤ ਵਧਾਉਂਦਾ ਹੈ।',
    },
    cravingsAversions: {
      en: 'May crave sweets, green sour fruits, or spicy-rich foods; worse from heavy oily meals and damp warmth.',
      hi: 'मीठे व खट्टे फलों की इच्छा; अधिक तले-भुने व गर्म नम वातावरण से त्वचा समस्या बढ़े।',
      pa: 'ਮਿੱਠੇ ਤੇ ਖੱਟੇ ਫਲਾਂ ਦੀ ਇੱਛਾ; ਤਲੇ ਖਾਣੇ ਨਾਲ ਸਮੱਸਿਆ ਵਧੇ।',
    },
    saltRelationships: {
      synergyIds: ['silicea', 'kali-sulph'],
      followUpIds: ['nat-mur', 'calc-phos'],
      cautionNote: {
        en: 'For open draining eruptions only after pus has an exit. Seek immediate medical care for spreading redness, red streaks, or high fever (cellulitis/abscess).',
        hi: 'फैलती लाली, तेज़ बुखार या गंभीर फोड़े-फुंसी में तुरंत डॉक्टर से इलाज कराएं—स्व-चिकित्सा न करें।',
        pa: 'ਫੈਲਦੀ ਲਾਲੀ, ਤੇਜ਼ ਬੁਖਾਰ ਜਾਂ ਗੰਭੀਰ ਫੋੜੇ ਵਿੱਚ ਤੁਰੰਤ ਡਾਕਟਰ ਕੋਲ ਜਾਓ।',
      },
      potencyCompare: {
        en: '6X for sluggish skin clearing & acne; 12X for deeper recurrent suppurations under guidance.',
        hi: '6X मुंहासे व त्वचा शुद्धि हेतु; 12X बार-बार होने वाली त्वचा समस्याओं हेतु।',
        pa: '6X ਚਮੜੀ ਸਫਾਈ ਤੇ ਫਿਨਸੀਆਂ ਲਈ; 12X ਪੁਰਾਣੀਆਂ ਸਮੱਸਿਆਵਾਂ ਲਈ।',
      },
      recommendedBCs: ['BC-20'],
    },
    timeSeasonsAges: {
      peakMonths: { en: 'September–October (Early Autumn)', hi: 'सितंबर–अक्टूबर', pa: 'ਸਤੰਬਰ–ਅਕਤੂਬਰ' },
      season: { en: 'Humid warmth aggravates skin breakouts', hi: 'उमस भरी गर्मी में त्वचा दाने बढ़ें', pa: 'ਉਮਸ ਵਾਲੀ ਗਰਮੀ ਵਿੱਚ ਦਾਣੇ ਵਧਣ' },
      worstTime: { en: 'Warm rooms, wet weather, evening', hi: 'गर्म कमरा, सीलन व शाम को', pa: 'ਗਰਮ ਕਮਰਾ, ਨਮੀ ਤੇ ਸ਼ਾਮ ਨੂੰ' },
      ageGuidance: {
        en: 'Teen/Adult: acne & oily congestion; Child: slow-healing minor scrapes (external hygiene essential); Senior: gentle tissue clearance.',
        hi: 'किशोर/वयस्क: मुंहासे व त्वचा शुद्धि; बालक: धीमे भरने वाले छोटे घाव (स्वच्छता आवश्यक); वरिष्ठ: कोमल ऊतक शुद्धि।',
        pa: 'ਕਿਸ਼ੋਰ/ਬਾਲਗ: ਫਿਨਸੀਆਂ; ਬੱਚੇ: ਸਾਫ਼-ਸਫਾਈ ਨਾਲ; ਬਜ਼ੁਰਗ: ਟਿਸ਼ੂ ਸ਼ੁੱਧੀ।'
      },
    },
    ayurvedaElementsChakras: {
      element: { en: 'Fire + Water (Rakta Shodhana)', hi: 'अग्नि व जल (रक्त शुद्धि)', pa: 'ਅੱਗ ਤੇ ਪਾਣੀ' },
      dosha: { en: 'Clears aggravated Pitta-Kapha toxins', hi: 'पित्त-कफ आम की शुद्धि', pa: 'ਪਿੱਤ-ਕਫ ਦੀ ਸਫਾਈ' },
      dhatu: { en: 'Rakta (Blood) & Tvak (Skin)', hi: 'रक्त व त्वचा धातु', pa: 'ਰਕਤ ਤੇ ਚਮੜੀ' },
      chakra: { en: 'Manipura (Solar Plexus)', hi: 'मणिपुर चक्र', pa: 'ਮਣੀਪੁਰ ਚੱਕਰ' },
      dinacharya: { en: 'Fresh neem/tulsi hygiene, light bitter greens, adequate warm water.', hi: 'हल्की कड़वी हरी सब्जियां, स्वच्छता व पर्याप्त जल।', pa: 'ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ, ਸਾਫ਼-ਸਫਾਈ ਤੇ ਪਾਣੀ।' },
    },
    zodiacInfo: {
      signKey: 'scorpio',
      signName: { en: 'Scorpio (Vrishchik)', hi: 'वृश्चिक राशि', pa: 'ਵ੍ਰਿਸ਼ਚਿਕ ਰਾਸ਼ੀ' },
      dateRange: 'Oct 23 – Nov 21',
      birthTrait: { en: 'Intense, transformative spirit; benefits from physical & emotional purification.', hi: 'गहरा व रूपांतरणकारी स्वभाव; शरीर व मन की स्वच्छता हितकर।', pa: 'ਡੂੰਘਾ ਸੁਭਾਅ; ਸਰੀਰ ਤੇ ਮਨ ਦੀ ਸਫਾਈ ਲਾਭਕਾਰੀ।' },
    },
    labCorrelations: {
      en: 'Wellness study alongside CBC/WBC elevation, ESR/CRP inflammatory markers (always treat active infections medically!).',
      hi: 'ESR/CRP व WBC रिपोर्ट के साथ केवल पूरक संदर्भ—सक्रिय संक्रमण का इलाज डॉक्टर से ही कराएं।',
      pa: 'ESR/CRP ਤੇ WBC ਨਾਲ ਸਹਾਇਕ ਜਾਣਕਾਰੀ—ਇਨਫੈਕਸ਼ਨ ਦਾ ਇਲਾਜ ਡਾਕਟਰ ਤੋਂ ਹੀ ਕਰਵਾਓ।',
    },
  },
  'ferr-phos': {
    saltId: 'ferr-phos',
    physicalFacialTongue: {
      en: 'Face: Red flush on cheeks/ears, dark reddish-blue shadows at inner corner of eyes. Tongue: Clean, bright red, dry/warm. Tissues: First stage of inflammation, oxygen transport, iron utilization.',
      hi: 'चेहरा: गाल/कानों पर लाली, आंखों के भीतरी कोने पर लालिमा-नीली छाया। जीभ: साफ, चमकीली लाल व सूखी। ऊतक: प्रथम अवस्था की सूजन व ऑक्सीजन परिवहन।',
      pa: 'ਚਿਹਰਾ: ਗੱਲ੍ਹਾਂ ਤੇ ਲਾਲੀ, ਅੱਖਾਂ ਦੇ ਕੋਨੇ ਤੇ ਗੂੜ੍ਹੀ ਛਾਂ। ਜੀਭ: ਸਾਫ਼ ਚਮਕਦਾਰ ਲਾਲ।',
    },
    mentalEmotional: {
      en: 'Easily flushed, lively yet quickly fatigued; mild impatience or restlessness at the start of stress or illness.',
      hi: 'शीघ्र उत्साहित पर जल्दी थक जाने वाला स्वभाव; बीमारी या तनाव की शुरुआत में हल्की बेचैनी।',
      pa: 'ਛੇਤੀ ਉਤਸ਼ਾਹਿਤ ਪਰ ਜਲਦੀ ਥੱਕਣਾ; ਸ਼ੁਰੂਆਤੀ ਬੇਚੈਨੀ।',
    },
    educationLearning: {
      en: 'Supports mental alertness and healthy oxygenation for students facing afternoon sluggishness, eye strain, or frequent colds.',
      hi: 'दोपहर में सुस्ती, आंखों की थकान व बार-बार सर्दी वाले छात्रों में सतर्कता व ऑक्सीजन ऊर्जा बढ़ाए।',
      pa: 'ਦੁਪਹਿਰ ਦੀ ਸੁਸਤੀ ਤੇ ਅੱਖਾਂ ਦੀ ਥਕਾਵਟ ਵਿੱਚ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਸਹਾਇਕ।',
    },
    relationshipsHarmony: {
      en: 'Promotes steady warmth and calmer reactions when acute stress sparks sudden irritability.',
      hi: 'तनाव के शुरुआती क्षणों में आवेश कम करके शांत और सहयोगी व्यवहार बनाए रखता है।',
      pa: 'ਤਣਾਅ ਵਿੱਚ ਗੁੱਸਾ ਘਟਾ ਕੇ ਸ਼ਾਂਤ ਵਿਵਹਾਰ ਵਧਾਉਂਦਾ ਹੈ।',
    },
    cravingsAversions: {
      en: 'Thirst for cool water; may feel tired after coffee/strong tea (which reduces iron absorption).',
      hi: 'ठंडे पानी की प्यास; अधिक चाय-कॉफी (जो आयरन अवशोषण घटाती है) से थकान बढ़ सकती है।',
      pa: 'ਠੰਢੇ ਪਾਣੀ ਦੀ ਪਿਆਸ; ਜ਼ਿਆਦਾ ਚਾਹ-ਕੌਫੀ ਨਾਲ ਆਇਰਨ ਘਟਦਾ ਹੈ।',
    },
    saltRelationships: {
      synergyIds: ['kali-mur', 'calc-phos'],
      followUpIds: ['kali-sulph', 'kali-phos'],
      cautionNote: {
        en: 'First-aid salt for mild, early redness/heat. Fever >104°F, stiff neck, chest pain, or bleeding ALWAYS requires immediate emergency medical care.',
        hi: 'हल्की शुरुआती सूजन/लाली का प्रथम सहायक। १०४°F से अधिक बुखार, सीने में दर्द या रक्तस्राव में तुरंत अस्पताल जाएं।',
        pa: 'ਹਲਕੀ ਸ਼ੁਰੂਆਤੀ ਸੋਜ ਲਈ। 104°F ਤੋਂ ਵੱਧ ਬੁਖਾਰ ਜਾਂ ਖੂਨ ਵਗਣ ਤੇ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ।',
      },
      potencyCompare: {
        en: '6X for gentle daily oxygen & iron support; 3X/6X more frequent spacing at acute mild onset (under guidance).',
        hi: '6X दैनिक ऊर्जा व आयरन संतुलन हेतु; शुरुआती हल्की तकलीफ में 3X/6X चिकित्सक की सलाह से।',
        pa: '6X ਰੋਜ਼ਾਨਾ ਊਰਜਾ ਤੇ ਆਇਰਨ ਲਈ; ਸ਼ੁਰੂਆਤੀ ਪੜਾਅ ਲਈ 3X/6X।',
      },
      recommendedBCs: ['BC-1', 'BC-10', 'BC-11'],
    },
    timeSeasonsAges: {
      peakMonths: { en: 'March–April & August–September', hi: 'मार्च–अप्रैल व अगस्त–सितंबर', pa: 'ਮਾਰਚ–ਅਪ੍ਰੈਲ ਤੇ ਅਗਸਤ–ਸਤੰਬਰ' },
      season: { en: 'Sudden weather shifts & drafts trigger acute symptoms', hi: 'अचानक मौसम परिवर्तन व ठंडी हवा में बढ़े', pa: 'ਮੌਸਮ ਬਦਲਣ ਤੇ ਵਧੇ' },
      worstTime: { en: '4 AM – 6 AM; exertion & heat', hi: 'प्रातः ४–६ बजे; अधिक परिश्रम व गर्मी', pa: 'ਸਵੇਰੇ 4–6 ਵਜੇ; ਗਰਮੀ ਤੇ ਮਿਹਨਤ' },
      ageGuidance: {
        en: 'Infant/Child: mild teething heat/bumps (dissolved); Adult: fatigue/early cold; Pregnancy: iron-friendly wellness aid (never skip prenatal iron!); Senior: circulation.',
        hi: 'बालक: हल्का ताप/चोट (घोलकर); वयस्क: थकान/शुरुआती सर्दी; गर्भावस्था: चिकित्सक की आयरन गोली के साथ पूरक।',
        pa: 'ਬੱਚੇ: ਪਾਣੀ ਚ ਘੋਲ ਕੇ; ਬਾਲਗ: ਥਕਾਵਟ; ਗਰਭਵਤੀ: ਡਾਕਟਰ ਦੀ ਆਇਰਨ ਗੋਲੀ ਨਾਲ ਹੀ।'
      },
    },
    ayurvedaElementsChakras: {
      element: { en: 'Fire (Agni) & Air (Prana)', hi: 'अग्नि व प्राण वायु', pa: 'ਅੱਗ ਤੇ ਪ੍ਰਾਣ ਵਾਯੂ' },
      dosha: { en: 'Calms acute Pitta inflammation', hi: 'तीव्र पित्त सूजन शांत करे', pa: 'ਪਿੱਤ ਸੋਜ ਸ਼ਾਂਤ ਕਰੇ' },
      dhatu: { en: 'Rakta (Blood/Hemoglobin)', hi: 'रक्त धातु', pa: 'ਰਕਤ ਧਾਤੂ' },
      chakra: { en: 'Anahata (Heart/Circulation)', hi: 'अनाहत चक्र', pa: 'ਅਨਾਹਤ ਚੱਕਰ' },
      dinacharya: { en: 'Iron-rich greens + citrus Vitamin C, avoid tea within 1 hr of meals.', hi: 'आयरन युक्त आहार + नींबू/आंवला; खाने के १ घंटे बाद चाय लें।', pa: 'ਪਾਲਕ/ਦਾਲਾਂ + ਵਿਟਾਮਿਨ-C; ਖਾਣੇ ਨਾਲ ਚਾਹ ਨਾ ਪੀਓ।' },
    },
    zodiacInfo: {
      signKey: 'aries',
      signName: { en: 'Aries (Mesh)', hi: 'मेष राशि', pa: 'ਮੇਸ਼ ਰਾਸ਼ੀ' },
      dateRange: 'Mar 21 – Apr 19',
      birthTrait: { en: 'Dynamic, pioneering energy; benefits from balanced heat and iron oxygenation.', hi: 'ऊर्जावान व साहसी स्वभाव; ताप व ऑक्सीजन संतुलन अत्यंत उपयोगी।', pa: 'ਊਰਜਾਵਾਨ ਸੁਭਾਅ; ਆਕਸੀਜਨ ਤੇ ਤਾਪ ਸੰਤੁਲਨ ਲਾਭਕਾਰੀ।' },
    },
    labCorrelations: {
      en: 'Key educational companion alongside CBC (Hemoglobin, RBC, Ferritin), WBC early rise, and mild ESR/CRP markers.',
      hi: 'CBC (हीमोग्लोबिन, RBC, फेरिटिन) व शुरुआती ESR/CRP रिपोर्ट के साथ मुख्य पूरक अध्ययन।',
      pa: 'CBC (ਹੀਮੋਗਲੋਬਿਨ, ਫੇਰੀਟਿਨ) ਤੇ ESR/CRP ਨਾਲ ਸਹਾਇਕ ਅਧਿਐਨ।',
    },
  },
  'kali-mur': {
    saltId: 'kali-mur',
    physicalFacialTongue: {
      en: 'Face: Milky-white/bluish-white sheen on upper eyelids, around mouth, or whole face. Tongue: Thick white/greyish-white coating. Tissues: Second-stage inflammation, fibrin, glands, respiratory mucus.',
      hi: 'चेहरा: ऊपरी पलकों व मुख के आसपास दूधिया-सफेद चमक। जीभ: गाढ़ी सफेद/मटमैली परत। ऊतक: दूसरे चरण की सूजन, ग्रंथियां व गाढ़ा सफेद बलगम।',
      pa: 'ਚਿਹਰਾ: ਪਲਕਾਂ ਤੇ ਮੂੰਹ ਕੋਲ ਦੁੱਧ ਵਰਗੀ ਚਿੱਟੀ ਚਮਕ। ਜੀਭ: ਗਾੜ੍ਹੀ ਚਿੱਟੀ ਪਰਤ।',
    },
    mentalEmotional: {
      en: 'Feels weighed down, sluggish, or mentally congested during long recovery periods; supports lightness and steady recovery.',
      hi: 'लंबे समय की थकान या अस्वस्थता में मन का भारीपन व सुस्ती दूर करने में सहायक।',
      pa: 'ਮਾਨਸਿਕ ਭਾਰੀਪਨ ਤੇ ਸੁਸਤੀ ਦੂਰ ਕਰਨ ਵਿੱਚ ਸਹਾਇਕ।',
    },
    educationLearning: {
      en: 'Helpful when sinus heaviness or stuffy ears make reading and classroom listening difficult.',
      hi: 'साइनस या कान बंद होने के भारीपन में पढ़ाई व सुनने की एकाग्रता को बेहतर बनाए रखने में सहायक।',
      pa: 'ਸਾਈਨਸ ਜਾਂ ਭਾਰੇ ਸਿਰ ਵਿੱਚ ਪੜ੍ਹਾਈ ਦਾ ਧਿਆਨ ਬਣਾਈ ਰੱਖਣ ਵਿੱਚ ਸਹਾਇਕ।',
    },
    relationshipsHarmony: {
      en: 'Supports patience during slow healing stages when families need calm care routines.',
      hi: 'बीमारी से उबरने के चरण में धैर्य और संतुलित दिनचर्या को सहारा देता है।',
      pa: 'ਸਿਹਤ ਸੁਧਾਰ ਵੇਲੇ ਸਬਰ ਤੇ ਸ਼ਾਂਤੀ ਬਣਾਈ ਰੱਖਦਾ ਹੈ।',
    },
    cravingsAversions: {
      en: 'Digestion aggravated by rich, fatty, creamy foods, heavy pastry, or cold milk drinks.',
      hi: 'अधिक घी-तेल, तले भोजन, भारी मिठाई व ठंडे दूध से अपच व कफ बढ़ता है।',
      pa: 'ਤਲੇ, ਭਾਰੀ ਤੇ ਠੰਢੇ ਦੁੱਧ ਵਾਲੇ ਭੋਜਨ ਨਾਲ ਬਲਗਮ ਵਧਦਾ ਹੈ।',
    },
    saltRelationships: {
      synergyIds: ['ferr-phos', 'nat-mur'],
      followUpIds: ['kali-sulph', 'calc-sulph'],
      cautionNote: {
        en: 'Always follow Ferrum Phos in second-stage thick white congestion. Seek urgent care for breathing trouble, swollen throat, or persistent high fever.',
        hi: 'सांस फूलना, गले में अत्यधिक सूजन या लगातार तेज़ बुखार में तुरंत अस्पताल जाएं।',
        pa: 'ਸਾਹ ਲੈਣ ਵਿੱਚ ਤਕਲੀਫ਼ ਜਾਂ ਗਲੇ ਦੀ ਭਾਰੀ ਸੋਜ ਵਿੱਚ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ।',
      },
      potencyCompare: {
        en: '6X for white mucus/tonsils/glands; 12X for lingering glandular thickenings.',
        hi: '6X सफेद कफ, टॉन्सिल व सूजन हेतु; 12X पुरानी ग्रंथि कठोरता हेतु।',
        pa: '6X ਚਿੱਟੇ ਬਲਗਮ ਤੇ ਟੌਨਸਿਲ ਲਈ; 12X ਪੁਰਾਣੀ ਸੋਜ ਲਈ।',
      },
      recommendedBCs: ['BC-5', 'BC-6', 'BC-10'],
    },
    timeSeasonsAges: {
      peakMonths: { en: 'May–June (Transition into Summer)', hi: 'मई–जून', pa: 'ਮਈ–ਜੂਨ' },
      season: { en: 'Damp cold changes causing sinus & ear congestion', hi: 'बदलते नम मौसम में कफ/साइनस बढ़े', pa: 'ਬਦਲਦੇ ਨਮ ਮੌਸਮ ਵਿੱਚ ਬਲਗਮ ਵਧੇ' },
      worstTime: { en: 'Motion, rich fatty meals, damp evenings', hi: 'भारी भोजन के बाद व नम शाम को', pa: 'ਭਾਰੀ ਖਾਣੇ ਤੋਂ ਬਾਅਦ ਤੇ ਸ਼ਾਮ ਨੂੰ' },
      ageGuidance: {
        en: 'Child: mild earache/stuffy nose (dissolved); Adult: white-coated throat/sinus; Senior: sluggish bronchial clearance.',
        hi: 'बालक: बंद नाक/कान (पानी में घोलकर); वयस्क: साइनस व सफेद कफ; वरिष्ठ: श्वसन शुद्धि।',
        pa: 'ਬੱਚੇ: ਬੰਦ ਨੱਕ/ਕੰਨ; ਬਾਲਗ: ਸਾਈਨਸ; ਬਜ਼ੁਰਗ: ਸਾਹ ਦੀ ਸਫਾਈ।'
      },
    },
    ayurvedaElementsChakras: {
      element: { en: 'Water + Earth (Kapha Balancing)', hi: 'जल व पृथ्वी (कफ संतुलन)', pa: 'ਪਾਣੀ ਤੇ ਧਰਤੀ' },
      dosha: { en: 'Directly pacifies thick Kapha congestion', hi: 'गाढ़े कफ व आम को संतुलित करे', pa: 'ਗਾੜ੍ਹੇ ਕਫ ਨੂੰ ਸੰਤੁਲਿਤ ਕਰੇ' },
      dhatu: { en: 'Rasa & Meda (Lymphatic/Glandular)', hi: 'रस व लसीका तंत्र', pa: 'ਰਸ ਤੇ ਲਸੀਕਾ' },
      chakra: { en: 'Vishuddha (Throat Chakra)', hi: 'विशुद्ध चक्र (कंठ)', pa: 'ਵਿਸ਼ੁੱਧ ਚੱਕਰ' },
      dinacharya: { en: 'Warm salt-water gargles, ginger/tulsi herbal tea, light warm dinners.', hi: 'गुनगुने नमक पानी के गरारे, अदरक-तुलसी काढ़ा व हल्का रात्रि भोजन।', pa: 'ਕੋਸੇ ਨਮਕ ਪਾਣੀ ਦੇ ਗਰਾਰੇ, ਅਦਰਕ-ਤੁਲਸੀ ਚਾਹ।' },
    },
    zodiacInfo: {
      signKey: 'gemini',
      signName: { en: 'Gemini (Mithun)', hi: 'मिथुन राशि', pa: 'ਮਿਥੁਨ ਰਾਸ਼ੀ' },
      dateRange: 'May 21 – Jun 20',
      birthTrait: { en: 'Expressive communicator; supports clear lungs, throat, and light vitality.', hi: 'संवादशील व सक्रिय बुद्धि; श्वसन व कंठ स्वास्थ्य हितकर।', pa: 'ਚੁਸਤ ਬੁੱਧੀ; ਫੇਫੜਿਆਂ ਤੇ ਗਲੇ ਦੀ ਸਿਹਤ ਲਾਭਕਾਰੀ।' },
    },
    labCorrelations: {
      en: 'Supportive educational reference alongside WBC/CRP recovery trends and liver/lipid sluggishness.',
      hi: 'WBC/CRP व पाचन/कफ रिपोर्ट के साथ सहायक संदर्भ।',
      pa: 'WBC/CRP ਅਤੇ ਪਾਚਨ ਰਿਪੋਰਟ ਨਾਲ ਸਹਾਇਕ ਜਾਣਕਾਰੀ।',
    },
  },
  'kali-phos': {
    saltId: 'kali-phos',
    physicalFacialTongue: {
      en: 'Face: Ashy-greyish tired tint around mouth, chin, and temples; sunken fatigued eyes. Tongue: Dry brownish-mustard coating in morning. Tissues: Brain, nerves, memory, sleep & mental vitality.',
      hi: 'चेहरा: ठोड़ी व कनपटियों के पास राख जैसा थका हुआ रंग, आंखों में थकान। जीभ: सुबह भूरा-सरसों जैसा सूखा लेप। ऊतक: मस्तिष्क, नसें, स्मृति व नींद।',
      pa: 'ਚਿਹਰਾ: ਠੋਡੀ ਤੇ ਕਨਪਟੀ ਕੋਲ ਫਿੱਕਾ ਥੱਕਿਆ ਰੰਗ। ਜੀਭ: ਸਵੇਰੇ ਭੂਰਾ ਸੁੱਕਾ ਲੇਪ।',
    },
    mentalEmotional: {
      en: 'Overwhelm, exam anxiety, irritability from exhaustion, insomnia, nervousness, or gentle melancholy. Classic "nerve nutrient" for calm resilience.',
      hi: 'मानसिक थकान, परीक्षा चिंता, चिड़चिड़ापन, अनिद्रा व घबराहट। डॉ. शूस्लर का प्रमुख "स्नायु-पोषक" लवण।',
      pa: 'ਚਿੰਤਾ, ਪ੍ਰੀਖਿਆ ਤਣਾਅ, ਚਿੜਚਿੜਾਪਨ, ਨੀਂਦ ਦੀ ਕਮੀ ਤੇ ਨਸਾਂ ਦੀ ਥਕਾਵਟ।',
    },
    educationLearning: {
      en: 'Top student & scholar salt: supports memory recall, calm exam performance, focus under pressure, and recovery from brain fog.',
      hi: 'छात्रों व विद्वानों हेतु सर्वोत्तम संदर्भ: स्मरण शक्ति, शांत एकाग्रता व पढ़ाई की मानसिक थकान से उबरने में सहायक।',
      pa: 'ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਯਾਦਦਾਸ਼ਤ, ਧਿਆਨ ਅਤੇ ਪ੍ਰੀਖਿਆ ਦੇ ਡਰ ਵਿੱਚ ਸਭ ਤੋਂ ਸਹਾਇਕ।',
    },
    relationshipsHarmony: {
      en: 'Helps soothe snappy fatigue-driven arguments and restores gentle patience with loved ones.',
      hi: 'थकान के कारण होने वाले चिड़चिड़ेपन को शांत कर आपसी प्रेम और धैर्य लौटाता है।',
      pa: 'ਥਕਾਵਟ ਕਾਰਨ ਹੋਣ ਵਾਲੀ ਚਿੜਚਿੜਾਹਟ ਘਟਾ ਕੇ ਸਬਰ ਵਧਾਉਂਦਾ ਹੈ।',
    },
    cravingsAversions: {
      en: 'Often leans on caffeine/sweets when exhausted; nervous stomach worsens with skipped meals or heavy stress.',
      hi: 'थकान में अधिक चाय-कॉफी या मीठे की चाह; तनाव व भोजन छोड़ने से पेट गड़बड़।',
      pa: 'ਥਕਾਵਟ ਵਿੱਚ ਚਾਹ-ਕੌਫੀ ਜਾਂ ਮਿੱਠੇ ਦੀ ਇੱਛਾ; ਖਾਲੀ ਪੇਟ ਤਣਾਅ ਵਧੇ।',
    },
    saltRelationships: {
      synergyIds: ['mag-phos', 'calc-phos'],
      followUpIds: ['nat-mur', 'ferr-phos'],
      cautionNote: {
        en: 'For severe depression, panic attacks, or thoughts of self-harm, ALWAYS seek qualified mental health/medical care immediately.',
        hi: 'गंभीर अवसाद, घबराहट के दौरे या मानसिक संकट में तुरंत योग्य मनोचिकित्सक से संपर्क करें।',
        pa: 'ਗੰਭੀਰ ਉਦਾਸੀ ਜਾਂ ਮਾਨਸਿਕ ਤਣਾਅ ਵਿੱਚ ਤੁਰੰਤ ਯੋਗ ਡਾਕਟਰ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।',
      },
      potencyCompare: {
        en: '6X for daily nerve nourishment & restful sleep; 12X for deep burnout or lingering anxiety.',
        hi: '6X दैनिक स्नायु पोषण व नींद हेतु; 12X गहरी मानसिक थकान हेतु।',
        pa: '6X ਰੋਜ਼ਾਨਾ ਨਸਾਂ ਦੀ ਤਾਕਤ ਤੇ ਨੀਂਦ ਲਈ; 12X ਡੂੰਘੀ ਥਕਾਵਟ ਲਈ।',
      },
      recommendedBCs: ['BC-16', 'BC-24', 'BC-27'],
    },
    timeSeasonsAges: {
      peakMonths: { en: 'March–April & Peak Exam/Work Seasons', hi: 'मार्च–अप्रैल व परीक्षा काल', pa: 'ਮਾਰਚ–ਅਪ੍ਰੈਲ ਤੇ ਪ੍ਰੀਖਿਆ ਸਮਾਂ' },
      season: { en: 'Cold dry winds and overwork drain nerve reserves', hi: 'अधिक श्रम, ठंडी हवा व नींद की कमी से बढ़े', pa: 'ਵੱਧ ਕੰਮ ਤੇ ਨੀਂਦ ਦੀ ਕਮੀ ਨਾਲ ਵਧੇ' },
      worstTime: { en: '2 AM – 5 AM; after mental exertion or worry', hi: 'रात्रि २–५ बजे; अधिक सोचने या पढ़ने के बाद', pa: 'ਰਾਤ 2–5 ਵਜੇ; ਦਿਮਾਗੀ ਥਕਾਵਟ ਤੋਂ ਬਾਅਦ' },
      ageGuidance: {
        en: 'Child: night restlessness (dissolved); Student: exams; Adult: burnout; Senior: memory vitality & sound sleep.',
        hi: 'बालक: रात्रि बेचैनी; छात्र: परीक्षा तनाव; वयस्क: मानसिक थकान; वरिष्ठ: स्मृति व गहरी नींद।',
        pa: 'ਬੱਚੇ: ਨੀਂਦ ਦੀ ਬੇਚੈਨੀ; ਵਿਦਿਆਰਥੀ: ਪ੍ਰੀਖਿਆ; ਬਜ਼ੁਰਗ: ਯਾਦਦਾਸ਼ਤ।'
      },
    },
    ayurvedaElementsChakras: {
      element: { en: 'Air/Ether (Prana & Manas)', hi: 'वायु व आकाश (मन व प्राण)', pa: 'ਹਵਾ ਤੇ ਆਕਾਸ਼' },
      dosha: { en: 'Deeply calms aggravated Vata in the mind', hi: 'बढ़े हुए मानसिक वात को शांत करे', pa: 'ਮਾਨਸਿਕ ਵਾਤ ਸ਼ਾਂਤ ਕਰੇ' },
      dhatu: { en: 'Majja (Nervous System) & Ojas', hi: 'मज्जा धातु व ओज', pa: 'ਮੱਜਾ ਧਾਤੂ ਤੇ ਓਜ' },
      chakra: { en: 'Ajna (Third Eye) & Sahasrara', hi: 'आज्ञा चक्र', pa: 'ਆਗਿਆ ਚੱਕਰ' },
      dinacharya: { en: 'Warm foot bath before bed, early sleep, soaked almonds/walnuts, gentle pranayama.', hi: 'सोने से पूर्व गुनगुना पैर स्नान, भ्रामरी/अनुलोम-विलोम व भीगे बादाम-अखरोट।', pa: 'ਸੌਣ ਤੋਂ ਪਹਿਲਾਂ ਪੈਰ ਧੋਣੇ, ਪ੍ਰਾਣਾਯਾਮ ਤੇ ਭਿੱਜੇ ਬਦਾਮ।' },
    },
    zodiacInfo: {
      signKey: 'aries',
      signName: { en: 'Aries (Mesh — Secondary) / Libra Balance', hi: 'मेष (प्राथमिक स्नायु संबंध)', pa: 'ਮੇਸ਼ ਰਾਸ਼ੀ' },
      dateRange: 'Mar 21 – Apr 19',
      birthTrait: { en: 'Fast-moving mind that thrives with deliberate rest and nerve nourishment.', hi: 'तीव्र गति से कार्य करने वाला मस्तिष्क—विश्राम व स्नायु पोषण अनिवार्य।', pa: 'ਤੇਜ਼ ਦਿਮਾਗ—ਆਰਾਮ ਤੇ ਨਸਾਂ ਦਾ ਪੋਸ਼ਣ ਜ਼ਰੂਰੀ।' },
    },
    labCorrelations: {
      en: 'Wellness companion when studying Vitamin B12 deficiency, thyroid stress, cortisol fatigue, and sleep quality.',
      hi: 'विटामिन-B12 की कमी, थकान व नींद संबंधी जांच के साथ सहायक अध्ययन।',
      pa: 'ਵਿਟਾਮਿਨ-B12 ਦੀ ਕਮੀ ਅਤੇ ਥਕਾਵਟ ਰਿਪੋਰਟ ਨਾਲ ਸਹਾਇਕ ਅਧਿਐਨ।'
    },
  },
  'kali-sulph': {
    saltId: 'kali-sulph',
    physicalFacialTongue: {
      en: 'Face: Brownish-yellow tint around eyes/mouth (triangular), peeling/flaky skin, dandruff. Tongue: Slimy yellow coating. Tissues: Cellular respiration, skin renewal, 3rd-stage inflammation.',
      hi: 'चेहरा: आंखों व होंठों के आसपास भूरा-पीलापन, पपड़ीदार त्वचा/रूसी। जीभ: चिपचिपी पीली परत। ऊतक: त्वचा नवीनीकरण व तृतीय अवस्था शुद्धि।',
      pa: 'ਚਿਹਰਾ: ਅੱਖਾਂ ਦੁਆਲੇ ਭੂਰਾ-ਪੀਲਾਪਨ, ਸਿਕਰੀ। ਜੀਭ: ਚਿਪਚਿਪੀ ਪੀਲੀ ਪਰਤ।',
    },
    mentalEmotional: {
      en: 'Restlessness, craving open air, indecisiveness or anxiety when feeling stifled indoors.',
      hi: 'बंद कमरे में घबराहट व बैचेनी, खुली हवा की तीव्र चाह और निर्णय में हिचकिचाहट।',
      pa: 'ਬੰਦ ਕਮਰੇ ਵਿੱਚ ਘਬਰਾਹਟ, ਖੁੱਲ੍ਹੀ ਹਵਾ ਦੀ ਇੱਛਾ।',
    },
    educationLearning: {
      en: 'Refreshes a foggy afternoon mind—especially helpful alongside outdoor breaks and fresh air.',
      hi: 'दोपहर में बंद कमरे में पढ़ाई के दौरान आलस्य दूर कर ताज़गी लाता है।',
      pa: 'ਤਾਜ਼ੀ ਹਵਾ ਨਾਲ ਪੜ੍ਹਾਈ ਵਿੱਚ ਤਾਜ਼ਗੀ ਲਿਆਉਂਦਾ ਹੈ।',
    },
    relationshipsHarmony: {
      en: 'Encourages gentle spaciousness and openness instead of feeling crowded or overwhelmed.',
      hi: 'पारिवारिक जीवन में सहजता और खुलेपन का संतुलन बनाए रखता है।',
      pa: 'ਪਰਿਵਾਰਕ ਜੀਵਨ ਵਿੱਚ ਸਹਿਜਤਾ ਤੇ ਖੁੱਲ੍ਹਾਪਨ ਬਣਾਈ ਰੱਖਦਾ ਹੈ।',
    },
    cravingsAversions: {
      en: 'Dislikes hot rooms, warm drinks, and heavy fats; refreshes with cool open air and light seasonal greens.',
      hi: 'गर्म कमरा व भारी भोजन नापसंद; ताज़ी ठंडी हवा व हल्के फलों से राहत।',
      pa: 'ਗਰਮ ਕਮਰੇ ਤੋਂ ਬੇਚੈਨੀ; ਤਾਜ਼ੀ ਹਵਾ ਤੇ ਹਲਕੇ ਫਲਾਂ ਨਾਲ ਰਾਹਤ।',
    },
    saltRelationships: {
      synergyIds: ['ferr-phos', 'calc-sulph'],
      followUpIds: ['silicea', 'kali-mur'],
      cautionNote: {
        en: 'For chronic skin plaques, asthma, or breathing difficulty, maintain prescribed dermatology/pulmonary care.',
        hi: 'पुरानी त्वचा बीमारी या दमा/सांस की तकलीफ में डॉक्टर का निर्धारित उपचार जारी रखें।',
        pa: 'ਪੁਰਾਣੀ ਚਮੜੀ ਸਮੱਸਿਆ ਜਾਂ ਦਮੇ ਵਿੱਚ ਡਾਕਟਰ ਦਾ ਇਲਾਜ ਜਾਰੀ ਰੱਖੋ।',
      },
      potencyCompare: {
        en: '6X for dandruff, peeling skin, and late-stage yellowish catarrh; 12X for chronic scaling.',
        hi: '6X रूसी, त्वचा पपड़ी व पीले कफ हेतु; 12X पुरानी त्वचा समस्या हेतु।',
        pa: '6X ਸਿਕਰੀ ਤੇ ਪੀਲੇ ਬਲਗਮ ਲਈ; 12X ਪੁਰਾਣੀ ਚਮੜੀ ਲਈ।',
      },
      recommendedBCs: ['BC-6', 'BC-20'],
    },
    timeSeasonsAges: {
      peakMonths: { en: 'August–September (Late Summer/Early Autumn)', hi: 'अगस्त–सितंबर', pa: 'ਅਗਸਤ–ਸਤੰਬਰ' },
      season: { en: 'Warm humid evenings worsen itching and stuffiness', hi: 'गर्म व उमस भरी शाम में खुजली बढ़े', pa: 'ਗਰਮ ਉਮਸ ਵਾਲੀ ਸ਼ਾਮ ਨੂੰ ਖੁਜਲੀ ਵਧੇ' },
      worstTime: { en: 'Evening and heated indoor rooms', hi: 'शाम के समय व गर्म बंद कमरे में', pa: 'ਸ਼ਾਮ ਨੂੰ ਤੇ ਗਰਮ ਬੰਦ ਕਮਰੇ ਵਿੱਚ' },
      ageGuidance: {
        en: 'Child: lingering runny nose; Adult: scalp dandruff & oily skin renewal; Senior: skin oxygenation & joint aches shifting in warmth.',
        hi: 'बालक: लंबी चलने वाली सर्दी; वयस्क: रूसी व त्वचा नवीनीकरण; वरिष्ठ: त्वचा को ऑक्सीजन व बदलते दर्द।',
        pa: 'ਬੱਚੇ: ਪੁਰਾਣੀ ਸਰਦੀ; ਬਾਲਗ: ਸਿਕਰੀ; ਬਜ਼ੁਰਗ: ਚਮੜੀ ਦੀ ਤਾਜ਼ਗੀ।'
      },
    },
    ayurvedaElementsChakras: {
      element: { en: 'Air + Fire (Cellular Respiration)', hi: 'वायु व अग्नि (कोशिकीय श्वसन)', pa: 'ਹਵਾ ਤੇ ਅੱਗ' },
      dosha: { en: 'Clears stale Pitta-Kapha heat in skin', hi: 'त्वचा में जमा पित्त-कफ ऊष्मा शांत करे', pa: 'ਚਮੜੀ ਦੀ ਗਰਮੀ ਸ਼ਾਂਤ ਕਰੇ' },
      dhatu: { en: 'Tvak (Skin) & Rasa', hi: 'त्वचा व रस धातु', pa: 'ਚਮੜੀ ਤੇ ਰਸ' },
      chakra: { en: 'Anahata (Breath/Expansion)', hi: 'अनाहत चक्र', pa: 'ਅਨਾਹਤ ਚੱਕਰ' },
      dinacharya: { en: 'Morning fresh-air walk, cross-ventilation, gentle oil massage before bath.', hi: 'सुबह खुली हवा में सैर, हवादार कमरा व हल्के तेल की मालिश।', pa: 'ਸਵੇਰ ਦੀ ਖੁੱਲ੍ਹੀ ਹਵਾ ਵਿੱਚ ਸੈਰ ਤੇ ਹਵਾਦਾਰ ਕਮਰਾ।' },
    },
    zodiacInfo: {
      signKey: 'virgo',
      signName: { en: 'Virgo (Kanya)', hi: 'कन्या राशि', pa: 'ਕੰਨਿਆ ਰਾਸ਼ੀ' },
      dateRange: 'Aug 23 – Sep 22',
      birthTrait: { en: 'Detail-oriented purifier; thrives on fresh air, order, and light digestion.', hi: 'व्यवस्थित व शुद्धता-प्रिय स्वभाव; खुली हवा व हल्का आहार हितकर।', pa: 'ਸੁਘੜ ਸੁਭਾਅ; ਤਾਜ਼ੀ ਹਵਾ ਤੇ ਹਲਕਾ ਖਾਣਾ ਲਾਭਕਾਰੀ।' },
    },
    labCorrelations: {
      en: 'Supportive educational reference alongside skin/allergy care, Vitamin A/E nutrition, and liver oxidation wellness.',
      hi: 'त्वचा, एलर्जी व ऑक्सीजन स्वास्थ्य की नियमित जांच के साथ पूरक संदर्भ।',
      pa: 'ਚਮੜੀ ਅਤੇ ਐਲਰਜੀ ਜਾਂਚ ਨਾਲ ਸਹਾਇਕ ਜਾਣਕਾਰੀ।',
    },
  },
  'mag-phos': {
    saltId: 'mag-phos',
    physicalFacialTongue: {
      en: 'Face: Rosy round "magnesium flush" on cheeks (often warm/blushing under stress), eyelid twitching. Tongue: Usually clean or mildly pale. Tissues: Nerves, smooth muscles, cramps, colic.',
      hi: 'चेहरा: गालों पर गोल गुलाबी लाली (तनाव में चमक), पलकों का फड़कना। जीभ: प्रायः साफ। ऊतक: मांसपेशी ऐंठन, मरोड़ व नसों का तीखा दर्द।',
      pa: 'ਚਿਹਰਾ: ਗੱਲ੍ਹਾਂ ਤੇ ਗੋਲ ਗੁਲਾਬੀ ਰੰਗਤ, ਪਲਕਾਂ ਫੜਕਣਾ। ਜੀਭ: ਆਮ ਤੌਰ ਤੇ ਸਾਫ਼।',
    },
    mentalEmotional: {
      en: 'Internal tension, hurried perfectionism, difficulty switching off mentally, and irritability when tired or cramped. Brings rapid calming relaxation.',
      hi: 'आंतरिक तनाव, जल्दबाजी, मन को आराम न दे पाना व दर्द से चिड़चिड़ापन। यह तुरंत विश्राम और शांति देता है।',
      pa: 'ਅੰਦਰੂਨੀ ਤਣਾਅ, ਜਲਦਬਾਜ਼ੀ ਤੇ ਦਰਦ ਨਾਲ ਚਿੜਚਿੜਾਪਨ। ਤੁਰੰਤ ਸ਼ਾਂਤੀ ਲਈ ਸਹਾਇਕ।',
    },
    educationLearning: {
      en: 'Helpful for students with tension headaches, writer’s cramp, or nervous stomach tightening before exams.',
      hi: 'छात्रों में तनाव सिरदर्द, लिखते समय हाथ की ऐंठन या परीक्षा से पूर्व पेट मरोड़ में सहायक।',
      pa: 'ਤਣਾਅ ਸਿਰਦਰਦ ਜਾਂ ਪ੍ਰੀਖਿਆ ਤੋਂ ਪਹਿਲਾਂ ਪੇਟ ਮਰੋੜ ਵਿੱਚ ਸਹਾਇਕ।',
    },
    relationshipsHarmony: {
      en: 'Softens pent-up physical tension so conversations stay relaxed rather than sharp.',
      hi: 'तनाव के कारण होने वाले तीखेपन को कम करके सहज व मधुर संवाद में सहायक।',
      pa: 'ਤਣਾਅ ਘਟਾ ਕੇ ਨਰਮ ਤੇ ਸੁਖਾਵੀਂ ਗੱਲਬਾਤ ਵਧਾਉਂਦਾ ਹੈ।',
    },
    cravingsAversions: {
      en: 'Often craves sugar/chocolate/warm drinks; cold air, cold water, and uncovering worsen cramps.',
      hi: 'मीठे या गरम पेय की इच्छा; ठंडी हवा व ठंडा पानी लेने से ऐंठन/मरोड़ बढ़े।',
      pa: 'ਮਿੱਠੇ ਜਾਂ ਗਰਮ ਪੀਣ ਦੀ ਇੱਛਾ; ਠੰਢ ਨਾਲ ਕੜਵੱਲ ਵਧੇ।',
    },
    saltRelationships: {
      synergyIds: ['kali-phos', 'calc-phos'],
      followUpIds: ['nat-mur', 'ferr-phos'],
      cautionNote: {
        en: 'Known as "Biochemic anti-spasmodic". Sudden severe chest, abdominal, or head pain is an emergency—seek hospital evaluation immediately.',
        hi: 'तीव्र व अचानक सीने, पेट या सिर का दर्द आपातकालीन हो सकता है—तुरंत अस्पताल जाएं।',
        pa: 'ਅਚਾਨਕ ਤੇਜ਼ ਛਾਤੀ, ਪੇਟ ਜਾਂ ਸਿਰ ਦਰਦ ਐਮਰਜੈਂਸੀ ਹੋ ਸਕਦਾ ਹੈ—ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ।',
      },
      potencyCompare: {
        en: '6X dissolved in warm water ("hot Mag Phos") for cramps/colic/period ease; 12X for recurring neuralgia.',
        hi: '6X को हल्के गुनगुने पानी में घोलकर (ऐंठन/मरोड़/माहवारी दर्द); 12X पुरानी नस पीड़ा हेतु।',
        pa: '6X ਕੋਸੇ ਪਾਣੀ ਚ ਘੋਲ ਕੇ (ਕੜਵੱਲ/ਮਹਾਵਾਰੀ ਦਰਦ ਲਈ); 12X ਪੁਰਾਣੇ ਦਰਦ ਲਈ।',
      },
      recommendedBCs: ['BC-3', 'BC-15', 'BC-12'],
    },
    timeSeasonsAges: {
      peakMonths: { en: 'July–August & Winter Cold Spells', hi: 'जुलाई–अगस्त व ठंड के दिन', pa: 'ਜੁਲਾਈ–ਅਗਸਤ ਤੇ ਸਰਦੀਆਂ' },
      season: { en: 'Cold drafts & dry winter chill trigger spasms', hi: 'ठंडी हवा व शीत लहर में ऐंठन बढ़े', pa: 'ਠੰਢੀ ਹਵਾ ਵਿੱਚ ਕੜਵੱਲ ਵਧੇ' },
      worstTime: { en: 'Nighttime leg cramps; right-sided pains; cold touch', hi: 'रात में पैरों की ऐंठन व ठंड लगने पर', pa: 'ਰਾਤ ਨੂੰ ਲੱਤਾਂ ਦੇ ਕੜਵੱਲ' },
      ageGuidance: {
        en: 'Infant: gentle tummy colic (dissolved, doctor-advised!); Adult: period/muscle cramps; Senior: night leg cramps & restful nerves.',
        hi: 'शिशु: हल्का पेट मरोड़ (डॉक्टर की सलाह व पानी में घोलकर); वयस्क: माहवारी/मांसपेशी ऐंठन; वरिष्ठ: रात्रि ऐंठन।',
        pa: 'ਬੱਚੇ: ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਨਾਲ; ਬਾਲਗ: ਮਾਸਪੇਸ਼ੀ ਖਿੱਚ; ਬਜ਼ੁਰਗ: ਰਾਤ ਦੇ ਕੜਵੱਲ।'
      },
    },
    ayurvedaElementsChakras: {
      element: { en: 'Air + Fire (Calming Spasmodic Vata)', hi: 'वायु व अग्नि (वात शमन)', pa: 'ਹਵਾ ਤੇ ਅੱਗ' },
      dosha: { en: 'Directly relaxes spasmodic Vata cramps', hi: 'शूल व ऐंठन वाले वात को शांत करे', pa: 'ਦਰਦ ਤੇ ਕੜਵੱਲ ਵਾਲੇ ਵਾਤ ਨੂੰ ਸ਼ਾਂਤ ਕਰੇ' },
      dhatu: { en: 'Mamsa (Muscle) & Majja (Nerve)', hi: 'मांस व मज्जा धातु', pa: 'ਮਾਸਪੇਸ਼ੀਆਂ ਤੇ ਨਸਾਂ' },
      chakra: { en: 'Manipura & Anahata', hi: 'मणिपुर व अनाहत चक्र', pa: 'ਮਣੀਪੁਰ ਤੇ ਅਨਾਹਤ' },
      dinacharya: { en: 'Warm compress/heating pad, magnesium-rich pumpkin seeds, almonds, banana & greens.', hi: 'गर्म सिकाई, कद्दू के बीज, भीगे बादाम, केला व हरी सब्जियां।', pa: 'ਗਰਮ ਸਿਕਾਈ, ਕੱਦੂ ਦੇ ਬੀਜ, ਬਦਾਮ ਤੇ ਕੇਲਾ।' },
    },
    zodiacInfo: {
      signKey: 'leo',
      signName: { en: 'Leo (Singh)', hi: 'सिंह राशि', pa: 'ਸਿੰਘ ਰਾਸ਼ੀ' },
      dateRange: 'Jul 23 – Aug 22',
      birthTrait: { en: 'Warm-hearted leader; benefits from nervous relaxation and muscular ease.', hi: 'तेजस्वी व उदार स्वभाव; तनाव-मुक्ति व मांसपेशी विश्राम हितकर।', pa: 'ਉਦਾਰ ਤੇ ਤੇਜਸਵੀ ਸੁਭਾਅ; ਮਾਸਪੇਸ਼ੀ ਆਰਾਮ ਲਾਭਕਾਰੀ।' },
    },
    labCorrelations: {
      en: 'Supportive educational reference alongside Serum Magnesium, Calcium, Vitamin D, and Electrolytes.',
      hi: 'मैग्नीशियम, कैल्शियम, विटामिन-D व इलेक्ट्रोलाइट रिपोर्ट के साथ पूरक संदर्भ।',
      pa: 'ਮੈਗਨੀਸ਼ੀਅਮ, ਕੈਲਸ਼ੀਅਮ ਤੇ ਵਿਟਾਮਿਨ-D ਨਾਲ ਸਹਾਇਕ ਜਾਣਕਾਰੀ।',
    },
  },
  'nat-mur': {
    saltId: 'nat-mur',
    physicalFacialTongue: {
      en: 'Face: Moist "gelatinous/snail-track" shine on upper eyelids & cheeks, large pores on nose, dry cracked lips. Tongue: Clear frothy bubbles along edges or mapped patches. Tissues: Cellular water balance.',
      hi: 'चेहरा: ऊपरी पलकों व गालों पर मोम/नमी जैसी चमक, नाक पर खुले रोमछिद्र, सूखे फटे होंठ। जीभ: किनारों पर झाग/बुलबुले या नक्शे जैसी। ऊतक: जल-संतुलन।',
      pa: 'ਚਿਹਰਾ: ਪਲਕਾਂ ਤੇ ਨਮੀ ਵਾਲੀ ਚਮਕ, ਸੁੱਕੇ ਫਟੇ ਬੁੱਲ੍ਹ। ਜੀਭ: ਕਿਨਾਰਿਆਂ ਤੇ ਬੁਲਬੁਲੇ।',
    },
    mentalEmotional: {
      en: 'Silent grief, dwelling on past hurts, preferring solitude when upset, crying easily alone or holding tears in. Supports emotional release and hydration.',
      hi: 'पुराना दबा हुआ दुख, अकेलापन पसंद करना, छोटी बात पर भीतर से दुखी होना। भावनात्मक संतुलन व हल्कापन लाता है।',
      pa: 'ਅੰਦਰੂਨੀ ਦੁੱਖ, ਇਕੱਲਤਾ ਪਸੰਦ ਕਰਨਾ ਜਾਂ ਪੁਰਾਣੀਆਂ ਯਾਦਾਂ। ਭਾਵਨਾਤਮਕ ਰਾਹਤ ਲਈ ਸਹਾਇਕ।',
    },
    educationLearning: {
      en: 'Supports students suffering from midday sun headaches, screen-dry eyes, or emotional distraction affecting concentration.',
      hi: 'धूप से सिरदर्द, स्क्रीन से आंखों में सूखापन या भावनात्मक विचलन वाले छात्रों के लिए सहायक।',
      pa: 'ਧੁੱਪ ਨਾਲ ਸਿਰਦਰਦ ਤੇ ਅੱਖਾਂ ਦੀ ਖੁਸ਼ਕੀ ਵਿੱਚ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਸਹਾਇਕ।',
    },
    relationshipsHarmony: {
      en: 'Helps gently soften emotional walls so healthy trust and sharing can flow again.',
      hi: 'दबी भावनाओं की दीवार नरम कर अपनों के साथ स्वस्थ संवाद व विश्वास बढ़ाता है।',
      pa: 'ਦੱਬੇ ਜਜ਼ਬਾਤਾਂ ਨੂੰ ਹਲਕਾ ਕਰਕੇ ਰਿਸ਼ਤਿਆਂ ਵਿੱਚ ਭਰੋਸਾ ਵਧਾਉਂਦਾ ਹੈ।',
    },
    cravingsAversions: {
      en: 'Strong craving for salt or salty snacks; thirst swings between excessive and absent; sun glare triggers headaches.',
      hi: 'नमक/नमकीन की तेज़ इच्छा; प्यास बहुत अधिक या बिल्कुल न लगना; तेज़ धूप से सिरदर्द।',
      pa: 'ਨਮਕ ਦੀ ਤੇਜ਼ ਇੱਛਾ; ਧੁੱਪ ਨਾਲ ਸਿਰਦਰਦ।',
    },
    saltRelationships: {
      synergyIds: ['kali-mur', 'nat-sulph'],
      followUpIds: ['kali-phos', 'calc-phos'],
      cautionNote: {
        en: 'For severe dehydration, high blood pressure, or kidney/heart fluid retention, follow physician sodium/fluid restrictions strictly.',
        hi: 'उच्च रक्तचाप, किडनी/हृदय रोग या गंभीर डिहाइड्रेशन में डॉक्टर के नमक व पानी संबंधी निर्देशों का पालन करें।',
        pa: 'ਹਾਈ ਬੀਪੀ ਜਾਂ ਕਿਡਨੀ ਰੋਗ ਵਿੱਚ ਡਾਕਟਰ ਦੇ ਨਮਕ/ਪਾਣੀ ਨਿਯਮਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ।',
      },
      potencyCompare: {
        en: '6X for dry lips, watery colds & daily fluid equilibrium; 12X for deeper grief or chronic migraines.',
        hi: '6X सूखे होंठ, पानी जैसी सर्दी व जल संतुलन हेतु; 12X पुराने माइग्रेन/गहरे तनाव हेतु।',
        pa: '6X ਸੁੱਕੇ ਬੁੱਲ੍ਹ ਤੇ ਪਾਣੀ ਵਾਲੀ ਸਰਦੀ ਲਈ; 12X ਪੁਰਾਣੇ ਸਿਰਦਰਦ ਲਈ।',
      },
      recommendedBCs: ['BC-4', 'BC-5', 'BC-12'],
    },
    timeSeasonsAges: {
      peakMonths: { en: 'January–February (Dry Winter/Early Spring)', hi: 'जनवरी–फरवरी', pa: 'ਜਨਵਰੀ–ਫਰਵਰੀ' },
      season: { en: 'Strong sunlight, dry heat & seaside humidity shifts', hi: 'तेज़ धूप, सूखी गर्मी व मौसम परिवर्तन में बढ़े', pa: 'ਤੇਜ਼ ਧੁੱਪ ਤੇ ਖੁਸ਼ਕੀ ਵਿੱਚ ਵਧੇ' },
      worstTime: { en: '10 AM – 3 PM (classic sun-cycle headache)', hi: 'सुबह १० बजे से दोपहर ३ बजे तक', pa: 'ਸਵੇਰੇ 10 ਤੋਂ 3 ਵਜੇ ਤੱਕ' },
      ageGuidance: {
        en: 'Child: runny nose/constipation (dissolved); Adult: stress migraines/dryness; Senior: hydration balance & dry skin/eyes.',
        hi: 'बालक: पानी जैसी सर्दी/कब्ज; वयस्क: धूप का सिरदर्द व शुष्कता; वरिष्ठ: जल-संतुलन व शुष्क त्वचा।',
        pa: 'ਬੱਚੇ: ਕਬਜ਼/ਸਰਦੀ; ਬਾਲਗ: ਸਿਰਦਰਦ; ਬਜ਼ੁਰਗ: ਪਾਣੀ ਦਾ ਸੰਤੁਲਨ।'
      },
    },
    ayurvedaElementsChakras: {
      element: { en: 'Water (Ap / Cellular Fluid)', hi: 'जल तत्व (रस वितरण)', pa: 'ਪਾਣੀ ਤੱਤ' },
      dosha: { en: 'Harmonizes dry Vata & watery Kapha excess', hi: 'शुष्क वात व जल-असंतुलन शांत करे', pa: 'ਪਾਣੀ ਦੇ ਅਸੰਤੁਲਨ ਨੂੰ ਸੰਤੁਲਿਤ ਕਰੇ' },
      dhatu: { en: 'Rasa (Plasma/Fluids)', hi: 'रस धातु', pa: 'ਰਸ ਧਾਤੂ' },
      chakra: { en: 'Svadhisthana & Anahata', hi: 'स्वाधिष्ठान व अनाहत चक्र', pa: 'ਸਵਾਧਿਸ਼ਠਾਨ ਤੇ ਅਨਾਹਤ' },
      dinacharya: { en: 'Sip lukewarm water regularly, seasonal juicy fruits, sunglasses outdoors, reduce excess table salt.', hi: 'दिन भर थोड़ा-थोड़ा गुनगुना जल पिएं, रसदार फल व अतिरिक्त नमक कम करें।', pa: 'ਥੋੜ੍ਹਾ-ਥੋੜ੍ਹਾ ਕੋਸਾ ਪਾਣੀ ਪੀਓ, ਰਸਦਾਰ ਫਲ ਤੇ ਵੱਧ ਨਮਕ ਘਟਾਓ।' },
    },
    zodiacInfo: {
      signKey: 'aquarius',
      signName: { en: 'Aquarius (Kumbh)', hi: 'कुंभ राशि', pa: 'ਕੁੰਭ ਰਾਸ਼ੀ' },
      dateRange: 'Jan 20 – Feb 18',
      birthTrait: { en: 'Visionary & independent water-bearer; cellular hydration keeps mind sharp.', hi: 'स्वतंत्र व विचारशील स्वभाव; सही जल संतुलन ऊर्जा बनाए रखता है।', pa: 'ਆਜ਼ਾਦ ਵਿਚਾਰਾਂ ਵਾਲਾ ਸੁਭਾਅ; ਪਾਣੀ ਦਾ ਸੰਤੁਲਨ ਲਾਭਕਾਰੀ।' },
    },
    labCorrelations: {
      en: 'Classical educational context with Electrolytes (Sodium/Potassium), Hydration status, and TSH dry-skin reviews.',
      hi: 'इलेक्ट्रोलाइट (सोडियम/पोटैशियम), जल-संतुलन व थायरॉइड रिपोर्ट के साथ सहायक संदर्भ।',
      pa: 'ਇਲੈਕਟ੍ਰੋਲਾਈਟਸ (ਸੋਡੀਅਮ/ਪੋਟਾਸ਼ੀਅਮ) ਅਤੇ ਥਾਇਰਾਇਡ ਨਾਲ ਸਹਾਇਕ ਜਾਣਕਾਰੀ।',
    },
  },
  'nat-phos': {
    saltId: 'nat-phos',
    physicalFacialTongue: {
      en: 'Face: Oily greasy sheen on nose, forehead, and chin; blackheads/comedones. Tongue: Moist golden-yellow creamy coating at back. Tissues: Acid-alkaline balance, fat digestion, uric acid.',
      hi: 'चेहरा: नाक, माथे व ठोड़ी पर तैलीय चमक, ब्लैकहेड्स। जीभ: पिछले हिस्से पर सुनहरी-पीली मलाईदार परत। ऊतक: अम्ल-क्षार संतुलन व यूरिक एसिड।',
      pa: 'ਚਿਹਰਾ: ਨੱਕ ਤੇ ਮੱਥੇ ਤੇ ਤੇਲੀ ਚਮਕ। ਜੀਭ: ਪਿਛਲੇ ਹਿੱਸੇ ਤੇ ਸੁਨਹਿਰੀ ਪੀਲੀ ਪਰਤ।',
    },
    mentalEmotional: {
      en: 'Internal impatience, irritable perfectionism, or feeling "acidic/sharp" under heavy pressure. Supports calm alkaline steadiness.',
      hi: 'मन की खट्टास, जल्दबाजी व अत्यधिक तनाव में चिड़चिड़ापन। सहज शांति व धैर्य बढ़ाता है।',
      pa: 'ਤਣਾਅ ਵਿੱਚ ਚਿੜਚਿੜਾਪਨ ਤੇ ਬੇਸਬਰੀ। ਮਨ ਦੀ ਸ਼ਾਂਤੀ ਲਈ ਸਹਾਇਕ।',
    },
    educationLearning: {
      en: 'Aids clear focus when heavy late-night snacks, acidity, or sluggish digestion cause drowsiness.',
      hi: 'देर रात भारी भोजन व एसिडिटी से होने वाली सुस्ती कम कर पढ़ाई में हल्कापन लाता है।',
      pa: 'ਭਾਰੀ ਖਾਣੇ ਤੇ ਐਸਿਡਿਟੀ ਦੀ ਸੁਸਤੀ ਘਟਾਉਂਦਾ ਹੈ।',
    },
    relationshipsHarmony: {
      en: 'Soothes sharp irritable reactions that arise when physical acidity strains mood.',
      hi: 'शारीरिक अम्लता से उत्पन्न चिड़चिड़ापन कम कर पारिवारिक माहौल मधुर बनाता है।',
      pa: 'ਚਿੜਚਿੜਾਪਨ ਘਟਾ ਕੇ ਮਾਹੌਲ ਸੁਖਾਵਾਂ ਬਣਾਉਂਦਾ ਹੈ।',
    },
    cravingsAversions: {
      en: 'Craves fried, sour, spicy, or sweet rich food which quickly triggers heartburn, sour reflux, or bloating.',
      hi: 'तली-भुनी, खट्टी व मीठी चीजों की इच्छा जो तुरंत एसिडिटी, जलन या खट्टी डकार बढ़ा दे।',
      pa: 'ਤਲੀਆਂ, ਖੱਟੀਆਂ ਤੇ ਮਿੱਠੀਆਂ ਚੀਜ਼ਾਂ ਦੀ ਇੱਛਾ ਜੋ ਐਸਿਡਿਟੀ ਵਧਾਏ।',
    },
    saltRelationships: {
      synergyIds: ['nat-sulph', 'mag-phos'],
      followUpIds: ['kali-mur', 'calc-phos'],
      cautionNote: {
        en: 'For severe chest burning, sweating, or jaw/arm pain, rule out HEART ATTACK urgently at a hospital—do not assume simple acidity!',
        hi: 'सीने में तेज़ जलन/दबाव, पसीना या बांह में दर्द होने पर इसे गैस न समझें—तुरंत अस्पताल जाएं!',
        pa: 'ਛਾਤੀ ਵਿੱਚ ਤੇਜ਼ ਜਲਣ/ਦਰਦ ਜਾਂ ਪਸੀਨੇ ਨੂੰ ਗੈਸ ਨਾ ਸਮਝੋ—ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ!',
      },
      potencyCompare: {
        en: '6X after meals for acidity, sour stomach & uric-acid stiffness; 12X for chronic metabolic acidity.',
        hi: '6X भोजन के बाद एसिडिटी व यूरिक एसिड हेतु; 12X पुरानी अम्लता प्रवृत्ति हेतु।',
        pa: '6X ਖਾਣੇ ਤੋਂ ਬਾਅਦ ਐਸਿਡਿਟੀ ਲਈ; 12X ਪੁਰਾਣੇ ਤੇਜ਼ਾਬੀਪਨ ਲਈ।',
      },
      recommendedBCs: ['BC-25', 'BC-19'],
    },
    timeSeasonsAges: {
      peakMonths: { en: 'September–November (Post-Monsoon / Autumn)', hi: 'सितंबर–नवंबर (शरद)', pa: 'ਸਤੰਬਰ–ਨਵੰਬਰ' },
      season: { en: 'Rich festive seasons & warm damp humidity', hi: 'त्योहारी भारी भोजन व उमस में बढ़े', pa: 'ਭਾਰੀ ਖਾਣੇ ਤੇ ਉਮਸ ਵਿੱਚ ਵਧੇ' },
      worstTime: { en: 'After rich fatty meals, afternoon & thunderstorm changes', hi: 'तले/भारी भोजन के बाद व दोपहर में', pa: 'ਭਾਰੀ ਖਾਣੇ ਤੋਂ ਬਾਅਦ' },
      ageGuidance: {
        en: 'Infant: sour spit-up (dissolved, doctor-advised); Adult: reflux/uric acid/oily T-zone; Senior: gentle digestive & joint comfort.',
        hi: 'शिशु: खट्टी उल्टी (डॉक्टर की सलाह से); वयस्क: एसिडिटी/यूरिक एसिड; वरिष्ठ: हल्का पाचन व जोड़ आराम।',
        pa: 'ਬੱਚੇ: ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਨਾਲ; ਬਾਲਗ: ਐਸਿਡਿਟੀ/ਯੂਰਿਕ ਐਸਿਡ; ਬਜ਼ੁਰਗ: ਹਲਕਾ ਪਾਚਨ।'
      },
    },
    ayurvedaElementsChakras: {
      element: { en: 'Fire + Water (Alkaline Neutralizer)', hi: 'अग्नि व जल (क्षारीय संतुलन)', pa: 'ਅੱਗ ਤੇ ਪਾਣੀ' },
      dosha: { en: 'Classic Amlapitta (excess sour Pitta) balancer', hi: 'अम्लपित्त (बढ़ा खट्टा पित्त) शांत करे', pa: 'ਅਮਲਪਿੱਤ ਸ਼ਾਂਤ ਕਰੇ' },
      dhatu: { en: 'Meda (Fat metabolism) & Mutra', hi: 'मेद व मूत्र/रस धातु', pa: 'ਮੇਦ ਤੇ ਰਸ ਧਾਤੂ' },
      chakra: { en: 'Manipura (Digestive Fire)', hi: 'मणिपुर चक्र', pa: 'ਮਣੀਪੁਰ ਚੱਕਰ' },
      dinacharya: { en: 'Eat dinner 2–3 hrs before sleep, alkaline veggies (lauki/cucumber), avoid late fried foods.', hi: 'सोने से २–३ घंटे पूर्व हल्का भोजन, लौकी/खीरा व रात में तले भोजन से परहेज।', pa: 'ਸੌਣ ਤੋਂ 2-3 ਘੰਟੇ ਪਹਿਲਾਂ ਹਲਕਾ ਖਾਣਾ, ਘੀਆ/ਖੀਰਾ।' },
    },
    zodiacInfo: {
      signKey: 'libra',
      signName: { en: 'Libra (Tula)', hi: 'तुला राशि', pa: 'ਤੁਲਾ ਰਾਸ਼ੀ' },
      dateRange: 'Sep 23 – Oct 22',
      birthTrait: { en: 'Seeks harmony and balance—most clearly reflected in acid-alkaline equilibrium.', hi: 'संतुलन व सामंजस्य का प्रतीक—अम्ल-क्षार संतुलन मुख्य आधार।', pa: 'ਸੰਤੁਲਨ ਦਾ ਪ੍ਰਤੀਕ—ਤੇਜ਼ਾਬੀ-ਖਾਰੀ ਸੰਤੁਲਨ ਲਾਭਕਾਰੀ।' },
    },
    labCorrelations: {
      en: 'Direct wellness parallel when studying Uric Acid, Lipid Profile (Cholesterol/Triglycerides), Blood Glucose, and Acid/pH markers.',
      hi: 'यूरिक एसिड, कोलेस्ट्रॉल/लिपिड प्रोफाइल व शुगर रिपोर्ट के साथ प्रमुख सहायक अध्ययन।',
      pa: 'ਯੂਰਿਕ ਐਸਿਡ, ਕੋਲੈਸਟ੍ਰੋਲ ਤੇ ਸ਼ੂਗਰ ਰਿਪੋਰਟ ਨਾਲ ਸਹਾਇਕ ਅਧਿਐਨ।',
    },
  },
  'nat-sulph': {
    saltId: 'nat-sulph',
    physicalFacialTongue: {
      en: 'Face: Greenish-yellow bilious tint near hairline/chin, puffy morning eye-bags, reddish nose tip. Tongue: Dirty yellow-green or brownish-green coating. Tissues: Liver, bile, water elimination, damp-weather lungs.',
      hi: 'चेहरा: ठोड़ी व माथे पर हरा-पीला रंग, सुबह आंखों के नीचे सूजन, नाक के सिरे पर लाली। जीभ: पीला-हरा या भूरा-हरा कड़वा लेप। ऊतक: लिवर, पित्त व जल निष्कासन।',
      pa: 'ਚਿਹਰਾ: ਹਲਕਾ ਹਰਾ-ਪੀਲਾ ਰੰਗ, ਸਵੇਰੇ ਅੱਖਾਂ ਹੇਠ ਸੋਜ। ਜੀਭ: ਪੀਲਾ-ਹਰਾ ਕੌੜਾ ਲੇਪ।',
    },
    mentalEmotional: {
      en: 'Heavy low mood on gloomy/rainy days, morning sluggishness, mental fog after liver overload. Supports clarity and buoyancy.',
      hi: 'बादल व बारिश के दिनों में भारी उदासी, सुबह सुस्ती व मानसिक बोझ। मन में हल्कापन व स्वच्छता लाता है।',
      pa: 'ਮੀਂਹ ਜਾਂ ਨਮੀ ਵਾਲੇ ਦਿਨਾਂ ਵਿੱਚ ਉਦਾਸੀ ਤੇ ਸਵੇਰ ਦੀ ਸੁਸਤੀ। ਮਨ ਵਿੱਚ ਹਲਕਾਪਨ ਲਿਆਉਂਦਾ ਹੈ।',
    },
    educationLearning: {
      en: 'Helps clear sluggish morning fog so memory and analytical sharpness return quickly.',
      hi: 'सुबह की सुस्ती व भारी सिर को हल्का कर पढ़ाई व तर्कशक्ति को सक्रिय करता है।',
      pa: 'ਸਵੇਰ ਦੀ ਸੁਸਤੀ ਘਟਾ ਕੇ ਪੜ੍ਹਾਈ ਵਿੱਚ ਚੁਸਤੀ ਲਿਆਉਂਦਾ ਹੈ।',
    },
    relationshipsHarmony: {
      en: 'Helps lift rainy-day gloom and heavy silence so warmth flows more effortlessly.',
      hi: 'चिड़चिड़ेपन व भारी मन को शांत कर परिवार में सकारात्मक ऊर्जा बढ़ाता है।',
      pa: 'ਭਾਰੇ ਮਨ ਨੂੰ ਹਲਕਾ ਕਰਕੇ ਰਿਸ਼ਤਿਆਂ ਵਿੱਚ ਸਕਾਰਾਤਮਕਤਾ ਵਧਾਉਂਦਾ ਹੈ।',
    },
    cravingsAversions: {
      en: 'Bitter taste in morning; worse from humid damp air, basement rooms, heavy fatty/sugary foods, or alcohol.',
      hi: 'सुबह मुंह में कड़वा स्वाद; नमी, सीलन, बारिश, भारी तेल व मीठे से तकलीफ बढ़े।',
      pa: 'ਸਵੇਰੇ ਕੌੜਾ ਸੁਆਦ; ਨਮੀ, ਮੀਂਹ ਤੇ ਭਾਰੀ ਖਾਣੇ ਨਾਲ ਤਕਲੀਫ਼ ਵਧੇ।',
    },
    saltRelationships: {
      synergyIds: ['nat-phos', 'nat-mur'],
      followUpIds: ['kali-mur', 'kali-phos'],
      cautionNote: {
        en: 'Jaundice (yellow eyes/urine), persistent vomiting, severe breathing trouble, or diabetes highs REQUIRE urgent doctor management.',
        hi: 'पीलिया (आंखें/पेशाब पीला), सांस फूलना या अनियंत्रित शुगर में तुरंत डॉक्टर से उपचार कराएं।',
        pa: 'ਪੀਲੀਆ, ਸਾਹ ਤਕਲੀਫ਼ ਜਾਂ ਵਧੀ ਸ਼ੂਗਰ ਵਿੱਚ ਤੁਰੰਤ ਡਾਕਟਰ ਕੋਲ ਜਾਓ।',
      },
      potencyCompare: {
        en: '6X for liver/bile sluggishness, damp-weather wheezing & fluid puffiness; 12X for chronic damp sensitivity.',
        hi: '6X लिवर/पित्त सुस्ती व नमी से होने वाली समस्या हेतु; 12X पुरानी नमी संवेदनशीलता हेतु।',
        pa: '6X ਜਿਗਰ ਸੁਸਤੀ ਤੇ ਨਮੀ ਦੇ ਅਸਰ ਲਈ; 12X ਪੁਰਾਣੀ ਸੰਵੇਦਨਸ਼ੀਲਤਾ ਲਈ।',
      },
      recommendedBCs: ['BC-2', 'BC-7', 'BC-8', 'BC-25'],
    },
    timeSeasonsAges: {
      peakMonths: { en: 'July–August & Monsoon / Wet Seasons', hi: 'जुलाई–अगस्त व वर्षा ऋतु', pa: 'ਜੁਲਾਈ–ਅਗਸਤ ਤੇ ਬਰਸਾਤ' },
      season: { en: 'Rainy, foggy, humid weather sharply aggravates', hi: 'बरसात, कोहरे व सीलन में लक्षण बढ़ें', pa: 'ਮੀਂਹ, ਧੁੰਦ ਤੇ ਨਮੀ ਵਿੱਚ ਵਧੇ' },
      worstTime: { en: 'Early morning waking & damp rainy days', hi: 'सुबह जागने पर व बारिश के दिन', pa: 'ਸਵੇਰੇ ਉੱਠਣ ਵੇਲੇ ਤੇ ਮੀਂਹ ਚ' },
      ageGuidance: {
        en: 'Child: damp-season mild wheeze (doctor-supervised!); Adult: fatty liver/bloating; Senior: water retention & joint aches in rain.',
        hi: 'बालक: वर्षा में हल्का कफ (डॉक्टर से पूछकर); वयस्क: लिवर/गैस; वरिष्ठ: सूजन व बारिश का जोड़ दर्द।',
        pa: 'ਬੱਚੇ: ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਨਾਲ; ਬਾਲਗ: ਜਿਗਰ/ਗੈਸ; ਬਜ਼ੁਰਗ: ਮੀਂਹ ਵਿੱਚ ਜੋੜ ਦਰਦ।'
      },
    },
    ayurvedaElementsChakras: {
      element: { en: 'Water + Fire (Yakrit Detoxifier)', hi: 'जल व अग्नि (यकृत शुद्धि)', pa: 'ਪਾਣੀ ਤੇ ਅੱਗ' },
      dosha: { en: 'Clears sluggish Kapha-Pitta fluid stagnation', hi: 'कफ-पित्त जनित जल अवरोध व पित्त सुस्ती दूर करे', pa: 'ਜਿਗਰ ਦੀ ਸੁਸਤੀ ਤੇ ਵਾਧੂ ਪਾਣੀ ਕੱਢੇ' },
      dhatu: { en: 'Rakta, Yakrit (Liver) & Mutra', hi: 'रक्त व यकृत', pa: 'ਰਕਤ ਤੇ ਜਿਗਰ' },
      chakra: { en: 'Manipura (Liver/Bile Center)', hi: 'मणिपुर चक्र', pa: 'ਮਣੀਪੁਰ ਚੱਕਰ' },
      dinacharya: { en: 'Light khichdi/green veggies, warm water, keep living rooms dry & sunlit.', hi: 'हल्की खिचड़ी, पत्तेदार सब्जियां, गुनगुना जल व हवादार सूखा कमरा।', pa: 'ਹਲਕੀ ਖਿਚੜੀ, ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ ਤੇ ਸੁੱਕਾ ਹਵਾਦਾਰ ਕਮਰਾ।' },
    },
    zodiacInfo: {
      signKey: 'taurus',
      signName: { en: 'Taurus (Vrishabh)', hi: 'वृषभ राशि', pa: 'ਵ੍ਰਿਸ਼ਭ ਰਾਸ਼ੀ' },
      dateRange: 'Apr 20 – May 20',
      birthTrait: { en: 'Steady, earth-loving constitution; benefits from brisk movement and liver lightness.', hi: 'स्थिर व धैर्यवान स्वभाव; नियमित व्यायाम व हल्का पाचन हितकर।', pa: 'ਸਥਿਰ ਸੁਭਾਅ; ਕਸਰਤ ਤੇ ਹਲਕਾ ਜਿਗਰ ਲਾਭਕਾਰੀ।' },
    },
    labCorrelations: {
      en: 'Key educational parallel when reviewing Liver Enzymes (ALT/SGPT, AST, Bilirubin), HbA1c/Glucose, and Creatinine/Kidney reviews (never self-treat kidney disease!).',
      hi: 'लिवर जांच (SGPT/SGOT/बिलिरुबिन), HbA1c व शुगर रिपोर्ट के साथ पूरक अध्ययन।',
      pa: 'ਲਿਵਰ (SGPT/ਬਿਲੀਰੂਬਿਨ), HbA1c ਅਤੇ ਸ਼ੂਗਰ ਰਿਪੋਰਟ ਨਾਲ ਸਹਾਇਕ ਜਾਣਕਾਰੀ।',
    },
  },
  'silicea': {
    saltId: 'silicea',
    physicalFacialTongue: {
      en: 'Face: Fine glossy/polished "glassy" forehead, premature deep vertical lines, hollow temples, crow’s feet. Tongue: Cracked or indurated edges. Tissues: Nails, hair, skin sheen, connective tissue.',
      hi: 'चेहरा: माथे पर कांच जैसी बारीक चमक, समय से पहले गहरी लकीरें, आंख के कोनों पर झुर्रियां। जीभ: किनारों पर हल्का कठोरपन/दरार। ऊतक: बाल, नाखून व त्वचा।',
      pa: 'ਚਿਹਰਾ: ਮੱਥੇ ਤੇ ਸ਼ੀਸ਼ੇ ਵਰਗੀ ਚਮਕ, ਬਾਰੀਕ ਝੁਰੜੀਆਂ। ਜੀਭ: ਤਰੇੜਾਂ ਵਾਲੀ। ਟਿਸ਼ੂ: ਵਾਲ ਤੇ ਨਹੁੰ।',
    },
    mentalEmotional: {
      en: 'Quiet lack of self-confidence, dread of public speaking or failing despite high capability; supports calm inner backbone and dignity.',
      hi: 'योग्यता होते हुए भी आत्मविश्वास की कमी या मंच/चर्चा से झिझक। भीतर स्थिर साहस व दृढ़ता जगाता है।',
      pa: 'ਕਾਬਲੀਅਤ ਹੁੰਦੇ ਹੋਏ ਵੀ ਆਤਮ-ਵਿਸ਼ਵਾਸ ਦੀ ਕਮੀ। ਅੰਦਰੂਨੀ ਦ੍ਰਿੜ੍ਹਤਾ ਵਧਾਉਂਦਾ ਹੈ।',
    },
    educationLearning: {
      en: 'Wonderful for bright shy learners who over-prepare yet freeze before presentations, interviews, or viva exams.',
      hi: 'प्रतिभाशाली पर संकोची छात्रों में प्रस्तुति, साक्षात्कार व मौखिक परीक्षा के समय आत्मबल बढ़ाता है।',
      pa: 'ਸੰਕੋਚੀ ਵਿਦਿਆਰਥੀਆਂ ਵਿੱਚ ਇੰਟਰਵਿਊ ਤੇ ਪ੍ਰੈਜ਼ੈਂਟੇਸ਼ਨ ਦਾ ਹੌਸਲਾ ਵਧਾਉਂਦਾ ਹੈ।',
    },
    relationshipsHarmony: {
      en: 'Helps gentle people express honest boundaries calmly rather than yielding silently.',
      hi: 'संकोच के कारण चुप रहने के बजाय शांत व सम्मानजनक रूप से अपनी बात रखने में सहायक।',
      pa: 'ਝਿਜਕ ਛੱਡ ਕੇ ਸਤਿਕਾਰ ਨਾਲ ਆਪਣੀ ਗੱਲ ਕਹਿਣ ਵਿੱਚ ਸਹਾਇਕ।',
    },
    cravingsAversions: {
      en: 'Chilly person; prefers warm comforting foods and covering head/neck; sensitive to cold winds and drafts.',
      hi: 'ठंड अधिक लगती है; गर्म भोजन व सिर/गला ढकना पसंद; ठंडी हवा से तुरंत जुकाम/सिरदर्द।',
      pa: 'ਠੰਢ ਜ਼ਿਆਦਾ ਲੱਗਦੀ ਹੈ; ਗਰਮ ਖਾਣਾ ਤੇ ਸਿਰ ਢੱਕਣਾ ਪਸੰਦ।',
    },
    saltRelationships: {
      synergyIds: ['calc-fluor', 'calc-sulph'],
      followUpIds: ['kali-phos', 'nat-mur'],
      cautionNote: {
        en: 'Traditional caution: Silicea promotes expulsion of foreign splinters—use strictly under practitioner supervision if you have surgical implants, stents, or pacemakers.',
        hi: 'पारंपरिक सावधानी: यदि शरीर में सर्जिकल इम्प्लांट, स्टेंट या पेसमेकर है तो सिलीशिया का उपयोग केवल चिकित्सक की देखरेख में ही करें।',
        pa: 'ਰਵਾਇਤੀ ਸਾਵਧਾਨੀ: ਸਰਜੀਕਲ ਇਮਪਲਾਂਟ ਜਾਂ ਪੇਸਮੇਕਰ ਹੋਣ ਤੇ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਬਿਨਾਂ ਨਾ ਵਰਤੋ।',
      },
      potencyCompare: {
        en: '6X for brittle nails, hair strength & fine skin wrinkles; 12X for slow stubborn tissue hardening.',
        hi: '6X कमजोर नाखून, बाल व त्वचा झुर्रियों हेतु; 12X पुरानी कठोर समस्याओं हेतु।',
        pa: '6X ਕਮਜ਼ੋਰ ਨਹੁੰ, ਵਾਲ ਤੇ ਝੁਰੜੀਆਂ ਲਈ; 12X ਪੁਰਾਣੀ ਸਮੱਸਿਆ ਲਈ।',
      },
      recommendedBCs: ['BC-20', 'BC-17'],
    },
    timeSeasonsAges: {
      peakMonths: { en: 'November–December (Cold Winter Onset)', hi: 'नवंबर–दिसंबर (शीत)', pa: 'ਨਵੰਬਰ–ਦਸੰਬਰ' },
      season: { en: 'Winter cold, drafts & damp chill drain warmth', hi: 'सर्द हवाओं व ठंड से समस्या बढ़े', pa: 'ਠੰਢੀ ਹਵਾ ਵਿੱਚ ਸਮੱਸਿਆ ਵਧੇ' },
      worstTime: { en: 'Full/New moon phases, morning cold, uncovering head', hi: 'सर्द सुबह व सिर खुला रहने पर', pa: 'ਸਵੇਰ ਦੀ ਠੰਢ ਤੇ ਸਿਰ ਖੁੱਲ੍ਹਾ ਰਹਿਣ ਤੇ' },
      ageGuidance: {
        en: 'Child: frequent mild colds/shyness; Adult: hair fall/nails/early lines; Senior: connective resilience & warmth.',
        hi: 'बालक: बार-बार ठंड लगना; वयस्क: बाल व नाखून स्वास्थ्य; वरिष्ठ: ऊतक मज़बूती व गर्माहट।',
        pa: 'ਬੱਚੇ: ਠੰਢ ਲੱਗਣੀ; ਬਾਲਗ: ਵਾਲ ਤੇ ਨਹੁੰ; ਬਜ਼ੁਰਗ: ਟਿਸ਼ੂ ਮਜ਼ਬੂਤੀ।'
      },
    },
    ayurvedaElementsChakras: {
      element: { en: 'Earth + Light/Ether (Quartz Structure)', hi: 'पृथ्वी व तेज/आकाश', pa: 'ਧਰਤੀ ਤੇ ਆਕਾਸ਼' },
      dosha: { en: 'Grounds delicate Vata coldness & weakness', hi: 'शीत वात व धातु क्षीणता को सहारा दे', pa: 'ਠੰਢੇ ਵਾਤ ਨੂੰ ਮਜ਼ਬੂਤੀ ਦੇਵੇ' },
      dhatu: { en: 'Asthi (Nails/Hair) & Tvak (Dermis)', hi: 'अस्थि (बाल/नाखून) व त्वचा', pa: 'ਵਾਲ, ਨਹੁੰ ਤੇ ਚਮੜੀ' },
      chakra: { en: 'Ajna & Sahasrara (Clarity)', hi: 'आज्ञा व सहस्रार', pa: 'ਆਗਿਆ ਚੱਕਰ' },
      dinacharya: { en: 'Silica-rich oats, millet, cucumber skin, sesame, keep ears/neck warm in winter.', hi: 'ओट्स, बाजरा, तिल, खीरा व सर्दियों में सिर/गला ढककर रखें।', pa: 'ਓਟਸ, ਬਾਜਰਾ, ਤਿਲ, ਖੀਰਾ ਤੇ ਸਿਰ ਢੱਕ ਕੇ ਰੱਖੋ।' },
    },
    zodiacInfo: {
      signKey: 'sagittarius',
      signName: { en: 'Sagittarius (Dhanu)', hi: 'धनु राशि', pa: 'ਧਨੁ ਰਾਸ਼ੀ' },
      dateRange: 'Nov 22 – Dec 21',
      birthTrait: { en: 'Idealistic truth-seeker; silica strengthens outward follow-through and vitality.', hi: 'सत्यप्रेमी व दूरदर्शी स्वभाव; आंतरिक साहस व संरचना में सिलीशिया सहायक।', pa: 'ਸੱਚ ਪ੍ਰੇਮੀ ਤੇ ਦੂਰਦਰਸ਼ੀ ਸੁਭਾਅ; ਸਰੀਰਕ ਮਜ਼ਬੂਤੀ ਲਾਭਕਾਰੀ।' },
    },
    labCorrelations: {
      en: 'Supportive educational reference alongside hair/nail nutrient checks (Biotin, Ferritin, Zinc, Vitamin D, TSH).',
      hi: 'बाल व नाखून संबंधी जांच (फेरिटिन, जिंक, विटामिन-D, TSH) के साथ पूरक संदर्भ।',
      pa: 'ਵਾਲ/ਨਹੁੰ ਜਾਂਚ (ਫੇਰੀਟਿਨ, ਵਿਟਾਮਿਨ-D, TSH) ਨਾਲ ਸਹਾਇਕ ਜਾਣਕਾਰੀ।',
    },
  },
};

export const ZODIAC_SALT_MAPPINGS: ZodiacSaltMapping[] = [
  { key: 'aries', symbol: '♈', signName: { en: 'Aries (Mesh)', hi: 'मेष राशि', pa: 'ਮੇਸ਼ ਰਾਸ਼ੀ' }, saltId: 'kali-phos', dateRangeLabel: { en: 'Mar 21 – Apr 19', hi: '२१ मार्च – १९ अप्रैल', pa: '21 ਮਾਰਚ – 19 ਅਪ੍ਰੈਲ' }, startMonth: 3, startDay: 21, endMonth: 4, endDay: 19, trait: { en: 'Dynamic mind & pioneer spirit — nerve fuel Kali Phos supports calm stamina.', hi: 'तेजस्वी व नेतृत्वकारी मन — काली फॉस शांत मानसिक ऊर्जा देता है।', pa: 'ਤੇਜ਼ ਦਿਮਾਗ — ਕਾਲੀ ਫ਼ਾਸ ਸ਼ਾਂਤ ਊਰਜਾ ਦਿੰਦਾ ਹੈ।' } },
  { key: 'taurus', symbol: '♉', signName: { en: 'Taurus (Vrishabh)', hi: 'वृषभ राशि', pa: 'ਵ੍ਰਿਸ਼ਭ ਰਾਸ਼ੀ' }, saltId: 'nat-sulph', dateRangeLabel: { en: 'Apr 20 – May 20', hi: '२० अप्रैल – २० मई', pa: '20 ਅਪ੍ਰੈਲ – 20 ਮਈ' }, startMonth: 4, startDay: 20, endMonth: 5, endDay: 20, trait: { en: 'Steady & grounded — Natrum Sulph clears dampness & liver sluggishness.', hi: 'स्थिर व सहनशील — नैट्रम सल्फ लिवर व जल निष्कासन हल्का रखता है।', pa: 'ਸਥਿਰ ਸੁਭਾਅ — ਨੈਟਰਮ ਸਲਫ਼ ਜਿਗਰ ਹਲਕਾ ਰੱਖਦਾ ਹੈ।' } },
  { key: 'gemini', symbol: '♊', signName: { en: 'Gemini (Mithun)', hi: 'मिथुन राशि', pa: 'ਮਿਥੁਨ ਰਾਸ਼ੀ' }, saltId: 'kali-mur', dateRangeLabel: { en: 'May 21 – Jun 20', hi: '२१ मई – २० जून', pa: '21 ਮਈ – 20 ਜੂਨ' }, startMonth: 5, startDay: 21, endMonth: 6, endDay: 20, trait: { en: 'Expressive communicator — Kali Mur supports throat, lungs & clarity.', hi: 'संवाद-कुशल — काली म्यूर श्वसन व कंठ को स्वच्छ रखता है।', pa: 'ਸੰਵਾਦ-ਕੁਸ਼ਲ — ਕਾਲੀ ਮਿਊਰ ਗਲਾ ਤੇ ਫੇਫੜੇ ਸਾਫ਼ ਰੱਖਦਾ ਹੈ।' } },
  { key: 'cancer', symbol: '♋', signName: { en: 'Cancer (Kark)', hi: 'कर्क राशि', pa: 'ਕਰਕ ਰਾਸ਼ੀ' }, saltId: 'calc-fluor', dateRangeLabel: { en: 'Jun 21 – Jul 22', hi: '२१ जून – २२ जुलाई', pa: '21 ਜੂਨ – 22 ਜੁਲਾਈ' }, startMonth: 6, startDay: 21, endMonth: 7, endDay: 22, trait: { en: 'Nurturing & protective — Calc Fluor keeps tissues elastic and resilient.', hi: 'स्नेही व संवेदनशील — कैल्केरिया फ्लोर ऊतक लचीलेपन की रक्षा करता है।', pa: 'ਮਮਤਾਮਈ ਸੁਭਾਅ — ਕੈਲਕੇਰੀਆ ਫ਼ਲੋਰ ਲਚਕ ਬਣਾਈ ਰੱਖਦਾ ਹੈ।' } },
  { key: 'leo', symbol: '♌', signName: { en: 'Leo (Singh)', hi: 'सिंह राशि', pa: 'ਸਿੰਘ ਰਾਸ਼ੀ' }, saltId: 'mag-phos', dateRangeLabel: { en: 'Jul 23 – Aug 22', hi: '२३ जुलाई – २२ अगस्त', pa: '23 ਜੁਲਾਈ – 22 ਅਗਸਤ' }, startMonth: 7, startDay: 23, endMonth: 8, endDay: 22, trait: { en: 'Radiant & warm-hearted — Mag Phos relaxes nerve & muscle tension.', hi: 'उदार व ऊर्जावान — मैग फॉस नस व मांसपेशी तनाव शांत करता है।', pa: 'ਤੇਜਸਵੀ ਸੁਭਾਅ — ਮੈਗ ਫ਼ਾਸ ਕੜਵੱਲ ਤੇ ਤਣਾਅ ਘਟਾਉਂਦਾ ਹੈ।' } },
  { key: 'virgo', symbol: '♍', signName: { en: 'Virgo (Kanya)', hi: 'कन्या राशि', pa: 'ਕੰਨਿਆ ਰਾਸ਼ੀ' }, saltId: 'kali-sulph', dateRangeLabel: { en: 'Aug 23 – Sep 22', hi: '२३ अगस्त – २२ सितंबर', pa: '23 ਅਗਸਤ – 22 ਸਤੰਬਰ' }, startMonth: 8, startDay: 23, endMonth: 9, endDay: 22, trait: { en: 'Analytical & caring — Kali Sulph supports cellular oxygen & skin.', hi: 'सूक्ष्मदर्शी व शुद्धता-प्रिय — काली सल्फ त्वचा व श्वसन संतुलन देता है।', pa: 'ਸੁਘੜ ਸੁਭਾਅ — ਕਾਲੀ ਸਲਫ਼ ਚਮੜੀ ਤੇ ਆਕਸੀਜਨ ਵਧਾਉਂਦਾ ਹੈ।' } },
  { key: 'libra', symbol: '♎', signName: { en: 'Libra (Tula)', hi: 'तुला राशि', pa: 'ਤੁਲਾ ਰਾਸ਼ੀ' }, saltId: 'nat-phos', dateRangeLabel: { en: 'Sep 23 – Oct 22', hi: '२३ सितंबर – २२ अक्टूबर', pa: '23 ਸਤੰਬਰ – 22 ਅਕਤੂਬਰ' }, startMonth: 9, startDay: 23, endMonth: 10, endDay: 22, trait: { en: 'Lover of equilibrium — Natrum Phos maintains acid-alkaline balance.', hi: 'संतुलन-प्रेमी — नैट्रम फॉस अम्ल-क्षार संतुलन बनाए रखता है।', pa: 'ਸੰਤੁਲਨ ਪ੍ਰੇਮੀ — ਨੈਟਰਮ ਫ਼ਾਸ ਤੇਜ਼ਾਬੀ-ਖਾਰੀ ਸੰਤੁਲਨ ਰੱਖਦਾ ਹੈ।' } },
  { key: 'scorpio', symbol: '♏', signName: { en: 'Scorpio (Vrishchik)', hi: 'वृश्चिक राशि', pa: 'ਵ੍ਰਿਸ਼ਚਿਕ ਰਾਸ਼ੀ' }, saltId: 'calc-sulph', dateRangeLabel: { en: 'Oct 23 – Nov 21', hi: '२३ अक्टूबर – २१ नवंबर', pa: '23 ਅਕਤੂਬਰ – 21 ਨਵੰਬਰ' }, startMonth: 10, startDay: 23, endMonth: 11, endDay: 21, trait: { en: 'Deep & transformative — Calc Sulph aids clean renewal & skin clarity.', hi: 'गहरा व दृढ़ — कैल्केरिया सल्फ ऊतक व त्वचा शुद्धि में सहायक।', pa: 'ਡੂੰਘਾ ਸੁਭਾਅ — ਕੈਲਕੇਰੀਆ ਸਲਫ਼ ਸਫਾਈ ਤੇ ਨਵੀਨੀਕਰਨ ਦਿੰਦਾ ਹੈ।' } },
  { key: 'sagittarius', symbol: '♐', signName: { en: 'Sagittarius (Dhanu)', hi: 'धनु राशि', pa: 'ਧਨੁ ਰਾਸ਼ੀ' }, saltId: 'silicea', dateRangeLabel: { en: 'Nov 22 – Dec 21', hi: '२२ नवंबर – २१ दिसंबर', pa: '22 ਨਵੰਬਰ – 21 ਦਸੰਬਰ' }, startMonth: 11, startDay: 22, endMonth: 12, endDay: 21, trait: { en: 'Philosophical explorer — Silicea supports nerve courage & hair/nails.', hi: 'ज्ञानपिपासु व सत्यप्रेमी — सिलीशिया आत्मबल व ऊतक सुदृढ़ता देता है।', pa: 'ਗਿਆਨ ਪ੍ਰੇਮੀ — ਸਿਲੀਸ਼ੀਆ ਹੌਸਲਾ ਤੇ ਵਾਲ/ਨਹੁੰ ਮਜ਼ਬੂਤ ਕਰਦਾ ਹੈ।' } },
  { key: 'capricorn', symbol: '♑', signName: { en: 'Capricorn (Makar)', hi: 'मकर राशि', pa: 'ਮਕਰ ਰਾਸ਼ੀ' }, saltId: 'calc-phos', dateRangeLabel: { en: 'Dec 22 – Jan 19', hi: '२२ दिसंबर – १९ जनवरी', pa: '22 ਦਸੰਬਰ – 19 ਜਨਵਰੀ' }, startMonth: 12, startDay: 22, endMonth: 1, endDay: 19, trait: { en: 'Disciplined builder — Calc Phos nourishes bones, teeth & stamina.', hi: 'कर्मठ व अनुशासित — कैल्केरिया फॉस अस्थि व ऊर्जा पुष्ट करता है।', pa: 'ਮਿਹਨਤੀ ਸੁਭਾਅ — ਕੈਲਕੇਰੀਆ ਫ਼ਾਸ ਹੱਡੀਆਂ ਤੇ ਤਾਕਤ ਦਿੰਦਾ ਹੈ।' } },
  { key: 'aquarius', symbol: '♒', signName: { en: 'Aquarius (Kumbh)', hi: 'कुंभ राशि', pa: 'ਕੁੰਭ ਰਾਸ਼ੀ' }, saltId: 'nat-mur', dateRangeLabel: { en: 'Jan 20 – Feb 18', hi: '२० जनवरी – १८ फरवरी', pa: '20 ਜਨਵਰੀ – 18 ਫਰਵਰੀ' }, startMonth: 1, startDay: 20, endMonth: 2, endDay: 18, trait: { en: 'Humanitarian water-bearer — Natrum Mur harmonizes cellular moisture.', hi: 'मानवतावादी व नवीन विचारों वाला — नैट्रम म्यूर जल संतुलन बनाए रखता है।', pa: 'ਨਵੇਂ ਵਿਚਾਰਾਂ ਵਾਲਾ — ਨੈਟਰਮ ਮਿਊਰ ਪਾਣੀ ਦਾ ਸੰਤੁਲਨ ਰੱਖਦਾ ਹੈ।' } },
  { key: 'pisces', symbol: '♓', signName: { en: 'Pisces (Meen)', hi: 'मीन राशि', pa: 'ਮੀਨ ਰਾਸ਼ੀ' }, saltId: 'ferr-phos', dateRangeLabel: { en: 'Feb 19 – Mar 20', hi: '१९ फरवरी – २० मार्च', pa: '19 ਫਰਵਰੀ – 20 ਮਾਰਚ' }, startMonth: 2, startDay: 19, endMonth: 3, endDay: 20, trait: { en: 'Compassionate & intuitive — Ferrum Phos carries vital oxygen & warmth.', hi: 'दयालु व आध्यात्मिक — फेरम फॉस रक्त ऑक्सीजन व ऊर्जा संचार देता है।', pa: 'ਦਿਆਲੂ ਸੁਭਾਅ — ਫੇਰਮ ਫ਼ਾਸ ਆਕਸੀਜਨ ਤੇ ਗਰਮੀ ਦਾ ਸੰਚਾਰ ਕਰਦਾ ਹੈ।' } },
];

export function calculateZodiacSaltFromDob(dobString: string): ZodiacSaltMapping | null {
  if (!dobString) return null;
  const parts = dobString.split('-');
  if (parts.length !== 3) return null;
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  if (!month || !day) return null;

  for (const z of ZODIAC_SALT_MAPPINGS) {
    if (z.startMonth <= z.endMonth) {
      if (
        (month === z.startMonth && day >= z.startDay) ||
        (month === z.endMonth && day <= z.endDay) ||
        (month > z.startMonth && month < z.endMonth)
      ) {
        return z;
      }
    } else {
      // Capricorn spans Dec–Jan
      if (
        (month === z.startMonth && day >= z.startDay) ||
        (month === z.endMonth && day <= z.endDay)
      ) {
        return z;
      }
    }
  }
  return null;
}

export const FIRST_AID_QUICK_CARDS: FirstAidQuickCard[] = [
  {
    id: 'fa_acidity',
    title: { en: 'Sudden Acidity & Sour Belching', hi: 'अचानक एसिडिटी व खट्टी डकार', pa: 'ਅਚਾਨਕ ਐਸਿਡਿਟੀ ਤੇ ਖੱਟੇ ਡਕਾਰ' },
    situation: { en: 'After heavy, spicy, or oily meal', hi: 'भारी या तले भोजन के बाद जलन', pa: 'ਭਾਰੀ ਜਾਂ ਤਲੇ ਖਾਣੇ ਤੋਂ ਬਾਅਦ' },
    saltIds: ['nat-phos'],
    bcCode: 'BC-25',
    actionTip: { en: 'Dissolve 4 tablets of 6X in lukewarm water; sit upright & sip plain water.', hi: '6X की ४ गोलियां गुनगुने पानी में घोलें व सीधा बैठें।', pa: '6X ਦੀਆਂ 4 ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲੋ।' },
    redFlag: { en: 'Chest pressure/sweating/arm pain = call emergency!', hi: 'सीने में दबाव/पसीना हो तो तुरंत अस्पताल!', pa: 'ਛਾਤੀ ਵਿੱਚ ਦਰਦ/ਪਸੀਨਾ = ਤੁਰੰਤ ਹਸਪਤਾਲ!' },
  },
  {
    id: 'fa_cramps',
    title: { en: 'Muscle, Leg or Period Cramps', hi: 'ऐंठन, मरोड़ या माहवारी दर्द', pa: 'ਕੜਵੱਲ, ਮਰੋੜ ਜਾਂ ਮਹਾਵਾਰੀ ਦਰਦ' },
    situation: { en: 'Sharp spasms eased by warmth', hi: 'गर्म सिकाई से घटने वाली ऐंठन', pa: 'ਗਰਮ ਸਿਕਾਈ ਨਾਲ ਘਟਣ ਵਾਲੀ ਖਿੱਚ' },
    saltIds: ['mag-phos'],
    bcCode: 'BC-15',
    actionTip: { en: '4 tablets 6X dissolved in a cup of warm water ("hot Mag Phos"), sip slowly.', hi: '४ गोलियां गर्म पानी में घोलकर धीरे-धीरे पिएं।', pa: '4 ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਹੌਲੀ-ਹੌਲੀ ਪੀਓ।' },
    redFlag: { en: 'Severe sudden belly pain/fever = ER!', hi: 'तेज़ असहनीय पेट दर्द व बुखार = डॉक्टर!', pa: 'ਤੇਜ਼ ਪੇਟ ਦਰਦ/ਬੁਖਾਰ = ਡਾਕਟਰ!' },
  },
  {
    id: 'fa_headache',
    title: { en: 'Stress / Sun Headache', hi: 'तनाव या धूप का सिरदर्द', pa: 'ਤਣਾਅ ਜਾਂ ਧੁੱਪ ਦਾ ਸਿਰਦਰਦ' },
    situation: { en: 'Screen strain, skipped rest, or bright sun', hi: 'स्क्रीन, थकान या तेज़ धूप से', pa: 'ਸਕ੍ਰੀਨ, ਥਕਾਵਟ ਜਾਂ ਧੁੱਪ ਨਾਲ' },
    saltIds: ['kali-phos', 'nat-mur'],
    bcCode: 'BC-12',
    actionTip: { en: 'Rest eyes away from screens, hydrate well, dissolve 4 tablets 6X.', hi: 'आंखों को विश्राम दें, जल पिएं व ४ गोलियां घोलकर लें।', pa: 'ਅੱਖਾਂ ਨੂੰ ਆਰਾਮ ਦਿਓ, ਪਾਣੀ ਪੀਓ।' },
    redFlag: { en: 'Sudden worst headache/vision loss/vomiting = ER!', hi: 'अचानक बेकाबू दर्द या उल्टी/धुंधला दिखना = अस्पताल!', pa: 'ਅਚਾਨਕ ਤੇਜ਼ ਸਿਰਦਰਦ/ਉਲਟੀ = ਹਸਪਤਾਲ!' },
  },
  {
    id: 'fa_cold_start',
    title: { en: 'Early Cold, Sore Throat', hi: 'शुरुआती सर्दी व गले में खराश', pa: 'ਸ਼ੁਰੂਆਤੀ ਜ਼ੁਕਾਮ ਤੇ ਗਲਾ ਖਰਾਬ' },
    situation: { en: 'First 24 hours with redness/mild warmth', hi: 'प्रथम २४ घंटे, हल्की लाली या खराश', pa: 'ਪਹਿਲੇ 24 ਘੰਟੇ ਹਲਕੀ ਲਾਲੀ' },
    saltIds: ['ferr-phos', 'kali-mur'],
    bcCode: 'BC-6',
    actionTip: { en: 'Warm salt-water gargle + rest + 6X support.', hi: 'गुनगुने नमक पानी के गरारे व विश्राम।', pa: 'ਕੋਸੇ ਨਮਕ ਪਾਣੀ ਦੇ ਗਰਾਰੇ ਤੇ ਆਰਾਮ।' },
    redFlag: { en: 'Fever >104°F or difficulty breathing = ER!', hi: '१०४°F बुखार या सांस की तकलीफ = अस्पताल!', pa: '104°F ਬੁਖਾਰ ਜਾਂ ਸਾਹ ਤਕਲੀਫ਼ = ਹਸਪਤਾਲ!' },
  },
  {
    id: 'fa_watery_sneeze',
    title: { en: 'Watery Sneezing & Dry Lips', hi: 'पानी जैसी छींकें व सूखे होंठ', pa: 'ਪਾਣੀ ਵਰਗੀਆਂ ਛਿੱਕਾਂ ਤੇ ਸੁੱਕੇ ਬੁੱਲ੍ਹ' },
    situation: { en: 'Clear watery nasal drip', hi: 'पतला पानी जैसा स्राव', pa: 'ਪਤਲਾ ਪਾਣੀ ਵਰਗਾ ਰਸਾਅ' },
    saltIds: ['nat-mur'],
    bcCode: 'BC-5',
    actionTip: { en: 'Steam inhalation and steady warm water sips.', hi: 'हल्की भाप व गुनगुना पानी लें।', pa: 'ਭਾਫ ਲਓ ਤੇ ਕੋਸਾ ਪਾਣੀ ਪੀਓ।' },
    redFlag: { en: 'High fever or yellow-green infection = doctor.', hi: 'तेज़ बुखार या गंभीर संक्रमण पर डॉक्टर से मिलें।', pa: 'ਤੇਜ਼ ਬੁਖਾਰ ਵਿੱਚ ਡਾਕਟਰ ਨੂੰ ਮਿਲੋ।' },
  },
  {
    id: 'fa_sprain_bump',
    title: { en: 'Minor Bump, Strain or Sprain', hi: 'हल्की चोट, मोच या सूजन', pa: 'ਹਲਕੀ ਸੱਟ, ਮੋਚ ਜਾਂ ਸੋਜ' },
    situation: { en: 'Mild everyday bruise or overstretched ankle', hi: 'सामान्य खिंचाव या गुम चोट', pa: 'ਆਮ ਖਿੱਚ ਜਾਂ ਮੋਚ' },
    saltIds: ['ferr-phos', 'calc-fluor'],
    bcCode: 'BC-19',
    actionTip: { en: 'RICE care (Rest, Ice/Cool pack, Compression, Elevation).', hi: 'विश्राम, ठंडी सिकाई व हल्का सहारा दें।', pa: 'ਆਰਾਮ ਤੇ ਠੰਢੀ ਸਿਕਾਈ।' },
    redFlag: { en: 'Severe deformity or inability to bear weight = X-ray/ER.', hi: 'अधिक सूजन या हिलने में असमर्थता = अस्पताल।', pa: 'ਭਾਰੀ ਸੋਜ = ਡਾਕਟਰ।' },
  },
  {
    id: 'fa_exam_nerves',
    title: { en: 'Exam Anxiety & Sleepless Mind', hi: 'परीक्षा चिंता व नींद न आना', pa: 'ਪ੍ਰੀਖਿਆ ਚਿੰਤਾ ਤੇ ਨੀਂਦ ਦੀ ਕਮੀ' },
    situation: { en: 'Mental burnout or racing thoughts at night', hi: 'अधिक पढ़ाई या विचारों की उधेड़बुन', pa: 'ਮਾਨਸਿਕ ਥਕਾਵਟ' },
    saltIds: ['kali-phos'],
    bcCode: 'BC-24',
    actionTip: { en: 'Slow deep breathing (4-7-8), put screens away 45 min before bed.', hi: 'गहरी श्वास व सोने से पूर्व स्क्रीन बंद करें।', pa: 'ਡੂੰਘਾ ਸਾਹ ਤੇ ਸੌਣ ਤੋਂ ਪਹਿਲਾਂ ਫੋਨ ਦੂਰ।' },
    redFlag: { en: 'Severe panic/crisis = seek medical support.', hi: 'गंभीर घबराहट पर विशेषज्ञ से मिलें।', pa: 'ਗੰਭੀਰ ਤਣਾਅ ਤੇ ਡਾਕਟਰ ਨੂੰ ਮਿਲੋ।' },
  },
  {
    id: 'fa_bloating',
    title: { en: 'Gas, Bloating & Heavy Liver', hi: 'गैस, पेट फूलना व भारीपन', pa: 'ਗੈਸ, ਅਫਾਰਾ ਤੇ ਭਾਰੀਪਨ' },
    situation: { en: 'Sluggish digestion after rich/damp meals', hi: 'भारी भोजन या नमी के बाद पेट भारी', pa: 'ਭਾਰੀ ਖਾਣੇ ਤੋਂ ਬਾਅਦ' },
    saltIds: ['nat-sulph', 'nat-phos'],
    bcCode: 'BC-25',
    actionTip: { en: '10-minute gentle walk after eating + warm water.', hi: 'भोजन के बाद १० मिनट टहलें व गुनगुना पानी लें।', pa: 'ਖਾਣੇ ਤੋਂ ਬਾਅਦ 10 ਮਿੰਟ ਸੈਰ।' },
    redFlag: { en: 'Severe pain, persistent vomiting, jaundice = ER.', hi: 'तेज़ दर्द/उल्टी/पीलिया = तुरंत डॉक्टर।', pa: 'ਤੇਜ਼ ਦਰਦ/ਪੀਲੀਆ = ਡਾਕਟਰ।' },
  },
  {
    id: 'fa_constipation',
    title: { en: 'Occasional Dry Constipation', hi: 'सामान्य सूखी कब्ज', pa: 'ਆਮ ਸੁੱਕੀ ਕਬਜ਼' },
    situation: { en: 'Hard dry stools from low fiber/water', hi: 'कम पानी व फाइबर से कठोर मल', pa: 'ਘੱਟ ਪਾਣੀ ਤੇ ਫਾਈਬਰ ਨਾਲ' },
    saltIds: ['nat-mur', 'calc-fluor'],
    bcCode: 'BC-4',
    actionTip: { en: 'Warm water on waking, soaked raisins/figs, fiber-rich diet.', hi: 'सुबह गुनगुना पानी, भीगी किशमिश/अंजीर व रेशेदार आहार।', pa: 'ਸਵੇਰੇ ਕੋਸਾ ਪਾਣੀ, ਭਿੱਜੀ ਸੌਗੀ।' },
    redFlag: { en: 'Blood in stool or severe blockage pain = doctor.', hi: 'मल में रक्त या असहनीय दर्द = डॉक्टर।', pa: 'ਖੂਨ ਆਵੇ ਤਾਂ ਡਾਕਟਰ।' },
  },
  {
    id: 'fa_skin_pimple',
    title: { en: 'Minor Acne / Slow-Healing Spot', hi: 'सामान्य दाने या मुंहासे', pa: 'ਆਮ ਫਿਨਸੀਆਂ ਜਾਂ ਦਾਣੇ' },
    situation: { en: 'Small oily blemish without spreading heat', hi: 'हल्के तैलीय दाने', pa: 'ਹਲਕੇ ਤੇਲੀ ਦਾਣੇ' },
    saltIds: ['calc-sulph', 'silicea'],
    bcCode: 'BC-20',
    actionTip: { en: 'Do not squeeze; keep skin clean & hydrated.', hi: 'दाने न दबाएं; साफ चेहरा व हल्का आहार रखें।', pa: 'ਦਾਣੇ ਨਾ ਦਬਾਓ; ਚਿਹਰਾ ਸਾਫ਼ ਰੱਖੋ।' },
    redFlag: { en: 'Spreading redness, hot swelling, fever = doctor!', hi: 'फैलती लाली व बुखार = तुरंत डॉक्टर!', pa: 'ਫੈਲਦੀ ਲਾਲੀ ਤੇ ਬੁਖਾਰ = ਡਾਕਟਰ!' },
  },
  {
    id: 'fa_fatigue',
    title: { en: 'Post-Illness Weakness & Fatigue', hi: 'बीमारी के बाद कमजोरी व थकान', pa: 'ਬਿਮਾਰੀ ਤੋਂ ਬਾਅਦ ਕਮਜ਼ੋਰੀ' },
    situation: { en: 'Recovering gently after mild flu/overwork', hi: 'हल्के बुखार या श्रम के बाद उबरना', pa: 'ਹਲਕੇ ਬੁਖਾਰ ਤੋਂ ਬਾਅਦ' },
    saltIds: ['calc-phos', 'ferr-phos', 'kali-phos'],
    bcCode: 'BC-28',
    actionTip: { en: 'Light moong dal soup, morning sunlight, extra rest.', hi: 'मूंग दाल सूप, सुबह की धूप व पर्याप्त आराम।', pa: 'ਮੂੰਗ ਦਾਲ ਸੂਪ ਤੇ ਆਰਾਮ।' },
    redFlag: { en: 'Fainting, severe breathlessness, pale lips = ER.', hi: 'बेहोशी या सांस फूलना = अस्पताल।', pa: 'ਬੇਹੋਸ਼ੀ ਜਾਂ ਸਾਹ ਫੁੱਲਣਾ = ਹਸਪਤਾਲ।' },
  },
  {
    id: 'fa_dandruff_itch',
    title: { en: 'Dry Flaky Scalp / Mild Itch', hi: 'रूसी व हल्की सूखी खुजली', pa: 'ਸਿਕਰੀ ਤੇ ਹਲਕੀ ਖੁਜਲੀ' },
    situation: { en: 'Seasonal flaking worse in warm rooms', hi: 'मौसम अनुसार पपड़ी/रूसी', pa: 'ਮੌਸਮੀ ਸਿਕਰੀ' },
    saltIds: ['kali-sulph'],
    bcCode: 'BC-20',
    actionTip: { en: 'Gentle lukewarm wash, fresh air, avoid harsh hot water on scalp.', hi: 'गुनगुने पानी से स्नान, अधिक गर्म पानी से बचें।', pa: 'ਕੋਸੇ ਪਾਣੀ ਨਾਲ ਧੋਵੋ, ਤੇਜ਼ ਗਰਮ ਪਾਣੀ ਨਾ ਵਰਤੋ।' },
    redFlag: { en: 'Oozing infection or severe rash = dermatologist.', hi: 'संक्रमण या गंभीर चकत्ते = डॉक्टर।', pa: 'ਇਨਫੈਕਸ਼ਨ ਤੇ ਡਾਕਟਰ।' },
  },
];
