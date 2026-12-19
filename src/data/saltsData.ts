import { TissueSalt } from '../types';

export const TISSUE_SALTS: TissueSalt[] = [
  {
    id: 'calc-fluor',
    number: 1,
    latinName: 'Calcarea Fluorica',
    commonName: {
      en: 'Fluoride of Lime / Calcium Fluoride',
      hi: 'कैल्केरिया फ्लोरीका (कैल्शियम फ्लोराइड)',
      pa: 'ਕੈਲਕੇਰੀਆ ਫਲੋਰੀਕਾ (ਕੈਲਸ਼ੀਅਮ ਫਲੋਰਾਈਡ)',
    },
    chemicalFormula: 'CaF₂',
    chemicalPurity: {
      en: 'Precipitated pure calcium fluoride mineral lattice, mineral-bonded elastic fibril activator.',
      hi: 'शुद्ध अवक्षेपित कैल्शियम फ्लोराइड क्रिस्टल जालक, लोचदार तंतु उत्प्रेरक।',
      pa: 'ਸ਼ੁੱਧ ਕੈਲਸ਼ੀਅਮ ਫਲੋਰਾਈਡ ਕ੍ਰਿਸਟਲ ਜਾਲਕ, ਲਚਕਦਾਰ ਰੇਸ਼ੇ ਸੰਚਾਲਕ।',
    },
    svgPath: '/assets/images/calc-fluor.svg',
    themeColor: '#4F46E5',
    tagline: {
      en: 'The Master Restorer of Elasticity, Enamel & Connective Fiber',
      hi: 'शारीरिक लोच, दंत-एनेमल एवं संयोजी ऊतक का पुनर्स्थापक',
      pa: 'ਸਰੀਰਕ ਲਚਕਤਾ, ਦੰਦਾਂ ਦੇ ਐਨਾਮਲ ਅਤੇ ਜੋੜਨ ਵਾਲੇ ਟਿਸ਼ੂਆਂ ਦਾ ਮੁੜ-ਸਥਾਪਕ',
    },
    psychologicalMindProfile: {
      en: 'Unfounded chronic anxiety regarding financial ruin or poverty; indecisive, mental sluggishness with fear of want, depressive brooding over small trifles.',
      hi: 'आर्थिक तंगी व निर्धनता का अकारण गहरा भय; निर्णय लेने में असमर्थता, छोटी बातों पर व्यर्थ मानसिक चिंता एवं उदासी।',
      pa: 'ਗਰੀਬੀ ਜਾਂ ਆਰਥਿਕ ਨੁਕਸਾਨ ਦਾ ਬੇਬੁਨਿਆਦ ਡਰ; ਫੈਸਲੇ ਲੈਣ ਚ ਕਮਜ਼ੋਰੀ ਅਤੇ ਨਿੱਕੀਆਂ ਗੱਲਾਂ ਤੇ ਡੂੰਘੀ ਚਿੰਤਾ।',
    },
    physiologicalAffinity: {
      en: 'Elastic fibers of veins, arteries, skin, periosteum, bone surface, and tooth enamel. Restores contractility and tone to relaxed tissues.',
      hi: 'शिराओं, धमनियों, त्वचा, अस्थि-आवरण (पेरीओस्टियम) और दंत-एनेमल के लोचदार तंतु। शिथिल ऊतकों में संकुचन और दृढ़ता लौटाता है।',
      pa: 'ਨਾੜਾਂ, ਚਮੜੀ, ਹੱਡੀਆਂ ਦੇ ਪਰਦੇ ਅਤੇ ਦੰਦਾਂ ਦੇ ਐਨਾਮਲ ਦੇ ਲਚਕੀਲੇ ਰੇਸ਼ੇ। ਢਿੱਲੇ ਪਏ ਟਿਸ਼ੂਆਂ ਨੂੰ ਦੁਬਾਰਾ ਕਸਾਵਟ ਦਿੰਦਾ ਹੈ।',
    },
    guidingSymptoms: {
      en: [
        'Hard, stony, knotty glandular swellings and exostoses (bone spurs).',
        'Varicose veins, dilated blood vessels, hemorrhoids with piercing ache.',
        'Hardened crusts, chapped hands, deep painful fissures in palms and soles.',
        'Deficient tooth enamel, rapid dental decay, looseness of teeth.',
        'Relaxation of pelvic ligaments and prolapse of uterus or pelvic floor.',
      ],
      hi: [
        'पथरीली, कठोर ग्रंथियों की सूजन तथा अस्थि-विस्तार (हड्डी का बढ़ना/बोन स्पर)।',
        'वैरिकोज़ नसें, उभरी हुई नीली शिराएं एवं तीक्ष्ण दर्द वाले बवासीर के मस्से।',
        'हथेली व पैर की एड़ियों में गहरे दर्दनाक चीरे (फटी बिवाइयां) तथा खुरदरी त्वचा।',
        'दांतों के इनेमल की कमी, दांतों का जल्दी सड़ना व हिलना।',
        'श्रोणि स्नायुओं का ढीलापन तथा गर्भाशय या मूत्राशय का शिथिल होकर नीचे खिसकना।',
      ],
      pa: [
        'ਪੱਥਰ ਵਰਗੀਆਂ ਸਖ਼ਤ ਗਿਲਟੀਆਂ ਅਤੇ ਹੱਡੀਆਂ ਦਾ ਵਧਣਾ (ਬੋਨ ਸਪਰ)।',
        'ਵੈਰੀਕੋਜ਼ ਨਸਾਂ, ਫੁੱਲੀਆਂ ਹੋਈਆਂ ਨਾੜਾਂ ਅਤੇ ਚੋਭ ਵਾਲੇ ਬਵਾਸੀਰ ਦੇ ਮੱਸੇ।',
        'ਹੱਥਾਂ-ਪੈਰਾਂ ਦੀਆਂ ਅੱਡੀਆਂ ਦੇ ਡੂੰਘੇ ਚੀਰੇ ਅਤੇ ਖੁਰਦਰੀ ਚਮੜੀ।',
        'ਦੰਦਾਂ ਦੇ ਐਨਾਮਲ ਦਾ ਖੁਰਨਾ ਅਤੇ ਦੰਦਾਂ ਦਾ ਹਿੱਲਣਾ।',
        'ਅੰਗਾਂ ਦਾ ਢਿੱਲਾ ਪੈਣਾ ਅਤੇ ਹੇਠਾਂ ਵੱਲ ਖਿਸਕਣਾ।',
      ],
    },
    modalities: {
      aggravation: {
        en: ['During rest and beginning of motion', 'Cold damp drafts and weather changes'],
        hi: ['विश्राम की स्थिति में तथा चलना शुरू करते समय', 'ठंडी नम हवा तथा मौसम परिवर्तन से'],
        pa: ['ਆਰਾਮ ਕਰਨ ਸਮੇਂ ਅਤੇ ਹਿੱਲਣ ਦੀ ਸ਼ੁਰੂਆਤ ਚ', 'ਠੰਡੀ ਨਮ ਹਵਾ ਅਤੇ ਮੌਸਮ ਬਦਲਣ ਨਾਲ'],
      },
      amelioration: {
        en: ['Continued gentle motion and heat applications', 'Warm rubbings and dry ambient warmth'],
        hi: ['लगातार धीरे-धीरे चलने-फिरने से तथा गर्म सिकाई से', 'गर्म शुष्क वातावरण तथा हल्के मालिश से'],
        pa: ['ਲਗਾਤਾਰ ਹੌਲੀ ਹੌਲੀ ਤੁਰਨ ਨਾਲ ਅਤੇ ਗਰਮ ਸੇਕ ਨਾਲ', 'ਸੁੱਕੀ ਗਰਮੀ ਅਤੇ ਹਲਕੀ ਮਾਲਿਸ਼ ਨਾਲ'],
      },
    },
    constitutionalDosageGuide: {
      potency3X: {
        en: 'Indicated for severe indurations, hard bony outgrowths, and chronic deep calluses (2 tablets twice daily).',
        hi: 'कठोर गिल्टियों, हड्डियों के उभार व पुरानी फटी त्वचा के लिए (२ गोली दिन में दो बार)।',
        pa: 'ਸਖ਼ਤ ਰਸੌਲੀਆਂ, ਹੱਡੀਆਂ ਦੇ ਵਾਧੇ ਅਤੇ ਡੂੰਘੇ ਚੀਰਿਆਂ ਲਈ (੨ ਗੋਲੀਆਂ ਦਿਨ ਚ ਦੋ ਵਾਰ)।',
      },
      potency6X: {
        en: 'Standard clinical tissue potency: Varicose veins, early hemorrhoids, loose teeth (4 tablets 3 times daily in warm water).',
        hi: 'मानक क्लीनिकल शक्ति: वैरिकोज़ नसों, बवासीर व दांतों की दुर्बलता हेतु (४ गोली गुनगुने पानी से दिन में ३ बार)।',
        pa: 'ਮਿਆਰੀ ਕਲੀਨਿਕਲ ਖੁਰਾਕ: ਵੈਰੀਕੋਜ਼ ਨਾੜਾਂ, ਬਵਾਸੀਰ ਅਤੇ ਦੰਦਾਂ ਦੀ ਕਮਜ਼ੋਰੀ ਲਈ (੪ ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਨਾਲ ਦਿਨ ਚ ੩ ਵਾਰ)।',
      },
      potency12X: {
        en: 'Sub-acute relaxation of connective tissue and ligament sprains (3 tablets twice daily for 3 weeks).',
        hi: 'स्नायु मोच एवं संयोजी ऊतकों की शिथिलता में (३ गोली दिन में दो बार ३ सप्ताह तक)।',
        pa: 'ਮੋਚ ਅਤੇ ਢਿੱਲੇ ਪਏ ਲਿਗਾਮੈਂਟਾਂ ਲਈ (੩ ਗੋਲੀਆਂ ਦਿਨ ਚ ਦੋ ਵਾਰ)।',
      },
      potency200X: {
        en: 'Deep chronic constitutional dystrophies and structural osseous debility (Single dose weekly under supervision).',
        hi: 'गंभीर संवैधानिक अस्थि दुर्बलता हेतु (सप्ताह में एक बार चिकित्सक की देखरेख में)।',
        pa: 'ਪੁਰਾਣੀ ਹੱਡੀਆਂ ਦੀ ਕਮਜ਼ੋਰੀ ਲਈ (ਹਫ਼ਤੇ ਚ ਇੱਕ ਵਾਰ)।',
      },
    },
    ayurvedicDoshicAffinity: {
      en: 'Pacifies Vata dosha aggravated in Asthi and Majja dhatus (bones & marrow).',
      hi: 'अस्थि एवं मज्जा धातु में कुपित वात दोष का शमन करता है।',
      pa: 'ਅਸਥੀ (ਹੱਡੀਆਂ) ਅਤੇ ਮੱਜਾ ਵਿੱਚ ਵਧੇ ਵਾਤ ਦੋਸ਼ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    id: 'calc-phos',
    number: 2,
    latinName: 'Calcarea Phosphorica',
    commonName: {
      en: 'Phosphate of Lime / Calcium Phosphate',
      hi: 'कैल्केरिया फॉस्फोरिका (कैल्शियम फॉस्फेट)',
      pa: 'ਕੈਲਕੇਰੀਆ ਫ਼ਾਸਫ਼ੋਰੀਕਾ (ਕੈਲਸ਼ੀਅਮ ਫ਼ਾਸਫ਼ੇਟ)',
    },
    chemicalFormula: 'Ca₃(PO₄)₂',
    chemicalPurity: {
      en: 'Pure tribasic calcium phosphate crystal powder, essential bone and cell matrix builder.',
      hi: 'शुद्ध ट्राइबेसिक कैल्शियम फॉस्फेट, अस्थि एवं नव-कोशिका निर्माणकारी मूल लवण।',
      pa: 'ਸ਼ੁੱਧ ਕੈਲਸ਼ੀਅਮ ਫ਼ਾਸਫ਼ੇਟ, ਹੱਡੀਆਂ ਅਤੇ ਸੈੱਲਾਂ ਦੀ ਉਸਾਰੀ ਕਰਨ ਵਾਲਾ ਪ੍ਰਮੁੱਖ ਲੂਣ।',
    },
    svgPath: '/assets/images/calc-phos.svg',
    themeColor: '#0284C7',
    tagline: {
      en: 'The Vital Cell-Architect for Growth, Bone Formation & Convalescence',
      hi: 'शारीरिक विकास, अस्थि निर्माण एवं रोगमुक्ति का मुख्य पोषक सूत्र',
      pa: 'ਵਿਕਾਸ, ਹੱਡੀਆਂ ਦੇ ਨਿਰਮਾਣ ਅਤੇ ਰੋਗ-ਮੁਕਤੀ ਲਈ ਸੈੱਲ ਨਿਰਮਾਤਾ',
    },
    psychologicalMindProfile: {
      en: 'Peevish, fretful children; slow comprehension, memory fatigue after study; restless desire to wander and change places with sighing respiration.',
      hi: 'चिड़चिड़े, क्रोधी बच्चे; पढ़ाई के बाद मानसिक थकावट, एकाग्रता की कमी; एक स्थान पर न टिक पाना और बार-बार गहरी ठंडी सांसें लेना।',
      pa: 'ਚਿੜਚਿੜੇ ਬੱਚੇ; ਪੜ੍ਹਾਈ ਤੋਂ ਬਾਅਦ ਦਿਮਾਗੀ ਥਕਾਵਟ; ਇੱਕ ਥਾਂ ਟਿਕ ਨਾ ਸਕਣਾ ਅਤੇ ਬੇਚੈਨੀ।',
    },
    physiologicalAffinity: {
      en: 'All new cell formations, bones, teeth, blood corpuscles, gastric juice, and convalescent tissue regeneration.',
      hi: 'सभी नई कोशिकाओं का निर्माण, अस्थियां, दंत-कंकाल, रक्त कणिकाएं तथा जठर रस (पाचक स्राव)।',
      pa: 'ਨਵੇਂ ਸੈੱਲਾਂ ਦੀ ਰਚਨਾ, ਹੱਡੀਆਂ, ਦੰਦ, ਖੂਨ ਦੇ ਕਣ ਅਤੇ ਪਾਚਕ ਰਸ।',
    },
    guidingSymptoms: {
      en: [
        'Delayed closure of fontanelles in infants with slow dentition.',
        'Non-union or slow healing of fractured bones with weak callus.',
        'Growing pains in rapid-growing children and tall slender adolescents.',
        'Anemia, chlorosis, profound debility following chronic illness or childbirth.',
        'Numbness, crawling formication, cold sensation in limbs.',
      ],
      hi: [
        'शिशुओं के सिर के तालू (फॉन्टानेल) का देर से भरना तथा दांत निकलने में विलंब व कष्ट।',
        'टूटी हुई हड्डियों का देर से जुड़ना या अधूरा कैलस बनना।',
        'तेजी से बढ़ते बच्चों व किशोरों में हड्डियों व पिंडलियों का दर्द (ग्रोइंग पेन्स)।',
        'रक्ताल्पता (एनीमिया), पुरानी बीमारी के बाद का सूखापन व अत्यधिक शारीरिक दुर्बलता।',
        'हाथ-पैरों में चींटियां रेंगने जैसा अहसास (सुन्नपन) व ठंडापन।',
      ],
      pa: [
        'ਬੱਚਿਆਂ ਦੇ ਸਿਰ ਦੇ ਤਾਲੂ ਦਾ ਦੇਰ ਨਾਲ ਭਰਨਾ ਅਤੇ ਦੰਦ ਦੇਰ ਨਾਲ ਨਿਕਲਣਾ।',
        'ਟੁੱਟੀਆਂ ਹੱਡੀਆਂ ਦਾ ਹੌਲੀ ਜੁੜਨਾ ਜਾਂ ਕੱਚਾ ਕੈਲਸ ਬਣਨਾ।',
        'ਵੱਧ ਰਹੇ ਬੱਚਿਆਂ ਵਿੱਚ ਲੱਤਾਂ ਅਤੇ ਹੱਡੀਆਂ ਦਾ ਦਰਦ।',
        'ਖੂਨ ਦੀ ਕਮੀ (ਐਨੀਮੀਆ) ਅਤੇ ਲੰਬੀ ਬਿਮਾਰੀ ਤੋਂ ਬਾਅਦ ਦੀ ਕਮਜ਼ੋਰੀ।',
        'ਹੱਥਾਂ-ਪੈਰਾਂ ਦਾ ਸੁੰਨ ਹੋਣਾ ਅਤੇ ਕੀੜੀਆਂ ਤੁਰਨ ਦਾ ਅਹਿਸਾਸ।',
      ],
    },
    modalities: {
      aggravation: {
        en: ['Cold drafts, snow-melting weather, mental exertion', 'Thinking of symptoms'],
        hi: ['ठंडी हवा, बर्फ पिघलते मौसम, मानसिक श्रम से', 'लक्षणों के बारे में बार-बार सोचने पर'],
        pa: ['ਠੰਡੀ ਹਵਾ, ਬਰਫ਼ੀਲੇ ਮੌਸਮ ਅਤੇ ਦਿਮਾਗੀ ਮਿਹਨਤ ਨਾਲ', 'ਤਕਲੀਫਾਂ ਬਾਰੇ ਸੋਚਣ ਨਾਲ'],
      },
      amelioration: {
        en: ['Warm dry summer weather', 'Lying down and resting quietly'],
        hi: ['गर्म शुष्क ग्रीष्म ऋतु में', 'शांतिपूर्वक सीधे लेट जाने से'],
        pa: ['ਨਿੱਘੇ ਸੁੱਕੇ ਮੌਸਮ ਵਿੱਚ', 'ਸ਼ਾਂਤੀ ਨਾਲ ਲੇਟਣ ਨਾਲ'],
      },
    },
    constitutionalDosageGuide: {
      potency3X: {
        en: 'Indicated in severe rickets, delayed fontanelles, and poor bone mineral density (3 tablets 3 times daily).',
        hi: 'रिकेट्स (सूखा रोग), कमजोर हड्डियों तथा देर से तालू भरने में (३ गोली दिन में ३ बार)।',
        pa: 'ਹੱਡੀਆਂ ਦੇ ਸੋਕੇ ਅਤੇ ਕਮਜ਼ੋਰੀ ਵਿੱਚ (੩ ਗੋਲੀਆਂ ਦਿਨ ਚ ੩ ਵਾਰ)।',
      },
      potency6X: {
        en: 'Standard tonic potency: Teething difficulties, growing pains, post-illness anemia (4 tablets twice daily).',
        hi: 'मानक टॉनिक शक्ति: बच्चों के दांत निकलते समय, हड्डियों के दर्द व कमजोरी में (४ गोली दिन में २ बार)।',
        pa: 'ਮਿਆਰੀ ਟੌਨਿਕ ਖੁਰਾਕ: ਦੰਦ ਨਿਕਲਣ ਦੀ ਤਕਲੀਫ ਅਤੇ ਵਧ ਰਹੇ ਬੱਚਿਆਂ ਲਈ (੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ੨ ਵਾਰ)।',
      },
      potency12X: {
        en: 'Digestive debility, chronic dyspepsia with craving for salted bacon (3 tablets before meals).',
        hi: 'मंदाग्नि, अपच व पुरानी कमजोरी में (३ गोली भोजन से पूर्व)।',
        pa: 'ਪਾਚਨ ਦੀ ਕਮਜ਼ੋਰੀ ਅਤੇ ਪੁਰਾਣੀ ਬਦਹਜ਼ਮੀ ਲਈ (੩ ਗੋਲੀਆਂ ਖਾਣੇ ਤੋਂ ਪਹਿਲਾਂ)।',
      },
      potency200X: {
        en: 'Deep chronic rickets and constitutional scrofula (Weekly single dose).',
        hi: 'गंभीर संवैधानिक कमजोरी हेतु (सप्ताह में एक बार)।',
        pa: 'ਪੁਰਾਣੀ ਸੰਵਿਧਾਨਕ ਕਮਜ਼ੋਰੀ ਲਈ (ਹਫ਼ਤੇ ਚ ਇੱਕ ਵਾਰ)।',
      },
    },
    ayurvedicDoshicAffinity: {
      en: 'Nourishes Rasa, Rakta, and Asthi dhatus, pacifying Vata-Pitta imbalances.',
      hi: 'रस, रक्त तथा अस्थि धातुओं का पोषण करता है, वात-पित्त शमन।',
      pa: 'ਰਸ, ਰਕਤ ਅਤੇ ਅਸਥੀ ਧਾਤੂਆਂ ਨੂੰ ਪੁਸ਼ਟ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    id: 'calc-sulph',
    number: 3,
    latinName: 'Calcarea Sulphurica',
    commonName: {
      en: 'Sulphate of Lime / Calcium Sulphate / Gypsum',
      hi: 'कैल्केरिया सल्फ्यूरिका (कैल्शियम सल्फेट / प्लास्टर लवण)',
      pa: 'ਕੈਲਕੇਰੀਆ ਸਲਫ਼ਿਊਰਿਕਾ (ਕੈਲਸ਼ੀਅਮ ਸਲਫ਼ੇਟ)',
    },
    chemicalFormula: 'CaSO₄',
    chemicalPurity: {
      en: 'Pure anhydrous calcium sulphate, blood-cleansing suppuration terminating agent.',
      hi: 'शुद्ध कैल्शियम सल्फेट, रक्त शोधक तथा मवाद-निवारक लवण।',
      pa: 'ਸ਼ੁੱਧ ਕੈਲਸ਼ੀਅਮ ਸਲਫ਼ੇਟ, ਖੂਨ ਸਾਫ਼ ਕਰਨ ਵਾਲਾ ਅਤੇ ਪਾਕ ਮੁਕਾਉਣ ਵਾਲਾ ਲੂਣ।',
    },
    svgPath: '/assets/images/calc-sulph.svg',
    themeColor: '#D97706',
    tagline: {
      en: 'The Purifying Healer for Chronic Suppurations & Skin Eruptions',
      hi: 'पुराने मवाद, फोड़े-फुंसी व त्वचा विकारों का परम शोधक लवण',
      pa: 'ਪੁਰਾਣੀਆਂ ਫਿਣਸੀਆਂ, ਪਾਕ ਅਤੇ ਚਮੜੀ ਰੋਗਾਂ ਦਾ ਸੋਧਕ ਲੂਣ',
    },
    psychologicalMindProfile: {
      en: 'Irritable, anxious, capricious mood; discontented with surroundings; hurried disposition with sudden bouts of anger and obstinacy.',
      hi: 'चिड़चिड़ा, शक्की स्वभाव; वर्तमान वातावरण से असंतोष; हर काम में जल्दबाजी तथा अचानक क्रोध व हठ।',
      pa: 'ਖਿਝੂ ਸੁਭਾਅ; ਆਲੇ-ਦੁਆਲੇ ਤੋਂ ਅਸੰਤੁਸ਼ਟੀ; ਕਾਹਲ ਅਤੇ ਅੜੀਅਲਪੁਣਾ।',
    },
    physiologicalAffinity: {
      en: 'Connective tissues, epithelium, liver, serous membranes; terminates pus formation once an exit has opened.',
      hi: 'संयोजी ऊतक, उपकला (त्वचा), यकृत, श्लेष्मा झिल्लियां; मवाद का मुंह खुल जाने के बाद स्राव सुखाता है।',
      pa: 'ਚਮੜੀ ਦੇ ਸੈੱਲ, ਜਿਗਰ ਅਤੇ ਝਿੱਲੀਆਂ; ਪਾਕ ਦਾ ਮੂੰਹ ਖੁੱਲ੍ਹਣ ਤੋਂ ਬਾਅਦ ਜ਼ਖ਼ਮ ਭਰਦਾ ਹੈ।',
    },
    guidingSymptoms: {
      en: [
        'Suppurations continuing long after an outlet has opened; thick, lumpy, yellow pus.',
        'Boils, carbuncles, cystic acne, cuts that fester and will not heal cleanly.',
        'Cold in the head with thick, yellowish, bloody or purulent mucus.',
        'Skin affections with yellow crusts and scales, eczema with yellowish scabs.',
        'Corneal ulcerations, purulent conjunctivitis, burning discharge.',
      ],
      hi: [
        'फोड़े का मुंह खुलने के बाद भी लगातार गाढ़ा, पीला, चिपचिपा मवाद बहना।',
        'जिद्दी मुहांसे, बालतोड़, कारबंकल और कटे-छिले घाव जो पक जाते हैं और नहीं भरते।',
        'जुकाम जिसमें गाढ़ा, पीला, रक्तिम बलगम निकलता हो।',
        'पीली पपड़ी वाली खाज-खुजली व एक्जिमा।',
        'आंखों के छाले तथा पीला स्राव।',
      ],
      pa: [
        'ਫੋੜੇ ਦਾ ਮੂੰਹ ਖੁੱਲ੍ਹਣ ਤੋਂ ਬਾਅਦ ਵੀ ਗਾੜ੍ਹੀ ਪੀਲੀ ਪਾਕ ਲਗਾਤਾਰ ਵਗਣਾ।',
        'ਚਿਹਰੇ ਦੇ ਕਿੱਲ-ਮੁਹਾਸੇ ਅਤੇ ਜ਼ਖ਼ਮ ਜੋ ਪੱਕ ਜਾਂਦੇ ਹਨ।',
        'ਗਾੜ੍ਹੇ ਪੀਲੇ ਰੇਸ਼ੇ ਵਾਲਾ ਜ਼ੁਕਾਮ।',
        'ਪੀਲੀਆਂ ਖਰੀਂਡਾਂ ਵਾਲੀ ਖਾਰਸ਼ ਅਤੇ ਐਗਜ਼ੀਮਾ।',
        'ਅੱਖਾਂ ਚੋਂ ਪੀਲਾ ਪਾਣੀ ਵਗਣਾ।',
      ],
    },
    modalities: {
      aggravation: {
        en: ['Warmth of room, hot bath, working in water', 'Drafts of air'],
        hi: ['गर्म कमरे में, गर्म पानी से नहाने पर, गीले काम से', 'हवा के तेज झोंकों से'],
        pa: ['ਗਰਮ ਕਮਰੇ ਚ, ਗਰਮ ਪਾਣੀ ਨਾਲ ਨਹਾਉਣ ਤੇ', 'ਤੇਜ਼ ਹਵਾ ਦੇ ਬੁੱਲਿਆਂ ਨਾਲ'],
      },
      amelioration: {
        en: ['Cool open fresh air', 'Uncovering the body and dry atmosphere'],
        hi: ['खुली ताजी ठंडी हवा में', 'शरीर से कपड़े हटाने पर तथा सूखे मौसम में'],
        pa: ['ਖੁੱਲ੍ਹੀ ਤਾਜ਼ੀ ਠੰਡੀ ਹਵਾ ਵਿੱਚ', 'ਕੱਪੜੇ ਹਲਕੇ ਕਰਨ ਤੇ'],
      },
    },
    constitutionalDosageGuide: {
      potency3X: {
        en: 'Indicated for sluggish open fistulas, deep chronic carbuncles (2 tablets twice daily).',
        hi: 'पुराने नासूर (भगंदर) व जिद्दी फोड़ों में (२ गोली दिन में दो बार)।',
        pa: 'ਪੁਰਾਣੇ ਭਗੰਦਰ ਅਤੇ ਜ਼ਿੱਦੀ ਫੋੜਿਆਂ ਲਈ (੨ ਗੋਲੀਆਂ ਦਿਨ ਚ ਦੋ ਵਾਰ)।',
      },
      potency6X: {
        en: 'Standard clinical salt potency: Teen acne, lingering abscess drainage (4 tablets 3 times daily).',
        hi: 'मानक शक्ति: मुहांसों व मवाद रोकने हेतु (४ गोली दिन में ३ बार)।',
        pa: 'ਮਿਆਰੀ ਖੁਰਾਕ: ਕਿੱਲਾਂ ਅਤੇ ਪਾਕ ਸੁਕਾਉਣ ਲਈ (੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ੩ ਵਾਰ)।',
      },
      potency12X: {
        en: 'Chronic catarrhal discharge, yellowish sinus drainage (3 tablets twice daily).',
        hi: 'पुराने साइनसाइटिस व पीले कफ में (३ गोली दिन में दो बार)।',
        pa: 'ਪੁਰਾਣੇ ਰੇਸ਼ੇ ਅਤੇ ਸਾਈਨਸ ਲਈ (੩ ਗੋਲੀਆਂ ਦਿਨ ਚ ਦੋ ਵਾਰ)।',
      },
      potency200X: {
        en: 'Deep-seated chronic suppurative diathesis (Weekly dose).',
        hi: 'गंभीर मवाद प्रवृत्ति हेतु (सप्ताह में एक खुराक)।',
        pa: 'ਪੁਰਾਣੀ ਪਾਕ ਬਣਨ ਦੀ ਆਦਤ ਲਈ (ਹਫ਼ਤੇ ਚ ਇੱਕ ਵਾਰ)।',
      },
    },
    ayurvedicDoshicAffinity: {
      en: 'Purifies Rakta and Mamsa dhatus; balances aggravated Pitta and Kapha.',
      hi: 'रक्त एवं मांस धातु का शोधन; कुपित पित्त-कफ का संतुलन।',
      pa: 'ਰਕਤ ਅਤੇ ਮਾਸ ਧਾਤੂ ਨੂੰ ਸਾਫ਼ ਕਰਦਾ ਹੈ; ਪਿੱਤ ਅਤੇ ਕਫ਼ ਨੂੰ ਸੰਤੁਲਿਤ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    id: 'ferr-phos',
    number: 4,
    latinName: 'Ferrum Phosphoricum',
    commonName: {
      en: 'Phosphate of Iron / Iron Phosphate',
      hi: 'फेरम फॉस्फोरिकम (लौह फॉस्फेट)',
      pa: 'ਫੈਰਮ ਫ਼ਾਸਫ਼ੋਰੀਕਮ (ਲੋਹਾ ਫ਼ਾਸਫ਼ੇਟ)',
    },
    chemicalFormula: 'Fe₃(PO₄)₂',
    chemicalPurity: {
      en: 'Precipitated pure iron phosphate, primary oxygen carrier and first-stage inflammation controller.',
      hi: 'शुद्ध लौह फॉस्फेट, रक्त में ऑक्सीजन संवाहक एवं प्रथम चरण शोथ-निवारक।',
      pa: 'ਸ਼ੁੱਧ ਆਇਰਨ ਫ਼ਾਸਫ਼ੇਟ, ਖੂਨ ਵਿੱਚ ਆਕਸੀਜਨ ਵਾਹਕ ਅਤੇ ਸ਼ੁਰੂਆਤੀ ਸੋਜ ਨਿਯੰਤਰਕ।',
    },
    svgPath: '/assets/images/ferr-phos.svg',
    themeColor: '#DC2626',
    tagline: {
      en: 'The First-Line Guardian for Acute Fever, Congestion & Oxygenation',
      hi: 'तीव्र ज्वर, रक्ताधिक्य एवं सूजन के प्रथम चरण का मुख्य रक्षक',
      pa: 'ਤੇਜ਼ ਬੁਖਾਰ, ਸ਼ੁਰੂਆਤੀ ਸੋਜ ਅਤੇ ਆਕਸੀਜਨ ਦੀ ਕਮੀ ਦਾ ਪਹਿਲਾ ਰਖਵਾਲਾ',
    },
    psychologicalMindProfile: {
      en: 'Talkative, excited, hyper-sensitive during initial febrile onset; delirious at high temperature; aversion to mental work when tired.',
      hi: 'बुखार शुरू होते ही अत्यधिक बोलना व उत्तेजना; तेज ज्वर में प्रलाप; थकावट में मानसिक कार्य से अरुचि।',
      pa: 'ਬੁਖਾਰ ਵੇਲੇ ਬਹੁਤਾ ਬੋਲਣਾ ਅਤੇ ਉਤੇਜਨਾ; ਤੇਜ਼ ਤਾਪ ਚ ਬੇਸੁੱਧੀ; ਦਿਮਾਗੀ ਕੰਮ ਤੋਂ ਝਿਜਕ।',
    },
    physiologicalAffinity: {
      en: 'Red blood cells (hemoglobin), circular muscle fibers of blood vessel walls, respiratory mucous membranes, synovial capsules.',
      hi: 'रक्त कणिकाएं (हीमोग्लोबिन), रक्त वाहिकाओं की मांसपेशियां, श्वसन तंत्र की श्लेष्मा झिल्लियां।',
      pa: 'ਲਾਲ ਰਕਤ ਕਣ (ਹੀਮੋਗਲੋਬਿਨ), ਖੂਨ ਦੀਆਂ ਨਾੜੀਆਂ ਦੀਆਂ ਮਾਸਪੇਸ਼ੀਆਂ ਅਤੇ ਸਾਹ ਪ੍ਰਣਾਲੀ।',
    },
    guidingSymptoms: {
      en: [
        'First stage of all inflammatory conditions and fevers before exudation or pus develops.',
        'Flushed face, full soft rapid pulse, burning heat without sweating.',
        'Acute congestive headaches with throbbing in temples and red eyes.',
        'Early sore throat, painful swallowing, dry hacking irritating cough.',
        'Nosebleeds (epistaxis) with bright red blood in children and young people.',
      ],
      hi: [
        'सभी प्रकार के बुखार व सूजन का पहला चरण (जब तक कफ या मवाद न बना हो)।',
        'चेहरा तमतमाया लाल, तेज कोमल नाड़ी, बिना पसीने के तेज तपन।',
        'कनपटी में धड़कन जैसा सिरदर्द तथा आंखों में लाली।',
        'गले में दर्द, निगलने में कष्ट तथा सूखी खुरदरी खांसी की शुरुआत।',
        'बच्चों में नाक से चमकीला लाल खून बहना (नकसीर फूटना)।',
      ],
      pa: [
        'ਕਿਸੇ ਵੀ ਬੁਖਾਰ ਜਾਂ ਸੋਜ ਦਾ ਸ਼ੁਰੂਆਤੀ ਦੌਰ (ਪਾਕ ਬਣਨ ਤੋਂ ਪਹਿਲਾਂ)।',
        'ਚਿਹਰਾ ਲਾਲ-ਸੂਹਾ, ਤੇਜ਼ ਨਬਜ਼ ਅਤੇ ਸਰੀਰ ਦਾ ਤਪਣਾ।',
        'ਸਿਰ ਦੀਆਂ ਕੰਨਪਟੀਆਂ ਵਿੱਚ ਧੜਕਨ ਵਰਗਾ ਦਰਦ।',
        'ਗਲੇ ਦੀ ਦਰਦ, ਖੰਘ ਦੀ ਸ਼ੁਰੂਆਤ ਅਤੇ ਨਕਸੀਰ (ਨੱਕ ਚੋਂ ਖੂਨ ਵਗਣਾ)।',
        'ਸਾਹ ਚੜ੍ਹਨਾ ਅਤੇ ਸ਼ੁਰੂਆਤੀ ਛਾਤੀ ਦਾ ਜਾਮ ਹੋਣਾ।',
      ],
    },
    modalities: {
      aggravation: {
        en: ['Rapid motion, night (4 to 6 AM), touch and pressure', 'Warmth and sun'],
        hi: ['तेज चलने से, रात (सुबह ४ से ६ बजे), छूने से', 'गर्माहट और धूप से'],
        pa: ['ਤੇਜ਼ ਹਿੱਲਣ-ਜੁੱਲਣ ਨਾਲ, ਰਾਤ ਵੇਲੇ, ਛੂਹਣ ਨਾਲ', 'ਗਰਮੀ ਅਤੇ ਧੁੱਪ ਨਾਲ'],
      },
      amelioration: {
        en: ['Cold local compresses, slow walking', 'Rest in quiet room'],
        hi: ['ठंडी पट्टी रखने से, धीरे-धीरे टहलने से', 'शांत कमरे में विश्राम से'],
        pa: ['ਠੰਡੀਆਂ ਪੱਟੀਆਂ ਰੱਖਣ ਨਾਲ, ਹੌਲੀ ਹੌਲੀ ਤੁਰਨ ਨਾਲ', 'ਸ਼ਾਂਤ ਕਮਰੇ ਚ ਆਰਾਮ ਨਾਲ'],
      },
    },
    constitutionalDosageGuide: {
      potency3X: {
        en: 'Indicated for low hemoglobin, hypochromic anemia (2 tablets 3 times daily with meals).',
        hi: 'खून की कमी (हीमोग्लोबिन बढ़ाने) हेतु (२ गोली भोजन के साथ दिन में ३ बार)।',
        pa: 'ਹੀਮੋਗਲੋਬਿਨ ਵਧਾਉਣ ਲਈ (੨ ਗੋਲੀਆਂ ਖਾਣੇ ਨਾਲ ਦਿਨ ਚ ੩ ਵਾਰ)।',
      },
      potency6X: {
        en: 'First acute febrile choice: Dissolve 4 tablets in warm water every 30-60 minutes in acute fever.',
        hi: 'तीव्र ज्वर की पहली दवा: तेज बुखार में ४ गोली गुनगुने पानी में हर ३०-६० मिनट में।',
        pa: 'ਤੇਜ਼ ਬੁਖਾਰ ਲਈ: ੪ ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਚ ਹਰ ਅੱਧੇ-ਪੌਣੇ ਘੰਟੇ ਬਾਅਦ।',
      },
      potency12X: {
        en: 'Sub-acute respiratory congestion, dry cough (3 tablets 4 times daily).',
        hi: 'सूखी खांसी व फेफड़ों के आरंभिक जकड़न में (३ गोली दिन में ४ बार)।',
        pa: 'ਸੁੱਕੀ ਖੰਘ ਅਤੇ ਛਾਤੀ ਦੀ ਜਕੜਨ ਲਈ (੩ ਗੋਲੀਆਂ ਦਿਨ ਚ ੪ ਵਾਰ)।',
      },
      potency200X: {
        en: 'Recurrent inflammatory tendency and vascular weakness (Weekly single dose).',
        hi: 'बार-बार बुखार व सूजन आने की प्रवृत्ति पर (साप्ताहिक एक खुराक)।',
        pa: 'ਵਾਰ-ਵਾਰ ਬੁਖਾਰ ਹੋਣ ਦੀ ਆਦਤ ਲਈ (ਹਫ਼ਤਾਵਾਰੀ ਖੁਰਾਕ)।',
      },
    },
    ayurvedicDoshicAffinity: {
      en: 'Directly pacifies Pitta dosha in Rakta dhatu (cooling blood fire).',
      hi: 'रक्त धातु में पित्त दोष का शमन करता है (रक्त की उष्णता शांत करना)।',
      pa: 'ਰਕਤ ਧਾਤੂ ਵਿੱਚ ਪਿੱਤ ਦੋਸ਼ ਦੀ ਗਰਮੀ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    id: 'kali-mur',
    number: 5,
    latinName: 'Kali Muriaticum',
    commonName: {
      en: 'Chloride of Potassium / Potassium Chloride',
      hi: 'काली म्यूरिएटिकम (पोटेशियम क्लोराइड)',
      pa: 'ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ (ਪੋਟਾਸ਼ੀਅਮ ਕਲੋਰਾਈਡ)',
    },
    chemicalFormula: 'KCl',
    chemicalPurity: {
      en: 'Pure potassium chloride crystals, regulator of fibrinous exudations and mucous membranes.',
      hi: 'शुद्ध पोटेशियम क्लोराइड, रेशेदार स्राव एवं गाढ़े कफ का नियंत्रक लवण।',
      pa: 'ਸ਼ੁੱਧ ਪੋਟਾਸ਼ੀਅਮ ਕਲੋਰਾਈਡ, ਗਾੜ੍ਹੇ ਰੇਸ਼ੇ ਅਤੇ ਕਫ਼ ਨੂੰ ਨਿਯੰਤਰਿਤ ਕਰਨ ਵਾਲਾ ਲੂਣ।',
    },
    svgPath: '/assets/images/kali-mur.svg',
    themeColor: '#059669',
    tagline: {
      en: 'The Second-Stage Decongestant for White Discharges & Glandular Stasis',
      hi: 'सफेद गाढ़े स्राव, जीभ पर सफेद लेप एवं सूजन के द्वितीय चरण का निवारक',
      pa: 'ਚਿੱਟੇ ਗਾੜ੍ਹੇ ਰੇਸ਼ੇ, ਜੀਭ ਉੱਤੇ ਚਿੱਟੀ ਪਰਤ ਅਤੇ ਸੋਜ ਦੇ ਦੂਜੇ ਪੜਾਅ ਦਾ ਲੂਣ',
    },
    psychologicalMindProfile: {
      en: 'Imagines must starve; gloomy, taciturn, irritable on waking; sluggish cerebration accompanied by sluggish liver function.',
      hi: 'भूखे मरने की व्यर्थ आशंका; उदास, कम बोलने वाला, सोकर उठने पर चिड़चिड़ा; यकृत की सुस्ती से मानसिक मंदी।',
      pa: 'ਉਦਾਸ, ਘੱਟ ਬੋਲਣ ਵਾਲਾ, ਜਾਗਣ ਤੇ ਖਿਝੂ; ਜਿਗਰ ਦੀ ਸੁਸਤੀ ਕਾਰਨ ਦਿਮਾਗੀ ਭਾਰੀਪਨ।',
    },
    physiologicalAffinity: {
      en: 'Fibrin of blood, epithelial cells of mucous lining, lymph glands, eustachian tubes, middle ear.',
      hi: 'रक्त का फाइब्रिन, श्लेष्मा झिल्ली की कोशिकाएं, लसीका ग्रंथियां (लिम्फ नोड्स), कान की यूस्टेशियन नली।',
      pa: 'ਖੂਨ ਦਾ ਫਾਈਬਰਿਨ, ਲਿੰਫ ਗ੍ਰੰਥੀਆਂ ਅਤੇ ਕੰਨਾਂ ਦੀਆਂ ਨਾੜੀਆਂ।',
    },
    guidingSymptoms: {
      en: [
        'Second stage of inflammation characterized by fibrinous, thick, white or grayish-white exudations.',
        'White or grayish-white coating at base of tongue; pasty white tongue.',
        'Swollen tonsils with white crypts or gray patches; chronic eustachian catarrh causing deafness.',
        'Cough with thick, white, milky phlegm; difficult rattling expectoration.',
        'Skin eruptions with thick white flour-like scabs or vesicles containing milky fluid.',
      ],
      hi: [
        'सूजन का दूसरा चरण जिसमें गाढ़ा, सफेद, चिपचिपा स्राव या कफ निकलता हो।',
        'जीभ की जड़ पर सफेद या मटमैली सफेद परत का जमाव; लेप जैसी सफेद जीभ।',
        'टॉन्सिल की सूजन जिन पर सफेद धब्बे हों; कान की नली में कफ भरने से बहरापन।',
        'खांसी जिसमें गाढ़ा दूधिया सफेद बलगम निकलता हो।',
        'त्वचा पर सफेद पपड़ी वाले दाने या दूधिया पानी भरे छाले।',
      ],
      pa: [
        'ਸੋਜ ਦਾ ਦੂਜਾ ਪੜਾਅ ਜਿਸ ਵਿੱਚ ਗਾੜ੍ਹਾ, ਚਿੱਟਾ ਰੇਸ਼ਾ ਨਿਕਲਦਾ ਹੋਵੇ।',
        'ਜੀਭ ਉੱਤੇ ਆਟੇ ਵਰਗੀ ਚਿੱਟੀ ਪਰਤ ਜੰਮਣਾ।',
        'ਗਲੇ ਦੇ ਟੌਂਸਿਲਾਂ ਤੇ ਚਿੱਟੇ ਨਿਸ਼ਾਨ ਅਤੇ ਕੰਨਾਂ ਦਾ ਬੰਦ ਹੋਣਾ।',
        'ਖੰਘ ਜਿਸ ਵਿੱਚ ਚਿੱਟਾ ਦੁੱਧ ਵਰਗਾ ਬਲਗਮ ਆਵੇ।',
        'ਚਮੜੀ ਤੇ ਚਿੱਟੇ ਖਰੀਂਡ ਵਾਲੇ ਛਾਲੇ।',
      ],
    },
    modalities: {
      aggravation: {
        en: ['Rich fatty foods, pastry, cold drinks', 'Motion and drafts of air'],
        hi: ['घी-तेल वाली तली चीजें, पेस्ट्री, ठंडा पानी', 'चलने-फिरने तथा ठंडी हवा से'],
        pa: ['ਤਲੀਆਂ ਚੀਜ਼ਾਂ, ਘਿਓ-ਤੇਲ, ਠੰਡਾ ਪਾਣੀ', 'ਹਿੱਲਣ-ਜੁੱਲਣ ਨਾਲ'],
      },
      amelioration: {
        en: ['Warm drinks, dry warmth', 'Rest and rubbing'],
        hi: ['गर्म पेय, शुष्क गर्माहट', 'विश्राम तथा हल्की मालिश से'],
        pa: ['ਗਰਮ ਚੀਜ਼ਾਂ ਪੀਣ ਨਾਲ, ਨਿੱਘ ਨਾਲ', 'ਆਰਾਮ ਕਰਨ ਨਾਲ'],
      },
    },
    constitutionalDosageGuide: {
      potency3X: {
        en: 'Indicated for sluggish lymph glands, enlarged indolent tonsils (2 tablets twice daily).',
        hi: 'बढ़े हुए टॉन्सिल व ग्रंथियों की सूजन में (२ गोली दिन में दो बार)।',
        pa: 'ਵਧੇ ਹੋਏ ਟੌਂਸਿਲਾਂ ਅਤੇ ਗੰਢਾਂ ਲਈ (੨ ਗੋਲੀਆਂ ਦਿਨ ਚ ਦੋ ਵਾਰ)।',
      },
      potency6X: {
        en: 'Standard clinical remedy: White-coated tongue, middle ear catarrh, bronchial mucus (4 tablets 3 times daily).',
        hi: 'मानक शक्ति: सफेद जीभ, कान का भारीपन व बलगम में (४ गोली दिन में ३ बार)।',
        pa: 'ਮਿਆਰੀ ਖੁਰਾਕ: ਚਿੱਟੀ ਜੀਭ ਅਤੇ ਛਾਤੀ ਦੇ ਰੇਸ਼ੇ ਲਈ (੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ੩ ਵਾਰ)।',
      },
      potency12X: {
        en: 'Sub-acute bursitis, joint effusions with fibrinous fluid (3 tablets twice daily).',
        hi: 'जोड़ों में पानी भरने व गाढ़े स्राव में (३ गोली दिन में दो बार)।',
        pa: 'ਜੋੜਾਂ ਦੀ ਸੋਜ ਅਤੇ ਪਾਣੀ ਭਰਨ ਲਈ (੩ ਗੋਲੀਆਂ ਦਿਨ ਚ ਦੋ ਵਾਰ)।',
      },
      potency200X: {
        en: 'Chronic indolent glandular enlargements and post-vaccination eruptions (Weekly dose).',
        hi: 'पुरानी ग्रंथियों की सूजन हेतु (साप्ताहिक एक खुराक)।',
        pa: 'ਪੁਰਾਣੀਆਂ ਗਿਲਟੀਆਂ ਲਈ (ਹਫ਼ਤੇ ਚ ਇੱਕ ਵਾਰ)।',
      },
    },
    ayurvedicDoshicAffinity: {
      en: 'Liquefies dense Kapha dosha accumulated in Rasa and Meda dhatus.',
      hi: 'रस तथा मेद धातु में जमे गाढ़े कफ दोष का विलायन करता है।',
      pa: 'ਕਫ਼ ਦੋਸ਼ ਅਤੇ ਮੇਦ (ਚਰਬੀ) ਦੇ ਜਮਾਵ ਨੂੰ ਢਾਲਦਾ ਹੈ।',
    },
  },
  {
    id: 'kali-phos',
    number: 6,
    latinName: 'Kali Phosphoricum',
    commonName: {
      en: 'Phosphate of Potassium / Potassium Phosphate',
      hi: 'काली फॉस्फोरिकम (पोटेशियम फॉस्फेट / तंत्रिका पोषक)',
      pa: 'ਕਾਲੀ ਫ਼ਾਸਫ਼ੋਰੀਕਮ (ਪੋਟਾਸ਼ੀਅਮ ਫ਼ਾਸਫ਼ੇਟ / ਦਿਮਾਗੀ ਟੌਨਿਕ)',
    },
    chemicalFormula: 'K₂HPO₄',
    chemicalPurity: {
      en: 'Pure dibasic potassium phosphate, quintessential neural tonic and bio-electric revitalizer.',
      hi: 'शुद्ध पोटेशियम फॉस्फेट, मस्तिष्क एवं तंत्रिका तंतुओं का प्रधान पोषक लवण।',
      pa: 'ਸ਼ੁੱਧ ਪੋਟਾਸ਼ੀਅਮ ਫ਼ਾਸਫ਼ੇਟ, ਦਿਮਾਗ ਅਤੇ ਨਾੜੀ ਤੰਤਰ ਨੂੰ ਤਾਕਤ ਦੇਣ ਵਾਲਾ ਪ੍ਰਮੁੱਖ ਲੂਣ।',
    },
    svgPath: '/assets/images/kali-phos.svg',
    themeColor: '#EA580C',
    tagline: {
      en: 'The Supreme Brain & Nerve Nutrient for Burnout, Stress & Melancholy',
      hi: 'मानसिक तनाव, स्नायु दुर्बलता एवं मस्तिष्क की थकावट का परम अमृत',
      pa: 'ਦਿਮਾਗੀ ਥਕਾਵਟ, ਬੇਚੈਨੀ ਅਤੇ ਕਮਜ਼ੋਰ ਨਸਾਂ ਦਾ ਪਰਮ ਔਸ਼ਧ',
    },
    psychologicalMindProfile: {
      en: 'Profound nervous exhaustion (neurasthenia); anxiety, gloominess, fear of crowd and solitude, weeping without cause; mental paralysis from overstudy or grief.',
      hi: 'अत्यधिक मानसिक व तंत्रिकीय थकावट (न्यूरास्थीनिया); अकारण भय, अवसाद, अकेलेपन व भीड़ से डर; पढ़ाई या शोक से दिमाग सुन्न होना।',
      pa: 'ਡੂੰਘੀ ਦਿਮਾਗੀ ਥਕਾਵਟ; ਬੇਵਜ੍ਹਾ ਘਬਰਾਹਟ, ਉਦਾਸੀ, ਇਕੱਲੇਪਣ ਦਾ ਡਰ; ਜ਼ਿਆਦਾ ਪੜ੍ਹਾਈ ਜਾਂ ਗ਼ਮ ਕਾਰਨ ਸੋਚਣ ਸ਼ਕਤੀ ਘਟਣਾ।',
    },
    physiologicalAffinity: {
      en: 'Brain cells, spinal cord, motor and sensory nerves, gray matter, sympathetic ganglia, heart muscle.',
      hi: 'मस्तिष्क कोशिकाएं, मेरुरज्जु (स्पाइनल कॉर्ड), तंत्रिका तंतु, ग्रे मैटर एवं हृदय की मांसपेशियां।',
      pa: 'ਦਿਮਾਗ ਦੇ ਸੈੱਲ, ਰੀੜ੍ਹ ਦੀ ਹੱਡੀ, ਨਸਾਂ ਅਤੇ ਦਿਲ ਦੇ ਪੱਠੇ।',
    },
    guidingSymptoms: {
      en: [
        'Exhaustion after slight mental or physical exertion; brain-fag in students and professionals.',
        'Insomnia from business worry, mental over-excitement; restless waking at 2-3 AM.',
        'Tension headaches with empty sensation in stomach, relieved by eating.',
        'Foul-smelling, offensive secretions (breath, diarrhea, menses, discharges).',
        'Trembling of hands, involuntary twitchings, palpitations with nervous dread.',
      ],
      hi: [
        'जरा से मानसिक या शारीरिक श्रम से भारी थकावट; छात्रों व कर्मचारियों में ब्रेन-फॉग (स्मृति मंदी)।',
        'चिंता व तनाव के कारण अनिद्रा (नींद न आना); रात २-३ बजे आंख खुल जाना।',
        'सिरदर्द जिसके साथ पेट में खालीपन का अहसास हो, कुछ खाने पर आराम मिलना।',
        'सभी शारीरिक स्रावों (मुंह की सांस, पसीना, दस्त) से तीव्र दुर्गंध आना।',
        'हाथों में कंपन, नसों का फड़कना तथा घबराहट के साथ दिल की धड़कन तेज होना।',
      ],
      pa: [
        'ਮਾੜੇ ਜਿਹੇ ਕੰਮ ਨਾਲ ਭਾਰੀ ਥਕਾਵਟ; ਦਿਮਾਗ ਦੀ ਕਮਜ਼ੋਰੀ ਅਤੇ ਭੁੱਲਣ ਦੀ ਆਦਤ।',
        'ਚਿੰਤਾ ਕਾਰਨ ਨੀਂਦ ਨਾ ਆਉਣਾ; ਅੱਧੀ ਰਾਤ ਨੂੰ ਅੱਖ ਖੁੱਲ੍ਹ ਜਾਣਾ।',
        'ਸਿਰਦਰਦ ਨਾਲ ਢਿੱਡ ਚ ਖਾਲੀਪਣ ਦਾ ਅਹਿਸਾਸ, ਕੁਝ ਖਾਣ ਨਾਲ ਰਾਹਤ।',
        'ਸਾਹ ਅਤੇ ਪਸੀਨੇ ਚੋਂ ਬਦਬੂ ਆਉਣਾ।',
        'ਹੱਥ ਕੰਬਣੇ ਅਤੇ ਘਬਰਾਹਟ ਨਾਲ ਦਿਲ ਦੀ ਧੜਕਣ ਤੇਜ਼ ਹੋਣੀ।',
      ],
    },
    modalities: {
      aggravation: {
        en: ['Mental exertion, worry, continuous cold air', 'Eating cold food, early morning'],
        hi: ['मानसिक श्रम, चिंता, ठंडी हवा से', 'ठंडा खाना खाने पर, प्रातःकाल'],
        pa: ['ਦਿਮਾਗੀ ਜ਼ੋਰ ਲਾਉਣ ਨਾਲ, ਚਿੰਤਾ ਨਾਲ', 'ਠੰਡੀ ਹਵਾ ਅਤੇ ਸਵੇਰ ਵੇਲੇ'],
      },
      amelioration: {
        en: ['Warmth, rest, gentle cheerful company', 'Nourishing warm food'],
        hi: ['गर्माहट, विश्राम, प्रसन्न वातावरण', 'गरम पौष्टिक भोजन से'],
        pa: ['ਨਿੱਘ, ਆਰਾਮ, ਖੁਸ਼ਮਿਜ਼ਾਜ ਮਾਹੌਲ', 'ਗਰਮ ਤਾਜ਼ਾ ਭੋਜਨ ਖਾਣ ਨਾਲ'],
      },
    },
    constitutionalDosageGuide: {
      potency3X: {
        en: 'Indicated for severe muscular prostration, advanced neurasthenia (2 tablets 3 times daily).',
        hi: 'गंभीर शारीरिक टूटन व अत्यधिक तंत्रिका दुर्बलता में (२ गोली दिन में ३ बार)।',
        pa: 'ਸਰੀਰ ਦੇ ਟੁੱਟਣ ਅਤੇ ਭਾਰੀ ਨਸਾਂ ਦੀ ਕਮਜ਼ੋਰੀ ਲਈ (੨ ਗੋਲੀਆਂ ਦਿਨ ਚ ੩ ਵਾਰ)।',
      },
      potency6X: {
        en: 'Standard clinical brain tonic: Exam stress, sleep disturbance, nervous irritability (4 tablets at bedtime and morning).',
        hi: 'मानक मस्तिष्क टॉनिक: परीक्षा तनाव, अनिद्रा व घबराहट में (४ गोली रात को सोते समय व सुबह)।',
        pa: 'ਮਿਆਰੀ ਦਿਮਾਗੀ ਟੌਨਿਕ: ਇਮਤਿਹਾਨਾਂ ਦਾ ਤਣਾਅ, ਨੀਂਦ ਦੀ ਕਮੀ (੪ ਗੋਲੀਆਂ ਸੌਣ ਵੇਲੇ ਅਤੇ ਸਵੇਰੇ)।',
      },
      potency12X: {
        en: 'Chronic depression, cardiac palpitations of nervous origin (3 tablets twice daily).',
        hi: 'पुराने अवसाद व दिल की घबराहट में (३ गोली दिन में दो बार)।',
        pa: 'ਪੁਰਾਣੀ ਉਦਾਸੀ ਅਤੇ ਦਿਲ ਦੀ ਧੜਕਣ ਲਈ (੩ ਗੋਲੀਆਂ ਦਿਨ ਚ ਦੋ ਵਾਰ)।',
      },
      potency200X: {
        en: 'Profound nervous shock, post-bereavement grief prostration (Single weekly dose).',
        hi: 'गहरे मानसिक आघात व शोक के बाद की दुर्बलता में (साप्ताहिक एक खुराक)।',
        pa: 'ਡੂੰਘੇ ਦਿਮਾਗੀ ਸਦਮੇ ਤੋਂ ਬਾਅਦ ਦੀ ਕਮਜ਼ੋਰੀ ਲਈ (ਹਫ਼ਤੇ ਚ ਇੱਕ ਵਾਰ)।',
      },
    },
    ayurvedicDoshicAffinity: {
      en: 'Supreme balancer of Prana Vata and Majja Dhatu, dispelling mental tamas.',
      hi: 'प्राण वात एवं मज्जा धातु का परम पोषक, मानसिक तमोगुण का नाशक।',
      pa: 'ਪ੍ਰਾਣ ਵਾਤ ਅਤੇ ਮੱਜਾ ਧਾਤੂ ਦਾ ਪਾਲਣਹਾਰ।',
    },
  },
  {
    id: 'kali-sulph',
    number: 7,
    latinName: 'Kali Sulphuricum',
    commonName: {
      en: 'Sulphate of Potassium / Potassium Sulphate',
      hi: 'काली सल्फ्यूरिका (पोटेशियम सल्फेट)',
      pa: 'ਕਾਲੀ ਸਲਫ਼ਿਊਰਿਕਮ (ਪੋਟਾਸ਼ੀਅਮ ਸਲਫ਼ੇਟ)',
    },
    chemicalFormula: 'K₂SO₄',
    chemicalPurity: {
      en: 'Pure potassium sulphate crystals, cellular oxygen transfer agent to skin and mucous membranes.',
      hi: 'शुद्ध पोटेशियम सल्फेट, त्वचा एवं श्लेष्मा कला को ऑक्सीजन पहुंचाने वाला लवण।',
      pa: 'ਸ਼ੁੱਧ ਪੋਟਾਸ਼ੀਅਮ ਸਲਫ਼ੇਟ, ਚਮੜੀ ਅਤੇ ਝਿੱਲੀਆਂ ਤੱਕ ਆਕਸੀਜਨ ਪਹੁੰਚਾਉਣ ਵਾਲਾ ਲੂਣ।',
    },
    svgPath: '/assets/images/kali-sulph.svg',
    themeColor: '#CA8A04',
    tagline: {
      en: 'The Third-Stage Cleanser for Yellow Secretions & Epithelial Desquamation',
      hi: 'पीले पतले स्राव, त्वचा के छिलके उतरने एवं तीसरे चरण के शोथ का निवारक',
      pa: 'ਪੀਲੇ ਪਤਲੇ ਰੇਸ਼ੇ, ਚਮੜੀ ਦੇ ਛਿਲਕੇ ਲਹਿਣ ਅਤੇ ਤੀਜੇ ਪੜਾਅ ਦੇ ਰੋਗਾਂ ਦਾ ਲੂਣ',
    },
    psychologicalMindProfile: {
      en: 'Obstinate, timid, irritable in heated rooms; anxiety in evening; rushed sensations with aversion to work and company.',
      hi: 'हठी, डरपोक, गर्म कमरे में बेचैनी; शाम के समय चिंता; हर बात में उतावली तथा काम व लोगों से बचने की प्रवृत्ति।',
      pa: 'ਜ਼ਿੱਦੀ, ਡਰਪੋਕ, ਗਰਮ ਕਮਰੇ ਚ ਘਬਰਾਹਟ; ਸ਼ਾਮ ਵੇਲੇ ਚਿੰਤਾ; ਕੰਮ ਤੋਂ ਜੀਅ ਚੋਰੀ ਕਰਨਾ।',
    },
    physiologicalAffinity: {
      en: 'Epidermis, epithelial lining of lungs, stomach and intestines, internal cellular respiration.',
      hi: 'त्वचा की ऊपरी परत (एपिडर्मिस), फेफड़ों व आंतों की उपकला, कोशिकीय श्वसन।',
      pa: 'ਚਮੜੀ ਦੀ ਉੱਪਰਲੀ ਪਰਤ, ਫੇਫੜਿਆਂ ਅਤੇ ਅੰਤੜੀਆਂ ਦੀਆਂ ਝਿੱਲੀਆਂ।',
    },
    guidingSymptoms: {
      en: [
        'Third stage of inflammation with yellow, slimy, thin or watery discharges.',
        'Yellow, slimy coating on tongue; slippery slimy sensation in mouth.',
        'Profuse peeling and scaling of skin; dandruff, eczema with watery yellow scales.',
        'Wandering rheumatic joint pains shifting rapidly from joint to joint.',
        'Evening rise of temperature with sensation of suffocation in closed room.',
      ],
      hi: [
        'शोथ का तीसरा चरण जिसमें पीला, चिपचिपा, पतला स्राव निकलता हो।',
        'जीभ पर पीला, लसलसा, चिपचिपा लेप; मुंह में चिपचिपाहट।',
        'त्वचा का छिलका या रूसी के रूप में उतरना; पपड़ीदार सोरायसिस व एक्जिमा।',
        'जोड़ों का दर्द जो एक स्थान से दूसरे स्थान पर बदलता रहता हो (घूमने वाला वात)।',
        'शाम के समय हल्का बुखार तथा बंद कमरे में दम घुटने जैसा अहसास।',
      ],
      pa: [
        'ਸੋਜ ਦਾ ਤੀਜਾ ਪੜਾਅ ਜਿਸ ਵਿੱਚ ਪੀਲਾ, ਚਿਪਚਿਪਾ ਰੇਸ਼ਾ ਨਿਕਲੇ।',
        'ਜੀਭ ਤੇ ਪੀਲੀ ਤਿਲਕਵੀਂ ਪਰਤ ਜੰਮਣਾ।',
        'ਚਮੜੀ ਦੇ ਛਿਲਕੇ ਲਹਿਣਾ, ਸਿੱਕਰੀ ਅਤੇ ਖੁਸ਼ਕ ਐਗਜ਼ੀਮਾ।',
        'ਜੋੜਾਂ ਦਾ ਦਰਦ ਜੋ ਥਾਂ-ਥਾਂ ਬਦਲਦਾ ਰਹੇ।',
        'ਸ਼ਾਮ ਵੇਲੇ ਬੁਖਾਰ ਅਤੇ ਬੰਦ ਕਮਰੇ ਚ ਸਾਹ ਘੁੱਟਣਾ।',
      ],
    },
    modalities: {
      aggravation: {
        en: ['Heated rooms, warm atmosphere, evening (especially 5 to 8 PM)', 'Rest'],
        hi: ['गर्म कमरा, उमस, शाम के समय (५ से ८ बजे के बीच)', 'विश्राम करने पर'],
        pa: ['ਗਰਮ ਕਮਰੇ ਚ, ਸ਼ਾਮ ਵੇਲੇ (੫ ਤੋਂ ੮ ਵਜੇ)', 'ਆਰਾਮ ਕਰਨ ਵੇਲੇ'],
      },
      amelioration: {
        en: ['Cool open fresh air', 'Cool bathing, moving about in breeze'],
        hi: ['ठंडी खुली ताजी हवा में', 'ठंडे पानी से धोने पर, खुली हवा में टहलने से'],
        pa: ['ਠੰਡੀ ਖੁੱਲ੍ਹੀ ਤਾਜ਼ੀ ਹਵਾ ਵਿੱਚ', 'ਠੰਡੇ ਪਾਣੀ ਨਾਲ ਧੋਣ ਤੇ'],
      },
    },
    constitutionalDosageGuide: {
      potency3X: {
        en: 'Indicated for thick stubborn dandruff, chronic psoriasis scales (2 tablets twice daily).',
        hi: 'जिद्दी रूसी (डैंड्रफ) व सोरायसिस के छिलकों में (२ गोली दिन में दो बार)।',
        pa: 'ਸਿਰ ਦੀ ਜ਼ਿੱਦੀ ਸਿੱਕਰੀ ਅਤੇ ਸੋਰਾਇਸਿਸ ਲਈ (੨ ਗੋਲੀਆਂ ਦਿਨ ਚ ਦੋ ਵਾਰ)।',
      },
      potency6X: {
        en: 'Standard clinical potency: Yellow tongue, peeling eczema, broncho-catarrh (4 tablets 3 times daily).',
        hi: 'मानक शक्ति: पीली जीभ, छिलके वाली त्वचा व छाती के कफ में (४ गोली दिन में ३ बार)।',
        pa: 'ਮਿਆਰੀ ਖੁਰਾਕ: ਪੀਲੀ ਜੀਭ ਅਤੇ ਚਮੜੀ ਦੇ ਛਿਲਕਿਆਂ ਲਈ (੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ੩ ਵਾਰ)।',
      },
      potency12X: {
        en: 'Wandering joint pains, chronic catarrhal ear discharge (3 tablets twice daily).',
        hi: 'बदलते हुए जोड़ों के दर्द तथा कान के पीले स्राव में (३ गोली दिन में दो बार)।',
        pa: 'ਬਦਲਵੇਂ ਜੋੜਾਂ ਦੇ ਦਰਦਾਂ ਲਈ (੩ ਗੋਲੀਆਂ ਦਿਨ ਚ ਦੋ ਵਾਰ)।',
      },
      potency200X: {
        en: 'Chronic desquamative skin conditions (Single weekly dose).',
        hi: 'पुरानी त्वचा रोगों में (साप्ताहिक एक खुराक)।',
        pa: 'ਪੁਰਾਣੇ ਚਮੜੀ ਦੇ ਰੋਗਾਂ ਲਈ (ਹਫ਼ਤੇ ਚ ਇੱਕ ਵਾਰ)।',
      },
    },
    ayurvedicDoshicAffinity: {
      en: 'Balances Pitta-Kapha obstruction in Twak (skin) and Sweda vaha srotas.',
      hi: 'त्वचा एवं स्वेद वह स्रोतों में पित्त-कफ के अवरोध को दूर करता है।',
      pa: 'ਚਮੜੀ ਅਤੇ ਪਸੀਨੇ ਦੀਆਂ ਨਾਲੀਆਂ ਵਿੱਚ ਪਿੱਤ-ਕਫ਼ ਦਾ ਸੰਤੁਲਨ।',
    },
  },
  {
    id: 'mag-phos',
    number: 8,
    latinName: 'Magnesia Phosphorica',
    commonName: {
      en: 'Phosphate of Magnesia / Magnesium Phosphate',
      hi: 'मैग्नेशिया फॉस्फोरिका (मैग्नीशियम फॉस्फेट / दर्द-ऐंठन नाशक)',
      pa: 'ਮੈਗਨੀਸ਼ੀਆ ਫ਼ਾਸਫ਼ੋਰੀਕਾ (ਮੈਗਨੀਸ਼ੀਅਮ ਫ਼ਾਸਫ਼ੇਟ / ਕੜਵੱਲ ਨਿਵਾਰਕ)',
    },
    chemicalFormula: 'MgHPO₄',
    chemicalPurity: {
      en: 'Pure dibasic magnesium phosphate, chief anti-spasmodic, pain-relieving mineral alkaloid.',
      hi: 'शुद्ध मैग्नीशियम फॉस्फेट, प्रमुख ऐंठन-निवारक एवं दर्द-शामक प्राकृतिक लवण।',
      pa: 'ਸ਼ੁੱਧ ਮੈਗਨੀਸ਼ੀਅਮ ਫ਼ਾਸਫ਼ੇਟ, ਪੱਠਿਆਂ ਦੀਆਂ ਖਿੱਚਾਂ ਅਤੇ ਕੜਵੱਲਾਂ ਦਾ ਮੁੱਖ ਨਿਵਾਰਕ।',
    },
    svgPath: '/assets/images/mag-phos.svg',
    themeColor: '#9333EA',
    tagline: {
      en: 'The Supreme Anti-Spasmodic for Cramps, Neuralgia & Radiating Pains',
      hi: 'शूल, नसों का दर्द, ऐंठन एवं मासिक मरोड़ का त्वरित दर्द-निवारक सूत्र',
      pa: 'ਪੱਠਿਆਂ ਦੀ ਖਿੱਚ, ਕੜਵੱਲ, ਨਸਾਂ ਦੇ ਦਰਦ ਅਤੇ ਮਰੋੜਾਂ ਦਾ ਤੁਰੰਤ ਇਲਾਜ',
    },
    psychologicalMindProfile: {
      en: 'Illusion of senses, anxiety with restless movements; moaning and crying out with severe agonizing shooting pain; mental lethargy.',
      hi: 'तीव्र चुभनदार दर्द में कराहना व चिल्लाना; घबराहट के साथ तड़प; दर्द के कारण मस्तिष्क का सुन्न पड़ जाना।',
      pa: 'ਤੇਜ਼ ਚੀਸਾਂ ਵਾਲੇ ਦਰਦ ਚ ਚੀਕਾਂ ਨਿਕਲਣਾ; ਬੇਚੈਨੀ ਨਾਲ ਤੜਫਣਾ ਅਤੇ ਘਬਰਾਹਟ।',
    },
    physiologicalAffinity: {
      en: 'White nerve fibers, muscular tissue of involuntary and voluntary systems, intestine walls, uterine muscle.',
      hi: 'श्वेत तंत्रिका तंतु, ऐच्छिक एवं अनैच्छिक मांसपेशियां, आंतों की दीवारें तथा गर्भाशय की मांसपेशियां।',
      pa: 'ਚਿੱਟੇ ਨਸ ਤੰਤੂ, ਮਾਸਪੇਸ਼ੀਆਂ, ਅੰਤੜੀਆਂ ਅਤੇ ਬੱਚੇਦਾਨੀ ਦੇ ਪੱਠੇ।',
    },
    guidingSymptoms: {
      en: [
        'Lightning-like, shooting, darting, spasmodic pains coming and going suddenly.',
        'Menstrual colic (dysmenorrhea) forcing patient to bend double, relieved by warmth.',
        'Writer’s cramp, pianist’s cramp, leg calf cramps in bed at night.',
        'Trigeminal neuralgia, right-sided facial pain relieved by warm washcloth.',
        'Flatulent colic in infants and adults with spasmodic abdominal griping.',
      ],
      hi: [
        'बिजली के झटके जैसा अचानक आने-जाने वाला तेज, तीखा, ऐंठनदार दर्द।',
        'मासिक धर्म का तीव्र दर्द (डिसमेनोरिया) जिससे मरीज दोहरा हो जाए, गर्म सिकाई से आराम।',
        'लिखते समय उंगलियों में ऐंठन (राइटर्स क्रैम्प) व रात को पिंडलियों में कड़वल पड़ना।',
        'चेहरे की नसों का तेज दर्द (ट्राइजेमिनल न्यूराल्जिया), गर्म कपड़े की सिकाई से राहत।',
        'पेट में गैस का मरोड़दार दर्द जो आगे झुकने व दबाने से कम हो।',
      ],
      pa: [
        'ਬਿਜਲੀ ਦੇ ਝਟਕੇ ਵਰਗਾ ਅਚਾਨਕ ਆਉਣ ਵਾਲਾ ਤੇਜ਼ ਖਿੱਚਾਂ ਵਾਲਾ ਦਰਦ।',
        'ਮਾਹਵਾਰੀ ਦਾ ਤੇਜ਼ ਦਰਦ ਜਿਸ ਚ ਮਰੀਜ਼ ਦੂਹਰਾ ਹੋ ਜਾਵੇ, ਗਰਮ ਸੇਕ ਨਾਲ ਅਰਾਮ।',
        'ਉਂਗਲਾਂ ਅਤੇ ਪਿੰਨੀਆਂ ਵਿੱਚ ਕੜਵੱਲ ਪੈਣਾ।',
        'ਚਿਹਰੇ ਦੀਆਂ ਨਸਾਂ ਦਾ ਤਿੱਖਾ ਦਰਦ।',
        'ਢਿੱਡ ਵਿੱਚ ਗੈਸ ਦੇ ਮਰੋੜ ਜੋ ਦਬਾਉਣ ਨਾਲ ਘਟਣ।',
      ],
    },
    modalities: {
      aggravation: {
        en: ['Cold air, cold drafts, cold bathing', 'Touch, motion, right side'],
        hi: ['ठंडी हवा, ठंडा पानी, ठंड लगने से', 'छूने से, चलने से, दाईं करवट'],
        pa: ['ਠੰਡੀ ਹਵਾ, ਠੰਡੇ ਪਾਣੀ ਨਾਲ ਨਹਾਉਣ ਤੇ', 'ਛੂਹਣ ਨਾਲ, ਹਿੱਲਣ ਨਾਲ'],
      },
      amelioration: {
        en: ['Heat, warm pressure, bending double, hot applications', 'Hot sips of water'],
        hi: ['गर्म सिकाई, जोर से दबाने, आगे झुकने से', 'गर्म पानी की घूंट पीने से'],
        pa: ['ਗਰਮ ਸੇਕ, ਜ਼ੋਰ ਨਾਲ ਦਬਾਉਣ, ਦੂਹਰੇ ਹੋਣ ਨਾਲ', 'ਗਰਮ ਪਾਣੀ ਦੇ ਘੁੱਟ ਭਰਨ ਨਾਲ'],
      },
    },
    constitutionalDosageGuide: {
      potency3X: {
        en: 'Indicated for severe biliary colic, kidney stone spasms (2 tablets dissolved in hot water every 15 min).',
        hi: 'तीव्र पथरी के दर्द व पित्त शूल में (२ गोली उबलते पानी में घोलकर हर १५ मिनट पर)।',
        pa: 'ਪੱਥਰੀ ਦੇ ਤੇਜ਼ ਦਰਦ ਅਤੇ ਕੜਵੱਲਾਂ ਵਿੱਚ (੨ ਗੋਲੀਆਂ ਗਰਮ ਪਾਣੀ ਚ ਹਰ ੧੫ ਮਿੰਟ ਬਾਅਦ)।',
      },
      potency6X: {
        en: 'The "Biochemic Aspirin": Dissolve 4 tablets in hot water for immediate relief of menstrual and muscular cramps.',
        hi: 'बायोकेमिक का प्राकृतिक पेनकिलर: ४ गोली गर्म पानी में घोलकर ऐंठन व दर्द में पिएं।',
        pa: 'ਕੁਦਰਤੀ ਦਰਦ ਨਿਵਾਰਕ: ੪ ਗੋਲੀਆਂ ਗਰਮ ਪਾਣੀ ਚ ਘੋਲ ਕੇ ਮਰੋੜਾਂ ਅਤੇ ਕੜਵੱਲਾਂ ਵੇਲੇ ਪੀਓ।',
      },
      potency12X: {
        en: 'Chronic sciatica, recurrent facial neuralgia (3 tablets 3 times daily).',
        hi: 'साइटिका (गृध्रसी) व चेहरे के पुराने नसों के दर्द में (३ गोली दिन में ३ बार)।',
        pa: 'ਸਾਇਟਿਕਾ (ਰੰਗਣ ਦਾ ਦਰਦ) ਅਤੇ ਨਸਾਂ ਦੇ ਦਰਦ ਲਈ (੩ ਗੋਲੀਆਂ ਦਿਨ ਚ ੩ ਵਾਰ)।',
      },
      potency200X: {
        en: 'Spasmodic diathesis and habitual choreic twitching (Weekly single dose).',
        hi: 'बार-बार नसों के फड़कने व ऐंठन की प्रवृत्ति में (साप्ताहिक एक खुराक)।',
        pa: 'ਪੁਰਾਣੀਆਂ ਕੜਵੱਲਾਂ ਪੈਣ ਦੀ ਆਦਤ ਲਈ (ਹਫ਼ਤੇ ਚ ਇੱਕ ਵਾਰ)।',
      },
    },
    ayurvedicDoshicAffinity: {
      en: 'Most potent immediate pacifier of aggravated Vata dosha (Vyana & Samana Vata).',
      hi: 'कुपित वात दोष (व्यान व समान वात) का सर्वाधिक तीव्र शामक।',
      pa: 'ਵਧੇ ਹੋਏ ਵਾਤ ਦੋਸ਼ ਨੂੰ ਤੁਰੰਤ ਸ਼ਾਂਤ ਕਰਨ ਵਾਲਾ ਸਭ ਤੋਂ ਵੱਡਾ ਲੂਣ।',
    },
  },
  {
    id: 'nat-mur',
    number: 9,
    latinName: 'Natrum Muriaticum',
    commonName: {
      en: 'Chloride of Sodium / Common Salt',
      hi: 'नेट्रम म्यूरिएटिकम (सोडियम क्लोराइड / जल-संतुलन लवण)',
      pa: 'ਨੈਟ੍ਰਮ ਮਿਊਰੀਏਟਿਕਮ (ਸੋਡੀਅਮ ਕਲੋਰਾਈਡ / ਜਲ-ਸੰਤੁਲਨ ਲੂਣ)',
    },
    chemicalFormula: 'NaCl',
    chemicalPurity: {
      en: 'Pure sodium chloride crystals, master fluid and water distributor of all biological cells.',
      hi: 'शुद्ध सोडियम क्लोराइड, शरीर के समस्त तरल व जल-वितरण का नियंत्रक लवण।',
      pa: 'ਸ਼ੁੱਧ ਸੋਡੀਅਮ ਕਲੋਰਾਈਡ, ਸਰੀਰ ਦੇ ਪਾਣੀ ਅਤੇ ਤਰਲ ਪਦਾਰਥਾਂ ਨੂੰ ਸੰਤੁਲਿਤ ਰੱਖਣ ਵਾਲਾ ਲੂਣ।',
    },
    svgPath: '/assets/images/nat-mur.svg',
    themeColor: '#0891B2',
    tagline: {
      en: 'The Sovereign Fluid Balancer for Desiccated Tissues, Grief & Migraines',
      hi: 'गहरे शोक, जल-असंतुलन, आधे सिर के दर्द एवं शुष्कता का सार्वभौमिक लवण',
      pa: 'ਡੂੰਘੇ ਗ਼ਮ, ਅੱਧੇ ਸਿਰ ਦੇ ਦਰਦ ਅਤੇ ਸਰੀਰਕ ਖੁਸ਼ਕੀ ਦਾ ਮੁੱਖ ਰਖਵਾਲਾ',
    },
    psychologicalMindProfile: {
      en: 'Silent, chronic brooding over past grievances; aversion to consolation (becomes infuriated); tears with laughter; deep solitude-seeking nature.',
      hi: 'पुरानी अप्रिय घटनाओं को याद कर चुपचाप घुटते रहना; सांत्वना देने पर क्रोधित होना; अकेले रहना पसंद करना।',
      pa: 'ਪੁਰਾਣੇ ਦੁੱਖਾਂ ਨੂੰ ਯਾਦ ਕਰਕੇ ਅੰਦਰੇ-ਅੰਦਰ ਕੁੜ੍ਹਨਾ; ਹਮਦਰਦੀ ਜਤਾਉਣ ਤੇ ਗੁੱਸਾ ਆਉਣਾ; ਇਕੱਲੇ ਰਹਿਣਾ ਪਸੰਦ ਕਰਨਾ।',
    },
    physiologicalAffinity: {
      en: 'Cartilage, muciparous glands, spleen, blood plasma, cellular fluid permeability and osmotic pressure.',
      hi: 'उपास्थि (कार्टिलेज), प्लीहा (तिल्ली), रक्त प्लाज्मा तथा कोशिकाओं का परासरणी दाब (ऑस्मोटिक प्रेशर)।',
      pa: 'ਕਾਰਟੀਲੇਜ, ਤਿੱਲੀ, ਖੂਨ ਦਾ ਪਲਾਜ਼ਮਾ ਅਤੇ ਸੈੱਲਾਂ ਦੀ ਨਮੀ।',
    },
    guidingSymptoms: {
      en: [
        'Anomalies of fluid distribution: extreme dryness or excessive clear watery secretions.',
        'Throbbing, bursting headache (feels like thousands of little hammers beating), 10 AM to 3 PM.',
        'Mapped tongue with red insular patches or clean tongue with watery frothy bubbles along edges.',
        'Dry, cracked lower lip with deep central fissure; fever blisters (herpes labialis).',
        'Great unquenchable thirst; intense craving for salt and salty foods.',
      ],
      hi: [
        'जल वितरण की विकृति: एक तरफ अत्यधिक सूखापन, दूसरी तरफ पानी जैसा पतला स्राव।',
        'हथौड़े चलने जैसा भयंकर सिरदर्द जो सुबह १० बजे बढ़ता है और दोपहर ३ बजे तक रहता है।',
        'मैप जैसी जीभ जिस पर लाल चकत्ते हों या किनारों पर झागदार थूक के बुलबुले हों।',
        'निचले होंठ के बीच में गहरा चीरा (फटा होंठ); होंठों पर पानी भरे दाने।',
        'अत्यधिक प्यास तथा खाने में ऊपर से अतिरिक्त नमक खाने की तीव्र इच्छा।',
      ],
      pa: [
        'ਸਰੀਰ ਚ ਪਾਣੀ ਦਾ ਅਸੰਤੁਲਨ: ਬਹੁਤ ਜ਼ਿਆਦਾ ਖੁਸ਼ਕੀ ਜਾਂ ਪਾਣੀ ਵਰਗਾ ਪਤਲਾ ਰੇਸ਼ਾ।',
        'ਹਥੌੜੇ ਵੱਜਣ ਵਰਗਾ ਸਿਰਦਰਦ ਜੋ ਸਵੇਰੇ ੧੦ ਵਜੇ ਵਧੇ ਅਤੇ ਦੁਪਹਿਰ ੩ ਵਜੇ ਘਟੇ।',
        'ਨਕਸ਼ੇ ਵਰਗੀ ਜੀਭ ਜਿਸ ਦੇ ਕਿਨਾਰਿਆਂ ਤੇ ਝੱਗ ਹੋਵੇ।',
        'ਹੇਠਲੇ ਬੁੱਲ੍ਹ ਦਾ ਵਿਚਕਾਰੋਂ ਪਾਟਣਾ।',
        'ਬਹੁਤ ਜ਼ਿਆਦਾ ਪਿਆਸ ਅਤੇ ਵਾਧੂ ਨਮਕ ਖਾਣ ਦੀ ਤੇਜ਼ ਇੱਛਾ।',
      ],
    },
    modalities: {
      aggravation: {
        en: ['10 AM to 11 AM, sun heat, seaside exposure', 'Mental exertion, consolation, lying flat'],
        hi: ['सुबह १० से ११ बजे, धूप की गर्मी, समुद्र तट पर', 'मानसिक तनाव, सांत्वना देने पर'],
        pa: ['ਸਵੇਰੇ ੧੦ ਤੋਂ ੧੧ ਵਜੇ, ਧੁੱਪ ਦੀ ਗਰਮੀ ਨਾਲ', 'ਹਮਦਰਦੀ ਜਤਾਉਣ ਤੇ'],
      },
      amelioration: {
        en: ['Open air, cool sponge bath, fasting', 'Lying on something hard, pressure against back'],
        hi: ['खुली ताजी हवा में, ठंडे पानी से पोंछने पर, उपवास से', 'किसी सख्त चीज पर पीठ टेककर लेटने से'],
        pa: ['ਖੁੱਲ੍ਹੀ ਹਵਾ ਚ, ਠੰਡੇ ਪਾਣੀ ਨਾਲ, ਵਰਤ ਰੱਖਣ ਤੇ', 'ਕਿਸੇ ਸਖ਼ਤ ਚੀਜ਼ ਤੇ ਪਿੱਠ ਲਾ ਕੇ ਲੇਟਣ ਨਾਲ'],
      },
    },
    constitutionalDosageGuide: {
      potency3X: {
        en: 'Indicated for severe dehydration aftermath, post-dysentery fluid depletion (2 tablets twice daily).',
        hi: 'दस्त के बाद शरीर में पानी की भारी कमी में (२ गोली दिन में दो बार)।',
        pa: 'ਦਸਤਾਂ ਤੋਂ ਬਾਅਦ ਸਰੀਰ ਚ ਪਾਣੀ ਮੁੱਕਣ ਤੇ (੨ ਗੋਲੀਆਂ ਦਿਨ ਚ ਦੋ ਵਾਰ)।',
      },
      potency6X: {
        en: 'Standard clinical fluid remedy: Sun headaches, water retention, clear coryza (4 tablets twice daily).',
        hi: 'मानक शक्ति: धूप से सिरदर्द, पानी जैसा जुकाम व सूजन में (४ गोली दिन में दो बार)।',
        pa: 'ਮਿਆਰੀ ਖੁਰਾਕ: ਧੁੱਪ ਦੇ ਸਿਰਦਰਦ ਅਤੇ ਪਾਣੀ ਵਰਗੇ ਜ਼ੁਕਾਮ ਲਈ (੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ਦੋ ਵਾਰ)।',
      },
      potency12X: {
        en: 'Chronic mapped tongue, chronic constipation with dry hard sheep-dung stools (3 tablets at night).',
        hi: 'पुरानी कब्ज (सूखा कठोर मल) व जीभ के छालों में (३ गोली रात को)।',
        pa: 'ਪੁਰਾਣੀ ਕਬਜ਼ (ਸੁੱਕਾ ਸਖ਼ਤ ਮਲ) ਲਈ (੩ ਗੋਲੀਆਂ ਰਾਤ ਨੂੰ)।',
      },
      potency200X: {
        en: 'Deep chronic emotional grief, long-standing sun migraine (Single dose every 10-14 days).',
        hi: 'गहरे दबे हुए शोक व पुराने माइग्रेन में (१०-१४ दिन में एक खुराक)।',
        pa: 'ਪੁਰਾਣੇ ਗ਼ਮ ਅਤੇ ਮਾਈਗ੍ਰੇਨ ਲਈ (੧੦-੧੪ ਦਿਨਾਂ ਚ ਇੱਕ ਵਾਰ)।',
      },
    },
    ayurvedicDoshicAffinity: {
      en: 'Balances Kledaka Kapha and Udana Vata, restoring cellular Somarasa.',
      hi: 'क्लेदक कफ तथा उदान वात का संतुलन, कोशिकीय सोमरस का पोषण।',
      pa: 'ਕਲੇਦਕ ਕਫ਼ ਅਤੇ ਵਾਤ ਦਾ ਸੰਤੁਲਨ।',
    },
  },
  {
    id: 'nat-phos',
    number: 10,
    latinName: 'Natrum Phosphoricum',
    commonName: {
      en: 'Phosphate of Sodium / Sodium Phosphate',
      hi: 'नेट्रम फॉस्फोरिकम (सोडियम फॉस्फेट / अम्ल-शामक लवण)',
      pa: 'ਨੈਟ੍ਰਮ ਫ਼ਾਸਫ਼ੋਰੀਕਮ (ਸੋਡੀਅਮ ਫ਼ਾਸਫ਼ੇਟ / ਤੇਜ਼ਾਬੀਪਨ ਨਾਸ਼ਕ)',
    },
    chemicalFormula: 'Na₂HPO₄',
    chemicalPurity: {
      en: 'Pure dibasic sodium phosphate, primary acid neutralizer, emulsifier of dietary fatty acids.',
      hi: 'शुद्ध सोडियम फॉस्फेट, शरीर में तेजाब (एसिड) नाशक एवं वसा (फैट) पाचक मूल लवण।',
      pa: 'ਸ਼ੁੱਧ ਸੋਡੀਅਮ ਫ਼ਾਸਫ਼ੇਟ, ਸਰੀਰ ਦੇ ਤੇਜ਼ਾਬੀਪਨ ਨੂੰ ਖ਼ਤਮ ਕਰਨ ਵਾਲਾ ਪ੍ਰਮੁੱਖ ਲੂਣ।',
    },
    svgPath: '/assets/images/nat-phos.svg',
    themeColor: '#C2410C',
    tagline: {
      en: 'The Golden Neutralizer for Acidity, Sour Eructations & Uric Diathesis',
      hi: 'अम्लपित्त (एसिडिटी), खट्टी डकार, गठिया एवं यूरिक एसिड का स्वर्णिम निवारक',
      pa: 'ਤੇਜ਼ਾਬੀਪਨ (ਐਸਿਡਿਟੀ), ਖੱਟੇ ਡਕਾਰਾਂ ਅਤੇ ਯੂਰਿਕ ਐਸਿਡ ਦਾ ਸੁਨਹਿਰੀ ਇਲਾਜ',
    },
    psychologicalMindProfile: {
      en: 'Melancholic apprehensions, especially at night; imagines hears footsteps; restless sleep with anxious dreams; irritable from sour stomach.',
      hi: 'रात के समय अकारण डर; ऐसा लगना कि कोई पीछे चल रहा है; पेट में तेजाब बनने से नींद में बेचैनी व चिड़चिड़ापन।',
      pa: 'ਰਾਤ ਵੇਲੇ ਬੇਵਜ੍ਹਾ ਡਰ; ਪੈਰਾਂ ਦੀ ਆਵਾਜ਼ ਸੁਣਨ ਦਾ ਵਹਿਮ; ਖੱਟੇ ਢਿੱਡ ਕਾਰਨ ਚਿੜਚਿੜਾਪਨ।',
    },
    physiologicalAffinity: {
      en: 'Duodenum, bile, intestinal lacteals, synovial fluids of joints, lymphatic glands.',
      hi: 'ग्रहणी (ड्यूओडेनम), पित्त, आंतों की रसवाहिनियां तथा जोड़ों का साइनोवियल तरल।',
      pa: 'ਪਿੱਤਾ, ਅੰਤੜੀਆਂ ਅਤੇ ਜੋੜਾਂ ਦਾ ਤਰਲ ਪਦਾਰਥ।',
    },
    guidingSymptoms: {
      en: [
        'Excess of lactic acid; sour eructations, sour vomiting, sour-smelling curdy diarrhea in infants.',
        'Golden-yellow or creamy-yellow coating at the base of tongue and soft palate.',
        'Heartburn, waterbrash, burning in stomach after fatty food or excess sweets.',
        'Gouty and rheumatic joint pain with excess uric acid deposit.',
        'Itching of anus, picking at nose, grinding of teeth at night from intestinal worms.',
      ],
      hi: [
        'शरीर में लैक्टिक एसिड की अधिकता; खट्टी डकारें, खट्टी उल्टी, बच्चों में खट्टे बदबूदार दस्त।',
        'जीभ की जड़ तथा तालू पर गाढ़ा सुनहरा पीला या मलाईदार पीला लेप।',
        'छाती में जलन (हार्टबर्न), खट्टा पानी मुंह में आना, तली-मीठी चीजों से अपच।',
        'खून में यूरिक एसिड बढ़ने से जोड़ों में सूजन व गठिया (गाउट)।',
        'पेट में कीड़ों के कारण रात को दांत पीसना, नाक खुजलाना व गुदा में खुजली।',
      ],
      pa: [
        'ਸਰੀਰ ਚ ਤੇਜ਼ਾਬ ਦੀ ਬਹੁਤਾਤ; ਖੱਟੇ ਡਕਾਰ, ਖੱਟੀ ਉਲਟੀ, ਬੱਚਿਆਂ ਦੇ ਖੱਟੇ ਬਦਬੂਦਾਰ ਦਸਤ।',
        'ਜੀਭ ਦੀ ਜੜ੍ਹ ਉੱਤੇ ਸੁਨਹਿਰੀ ਪੀਲੀ ਜਾਂ ਮਲਾਈ ਵਰਗੀ ਪਰਤ।',
        'ਛਾਤੀ ਚ ਜਲਣ, ਮੂੰਹ ਚ ਖੱਟਾ ਪਾਣੀ ਆਉਣਾ।',
        'ਯੂਰਿਕ ਐਸਿਡ ਵਧਣ ਕਾਰਨ ਗਠੀਆ ਅਤੇ ਜੋੜਾਂ ਦੀ ਸੋਜ।',
        'ਢਿੱਡ ਦੇ ਕੀੜਿਆਂ ਕਾਰਨ ਰਾਤ ਨੂੰ ਦੰਦ ਪੀਸਣਾ।',
      ],
    },
    modalities: {
      aggravation: {
        en: ['Fats, rich pastry, sugar, milk', 'During thunderstorm, open air'],
        hi: ['घी-तेल, मीठा, पेस्ट्री, दूध पीने से', 'तूफान-बादल के मौसम में'],
        pa: ['ਤਲੀਆਂ ਚੀਜ਼ਾਂ, ਮਿੱਠਾ, ਦੁੱਧ ਪੀਣ ਨਾਲ', 'ਤੂਫ਼ਾਨੀ ਮੌਸਮ ਵਿੱਚ'],
      },
      amelioration: {
        en: ['Warmth, mild alkalinizing diet', 'Passing flatus, resting'],
        hi: ['गर्माहट से, हल्का सुपाच्य भोजन लेने पर', 'अपान वायु (गैस) निकलने से'],
        pa: ['ਨਿੱਘ ਨਾਲ, ਹਲਕਾ ਖਾਣਾ ਖਾਣ ਨਾਲ', 'ਗੈਸ ਖ਼ਾਰਜ ਹੋਣ ਤੇ'],
      },
    },
    constitutionalDosageGuide: {
      potency3X: {
        en: 'Indicated for severe acute hyperacidity, acute gout flare-up (2 tablets after meals).',
        hi: 'तीव्र एसिडिटी व यूरिक एसिड के अचानक दर्द में (२ गोली भोजन के बाद)।',
        pa: 'ਤੇਜ਼ ਐਸਿਡਿਟੀ ਅਤੇ ਯੂਰਿਕ ਐਸਿਡ ਦੇ ਦਰਦ ਲਈ (੨ ਗੋਲੀਆਂ ਖਾਣੇ ਤੋਂ ਬਾਅਦ)।',
      },
      potency6X: {
        en: 'Standard clinical acid-cleanser: Golden coated tongue, heartburn, sour curds (4 tablets twice daily).',
        hi: 'मानक शक्ति: पीली जीभ, खट्टी डकार व सीने की जलन में (४ गोली दिन में दो बार)।',
        pa: 'ਮਿਆਰੀ ਖੁਰਾਕ: ਸੁਨਹਿਰੀ ਜੀਭ ਅਤੇ ਖੱਟੇ ਡਕਾਰਾਂ ਲਈ (੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ਦੋ ਵਾਰ)।',
      },
      potency12X: {
        en: 'Chronic uric acid diathesis, chronic pediatric intestinal worms (3 tablets twice daily).',
        hi: 'पुराने गठिया व बच्चों के पेट के कीड़ों में (३ गोली दिन में दो बार)।',
        pa: 'ਪੁਰਾਣੇ ਗਠੀਏ ਅਤੇ ਢਿੱਡ ਦੇ ਕੀੜਿਆਂ ਲਈ (੩ ਗੋਲੀਆਂ ਦਿਨ ਚ ਦੋ ਵਾਰ)।',
      },
      potency200X: {
        en: 'Deep-seated chronic acid-metabolism dysfunction (Weekly single dose).',
        hi: 'गंभीर अम्ल चयापचय विकृति हेतु (साप्ताहिक एक खुराक)।',
        pa: 'ਪੁਰਾਣੇ ਤੇਜ਼ਾਬੀਪਨ ਦੇ ਸੁਭਾਅ ਲਈ (ਹਫ਼ਤੇ ਚ ਇੱਕ ਵਾਰ)।',
      },
    },
    ayurvedicDoshicAffinity: {
      en: 'Most powerful pacifier of Amla Pitta (sour Pitta) and Pachaka Pitta fire.',
      hi: 'अम्ल पित्त तथा पाचक पित्त की विकृति का सर्वोत्तम शामक।',
      pa: 'ਅਮਲ ਪਿੱਤ (ਖੱਟਾ ਪਿੱਤ) ਨੂੰ ਸ਼ਾਂਤ ਕਰਨ ਵਾਲਾ ਉੱਤਮ ਲੂਣ।',
    },
  },
  {
    id: 'nat-sulph',
    number: 11,
    latinName: 'Natrum Sulphuricum',
    commonName: {
      en: 'Sulphate of Sodium / Glauber’s Salt',
      hi: 'नेट्रम सल्फ्यूरिकम (सोडियम सल्फेट / यकृत-जल निष्कासक)',
      pa: 'ਨੈਟ੍ਰਮ ਸਲਫ਼ਿਊਰਿਕਮ (ਸੋਡੀਅਮ ਸਲਫ਼ੇਟ / ਜਿਗਰ ਸੁਧਾਰਕ)',
    },
    chemicalFormula: 'Na₂SO₄',
    chemicalPurity: {
      en: 'Pure sodium sulphate crystals, master eliminator of excess hydremic dampness and sluggish bile.',
      hi: 'शुद्ध सोडियम सल्फेट, शरीर से अतिरिक्त दूषित जल व पित्त का निष्कासन करने वाला लवण।',
      pa: 'ਸ਼ੁੱਧ ਸੋਡੀਅਮ ਸਲਫ਼ੇਟ, ਸਰੀਰ ਵਿੱਚੋਂ ਵਾਧੂ ਗੰਦਾ ਪਾਣੀ ਅਤੇ ਪਿੱਤ ਬਾਹਰ ਕੱਢਣ ਵਾਲਾ ਲੂਣ।',
    },
    svgPath: '/assets/images/nat-sulph.svg',
    themeColor: '#0D9488',
    tagline: {
      en: 'The Chief Hydremic Purifier for Liver Stasis, Damp Asthmas & Head Injuries',
      hi: 'यकृत दोष, नम मौसम के दमा, सिर की पुरानी चोट व अतिरिक्त जल का निष्कासक',
      pa: 'ਜਿਗਰ ਦੇ ਨੁਕਸ, ਨਮ ਮੌਸਮ ਦੇ ਦਮੇ ਅਤੇ ਸਿਰ ਦੀ ਪੁਰਾਣੀ ਸੱਟ ਦਾ ਮੁੱਖ ਇਲਾਜ',
    },
    psychologicalMindProfile: {
      en: 'Great mental depression; suicidal melancholia with strong aversion to sad music (music makes wept); mental confusion following old head concussions.',
      hi: 'गंभीर मानसिक अवसाद; दुखद संगीत से रोना आना; सिर में पुरानी चोट लगने के बाद मानसिक भ्रम व स्वभाव में चिड़चिड़ापन।',
      pa: 'ਡੂੰਘੀ ਮਾਨਸਿਕ ਉਦਾਸੀ; ਉਦਾਸ ਗਾਣੇ ਸੁਣ ਕੇ ਰੋਣਾ ਆਉਣਾ; ਸਿਰ ਦੀ ਪੁਰਾਣੀ ਸੱਟ ਤੋਂ ਬਾਅਦ ਦਿਮਾਗੀ ਭੁਲੇਖੇ।',
    },
    physiologicalAffinity: {
      en: 'Liver, bile ducts, pancreas, lower bowel, respiratory tract (especially lower left lung).',
      hi: 'यकृत (लीवर), पित्त नलिकाएं, अग्न्याशय (पैन्क्रियाज), बड़ी आंत एवं फेफड़ों का निचला भाग।',
      pa: 'ਜਿਗਰ, ਪਿੱਤੇ ਦੀਆਂ ਨਾਲੀਆਂ ਅਤੇ ਫੇਫੜਿਆਂ ਦਾ ਹੇਠਲਾ ਹਿੱਸਾ।',
    },
    guidingSymptoms: {
      en: [
        'Worse in damp, rainy weather, living in basements, or near wet marshes (hydrogenoid constitution).',
        'Bitter taste in mouth; thick dirty greenish-brown coating on tongue.',
        'Asthma aggravated in rainy seasons; loose cough with soreness in lower left chest, must hold chest with hands.',
        'Morning diarrhea after rising and moving about; sputtering loose gushing stool with much flatus.',
        'Mental sequelae, convulsions or headaches following traumatic head injuries years prior.',
      ],
      hi: [
        'सीलन, बरसात के नम मौसम, बेसमेंट या नदी-नाले के पास रहने से रोग बढ़ना (हाइड्रोजिनॉइड प्रकृति)।',
        'मुंह का स्वाद कड़वा; जीभ पर मैला हरापन लिए भूरा लेप।',
        'बरसात में दमा बढ़ना; खांसी जिसमें बाएं सीने में दर्द हो और खांसते समय सीने को दोनों हाथों से पकड़ना पड़े।',
        'सुबह उठकर चलने पर तुरंत तेज दस्त (आवाज के साथ हवा व पतला मल छूटना)।',
        'वर्षों पुरानी सिर की चोट के बाद सिरदर्द, मिर्गी के दौरे या स्वभाव में बदलाव।',
      ],
      pa: [
        'ਬਰਸਾਤ ਦੇ ਨਮ ਮੌਸਮ ਜਾਂ ਸਿਲ੍ਹ ਵਾਲੇ ਮਕਾਨਾਂ ਚ ਰਹਿਣ ਨਾਲ ਤਕਲੀਫ ਵਧਣੀ।',
        'ਮੂੰਹ ਦਾ ਸੁਆਦ ਕੌੜਾ; ਜੀਭ ਤੇ ਗੰਦੀ ਹਰੀ-ਭੂਰੀ ਪਰਤ।',
        'ਬਰਸਾਤ ਚ ਦਮਾ ਵਧਣਾ; ਖੰਘਦੇ ਵੇਲੇ ਛਾਤੀ ਨੂੰ ਹੱਥਾਂ ਨਾਲ ਫੜਨਾ ਪੈਣਾ।',
        'ਸਵੇਰੇ ਉੱਠਦੇ ਸਾਰ ਪਤਲੇ ਦਸਤ ਲੱਗਣੇ।',
        'ਸਿਰ ਦੀ ਪੁਰਾਣੀ ਸੱਟ ਤੋਂ ਬਾਅਦ ਦੇ ਸਿਰਦਰਦ ਜਾਂ ਦੌਰੇ।',
      ],
    },
    modalities: {
      aggravation: {
        en: ['Dampness, rain, living in cellars, water plants', 'Lying on left side, morning'],
        hi: ['सीलन, वर्षा, सीलदार मकानों में रहने से', 'बाईं करवट लेटने से, सुबह के समय'],
        pa: ['ਸਿਲ੍ਹ, ਮੀਂਹ, ਠੰਡੇ ਕਮਰਿਆਂ ਚ ਰਹਿਣ ਨਾਲ', 'ਖੱਬੇ ਪਾਸੇ ਲੇਟਣ ਨਾਲ, ਸਵੇਰੇ'],
      },
      amelioration: {
        en: ['Dry warm weather, elevated dry climate', 'Passing flatus, changing position'],
        hi: ['शुष्क गर्म मौसम, सूखे पहाड़ी वातावरण में', 'गैस निकलने से'],
        pa: ['ਸੁੱਕੇ ਗਰਮ ਮੌਸਮ ਵਿੱਚ', 'ਗੈਸ ਖ਼ਾਰਜ ਹੋਣ ਤੇ'],
      },
    },
    constitutionalDosageGuide: {
      potency3X: {
        en: 'Indicated for sluggish jaundice, acute biliary stasis (2 tablets 3 times daily).',
        hi: 'पीलिया व यकृत की भारी सुस्ती में (२ गोली दिन में ३ बार)।',
        pa: 'ਪੀਲੀਏ ਅਤੇ ਜਿਗਰ ਦੀ ਸੁਸਤੀ ਲਈ (੨ ਗੋਲੀਆਂ ਦਿਨ ਚ ੩ ਵਾਰ)।',
      },
      potency6X: {
        en: 'Standard clinical liver & asthma remedy: Bitter mouth, rainy asthma, morning loose stools (4 tablets twice daily).',
        hi: 'मानक शक्ति: कड़वा मुंह, बरसात का दमा व सुबह के दस्त में (४ गोली दिन में दो बार)।',
        pa: 'ਮਿਆਰੀ ਖੁਰਾਕ: ਕੌੜਾ ਮੂੰਹ, ਬਰਸਾਤੀ ਦਮਾ ਅਤੇ ਸਵੇਰ ਦੇ ਦਸਤਾਂ ਲਈ (੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ਦੋ ਵਾਰ)।',
      },
      potency12X: {
        en: 'Chronic hydrogenoid constitution, old head trauma consequences (3 tablets twice daily).',
        hi: 'सीलन से होने वाले पुराने रोगों व सिर की पुरानी चोट के असर में (३ गोली दिन में दो बार)।',
        pa: 'ਸਿਲ੍ਹ ਕਾਰਨ ਪੁਰਾਣੇ ਰੋਗਾਂ ਅਤੇ ਸਿਰ ਦੀ ਪੁਰਾਣੀ ਸੱਟ ਲਈ (੩ ਗੋਲੀਆਂ ਦਿਨ ਚ ਦੋ ਵਾਰ)।',
      },
      potency200X: {
        en: 'Constitutional post-concussion syndrome, severe chronic suicidal depression (Weekly dose).',
        hi: 'सिर की पुरानी चोट के बाद के गंभीर अवसाद हेतु (साप्ताहिक एक खुराक)।',
        pa: 'ਸਿਰ ਦੀ ਸੱਟ ਤੋਂ ਬਾਅਦ ਦੀ ਪੁਰਾਣੀ ਉਦਾਸੀ ਲਈ (ਹਫ਼ਤੇ ਚ ਇੱਕ ਵਾਰ)।',
      },
    },
    ayurvedicDoshicAffinity: {
      en: 'Directly drains morbid Kleda (excess fluid) and balances Pitta-Kapha in Yakrit (liver).',
      hi: 'यकृत में संचित विकृत क्लेद (दूषित जल) को बाहर निकालता है, पित्त-कफ शामक।',
      pa: 'ਜਿਗਰ ਵਿੱਚੋਂ ਵਾਧੂ ਗੰਦੇ ਪਾਣੀ ਨੂੰ ਕੱਢ ਕੇ ਪਿੱਤ-ਕਫ਼ ਦਾ ਸੰਤੁਲਨ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    id: 'silicea',
    number: 12,
    latinName: 'Silicea',
    commonName: {
      en: 'Pure Flint / Silicon Dioxide / Quartz',
      hi: 'साइलीशिया (सिलिकॉन डाइऑक्साइड / शुद्ध क्वार्ट्ज लवण)',
      pa: 'ਸਾਈਲੀਸ਼ੀਆ (ਸਿਲੀਕਾਨ ਡਾਈਆਕਸਾਈਡ / ਕ੍ਰਿਸਟਲ ਲੂਣ)',
    },
    chemicalFormula: 'SiO₂',
    chemicalPurity: {
      en: 'Precipitated pure silica crystals, structural grit, resilience, and surgical lancet of biochemic therapy.',
      hi: 'शुद्ध सिलिकॉन डाइऑक्साइड, शारीरिक दृढ़ता, आत्मबल एवं प्राकृतिक शल्य-क्रिया लवण।',
      pa: 'ਸ਼ੁੱਧ ਸਿਲੀਕਾਨ ਡਾਈਆਕਸਾਈਡ, ਸਰੀਰਕ ਦ੍ਰਿੜ੍ਹਤਾ ਅਤੇ ਕੁਦਰਤੀ ਨਸ਼ਤਰ (ਸਰਜਰੀ) ਲੂਣ।',
    },
    svgPath: '/assets/images/silicea.svg',
    themeColor: '#475569',
    tagline: {
      en: 'The Surgeon’s Lancet for Foreign Bodies, Deep Abscesses & Resilient Grit',
      hi: 'गहरे पके फोड़ों को फोड़कर साफ करने वाला बायोकेमिक का प्राकृतिक नश्तर',
      pa: 'ਡੂੰਘੇ ਪੱਕੇ ਫੋੜਿਆਂ ਨੂੰ ਕੱਢਣ ਵਾਲਾ ਕੁਦਰਤੀ ਨਸ਼ਤਰ ਅਤੇ ਸਰੀਰਕ ਮਜ਼ਬੂਤੀ ਦਾ ਲੂਣ',
    },
    psychologicalMindProfile: {
      en: 'Yielding, timid, faint-hearted, lacking moral grit; dread of failure, nervous anticipatory anxiety before undertaking tasks, yet thoroughly stubborn once resolved.',
      hi: 'दब्बू, संकोची, आत्मविश्वास की भारी कमी; किसी भी कार्य से पहले असफलता का डर (एंटीसीपेशन), लेकिन निर्णय लेने पर बेहद हठी।',
      pa: 'ਸੰਕੋਚੀ, ਡਰਪੋਕ, ਆਤਮ-ਵਿਸ਼ਵਾਸ ਦੀ ਘਾਟ; ਕੰਮ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਘਬਰਾਹਟ ਪਰ ਫਿਰ ਜ਼ਿੱਦੀ ਹੋ ਜਾਣਾ।',
    },
    physiologicalAffinity: {
      en: 'Connective tissues, hair, nails, skin, periosteum, nerve sheaths, cellular collagen scaffolding.',
      hi: 'संयोजी ऊतक, बाल, नाखून, त्वचा, अस्थि-आवरण एवं तंत्रिका आवरण (माइलिन शीथ)।',
      pa: 'ਵਾਲ, ਨਹੁੰ, ਚਮੜੀ, ਹੱਡੀਆਂ ਦਾ ਪਰਦਾ ਅਤੇ ਨਸਾਂ ਦੇ ਖੋਲ।',
    },
    guidingSymptoms: {
      en: [
        'Acts as a natural surgeon’s lancet: promotes suppuration to bring deep abscesses to a head and expel foreign bodies (splinters, needles).',
        'Extreme chilliness; patient always hugs the fire, wraps head warmly, sensitive to cold drafts.',
        'Offensive, profuse foot sweat that ruins socks, with cold damp feet.',
        'Ingrown toenails, brittle nails with white specks; cripple, distorted fingernails.',
        'Obstinate constipation where stool recedes after being partially expelled (bashful stool).',
      ],
      hi: [
        'प्राकृतिक सर्जन का नश्तर: गहरे फोड़े को जल्दी पकाकर फोड़ता है तथा गड़े हुए कांटे/कांच को बाहर निकालता है।',
        'अत्यधिक सर्दी लगना; हमेशा सिर को गर्म शॉल से लपेटकर रखना, ठंडी हवा जरा भी बर्दाश्त न होना।',
        'पैरों में अत्यधिक बदबूदार पसीना जिससे मोजे खराब हो जाएं तथा पैर ठंडे-गीले रहें।',
        'नाखूनों का चटकना, उन पर सफेद धब्बे पड़ना तथा नाखूनों का मांस में धंसना।',
        'कब्ज जिसमें मल थोड़ा बाहर आकर वापस अंदर खिसक जाता हो।',
      ],
      pa: [
        'ਕੁਦਰਤੀ ਨਸ਼ਤਰ: ਡੂੰਘੇ ਫੋੜਿਆਂ ਨੂੰ ਪਕਾ ਕੇ ਮਵਾਦ ਕੱਢਦਾ ਹੈ ਅਤੇ ਕੰਡੇ/ਕੱਚ ਨੂੰ ਬਾਹਰ ਧੱਕਦਾ ਹੈ।',
        'ਬਹੁਤ ਜ਼ਿਆਦਾ ਠੰਡ ਲੱਗਣਾ; ਸਿਰ ਨੂੰ ਹਮੇਸ਼ਾ ਗਰਮ ਕੱਪੜੇ ਨਾਲ ਢੱਕ ਕੇ ਰੱਖਣਾ।',
        'ਪੈਰਾਂ ਚੋਂ ਤੇਜ਼ ਬਦਬੂਦਾਰ ਪਸੀਨਾ ਆਉਣਾ।',
        'ਨਹੁੰਆਂ ਦਾ ਪੋਲਾ ਹੋਣਾ, ਚਿੱਟੇ ਦਾਗ਼ ਪੈਣਾ ਅਤੇ ਨਹੁੰਆਂ ਦਾ ਮਾਸ ਚ ਖੁੱਭਣਾ।',
        'ਕਬਜ਼ ਜਿਸ ਵਿੱਚ ਮਲ ਬਾਹਰ ਆ ਕੇ ਵਾਪਸ ਮੁੜ ਜਾਵੇ।',
      ],
    },
    modalities: {
      aggravation: {
        en: ['Cold air, drafts, uncovering head, during new moon', 'Lying on left side'],
        hi: ['ठंडी हवा, सिर खुला रखने पर, अमावस्या के समय', 'बाईं करवट लेटने से'],
        pa: ['ਠੰਡੀ ਹਵਾ, ਸਿਰ ਨੰਗਾ ਰੱਖਣ ਨਾਲ, ਮੱਸਿਆ ਵੇਲੇ', 'ਖੱਬੇ ਪਾਸੇ ਲੇਟਣ ਨਾਲ'],
      },
      amelioration: {
        en: ['Warmth, wrapping head up warmly in woolens', 'Summer, warm room'],
        hi: ['गर्माहट से, सिर को गर्म कपड़े से अच्छी तरह लपेटने से', 'गर्मी के मौसम में'],
        pa: ['ਨਿੱਘ ਨਾਲ, ਸਿਰ ਨੂੰ ਚੰਗੀ ਤਰ੍ਹਾਂ ਗਰਮ ਕੱਪੜੇ ਨਾਲ ਢੱਕਣ ਨਾਲ', 'ਗਰਮੀਆਂ ਵਿੱਚ'],
      },
    },
    constitutionalDosageGuide: {
      potency3X: {
        en: 'Indicated for sluggish carbuncles, promoting rapid ripening (2 tablets twice daily).',
        hi: 'जिद्दी फोड़े को जल्दी पकाने हेतु (२ गोली दिन में दो बार)।',
        pa: 'ਜ਼ਿੱਦੀ ਫੋੜੇ ਨੂੰ ਛੇਤੀ ਪਕਾਉਣ ਲਈ (੨ ਗੋਲੀਆਂ ਦਿਨ ਚ ਦੋ ਵਾਰ)।',
      },
      potency6X: {
        en: 'Standard clinical salt: Brittle nails, ingrown toenails, profuse smelly foot sweat (4 tablets twice daily).',
        hi: 'मानक शक्ति: कमजोर नाखून, पैरों का बदबूदार पसीना व बालों का झड़ना (४ गोली दिन में दो बार)।',
        pa: 'ਮਿਆਰੀ ਖੁਰਾਕ: ਕਮਜ਼ੋਰ ਨਹੁੰ, ਪੈਰਾਂ ਦੀ ਬਦਬੂ ਅਤੇ ਵਾਲ ਝੜਨ ਲਈ (੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ਦੋ ਵਾਰ)।',
      },
      potency12X: {
        en: 'Obstinate chronic constipation, deeply rooted boils (3 tablets twice daily).',
        hi: 'पुरानी जिद्दी कब्ज व अंदरूनी फोड़ों में (३ गोली दिन में दो बार)।',
        pa: 'ਪੁਰਾਣੀ ਕਬਜ਼ ਅਤੇ ਅੰਦਰੂਨੀ ਫੋੜਿਆਂ ਲਈ (੩ ਗੋਲੀਆਂ ਦਿਨ ਚ ਦੋ ਵਾਰ)।',
      },
      potency200X: {
        en: 'Constitutional timidity, deep connective tissue weakness (Single monthly dose).',
        hi: 'गंभीर संवैधानिक कमजोरी व आत्मविश्वास बढ़ाने हेतु (महीने में एक खुराक)।',
        pa: 'ਪੁਰਾਣੀ ਸੰਵਿਧਾਨਕ ਕਮਜ਼ੋਰੀ ਲਈ (ਮਹੀਨੇ ਚ ਇੱਕ ਵਾਰ)।',
      },
    },
    ayurvedicDoshicAffinity: {
      en: 'Strengthens Asthi, Majja, and Shukra dhatus; firmly grounds erratic Vata.',
      hi: 'अस्थि, मज्जा एवं शुक्र धातु को दृढ़ करता है, चंचल वात का शमन।',
      pa: 'ਹੱਡੀਆਂ ਅਤੇ ਧਾਤੂਆਂ ਨੂੰ ਮਜ਼ਬੂਤ ਕਰਦਾ ਹੈ।',
    },
  },
];
