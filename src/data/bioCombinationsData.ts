import { BioCombination } from '../types';

export const BIO_COMBINATIONS: BioCombination[] = [
  {
    number: 1,
    code: 'BC-1',
    title: {
      en: 'Anemia & Hemoglobin Deficiency',
      hi: 'रक्ताल्पता व हीमोग्लोबिन वर्धक (Anemia)',
      pa: 'ਖੂਨ ਦੀ ਕਮੀ ਅਤੇ ਹੀਮੋਗਲੋਬਿਨ ਘਾਟ',
    },
    category: 'general',
    composition: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'nat-mur', potency: '3X' },
      { saltId: 'kali-phos', potency: '3X' },
    ],
    indications: {
      en: [
        'Lack of vitality, pale complexion, emaciation, and poor appetite.',
        'Low hemoglobin count, post-illness weakness, and general debility.',
        'Weariness in young girls and growing children.',
      ],
      hi: [
        'स्फूर्ति का अभाव, चेहरे का पीलापन, दुर्बलता एवं भूख की कमी।',
        'हीमोग्लोबिन की कमी, रोगोपरांत कमजोरी व थकान।',
        'किशोरावस्था एवं बच्चों में रक्त निर्माण की मंदता।',
      ],
      pa: [
        'ਸਰੀਰਕ ਕਮਜ਼ੋਰੀ, ਚਿਹਰੇ ਦਾ ਪੀਲਾਪਣ ਅਤੇ ਭੁੱਖ ਨਾ ਲੱਗਣਾ।',
        'ਹੀਮੋਗਲੋਬਿਨ ਦੀ ਕਮੀ ਅਤੇ ਬਿਮਾਰੀ ਤੋਂ ਬਾਅਦ ਦੀ ਕਮਜ਼ੋਰੀ।',
        'ਵਧਦੇ ਬੱਚਿਆਂ ਚ ਖੂਨ ਦੀ ਘਾਟ।',
      ],
    },
    dosage: {
      en: 'Adults: 4 tablets 3 times daily. Children: 2 tablets dissolved in warm water.',
      hi: 'वयस्क: ४ गोलियां दिन में ३ बार। बच्चे: २ गोलियां गुनगुने पानी में घोलकर।',
      pa: 'ਬਾਲਗ: ੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ੩ ਵਾਰ। ਬੱਚੇ: ੨ ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਚ।',
    },
    clinicalNote: {
      en: 'Synergistic iron-phosphate and calcium-phosphate matrix rebuilds erythrocyte cell walls without gastric irritation.',
      hi: 'फेरम फॉस और कैल्केरिया फॉस का यह योग पेट को बिना नुकसान पहुँचाए लाल रक्त कोशिकाओं का पुनर्निर्माण करता है।',
      pa: 'ਇਹ ਸੁਮੇਲ ਪੇਟ ਨੂੰ ਬਿਨਾਂ ਖਰਾਬ ਕੀਤੇ ਲਾਲ ਖੂਨ ਸੈੱਲਾਂ ਨੂੰ ਬਣਾਉਂਦਾ ਹੈ।',
    },
  },
  {
    number: 2,
    code: 'BC-2',
    title: {
      en: 'Bilious Vomiting & Sick Headache',
      hi: 'पित्त वमन, जी मिचलाना व सिरदर्द',
      pa: 'ਪਿੱਤ ਦੀ ਉਲਟੀ ਤੇ ਸਿਰਦਰਦ',
    },
    category: 'digestive',
    composition: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'nat-mur', potency: '3X' },
      { saltId: 'nat-sulph', potency: '3X' },
    ],
    indications: {
      en: [
        'Bitter, greenish or sour bilious vomiting with headache.',
        'Nausea, dizziness, sour eructations, and liver sluggishness.',
        'Digestive headaches from dietary indiscretions or fatty food.',
      ],
      hi: [
        'कड़वी, हरी या खट्टी पित्त की उल्टी व सिरदर्द।',
        'जी मिचलाना, चक्कर आना, खट्टी डकारें व यकृत की सुस्ती।',
        'तले-भुने भोजन से उत्पन्न उदर विकार व सिरदर्द।',
      ],
      pa: [
        'ਹਰੇ ਜਾਂ ਕੌੜੇ ਪਿੱਤ ਦੀ ਉਲਟੀ ਅਤੇ ਸਿਰ ਭਾਰਾ ਹੋਣਾ।',
        'ਜੀਅ ਕੱਚਾ ਹੋਣਾ, ਚੱਕਰ ਅਤੇ ਖੱਟੇ ਡਕਾਰ।',
        'ਤੇਲ ਵਾਲੇ ਖਾਣੇ ਨਾਲ ਪੇਟ ਖਰਾਬੀ।',
      ],
    },
    dosage: {
      en: '4 tablets dissolved in warm water every 2 hours in acute attacks, then 3 times daily.',
      hi: 'तीव्र अवस्था में ४ गोलियां गुनगुने पानी में हर २ घंटे पर, बाद में दिन में ३ बार।',
      pa: 'ਤੇਜ਼ ਤਕਲੀਫ ਚ ੪ ਗੋਲੀਆਂ ਹਰ ੨ ਘੰਟੇ ਬਾਅਦ, ਫਿਰ ਦਿਨ ਚ ੩ ਵਾਰ।',
    },
    clinicalNote: {
      en: 'Natrum Sulph acts as the premier eliminator of excess water and bile secretions from the hepatic parenchyma.',
      hi: 'नेट्रम सल्फ यकृत से अतिरिक्त पित्त को निष्कासित कर पाचन तंत्र को संतुलित करता है।',
      pa: 'ਨੈਟਰਮ ਸਲਫ ਲਿਵਰ ਤੋਂ ਵਾਧੂ ਪਿੱਤ ਨੂੰ ਬਾਹਰ ਕੱਢਦਾ ਹੈ।',
    },
  },
  {
    number: 3,
    code: 'BC-3',
    title: {
      en: 'Colic & Intestinal Cramps',
      hi: 'उदर शूल, पेट मरोड़ व गैस की ऐंठन',
      pa: 'ਪੇਟ ਦਾ ਦਰਦ, ਕੜਵੱਲ ਅਤੇ ਗੈਸ',
    },
    category: 'digestive',
    composition: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
      { saltId: 'nat-sulph', potency: '3X' },
    ],
    indications: {
      en: [
        'Violent abdominal cramping, flatulence, gas colic, and shooting pain.',
        'Pain relieved by bending double, hot applications, and firm pressure.',
        'Infantile colic, gas distension, and intestinal spasmodic contractions.',
      ],
      hi: [
        'पेट में तीव्र मरोड़, ऐंठनदार दर्द व पेट का फूलना।',
        'आगे झुकने, गर्म सिकाई एवं जोर से दबाने पर आराम।',
        'बच्चों के पेट में गैस, पेट का भारीपन व मरोड़।',
      ],
      pa: [
        'ਪੇਟ ਚ ਤਿੱਖਾ ਕੜਵੱਲ, ਗੈਸ ਅਤੇ ਦਰਦ।',
        'ਦੋਹਰੇ ਹੋਣ ਅਤੇ ਗਰਮ ਸੇਕ ਨਾਲ ਅਰਾਮ।',
        'ਛੋਟੇ ਬੱਚਿਆਂ ਦੇ ਪੇਟ ਦੀ ਗੈਸ ਤੇ ਮਰੋੜ।',
      ],
    },
    dosage: {
      en: '4 tablets dissolved in hot water, sip every 15-30 minutes until relieved.',
      hi: '४ गोलियां गर्म पानी में घोलकर हर १५-३० मिनट पर घूंट-घूंट पिएं जब तक दर्द शांत न हो।',
      pa: '੪ ਗੋਲੀਆਂ ਗਰਮ ਪਾਣੀ ਚ ਘੋਲ ਕੇ ਹਰ ੧੫-੩੦ ਮਿੰਟ ਬਾਅਦ ਲਵੋ।',
    },
    clinicalNote: {
      en: 'Magnesia Phos is the anti-spasmodic powerhouse; hot water accelerates its bio-absorption directly across mucosal nerves.',
      hi: 'मैग्नेशिया फॉस नसों व मांसपेशियों की ऐंठन को गर्म पानी की सहायता से तुरंत शांत करता है।',
      pa: 'ਮੈਗਨੀਸ਼ੀਆ ਫਾਸ ਗਰਮ ਪਾਣੀ ਨਾਲ ਨਸਾਂ ਦੇ ਕੜਵੱਲ ਨੂੰ ਛੇਤੀ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    number: 4,
    code: 'BC-4',
    title: {
      en: 'Constipation & Bowel Inertia',
      hi: 'कब्जियत, मल शुष्कता व आंत्र सुस्ती',
      pa: 'ਕਬਜ਼ ਅਤੇ ਪੇਟ ਸਾਫ ਨਾ ਹੋਣਾ',
    },
    category: 'digestive',
    composition: [
      { saltId: 'calc-fluor', potency: '3X' },
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'nat-mur', potency: '3X' },
      { saltId: 'silicea', potency: '6X' },
    ],
    indications: {
      en: [
        'Dry, hard, knotty stools with dull headache and foul breath.',
        'Atony of intestinal mucosa, painful defecation with fissures or hemorrhoids.',
        'Chronic constipation caused by sedentary lifestyle or lack of moisture.',
      ],
      hi: [
        'सूखा, कठोर, गांठदार मल; सिर में भारीपन व मुंह की दुर्गंध।',
        'आंतों की मांसपेशियों का ढीलापन, मल त्याग में कष्ट व बिवाइयां।',
        'दीर्घकालिक कब्ज तथा तरल पदार्थों के असंतुलन से उत्पन्न विकार।',
      ],
      pa: [
        'ਸੁੱਕਾ ਤੇ ਸਖ਼ਤ ਮਲ, ਸਿਰ ਭਾਰਾ ਤੇ ਸਾਹ ਚ ਬਦਬੂ।',
        'ਅੰਤੜੀਆਂ ਦੀ ਕਮਜ਼ੋਰੀ ਅਤੇ ਕਬਜ਼ ਦੀ ਪੁਰਾਣੀ ਸਮੱਸਿਆ।',
        'ਮਲ ਤਿਆਗਣ ਸਮੇਂ ਦਰਦ ਤੇ ਚੀਰੇ।',
      ],
    },
    dosage: {
      en: '4 tablets at bedtime and 4 in the morning with lukewarm water.',
      hi: '४ गोलियां रात को सोते समय और ४ गोलियां सुबह गुनगुने पानी के साथ।',
      pa: '੪ ਗੋਲੀਆਂ ਰਾਤ ਨੂੰ ਸੌਣ ਵੇਲੇ ਅਤੇ ੪ ਸਵੇਰੇ ਕੋਸੇ ਪਾਣੀ ਨਾਲ।',
    },
    clinicalNote: {
      en: 'Calc Fluor restores muscular contractility to the lower bowel while Natrum Mur replenishes mucosal moisture balance.',
      hi: 'कैल्केरिया फ्लोर आंतों की लोच लौटाता है और नेट्रम म्यूर मल को चिकनाई प्रदान करता है।',
      pa: 'ਕੈਲਕੇਰੀਆ ਫਲੋਰ ਅੰਤੜੀਆਂ ਨੂੰ ਤਾਕਤ ਦਿੰਦਾ ਹੈ ਅਤੇ ਨੈਟਰਮ ਮਿਊਰ ਨਮੀ ਬਣਾਉਂਦਾ ਹੈ।',
    },
  },
  {
    number: 5,
    code: 'BC-5',
    title: {
      en: 'Coryza, Nasal Catarrh & Sneezing',
      hi: 'जुकाम, बहती नाक व लगातार छींकें',
      pa: 'ਜ਼ੁਕਾਮ, ਨੱਕ ਵਗਣਾ ਅਤੇ ਛਿੱਕਾਂ',
    },
    category: 'respiratory',
    composition: [
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-mur', potency: '3X' },
      { saltId: 'nat-mur', potency: '6X' },
      { saltId: 'kali-sulph', potency: '3X' },
    ],
    indications: {
      en: [
        'Acute watery or thick catarrhal coryza with paroxysmal sneezing.',
        'Blocked nose, frontal sinus heaviness, dullness of head, and red eyes.',
        'First and second stage of common cold, influenza onset.',
      ],
      hi: [
        'नाक से पानी बहना, लगातार छींकें आना व आंखों में जलन।',
        'नाक बंद होना, माथे में भारीपन तथा सिरदर्द।',
        'सर्दी-जुकाम की प्रारंभिक व द्वितीय अवस्था।',
      ],
      pa: [
        'ਨੱਕ ਚੋਂ ਪਾਣੀ ਵਗਣਾ, ਲਗਾਤਾਰ ਛਿੱਕਾਂ ਤੇ ਅੱਖਾਂ ਚ ਜਲਣ।',
        'ਨੱਕ ਬੰਦ ਹੋਣਾ ਤੇ ਮੱਥੇ ਚ ਭਾਰੀਪਣ।',
        'ਜ਼ੁਕਾਮ ਅਤੇ ਫਲੂ ਦੀ ਸ਼ੁਰੂਆਤ।',
      ],
    },
    dosage: {
      en: '4 tablets every 3 hours in acute coryza; children 2 tablets dissolved.',
      hi: 'तीव्र जुकाम में ४ गोलियां हर ३ घंटे पर; बच्चे २ गोलियां लें।',
      pa: '੪ ਗੋਲੀਆਂ ਹਰ ੩ ਘੰਟੇ ਬਾਅਦ; ਬੱਚੇ ੨ ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਚ।',
    },
    clinicalNote: {
      en: 'Ferrum Phos arrests mucosal vascular engorgement while Kali Mur clears white fibrin exudate.',
      hi: 'फेरम फॉस प्रारंभिक सूजन को रोकता है और काली म्योर बलगम को गाढ़ा होने से रोकता है।',
      pa: 'ਫੈਰਮ ਫਾਸ ਸੋਜ ਘਟਾਉਂਦਾ ਹੈ ਅਤੇ ਕਾਲੀ ਮਿਊਰ ਰੇਸ਼ੇ ਨੂੰ ਸਾਫ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    number: 6,
    code: 'BC-6',
    title: {
      en: 'Cough, Cold & Bronchial Irritation',
      hi: 'खांसी, जुकाम, ब्रोंकाइटिस व सीने की जकड़न',
      pa: 'ਖੰਘ, ਜ਼ੁਕਾਮ ਅਤੇ ਛਾਤੀ ਦੀ ਜਕੜਨ',
    },
    category: 'respiratory',
    composition: [
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-mur', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
      { saltId: 'nat-mur', potency: '6X' },
    ],
    indications: {
      en: [
        'Dry, hard, racking or spasmodic bronchial cough with chest soreness.',
        'Cough with thick white mucus or rattling in the chest.',
        'Worse at night, cold air, or lying down; relieved by warmth.',
      ],
      hi: [
        'सूखी, दर्दनाक व ऐंठनदार खांसी, सीने में दर्द व घरघराहट।',
        'गाढ़ा सफेद बलगम, रात को खांसी का बढ़ना।',
        'ठंडी हवा से तकलीफ बढ़ना; गर्म पेय से आराम।',
      ],
      pa: [
        'ਸੁੱਕੀ ਤੇ ਤੇਜ਼ ਖੰਘ, ਛਾਤੀ ਚ ਦਰਦ ਅਤੇ ਰੇਸ਼ਾ।',
        'ਰਾਤ ਨੂੰ ਖੰਘ ਦਾ ਵਧਣਾ ਅਤੇ ਸਾਹ ਚ ਘਰਘਰਾਹਟ।',
        'ਗਰਮ ਚੀਜ਼ਾਂ ਨਾਲ ਅਰਾਮ ਮਿਲਣਾ।',
      ],
    },
    dosage: {
      en: '4 tablets dissolved in lukewarm water 4 times daily.',
      hi: '४ गोलियां गुनगुने पानी में घोलकर दिन में ४ बार।',
      pa: '੪ ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਚ ਦਿਨ ਚ ੪ ਵਾਰ।',
    },
    clinicalNote: {
      en: 'Magnesia Phos relaxes bronchial spasms while Ferrum Phos addresses mucosal hyperaemia.',
      hi: 'मैग्नेशिया फॉस सांस नली की ऐंठन को ढीला करता है और फेरम फॉस सीने की जलन शांत करता है।',
      pa: 'ਮੈਗਨੀਸ਼ੀਆ ਫਾਸ ਸਾਹ ਨਲੀ ਦੇ ਖਿਚਾਅ ਨੂੰ ਖੋਲ੍ਹਦਾ ਹੈ।',
    },
  },
  {
    number: 7,
    code: 'BC-7',
    title: {
      en: 'High Blood Sugar & Metabolic Support',
      hi: 'मधुमेह सहायक, बहुमूत्रता व प्यास संतुलन',
      pa: 'ਸ਼ੂਗਰ ਸਹਾਇਕ ਅਤੇ ਵਾਰ-ਵਾਰ ਪੇਸ਼ਾਬ',
    },
    category: 'general',
    composition: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'nat-phos', potency: '3X' },
      { saltId: 'nat-sulph', potency: '3X' },
    ],
    indications: {
      en: [
        'Supportive therapy for diabetes: unquenchable thirst, frequent micturition, weakness.',
        'Emaciation despite good food intake, dry cracked tongue, debility.',
        'Impaired pancreatic-hepatic glycogen assimilation.',
      ],
      hi: [
        'मधुमेह में सहायक उपचार: बार-बार पेशाब आना, अत्यधिक प्यास व थकावट।',
        'अच्छे भोजन के बाद भी शरीर का सूखना व कमजोरी।',
        'यकृत व अग्न्याशय के चयापचय में संतुलन हेतु।',
      ],
      pa: [
        'ਸ਼ੂਗਰ ਚ ਸਹਾਇਕ: ਵਾਰ-ਵਾਰ ਪੇਸ਼ਾਬ, ਬਹੁਤ ਪਿਆਸ ਅਤੇ ਸੁਸਤੀ।',
        'ਚੰਗਾ ਖਾਣ ਦੇ ਬਾਵਜੂਦ ਕਮਜ਼ੋਰੀ ਤੇ ਸਰੀਰ ਸੁੱਕਣਾ।',
        'ਮੈਟਾਬੋਲਿਜ਼ਮ ਸੰਤੁਲਨ ਲਈ।',
      ],
    },
    dosage: {
      en: '4 tablets 3 times daily before meals. Supportive therapy along with physician care.',
      hi: '४ गोलियां दिन में ३ बार भोजन से पूर्व। चिकित्सक की दवा के साथ सहायक रूप में।',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ੩ ਵਾਰ ਖਾਣੇ ਤੋਂ ਪਹਿਲਾਂ।',
    },
    clinicalNote: {
      en: 'Natrum Sulph enhances hepatic glycogen storage and cellular glucose distribution.',
      hi: 'नेट्रम सल्फ लीवर में ग्लाइकोजन के उचित संचय व ग्लूकोज चयापचय को सुधारता है।',
      pa: 'ਨੈਟਰਮ ਸਲਫ ਸ਼ੂਗਰ ਨੂੰ ਸਰੀਰ ਚ ਠੀਕ ਤਰ੍ਹਾਂ ਜਜ਼ਬ ਕਰਨ ਚ ਮਦਦ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    number: 8,
    code: 'BC-8',
    title: {
      en: 'Diarrhea, Loose Stools & Dehydration',
      hi: 'अतिसार, दस्त, पतले दस्त व जल क्षय',
      pa: 'ਦਸਤ, ਪਤਲਾ ਮਲ ਅਤੇ ਡੀਹਾਈਡ੍ਰੇਸ਼ਨ',
    },
    category: 'digestive',
    composition: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-phos', potency: '3X' },
      { saltId: 'nat-phos', potency: '3X' },
      { saltId: 'nat-sulph', potency: '3X' },
    ],
    indications: {
      en: [
        'Watery, greenish or sour stools accompanied by weakness and cramping.',
        'Diarrhea from bad weather, unripe fruit, sour milk, or digestive chill.',
        'Morning urgent diarrhea with flatulence, infantile summer diarrhea.',
      ],
      hi: [
        'पतले पानी जैसे, हरे या खट्टे दस्त, साथ में कमजोरी व पेट दर्द।',
        'मौसम बदलने, कच्चे फल या खट्टे दूध से हुए दस्त।',
        'सुबह उठते ही अचानक दस्त की हाजत, बच्चों के मौसमी दस्त।',
      ],
      pa: [
        'ਪਾਣੀ ਵਰਗੇ ਪਤਲੇ ਜਾਂ ਹਰੇ ਦਸਤ, ਕਮਜ਼ੋਰੀ ਤੇ ਪੇਟ ਦਰਦ।',
        'ਖਰਾਬ ਖਾਣੇ ਜਾਂ ਮੌਸਮ ਬਦਲਣ ਨਾਲ ਦਸਤ।',
        'ਸਵੇਰੇ ਉੱਠਦਿਆਂ ਹੀ ਦਸਤ ਲੱਗਣਾ।',
      ],
    },
    dosage: {
      en: '4 tablets every 1-2 hours in active watery stools, then 3 times daily.',
      hi: 'दस्त जारी रहने पर ४ गोलियां हर १-२ घंटे पर, स्थिति सुधरने पर दिन में ३ बार।',
      pa: 'ਦਸਤ ਹੋਣ ਤੇ ੪ ਗੋਲੀਆਂ ਹਰ ੧-੨ ਘੰਟੇ ਬਾਅਦ, ਫਿਰ ਦਿਨ ਚ ੩ ਵਾਰ।',
    },
    clinicalNote: {
      en: 'Natrum Phos corrects digestive acidity while Kali Phos prevents systemic nervous prostration.',
      hi: 'नेट्रम फॉस आंतों के अम्ल को समाप्त करता है और काली फॉस अत्यधिक कमजोरी को रोकता है।',
      pa: 'ਕਾਲੀ ਫਾਸ ਸਰੀਰ ਨੂੰ ਢਿੱਲਾ ਪੈਣ ਤੋਂ ਬਚਾਉਂਦਾ ਹੈ।',
    },
  },
  {
    number: 9,
    code: 'BC-9',
    title: {
      en: 'Dysentery, Mucus & Tenesmus',
      hi: 'पेचिश, आंवयुक्त दस्त व मरोड़ (Dysentery)',
      pa: 'ਮਰੋੜ ਵਾਲੇ ਦਸਤ ਅਤੇ ਆਂਵ (ਪੇਚਿਸ਼)',
    },
    category: 'digestive',
    composition: [
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-mur', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
    ],
    indications: {
      en: [
        'Dysentery with painful straining (tenesmus), blood and mucus in stool.',
        'Severe griping colic around navel preceding stool passage.',
        'Frequent ineffective urging, burning in rectum after evacuation.',
      ],
      hi: [
        'मल के साथ आंव या खून आना, पेट में मरोड़ व बार-बार शौच की तीव्र इच्छा।',
        'नाभि के आसपास तेज मरोड़दार दर्द जो शौच के बाद भी शांत न हो।',
        'गुदा में जलन व बेचैनी।',
      ],
      pa: [
        'ਮਲ ਚ ਚਿੱਟਾ ਜਾਂ ਖੂਨੀ ਆਂਵ, ਪੇਟ ਚ ਜ਼ਬਰਦਸਤ ਮਰੋੜ।',
        'ਧੁੰਨੀ ਦੁਆਲੇ ਤੇਜ਼ ਦਰਦ ਤੇ ਵਾਰ-ਵਾਰ ਹਾਜਤ।',
        'ਮਲ ਤਿਆਗਣ ਪਿੱਛੋਂ ਜਲਣ।',
      ],
    },
    dosage: {
      en: '4 tablets dissolved in warm water every 2 hours until colic subsides.',
      hi: '४ गोलियां गर्म पानी में हर २ घंटे पर जब तक ऐंठन व आंव समाप्त न हो।',
      pa: '੪ ਗੋਲੀਆਂ ਗਰਮ ਪਾਣੀ ਚ ਹਰ ੨ ਘੰਟੇ ਬਾਅਦ ਲਵੋ।',
    },
    clinicalNote: {
      en: 'Mag Phos halts the tenesmic rectal spasms; Kali Mur repairs mucosal erosions.',
      hi: 'मैग्नेशिया फॉस मरोड़ को शांत करता है और काली म्योर आंतों के घाव ठीक करता है।',
      pa: 'ਮੈਗ ਫਾਸ ਮਰੋੜ ਰੋਕਦਾ ਹੈ ਤੇ ਕਾਲੀ ਮਿਊਰ ਅੰਦਰੂਨੀ ਜ਼ਖਮ ਭਰਦਾ ਹੈ।',
    },
  },
  {
    number: 10,
    code: 'BC-10',
    title: {
      en: 'Enlarged Tonsils & Tonsillitis',
      hi: 'टॉन्सिल बढ़ना, गले में दर्द व ग्रंथिशोथ',
      pa: 'ਟੌਂਸਿਲ ਵਧਣਾ ਅਤੇ ਗਲੇ ਦਾ ਦਰਦ',
    },
    category: 'respiratory',
    composition: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-mur', potency: '3X' },
    ],
    indications: {
      en: [
        'Enlarged, inflamed, swollen tonsils with difficulty in swallowing.',
        'White or yellow spots on tonsils, throat soreness, feverish chill.',
        'Recurrent chronic follicular tonsillitis in children.',
      ],
      hi: [
        'टॉन्सिल का बढ़ना, सूजन, निगलने में तीव्र कष्ट व गले में जलन।',
        'टॉन्सिल पर सफेद या पीले धब्बे, हल्का बुखार व ठंड लगना।',
        'बच्चों में बार-बार टॉन्सिल पकने की प्रवृत्ति।',
      ],
      pa: [
        'ਟੌਂਸਿਲਾਂ ਦੀ ਸੋਜ, ਨਿਕਲਣ ਚ ਦਰਦ ਅਤੇ ਗਲੇ ਚ ਖਰਾਸ਼।',
        'ਟੌਂਸਿਲਾਂ ਤੇ ਚਿੱਟੇ ਦਾਗ਼ ਅਤੇ ਬੁਖਾਰ।',
        'ਬੱਚਿਆਂ ਚ ਵਾਰ-ਵਾਰ ਟੌਂਸਿਲ ਪੱਕਣਾ।',
      ],
    },
    dosage: {
      en: '4 tablets 4 times daily dissolved slowly on the tongue.',
      hi: '४ गोलियां दिन में ४ बार जीभ पर रखकर धीरे-धीरे चूसें।',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ੪ ਵਾਰ ਜੀਭ ਤੇ ਰੱਖ ਕੇ ਚੂਸੋ।',
    },
    clinicalNote: {
      en: 'Kali Mur and Ferrum Phos reduce glandular vascular congestion without surgical intervention in early stages.',
      hi: 'काली म्योर और फेरम फॉस ग्रंथियों की सूजन घटाकर टॉन्सिल के ऑपरेशन से बचाते हैं।',
      pa: 'ਕਾਲੀ ਮਿਊਰ ਤੇ ਫੈਰਮ ਫਾਸ ਗਿਲਟੀਆਂ ਦੀ ਸੋਜ ਉਤਾਰਦੇ ਹਨ।',
    },
  },
  {
    number: 11,
    code: 'BC-11',
    title: {
      en: 'Fever & Febrile Inflammatory States',
      hi: 'ज्वर, बुखार, देह-ताप व शोथ (Fever)',
      pa: 'ਬੁਖਾਰ, ਸਰੀਰ ਦਾ ਤਪਣਾ ਅਤੇ ਸੋਜ',
    },
    category: 'fevers',
    composition: [
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-mur', potency: '3X' },
      { saltId: 'kali-sulph', potency: '3X' },
      { saltId: 'nat-mur', potency: '3X' },
      { saltId: 'nat-sulph', potency: '3X' },
    ],
    indications: {
      en: [
        'Initial and secondary stages of all febrile conditions and inflammatory fevers.',
        'High temperature, fast pulse, body ache, chills, thirst, and restlessness.',
        'Catarrhal, intermittent, or bilious fevers.',
      ],
      hi: [
        'सभी प्रकार के बुखारों की प्रारंभिक व मध्य अवस्था; तीव्र शारीरिक ताप।',
        'नाड़ी की तेज गति, बदन दर्द, ठंड लगना, बेचैनी व प्यास।',
        'मौसमी, पित्तज या जुकाम जनित बुखार।',
      ],
      pa: [
        'ਸਾਰੇ ਤਰ੍ਹਾਂ ਦੇ ਬੁਖਾਰਾਂ ਦੀ ਸ਼ੁਰੂਆਤੀ ਹਾਲਤ, ਤੇਜ਼ ਤਾਪਮਾਨ।',
        'ਸਰੀਰ ਟੁੱਟਣਾ, ਕੰਬਣੀ, ਪਿਆਸ ਤੇ ਬੇਚੈਨੀ।',
        'ਮੌਸਮੀ ਜਾਂ ਜ਼ੁਕਾਮ ਵਾਲਾ ਬੁਖਾਰ।',
      ],
    },
    dosage: {
      en: '4 tablets in warm water every 1 to 2 hours during high fever, then 3 times daily.',
      hi: 'तेज बुखार में ४ गोलियां गुनगुने पानी में हर १-२ घंटे पर, ताप घटने पर दिन में ३ बार।',
      pa: 'ਤੇਜ਼ ਬੁਖਾਰ ਚ ੪ ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਚ ਹਰ ੧-੨ ਘੰਟੇ ਬਾਅਦ।',
    },
    clinicalNote: {
      en: 'Ferrum Phos carries oxygen to inflamed tissues, acting as a natural biochemic anti-pyretic.',
      hi: 'फेरम फॉस प्राकृतिक रूप से शरीर के तापमान को संतुलित कर बिना किसी दुष्प्रभाव के पसीना लाता है।',
      pa: 'ਫੈਰਮ ਫਾਸ ਕੁਦਰਤੀ ਤੌਰ ਤੇ ਬੁਖਾਰ ਘਟਾਉਂਦਾ ਹੈ।',
    },
  },
  {
    number: 12,
    code: 'BC-12',
    title: {
      en: 'Headache & Neuralgic Aches',
      hi: 'सिरदर्द, आधासीसी (Migraine) व स्नायुशूल',
      pa: 'ਸਿਰਦਰਦ, ਅੱਧਾ-ਸੀਸੀ ਤੇ ਨਸਾਂ ਦਾ ਦਰਦ',
    },
    category: 'nervous',
    composition: [
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
      { saltId: 'nat-mur', potency: '3X' },
      { saltId: 'kali-phos', potency: '3X' },
    ],
    indications: {
      en: [
        'Throbbing, congestive, or nervous headaches; migraine with visual aura.',
        'Headaches aggravated by sun, mental work, noise, or stress; relieved by rest/heat.',
        'Neuralgic pains radiating over eyes, forehead, or back of head.',
      ],
      hi: [
        'धड़कनदार भारी सिरदर्द, मानसिक तनाव या धूप से बढ़ता माइग्रेन।',
        'आंखों व कनपटी में चुभनदार दर्द; शांत अंधेरे कमरे में आराम।',
        'पढ़ाई या बौद्धिक श्रम से उत्पन्न सिर की थकावट।',
      ],
      pa: [
        'ਧੜਕਣ ਵਾਲਾ ਸਿਰਦਰਦ, ਤਣਾਅ ਜਾਂ ਧੁੱਪ ਨਾਲ ਵਧਦਾ ਮਾਈਗ੍ਰੇਨ।',
        'ਅੱਖਾਂ ਅਤੇ ਮੱਥੇ ਚ ਚੀਸਾਂ ਪੈਣਾ; ਸ਼ਾਂਤ ਕਮਰੇ ਚ ਅਰਾਮ।',
        'ਦਿਮਾਗੀ ਕੰਮ ਨਾਲ ਸਿਰ ਭਾਰਾ ਹੋਣਾ।',
      ],
    },
    dosage: {
      en: '4 tablets dissolved in warm water every 30 minutes in acute migraine, then 3 times daily.',
      hi: 'तीव्र सिरदर्द में ४ गोलियां गर्म पानी में हर आधा घंटे पर, बाद में दिन में ३ बार।',
      pa: 'ਤੇਜ਼ ਦਰਦ ਚ ੪ ਗੋਲੀਆਂ ਗਰਮ ਪਾਣੀ ਚ ਹਰ ਅੱਧੇ ਘੰਟੇ ਬਾਅਦ।',
    },
    clinicalNote: {
      en: 'Mag Phos calms nerve hypersensitivity while Kali Phos restores brain-cell phosphorus reserve.',
      hi: 'मैग्नेशिया फॉस नसों के तनाव को शांत करता है और काली फॉस मस्तिष्क को शांति देता है।',
      pa: 'ਮੈਗ ਫਾਸ ਨਸਾਂ ਦੇ ਖਿਚਾਅ ਨੂੰ ਖੋਲ੍ਹਦਾ ਹੈ।',
    },
  },
  {
    number: 13,
    code: 'BC-13',
    title: {
      en: 'Leucorrhea & Pelvic Debility',
      hi: 'श्वेत प्रदर (Leucorrhea), कमर दर्द व दुर्बलता',
      pa: 'ਲਕੋਰੀਆ, ਕਮਰ ਦਰਦ ਅਤੇ ਕਮਜ਼ੋਰੀ',
    },
    category: 'skin_musculoskeletal',
    composition: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'calc-sulph', potency: '3X' },
      { saltId: 'kali-phos', potency: '3X' },
      { saltId: 'nat-mur', potency: '3X' },
      { saltId: 'kali-sulph', potency: '3X' },
    ],
    indications: {
      en: [
        'Discharge of all types: milky, profuse, yellow, or acrid with pelvic ache.',
        'Chronic backache, feeling of pelvic dragging down, and constitutional debility.',
        'Weakness, pallor, and irritability associated with leucorrhea.',
      ],
      hi: [
        'सफेद, पीला या गाढ़ा पानी गिरना; कमर व पेड़ों में निरंतर मीठा दर्द।',
        'शारीरिक क्षीणता, पैरों में दर्द, चिड़चिड़ापन व खून की कमी।',
        'श्रोणि प्रदेश की मांसपेशियों का शिथिल पड़ जाना।',
      ],
      pa: [
        'ਚਿੱਟਾ ਜਾਂ ਪੀਲਾ ਪਾਣੀ ਪੈਣਾ, ਕਮਰ ਅਤੇ ਲੱਤਾਂ ਚ ਦਰਦ।',
        'ਸਰੀਰਕ ਕਮਜ਼ੋਰੀ, ਸੁਸਤੀ ਅਤੇ ਚਿੜਚਿੜਾਪਣ।',
        'ਕਮਰ ਦਾ ਕੱਟਿਆ ਜਾਣਾ।',
      ],
    },
    dosage: {
      en: '4 tablets 3 times daily for 4-6 weeks for complete constitutional tone.',
      hi: '४ गोलियां दिन में ३ बार, ४-६ सप्ताह तक नियमित सेवन करें।',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ੩ ਵਾਰ ਲਗਾਤਾਰ ੪-੬ ਹਫ਼ਤੇ ਲਵੋ।',
    },
    clinicalNote: {
      en: 'Calc Sulph eliminates mucosal purulence while Calc Phos revitalizes pelvic connective tissue.',
      hi: 'कैल्केरिया सल्फ स्राव को सुखाता है और कैल्केरिया फॉस गर्भाशय को शक्ति देता है।',
      pa: 'ਕੈਲਕੇਰੀਆ ਸਲਫ ਰਿਸਾਅ ਨੂੰ ਠੀਕ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    number: 14,
    code: 'BC-14',
    title: {
      en: 'Measles & Eruptive Exanthemata',
      hi: 'खसरा, दाने निकलना व त्वचा शोथ',
      pa: 'ਖਸਰਾ ਅਤੇ ਚਮੜੀ ਦੇ ਦਾਣੇ',
    },
    category: 'pediatric',
    composition: [
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-mur', potency: '3X' },
      { saltId: 'kali-sulph', potency: '3X' },
    ],
    indications: {
      en: [
        'Eruptive fevers, measles onset, watery eyes, dry cough, and skin eruptions.',
        'Secondary stage catarrh, chest congestion following measles rash.',
        'Helps hasten eruption and prevents post-measles complications.',
      ],
      hi: [
        'खसरा (Measles) का प्रारंभ, त्वचा पर लाल दाने, आंख से पानी, खांसी व बुखार।',
        'दानों को सुगमता से बाहर निकालना व उपद्रव रोकना।',
        'खसरे के बाद की खांसी व कमजोरी में लाभकारी।',
      ],
      pa: [
        'ਖਸਰਾ ਨਿਕਲਣਾ, ਲਾਲ ਦਾਣੇ, ਅੱਖਾਂ ਚੋਂ ਪਾਣੀ ਤੇ ਬੁਖਾਰ।',
        'ਦਾਣੇ ਬਾਹਰ ਕੱਢਣ ਚ ਸਹਾਇਕ।',
        'ਖਸਰੇ ਪਿੱਛੋਂ ਦੀ ਖੰਘ ਤੇ ਕਮਜ਼ੋਰੀ।',
      ],
    },
    dosage: {
      en: 'Children: 2 tablets dissolved in warm water every 3 hours.',
      hi: 'बच्चे: २ गोलियां गुनगुने पानी में हर ३ घंटे पर लें।',
      pa: 'ਬੱਚੇ: ੨ ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਚ ਹਰ ੩ ਘੰਟੇ ਬਾਅਦ।',
    },
    clinicalNote: {
      en: 'Kali Sulph assists epidermis desquamation and clears glandular residue.',
      hi: 'काली सल्फ त्वचा के दाने शांत कर विषैले तत्वों को बाहर निकालता है।',
      pa: 'ਕਾਲੀ ਸਲਫ ਚਮੜੀ ਨੂੰ ਸਾਫ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    number: 15,
    code: 'BC-15',
    title: {
      en: 'Menstrual Irregularities & Dysmenorrhea',
      hi: 'मासिक धर्म विकार, कष्टार्तव व अनियमितता',
      pa: 'ਮਾਹਵਾਰੀ ਦੀ ਖਰਾਬੀ ਤੇ ਦਰਦ',
    },
    category: 'skin_musculoskeletal',
    composition: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-phos', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
      { saltId: 'kali-sulph', potency: '3X' },
    ],
    indications: {
      en: [
        'Painful, irregular, delayed, or scanty menses; severe spasmodic pelvic cramps.',
        'Headache, mood swings, bearing-down sensation, and dark clotted flow.',
        'Young girls with delayed menarche or irregular pubertal cycles.',
      ],
      hi: [
        'मासिक धर्म में तीव्र दर्द, ऐंठन, देरी से आना या अल्प स्राव होना।',
        'कमर व जांघों में दर्द, चिड़चिड़ापन व मानसिक उदासी।',
        'किशोरी बालिकाओं में अनियमित माहवारी को ठीक करने हेतु।',
      ],
      pa: [
        'ਮਾਹਵਾਰੀ ਚ ਤੇਜ਼ ਦਰਦ, ਕੜਵੱਲ, ਦੇਰੀ ਨਾਲ ਆਉਣਾ।',
        'ਕਮਰ ਤੇ ਲੱਤਾਂ ਚ ਦਰਦ, ਚਿੜਚਿੜਾਪਣ।',
        'ਮਾਹਵਾਰੀ ਦਾ ਚੱਕਰ ਠੀਕ ਕਰਨਾ।',
      ],
    },
    dosage: {
      en: '4 tablets 3 times daily. In acute cramping, 4 tablets in hot water every 30 minutes.',
      hi: '४ गोलियां दिन में ३ बार। तीव्र दर्द में ४ गोलियां गर्म पानी में हर ३० मिनट पर।',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ੩ ਵਾਰ। ਤੇਜ਼ ਦਰਦ ਚ ਗਰਮ ਪਾਣੀ ਨਾਲ ਲਵੋ।',
    },
    clinicalNote: {
      en: 'Mag Phos relieves uterine smooth muscle contractions while Ferrum Phos normalizes vascular pelvic supply.',
      hi: 'मैग्नेशिया फॉस गर्भाशय की ऐंठन को खोलता है और फेरम फॉस रक्त संचार सुचारू करता है।',
      pa: 'ਮੈਗ ਫਾਸ ਪੇਟ ਦੀਆਂ ਨਸਾਂ ਦੇ ਖਿਚਾਅ ਨੂੰ ਖੋਲ੍ਹਦਾ ਹੈ।',
    },
  },
  {
    number: 16,
    code: 'BC-16',
    title: {
      en: 'Nervous Exhaustion & Brain Tonic',
      hi: 'स्नायु दुर्बलता, मानसिक थकावट व अनिद्रा',
      pa: 'ਦਿਮਾਗੀ ਕਮਜ਼ੋਰੀ, ਥਕਾਵਟ ਅਤੇ ਨੀਂਦ ਨਾ ਆਉਣਾ',
    },
    category: 'nervous',
    composition: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-phos', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
      { saltId: 'nat-mur', potency: '3X' },
    ],
    indications: {
      en: [
        'Mental fatigue, poor concentration, memory lapses, and brain fog.',
        'Insomnia from overwork, anxiety, nervous tremors, and depression.',
        'Convalescence from prolonged mental or physical stress.',
      ],
      hi: [
        'मानसिक तनाव, स्मरण शक्ति की कमी, एकाग्रता का अभाव व सिर की थकावट।',
        'चिंता के कारण नींद न आना, बेचैनी, हाथ-पैरों में कंपकंपी।',
        'अत्यधिक बौद्धिक कार्य, परीक्षा के तनाव या व्यापारिक चिंता से उपजी दुर्बलता।',
      ],
      pa: [
        'ਦਿਮਾਗੀ ਥਕਾਵਟ, ਯਾਦਦਾਸ਼ਤ ਦੀ ਕਮੀ, ਧਿਆਨ ਨਾ ਲੱਗਣਾ।',
        'ਚਿੰਤਾ ਕਾਰਨ ਨੀਂਦ ਨਾ ਆਉਣਾ ਅਤੇ ਘਬਰਾਹਟ।',
        'ਪੜ੍ਹਾਈ ਜਾਂ ਕੰਮ ਦੇ ਬੋਝ ਨਾਲ ਕਮਜ਼ੋਰੀ।',
      ],
    },
    dosage: {
      en: '4 tablets 3 times daily before meals, with one dose specifically at bedtime.',
      hi: '४ गोलियां दिन में ३ बार, विशेष रूप से एक खुराक रात को सोने से पूर्व।',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ੩ ਵਾਰ, ਖਾਸ ਕਰ ਰਾਤ ਨੂੰ ਸੌਣ ਵੇਲੇ।',
    },
    clinicalNote: {
      en: 'Kali Phos is the master nerve trophic nutrient, rejuvenating lipid-phosphate brain sheath metabolism.',
      hi: 'काली फॉस तंत्रिका कोशिकाओं का अमृत है, जो मस्तिष्क के स्नायुओं को नवजीवन देता है।',
      pa: 'ਕਾਲੀ ਫਾਸ ਦਿਮਾਗ ਦੀਆਂ ਨਸਾਂ ਲਈ ਮੁੱਖ ਟਾਨਿਕ ਹੈ।',
    },
  },
  {
    number: 17,
    code: 'BC-17',
    title: {
      en: 'Piles, Hemorrhoids & Fissures',
      hi: 'बवासीर (Piles), मस्से, रक्तस्राव व गुदा शूल',
      pa: 'ਬਵਾਸੀਰ, ਮੱਸੇ ਅਤੇ ਗੁਦਾ ਚ ਦਰਦ',
    },
    category: 'digestive',
    composition: [
      { saltId: 'calc-fluor', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-mur', potency: '3X' },
      { saltId: 'kali-phos', potency: '3X' },
    ],
    indications: {
      en: [
        'Bleeding or blind piles, external protruding hemorrhoidal knots.',
        'Sharp, shooting, stinging pains in rectum, anal fissures with intense itching.',
        'Engorgement of pelvic venous plexuses.',
      ],
      hi: [
        'खूनी या बादी बवासीर, गुदा में उभरे हुए दर्दनाक मस्से।',
        'मल त्याग के समय तीक्ष्ण चुभनदार दर्द, बिवाइयां व तीव्र खुजली।',
        'गुदा की शिराओं का ढीलापन व सूजन।',
      ],
      pa: [
        'ਖੂਨੀ ਜਾਂ ਬਾਦੀ ਬਵਾਸੀਰ, ਗੁਦਾ ਚ ਦਰਦ ਵਾਲੇ ਮੱਸੇ।',
        'ਮਲ ਵੇਲੇ ਚੀਸਾਂ ਪੈਣਾ, ਚੀਰੇ ਤੇ ਖਾਰਸ਼।',
        'ਨਾੜਾਂ ਦਾ ਫੁੱਲਣਾ।',
      ],
    },
    dosage: {
      en: '4 tablets 3 times daily. In bleeding episodes, 4 tablets every 2 hours.',
      hi: '४ गोलियां दिन में ३ बार। रक्तस्राव होने पर ४ गोलियां हर २ घंटे पर लें।',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ੩ ਵਾਰ। ਖੂਨ ਪੈਣ ਤੇ ਹਰ ੨ ਘੰਟੇ ਬਾਅਦ ਲਵੋ।',
    },
    clinicalNote: {
      en: 'Calc Fluor restores venous tone and elastic contractility to hemorrhoidal plexuses.',
      hi: 'कैल्केरिया फ्लोर नसों की लोच को ठीक कर मस्सों को सिकोड़ता है।',
      pa: 'ਕੈਲਕੇਰੀਆ ਫਲੋਰ ਨਸਾਂ ਨੂੰ ਕਸਾਵਟ ਦੇ ਕੇ ਮੱਸੇ ਸੁਕਾਉਂਦਾ ਹੈ।',
    },
  },
  {
    number: 18,
    code: 'BC-18',
    title: {
      en: 'Pyorrhea, Gums & Bad Breath',
      hi: 'पायरिया, मसूड़ों से खून व दुर्गंध',
      pa: 'ਪਾਇਰੀਆ, ਮਸੂੜਿਆਂ ਚੋਂ ਖੂਨ ਤੇ ਬਦਬੂ',
    },
    category: 'skin_musculoskeletal',
    composition: [
      { saltId: 'calc-fluor', potency: '3X' },
      { saltId: 'calc-sulph', potency: '3X' },
      { saltId: 'silicea', potency: '6X' },
    ],
    indications: {
      en: [
        'Spongy, bleeding, swollen, or receding gums with foul breath.',
        'Pus oozing from tooth sockets, looseness of teeth, sensitive tooth necks.',
        'Abscesses at tooth roots and hard alveolar swellings.',
      ],
      hi: [
        'मसूड़ों से खून व मवाद आना, मसूड़ों की सूजन व मुंह की तीव्र दुर्गंध।',
        'दांतों का हिलना, मसूड़ों का पीछे हटना व ठंडा-गर्म लगना।',
        'दांतों की जड़ों में फोड़े व मसूड़ों का ढीलापन।',
      ],
      pa: [
        'ਮਸੂੜਿਆਂ ਚੋਂ ਖੂਨ ਤੇ ਪੀਕ ਆਉਣਾ, ਮੂੰਹ ਦੀ ਬਦਬੂ।',
        'ਦੰਦ ਹਿੱਲਣਾ, ਮਸੂੜੇ ਸੁੱਜਣਾ ਤੇ ਠੰਡਾ-ਤੱਤਾ ਲੱਗਣਾ।',
        'ਦੰਦਾਂ ਦੀਆਂ ਜੜ੍ਹਾਂ ਚ ਰੇਸ਼ਾ।',
      ],
    },
    dosage: {
      en: '4 tablets 3 times daily slowly dissolved against gums, plus 4 at night.',
      hi: '४ गोलियां दिन में ३ बार मसूड़ों के पास रखकर धीरे-धीरे घुलने दें।',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ੩ ਵਾਰ ਮਸੂੜਿਆਂ ਕੋਲ ਰੱਖ ਕੇ ਚੂਸੋ।',
    },
    clinicalNote: {
      en: 'Silicea cleanses suppurating dental sockets while Calc Fluor strengthens tooth enamel attachment.',
      hi: 'साइलीशिया मवाद को साफ करता है और कैल्केरिया फ्लोर दांतों के इनेमल को मजबूत करता है।',
      pa: 'ਸਿਲੀਸ਼ੀਆ ਪੀਕ ਸਾਫ ਕਰਦਾ ਹੈ ਤੇ ਕੈਲਕੇਰੀਆ ਫਲੋਰ ਦੰਦ ਮਜ਼ਬੂਤ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    number: 19,
    code: 'BC-19',
    title: {
      en: 'Rheumatism, Arthritis & Joint Pains',
      hi: 'गठिया, जोड़ों का दर्द व अकड़न (Arthritis)',
      pa: 'ਗਠੀਆ, ਜੋੜਾਂ ਦਾ ਦਰਦ ਅਤੇ ਅਕੜਾਅ',
    },
    category: 'skin_musculoskeletal',
    composition: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
      { saltId: 'nat-sulph', potency: '3X' },
    ],
    indications: {
      en: [
        'Articular rheumatism, joint swelling, stiffness, and cracking.',
        'Lumbago, muscular soreness, sciatica, worse in cold damp weather.',
        'Stiffness in knees, ankles, wrists, shoulders; relieved by dry warmth.',
      ],
      hi: [
        'जोड़ों का दर्द, सूजन, अकड़न व जोड़ों से कट-कट आवाज आना।',
        'कमर दर्द, साइटिका, नम व ठंडे मौसम में दर्द का बढ़ना।',
        'सुबह उठते ही शरीर में जकड़न; गर्म सिकाई व चलने-फिरने से आराम।',
      ],
      pa: [
        'ਜੋੜਾਂ ਦੀ ਸੋਜ, ਦਰਦ, ਅਕੜਾਅ ਤੇ ਖੜਕਣਾ।',
        'ਕਮਰ ਦਰਦ, ਸਾਇਟਿਕਾ, ਠੰਢੇ ਮੌਸਮ ਚ ਦਰਦ ਵਧਣਾ।',
        'ਸਵੇਰੇ ਜੋੜਾਂ ਦਾ ਆਕੜ ਜਾਣਾ।',
      ],
    },
    dosage: {
      en: '4 tablets 4 times daily with warm water.',
      hi: '४ गोलियां दिन में ४ बार गुनगुने पानी के साथ।',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ੪ ਵਾਰ ਕੋਸੇ ਪਾਣੀ ਨਾਲ।',
    },
    clinicalNote: {
      en: 'Natrum Sulph eliminates excess synovial fluid stasis; Mag Phos eases muscular cramps.',
      hi: 'नेट्रम सल्फ जोड़ों की अतिरिक्त नमी व यूरिक एसिड घटाता है और मैग्नेशिया फॉस ऐंठन मिटाता है।',
      pa: 'ਨੈਟਰਮ ਸਲਫ ਯੂਰਿਕ ਐਸਿਡ ਘਟਾਉਂਦਾ ਹੈ।',
    },
  },
  {
    number: 20,
    code: 'BC-20',
    title: {
      en: 'Skin Diseases, Eczema & Acne',
      hi: 'चर्म रोग, एक्जिमा, दाद, मुंहासे व खाज',
      pa: 'ਚਮੜੀ ਦੇ ਰੋਗ, ਐਗਜ਼ੀਮਾ, ਖਾਰਸ਼ ਤੇ ਕਿੱਲ',
    },
    category: 'skin_musculoskeletal',
    composition: [
      { saltId: 'calc-fluor', potency: '3X' },
      { saltId: 'calc-sulph', potency: '3X' },
      { saltId: 'nat-mur', potency: '3X' },
      { saltId: 'kali-sulph', potency: '3X' },
      { saltId: 'nat-sulph', potency: '3X' },
    ],
    indications: {
      en: [
        'Eczema (dry, scaly or weeping), psoriasis, herpes, and acne vulgaris.',
        'Cracks and fissures on hands and heels; skin peeling with yellowish crusts.',
        'Intense burning itching worse in warmth of bed or evening.',
      ],
      hi: [
        'सूखा या गीला एक्जिमा, सोरायसिस, दाद, खाज-खुजली व मुंहासे।',
        'हथेली व एड़ियों का फटना, त्वचा से पपड़ी उतरना व पीले छिलके।',
        'बिस्तर की गर्मी या शाम के समय खुजली का भड़कना।',
      ],
      pa: [
        'ਸੁੱਕਾ ਜਾਂ ਗਿੱਲਾ ਐਗਜ਼ੀਮਾ, ਖਾਰਸ਼, ਦਾਦ ਅਤੇ ਕਿੱਲ-ਮੁਹਾਸੇ।',
        'ਅੱਡੀਆਂ ਪਾਟਣਾ, ਚਮੜੀ ਤੋਂ ਪੇਪੜੀ ਲੱਥਣਾ।',
        'ਰਾਤ ਨੂੰ ਬਿਸਤਰੇ ਦੀ ਗਰਮੀ ਨਾਲ ਖਾਰਸ਼ ਵਧਣਾ।',
      ],
    },
    dosage: {
      en: '4 tablets 3 times daily for minimum 6-8 weeks.',
      hi: '४ गोलियां दिन में ३ बार कम से कम ६-८ सप्ताह नियमित लें।',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ੩ ਵਾਰ ੬-੮ ਹਫ਼ਤੇ ਲਗਾਤਾਰ।',
    },
    clinicalNote: {
      en: 'Kali Sulph and Calc Sulph detoxify epithelial layers, promoting healthy skin cellular turnover.',
      hi: 'काली सल्फ और कैल्केरिया सल्फ त्वचा की गहराई से शुद्धि कर नई स्वस्थ त्वचा लाते हैं।',
      pa: 'ਇਹ ਸੁਮੇਲ ਚਮੜੀ ਦੀ ਪੂਰੀ ਸਫਾਈ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    number: 21,
    code: 'BC-21',
    title: {
      en: 'Teething Troubles in Children',
      hi: 'बच्चों में दांत निकलने के कष्ट व चिड़चिड़ापन',
      pa: 'ਬੱਚਿਆਂ ਦੇ ਦੰਦ ਨਿਕਲਣ ਦੇ ਕਸ਼ਟ',
    },
    category: 'pediatric',
    composition: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
    ],
    indications: {
      en: [
        'Difficult, painful, or delayed dentition with fever, restlessness, and diarrhea.',
        'Gums swollen, tender, hot; infant constantly puts fingers or toys in mouth.',
        'Fretful, crying, sleepless infants during teething phase.',
      ],
      hi: [
        'दांत निकलते समय बच्चों को बुखार, हरे दस्त, लार गिरना व बेचैनी।',
        'मसूड़ों में सूजन, लालिमा व दर्द; बच्चा हर चीज मुंह में दबाता है।',
        'बच्चों का चिड़चिड़ा स्वभाव, नींद न आना व रोना।',
      ],
      pa: [
        'ਦੰਦ ਨਿਕਲਣ ਸਮੇਂ ਬੁਖਾਰ, ਦਸਤ, ਰਾਲ ਵਗਣਾ ਤੇ ਬੇਚੈਨੀ।',
        'ਮਸੂੜੇ ਸੁੱਜਣਾ, ਬੱਚੇ ਦਾ ਹਰ ਚੀਜ਼ ਮੂੰਹ ਚ ਪਾਉਣਾ।',
        'ਬੱਚੇ ਦਾ ਚਿੜਚਿੜਾ ਹੋਣਾ ਤੇ ਰੋਣਾ।',
      ],
    },
    dosage: {
      en: 'Infants/Children: 2 tablets dissolved in 1 teaspoon warm boiled water 3 times daily.',
      hi: 'शिशु: २ गोलियां १ चम्मच उबले गुनगुने पानी में घोलकर दिन में ३ बार दें।',
      pa: 'ਬੱਚੇ: ੨ ਗੋਲੀਆਂ ੧ ਚਮਚ ਕੋਸੇ ਪਾਣੀ ਚ ਘੋਲ ਕੇ ਦਿਨ ਚ ੩ ਵਾਰ।',
    },
    clinicalNote: {
      en: 'Calc Phos supplies essential bone/tooth mineral matrix while Ferrum Phos calms localized gum fever.',
      hi: 'कैल्केरिया फॉस दांतों को मजबूत बनाता है और फेरम फॉस मसूड़ों की सूजन व बुखार मिटाता है।',
      pa: 'ਕੈਲਕੇਰੀਆ ਫਾਸ ਦੰਦ ਪੱਕੇ ਕਰਦਾ ਹੈ ਤੇ ਬੁਖਾਰ ਰੋਕਦਾ ਹੈ।',
    },
  },
  {
    number: 22,
    code: 'BC-22',
    title: {
      en: 'Scrofula, Glandular Swellings & Adenoids',
      hi: 'गंडमाला, ग्रंथियों की सूजन (Glands) व एडेनोइड्स',
      pa: 'ਗਿਲਟੀਆਂ ਦੀ ਸੋਜ ਅਤੇ ਗੰਢਾਂ',
    },
    category: 'skin_musculoskeletal',
    composition: [
      { saltId: 'calc-fluor', potency: '3X' },
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-mur', potency: '3X' },
    ],
    indications: {
      en: [
        'Hard, enlarged cervical or submaxillary lymph glands, adenoids.',
        'Scrofulous children with chronic throat congestion and recurrent colds.',
        'Indurated knotty glandular swellings of neck and groin.',
      ],
      hi: [
        'गर्दन व जबड़े के नीचे की ग्रंथियों (Glands) का कठोर होकर बढ़ना।',
        'गले में गांठें, बच्चों में बार-बार नाक-गला खराब होना।',
        'गिल्टियों का पत्थर जैसा कड़ा हो जाना।',
      ],
      pa: [
        'ਗਰਦਨ ਦੀਆਂ ਗਿਲਟੀਆਂ ਸੁੱਜਣਾ ਤੇ ਸਖ਼ਤ ਹੋਣਾ।',
        'ਗਲੇ ਚ ਗੰਢਾਂ ਅਤੇ ਵਾਰ-ਵਾਰ ਜ਼ੁਕਾਮ।',
        'ਸਖ਼ਤ ਗਿਲਟੀਆਂ।',
      ],
    },
    dosage: {
      en: '4 tablets 3 times daily with warm water.',
      hi: '४ गोलियां दिन में ३ बार गुनगुने पानी के साथ।',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ੩ ਵਾਰ ਕੋਸੇ ਪਾਣੀ ਨਾਲ।',
    },
    clinicalNote: {
      en: 'Calc Fluor softens stony glandular indurations; Kali Mur clears lymph stasis.',
      hi: 'कैल्केरिया फ्लोर कठोर गांठों को पिघलाता है और काली म्योर लसीका को शुद्ध करता है।',
      pa: 'ਕੈਲਕੇਰੀਆ ਫਲੋਰ ਗੰਢਾਂ ਨੂੰ ਨਰਮ ਕਰਕੇ ਖੋਰਦਾ ਹੈ।',
    },
  },
  {
    number: 23,
    code: 'BC-23',
    title: {
      en: 'Toothache & Neuralgic Dental Pain',
      hi: 'दांत का दर्द, मसूड़ों की टीस व संवेदनशीलता',
      pa: 'ਦੰਦ ਪੀੜ ਅਤੇ ਚੀਸਾਂ',
    },
    category: 'nervous',
    composition: [
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
      { saltId: 'calc-fluor', potency: '3X' },
    ],
    indications: {
      en: [
        'Acute shooting, darting, or throbbing toothache.',
        'Pain aggravated by cold water, cold air, or night; relieved by warm applications.',
        'Sensitive dental nerves, neuralgia of jaw and cheek bones.',
      ],
      hi: [
        'दांत में अचानक तेज टीस, चुभनदार दर्द या धड़कनदार पीड़ा।',
        'ठंडी हवा या ठंडा पानी लगने से दर्द भड़कना; गर्म पानी की सिकाई से आराम।',
        'जबड़े व चेहरे की नसों में फैलने वाला दांत का दर्द।',
      ],
      pa: [
        'ਦੰਦ ਚ ਤੇਜ਼ ਚੀਸਾਂ ਅਤੇ ਧੜਕਣ ਵਾਲਾ ਦਰਦ।',
        'ਠੰਡਾ ਪਾਣੀ ਲੱਗਣ ਨਾਲ ਦਰਦ ਵਧਣਾ; ਗਰਮ ਪਾਣੀ ਨਾਲ ਅਰਾਮ।',
        'ਜਬਾੜ੍ਹੇ ਦਾ ਦਰਦ।',
      ],
    },
    dosage: {
      en: '4 tablets in warm water every 30 minutes in acute pain, then 3 times daily.',
      hi: 'तीव्र दर्द में ४ गोलियां गर्म पानी में हर आधा घंटे पर, शांति मिलने पर दिन में ३ बार।',
      pa: 'ਤੇਜ਼ ਦਰਦ ਚ ੪ ਗੋਲੀਆਂ ਗਰਮ ਪਾਣੀ ਚ ਹਰ ਅੱਧੇ ਘੰਟੇ ਬਾਅਦ।',
    },
    clinicalNote: {
      en: 'Mag Phos acts as an instant anti-neuralgic on trigeminal dental nerve roots.',
      hi: 'मैग्नेशिया फॉस दांत की नसों के तीव्र दर्द को तुरंत शांत करने वाला प्राकृतिक उपाय है।',
      pa: 'ਮੈਗ ਫਾਸ ਦੰਦ ਦੀਆਂ ਨਸਾਂ ਦੀ ਪੀੜ ਤੁਰੰਤ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    number: 24,
    code: 'BC-24',
    title: {
      en: 'General Tonic & Debility (Five Phos)',
      hi: 'सम्पूर्ण स्वास्थ्य टॉनिक, ओज वर्धक व दुर्बलता',
      pa: 'ਸਰੀਰਕ ਟਾਨਿਕ, ਕਮਜ਼ੋਰੀ ਤੇ ਨਵੀਂ ਤਾਕਤ',
    },
    category: 'general',
    composition: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-phos', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
      { saltId: 'nat-phos', potency: '3X' },
    ],
    indications: {
      en: [
        'Wasting diseases, general debility, nervous exhaustion, and chronic fatigue.',
        'Lack of vitality in elderly, overworked executives, nursing mothers.',
        'Accelerates recovery during post-illness convalescence.',
      ],
      hi: [
        'शारीरिक व मानसिक दुर्बलता, पुरानी थकान व कमजोरी।',
        'वृद्धावस्था में शक्ति का ह्रास, प्रसूता माताओं में पोषण की कमी।',
        'किसी भी गंभीर बीमारी के बाद शरीर में पुनः स्फूर्ति व रक्त संचार बढ़ाने हेतु।',
      ],
      pa: [
        'ਸਰੀਰਕ ਤੇ ਦਿਮਾਗੀ ਕਮਜ਼ੋਰੀ, ਪੁਰਾਣੀ ਥਕਾਵਟ।',
        'ਬਜ਼ੁਰਗਾਂ ਚ ਕਮਜ਼ੋਰੀ ਅਤੇ ਬਿਮਾਰੀ ਪਿੱਛੋਂ ਸਰੀਰ ਸੁੱਕਣਾ।',
        'ਸਰੀਰ ਚ ਨਵੀਂ ਤਾਕਤ ਤੇ ਖੂਨ ਵਧਾਉਣ ਲਈ।',
      ],
    },
    dosage: {
      en: '4 tablets 3 times daily before meals.',
      hi: '४ गोलियां दिन में ३ बार भोजन से पूर्व।',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ੩ ਵਾਰ ਖਾਣੇ ਤੋਂ ਪਹਿਲਾਂ।',
    },
    clinicalNote: {
      en: 'The classic Schuessler Five Phos elixir revitalizes bone, nerve, muscle, blood, and metabolic tone simultaneously.',
      hi: 'प्रसिद्ध पंच-फॉस्फेट योग शरीर की हड्डियों, नसों, रक्त व मांसपेशियों को एक साथ पोषित करता है।',
      pa: 'ਪੰਜ ਫਾਸਫੇਟ ਦਾ ਇਹ ਸੁਮੇਲ ਸਰੀਰ ਦੇ ਹਰ ਅੰਗ ਨੂੰ ਤਾਕਤ ਬਖਸ਼ਦਾ ਹੈ।',
    },
  },
  {
    number: 25,
    code: 'BC-25',
    title: {
      en: 'Gastric Acidity, Flatulence & Dyspepsia',
      hi: 'अम्लपित्त (Acidity), खट्टी डकारें, जलन व अफरा',
      pa: 'ਤੇਜ਼ਾਬ (Acidity), ਛਾਤੀ ਦੀ ਜਲਣ ਤੇ ਅਫਾਰਾ',
    },
    category: 'digestive',
    composition: [
      { saltId: 'nat-phos', potency: '3X' },
      { saltId: 'nat-sulph', potency: '3X' },
      { saltId: 'silicea', potency: '6X' },
    ],
    indications: {
      en: [
        'Acid dyspepsia, sour eructations, heartburn, burning in stomach.',
        'Gastric fullness after meals, flatulence, yellow-coated tongue base.',
        'Digestive sluggishness caused by rich, spicy, or fried meals.',
      ],
      hi: [
        'पेट में जलन, सीने में जलन, खट्टी डकारें व मुंह में खट्टा पानी आना।',
        'भोजन के बाद पेट में भारीपन, गैस व जीभ की जड़ पर पीलापन।',
        'अधिक तेल-मसाले से उपजा अम्लपित्त (Acidity)।',
      ],
      pa: [
        'ਛਾਤੀ ਚ ਜਲਣ, ਤੇਜ਼ਾਬ, ਖੱਟੇ ਡਕਾਰ ਤੇ ਮੂੰਹ ਚ ਖੱਟਾ ਪਾਣੀ।',
        'ਖਾਣੇ ਪਿੱਛੋਂ ਪੇਟ ਭਾਰਾ ਹੋਣਾ ਤੇ ਗੈਸ।',
        'ਮਸਾਲੇਦਾਰ ਖਾਣੇ ਨਾਲ ਬਦਹਜ਼ਮੀ।',
      ],
    },
    dosage: {
      en: '4 tablets 15 minutes after meals with a sip of warm water.',
      hi: '४ गोलियां भोजन के १५ मिनट बाद थोड़े से गुनगुने पानी के साथ।',
      pa: '੪ ਗੋਲੀਆਂ ਖਾਣੇ ਤੋਂ ੧੫ ਮਿੰਟ ਬਾਅਦ ਕੋਸੇ ਪਾਣੀ ਨਾਲ।',
    },
    clinicalNote: {
      en: 'Natrum Phos breaks down excess lactic and carbonic acid into harmless water and carbon dioxide.',
      hi: 'नेट्रम फॉस आमाशय के अतिरिक्त एसिड को समाप्त कर तुरंत ठंडक पहुंचाता है।',
      pa: 'ਨੈਟਰਮ ਫਾਸ ਪੇਟ ਦੇ ਤੇਜ਼ਾਬ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    number: 26,
    code: 'BC-26',
    title: {
      en: 'Easy Parturition & Labor Support',
      hi: 'सुखद प्रसव सहायक व गर्भाशय पोषण',
      pa: 'ਸੌਖੀ ਜਣੇਪਾ ਸਹਾਇਕ ਅਤੇ ਗਰਭ ਧਾਰਨ ਸੰਭਾਲ',
    },
    category: 'skin_musculoskeletal',
    composition: [
      { saltId: 'calc-fluor', potency: '3X' },
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'kali-phos', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
    ],
    indications: {
      en: [
        'Prepares pelvic musculature and elastic tissues for comfortable labor.',
        'Relieves false labor pains, cramps, nervous apprehension, and fatigue.',
        'Taken in last 2-3 months of gestation under obstetrician knowledge.',
      ],
      hi: [
        'प्रसव काल को सुगम बनाने हेतु श्रोणि स्नायुओं व लोचदार तंतुओं को तैयार करना।',
        'गर्भावस्था के अंतिम महीनों में होने वाली ऐंठन, बेचैनी व दुर्बलता।',
        'गर्भावस्था के ७वें माह से चिकित्सक की देखरेख में उपयोगी।',
      ],
      pa: [
        'ਜਣੇਪੇ ਨੂੰ ਸੌਖਾ ਬਣਾਉਣ ਲਈ ਨਸਾਂ ਨੂੰ ਲਚਕਦਾਰ ਕਰਨਾ।',
        'ਗਰਭ ਦੇ ਆਖਰੀ ਮਹੀਨਿਆਂ ਚ ਕੜਵੱਲ ਤੇ ਘਬਰਾਹਟ।',
        'ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਨਾਲ ਸਹਾਇਕ।',
      ],
    },
    dosage: {
      en: '4 tablets twice daily with water during last trimester of pregnancy.',
      hi: '४ गोलियां दिन में २ बार गर्भावस्था की अंतिम तिमाही में।',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ੨ ਵਾਰ ਆਖਰੀ ਮਹੀਨਿਆਂ ਦੌਰਾਨ।',
    },
    clinicalNote: {
      en: 'Calc Fluor maintains uterine elasticity; Mag Phos prevents spasmodic non-dilating contractions.',
      hi: 'कैल्केरिया फ्लोर गर्भाशय में लचीलापन लाता है और मैग्नेशिया फॉस व्यर्थ की ऐंठन रोकता है।',
      pa: 'ਇਹ ਸੁਮੇਲ ਜਣੇਪੇ ਦੀਆਂ ਨਸਾਂ ਨੂੰ ਤਾਕਤ ਬਖਸ਼ਦਾ ਹੈ।',
    },
  },
  {
    number: 27,
    code: 'BC-27',
    title: {
      en: 'Vitality, Stamina & Male Debility',
      hi: 'ओज वर्धक, धातु दुर्बलता व स्नायु शक्ति',
      pa: 'ਮਰਦਾਨਾ ਕਮਜ਼ੋਰੀ, ਤਾਕਤ ਅਤੇ ਓਜ ਵਾਧਾ',
    },
    category: 'general',
    composition: [
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-phos', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
    ],
    indications: {
      en: [
        'Lack of vitality, nervous dread, sexual debility, premature fatigue.',
        'Mental exhaustion, involuntary emissions, aching back and calves.',
        'Depression, nervous prostration, and diminished stamina.',
      ],
      hi: [
        'शारीरिक ऊर्जा का अभाव, स्नायु दुर्बलता, शीघ्र थकावट व मानसिक अवसाद।',
        'कमर व पिंडलियों में दर्द, आत्म-विश्वास की कमी व धातु क्षय।',
        'तनावग्रस्त जीवनशैली से उत्पन्न ओज की कमी।',
      ],
      pa: [
        'ਸਰੀਰਕ ਊਰਜਾ ਦੀ ਕਮੀ, ਛੇਤੀ ਥਕਾਵਟ ਅਤੇ ਦਿਮਾਗੀ ਚਿੰਤਾ।',
        'ਕਮਰ ਅਤੇ ਪਿੰਨੀਆਂ ਚ ਦਰਦ, ਕਮਜ਼ੋਰੀ।',
        'ਸਰੀਰਕ ਤਾਕਤ ਤੇ ਧੀਰਜ ਵਧਾਉਣ ਲਈ।',
      ],
    },
    dosage: {
      en: '4 tablets 3 times daily before meals for 6-8 weeks.',
      hi: '४ गोलियां दिन में ३ बार भोजन से पूर्व, ६-८ सप्ताह नियमित।',
      pa: '੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ੩ ਵਾਰ ਖਾਣੇ ਤੋਂ ਪਹਿਲਾਂ ੬-੮ ਹਫ਼ਤੇ।',
    },
    clinicalNote: {
      en: 'Kali Phos restores depleted central nervous system phosphorus while Calc Phos builds cellular stamina.',
      hi: 'काली फॉस तंत्रिका तंत्र को पोषण देता है और कैल्केरिया फॉस नई जीवन शक्ति भरता है।',
      pa: 'ਕਾਲੀ ਫਾਸ ਦਿਮਾਗ ਤੇ ਨਸਾਂ ਨੂੰ ਪੂਰਾ ਪੋਸ਼ਣ ਦਿੰਦਾ ਹੈ।',
    },
  },
  {
    number: 28,
    code: 'BC-28',
    title: {
      en: 'Convalescence & Master Regenerator',
      hi: 'रोग-मुक्ति पश्चात नवऊर्जा व सर्व-रोग निवारक टॉनिक',
      pa: 'ਬਿਮਾਰੀ ਪਿੱਛੋਂ ਸਰੀਰਕ ਰਿਕਵਰੀ ਤੇ ਨਵੀਂ ਤਾਕਤ',
    },
    category: 'general',
    composition: [
      { saltId: 'calc-fluor', potency: '3X' },
      { saltId: 'calc-phos', potency: '3X' },
      { saltId: 'calc-sulph', potency: '3X' },
      { saltId: 'ferr-phos', potency: '3X' },
      { saltId: 'kali-mur', potency: '3X' },
      { saltId: 'kali-phos', potency: '3X' },
      { saltId: 'kali-sulph', potency: '3X' },
      { saltId: 'mag-phos', potency: '3X' },
      { saltId: 'nat-mur', potency: '3X' },
      { saltId: 'nat-phos', potency: '3X' },
      { saltId: 'nat-sulph', potency: '3X' },
      { saltId: 'silicea', potency: '6X' },
    ],
    indications: {
      en: [
        'Master biochemic compound containing all 12 tissue salts in balanced equilibrium.',
        'Post-illness exhaustion, chronic constitutional weakness, emaciation.',
        'Restores cellular ionic equilibrium after surgery, prolonged fevers, or burnout.',
      ],
      hi: [
        'सम्पूर्ण १२ लवणों का संतुलित महा-संयोजन; संपूर्ण शारीरिक कोशिकीय संतुलन।',
        'लंबे ज्वर, ऑपरेशन या गंभीर रोग के बाद शरीर में प्राण-ऊर्जा की पुनर्स्थापना।',
        'भूख न लगना, कमजोरी, बालों का झड़ना व रक्त-दोष को दूर करने हेतु।',
      ],
      pa: [
        'ਸਾਰੇ ੧੨ ਜੈਵਿਕ ਲੂਣਾਂ ਦਾ ਮਹਾਂ-ਸੁਮੇਲ; ਸਰੀਰਕ ਸੈੱਲਾਂ ਦੀ ਪੂਰੀ ਮੁਰੰਮਤ।',
        'ਲੰਬੀ ਬਿਮਾਰੀ ਜਾਂ ਅਪਰੇਸ਼ਨ ਪਿੱਛੋਂ ਸਰੀਰ ਨੂੰ ਮੁੜ ਖੜ੍ਹਾ ਕਰਨਾ।',
        'ਭੁੱਖ ਲਗਾਉਣਾ ਤੇ ਨਵਾਂ ਖੂਨ ਬਣਾਉਣਾ।',
      ],
    },
    dosage: {
      en: '4 tablets dissolved in lukewarm water twice daily for 1 to 2 months.',
      hi: '४ गोलियां गुनगुने पानी में घोलकर दिन में २ बार, १-२ माह तक।',
      pa: '੪ ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਚ ਦਿਨ ਚ ੨ ਵਾਰ ੧-੨ ਮਹੀਨੇ।',
    },
    clinicalNote: {
      en: 'Replenishes mineral deficits across all 12 cellular tissues, elevating vital immunity.',
      hi: 'शरीर के समस्त ऊतकों में खनिजों की पूर्ति कर प्राकृतिक रोग-प्रतिरोधक क्षमता (Immunity) को जागृत करता है।',
      pa: 'ਸਰੀਰ ਦੇ ਸਾਰੇ ਟਿਸ਼ੂਆਂ ਚ ਖਣਿਜ ਪੂਰੇ ਕਰਕੇ ਇਮਿਊਨਿਟੀ ਵਧਾਉਂਦਾ ਹੈ।',
    },
  },
];
