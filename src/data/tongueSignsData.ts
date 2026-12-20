import { LocalizedString } from '../types';

export type TongueSignId =
  | 'white_milky_coating'
  | 'golden_yellow_creamy'
  | 'yellow_green_bitter'
  | 'slimy_yellow_peeling'
  | 'clean_bright_red_dry'
  | 'dry_frothy_mapped'
  | 'brownish_dry_tired'
  | 'cracked_fissured_indurated'
  | 'flabby_pale_clay';

export interface TongueSignIndicator {
  id: TongueSignId;
  shortLabel: LocalizedString;
  appearance: LocalizedString;
  tasteOrSensation: LocalizedString;
  primarySaltId: string;
  secondarySaltId?: string;
  saltWeights: Record<string, number>;
  bcCodes: string[];
  swatchHex: string;
  clinicalBasis: LocalizedString;
  dietGuidance: LocalizedString;
}

export const TONGUE_SIGNS: TongueSignIndicator[] = [
  {
    id: 'white_milky_coating',
    shortLabel: {
      en: 'White / Milky Thick Coating',
      hi: 'सफेद / दूधिया गाढ़ी परत',
      pa: 'ਚਿੱਟੀ / ਦੁੱਧ ਵਰਗੀ ਗਾੜ੍ਹੀ ਪਰਤ',
    },
    appearance: {
      en: 'Thick white, greyish-white, or chalky milky coating on the tongue surface.',
      hi: 'जीभ की सतह पर सफेद, मटमैली-सफेद या दूधिया गाढ़ी परत जमी होना।',
      pa: 'ਜੀਭ ਦੀ ਸਤਹ ਤੇ ਚਿੱਟੀ, ਮਟਮੈਲੀ ਜਾਂ ਦੁੱਧ ਵਰਗੀ ਗਾੜ੍ਹੀ ਪਰਤ।',
    },
    tasteOrSensation: {
      en: 'Flat taste, sluggish digestion, thick white phlegm, or swollen glands.',
      hi: 'फीका स्वाद, सुस्त पाचन, गाढ़ा सफेद बलगम या गले/ग्रंथियों में सूजन।',
      pa: 'ਫਿੱਕਾ ਸੁਆਦ, ਸੁਸਤ ਪਾਚਨ, ਗਾੜ੍ਹਾ ਚਿੱਟਾ ਬਲਗਮ ਜਾਂ ਗਲੇ ਦੀ ਸੋਜ।',
    },
    primarySaltId: 'kali-mur',
    saltWeights: { 'kali-mur': 4 },
    bcCodes: ['BC-6', 'BC-10'],
    swatchHex: '#E5E7EB',
    clinicalBasis: {
      en: 'Classical Schüssler indicator for fibrin accumulation and second-stage inflammation (Kali Muriaticum).',
      hi: 'द्वितीय अवस्था की सूजन व फाइब्रिन संचय का डॉ. शूस्लर द्वारा सत्यापित संकेत (काली म्यूर)।',
      pa: 'ਦੂਜੇ ਪੜਾਅ ਦੀ ਸੋਜ ਅਤੇ ਫਾਈਬ੍ਰਿਨ ਜਮਾਅ ਦਾ ਡਾ. ਸ਼ੂਸਲਰ ਪ੍ਰਮਾਣਿਤ ਸੰਕੇਤ (ਕਾਲੀ ਮਿਊਰ)।',
    },
    dietGuidance: {
      en: 'Favor light warm soups, steamed vegetables, and avoid heavy cold dairy or fried foods temporarily.',
      hi: 'हल्का गुनगुना सूप व उबली सब्जियां लें; भारी ठंडा दूध-दही व तला-भुना अस्थायी रूप से कम करें।',
      pa: 'ਹਲਕਾ ਕੋਸਾ ਸੂਪ ਤੇ ਉਬਲੀਆਂ ਸਬਜ਼ੀਆਂ ਲਓ; ਭਾਰੀ ਠੰਢੇ ਦੁੱਧ ਪਦਾਰਥ ਤੇ ਤਲਿਆ ਖਾਣਾ ਘਟਾਓ।',
    },
  },
  {
    id: 'golden_yellow_creamy',
    shortLabel: {
      en: 'Golden-Yellow Creamy (Back)',
      hi: 'सुनहरी-पीली मलाईदार परत (पिछला भाग)',
      pa: 'ਸੁਨਹਿਰੀ-ਪੀਲੀ ਕਰੀਮੀ ਪਰਤ (ਪਿਛਲਾ ਹਿੱਸਾ)',
    },
    appearance: {
      en: 'Thin, moist, golden-yellow creamy coating concentrated at the back/root of the tongue and soft palate.',
      hi: 'जीभ के पिछले भाग और तालू पर पतली, नम, सुनहरी-पीली मलाईदार परत।',
      pa: 'ਜੀਭ ਦੇ ਪਿਛਲੇ ਹਿੱਸੇ ਤੇ ਤਾਲੂ ਉੱਤੇ ਪਤਲੀ, ਨਮ, ਸੁਨਹਿਰੀ-ਪੀਲੀ ਕਰੀਮੀ ਪਰਤ।',
    },
    tasteOrSensation: {
      en: 'Sour taste, acid reflux, heartburn, sour burping, or rich-food intolerance.',
      hi: 'खट्टा स्वाद, एसिडिटी, सीने में जलन, खट्टी डकारें या भारी भोजन से अपच।',
      pa: 'ਖੱਟਾ ਸੁਆਦ, ਐਸਿਡਿਟੀ, ਛਾਤੀ ਚ ਜਲਣ ਜਾਂ ਖੱਟੇ ਡਕਾਰ।',
    },
    primarySaltId: 'nat-phos',
    saltWeights: { 'nat-phos': 4 },
    bcCodes: ['BC-25'],
    swatchHex: '#FACC15',
    clinicalBasis: {
      en: 'Keynote Schüssler sign for excess lactic/uric acidity in the digestive tract and tissues (Natrum Phosphoricum).',
      hi: 'शरीर में अतिरिक्त अम्लता (लैक्टिक/यूरिक एसिड) का प्रमुख शूस्लर संकेत (नैट्रम फॉस)।',
      pa: 'ਸਰੀਰ ਵਿੱਚ ਵਾਧੂ ਤੇਜ਼ਾਬੀਪਨ (ਲੈਕਟਿਕ/ਯੂਰਿਕ ਐਸਿਡ) ਦਾ ਮੁੱਖ ਸੰਕੇਤ (ਨੈਟਰਮ ਫ਼ਾਸ)।',
    },
    dietGuidance: {
      en: 'Include alkaline greens, warm water, cucumber, and reduce excess sugar, pickles, and deep-fried snacks.',
      hi: 'क्षारीय हरी सब्जियां, खीरा व गुनगुना पानी बढ़ाएं; अधिक चीनी, अचार व तला भोजन कम करें।',
      pa: 'ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ, ਖੀਰਾ ਤੇ ਕੋਸਾ ਪਾਣੀ ਵਧਾਓ; ਜ਼ਿਆਦਾ ਖੰਡ ਤੇ ਤਲਿਆ ਖਾਣਾ ਘਟਾਓ।',
    },
  },
  {
    id: 'yellow_green_bitter',
    shortLabel: {
      en: 'Yellow-Green / Brownish-Green',
      hi: 'पीला-हरा / भूरा-हरा कड़वा लेप',
      pa: 'ਪੀਲਾ-ਹਰਾ / ਭੂਰਾ-ਹਰਾ ਕੌੜਾ ਲੇਪ',
    },
    appearance: {
      en: 'Dirty yellow-green, greenish-brown, or greenish-grey coating near the base of the tongue.',
      hi: 'जीभ के पिछले हिस्से पर मटमैला पीला-हरा या भूरा-हरा लेप।',
      pa: 'ਜੀਭ ਦੇ ਪਿਛਲੇ ਹਿੱਸੇ ਤੇ ਮਟਮੈਲਾ ਪੀਲਾ-ਹਰਾ ਜਾਂ ਭੂਰਾ-ਹਰਾ ਲੇਪ।',
    },
    tasteOrSensation: {
      en: 'Bitter taste, bilious heaviness, sluggish liver, morning loose stools, worse in damp weather.',
      hi: 'कड़वा स्वाद, पित्त/लिवर की सुस्ती, नमी/बारिश में तकलीफ बढ़ना या सुबह पतले दस्त।',
      pa: 'ਕੌੜਾ ਸੁਆਦ, ਜਿਗਰ ਦੀ ਸੁਸਤੀ, ਨਮੀ/ਮੀਂਹ ਵਿੱਚ ਵਾਧਾ ਜਾਂ ਸਵੇਰੇ ਪਤਲੇ ਦਸਤ।',
    },
    primarySaltId: 'nat-sulph',
    saltWeights: { 'nat-sulph': 4 },
    bcCodes: ['BC-8', 'BC-25'],
    swatchHex: '#84CC16',
    clinicalBasis: {
      en: 'Classical indicator for sluggish bile elimination and excess tissue fluid retention (Natrum Sulphuricum).',
      hi: 'अतिरिक्त जल संचय व पित्त/लिवर निष्कासन में सुस्ती का संकेत (नैट्रम सल्फ)।',
      pa: 'ਵਾਧੂ ਪਾਣੀ ਜਮਾਅ ਅਤੇ ਪਿੱਤ/ਜਿਗਰ ਸੁਸਤੀ ਦਾ ਸੰਕੇਤ (ਨੈਟਰਮ ਸਲਫ਼)।',
    },
    dietGuidance: {
      en: 'Favor bitter greens, light khichdi, warm lemon water (if tolerated), and avoid alcohol or damp cold rooms.',
      hi: 'हल्की खिचड़ी, हरी पत्तेदार सब्जियां व गुनगुना पानी लें; सीलन भरे ठंडे वातावरण व भारी वसा से बचें।',
      pa: 'ਹਲਕੀ ਖਿਚੜੀ, ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ ਤੇ ਕੋਸਾ ਪਾਣੀ ਲਓ; ਨਮੀ ਵਾਲੀ ਠੰਢ ਤੋਂ ਬਚੋ।',
    },
  },
  {
    id: 'slimy_yellow_peeling',
    shortLabel: {
      en: 'Slimy Yellow & Peeling',
      hi: 'चिपचिपा पीला या छिलता हुआ लेप',
      pa: 'ਚਿਪਚਿਪਾ ਪੀਲਾ ਜਾਂ ਛਿੱਲਦਾ ਲੇਪ',
    },
    appearance: {
      en: 'Sticky, slimy yellow coating, sometimes with smooth patches where epithelium is peeling.',
      hi: 'जीभ पर चिपचिपी, फिसलन भरी पीली परत—कभी-कभी पपड़ी की तरह छिलती हुई।',
      pa: 'ਜੀਭ ਤੇ ਚਿਪਚਿਪੀ ਪੀਲੀ ਪਰਤ ਜਾਂ ਕਈ ਥਾਵਾਂ ਤੋਂ ਛਿੱਲਦੀ ਹੋਈ ਸਤਹ।',
    },
    tasteOrSensation: {
      en: 'Insipid taste, evening aggravation, desire for cool fresh air, third-stage yellowish mucus.',
      hi: 'स्वादहीनता, शाम को या गर्म कमरे में परेशानी बढ़ना, खुली हवा में आराम व पीला बलगम।',
      pa: 'ਸੁਆਦਹੀਣਤਾ, ਸ਼ਾਮ ਨੂੰ ਜਾਂ ਗਰਮ ਕਮਰੇ ਵਿੱਚ ਵਾਧਾ, ਖੁੱਲ੍ਹੀ ਹਵਾ ਵਿੱਚ ਰਾਹਤ।',
    },
    primarySaltId: 'kali-sulph',
    saltWeights: { 'kali-sulph': 4 },
    bcCodes: ['BC-6', 'BC-20'],
    swatchHex: '#EAB308',
    clinicalBasis: {
      en: 'Dr. Schüssler’s third-stage cellular oxygen carrier indicator (Kali Sulphuricum).',
      hi: 'तीसरे चरण की कोशिकीय ऑक्सीजन पूर्ति का प्रामाणिक संकेत (काली सल्फ)।',
      pa: 'ਤੀਜੇ ਪੜਾਅ ਦੀ ਸੈੱਲ ਆਕਸੀਜਨ ਪੂਰਤੀ ਦਾ ਪ੍ਰਮਾਣਿਤ ਸੰਕੇਤ (ਕਾਲੀ ਸਲਫ਼)।',
    },
    dietGuidance: {
      en: 'Get gentle morning ventilation/walks, stay hydrated, and eat light vitamin-rich seasonal produce.',
      hi: 'ताज़ी हवा में हल्की सैर, पर्याप्त जल और हल्का मौसमी आहार लें।',
      pa: 'ਤਾਜ਼ੀ ਹਵਾ ਵਿੱਚ ਸੈਰ, ਪਾਣੀ ਅਤੇ ਹਲਕਾ ਮੌਸਮੀ ਭੋਜਨ ਲਓ।',
    },
  },
  {
    id: 'clean_bright_red_dry',
    shortLabel: {
      en: 'Clean Bright Red & Dry',
      hi: 'साफ, चमकीली लाल व सूखी जीभ',
      pa: 'ਸਾਫ਼, ਚਮਕਦਾਰ ਲਾਲ ਤੇ ਸੁੱਕੀ ਜੀਭ',
    },
    appearance: {
      en: 'Clean, smooth, bright red or flushed dry tongue without thick coating.',
      hi: 'बिना किसी मोटी परत के साफ, चमकीली लाल, गर्म व सूखी जीभ।',
      pa: 'ਬਿਨਾਂ ਪਰਤ ਦੇ ਸਾਫ਼, ਚਮਕਦਾਰ ਲਾਲ, ਗਰਮ ਅਤੇ ਸੁੱਕੀ ਜੀਭ।',
    },
    tasteOrSensation: {
      en: 'Early heat/inflammation, sore throat, low-grade fever, mild throbbing or redness.',
      hi: 'प्रारंभिक सूजन/जलन, हल्का बुखार, गले में लाली या धड़कनदार दर्द।',
      pa: 'ਸ਼ੁਰੂਆਤੀ ਸੋਜ/ਗਰਮੀ, ਹਲਕਾ ਬੁਖਾਰ, ਗਲੇ ਵਿੱਚ ਲਾਲੀ।',
    },
    primarySaltId: 'ferr-phos',
    saltWeights: { 'ferr-phos': 4 },
    bcCodes: ['BC-11', 'BC-10'],
    swatchHex: '#EF4444',
    clinicalBasis: {
      en: 'First-stage acute inflammatory and oxygen-transport sign (Ferrum Phosphoricum).',
      hi: 'प्रथम अवस्था की सूजन व ऑक्सीजन परिवहन का संकेत (फेरम फॉस)।',
      pa: 'ਪਹਿਲੇ ਪੜਾਅ ਦੀ ਸੋਜ ਅਤੇ ਆਕਸੀਜਨ ਸੰਚਾਰ ਦਾ ਸੰਕੇਤ (ਫੇਰਮ ਫ਼ਾਸ)।',
    },
    dietGuidance: {
      en: 'Rest well, sip lukewarm water, and include iron-rich foods (dates, greens, lentils) with Vitamin C.',
      hi: 'पर्याप्त विश्राम, गुनगुना पानी और आयरन युक्त आहार (पालक, खजूर, दाल, नींबू) लें।',
      pa: 'ਆਰਾਮ ਕਰੋ, ਕੋਸਾ ਪਾਣੀ ਪੀਓ ਅਤੇ ਆਇਰਨ ਵਾਲੀ ਖੁਰਾਕ (ਪਾਲਕ, ਖਜੂਰ, ਦਾਲਾਂ) ਲਓ।',
    },
  },
  {
    id: 'dry_frothy_mapped',
    shortLabel: {
      en: 'Dry, Frothy Bubbles / Mapped',
      hi: 'सूखी, किनारों पर झाग/बुलबुले या नक्शे जैसी',
      pa: 'ਸੁੱਕੀ, ਕਿਨਾਰਿਆਂ ਤੇ ਝੱਗ/ਬੁਲਬੁਲੇ ਜਾਂ ਨਕਸ਼ੇ ਵਰਗੀ',
    },
    appearance: {
      en: 'Clear, moist yet paradoxically dry tongue with frothy saliva bubbles along edges or geographic mapped patches.',
      hi: 'जीभ पर पानी जैसे बुलबुले/झाग, किनारों पर दांतों के हल्के निशान या नक्शे (mapped) जैसे धब्बे।',
      pa: 'ਜੀਭ ਦੇ ਕਿਨਾਰਿਆਂ ਤੇ ਝੱਗ/ਬੁਲਬੁਲੇ ਜਾਂ ਨਕਸ਼ੇ (mapped) ਵਰਗੇ ਨਿਸ਼ਾਨ।',
    },
    tasteOrSensation: {
      en: 'Excessive thirst or absent thirst, salty taste, dry lips, watery sneezing or headaches in sun.',
      hi: 'प्यास का असंतुलन, सूखे फटे होंठ, नमकीन स्वाद, पतली छींकें या धूप में सिरदर्द।',
      pa: 'ਪਿਆਸ ਦਾ ਅਸੰਤੁਲਨ, ਸੁੱਕੇ ਬੁੱਲ੍ਹ, ਨਮਕੀਨ ਸੁਆਦ ਜਾਂ ਧੁੱਪ ਵਿੱਚ ਸਿਰਦਰਦ।',
    },
    primarySaltId: 'nat-mur',
    saltWeights: { 'nat-mur': 4 },
    bcCodes: ['BC-5', 'BC-12'],
    swatchHex: '#FCA5A5',
    clinicalBasis: {
      en: 'Classic Dr. Schüssler water-distribution disturbance marker (Natrum Muriaticum).',
      hi: 'शरीर में जल-वितरण असंतुलन का प्रसिद्ध शूस्लर संकेत (नैट्रम म्यूर)।',
      pa: 'ਸਰੀਰ ਵਿੱਚ ਪਾਣੀ ਦੀ ਵੰਡ ਦੇ ਅਸੰਤੁਲਨ ਦਾ ਪ੍ਰਸਿੱਧ ਸੰਕੇਤ (ਨੈਟਰਮ ਮਿਊਰ)।',
    },
    dietGuidance: {
      en: 'Sip water evenly through the day, eat hydrating fruits (melon, pear), and avoid excess table salt.',
      hi: 'दिन भर थोड़ा-थोड़ा पानी पिएं, रसदार फल लें और अतिरिक्त सादा नमक कम करें।',
      pa: 'ਦਿਨ ਭਰ ਥੋੜ੍ਹਾ-ਥੋੜ੍ਹਾ ਪਾਣੀ ਪੀਓ, ਰਸਦਾਰ ਫਲ ਲਓ ਤੇ ਵਾਧੂ ਨਮਕ ਘਟਾਓ।',
    },
  },
  {
    id: 'brownish_dry_tired',
    shortLabel: {
      en: 'Brownish-Mustard Dry Tongue',
      hi: 'भूरा / सरसों जैसा सूखा लेप (थकावट)',
      pa: 'ਭੂਰਾ / ਸਰ੍ਹੋਂ ਵਰਗਾ ਸੁੱਕਾ ਲੇਪ (ਥਕਾਵਟ)',
    },
    appearance: {
      en: 'Dry tongue with a brownish, mustard-like coating (especially in morning) and sometimes stale odor.',
      hi: 'सुबह विशेष रूप से सूखी जीभ पर भूरा या सरसों के रंग जैसा लेप।',
      pa: 'ਸੁੱਕੀ ਜੀਭ ਤੇ ਭੂਰੇ ਜਾਂ ਸਰ੍ਹੋਂ ਵਰਗੇ ਰੰਗ ਦਾ ਲੇਪ (ਖਾਸ ਕਰਕੇ ਸਵੇਰੇ)।',
    },
    tasteOrSensation: {
      en: 'Mental exhaustion, worry, restless sleep, irritability, or low nerve stamina.',
      hi: 'मानसिक थकान, चिंता, अनिद्रा, चिड़चिड़ापन या नसों की कमजोरी।',
      pa: 'ਮਾਨਸਿਕ ਥਕਾਵਟ, ਚਿੰਤਾ, ਨੀਂਦ ਦੀ ਕਮੀ ਜਾਂ ਨਸਾਂ ਦੀ ਕਮਜ਼ੋਰੀ।',
    },
    primarySaltId: 'kali-phos',
    saltWeights: { 'kali-phos': 4 },
    bcCodes: ['BC-16', 'BC-24'],
    swatchHex: '#A16207',
    clinicalBasis: {
      en: 'Classical nerve-fluid depletion and septic-tendency indicator (Kali Phosphoricum).',
      hi: 'स्नायु-ऊर्जा क्षय व मानसिक थकान का क्लासिक संकेत (काली फॉस)।',
      pa: 'ਨਸਾਂ ਦੀ ਊਰਜਾ ਦੀ ਕਮੀ ਤੇ ਮਾਨਸਿਕ ਥਕਾਵਟ ਦਾ ਕਲਾਸਿਕ ਸੰਕੇਤ (ਕਾਲੀ ਫ਼ਾਸ)।',
    },
    dietGuidance: {
      en: 'Prioritize regular sleep, warm nourishing meals, soaked almonds/walnuts, and limit late caffeine.',
      hi: 'नियमित नींद, पौष्टिक गरम भोजन व भीगे बादाम-अखरोट लें; देर रात चाय-कॉफी न लें।',
      pa: 'ਨਿਯਮਤ ਨੀਂਦ, ਪੌਸ਼ਟਿਕ ਗਰਮ ਭੋਜਨ ਤੇ ਭਿੱਜੇ ਬਦਾਮ-ਅਖਰੋਟ ਲਓ; ਦੇਰ ਰਾਤ ਕੌਫੀ ਤੋਂ ਬਚੋ।',
    },
  },
  {
    id: 'cracked_fissured_indurated',
    shortLabel: {
      en: 'Cracked / Fissured / Hard Surface',
      hi: 'फटी / दरारदार / कठोर जीभ',
      pa: 'ਫਟੀ / ਤਰੇੜਾਂ ਵਾਲੀ / ਸਖ਼ਤ ਜੀਭ',
    },
    appearance: {
      en: 'Deep central cracks, criss-cross fissures, or slightly firm/indurated tongue edges.',
      hi: 'जीभ पर गहरी दरारें, आड़ी-तिरछी लकीरें या किनारों पर हल्का कठोरपन।',
      pa: 'ਜੀਭ ਉੱਤੇ ਡੂੰਘੀਆਂ ਤਰੇੜਾਂ, ਲਕੀਰਾਂ ਜਾਂ ਕਿਨਾਰਿਆਂ ਤੇ ਸਖ਼ਤੀ।',
    },
    tasteOrSensation: {
      en: 'Reduced tissue elasticity, brittle nails, cracked heels/lips, or slow healing.',
      hi: 'त्वचा/ऊतकों की लोच में कमी, कमजोर नाखून, फटी एड़ियां/होंठ या देर से भरना।',
      pa: 'ਚਮੜੀ ਦੀ ਲਚਕ ਵਿੱਚ ਕਮੀ, ਕਮਜ਼ੋਰ ਨਹੁੰ, ਫਟੀਆਂ ਅੱਡੀਆਂ ਜਾਂ ਦੇਰ ਨਾਲ ਠੀਕ ਹੋਣਾ।',
    },
    primarySaltId: 'calc-fluor',
    secondarySaltId: 'silicea',
    saltWeights: { 'calc-fluor': 3, 'silicea': 3 },
    bcCodes: ['BC-20', 'BC-19'],
    swatchHex: '#BE123C',
    clinicalBasis: {
      en: 'Classical elasticity and connective-tissue strengthening signs (Calcarea Fluorica & Silicea).',
      hi: 'संयोजी ऊतक लोच व पुनर्निर्माण से जुड़े संकेत (कैल्केरिया फ्लोर व सिलीशिया)।',
      pa: 'ਲਚਕ ਅਤੇ ਜੋੜਨ ਵਾਲੇ ਟਿਸ਼ੂ ਨਾਲ ਜੁੜੇ ਸੰਕੇਤ (ਕੈਲਕੇਰੀਆ ਫ਼ਲੋਰ ਤੇ ਸਿਲੀਸ਼ੀਆ)।',
    },
    dietGuidance: {
      en: 'Include whole grains, sesame/flax seeds, silica-rich oats/cucumber, and warm healthy fats (ghee).',
      hi: 'साबुत अनाज, तिल, अलसी, ओट्स व संतुलित देसी घी को आहार में स्थान दें।',
      pa: 'ਸਾਬਤ ਅਨਾਜ, ਤਿਲ, ਅਲਸੀ, ਓਟਸ ਤੇ ਸੰਤੁਲਿਤ ਦੇਸੀ ਘਿਓ ਸ਼ਾਮਲ ਕਰੋ।',
    },
  },
  {
    id: 'flabby_pale_clay',
    shortLabel: {
      en: 'Flabby, Pale or Clay-Colored',
      hi: 'ढीली, पीली-फीकी या मिट्टी के रंग जैसी जीभ',
      pa: 'ਢਿੱਲੀ, ਫਿੱਕੀ ਜਾਂ ਮਿੱਟੀ ਵਰਗੇ ਰੰਗ ਦੀ ਜੀਭ',
    },
    appearance: {
      en: 'Soft, flabby, pale or dull clay-colored tongue surface with low healthy pink tone.',
      hi: 'नरम, ढीली, पीली-फीकी या मिट्टी जैसी धुंधली परत वाली जीभ जिसमें गुलाबी आभा कम हो।',
      pa: 'ਨਰਮ, ਢਿੱਲੀ, ਫਿੱਕੀ ਜਾਂ ਮਿੱਟੀ ਵਰਗੇ ਰੰਗ ਦੀ ਜੀਭ ਜਿਸ ਵਿੱਚ ਗੁਲਾਬੀ ਰੰਗਤ ਘੱਟ ਹੋਵੇ।',
    },
    tasteOrSensation: {
      en: 'Low nutritional vitality, slow recovery, tendency to pale complexion or slow-healing eruptions.',
      hi: 'पोषण व ऊर्जा की कमी, बीमारी से धीरे उबरना, पीलापन या त्वचा के दाने देर से सूखना।',
      pa: 'ਪੋਸ਼ਣ ਤੇ ਊਰਜਾ ਦੀ ਕਮੀ, ਹੌਲੀ ਰਿਕਵਰੀ ਜਾਂ ਚਿਹਰੇ ਤੇ ਫਿੱਕਾਪਨ।',
    },
    primarySaltId: 'calc-phos',
    secondarySaltId: 'calc-sulph',
    saltWeights: { 'calc-phos': 3, 'calc-sulph': 2.5 },
    bcCodes: ['BC-1', 'BC-28'],
    swatchHex: '#D6D3D1',
    clinicalBasis: {
      en: 'Nutrition/assimilation deficit (Calcarea Phosphorica) and sluggish tissue cleansing (Calcarea Sulphurica).',
      hi: 'पोषण अवशोषण कमी (कैल्केरिया फॉस) एवं धीमी ऊतक शुद्धि (कैल्केरिया सल्फ) के संकेत।',
      pa: 'ਪੋਸ਼ਣ ਦੀ ਘਾਟ (ਕੈਲਕੇਰੀਆ ਫ਼ਾਸ) ਤੇ ਹੌਲੀ ਸਫਾਈ (ਕੈਲਕੇਰੀਆ ਸਲਫ਼) ਦੇ ਸੰਕੇਤ।',
    },
    dietGuidance: {
      en: 'Emphasize warm freshly cooked protein/calcium foods (lentils, ragi, sesame, greens) and morning sunlight.',
      hi: 'ताजा गर्म पौष्टिक आहार (दालें, रागी, तिल, हरी सब्जियां) और हल्की सुबह की धूप लें।',
      pa: 'ਤਾਜ਼ਾ ਗਰਮ ਪੌਸ਼ਟਿਕ ਭੋਜਨ (ਦਾਲਾਂ, ਰਾਗੀ, ਤਿਲ, ਸਬਜ਼ੀਆਂ) ਅਤੇ ਸਵੇਰ ਦੀ ਧੁੱਪ ਲਓ।',
    },
  },
];
