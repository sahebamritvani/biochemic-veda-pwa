import { LocalizedString } from '../types';

export interface FiveElementHerbEntry {
  saltId: string;
  wuXingElement: LocalizedString;
  organPair: LocalizedString;
  ayurvedicHerbs: LocalizedString;
  wellnessNote: LocalizedString;
}

export interface PregnancyMonthGuide {
  month: number;
  title: LocalizedString;
  recommendedSalts: string[];
  focusArea: LocalizedString;
  gentleNote: LocalizedString;
}

export interface PrivateChartKnowledgeRecord {
  chartId: string;
  topic: LocalizedString;
  sourceLabel: string; // text-only identifier; raw .webp images are NEVER exposed publicly
  verifiedFacts: LocalizedString[];
  linkedSaltIds: string[];
  status: 'verified' | 'awaiting_chart_batch';
}

export const FIVE_ELEMENTS_HERBS_DATA: Record<string, FiveElementHerbEntry> = {
  'calc-fluor': {
    saltId: 'calc-fluor',
    wuXingElement: { en: 'Water (Shen / Elasticity)', hi: 'जल (लचीलापन व आधार)', pa: 'ਪਾਣੀ (ਲਚਕ ਤੇ ਅਧਾਰ)' },
    organPair: { en: 'Bones, Tendons, Teeth & Veins', hi: 'हड्डियां, स्नायु, दांत व नसें', pa: 'ਹੱਡੀਆਂ, ਨਾੜਾਂ, ਦੰਦ ਤੇ ਨਸਾਂ' },
    ayurvedicHerbs: { en: 'Ashwagandha, Hadjod (Cissus), Sesame seeds', hi: 'अश्वगंधा, हड़जोड़, काले तिल', pa: 'ਅਸ਼ਵਗੰਧਾ, ਹੱਡਜੋੜ, ਤਿਲ' },
    wellnessNote: { en: 'Pairs elastic tissue support with warm oil massage and grounded rest.', hi: 'गर्म तेल मालिश व संतुलित विश्राम के साथ ऊतक लचीलेपन में सहायक।', pa: 'ਗਰਮ ਤੇਲ ਮਾਲਿਸ਼ ਤੇ ਆਰਾਮ ਨਾਲ ਲਚਕ ਬਣਾਈ ਰੱਖਣ ਵਿੱਚ ਸਹਾਇਕ।' },
  },
  'calc-phos': {
    saltId: 'calc-phos',
    wuXingElement: { en: 'Earth + Water (Building & Nourishment)', hi: 'पृथ्वी व जल (पोषण निर्माण)', pa: 'ਧਰਤੀ ਤੇ ਪਾਣੀ (ਪੋਸ਼ਣ)' },
    organPair: { en: 'Spleen/Stomach, Bones & Marrow', hi: 'पाचन, अस्थियां व मज्जा', pa: 'ਪਾਚਨ, ਹੱਡੀਆਂ ਤੇ ਮੱਜਾ' },
    ayurvedicHerbs: { en: 'Shatavari, Amla, Ragi & Soaked Almonds', hi: 'शतावरी, आंवला, रागी व भीगे बादाम', pa: 'ਸ਼ਤਾਵਰੀ, ਆਂਵਲਾ, ਰਾਗੀ ਤੇ ਭਿੱਜੇ ਬਦਾਮ' },
    wellnessNote: { en: 'Supports nutrient assimilation during growth, recovery, and senior years.', hi: 'विकास, स्वास्थ्य-लाभ व वृद्धावस्था में पोषण अवशोषण को सहारा देता है।', pa: 'ਵਾਧੇ ਤੇ ਰਿਕਵਰੀ ਦੌਰਾਨ ਪੋਸ਼ਣ ਜਜ਼ਬ ਕਰਨ ਵਿੱਚ ਸਹਾਇਕ।' },
  },
  'calc-sulph': {
    saltId: 'calc-sulph',
    wuXingElement: { en: 'Metal + Fire (Purification & Skin)', hi: 'धातु व अग्नि (त्वचा व रक्त शुद्धि)', pa: 'ਧਾਤੂ ਤੇ ਅੱਗ (ਚਮੜੀ ਸਫਾਈ)' },
    organPair: { en: 'Skin, Blood & Mucous Surfaces', hi: 'त्वचा, रक्त व श्लेष्मा झिल्ली', pa: 'ਚਮੜੀ ਤੇ ਖੂਨ' },
    ayurvedicHerbs: { en: 'Neem, Manjistha, Turmeric (culinary)', hi: 'नीम, मंजिष्ठा, हल्दी (आहार में)', pa: 'ਨੀਮ, ਮੰਜੀਠ, ਹਲਦੀ' },
    wellnessNote: { en: 'Supports gentle tissue clearing alongside clean hygiene and physician care for infections.', hi: 'स्वच्छता व चिकित्सक सलाह के साथ त्वचा शुद्धि में सहायक।', pa: 'ਸਫਾਈ ਤੇ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਨਾਲ ਚਮੜੀ ਲਈ ਸਹਾਇਕ।' },
  },
  'ferr-phos': {
    saltId: 'ferr-phos',
    wuXingElement: { en: 'Fire + Metal (Oxygen & Circulation)', hi: 'अग्नि व धातु (ऑक्सीजन व संचार)', pa: 'ਅੱਗ ਤੇ ਧਾਤੂ (ਆਕਸੀਜਨ)' },
    organPair: { en: 'Blood Vessels, Lungs & Heart Flow', hi: 'रक्तवाहिनियां, फेफड़े व हृदय प्रवाह', pa: 'ਖੂਨ ਨਾੜੀਆਂ, ਫੇਫੜੇ ਤੇ ਦਿਲ' },
    ayurvedicHerbs: { en: 'Punarnava, Amla (Vit C), Dates & Beetroot', hi: 'पुनर्नवा, आंवला, खजूर व चुकंदर', pa: 'ਪੁਨਰਨਵਾ, ਆਂਵਲਾ, ਖਜੂਰ ਤੇ ਚੁਕੰਦਰ' },
    wellnessNote: { en: 'First-stage cooling oxygenation aid; never substitute urgent care for >104°F fever.', hi: 'प्रथम अवस्था ऑक्सीजन सहायक; १०४°F से अधिक बुखार में तुरंत अस्पताल जाएं।', pa: '104°F ਤੋਂ ਵੱਧ ਬੁਖਾਰ ਵਿੱਚ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ।' },
  },
  'kali-mur': {
    saltId: 'kali-mur',
    wuXingElement: { en: 'Metal (Lung / Mucus Clearance)', hi: 'धातु (फेफड़े व कफ शुद्धि)', pa: 'ਧਾਤੂ (ਫੇਫੜੇ ਤੇ ਬਲਗਮ)' },
    organPair: { en: 'Lungs, Lymph Glands & Throat', hi: 'फेफड़े, लसीका ग्रंथियां व गला', pa: 'ਫੇਫੜੇ, ਗ੍ਰੰਥੀਆਂ ਤੇ ਗਲਾ' },
    ayurvedicHerbs: { en: 'Tulsi, Mulethi (Licorice), Ginger', hi: 'तुलसी, मुलेठी, अदरक', pa: 'ਤੁਲਸੀ, ਮੁਲੱਠੀ, ਅਦਰਕ' },
    wellnessNote: { en: 'Classical partner for thick white congestion alongside warm gargles and steam.', hi: 'गुनगुने गरारे व भाप के साथ गाढ़े सफेद कफ में सहायक।', pa: 'ਗਰਾਰੇ ਤੇ ਭਾਫ ਨਾਲ ਚਿੱਟੇ ਬਲਗਮ ਵਿੱਚ ਸਹਾਇਕ।' },
  },
  'kali-phos': {
    saltId: 'kali-phos',
    wuXingElement: { en: 'Wood + Fire (Nerve & Mind Calm)', hi: 'काष्ठ व अग्नि (स्नायु व मन शांति)', pa: 'ਲੱਕੜ ਤੇ ਅੱਗ (ਨਸਾਂ ਤੇ ਮਨ)' },
    organPair: { en: 'Brain, Nerves & Emotional Center', hi: 'मस्तिष्क, नसें व भाव केंद्र', pa: 'ਦਿਮਾਗ, ਨਸਾਂ ਤੇ ਮਨ' },
    ayurvedicHerbs: { en: 'Brahmi, Shankhpushpi, Jatamansi', hi: 'ब्राह्मी, शंखपुष्पी, जटामांसी', pa: 'ਬ੍ਰਾਹਮੀ, ਸ਼ੰਖਪੁਸ਼ਪੀ' },
    wellnessNote: { en: 'Supports calm sleep and mental stamina during exams or heavy caregiving.', hi: 'परीक्षा व मानसिक थकान में शांत एकाग्रता व नींद में सहायक।', pa: 'ਪ੍ਰੀਖਿਆ ਤੇ ਥਕਾਵਟ ਵਿੱਚ ਸ਼ਾਂਤੀ ਤੇ ਨੀਂਦ ਲਈ ਸਹਾਇਕ।' },
  },
  'kali-sulph': {
    saltId: 'kali-sulph',
    wuXingElement: { en: 'Metal (Skin Breathing & Renewal)', hi: 'धातु (त्वचा श्वसन व नवीनीकरण)', pa: 'ਧਾਤੂ (ਚਮੜੀ ਤੇ ਸਾਹ)' },
    organPair: { en: 'Epidermis, Scalp & Airways', hi: 'बाहरी त्वचा, सिर की त्वचा व श्वासनली', pa: 'ਚਮੜੀ, ਵਾਲਾਂ ਦੀ ਜੜ੍ਹ ਤੇ ਸਾਹ' },
    ayurvedicHerbs: { en: 'Giloy, Haritaki, Triphala (gentle)', hi: 'गिलोय, हरीतकी, त्रिफला', pa: 'ਗਿਲੋਏ, ਤ੍ਰਿਫਲਾ' },
    wellnessNote: { en: 'Thrives with fresh outdoor air, proper ventilation, and light seasonal foods.', hi: 'ताज़ी हवा, हवादार कमरे व हल्के मौसमी आहार के साथ श्रेष्ठ लाभ।', pa: 'ਤਾਜ਼ੀ ਹਵਾ ਤੇ ਹਲਕੇ ਭੋਜਨ ਨਾਲ ਵਧੀਆ ਅਸਰ।' },
  },
  'mag-phos': {
    saltId: 'mag-phos',
    wuXingElement: { en: 'Wood (Smooth Flow / Anti-Spasm)', hi: 'काष्ठ (सहज प्रवाह व ऐंठन मुक्ति)', pa: 'ਲੱਕੜ (ਕੜਵੱਲ ਮੁਕਤੀ)' },
    organPair: { en: 'Liver/Smooth Muscles & Peripheral Nerves', hi: 'मांसपेशियां व संवेदी नसें', pa: 'ਮਾਸਪੇਸ਼ੀਆਂ ਤੇ ਨਸਾਂ' },
    ayurvedicHerbs: { en: 'Ajwain (carom), Fennel, Pumpkin seeds', hi: 'अजवायन, सौंफ, कद्दू के बीज', pa: 'ਅਜਵੈਨ, ਸੌਂਫ, ਕੱਦੂ ਦੇ ਬੀਜ' },
    wellnessNote: { en: 'Best remembered with warmth and gentle stretching ("hot Mag Phos").', hi: 'गर्म सिकाई व गुनगुने पानी के साथ ऐंठन/मरोड़ शांत करने में सहायक।', pa: 'ਗਰਮ ਸਿਕਾਈ ਤੇ ਕੋਸੇ ਪਾਣੀ ਨਾਲ ਕੜਵੱਲ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।' },
  },
  'nat-mur': {
    saltId: 'nat-mur',
    wuXingElement: { en: 'Water (Fluid Equilibrium)', hi: 'जल (कोशिकीय जल संतुलन)', pa: 'ਪਾਣੀ (ਜਲ ਸੰਤੁਲਨ)' },
    organPair: { en: 'Kidneys, Tear/Mucus Glands & Skin Moisture', hi: 'गुर्दे, जल ग्रंथियां व त्वचा नमी', pa: 'ਗੁਰਦੇ, ਨਮੀ ਤੇ ਚਮੜੀ' },
    ayurvedicHerbs: { en: 'Coriander seed water, Amla, Kokum/Melons', hi: 'धनिया पानी, आंवला, मौसमी रसदार फल', pa: 'ਧਨੀਆ ਪਾਣੀ, ਆਂਵਲਾ, ਰਸਦਾਰ ਫਲ' },
    wellnessNote: { en: 'Steady hydration beats gulping; follow doctor sodium advice for BP/kidney care.', hi: 'थोड़ा-थोड़ा जल पीना उत्तम; हाई BP/किडनी रोग में डॉक्टर की नमक सीमा मानें।', pa: 'ਹਾਈ ਬੀਪੀ/ਕਿਡਨੀ ਰੋਗ ਵਿੱਚ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਮੰਨੋ।' },
  },
  'nat-phos': {
    saltId: 'nat-phos',
    wuXingElement: { en: 'Earth (Stomach Acid-Alkaline Balance)', hi: 'पृथ्वी (अम्ल-क्षार संतुलन)', pa: 'ਧਰਤੀ (ਤੇਜ਼ਾਬੀ-ਖਾਰੀ ਸੰਤੁਲਨ)' },
    organPair: { en: 'Stomach, Joints & Lipid Metabolism', hi: 'आमाशय, जोड़ व वसा पाचन', pa: 'ਪੇਟ, ਜੋੜ ਤੇ ਪਾਚਨ' },
    ayurvedicHerbs: { en: 'Fennel, Licorice (small), Lauki & Cucumber', hi: 'सौंफ, लौकी, खीरा, हल्का जीरा', pa: 'ਸੌਂਫ, ਘੀਆ, ਖੀਰਾ, ਜੀਰਾ' },
    wellnessNote: { en: 'Supports acid-alkaline calm after rich meals; never ignore chest pain as simple gas.', hi: 'सीने में दर्द को गैस न समझें—संदेह होने पर तुरंत अस्पताल जाएं।', pa: 'ਛਾਤੀ ਦੇ ਦਰਦ ਨੂੰ ਗੈਸ ਨਾ ਸਮਝੋ—ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ।' },
  },
  'nat-sulph': {
    saltId: 'nat-sulph',
    wuXingElement: { en: 'Wood + Water (Liver & Bile Detox)', hi: 'काष्ठ व जल (यकृत व पित्त शुद्धि)', pa: 'ਲੱਕੜ ਤੇ ਪਾਣੀ (ਜਿਗਰ ਸਫਾਈ)' },
    organPair: { en: 'Liver, Gallbladder & Pancreas Support', hi: 'लिवर, पित्ताशय व जल निष्कासन', pa: 'ਜਿਗਰ ਤੇ ਪਿੱਤਾ' },
    ayurvedicHerbs: { en: 'Bhumi Amla, Kutki (under Vaidya), Methi', hi: 'भूमि आंवला, मेथी दाना, हरी सब्जियां', pa: 'ਭੂਮੀ ਆਂਵਲਾ, ਮੇਥੀ, ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ' },
    wellnessNote: { en: 'Classical damp-weather and bilious helper; jaundice always needs urgent medical care.', hi: 'पीलिया (पीली आंखें/पेशाब) में तुरंत योग्य चिकित्सक से उपचार कराएं।', pa: 'ਪੀਲੀਏ ਵਿੱਚ ਤੁਰੰਤ ਡਾਕਟਰ ਕੋਲ ਜਾਓ।' },
  },
  'silicea': {
    saltId: 'silicea',
    wuXingElement: { en: 'Earth + Metal (Structure & Courage)', hi: 'पृथ्वी व धातु (संरचना व आत्मबल)', pa: 'ਧਰਤੀ ਤੇ ਧਾਤੂ (ਮਜ਼ਬੂਤੀ)' },
    organPair: { en: 'Hair, Nails, Dermis & Connective Matrix', hi: 'बाल, नाखून, त्वचा व संयोजी ऊतक', pa: 'ਵਾਲ, ਨਹੁੰ ਤੇ ਚਮੜੀ' },
    ayurvedicHerbs: { en: 'Horsetail (traditional), Oats, Millet, Bamboo shoot', hi: 'ओट्स, बाजरा, खीरे का छिलका, तिल', pa: 'ਓਟਸ, ਬਾਜਰਾ, ਖੀਰਾ, ਤਿਲ' },
    wellnessNote: { en: 'Gentle reminder: consult practitioner before use if you have surgical implants or stents.', hi: 'यदि शरीर में सर्जिकल इम्प्लांट/स्टेंट हो तो डॉक्टर की देखरेख में ही लें।', pa: 'ਇਮਪਲਾਂਟ ਜਾਂ ਸਟੈਂਟ ਹੋਣ ਤੇ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਬਿਨਾਂ ਨਾ ਲਓ।' },
  },
};

