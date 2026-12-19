import { FacialSign } from '../types';

export const FACIAL_SIGNS: FacialSign[] = [
  // 1. Forehead Signs
  {
    id: 'fs_calc_fluor_forehead',
    zone: 'forehead',
    zoneLabel: {
      en: 'Forehead & Brow',
      hi: 'माथा व भृकुटि',
      pa: 'ਮੱਥਾ ਤੇ ਭਰਵੱਟੇ',
    },
    signName: {
      en: 'Square Criss-Cross Wrinkles & Deep Furrows',
      hi: 'माथे पर चौकोर जालीदार रेखाएं व गहरी झुर्रियां',
      pa: 'ਮੱਥੇ ਤੇ ਚੌਰਸ ਜਾਲੀਦਾਰ ਲਕੀਰਾਂ ਤੇ ਡੂੰਘੀਆਂ ਝੁਰੜੀਆਂ',
    },
    visualDescription: {
      en: 'Fine, fan-shaped criss-cross wrinkles appearing like tiny cubes or squares on the forehead; translucent or brownish-red tinting.',
      hi: 'माथे पर महीन जाल जैसी चौकोर झुर्रियां, जो समय से पहले चेहरे की त्वचा के ढीलेपन को दर्शाती हैं।',
      pa: 'ਮੱਥੇ ਤੇ ਜਾਲੀ ਵਾਂਗ ਬਣੀਆਂ ਚੌਰਸ ਝੁਰੜੀਆਂ ਜੋ ਸਮੇਂ ਤੋਂ ਪਹਿਲਾਂ ਚਮੜੀ ਢਿੱਲੀ ਪੈਣ ਨੂੰ ਦਰਸਾਉਂਦੀਆਂ ਹਨ।',
    },
    saltDeficiencyId: 'calc-fluor',
    clinicalPathology: {
      en: 'Loss of elasticity in subdermal elastic fibers (elastin depletion). Tissues lose contractility, resulting in early sagging.',
      hi: 'त्वचा के लोचदार तंतुओं (इलास्टिन) की कमी, जिससे त्वचा का कसाव समाप्त हो जाता है और झुर्रियां पड़ती हैं।',
      pa: 'ਚਮੜੀ ਦੇ ਲਚਕੀਲੇ ਰੇਸ਼ਿਆਂ ਦੀ ਘਾਟ ਨਾਲ ਚਮੜੀ ਢਿੱਲੀ ਪੈ ਜਾਂਦੀ ਹੈ।',
    },
    restorationTip: {
      en: 'Calcarea Fluorica 6X or 12X restores fibrous resilience to connective tissues and veins.',
      hi: 'कैल्केरिया फ्लोरीका 6X या 12X संयोजी ऊतकों में लोच और दृढ़ता लौटाता है।',
      pa: 'ਕੈਲਕੇਰੀਆ ਫਲੋਰੀਕਾ 6X ਚਮੜੀ ਚ ਦੁਬਾਰਾ ਕਸਾਵਟ ਲਿਆਉਂਦਾ ਹੈ।',
    },
    iconSymbol: '📐',
  },
  {
    id: 'fs_silicea_forehead',
    zone: 'forehead',
    zoneLabel: {
      en: 'Forehead & Temples',
      hi: 'माथा व कनपटी',
      pa: 'ਮੱਥਾ ਤੇ ਕਨਪਟੀ',
    },
    signName: {
      en: 'Glassy, Porcelain Shiny Forehead',
      hi: 'कांच जैसा चमकता चमकीला माथा (Glassy Shine)',
      pa: 'ਕੱਚ ਵਰਗਾ ਚਮਕਦਾ ਮੱਥਾ',
    },
    visualDescription: {
      en: 'Forehead skin looks as if polished with wax or glass, tightly stretched over skull bones without oiliness.',
      hi: 'माथे की त्वचा मोम या कांच की तरह चिकनी और कसी हुई दिखती है, बिना किसी तैलीय चिकनाई के।',
      pa: 'ਮੱਥੇ ਦੀ ਚਮੜੀ ਕੱਚ ਵਾਂਗ ਬਹੁਤ ਚਮਕਦਾਰ ਤੇ ਖਿੱਚੀ ਹੋਈ ਦਿਖਾਈ ਦਿੰਦੀ ਹੈ।',
    },
    saltDeficiencyId: 'silicea',
    clinicalPathology: {
      en: 'Silica matrix depletion in connective tissue and subcutaneous fascia. Deep crow\'s feet around lateral eye corners.',
      hi: 'संयोजी ऊतकों में सिलिका की कमी, जिससे त्वचा पतली, संवेदनशील व कांच जैसी पारदर्शी हो जाती है।',
      pa: 'ਸਰੀਰ ਚ ਸਿਲਿਕਾ ਦੀ ਘਾਟ ਨਾਲ ਚਮੜੀ ਬਹੁਤ ਪਤਲੀ ਤੇ ਚਮਕਦਾਰ ਹੋ ਜਾਂਦੀ ਹੈ।',
    },
    restorationTip: {
      en: 'Silicea 6X or 12X reconstructs micro-collagen strands and fortifies connective integrity.',
      hi: 'साइलीशिया 6X या 12X कोलेजन तंतुओं को मजबूत बनाकर त्वचा को प्राकृतिक लचीलापन देता है।',
      pa: 'ਸਿਲੀਸ਼ੀਆ 6X ਕੋਲੇਜਨ ਨੂੰ ਮਜ਼ਬੂਤ ਕਰਦਾ ਹੈ।',
    },
    iconSymbol: '✨',
  },

  // 2. Eyes Signs
  {
    id: 'fs_ferr_phos_eyes',
    zone: 'eyes',
    zoneLabel: {
      en: 'Eyes & Eyelids',
      hi: 'नेत्र व पलकें',
      pa: 'ਅੱਖਾਂ ਤੇ ਪਲਕਾਂ',
    },
    signName: {
      en: 'Fiery Red Injected Sclera & Dark Blue Shadows',
      hi: 'आंखों में लालिमा, रक्तजाल व नीचे नीले-काले घेरे',
      pa: 'ਅੱਖਾਂ ਚ ਲਾਲੀ ਅਤੇ ਹੇਠਾਂ ਨੀਲੇ-ਕਾਲੇ ਘੇਰੇ',
    },
    visualDescription: {
      en: 'Blood-vessels visibly engorged across white sclera; hot burning eyes, dark blue-black half-moons under lower eyelids.',
      hi: 'सफेद भाग में उभरी हुई लाल नसें, आंखों में जलन, तथा नीचे गहरे नीले-काले अर्धचंद्राकार घेरे।',
      pa: 'ਅੱਖਾਂ ਚ ਲਾਲ ਨਾੜਾਂ ਦਾ ਉੱਭਰਨਾ, ਸੇਕ ਨਿਕਲਣਾ ਅਤੇ ਅੱਖਾਂ ਹੇਠ ਨੀਲੇ ਦਾਗ।',
    },
    saltDeficiencyId: 'ferr-phos',
    clinicalPathology: {
      en: 'Capillary hyperemia and diminished cellular oxygenation from iron-phosphate deficiency in hemoglobin molecules.',
      hi: 'हीमोग्लोबिन में आयरन-फॉस्फेट की कमी से सूक्ष्म रक्तवाहिकाओं में सूजन व ऑक्सीजन की कमी।',
      pa: 'ਖੂਨ ਚ ਆਕਸੀਜਨ ਦੀ ਘਾਟ ਅਤੇ ਨਸਾਂ ਦੀ ਸੋਜ।',
    },
    restorationTip: {
      en: 'Ferrum Phosphoricum 6X oxygenates tissues, calming burning heat and vascular congestion.',
      hi: 'फेरम फॉस्फोरिकम 6X रक्त में ऑक्सीजन संवहन बढ़ाकर आंखों की लालिमा व जलन शांत करता है।',
      pa: 'ਫੈਰਮ ਫਾਸ 6X ਖੂਨ ਚ ਆਕਸੀਜਨ ਵਧਾ ਕੇ ਲਾਲੀ ਦੂਰ ਕਰਦਾ ਹੈ।',
    },
    iconSymbol: '👁️',
  },
  {
    id: 'fs_kali_mur_eyes',
    zone: 'eyes',
    zoneLabel: {
      en: 'Eyes & Upper Eyelids',
      hi: 'पलकें व आंख की ऊपरी त्वचा',
      pa: 'ਪਲਕਾਂ ਤੇ ਉੱਪਰਲੀ ਚਮੜੀ',
    },
    signName: {
      en: 'Milky-White Pale Shadow on Upper Eyelids',
      hi: 'ऊपरी पलकों पर दूधिया-सफेद रंगत (Milky Hue)',
      pa: 'ਪਲਕਾਂ ਤੇ ਦੁੱਧ ਵਰਗੀ ਚਿੱਟੀ ਝਲਕ',
    },
    visualDescription: {
      en: 'Upper eyelids show a pale, milky-white or bluish-white shade, as if a thin layer of milk or flour was applied.',
      hi: 'ऊपरी पलकों पर दूधिया, फीकी सफेद या हल्की नीली छाया, जैसे हल्का आटा या दूध लगा हो।',
      pa: 'ਉੱਪਰਲੀਆਂ ਪਲਕਾਂ ਤੇ ਚਿੱਟੀ ਜਾਂ ਹਲਕੀ ਨੀਲੀ ਦੁੱਧ ਵਰਗੀ ਝਲਕ।',
    },
    saltDeficiencyId: 'kali-mur',
    clinicalPathology: {
      en: 'Fibrin metabolism breakdown causing interstitial lymph stagnation and thickened mucous membranes.',
      hi: 'फाइब्रिन चयापचय में असंतुलन से लसीका का जमाव व श्लेष्म झिल्ली का मोटा पड़ जाना।',
      pa: 'ਲਸੀਕਾ ਪ੍ਰਣਾਲੀ ਚ ਖੜੋਤ ਅਤੇ ਚਿੱਟੇ ਰੇਸ਼ੇ ਦਾ ਜੰਮਣਾ।',
    },
    restorationTip: {
      en: 'Kali Muriaticum 3X or 6X dissolves coagulated fibrin and clears sluggish lymphatic circulation.',
      hi: 'काली म्युरिएटिकम 3X या 6X जमे हुए फाइब्रिन को घोलकर लसीका संचार को सुचारू करता है।',
      pa: 'ਕਾਲੀ ਮਿਊਰ 3X ਜੰਮੇ ਹੋਏ ਰੇਸ਼ੇ ਨੂੰ ਪਿਘਲਾਉਂਦਾ ਹੈ।',
    },
    iconSymbol: '🥛',
  },
  {
    id: 'fs_kali_phos_eyes',
    zone: 'eyes',
    zoneLabel: {
      en: 'Eye Sockets & Temples',
      hi: 'आंखों के गड्ढे व कनपटी',
      pa: 'ਅੱਖਾਂ ਦੇ ਟੋਏ ਤੇ ਕਨਪਟੀ',
    },
    signName: {
      en: 'Sunken Hollow Eyes with Leaden Ash-Grey Circles',
      hi: 'धंसी हुई आंखें व राख जैसे स्लेटी घेरे (Ash Grey)',
      pa: 'ਡੂੰਘੀਆਂ ਧਸੀਆਂ ਅੱਖਾਂ ਤੇ ਸੁਆਹ ਰੰਗੇ ਘੇਰੇ',
    },
    visualDescription: {
      en: 'Eyes appear sunken deep in orbits with dull, lusterless expression; ash-grey, tired leaden hue around orbital margins.',
      hi: 'आंखें गड्ढों में धंसी हुई, दृष्टि में चमक का अभाव तथा आंखों के चारों ओर राख जैसा स्लेटी रंग।',
      pa: 'ਅੱਖਾਂ ਅੰਦਰ ਨੂੰ ਧਸੀਆਂ ਹੋਈਆਂ, ਚਿਹਰੇ ਤੇ ਥਕਾਵਟ ਤੇ ਸੁਆਹ ਵਰਗਾ ਸਲੇਟੀ ਰੰਗ।',
    },
    saltDeficiencyId: 'kali-phos',
    clinicalPathology: {
      en: 'Severe nervous exhaustion, cellular brain-lipid phosphate depletion, and mental burnout.',
      hi: 'गंभीर स्नायु दुर्बलता, मस्तिष्क की तंत्रिका कोशिकाओं में फॉस्फेट की भारी कमी व मानसिक थकावट।',
      pa: 'ਦਿਮਾਗੀ ਨਸਾਂ ਦੀ ਕਮਜ਼ੋਰੀ ਅਤੇ ਬਹੁਤ ਜ਼ਿਆਦਾ ਮਾਨਸਿਕ ਥਕਾਵਟ।',
    },
    restorationTip: {
      en: 'Kali Phosphoricum 6X revitalizes brain neurites, lifting nervous gloom and orbital hollowing.',
      hi: 'काली फॉस्फोरिकम 6X नसों का मास्टर टॉनिक है, जो मानसिक शांति व स्फूर्ति लौटाता है।',
      pa: 'ਕਾਲੀ ਫਾਸ 6X ਦਿਮਾਗ ਦੀਆਂ ਨਸਾਂ ਨੂੰ ਨਵੀਂ ਤਾਕਤ ਦਿੰਦਾ ਹੈ।',
    },
    iconSymbol: '🌫️',
  },

  // 3. Cheeks Signs
  {
    id: 'fs_mag_phos_cheeks',
    zone: 'cheeks',
    zoneLabel: {
      en: 'Cheeks & Zygomatic Arch',
      hi: 'गाल व कपोल अस्थि',
      pa: 'ਗੱਲ੍ਹਾਂ ਤੇ ਚਿਹਰਾ',
    },
    signName: {
      en: 'Magnesian Flush (Bright Crimson Spots on Cheeks)',
      hi: 'गालों पर अचानक लाल-गुलाबी चकत्ते (Magnesian Flush)',
      pa: 'ਗੱਲ੍ਹਾਂ ਤੇ ਅਚਾਨਕ ਲਾਲ ਗੋਲ ਦਾਗ਼',
    },
    visualDescription: {
      en: 'Sudden round, bright crimson or purplish-red flushes appearing on one or both cheeks during conversation or chill.',
      hi: 'गालों पर अचानक उभरने वाले गोल, चमकीले लाल या गुलाबी चकत्ते, जो ठंड या घबराहट में तुरंत दिखने लगते हैं।',
      pa: 'ਗੱਲ੍ਹਾਂ ਤੇ ਅਚਾਨਕ ਉੱਭਰਨ ਵਾਲੇ ਲਾਲ-ਗੁਲਾਬੀ ਗੋਲ ਦਾਗ਼ ਜੋ ਘਬਰਾਹਟ ਜਾਂ ਠੰਡ ਚ ਵਧਦੇ ਹਨ।',
    },
    saltDeficiencyId: 'mag-phos',
    clinicalPathology: {
      en: 'Vasomotor neuro-muscular spasm causing temporary capillary dilation and acute facial nerve twitching.',
      hi: 'चेहरे की नसों में ऐंठन व संकुचन, जिससे रक्तवाहिकाएं अचानक फैलती हैं और गाल लाल हो जाते हैं।',
      pa: 'ਚਿਹਰੇ ਦੀਆਂ ਨਸਾਂ ਚ ਕੜਵੱਲ ਨਾਲ ਲਹੂ ਗੱਲ੍ਹਾਂ ਵੱਲ ਵਧਦਾ ਹੈ।',
    },
    restorationTip: {
      en: 'Magnesia Phosphorica 6X in hot water relaxes muscular spasm and settles autonomic flushing.',
      hi: 'मैग्नेशिया फॉस्फोरिका 6X गर्म पानी में लेने से नसों का तनाव व ऐंठन तुरंत शांत होती है।',
      pa: 'ਮੈਗਨੀਸ਼ੀਆ ਫਾਸ 6X ਗਰਮ ਪਾਣੀ ਨਾਲ ਨਸਾਂ ਦੇ ਖਿਚਾਅ ਨੂੰ ਖੋਲ੍ਹਦਾ ਹੈ।',
    },
    iconSymbol: '🌸',
  },
  {
    id: 'fs_calc_phos_cheeks',
    zone: 'cheeks',
    zoneLabel: {
      en: 'Cheeks & Ears',
      hi: 'गाल व कान की त्वचा',
      pa: 'ਗੱਲ੍ਹਾਂ ਤੇ ਕੰਨਾਂ ਦੀ ਚਮੜੀ',
    },
    signName: {
      en: 'Waxy Cheese-Pale Complexion & Translucent Ear Lobes',
      hi: 'मोम जैसा पीलापन व पारदर्शी कान के लोब (Waxy Pallor)',
      pa: 'ਮੋਮ ਵਰਗਾ ਪੀਲਾ ਚਿਹਰਾ ਤੇ ਪਤਲੇ ਕੰਨ',
    },
    visualDescription: {
      en: 'Skin looks like white wax or unripened cheese; ear lobes appear translucent and bloodless when light shines through.',
      hi: 'चेहरे की त्वचा मोम या पनीर जैसी सफेद-पीली दिखती है; प्रकाश में कान के लोब पारदर्शी व रक्तहीन लगते हैं।',
      pa: 'ਚਮੜੀ ਮੋਮ ਜਾਂ ਪਨੀਰ ਵਰਗੀ ਪੀਲੀ ਦਿਖਦੀ ਹੈ, ਕੰਨ ਬਿਲਕੁਲ ਪਤਲੇ ਤੇ ਖੂਨ ਤੋਂ ਬਿਨਾਂ ਜਾਪਦੇ ਹਨ।',
    },
    saltDeficiencyId: 'calc-phos',
    clinicalPathology: {
      en: 'Impaired calcium metabolism and poor bone/blood mineralization leading to micro-anemic pallor.',
      hi: 'अस्थि मज्जा और रक्त निर्माण में कैल्शियम फॉस्फेट का अभाव, जिससे शरीर में पोषण नहीं ठहरता।',
      pa: 'ਹੱਡੀਆਂ ਅਤੇ ਖੂਨ ਚ ਕੈਲਸ਼ੀਅਮ ਦੀ ਕਮੀ ਨਾਲ ਕਮਜ਼ੋਰੀ।',
    },
    restorationTip: {
      en: 'Calcarea Phosphorica 6X builds structural bone cells, restores pink blood tone to cheeks.',
      hi: 'कैल्केरिया फॉस्फोरिका 6X रक्त कोशिकाओं और अस्थि ऊतकों का कायाकल्प कर प्राकृतिक लालिमा लौटाता है।',
      pa: 'ਕੈਲਕੇਰੀਆ ਫਾਸ 6X ਖੂਨ ਵਧਾ ਕੇ ਚਿਹਰੇ ਤੇ ਰੌਣਕ ਲਿਆਉਂਦਾ ਹੈ।',
    },
    iconSymbol: '🧀',
  },

  // 4. Nose Signs
  {
    id: 'fs_nat_phos_nose',
    zone: 'nose',
    zoneLabel: {
      en: 'Nose & Nasal Wings',
      hi: 'नाक व नासापुट',
      pa: 'ਨੱਕ ਤੇ ਨਾਸਾਂ',
    },
    signName: {
      en: 'Greasy, Oily Nose Wings & Golden Yellow Coating',
      hi: 'नाक के किनारों पर अत्यधिक तैलीयपन व सुनहरी पीलापन',
      pa: 'ਨੱਕ ਦੁਆਲੇ ਤੇਲ ਚੋਣਾ ਤੇ ਪੀਲਾਪਣ',
    },
    visualDescription: {
      en: 'Skin over nasal wings and nose bridge is perpetually shiny, greasy, and oily with yellowish enlarged pores.',
      hi: 'नाक के पंखों पर निरंतर तैलीय चमक बनी रहना, रोमछिद्रों का चौड़ा होना व सुनहरी पीली चमक।',
      pa: 'ਨੱਕ ਦੇ ਕਿਨਾਰਿਆਂ ਤੇ ਹਮੇਸ਼ਾ ਤੇਲ ਜੰਮਿਆ ਰਹਿਣਾ ਤੇ ਪੀਲੇ ਦਾਣੇ।',
    },
    saltDeficiencyId: 'nat-phos',
    clinicalPathology: {
      en: 'Excess lactic and uric acid in interstitial fluids; sebaceous glands overproduce rancid sebum due to acid autointoxication.',
      hi: 'शरीर में यूरिक व लैक्टिक एसिड की अधिकता से वसामय ग्रंथियां (Sebaceous Glands) अत्यधिक चिकनाई छोड़ती हैं।',
      pa: 'ਸਰੀਰ ਚ ਤੇਜ਼ਾਬੀਪਣ ਵਧਣ ਨਾਲ ਨੱਕ ਤੇ ਤੇਲ ਵੱਧ ਆਉਂਦਾ ਹੈ।',
    },
    restorationTip: {
      en: 'Natrum Phosphoricum 3X or 6X neutralizes systemic acidosis and normalizes sebum balance.',
      hi: 'नेट्रम फॉस्फोरिकम 3X या 6X अतिरिक्त अम्ल को समाप्त कर त्वचा की तैलीयता को संतुलित करता है।',
      pa: 'ਨੈਟਰਮ ਫਾਸ 3X ਸਰੀਰ ਦੇ ਤੇਜ਼ਾਬ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
    },
    iconSymbol: '👃',
  },

  // 5. Lips & Mouth Signs
  {
    id: 'fs_nat_mur_lips',
    zone: 'lips_mouth',
    zoneLabel: {
      en: 'Lips & Mouth',
      hi: 'होंठ व मुखमंडल',
      pa: 'ਬੁੱਲ੍ਹ ਤੇ ਮੂੰਹ',
    },
    signName: {
      en: 'Deep Central Fissure in Lower Lip & Snail-Track Shine',
      hi: 'निचले होंठ के बीच में गहरा चीरा व घोंघे जैसी चमक',
      pa: 'ਹੇਠਲੇ ਬੁੱਲ੍ਹ ਦਾ ਵਿਚਕਾਰੋਂ ਪਾਟਣਾ ਤੇ ਸੁੱਕਣਾ',
    },
    visualDescription: {
      en: 'A distinct, painful vertical crack right down the center of the lower lip; eyelid skin has a gelatinous "snail-track" shine.',
      hi: 'निचले होंठ के ठीक बीच में एक गहरा लंबवत चीरा (फटा होंठ); आंखों के आसपास घोंघे के निशान जैसी गीली चमक।',
      pa: 'ਹੇਠਲੇ ਬੁੱਲ੍ਹ ਦੇ ਵਿਚਕਾਰ ਡੂੰਘਾ ਚੀਰਾ ਤੇ ਬੁੱਲ੍ਹ ਸੁੱਕੇ ਰਹਿਣਾ।',
    },
    saltDeficiencyId: 'nat-mur',
    clinicalPathology: {
      en: 'Cellular osmotic dehydration. Water is maldistributed across cell membranes, causing dry lips despite edema elsewhere.',
      hi: 'कोशिकीय जल वितरण में असंतुलन; शरीर में पानी होने पर भी कोशिकाओं का निर्जलित होकर फटना।',
      pa: 'ਸਰੀਰ ਚ ਪਾਣੀ ਦੇ ਸੰਤੁਲਨ ਦੀ ਖਰਾਬੀ ਨਾਲ ਬੁੱਲ੍ਹ ਪਾਟਦੇ ਹਨ।',
    },
    restorationTip: {
      en: 'Natrum Muriaticum 6X harmonizes cellular osmotic tension, healing lip cracks and fluid distribution.',
      hi: 'नेट्रम म्युरिएटिकम 6X कोशिकाओं में जल का सम्यक संतुलन स्थापित कर होंठों के फटने को रोकता है।',
      pa: 'ਨੈਟਰਮ ਮਿਊਰ 6X ਬੁੱਲ੍ਹਾਂ ਦੇ ਚੀਰੇ ਭਰਦਾ ਹੈ।',
    },
    iconSymbol: '👄',
  },
  {
    id: 'fs_calc_fluor_lips',
    zone: 'lips_mouth',
    zoneLabel: {
      en: 'Lips & Angles of Mouth',
      hi: 'होंठों के कोने व किनारों की त्वचा',
      pa: 'ਬੁੱਲ੍ਹਾਂ ਦੇ ਕੋਨੇ ਤੇ ਚੀਰੇ',
    },
    signName: {
      en: 'Painful Corner Cracks (Rhagades) & Jagged Teeth Enamel',
      hi: 'मुंह के दोनों कोनों का कटना (Rhagades) व खुरदरे दांत',
      pa: 'ਮੂੰਹ ਦੇ ਦੋਵੇਂ ਕੋਨੇ ਪਾਟਣਾ ਤੇ ਦੰਦਾਂ ਦਾ ਖੁਰਨਾ',
    },
    visualDescription: {
      en: 'Cracks at the labial commissures that bleed upon opening mouth wide; translucent serrated enamel on incisor edges.',
      hi: 'मुंह खोलने पर दोनों कोनों से खून निकलना व दर्दनाक चीरे; सामने के दांतों के किनारों का पारदर्शी व कमजोर होना।',
      pa: 'ਮੂੰਹ ਖੋਲ੍ਹਣ ਤੇ ਦੋਵੇਂ ਪਾਸਿਓਂ ਬੁੱਲ੍ਹ ਪਾਟਣਾ ਤੇ ਦੰਦਾਂ ਦੇ ਕੰਢੇ ਖੁਰਨੇ।',
    },
    saltDeficiencyId: 'calc-fluor',
    clinicalPathology: {
      en: 'Severe depletion of calcium fluoride lattice in oral epithelium and dentin margins.',
      hi: 'मुख की श्लेष्मा और दंत-एनेमल में कैल्शियम फ्लोराइड खनिज की भारी कमी।',
      pa: 'ਦੰਦਾਂ ਅਤੇ ਬੁੱਲ੍ਹਾਂ ਦੇ ਕਿਨਾਰਿਆਂ ਚ ਕੈਲਸ਼ੀਅਮ ਫਲੋਰਾਈਡ ਦੀ ਘਾਟ।',
    },
    restorationTip: {
      en: 'Calcarea Fluorica 6X or 12X seals mucosal cracks and fortifies dental enamel mineralization.',
      hi: 'कैल्केरिया फ्लोरीका 6X या 12X फटे कोनों को भरता है और दांतों को मजबूत बनाता है।',
      pa: 'ਕੈਲਕੇਰੀਆ ਫਲੋਰੀਕਾ 6X ਦੰਦਾਂ ਨੂੰ ਮਜ਼ਬੂਤੀ ਦਿੰਦਾ ਹੈ।',
    },
    iconSymbol: '🦷',
  },

  // 6. Complexion & Skin Signs
  {
    id: 'fs_nat_sulph_complexion',
    zone: 'complexion_skin',
    zoneLabel: {
      en: 'Complexion & Sclera',
      hi: 'समग्र मुख-कांति व त्वचा रंगत',
      pa: 'ਚਿਹਰੇ ਦਾ ਰੰਗ ਤੇ ਚਮੜੀ',
    },
    signName: {
      en: 'Dirty Greenish-Yellow Sallow Tint',
      hi: 'मैला हरापन लिए पीला रंग (Dirty Greenish-Yellow)',
      pa: 'ਮੈਲਾ ਹਰਾ-ਪੀਲਾ ਚਿਹਰਾ (ਲਿਵਰ ਖਰਾਬੀ)',
    },
    visualDescription: {
      en: 'Face has a muddy, greenish-yellow, bilious tint, especially over temples and chin; bitter morning taste in mouth.',
      hi: 'चेहरे पर मैला, हल्का हरापन लिए पीलापन, विशेषकर कनपटी और ठोड़ी पर; सुबह मुंह में कड़वा स्वाद।',
      pa: 'ਚਿਹਰੇ ਤੇ ਗੰਦਾ ਹਰਾ-ਪੀਲਾ ਰੰਗ, ਖਾਸ ਕਰ ਠੋਡੀ ਤੇ ਕਨਪਟੀ ਕੋਲ; ਸਵੇਰੇ ਮੂੰਹ ਕੌੜਾ।',
    },
    saltDeficiencyId: 'nat-sulph',
    clinicalPathology: {
      en: 'Hepatic stasis, biliary engorgement, and fluid retention in hydrogenoid constitutions.',
      hi: 'यकृत (लीवर) की मंदता और पित्त का रक्त में संचय, जिससे त्वचा मटमैली व पीली हो जाती है।',
      pa: 'ਲਿਵਰ ਦੀ ਕਮਜ਼ੋਰੀ ਅਤੇ ਪਿੱਤ ਦੀ ਖੜੋਤ।',
    },
    restorationTip: {
      en: 'Natrum Sulphuricum 3X or 6X flushes accumulated bile secretions and supports liver detox.',
      hi: 'नेट्रम सल्फ्यूरिकम 3X या 6X अतिरिक्त पित्त को बाहर निकालकर लीवर को निरोगी बनाता है।',
      pa: 'ਨੈਟਰਮ ਸਲਫ 3X ਲਿਵਰ ਦੀ ਸਫਾਈ ਕਰਦਾ ਹੈ।',
    },
    iconSymbol: '🍃',
  },
  {
    id: 'fs_kali_sulph_complexion',
    zone: 'complexion_skin',
    zoneLabel: {
      en: 'Face & Eyebrows',
      hi: 'चेहरा, गाल व भौहें',
      pa: 'ਚਿਹਰਾ ਤੇ ਭਰਵੱਟੇ',
    },
    signName: {
      en: 'Brownish-Yellow Ochre Liver Spots & Flaking Eyebrows',
      hi: 'भूरे-पीले झाईं के धब्बे (Chloasma) व भौंहों की पपड़ी',
      pa: 'ਭੂਰੇ-ਪੀਲੇ ਛਾਹੀਆਂ ਦੇ ਦਾਗ਼ ਤੇ ਪੇਪੜੀ',
    },
    visualDescription: {
      en: 'Ochre or brownish-yellow pigmentation patches (liver spots/chloasma); dry skin with fine yellowish dandruff-like flaking.',
      hi: 'चेहरे पर गेरुए या भूरे-पीले झाईं के चकत्ते; त्वचा से बारीक सूखी पपड़ी का उतरना।',
      pa: 'ਚਿਹਰੇ ਤੇ ਭੂਰੀਆਂ ਛਾਹੀਆਂ ਅਤੇ ਚਮੜੀ ਤੋਂ ਪਤਲੀ ਪੇਪੜੀ ਲਹਿਣਾ।',
    },
    saltDeficiencyId: 'kali-sulph',
    clinicalPathology: {
      en: 'Impaired oxygen delivery to third-stage epithelial cells; chronic skin scaling and melanin clumping.',
      hi: 'त्वचा की गहरी परतों में ऑक्सीजन वाहक लवण की कमी, जिससे त्वचा शुष्क होकर रंगत खो देती है।',
      pa: 'ਚਮੜੀ ਦੇ ਸੈੱਲਾਂ ਚ ਆਕਸੀਜਨ ਦੀ ਘਾਟ ਨਾਲ ਛਾਹੀਆਂ ਪੈਣਾ।',
    },
    restorationTip: {
      en: 'Kali Sulphuricum 3X or 6X accelerates epithelial desquamation, clearing stubborn pigmentation.',
      hi: 'काली सल्फ्यूरिकम 3X या 6X त्वचा को भीतर से शुद्ध कर झाइयों को समाप्त करता है।',
      pa: 'ਕਾਲੀ ਸਲਫ 3X ਚਿਹਰੇ ਦੇ ਦਾਗ਼-ਧੱਬੇ ਸਾਫ ਕਰਦਾ ਹੈ।',
    },
    iconSymbol: '🍂',
  },
  {
    id: 'fs_calc_sulph_complexion',
    zone: 'complexion_skin',
    zoneLabel: {
      en: 'Cheeks & Jawline',
      hi: 'गाल, जबड़ा व ठोड़ी',
      pa: 'ਗੱਲ੍ਹਾਂ ਤੇ ਜਬਾੜ੍ਹੇ ਦੀ ਚਮੜੀ',
    },
    signName: {
      en: 'Alabaster-White Skin with Chronic Purulent Pimples',
      hi: 'संगमरमरी सफेद त्वचा व मवाद वाले जिद्दी मुंहासे',
      pa: 'ਚਿੱਟੀ ਚਮੜੀ ਤੇ ਪੀਕ ਵਾਲੇ ਕਿੱਲ',
    },
    visualDescription: {
      en: 'Skin has an alabaster, chalky porcelain look studded with cystic, slow-healing pustules discharging yellow pus.',
      hi: 'सफेद संगमरमर जैसी कांतिहीन त्वचा, जिस पर मवाद वाले बड़े, जिद्दी मुंहासे और घाव बार-बार निकलते हैं।',
      pa: 'ਬਹੁਤ ਚਿੱਟੀ ਚਮੜੀ ਜਿਸ ਤੇ ਪੀਕ ਵਾਲੇ ਕਿੱਲ-ਮੁਹਾਸੇ ਨਿਕਲਦੇ ਹਨ।',
    },
    saltDeficiencyId: 'calc-sulph',
    clinicalPathology: {
      en: 'Deficiency in blood-cleansing sulfate salts allows suppuration to persist indefinitely without resolution.',
      hi: 'रक्त-शोधक सल्फेट लवणों की कमी से फोड़े-फुंसियों का पकना और मवाद बनना लंबे समय तक जारी रहता है।',
      pa: 'ਖੂਨ ਚ ਖਰਾਬੀ ਕਾਰਨ ਪੀਕ ਵਾਲੇ ਜ਼ਖਮ ਛੇਤੀ ਠੀਕ ਨਹੀਂ ਹੁੰਦੇ।',
    },
    restorationTip: {
      en: 'Calcarea Sulphurica 3X or 6X cleanses cellular purulence and closes chronic weeping suppurations.',
      hi: 'कैल्केरिया सल्फ्यूरिका 3X या 6X मवाद को सुखाकर घावों को तेजी से भरता है।',
      pa: 'ਕੈਲਕੇਰੀਆ ਸਲਫ 3X ਪੀਕ ਨੂੰ ਸੁਕਾ ਕੇ ਜ਼ਖਮ ਭਰਦਾ ਹੈ।',
    },
    iconSymbol: '⚪',
  },
];