// Classical Dr. W.H. Schüssler / Carey-Perry 9-Month Pregnancy Cell Salt Educational Schedule
// STRICT SAFETY: Never replaces prenatal folic acid, iron, calcium, scans, or OB/GYN care!
export const PREGNANCY_MONTH_GUIDES: PregnancyMonthGuide[] = [
  {
    month: 1,
    title: { en: 'Month 1 — Foundation', hi: 'माह १ — आधार निर्माण', pa: 'ਮਹੀਨਾ 1 — ਨੀਂਹ' },
    recommendedSalts: ['calc-fluor', 'mag-phos', 'ferr-phos'],
    focusArea: { en: 'Gentle structural elasticity, calm nerves & oxygen flow.', hi: 'ऊतक लचीलापन, शांत स्नायु व रक्त संचार।', pa: 'ਲਚਕ, ਸ਼ਾਂਤ ਨਸਾਂ ਤੇ ਆਕਸੀਜਨ।' },
    gentleNote: { en: 'Always take OB/GYN-prescribed folic acid & prenatal vitamins.', hi: 'चिकित्सक द्वारा दी गई फोलिक एसिड व प्रीनेटल दवा अवश्य जारी रखें।', pa: 'ਡਾਕਟਰ ਦੀ ਫੋਲਿਕ ਐਸਿਡ ਦਵਾਈ ਜ਼ਰੂਰ ਲਓ।' },
  },
  {
    month: 2,
    title: { en: 'Month 2 — Early Cellular Form', hi: 'माह २ — कोशिकीय गठन', pa: 'ਮਹੀਨਾ 2 — ਸੈੱਲ ਬਣਤਰ' },
    recommendedSalts: ['calc-fluor', 'mag-phos', 'ferr-phos'],
    focusArea: { en: 'Morning nausea calm & early tissue resilience.', hi: 'शुरुआती उल्टी/थकान में सहारा व कोमल पोषण।', pa: 'ਸ਼ੁਰੂਆਤੀ ਥਕਾਵਟ ਵਿੱਚ ਸਹਾਰਾ।' },
    gentleNote: { en: 'Persistent vomiting or spotting needs immediate OB review.', hi: 'लगातार उल्टी या रक्तस्राव पर तुरंत डॉक्टर से मिलें।', pa: 'ਲਗਾਤਾਰ ਉਲਟੀ/ਖੂਨ ਤੇ ਤੁਰੰਤ ਡਾਕਟਰ ਕੋਲ ਜਾਓ।' },
  },
  {
    month: 3,
    title: { en: 'Month 3 — Oxygen & Ease', hi: 'माह ३ — ऑक्सीजन व आराम', pa: 'ਮਹੀਨਾ 3 — ਆਕਸੀਜਨ ਤੇ ਆਰਾਮ' },
    recommendedSalts: ['calc-fluor', 'mag-phos', 'nat-mur'],
    focusArea: { en: 'Elasticity, mild cramp comfort & steady hydration.', hi: 'लचीलापन, हल्के खिंचाव में आराम व जल संतुलन।', pa: 'ਲਚਕ ਤੇ ਪਾਣੀ ਦਾ ਸੰਤੁਲਨ।' },
    gentleNote: { en: 'Never skip first-trimester ultrasound or blood tests.', hi: 'प्रथम तिमाही के अल्ट्रासाउंड व खून जांच समय पर कराएं।', pa: 'ਪਹਿਲੀ ਤਿਮਾਹੀ ਦੇ ਟੈਸਟ ਸਮੇਂ ਸਿਰ ਕਰਵਾਓ।' },
  },
  {
    month: 4,
    title: { en: 'Month 4 — Bones & Fluid', hi: 'माह ४ — अस्थि व जल संतुलन', pa: 'ਮਹੀਨਾ 4 — ਹੱਡੀਆਂ ਤੇ ਪਾਣੀ' },
    recommendedSalts: ['calc-fluor', 'nat-mur', 'silicea'],
    focusArea: { en: 'Fluid distribution, skin comfort & connective tissue.', hi: 'त्वचा नमी, जल वितरण व संयोजी ऊतक पोषण।', pa: 'ਚਮੜੀ ਨਮੀ ਤੇ ਟਿਸ਼ੂ ਪੋਸ਼ਣ।' },
    gentleNote: { en: 'Pair with prescribed calcium & balanced protein diet.', hi: 'चिकित्सक द्वारा सुझाए कैल्शियम व प्रोटीन आहार जारी रखें।', pa: 'ਕੈਲਸ਼ੀਅਮ ਤੇ ਪ੍ਰੋਟੀਨ ਖੁਰਾਕ ਜਾਰੀ ਰੱਖੋ।' },
  },
  {
    month: 5,
    title: { en: 'Month 5 — Strength & Blood', hi: 'माह ५ — शक्ति व रक्त', pa: 'ਮਹੀਨਾ 5 — ਤਾਕਤ ਤੇ ਖੂਨ' },
    recommendedSalts: ['calc-fluor', 'ferr-phos', 'silicea'],
    focusArea: { en: 'Supporting oxygen supply & healthy hair/skin tone.', hi: 'ऑक्सीजन आपूर्ति एवं त्वचा/बाल स्वास्थ्य संदर्भ।', pa: 'ਆਕਸੀਜਨ ਤੇ ਚਮੜੀ ਸੰਤੁਲਨ।' },
    gentleNote: { en: 'Monitor hemoglobin regularly with your maternity doctor.', hi: 'हीमोग्लोबिन की नियमित जांच डॉक्टर से करवाएं।', pa: 'ਹੀਮੋਗਲੋਬਿਨ ਦੀ ਨਿਯਮਤ ਜਾਂਚ ਕਰਵਾਓ।' },
  },
  {
    month: 6,
    title: { en: 'Month 6 — Calm Energy', hi: 'माह ६ — शांत ऊर्जा', pa: 'ਮਹੀਨਾ 6 — ਸ਼ਾਂਤ ਊਰਜਾ' },
    recommendedSalts: ['calc-fluor', 'mag-phos', 'ferr-phos'],
    focusArea: { en: 'Leg cramp comfort & warm restful sleep.', hi: 'पैरों की ऐंठन में आराम व गहरी नींद हेतु सहायक।', pa: 'ਲੱਤਾਂ ਦੇ ਕੜਵੱਲ ਤੇ ਨੀਂਦ ਲਈ ਸਹਾਇਕ।' },
    gentleNote: { en: 'Watch for sudden swelling or high BP—consult OB immediately.', hi: 'अचानक सूजन या हाई BP होने पर तुरंत अस्पताल जाएं।', pa: 'ਅਚਾਨਕ ਸੋਜ ਜਾਂ ਹਾਈ BP ਤੇ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ।' },
  },
  {
    month: 7,
    title: { en: 'Month 7 — Mineral Reserve', hi: 'माह ७ — खनिज संचय', pa: 'ਮਹੀਨਾ 7 — ਖਣਿਜ ਸੰਚਾਰ' },
    recommendedSalts: ['calc-fluor', 'calc-phos', 'mag-phos'],
    focusArea: { en: 'Bone mineralization & smooth muscular comfort.', hi: 'अस्थि पोषण एवं मांसपेशी विश्राम का पारंपरिक चरण।', pa: 'ਹੱਡੀਆਂ ਤੇ ਮਾਸਪੇਸ਼ੀ ਆਰਾਮ।' },
    gentleNote: { en: 'Attend scheduled glucose screening (GTT) & prenatal visits.', hi: 'शुगर जांच व नियमित गर्भ जांच अवश्य पूरी करें।', pa: 'ਸ਼ੂਗਰ ਤੇ ਨਿਯਮਤ ਜਾਂਚ ਜ਼ਰੂਰ ਕਰਵਾਓ।' },
  },
  {
    month: 8,
    title: { en: 'Month 8 — Elasticity & Rest', hi: 'माह ८ — लचीलापन व विश्राम', pa: 'ਮਹੀਨਾ 8 — ਲਚਕ ਤੇ ਆਰਾਮ' },
    recommendedSalts: ['calc-fluor', 'calc-phos', 'ferr-phos'],
    focusArea: { en: 'Pelvic tissue elasticity & maternal stamina.', hi: 'प्रसव पूर्व ऊर्जा व ऊतक लचीलेपन में सहायक।', pa: 'ਜਣੇਪੇ ਤੋਂ ਪਹਿਲਾਂ ਊਰਜਾ ਤੇ ਲਚਕ।' },
    gentleNote: { en: 'Use only with OB/GYN knowledge; track baby movement daily.', hi: 'शिशु की हलचल प्रतिदिन ध्यान दें व डॉक्टर की सलाह लें।', pa: 'ਬੱਚੇ ਦੀ ਹਲਚਲ ਧਿਆਨ ਰੱਖੋ।' },
  },
  {
    month: 9,
    title: { en: 'Month 9 — Gentle Readiness', hi: 'माह ९ — कोमल तैयारी', pa: 'ਮਹੀਨਾ 9 — ਤਿਆਰੀ' },
    recommendedSalts: ['calc-fluor', 'kali-phos', 'silicea'],
    focusArea: { en: 'Emotional calm, nerve stamina & tissue readiness (BC-26 context).', hi: 'मानसिक धैर्य, आत्मबल व कोमल ऊतक तैयारी (BC-26 संदर्भ)।', pa: 'ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ ਤੇ ਤਿਆਰੀ (BC-26)।' },
    gentleNote: { en: 'Severe pain, fluid leak, or bleeding = go to maternity hospital immediately!', hi: 'पानी छूटना, तेज़ दर्द या रक्तस्राव होने पर तुरंत अस्पताल जाएं!', pa: 'ਤੇਜ਼ ਦਰਦ ਜਾਂ ਪਾਣੀ/ਖੂਨ ਪੈਣ ਤੇ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ!' },
  },
];

// Extensible Private Knowledge Registry for the user's 30–40 .webp reference charts.
// Raw .webp images are NEVER imported, copied into /public, or bundled in dist/.
export const PRIVATE_CHART_KNOWLEDGE_SLOTS: PrivateChartKnowledgeRecord[] = [
  {
    chartId: 'core_schuessler_12',
    topic: {
      en: 'Core 12 Tissue Salts Materia Medica',
      hi: 'मूल १२ टिश्यू सॉल्ट मटेरिया मेडिका',
      pa: 'ਮੂਲ 12 ਟਿਸ਼ੂ ਸਾਲਟ ਜਾਣਕਾਰੀ',
    },
    sourceLabel: 'Verified Dr. W.H. Schüssler Classic Reference',
    verifiedFacts: [
      {
        en: 'All 12 salts, chemical formulas, potencies (3X/6X/12X/200X), modalities, and Bio-Combinations BC 1–28 integrated.',
        hi: 'सभी १२ लवण, सूत्र, शक्तियां, घटन-वर्धन व बायो-कॉम्बिनेशन BC 1–28 संकलित।',
        pa: 'ਸਾਰੇ 12 ਲੂਣ, ਫਾਰਮੂਲੇ ਤੇ BC 1–28 ਸ਼ਾਮਲ।',
      },
    ],
    linkedSaltIds: [
      'calc-fluor', 'calc-phos', 'calc-sulph', 'ferr-phos', 'kali-mur', 'kali-phos',
      'kali-sulph', 'mag-phos', 'nat-mur', 'nat-phos', 'nat-sulph', 'silicea',
    ],
    status: 'verified',
  },
  {
    chartId: 'audit_boericke_1897',
    topic: {
      en: 'Classical Cellular Foundations & Trituration (Boericke, 1897)',
      hi: 'शास्त्रीय कोशिकीय सिद्धांत एवं ट्रिट्यूरेशन (बोरिके, 1897)',
      pa: 'ਸ਼ਾਸਤਰੀ ਸੈੱਲ ਸਿਧਾਂਤ ਅਤੇ ਟ੍ਰਿਟਿਊਰੇਸ਼ਨ (ਬੋਰੀਕੇ, 1897)',
    },
    sourceLabel: 'Historical Materia Medica Treatise (1897, public domain)',
    verifiedFacts: [
      {
        en: 'Classifies the 12 tissue salts into 5 chemical groups: 5 Phosphates, 2 Chlorides, 3 Sulphates, 1 Fluoride, and 1 Silicic Oxide.',
        hi: '12 टिश्यू साल्ट्स को 5 रासायनिक समूहों में बाँटता है: 5 फ़ॉस्फ़ेट, 2 क्लोराइड, 3 सल्फ़ेट, 1 फ़्लोराइड और 1 सिलिसिक ऑक्साइड।',
        pa: '12 ਟਿਸ਼ੂ ਸਾਲਟਾਂ ਨੂੰ 5 ਰਸਾਇਣਕ ਸਮੂਹਾਂ ਵਿੱਚ ਵੰਡਦਾ ਹੈ: 5 ਫ਼ਾਸਫ਼ੇਟ, 2 ਕਲੋਰਾਈਡ, 3 ਸਲਫ਼ੇਟ, 1 ਫ਼ਲੋਰਾਈਡ ਅਤੇ 1 ਸਿਲੀਸਿਕ ਆਕਸਾਈਡ।',
      },
      {
        en: 'Standard homeopathic decimal trituration uses 1 part mineral to 9 parts sugar of milk; 6x is standard for general use, with 3x/12x selected by case.',
        hi: 'मानक दशमलव ट्रिट्यूरेशन में 1 भाग खनिज और 9 भाग मिल्क शुगर होता है; सामान्य उपयोग के लिए 6x मानक है, और आवश्यकतानुसार 3x या 12x।',
        pa: 'ਮਿਆਰੀ ਦਸ਼ਮਲਵ ਟ੍ਰਿਟਿਊਰੇਸ਼ਨ ਵਿੱਚ 1 ਹਿੱਸਾ ਖਣਿਜ ਤੇ 9 ਹਿੱਸੇ ਮਿਲਕ ਸ਼ੂਗਰ ਹੁੰਦਾ ਹੈ; ਆਮ ਵਰਤੋਂ ਲਈ 6x ਮਿਆਰੀ ਹੈ।',
      },
      {
        en: 'Historical 19th-century cure claims for cancer, diphtheria, true croup, angina, Bright’s disease, and STIs were excluded for modern safety.',
        hi: 'आधुनिक सुरक्षा हेतु 19वीं सदी के कैंसर, डिप्थीरिया, ट्रू क्रूप, एंजाइना, ब्राइट रोग व यौन रोगों के इलाज वाले दावे हटा दिए गए हैं।',
        pa: 'ਆਧੁਨਿਕ ਸੁਰੱਖਿਆ ਲਈ 19ਵੀਂ ਸਦੀ ਦੇ ਕੈਂਸਰ, ਡਿਪਥੀਰੀਆ, ਟਰੂ ਕਰੂਪ, ਐਂਜਾਈਨਾ ਅਤੇ ਗੰਭੀਰ ਰੋਗਾਂ ਦੇ ਇਲਾਜ ਦੇ ਦਾਅਵੇ ਹਟਾ ਦਿੱਤੇ ਗਏ ਹਨ।',
      },
    ],
    linkedSaltIds: ['calc-phos', 'ferr-phos', 'kali-phos', 'mag-phos', 'nat-phos', 'kali-mur', 'nat-mur', 'calc-sulph', 'kali-sulph', 'nat-sulph', 'calc-fluor', 'silicea'],
    status: 'verified',
  },
  {
    chartId: 'audit_new_era_handbook',
    topic: {
      en: 'Practical Dosing & Classical Combinations A–S',
      hi: 'व्यावहारिक खुराक एवं शास्त्रीय संयोजन A–S',
      pa: 'ਵਿਵਹਾਰਕ ਖ਼ੁਰਾਕ ਅਤੇ ਸ਼ਾਸਤਰੀ ਸੰਯੋਜਨ A–S',
    },
    sourceLabel: 'Classic Biochemic Handbook (Cross-Verified Reference)',
    verifiedFacts: [
      {
        en: 'Documents 18 classical alphabetical combinations (A through S, intentionally omitting letter O) that complement BC 1–28 without duplication.',
        hi: '18 शास्त्रीय वर्णानुक्रमिक संयोजन (A से S तक, अक्षर O को छोड़कर) दर्ज हैं, जो बिना दोहराव के BC 1–28 के पूरक हैं।',
        pa: '18 ਸ਼ਾਸਤਰੀ ਸੰਯੋਜਨ (A ਤੋਂ S ਤੱਕ, ਅੱਖਰ O ਨੂੰ ਛੱਡ ਕੇ) ਦਰਜ ਹਨ, ਜੋ ਬਿਨਾਂ ਦੁਹਰਾਅ ਦੇ BC 1–28 ਦੇ ਪੂਰਕ ਹਨ।',
      },
      {
        en: 'General dosing guidance: acute every 30 min, less acute every 2 hours, chronic 3 times daily; dissolve sublingually away from food.',
        hi: 'सामान्य खुराक: तीव्र अवस्था में हर 30 मिनट, मध्यम में हर 2 घंटे, पुरानी में दिन में 3 बार; भोजन से अलग जीभ पर घोलें।',
        pa: 'ਆਮ ਖ਼ੁਰਾਕ: ਤੀਬਰ ਹਾਲਤ ਵਿੱਚ ਹਰ 30 ਮਿੰਟ, ਮੱਧਮ ਵਿੱਚ ਹਰ 2 ਘੰਟੇ, ਪੁਰਾਣੀ ਵਿੱਚ ਦਿਨ ਵਿੱਚ 3 ਵਾਰ; ਭੋਜਨ ਤੋਂ ਵੱਖ ਜੀਭ ’ਤੇ ਘੋਲੋ।',
      },
    ],
    linkedSaltIds: ['ferr-phos', 'kali-mur', 'mag-phos', 'nat-mur', 'nat-phos', 'nat-sulph', 'calc-phos', 'calc-fluor', 'kali-phos', 'kali-sulph', 'calc-sulph', 'silicea'],
    status: 'verified',
  },
  {
    chartId: 'audit_quick_ref_formulas',
    topic: {
      en: '12 Chemical Formulas & Tongue/Discharge Key',
      hi: '12 रासायनिक सूत्र एवं जिह्वा/स्राव कुंजी',
      pa: '12 ਰਸਾਇਣਕ ਸੂਤਰ ਅਤੇ ਜੀਭ/ਸ੍ਰਾਵ ਕੁੰਜੀ',
    },
    sourceLabel: 'Quick Reference Formula Sheet (Cross-Verified)',
    verifiedFacts: [
      {
        en: 'Verifies chemical identities for all 12 inorganic salts alongside primary tongue coatings and discharge textures.',
        hi: 'सभी 12 अकार्बनिक लवणों के रासायनिक सूत्र तथा मुख्य जीभ परत व स्राव लक्षणों को सत्यापित करता है।',
        pa: 'ਸਾਰੇ 12 ਅਕਾਰਬਨਿਕ ਲੂਣਾਂ ਦੇ ਰਸਾਇਣਕ ਸੂਤਰ ਅਤੇ ਮੁੱਖ ਜੀਭ ਪਰਤ ਤੇ ਸ੍ਰਾਵ ਲੱਛਣਾਂ ਦੀ ਪੁਸ਼ਟੀ ਕਰਦਾ ਹੈ।',
      },
      {
        en: 'Source typo “FLOURIDE” corrected to “Fluoride” for Calcarea Fluorica (CaF2).',
        hi: 'स्रोत में “FLOURIDE” की वर्तनी त्रुटि को सुधारकर कैल्केरिया फ्लोरिका (CaF2) हेतु “Fluoride” किया गया।',
        pa: 'ਸਰੋਤ ਵਿੱਚ “FLOURIDE” ਦੀ ਗ਼ਲਤੀ ਨੂੰ ਸੁਧਾਰ ਕੇ ਕੈਲਕੇਰੀਆ ਫ਼ਲੋਰਿਕਾ (CaF2) ਲਈ “Fluoride” ਕੀਤਾ ਗਿਆ।',
      },
    ],
    linkedSaltIds: ['calc-fluor', 'calc-phos', 'calc-sulph', 'ferr-phos', 'kali-mur', 'kali-phos', 'kali-sulph', 'mag-phos', 'nat-mur', 'nat-phos', 'nat-sulph', 'silicea'],
    status: 'verified',
  },
  {
    chartId: 'audit_carey_1932',
    topic: {
      en: 'Zodiac Color Spectrum & Kali Mur Chemical Safety (1932)',
      hi: 'राशि रंग-स्पेक्ट्रम एवं काली म्यूर रासायनिक सुरक्षा (1932)',
      pa: 'ਰਾਸ਼ੀ ਰੰਗ-ਸਪੈਕਟ੍ਰਮ ਅਤੇ ਕਾਲੀ ਮਿਊਰ ਰਸਾਇਣਕ ਸੁਰੱਖਿਆ (1932)',
    },
    sourceLabel: 'Historical Zodiac & Salts Text (1932, esoteric context)',
    verifiedFacts: [
      {
        en: 'Preserves traditional 12-sign color-wavelength associations strictly as historical/holistic cultural context.',
        hi: '12 राशियों के पारंपरिक रंग-तरंगदैर्ध्य संबंधों को केवल ऐतिहासिक/समग्र सांस्कृतिक संदर्भ के रूप में सुरक्षित रखा गया है।',
        pa: '12 ਰਾਸ਼ੀਆਂ ਦੇ ਰਵਾਇਤੀ ਰੰਗ-ਤਰੰਗ ਲੰਬਾਈ ਸਬੰਧਾਂ ਨੂੰ ਸਿਰਫ਼ ਇਤਿਹਾਸਕ/ਸਭਿਆਚਾਰਕ ਸੰਦਰਭ ਵਜੋਂ ਰੱਖਿਆ ਗਿਆ ਹੈ।',
      },
      {
        en: 'CRITICAL SAFETY: Kali Muriaticum is potassium chloride (KCl) and must NEVER be confused with potassium chlorate (poison).',
        hi: 'अति महत्वपूर्ण सुरक्षा: काली म्यूरिएटिकम पोटैशियम क्लोराइड (KCl) है—इसे कभी भी विषैले पोटैशियम क्लोरेट से भ्रमित न करें।',
        pa: 'ਬਹੁਤ ਜ਼ਰੂਰੀ ਸੁਰੱਖਿਆ: ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ ਪੋਟਾਸ਼ੀਅਮ ਕਲੋਰਾਈਡ (KCl) ਹੈ—ਇਸਨੂੰ ਕਦੇ ਵੀ ਜ਼ਹਿਰੀਲੇ ਪੋਟਾਸ਼ੀਅਮ ਕਲੋਰੇਟ ਨਾਲ ਨਾ ਮਿਲਾਓ।',
      },
    ],
    linkedSaltIds: ['kali-mur', 'kali-phos', 'nat-sulph', 'calc-fluor', 'mag-phos', 'kali-sulph', 'nat-phos', 'calc-sulph', 'silicea', 'calc-phos', 'nat-mur', 'ferr-phos'],
    status: 'verified',
  },
  {
    chartId: 'audit_dimri_kush_2020',
    topic: {
      en: 'Astrological Biochemistry Review — Pisces Error Corrected',
      hi: 'ज्योतिषीय जैव-रसायन समीक्षा — मीन राशि त्रुटि सुधारी गई',
      pa: 'ਜੋਤਿਸ਼ ਜੈਵ-ਰਸਾਇਣ ਸਮੀਖਿਆ — ਮੀਨ ਰਾਸ਼ੀ ਗ਼ਲਤੀ ਸੁਧਾਰੀ ਗਈ',
    },
    sourceLabel: 'Modern Review Paper (2020, cross-verified & corrected)',
    verifiedFacts: [
      {
        en: 'CORRECTION: Source Table 1 erroneously listed “Ferrous sulphate” for Pisces; corrected to authentic tissue salt Ferrum phosphoricum (iron phosphate, FePO4).',
        hi: 'सुधार: स्रोत तालिका 1 में मीन राशि के लिए त्रुटिवश “Ferrous sulphate” लिखा था; इसे प्रामाणिक फेरम फ़ॉस्फ़ोरिकम (आयरन फ़ॉस्फ़ेट) से सुधारा गया।',
        pa: 'ਸੁਧਾਰ: ਸਰੋਤ ਸਾਰਣੀ 1 ਵਿੱਚ ਮੀਨ ਰਾਸ਼ੀ ਲਈ ਗ਼ਲਤੀ ਨਾਲ “Ferrous sulphate” ਲਿਖਿਆ ਸੀ; ਇਸਨੂੰ ਸਹੀ ਫ਼ੇਰਮ ਫ਼ਾਸਫ਼ੋਰਿਕਮ (ਆਇਰਨ ਫ਼ਾਸਫ਼ੇਟ) ਨਾਲ ਸੁਧਾਰਿਆ ਗਿਆ।',
      },
      {
        en: 'Traditional vitamin-to-planet mappings are retained solely as non-medical esoteric reading notes.',
        hi: 'पारंपरिक विटामिन-ग्रह संबंध केवल गैर-चिकित्सीय ऐतिहासिक पठन टिप्पणी के रूप में रखे गए हैं।',
        pa: 'ਰਵਾਇਤੀ ਵਿਟਾਮਿਨ-ਗ੍ਰਹਿ ਸਬੰਧ ਸਿਰਫ਼ ਗ਼ੈਰ-ਚਿਕਿਤਸਕ ਇਤਿਹਾਸਕ ਜਾਣਕਾਰੀ ਵਜੋਂ ਰੱਖੇ ਗਏ ਹਨ।',
      },
    ],
    linkedSaltIds: ['ferr-phos'],
    status: 'verified',
  },
  {
    chartId: 'audit_rejected_mcq_200',
    topic: {
      en: 'Rejected Defective 200-MCQ Booklet Audit',
      hi: 'अस्वीकृत त्रुटिपूर्ण 200-MCQ पुस्तिका ऑडिट',
      pa: 'ਰੱਦ ਕੀਤੀ ਗਈ ਗ਼ਲਤ 200-MCQ ਪੁਸਤਿਕਾ ਆਡਿਟ',
    },
    sourceLabel: 'Rejected Quiz File (100% excluded)',
    verifiedFacts: [
      {
        en: 'AUDIT FAILURE: The attached 200-MCQ booklet cycled blindly through the 12 salts in repeating order, causing dangerous mis-keying (e.g., cramp pain → Nat Mur, acid burning → Calc Phos, weak bones → Calc Sulph, nerve fatigue → Kali Mur).',
        hi: 'ऑडिट विफलता: संलग्न 200-MCQ पुस्तिका में उत्तर 12 लवणों के चक्रीय क्रम में गलत रूप से दोहराए गए थे (जैसे ऐंठन → नैट म्यूर, अम्ल जलन → कैल्क फ़ॉस, कमज़ोर हड्डियाँ → कैल्क सल्फ़, नस थकान → काली म्यूर)।',
        pa: 'ਆਡਿਟ ਅਸਫ਼ਲਤਾ: ਨੱਥੀ 200-MCQ ਪੁਸਤਿਕਾ ਦੇ ਉੱਤਰ 12 ਲੂਣਾਂ ਦੇ ਗ਼ਲਤ ਚੱਕਰੀ ਕ੍ਰਮ ਵਿੱਚ ਦੁਹਰਾਏ ਗਏ ਸਨ (ਜਿਵੇਂ ਖਿੱਚ → ਨੈਟ ਮਿਊਰ, ਐਸਿਡ ਜਲਣ → ਕੈਲਕ ਫ਼ਾਸ, ਕਮਜ਼ੋਰ ਹੱਡੀਆਂ → ਕੈਲਕ ਸਲਫ਼)।',
      },
      {
        en: 'Excluded 100% and replaced with 20 independently cross-verified trilingual practice questions.',
        hi: 'इसे 100% हटाकर 20 स्वतंत्र रूप से सत्यापित त्रिभाषी अभ्यास प्रश्नों से प्रतिस्थापित किया गया है।',
        pa: 'ਇਸਨੂੰ 100% ਹਟਾ ਕੇ 20 ਸੁਤੰਤਰ ਤੌਰ ’ਤੇ ਪ੍ਰਮਾਣਿਤ ਤਿੰਨ-ਭਾਸ਼ਾਈ ਅਭਿਆਸ ਸਵਾਲਾਂ ਨਾਲ ਬਦਲ ਦਿੱਤਾ ਗਿਆ ਹੈ।',
      },
    ],
    linkedSaltIds: [],
    status: 'verified',
  },
  {
    chartId: 'batch_webp_charts',
    topic: {
      en: 'Custom 30–40 Private .webp Charts (Ready to Import)',
      hi: 'आपके निजी ३०–४० .webp चार्ट (आयात हेतु तैयार)',
      pa: 'ਤੁਹਾਡੇ ਨਿੱਜੀ 30–40 .webp ਚਾਰਟ (ਆਯਾਤ ਲਈ ਤਿਆਰ)',
    },
    sourceLabel: 'Attach in batches — zero raw images published',
    verifiedFacts: [
      {
        en: 'No raw .webp chart files were found inside the repository yet. Attach your charts in chat batches (e.g. 5–8 images per turn) so exact chart text can be extracted privately into structured data with zero image exposure.',
        hi: 'रिपॉजिटरी में अभी कोई .webp चार्ट फाइल मौजूद नहीं है। आप अपने चार्ट ५–८ के बैच में अटैच करें—हम केवल शुद्ध तथ्य निकालकर डेटा में जोड़ देंगे, कोई भी मूल इमेज सार्वजनिक नहीं होगी।',
        pa: 'ਰਿਪੋਜ਼ਿਟਰੀ ਵਿੱਚ ਹਾਲੇ ਕੋਈ .webp ਚਾਰਟ ਫਾਈਲ ਨਹੀਂ ਮਿਲੀ। ਚਾਰਟ 5–8 ਦੇ ਬੈਚ ਵਿੱਚ ਭੇਜੋ—ਅਸੀਂ ਸਿਰਫ਼ ਤੱਥ ਡਾਟਾ ਵਿੱਚ ਜੋੜਾਂਗੇ, ਕੋਈ ਫੋਟੋ ਪਬਲਿਕ ਨਹੀਂ ਹੋਵੇਗੀ।',
      },
    ],
    linkedSaltIds: [],
    status: 'awaiting_chart_batch',
  },
];
