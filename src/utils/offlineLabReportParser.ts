import { LocalizedString } from '../types';

export type BiomarkerStatus = 'low' | 'normal' | 'high' | 'unknown';

export interface ParsedBiomarkerFinding {
  id: string;
  markerName: LocalizedString;
  detectedValue: string;
  unit: string;
  referenceRange: string;
  status: BiomarkerStatus;
  explanation: LocalizedString;
  supportiveSaltIds: string[];
  bioCombinations: string[];
  lifestyleTip: LocalizedString;
}

export interface LabReportAnalysisResult {
  engine: 'offline' | 'ai';
  analyzedAt: string;
  findings: ParsedBiomarkerFinding[];
  summary: LocalizedString;
  supportiveSalts: Array<{ saltId: string; reason: LocalizedString }>;
  bioCombinations: string[];
  redFlagDetected: boolean;
  disclaimer: LocalizedString;
}

interface BiomarkerRule {
  id: string;
  label: LocalizedString;
  regex: RegExp;
  unit: string;
  refText: string;
  lowThreshold?: number;
  highThreshold?: number;
  lowExplain: LocalizedString;
  highExplain: LocalizedString;
  normalExplain: LocalizedString;
  lowSalts: string[];
  highSalts: string[];
  lowBCs: string[];
  highBCs: string[];
  lowTip: LocalizedString;
  highTip: LocalizedString;
}

const BIOMARKER_RULES: BiomarkerRule[] = [
  {
    id: 'hemoglobin',
    label: { en: 'Hemoglobin (Hb)', hi: 'हीमोग्लोबिन (Hb)', pa: 'ਹੀਮੋਗਲੋਬਿਨ (Hb)' },
    regex: /\b(?:hemoglobin|haemoglobin|hgb|hb)\b[^\d\n]{0,20}(\d{1,2}(?:\.\d{1,2})?)/i,
    unit: 'g/dL',
    refText: '12.0 – 16.5 g/dL',
    lowThreshold: 12.0,
    highThreshold: 17.5,
    lowExplain: {
      en: 'Lower hemoglobin suggests reduced oxygen-carrying capacity (possible anemia/fatigue). Evaluate cause with your doctor.',
      hi: 'कम हीमोग्लोबिन खून में ऑक्सीजन वहन क्षमता की कमी (एनीमिया/थकान) का संकेत देता है। डॉक्टर से कारण जानें।',
      pa: 'ਘੱਟ ਹੀਮੋਗਲੋਬਿਨ ਖੂਨ ਵਿੱਚ ਆਕਸੀਜਨ ਦੀ ਕਮੀ/ਕਮਜ਼ੋਰੀ ਦਾ ਸੰਕੇਤ ਹੈ। ਡਾਕਟਰ ਨਾਲ ਜਾਂਚ ਕਰਵਾਓ।',
    },
    highExplain: {
      en: 'Elevated hemoglobin can relate to dehydration or other conditions. Review with your physician.',
      hi: 'बढ़ा हुआ हीमोग्लोबिन पानी की कमी या अन्य कारणों से हो सकता है। डॉक्टर को दिखाएं।',
      pa: 'ਵਧਿਆ ਹੀਮੋਗਲੋਬਿਨ ਪਾਣੀ ਦੀ ਕਮੀ ਜਾਂ ਹੋਰ ਕਾਰਨਾਂ ਕਰਕੇ ਹੋ ਸਕਦਾ ਹੈ। ਡਾਕਟਰ ਨੂੰ ਦਿਖਾਓ।',
    },
    normalExplain: {
      en: 'Within typical adult reference range.',
      hi: 'सामान्य वयस्क सीमा के भीतर है।',
      pa: 'ਆਮ ਵਧੀਆ ਸੀਮਾ ਦੇ ਅੰਦਰ ਹੈ।',
    },
    lowSalts: ['ferr-phos', 'calc-phos'],
    highSalts: ['nat-mur'],
    lowBCs: ['BC-1'],
    highBCs: [],
    lowTip: {
      en: 'Iron-rich foods (dates, spinach, lentils) paired with Vitamin C; avoid tea immediately after meals.',
      hi: 'पालक, खजूर, दाल व विटामिन-सी युक्त आहार लें; भोजन के तुरंत बाद चाय न पिएं।',
      pa: 'ਪਾਲਕ, ਖਜੂਰ, ਦਾਲਾਂ ਤੇ ਵਿਟਾਮਿਨ-ਸੀ ਲਓ; ਖਾਣੇ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਚਾਹ ਨਾ ਪੀਓ।',
    },
    highTip: {
      en: 'Maintain steady daily hydration and follow doctor guidance.',
      hi: 'दिन भर पर्याप्त स्वच्छ जल पिएं और चिकित्सक से परामर्श करें।',
      pa: 'ਦਿਨ ਭਰ ਲੋੜੀਂਦਾ ਪਾਣੀ ਪੀਓ ਅਤੇ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।',
    },
  },
  {
    id: 'wbc',
    label: { en: 'WBC / Total Leucocyte Count', hi: 'WBC (श्वेत रक्त कणिकाएं)', pa: 'WBC (ਚਿੱਟੇ ਖੂਨ ਸੈੱਲ)' },
    regex: /\b(?:wbc|tlc|total\s+leucocyte|white\s+blood)\b[^\d\n]{0,20}(\d{3,6}|\d{1,2}\.\d)/i,
    unit: '/µL',
    refText: '4,000 – 11,000 /µL',
    lowThreshold: 4000,
    highThreshold: 11000,
    lowExplain: {
      en: 'Low WBC may indicate lower immune defense or viral recovery. Consult your doctor.',
      hi: 'कम WBC रोग-प्रतिरोधक क्षमता की कमी या वायरल प्रभाव दर्शा सकता है। डॉक्टर से मिलें।',
      pa: 'ਘੱਟ WBC ਇਮਿਊਨਿਟੀ ਕਮੀ ਜਾਂ ਵਾਇਰਲ ਅਸਰ ਦਰਸਾ ਸਕਦਾ ਹੈ। ਡਾਕਟਰ ਨੂੰ ਮਿਲੋ।',
    },
    highExplain: {
      en: 'High WBC frequently points to infection or inflammation. Never ignore fever/pain—see a doctor.',
      hi: 'बढ़ा हुआ WBC प्रायः संक्रमण या सूजन का संकेत होता है। डॉक्टर से तुरंत जांच कराएं।',
      pa: 'ਵਧਿਆ WBC ਇਨਫੈਕਸ਼ਨ ਜਾਂ ਸੋਜ ਦਾ ਸੰਕੇਤ ਹੋ ਸਕਦਾ ਹੈ। ਡਾਕਟਰ ਨਾਲ ਜਾਂਚ ਕਰਵਾਓ।',
    },
    normalExplain: {
      en: 'Within typical adult reference range.',
      hi: 'सामान्य सीमा के भीतर है।',
      pa: 'ਆਮ ਸੀਮਾ ਦੇ ਅੰਦਰ ਹੈ।',
    },
    lowSalts: ['kali-phos', 'calc-phos'],
    highSalts: ['ferr-phos', 'kali-mur'],
    lowBCs: ['BC-28'],
    highBCs: ['BC-11'],
    lowTip: {
      en: 'Prioritize rest, warm cooked nutritious meals, and physician follow-up.',
      hi: 'विश्राम, ताजा पौष्टिक आहार और डॉक्टर की सलाह का पालन करें।',
      pa: 'ਆਰਾਮ, ਤਾਜ਼ਾ ਪੌਸ਼ਟਿਕ ਖੁਰਾਕ ਅਤੇ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।',
    },
    highTip: {
      en: 'Seek prompt medical evaluation to rule out bacterial or acute infection.',
      hi: 'संक्रमण के सटीक उपचार हेतु डॉक्टर से परामर्श अवश्य लें।',
      pa: 'ਇਨਫੈਕਸ਼ਨ ਦੇ ਸਹੀ ਇਲਾਜ ਲਈ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।',
    },
  },
  {
    id: 'platelets',
    label: { en: 'Platelet Count', hi: 'प्लेटलेट काउंट', pa: 'ਪਲੇਟਲੈਟ ਕਾਊਂਟ' },
    regex: /\b(?:platelet|platelets|plt)\b[^\d\n]{0,20}(\d{2,3}(?:,\d{3})?|\d\.\d{1,2})/i,
    unit: 'cells/µL',
    refText: '150,000 – 450,000',
    lowThreshold: 150000,
    highThreshold: 450000,
    lowExplain: {
      en: 'Low platelets carry bleeding risk and require urgent physician monitoring—especially with fever.',
      hi: 'कम प्लेटलेट्स में रक्तस्राव का जोखिम रहता है—विशेषकर बुखार होने पर तुरंत डॉक्टर की निगरानी आवश्यक है।',
      pa: 'ਘੱਟ ਪਲੇਟਲੈਟਸ ਵਿੱਚ ਖੂਨ ਵਗਣ ਦਾ ਖਤਰਾ ਹੋ ਸਕਦਾ ਹੈ—ਡਾਕਟਰ ਦੀ ਤੁਰੰਤ ਨਿਗਰਾਨੀ ਜ਼ਰੂਰੀ ਹੈ।',
    },
    highExplain: {
      en: 'Elevated platelets can occur with inflammation or iron deficiency. Review with your doctor.',
      hi: 'बढ़े प्लेटलेट्स सूजन या आयरन कमी में दिख सकते हैं। डॉक्टर से जांच कराएं।',
      pa: 'ਵਧੇ ਪਲੇਟਲੈਟਸ ਸੋਜ ਜਾਂ ਆਇਰਨ ਕਮੀ ਕਾਰਨ ਹੋ ਸਕਦੇ ਹਨ। ਡਾਕਟਰ ਨੂੰ ਦਿਖਾਓ।',
    },
    normalExplain: {
      en: 'Within typical reference range.',
      hi: 'सामान्य सीमा के भीतर है।',
      pa: 'ਆਮ ਸੀਮਾ ਦੇ ਅੰਦਰ ਹੈ।',
    },
    lowSalts: ['ferr-phos', 'kali-phos'],
    highSalts: ['ferr-phos'],
    lowBCs: ['BC-28'],
    highBCs: [],
    lowTip: {
      en: 'Hydrate well and strictly follow hospital/physician monitoring.',
      hi: 'अच्छी तरह तरल पदार्थ लें और चिकित्सक की निगरानी का कड़ाई से पालन करें।',
      pa: 'ਲੋੜੀਂਦਾ ਤਰਲ ਲਓ ਅਤੇ ਡਾਕਟਰ ਦੀ ਨਿਗਰਾਨੀ ਵਿੱਚ ਰਹੋ।',
    },
    highTip: {
      en: 'Consult your physician for follow-up blood count evaluation.',
      hi: 'पुनः जांच हेतु अपने चिकित्सक से सलाह लें।',
      pa: 'ਦੁਬਾਰਾ ਜਾਂਚ ਲਈ ਆਪਣੇ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।',
    },
  },
  {
    id: 'glucose_fasting',
    label: { en: 'Fasting Blood Glucose', hi: 'फास्टिंग ब्लड शुगर', pa: 'ਖਾਲੀ ਪੇਟ ਸ਼ੂਗਰ (FBS)' },
    regex: /\b(?:fasting\s*(?:blood\s*)?(?:sugar|glucose)|fbs)\b[^\d\n]{0,20}(\d{2,3}(?:\.\d)?)/i,
    unit: 'mg/dL',
    refText: '70 – 99 mg/dL',
    lowThreshold: 70,
    highThreshold: 100,
    lowExplain: {
      en: 'Low blood sugar can cause dizziness/sweating. Eat a safe glucose source and inform your doctor.',
      hi: 'कम ब्लड शुगर से चक्कर/पसीना आ सकता है। तुरंत चिकित्सक से संपर्क करें।',
      pa: 'ਘੱਟ ਸ਼ੂਗਰ ਨਾਲ ਚੱਕਰ/ਪਸੀਨਾ ਆ ਸਕਦਾ ਹੈ। ਤੁਰੰਤ ਡਾਕਟਰ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।',
    },
    highExplain: {
      en: 'Above optimal fasting glucose (prediabetes/diabetes range). Follow prescribed medical care.',
      hi: 'बढ़ी हुई फास्टिंग शुगर—डॉक्टर की निर्धारित दवा व आहार परामर्श का पालन अवश्य करें।',
      pa: 'ਵਧੀ ਹੋਈ ਸ਼ੂਗਰ—ਡਾਕਟਰ ਦੀ ਦਵਾਈ ਤੇ ਖੁਰਾਕ ਨਿਯਮਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ।',
    },
    normalExplain: {
      en: 'Within normal fasting range.',
      hi: 'सामान्य फास्टिंग सीमा के भीतर है।',
      pa: 'ਆਮ ਸੀਮਾ ਦੇ ਅੰਦਰ ਹੈ।',
    },
    lowSalts: ['kali-phos'],
    highSalts: ['nat-sulph', 'nat-phos', 'kali-phos'],
    lowBCs: [],
    highBCs: ['BC-7'],
    lowTip: {
      en: 'Maintain regular balanced meal intervals.',
      hi: 'समय पर संतुलित भोजन लें।',
      pa: 'ਸਮੇਂ ਸਿਰ ਸੰਤੁਲਿਤ ਭੋਜਨ ਲਓ।',
    },
    highTip: {
      en: 'Daily 30-min walking, high-fiber veggies, low refined sugar; never stop prescribed diabetes meds.',
      hi: 'प्रतिदिन ३० मिनट पैदल चलना, रेशेदार सब्जियां व कम चीनी; शुगर की दवा कभी बंद न करें।',
      pa: 'ਰੋਜ਼ਾਨਾ 30 ਮਿੰਟ ਸੈਰ, ਫਾਈਬਰ ਵਾਲਾ ਭੋਜਨ ਤੇ ਘੱਟ ਮਿੱਠਾ; ਡਾਕਟਰ ਦੀ ਦਵਾਈ ਨਾ ਰੋਕੋ।',
    },
  },
  {
    id: 'hba1c',
    label: { en: 'HbA1c (3-Month Sugar)', hi: 'HbA1c (३ माह का औसत शुगर)', pa: 'HbA1c (3 ਮਹੀਨੇ ਦੀ ਸ਼ੂਗਰ)' },
    regex: /\bhba1c\b[^\d\n]{0,20}(\d{1,2}(?:\.\d{1,2})?)/i,
    unit: '%',
    refText: '< 5.7 %',
    highThreshold: 5.7,
    lowExplain: { en: '', hi: '', pa: '' },
    highExplain: {
      en: 'HbA1c of 5.7%+ signals elevated 3-month glucose average. Review treatment plan with your doctor.',
      hi: '५.७% से अधिक HbA1c पिछले ३ माह में बढ़े औसत शुगर स्तर को दर्शाता है। डॉक्टर से मिलें।',
      pa: '5.7% ਤੋਂ ਵੱਧ HbA1c ਪਿਛਲੇ 3 ਮਹੀਨਿਆਂ ਦੀ ਵਧੀ ਔਸਤ ਸ਼ੂਗਰ ਦੱਸਦਾ ਹੈ।',
    },
    normalExplain: {
      en: 'Within normal long-term glucose range.',
      hi: 'सामान्य सीमा के भीतर है।',
      pa: 'ਆਮ ਸੀਮਾ ਦੇ ਅੰਦਰ ਹੈ।',
    },
    lowSalts: [],
    highSalts: ['nat-sulph', 'nat-phos', 'kali-phos'],
    lowBCs: [],
    highBCs: ['BC-7'],
    lowTip: { en: '', hi: '', pa: '' },
    highTip: {
      en: 'Consistent meal timing, fiber intake, stress relief, and doctor-guided medication.',
      hi: 'नियमित भोजन, फाइबर, तनाव नियंत्रण व डॉक्टर के निर्देशों का पालन करें।',
      pa: 'ਨਿਯਮਤ ਖੁਰਾਕ, ਫਾਈਬਰ, ਤਣਾਅ ਘਟਾਉਣਾ ਅਤੇ ਡਾਕਟਰ ਦੀ ਸਲਾਹ।',
    },
  },
  {
    id: 'uric_acid',
    label: { en: 'Uric Acid', hi: 'यूरिक एसिड', pa: 'ਯੂਰਿਕ ਐਸਿਡ' },
    regex: /\buric\s*acid\b[^\d\n]{0,20}(\d{1,2}(?:\.\d{1,2})?)/i,
    unit: 'mg/dL',
    refText: '3.5 – 7.0 mg/dL',
    lowThreshold: 2.5,
    highThreshold: 7.0,
    lowExplain: { en: 'Slightly low; usually benign unless advised otherwise.', hi: 'हल्का कम है; आमतौर पर सामान्य होता है।', pa: 'ਹਲਕਾ ਘੱਟ ਹੈ; ਆਮ ਤੌਰ ਤੇ ਚਿੰਤਾ ਦੀ ਗੱਲ ਨਹੀਂ।' },
    highExplain: {
      en: 'Elevated uric acid can trigger joint pain/gout and kidney stones. Supports classic Natrum Phos study.',
      hi: 'बढ़ा यूरिक एसिड जोड़ों में दर्द/गाउट कर सकता है। यह पारंपरिक रूप से नैट्रम फॉस अध्ययन से जुड़ा है।',
      pa: 'ਵਧਿਆ ਯੂਰਿਕ ਐਸਿਡ ਜੋੜਾਂ ਦੇ ਦਰਦ/ਗਠੀਏ ਦਾ ਕਾਰਨ ਬਣ ਸਕਦਾ ਹੈ (ਨੈਟਰਮ ਫ਼ਾਸ ਸਹਾਇਕ)।',
    },
    normalExplain: {
      en: 'Within typical reference range.',
      hi: 'सामान्य सीमा के भीतर है।',
      pa: 'ਆਮ ਸੀਮਾ ਦੇ ਅੰਦਰ ਹੈ।',
    },
    lowSalts: [],
    highSalts: ['nat-phos', 'nat-sulph', 'calc-fluor'],
    lowBCs: [],
    highBCs: ['BC-19', 'BC-25'],
    lowTip: { en: 'Maintain balanced nutrition.', hi: 'संतुलित आहार बनाए रखें।', pa: 'ਸੰਤੁਲਿਤ ਖੁਰਾਕ ਲਓ।' },
    highTip: {
      en: 'Drink plenty of water; limit purine-rich foods (red meat, organ meats, beer, excess pulses at night).',
      hi: 'पर्याप्त पानी पिएं; रात में भारी दालें, रेड मीट व अत्यधिक तली चीजें सीमित करें।',
      pa: 'ਵੱਧ ਪਾਣੀ ਪੀਓ; ਰਾਤ ਨੂੰ ਭਾਰੀ ਦਾਲਾਂ, ਰੈੱਡ ਮੀਟ ਤੇ ਤਲਿਆ ਖਾਣਾ ਘਟਾਓ।',
    },
  },
  {
    id: 'calcium',
    label: { en: 'Serum Calcium', hi: 'कैल्शियम (Serum Calcium)', pa: 'ਕੈਲਸ਼ੀਅਮ' },
    regex: /\bcalcium\b[^\d\n]{0,20}(\d{1,2}(?:\.\d{1,2})?)/i,
    unit: 'mg/dL',
    refText: '8.5 – 10.5 mg/dL',
    lowThreshold: 8.5,
    highThreshold: 10.5,
    lowExplain: {
      en: 'Low calcium relates to bone density, cramps, or Vitamin D deficiency. Consult your physician.',
      hi: 'कम कैल्शियम हड्डी कमजोरी, मांसपेशी ऐंठन या विटामिन-डी कमी से जुड़ सकता है।',
      pa: 'ਘੱਟ ਕੈਲਸ਼ੀਅਮ ਹੱਡੀਆਂ ਦੀ ਕਮਜ਼ੋਰੀ ਜਾਂ ਮਾਸਪੇਸ਼ੀਆਂ ਦੀ ਖਿੱਚ ਨਾਲ ਜੁੜਿਆ ਹੋ ਸਕਦਾ ਹੈ।',
    },
    highExplain: {
      en: 'High serum calcium requires physician evaluation for parathyroid/hydration balance.',
      hi: 'बढ़े कैल्शियम की डॉक्टर से जांच अवश्य करवाएं।',
      pa: 'ਵਧੇ ਕੈਲਸ਼ੀਅਮ ਲਈ ਡਾਕਟਰ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।',
    },
    normalExplain: { en: 'Within typical range.', hi: 'सामान्य सीमा में है।', pa: 'ਆਮ ਸੀਮਾ ਵਿੱਚ ਹੈ।' },
    lowSalts: ['calc-phos', 'calc-fluor', 'mag-phos'],
    highSalts: ['nat-mur'],
    lowBCs: ['BC-19', 'BC-21'],
    highBCs: [],
    lowTip: {
      en: 'Morning sunlight, sesame seeds, ragi, leafy greens, and doctor-advised calcium/Vit D.',
      hi: 'सुबह की धूप, तिल, रागी, हरी सब्जियां व चिकित्सक द्वारा सुझाए सप्लीमेंट।',
      pa: 'ਸਵੇਰ ਦੀ ਧੁੱਪ, ਤਿਲ, ਰਾਗੀ, ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ ਤੇ ਡਾਕਟਰੀ ਸਲਾਹ।',
    },
    highTip: {
      en: 'Hydrate well and avoid unprescribed calcium pills.',
      hi: 'पर्याप्त जल पिएं और बिना सलाह कैल्शियम गोली न लें।',
      pa: 'ਪਾਣੀ ਪੀਓ ਤੇ ਬਿਨਾਂ ਸਲਾਹ ਕੈਲਸ਼ੀਅਮ ਗੋਲੀ ਨਾ ਲਓ।',
    },
  },
  {
    id: 'vitamin_d',
    label: { en: 'Vitamin D (25-OH)', hi: 'विटामिन-D (25-OH)', pa: 'ਵਿਟਾਮਿਨ-D' },
    regex: /\b(?:vitamin\s*d|vit\.?\s*d|25[- ]?oh)\b[^\d\n]{0,22}(\d{1,3}(?:\.\d{1,2})?)/i,
    unit: 'ng/mL',
    refText: '30 – 100 ng/mL',
    lowThreshold: 30,
    highThreshold: 100,
    lowExplain: {
      en: 'Low Vitamin D is linked to fatigue, bone aches, and low immunity. Discuss supplementation with your doctor.',
      hi: 'कम विटामिन-डी थकान, हड्डी दर्द व कमज़ोर इम्युनिटी से जुड़ा है। डॉक्टर से सप्लीमेंट की सलाह लें।',
      pa: 'ਘੱਟ ਵਿਟਾਮਿਨ-ਡੀ ਥਕਾਵਟ, ਹੱਡੀਆਂ ਦੇ ਦਰਦ ਤੇ ਘੱਟ ਇਮਿਊਨਿਟੀ ਨਾਲ ਜੁੜਿਆ ਹੈ।',
    },
    highExplain: {
      en: 'High Vitamin D can raise calcium—pause supplements only under doctor guidance.',
      hi: 'अधिक विटामिन-डी से कैल्शियम बढ़ सकता है—डॉक्टर से पूछकर डोज़ समायोजित करें।',
      pa: 'ਵੱਧ ਵਿਟਾਮਿਨ-ਡੀ ਲਈ ਡਾਕਟਰ ਨਾਲ ਸਲਾਹ ਕਰਕੇ ਡੋਜ਼ ਸੈੱਟ ਕਰੋ।',
    },
    normalExplain: { en: 'Sufficient Vitamin D status.', hi: 'पर्याप्त स्तर है।', pa: 'ਕਾਫ਼ੀ ਮਾਤਰਾ ਹੈ।' },
    lowSalts: ['calc-phos', 'mag-phos'],
    highSalts: [],
    lowBCs: ['BC-28', 'BC-19'],
    highBCs: [],
    lowTip: {
      en: '15–20 min safe morning sunlight and physician-guided Vitamin D3.',
      hi: 'प्रतिदिन १५–२० मिनट सुबह की हल्की धूप और चिकित्सक के निर्देशानुसार विटामिन-D3।',
      pa: 'ਰੋਜ਼ਾਨਾ 15-20 ਮਿੰਟ ਸਵੇਰ ਦੀ ਧੁੱਪ ਤੇ ਡਾਕਟਰ ਦੀ ਸਲਾਹ।',
    },
    highTip: { en: 'Review supplements with your doctor.', hi: 'डॉक्टर से सप्लीमेंट की समीक्षा करें।', pa: 'ਡਾਕਟਰ ਨਾਲ ਸਲਾਹ ਕਰੋ।' },
  },
  {
    id: 'vitamin_b12',
    label: { en: 'Vitamin B12', hi: 'विटामिन-B12', pa: 'ਵਿਟਾਮਿਨ-B12' },
    regex: /\b(?:vitamin\s*b[- ]?12|vit\.?\s*b12|b12|cobalamin)\b[^\d\n]{0,20}(\d{2,4}(?:\.\d)?)/i,
    unit: 'pg/mL',
    refText: '200 – 900 pg/mL',
    lowThreshold: 200,
    highThreshold: 950,
    lowExplain: {
      en: 'Low B12 can cause nerve tingling, brain fog, anemia, and fatigue. Medical B12 replacement may be needed.',
      hi: 'कम B12 से नसों में झुनझुनी, भूलना व थकान हो सकती है। डॉक्टर की सलाह से B12 पूरा करें।',
      pa: 'ਘੱਟ B12 ਨਾਲ ਨਸਾਂ ਚ ਝਰਨਾਹਟ, ਥਕਾਵਟ ਤੇ ਯਾਦਦਾਸ਼ਤ ਕਮੀ ਹੋ ਸਕਦੀ ਹੈ।',
    },
    highExplain: { en: 'Often high after supplements; confirm with your doctor.', hi: 'सप्लीमेंट लेने के बाद अधिक दिख सकता है।', pa: 'ਸਪਲੀਮੈਂਟ ਨਾਲ ਵੱਧ ਦਿਸ ਸਕਦਾ ਹੈ।' },
    normalExplain: { en: 'Within typical range.', hi: 'सामान्य सीमा में है।', pa: 'ਆਮ ਸੀਮਾ ਵਿੱਚ ਹੈ।' },
    lowSalts: ['kali-phos', 'calc-phos', 'ferr-phos'],
    highSalts: [],
    lowBCs: ['BC-16', 'BC-24'],
    highBCs: [],
    lowTip: {
      en: 'Include fermented/dairy/fortified foods and follow physician B12 therapy.',
      hi: 'दही/छाछ, फोर्टिफाइड आहार व डॉक्टर द्वारा निर्देशित B12 थेरेपी लें।',
      pa: 'ਦਹੀਂ, ਫੋਰਟੀਫਾਈਡ ਖੁਰਾਕ ਤੇ ਡਾਕਟਰੀ B12 ਸਲਾਹ ਲਓ।',
    },
    highTip: { en: 'Mention supplements at your next checkup.', hi: 'अगली जांच में सप्लीमेंट की जानकारी दें।', pa: 'ਡਾਕਟਰ ਨੂੰ ਸਪਲੀਮੈਂਟ ਬਾਰੇ ਦੱਸੋ।' },
  },
  {
    id: 'tsh',
    label: { en: 'Thyroid (TSH)', hi: 'थायरॉइड (TSH)', pa: 'ਥਾਇਰਾਇਡ (TSH)' },
    regex: /\btsh\b[^\d\n]{0,20}(\d{1,3}(?:\.\d{1,2})?)/i,
    unit: 'µIU/mL',
    refText: '0.4 – 4.5 µIU/mL',
    lowThreshold: 0.4,
    highThreshold: 4.5,
    lowExplain: {
      en: 'Low TSH may suggest overactive thyroid (hyperthyroid). Consult an endocrinologist/physician.',
      hi: 'कम TSH अधिक सक्रिय थायरॉइड का संकेत हो सकता है। डॉक्टर से मिलें।',
      pa: 'ਘੱਟ TSH ਵੱਧ ਸਰਗਰਮ ਥਾਇਰਾਇਡ ਦਾ ਸੰਕੇਤ ਹੋ ਸਕਦਾ ਹੈ।',
    },
    highExplain: {
      en: 'Elevated TSH often indicates underactive thyroid (hypothyroid). Never stop prescribed thyroxine.',
      hi: 'बढ़ा हुआ TSH अक्सर कम सक्रिय थायरॉइड दर्शाता है। डॉक्टर द्वारा दी गई थायरोक्सिन दवा न रोकें।',
      pa: 'ਵਧਿਆ TSH ਹੌਲੀ ਥਾਇਰਾਇਡ ਦਾ ਸੰਕੇਤ ਹੈ। ਡਾਕਟਰ ਦੀ ਦਵਾਈ ਕਦੇ ਨਾ ਰੋਕੋ।',
    },
    normalExplain: { en: 'Within typical thyroid range.', hi: 'सामान्य सीमा में है।', pa: 'ਆਮ ਸੀਮਾ ਵਿੱਚ ਹੈ।' },
    lowSalts: ['kali-phos', 'nat-mur'],
    highSalts: ['calc-phos', 'kali-mur', 'nat-mur'],
    lowBCs: ['BC-16'],
    highBCs: ['BC-28'],
    lowTip: { en: 'Stress reduction and regular thyroid follow-up.', hi: 'तनाव कम रखें व नियमित जांच कराएं।', pa: 'ਤਣਾਅ ਘਟਾਓ ਤੇ ਨਿਯਮਤ ਜਾਂਚ ਕਰਵਾਓ।' },
    highTip: { en: 'Take prescribed thyroid medicine consistently on an empty stomach.', hi: 'निर्धारित थायरॉइड दवा नियमित समय पर खाली पेट लें।', pa: 'ਡਾਕਟਰ ਦੀ ਦਵਾਈ ਰੋਜ਼ ਸਵੇਰੇ ਖਾਲੀ ਪੇਟ ਲਓ।' },
  },
  {
    id: 'cholesterol',
    label: { en: 'Total Cholesterol', hi: 'कुल कोलेस्ट्रॉल', pa: 'ਕੁੱਲ ਕੋਲੈਸਟ੍ਰੋਲ' },
    regex: /\btotal\s*cholesterol\b[^\d\n]{0,20}(\d{2,3})/i,
    unit: 'mg/dL',
    refText: '< 200 mg/dL',
    highThreshold: 200,
    lowExplain: { en: '', hi: '', pa: '' },
    highExplain: {
      en: 'Elevated cholesterol raises cardiovascular risk over time. Follow your doctor’s lipid plan.',
      hi: 'बढ़ा कोलेस्ट्रॉल हृदय स्वास्थ्य हेतु जोखिम बढ़ा सकता है। डॉक्टर की सलाह का पालन करें।',
      pa: 'ਵਧਿਆ ਕੋਲੈਸਟ੍ਰੋਲ ਦਿਲ ਦੀ ਸਿਹਤ ਲਈ ਖਤਰਾ ਵਧਾ ਸਕਦਾ ਹੈ। ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।',
    },
    normalExplain: { en: 'Desirable range.', hi: 'सामान्य अनुकूल सीमा।', pa: 'ਚੰਗੀ ਸੀਮਾ ਵਿੱਚ ਹੈ।' },
    lowSalts: [],
    highSalts: ['nat-phos', 'nat-sulph', 'calc-fluor'],
    lowBCs: [],
    highBCs: ['BC-25'],
    lowTip: { en: '', hi: '', pa: '' },
    highTip: {
      en: 'Oats, flaxseed, walnuts, daily brisk walk, and avoid trans/reheated fried oils.',
      hi: 'ओट्स, अलसी, अखरोट, पैदल सैर और बार-बार गर्म किए तले तेल से बचें।',
      pa: 'ਓਟਸ, ਅਲਸੀ, ਅਖਰੋਟ, ਸੈਰ ਅਤੇ ਤਲੇ ਤੇਲਾਂ ਤੋਂ ਪਰਹੇਜ਼।',
    },
  },
  {
    id: 'sgpt_alt',
    label: { en: 'Liver ALT / SGPT', hi: 'लिवर ALT / SGPT', pa: 'ਜਿਗਰ ALT / SGPT' },
    regex: /\b(?:sgpt|alt)\b[^\d\n]{0,20}(\d{1,3}(?:\.\d)?)/i,
    unit: 'U/L',
    refText: '7 – 56 U/L',
    highThreshold: 56,
    lowExplain: { en: '', hi: '', pa: '' },
    highExplain: {
      en: 'Elevated liver enzyme (fatty liver, infection, or medicines). Avoid alcohol and consult your physician.',
      hi: 'बढ़ा हुआ SGPT लिवर पर तनाव (फैटी लिवर, दवा या संक्रमण) दर्शा सकता है। डॉक्टर को दिखाएं।',
      pa: 'ਵਧਿਆ SGPT ਜਿਗਰ ਤੇ ਦਬਾਅ (ਫੈਟੀ ਲਿਵਰ ਜਾਂ ਇਨਫੈਕਸ਼ਨ) ਦਰਸਾ ਸਕਦਾ ਹੈ।',
    },
    normalExplain: { en: 'Within typical liver enzyme range.', hi: 'सामान्य सीमा में है।', pa: 'ਆਮ ਸੀਮਾ ਵਿੱਚ ਹੈ।' },
    lowSalts: [],
    highSalts: ['nat-sulph', 'kali-mur'],
    lowBCs: [],
    highBCs: ['BC-25'],
    lowTip: { en: '', hi: '', pa: '' },
    highTip: {
      en: 'Light home-cooked diet, avoid alcohol and unnecessary painkillers, stay hydrated.',
      hi: 'हल्का घर का भोजन, शराब व बिना सलाह दर्द-निवारक से बचें, पर्याप्त जल लें।',
      pa: 'ਹਲਕਾ ਘਰ ਦਾ ਖਾਣਾ, ਸ਼ਰਾਬ ਤੋਂ ਪਰਹੇਜ਼ ਅਤੇ ਡਾਕਟਰ ਦੀ ਸਲਾਹ।',
    },
  },
  {
    id: 'creatinine',
    label: { en: 'Serum Creatinine', hi: 'क्रिएटिनिन (Kidney)', pa: 'ਕ੍ਰੀਏਟੀਨਾਈਨ (Kidney)' },
    regex: /\bcreatinine\b[^\d\n]{0,20}(\d{1,2}(?:\.\d{1,2})?)/i,
    unit: 'mg/dL',
    refText: '0.6 – 1.3 mg/dL',
    lowThreshold: 0.5,
    highThreshold: 1.3,
    lowExplain: { en: 'Mildly low; often relates to lower muscle mass.', hi: 'हल्का कम; सामान्यतः कम मांसपेशी से जुड़ता है।', pa: 'ਹਲਕਾ ਘੱਟ; ਆਮ ਤੌਰ ਤੇ ਸਰੀਰਕ ਬਣਤਰ ਕਰਕੇ।' },
    highExplain: {
      en: 'Elevated creatinine needs prompt physician/nephrologist review—do not self-medicate.',
      hi: 'बढ़ा हुआ क्रिएटिनिन किडनी जांच का संकेत है—स्व-चिकित्सा न करें, तुरंत डॉक्टर से मिलें।',
      pa: 'ਵਧਿਆ ਕ੍ਰੀਏਟੀਨਾਈਨ ਕਿਡਨੀ ਜਾਂਚ ਦਾ ਸੰਕੇਤ ਹੈ—ਤੁਰੰਤ ਡਾਕਟਰ ਨੂੰ ਮਿਲੋ।',
    },
    normalExplain: { en: 'Within typical range.', hi: 'सामान्य सीमा में है।', pa: 'ਆਮ ਸੀਮਾ ਵਿੱਚ ਹੈ।' },
    lowSalts: [],
    highSalts: ['nat-sulph'],
    lowBCs: [],
    highBCs: [],
    lowTip: { en: 'Balanced protein and hydration.', hi: 'संतुलित आहार।', pa: 'ਸੰਤੁਲਿਤ ਖੁਰਾਕ।' },
    highTip: {
      en: 'Avoid NSAID painkillers and excess salt; follow physician fluid limits.',
      hi: 'बिना सलाह दर्द की गोलियां व अधिक नमक न लें; डॉक्टर द्वारा बताए जल नियम का पालन करें।',
      pa: 'ਬਿਨਾਂ ਸਲਾਹ ਦਰਦ ਦੀਆਂ ਗੋਲੀਆਂ ਤੇ ਵੱਧ ਨਮਕ ਤੋਂ ਬਚੋ।',
    },
  },
  {
    id: 'sgot_ast',
    label: { en: 'Liver AST / SGOT', hi: 'लिवर AST / SGOT', pa: 'ਜਿਗਰ AST / SGOT' },
    regex: /\b(?:sgot|ast)\b[^\d\n]{0,20}(\d{1,3}(?:\.\d)?)/i,
    unit: 'U/L',
    refText: '8 – 48 U/L',
    highThreshold: 48,
    lowExplain: { en: '', hi: '', pa: '' },
    highExplain: {
      en: 'Elevated AST/SGOT can indicate liver or muscle stress. Review with your doctor.',
      hi: 'बढ़ा हुआ SGOT लिवर या मांसपेशी तनाव दर्शा सकता है। डॉक्टर से जांच कराएं।',
      pa: 'ਵਧਿਆ SGOT ਜਿਗਰ ਜਾਂ ਮਾਸਪੇਸ਼ੀ ਦਬਾਅ ਦੱਸ ਸਕਦਾ ਹੈ।',
    },
    normalExplain: { en: 'Within typical range.', hi: 'सामान्य सीमा में है।', pa: 'ਆਮ ਸੀਮਾ ਵਿੱਚ ਹੈ।' },
    lowSalts: [],
    highSalts: ['nat-sulph', 'kali-mur'],
    lowBCs: [],
    highBCs: ['BC-25'],
    lowTip: { en: '', hi: '', pa: '' },
    highTip: {
      en: 'Avoid alcohol and oily meals; discuss medicines with your physician.',
      hi: 'शराब व तले भोजन से बचें और डॉक्टर से दवाओं की समीक्षा करें।',
      pa: 'ਸ਼ਰਾਬ ਤੇ ਤਲੇ ਖਾਣੇ ਤੋਂ ਬਚੋ।',
    },
  },
  {
    id: 'bilirubin',
    label: { en: 'Total Bilirubin', hi: 'कुल बिलिरुबिन (Jaundice)', pa: 'ਕੁੱਲ ਬਿਲੀਰੂਬਿਨ' },
    regex: /\bbilirubin\b[^\d\n]{0,22}(\d{1,2}(?:\.\d{1,2})?)/i,
    unit: 'mg/dL',
    refText: '0.1 – 1.2 mg/dL',
    highThreshold: 1.2,
    lowExplain: { en: '', hi: '', pa: '' },
    highExplain: {
      en: 'High bilirubin can signal jaundice or bile obstruction—requires prompt physician evaluation.',
      hi: 'बढ़ा बिलिरुबिन पीलिया या पित्त अवरोध दर्शा सकता है—तुरंत डॉक्टर को दिखाएं।',
      pa: 'ਵਧਿਆ ਬਿਲੀਰੂਬਿਨ ਪੀਲੀਏ ਦਾ ਸੰਕੇਤ ਹੋ ਸਕਦਾ ਹੈ—ਤੁਰੰਤ ਡਾਕਟਰ ਨੂੰ ਮਿਲੋ।',
    },
    normalExplain: { en: 'Within normal range.', hi: 'सामान्य सीमा में है।', pa: 'ਆਮ ਸੀਮਾ ਵਿੱਚ ਹੈ।' },
    lowSalts: [],
    highSalts: ['nat-sulph', 'nat-phos'],
    lowBCs: [],
    highBCs: ['BC-25'],
    lowTip: { en: '', hi: '', pa: '' },
    highTip: {
      en: 'Light boiled diet, adequate hydration, and strict physician care.',
      hi: 'हल्का सादा भोजन, पर्याप्त जल और चिकित्सक की देखरेख।',
      pa: 'ਹਲਕਾ ਸਾਦਾ ਖਾਣਾ ਤੇ ਡਾਕਟਰ ਦੀ ਸਲਾਹ।',
    },
  },
  {
    id: 'urea',
    label: { en: 'Blood Urea / BUN', hi: 'ब्लड यूरिया (Kidney)', pa: 'ਬਲੱਡ ਯੂਰੀਆ' },
    regex: /\b(?:blood\s*urea|urea|bun)\b[^\d\n]{0,20}(\d{1,3}(?:\.\d)?)/i,
    unit: 'mg/dL',
    refText: '15 – 45 mg/dL',
    highThreshold: 45,
    lowExplain: { en: '', hi: '', pa: '' },
    highExplain: {
      en: 'Elevated urea suggests dehydration or reduced kidney filtration. Consult your doctor promptly.',
      hi: 'बढ़ा यूरिया पानी की कमी या किडनी पर दबाव दर्शा सकता है। तुरंत डॉक्टर से मिलें।',
      pa: 'ਵਧਿਆ ਯੂਰੀਆ ਕਿਡਨੀ ਦਬਾਅ ਜਾਂ ਪਾਣੀ ਦੀ ਕਮੀ ਦੱਸ ਸਕਦਾ ਹੈ।',
    },
    normalExplain: { en: 'Within typical range.', hi: 'सामान्य सीमा में है।', pa: 'ਆਮ ਸੀਮਾ ਵਿੱਚ ਹੈ।' },
    lowSalts: [],
    highSalts: ['nat-sulph'],
    lowBCs: [],
    highBCs: [],
    lowTip: { en: '', hi: '', pa: '' },
    highTip: {
      en: 'Follow physician protein and fluid guidance carefully.',
      hi: 'चिकित्सक द्वारा बताए जल व प्रोटीन नियम का पालन करें।',
      pa: 'ਡਾਕਟਰ ਦੇ ਖੁਰਾਕ ਤੇ ਪਾਣੀ ਨਿਯਮ ਮੰਨੋ।',
    },
  },
  {
    id: 'ldl',
    label: { en: 'LDL Cholesterol', hi: 'LDL (खराब कोलेस्ट्रॉल)', pa: 'LDL ਕੋਲੈਸਟ੍ਰੋਲ' },
    regex: /\bldl\b[^\d\n]{0,20}(\d{2,3})/i,
    unit: 'mg/dL',
    refText: '< 100 mg/dL',
    highThreshold: 100,
    lowExplain: { en: '', hi: '', pa: '' },
    highExplain: {
      en: 'Above optimal LDL; discuss heart-protective diet and treatment with your doctor.',
      hi: 'बढ़ा LDL हृदय जोखिम बढ़ाता है—डॉक्टर से आहार व उपचार पर चर्चा करें।',
      pa: 'ਵਧਿਆ LDL ਦਿਲ ਲਈ ਜੋਖ਼ਮ ਵਧਾਉਂਦਾ ਹੈ।',
    },
    normalExplain: { en: 'Optimal range.', hi: 'अनुकूल सीमा।', pa: 'ਚੰਗੀ ਸੀਮਾ।' },
    lowSalts: [],
    highSalts: ['nat-phos', 'nat-sulph'],
    lowBCs: [],
    highBCs: ['BC-25'],
    lowTip: { en: '', hi: '', pa: '' },
    highTip: {
      en: 'Oats, walnuts, flaxseed, brisk daily walking; limit fried trans fats.',
      hi: 'ओट्स, अखरोट, अलसी व प्रतिदिन पैदल सैर; तला भोजन कम करें।',
      pa: 'ਓਟਸ, ਅਖਰੋਟ, ਅਲਸੀ ਤੇ ਰੋਜ਼ ਸੈਰ ਕਰੋ।',
    },
  },
  {
    id: 'hdl',
    label: { en: 'HDL Cholesterol', hi: 'HDL (अच्छा कोलेस्ट्रॉल)', pa: 'HDL ਕੋਲੈਸਟ੍ਰੋਲ' },
    regex: /\bhdl\b[^\d\n]{0,20}(\d{2,3})/i,
    unit: 'mg/dL',
    refText: '≥ 40 mg/dL',
    lowThreshold: 40,
    lowExplain: {
      en: 'Low HDL reduces cardiovascular protection. Regular aerobic activity helps raise it.',
      hi: 'कम HDL से हृदय सुरक्षा घटती है। नियमित व्यायाम लाभकारी है।',
      pa: 'ਘੱਟ HDL ਨਾਲ ਦਿਲ ਦੀ ਰੱਖਿਆ ਘਟਦੀ ਹੈ। ਰੋਜ਼ਾਨਾ ਕਸਰਤ ਕਰੋ।',
    },
    highExplain: { en: '', hi: '', pa: '' },
    normalExplain: { en: 'Healthy protective level.', hi: 'स्वस्थ सुरक्षात्मक स्तर।', pa: 'ਸਿਹਤਮੰਦ ਪੱਧਰ।' },
    lowSalts: ['nat-phos', 'calc-fluor'],
    highSalts: [],
    lowBCs: [],
    highBCs: [],
    lowTip: {
      en: 'Brisk walking, almonds, walnuts, and healthy home oils.',
      hi: 'तेज़ पैदल सैर, बादाम-अखरोट व संतुलित वसा।',
      pa: 'ਤੇਜ਼ ਸੈਰ ਤੇ ਬਦਾਮ-ਅਖਰੋਟ।',
    },
    highTip: { en: '', hi: '', pa: '' },
  },
  {
    id: 'triglycerides',
    label: { en: 'Triglycerides', hi: 'ट्राइग्लिसराइड्स', pa: 'ਟ੍ਰਾਈਗਲਿਸਰਾਈਡਸ' },
    regex: /\btriglycerides?\b[^\d\n]{0,20}(\d{2,4})/i,
    unit: 'mg/dL',
    refText: '< 150 mg/dL',
    highThreshold: 150,
    lowExplain: { en: '', hi: '', pa: '' },
    highExplain: {
      en: 'Elevated triglycerides often reflect excess sugars/refined carbs. Follow your doctor’s plan.',
      hi: 'बढ़े ट्राइग्लिसराइड्स अधिक मीठे/मैदे से जुड़ते हैं। डॉक्टर से सलाह लें।',
      pa: 'ਵਧੇ ਟ੍ਰਾਈਗਲਿਸਰਾਈਡਸ ਵੱਧ ਮਿੱਠੇ/ਮੈਦੇ ਨਾਲ ਜੁੜਦੇ ਹਨ।',
    },
    normalExplain: { en: 'Normal range.', hi: 'सामान्य सीमा।', pa: 'ਆਮ ਸੀਮਾ।' },
    lowSalts: [],
    highSalts: ['nat-phos', 'nat-sulph'],
    lowBCs: [],
    highBCs: ['BC-25'],
    lowTip: { en: '', hi: '', pa: '' },
    highTip: {
      en: 'Cut sugary drinks, refined snacks, and alcohol; walk daily.',
      hi: 'मीठे पेय, मैदा व शराब घटाएं और रोज़ सैर करें।',
      pa: 'ਮਿੱਠੇ ਡਰਿੰਕ ਤੇ ਤਲਿਆ ਘਟਾਓ।',
    },
  },
  {
    id: 'sodium',
    label: { en: 'Serum Sodium (Na+)', hi: 'सोडियम (Electrolyte Na+)', pa: 'ਸੋਡੀਅਮ (Na+)' },
    regex: /\b(?:serum\s*)?sodium\b[^\d\n]{0,20}(\d{3}(?:\.\d)?)/i,
    unit: 'mEq/L',
    refText: '135 – 145 mEq/L',
    lowThreshold: 135,
    highThreshold: 145,
    lowExplain: {
      en: 'Low sodium (hyponatremia) can cause confusion or dizziness—seek prompt medical review.',
      hi: 'कम सोडियम से चक्कर या भ्रम हो सकता है—तुरंत डॉक्टर को दिखाएं।',
      pa: 'ਘੱਟ ਸੋਡੀਅਮ ਨਾਲ ਚੱਕਰ/ਘਬਰਾਹਟ ਹੋ ਸਕਦੀ ਹੈ—ਤੁਰੰਤ ਡਾਕਟਰ ਨੂੰ ਮਿਲੋ।',
    },
    highExplain: {
      en: 'High sodium suggests dehydration or fluid imbalance—review with physician.',
      hi: 'बढ़ा सोडियम पानी की कमी दर्शाता है—डॉक्टर से मिलें।',
      pa: 'ਵਧਿਆ ਸੋਡੀਅਮ ਪਾਣੀ ਦੀ ਕਮੀ ਦੱਸਦਾ ਹੈ।',
    },
    normalExplain: { en: 'Balanced electrolyte level.', hi: 'संतुलित इलेक्ट्रोलाइट स्तर।', pa: 'ਸੰਤੁਲਿਤ ਪੱਧਰ।' },
    lowSalts: ['nat-mur'],
    highSalts: ['nat-mur'],
    lowBCs: [],
    highBCs: [],
    lowTip: {
      en: 'Follow hospital/physician electrolyte guidance strictly.',
      hi: 'इलेक्ट्रोलाइट संतुलन हेतु चिकित्सक का निर्देश मानें।',
      pa: 'ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਮੰਨੋ।',
    },
    highTip: {
      en: 'Hydrate safely under medical guidance.',
      hi: 'चिकित्सक के मार्गदर्शन में पर्याप्त जल लें।',
      pa: 'ਡਾਕਟਰੀ ਸਲਾਹ ਨਾਲ ਪਾਣੀ ਲਓ।',
    },
  },
  {
    id: 'potassium',
    label: { en: 'Serum Potassium (K+)', hi: 'पोटैशियम (Electrolyte K+)', pa: 'ਪੋਟਾਸ਼ੀਅਮ (K+)' },
    regex: /\b(?:serum\s*)?potassium\b[^\d\n]{0,20}(\d(?:\.\d{1,2})?)/i,
    unit: 'mEq/L',
    refText: '3.5 – 5.1 mEq/L',
    lowThreshold: 3.5,
    highThreshold: 5.1,
    lowExplain: {
      en: 'Low potassium can affect muscle/heart rhythm—seek prompt medical review.',
      hi: 'कम पोटैशियम मांसपेशी व हृदय लय को प्रभावित कर सकता है—डॉक्टर से मिलें।',
      pa: 'ਘੱਟ ਪੋਟਾਸ਼ੀਅਮ ਦਿਲ ਦੀ ਧੜਕਣ ਨੂੰ ਅਸਰ ਕਰ ਸਕਦਾ ਹੈ—ਡਾਕਟਰ ਨੂੰ ਮਿਲੋ।',
    },
    highExplain: {
      en: 'High potassium is potentially serious for the heart—seek urgent physician evaluation!',
      hi: 'बढ़ा पोटैशियम हृदय हेतु गंभीर हो सकता है—तुरंत अस्पताल/डॉक्टर से संपर्क करें!',
      pa: 'ਵਧਿਆ ਪੋਟਾਸ਼ੀਅਮ ਗੰਭੀਰ ਹੋ ਸਕਦਾ ਹੈ—ਤੁਰੰਤ ਡਾਕਟਰ ਕੋਲ ਜਾਓ!',
    },
    normalExplain: { en: 'Balanced electrolyte level.', hi: 'संतुलित स्तर।', pa: 'ਸੰਤੁਲਿਤ ਪੱਧਰ।' },
    lowSalts: ['kali-phos', 'kali-mur'],
    highSalts: [],
    lowBCs: [],
    highBCs: [],
    lowTip: {
      en: 'Discuss banana/coconut water safety with your doctor (especially with kidney meds).',
      hi: 'केला/नारियल पानी आदि लेने से पूर्व चिकित्सक से पूछें (विशेषकर किडनी रोग में)।',
      pa: 'ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਨਾਲ ਹੀ ਖੁਰਾਕ ਬਦਲੋ।',
    },
    highTip: {
      en: 'Avoid high-potassium substitutes until cleared by your physician.',
      hi: 'डॉक्टर की अनुमति तक अतिरिक्त पोटैशियम सप्लीमेंट न लें।',
      pa: 'ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਬਿਨਾਂ ਪੋਟਾਸ਼ੀਅਮ ਨਾ ਲਓ।',
    },
  },
];

export function parseLabReportTextOffline(rawText: string): LabReportAnalysisResult {
  const cleaned = rawText.trim();
  const findings: ParsedBiomarkerFinding[] = [];
  const saltReasons: Record<string, LocalizedString> = {};
  const bcSet = new Set<string>();
  let redFlagDetected = false;

  for (const rule of BIOMARKER_RULES) {
    const match = cleaned.match(rule.regex);
    if (!match || !match[1]) continue;
    let numeric = parseFloat(match[1].replace(/,/g, ''));
    if (Number.isNaN(numeric)) continue;

    // Normalize common Indian lab shorthand (e.g. Platelets 1.8 lakh -> 180000; WBC 8.5 -> 8500)
    if (rule.id === 'platelets' && numeric < 10) numeric = numeric * 100000;
    if (rule.id === 'wbc' && numeric < 40) numeric = numeric * 1000;

    let status: BiomarkerStatus = 'normal';
    let explanation = rule.normalExplain;
    let supportiveSaltIds: string[] = [];
    let bioCombinations: string[] = [];
    let lifestyleTip: LocalizedString = {
      en: 'Keep up balanced meals, hydration, and routine checkups.',
      hi: 'संतुलित भोजन, पर्याप्त जल और नियमित स्वास्थ्य जांच जारी रखें।',
      pa: 'ਸੰਤੁਲਿਤ ਭੋਜਨ, ਪਾਣੀ ਅਤੇ ਨਿਯਮਤ ਜਾਂਚ ਜਾਰੀ ਰੱਖੋ।',
    };

    if (rule.lowThreshold !== undefined && numeric < rule.lowThreshold) {
      status = 'low';
      explanation = rule.lowExplain;
      supportiveSaltIds = rule.lowSalts;
      bioCombinations = rule.lowBCs;
      lifestyleTip = rule.lowTip;
      if (rule.id === 'platelets' && numeric < 100000) redFlagDetected = true;
      if (rule.id === 'hemoglobin' && numeric < 8.5) redFlagDetected = true;
      if (rule.id === 'glucose_fasting' && numeric < 60) redFlagDetected = true;
    } else if (rule.highThreshold !== undefined && numeric > rule.highThreshold) {
      status = 'high';
      explanation = rule.highExplain;
      supportiveSaltIds = rule.highSalts;
      bioCombinations = rule.highBCs;
      lifestyleTip = rule.highTip;
      if (rule.id === 'glucose_fasting' && numeric > 250) redFlagDetected = true;
      if (rule.id === 'creatinine' && numeric > 2.0) redFlagDetected = true;
      if (rule.id === 'wbc' && numeric > 16000) redFlagDetected = true;
    }

    supportiveSaltIds.forEach((id) => {
      if (!saltReasons[id]) saltReasons[id] = explanation;
    });
    bioCombinations.forEach((c) => bcSet.add(c));

    findings.push({
      id: rule.id,
      markerName: rule.label,
      detectedValue: numeric >= 1000 ? numeric.toLocaleString('en-IN') : String(numeric),
      unit: rule.unit,
      referenceRange: rule.refText,
      status,
      explanation,
      supportiveSaltIds,
      bioCombinations,
      lifestyleTip,
    });
  }

  const supportiveSalts = Object.entries(saltReasons).map(([saltId, reason]) => ({
    saltId,
    reason,
  }));

  const count = findings.length;
  const abnormalCount = findings.filter((f) => f.status === 'low' || f.status === 'high').length;

  return {
    engine: 'offline',
    analyzedAt: new Date().toISOString(),
    findings,
    supportiveSalts,
    bioCombinations: Array.from(bcSet).slice(0, 4),
    redFlagDetected,
    summary:
      count === 0
        ? {
            en: 'No recognized lab numbers were detected in the text. Paste values like "Hemoglobin 10.2, Vitamin D 18, Uric Acid 7.8, HbA1c 6.4" or use optional AI Scan for photo/PDF reports.',
            hi: 'पाठ में कोई पहचान योग्य जांच मान नहीं मिला। कृपया जैसे "Hemoglobin 10.2, Vitamin D 18, Uric Acid 7.8, HbA1c 6.4" पेस्ट करें या फोटो/PDF हेतु वैकल्पिक AI स्कैन उपयोग करें।',
            pa: 'ਲਿਖਤ ਵਿੱਚ ਕੋਈ ਪਛਾਣ ਯੋਗ ਲੈਬ ਮਾਨ ਨਹੀਂ ਮਿਲਿਆ। ਜਿਵੇਂ "Hemoglobin 10.2, Vitamin D 18, Uric Acid 7.8" ਪੇਸਟ ਕਰੋ ਜਾਂ ਫੋਟੋ/PDF ਲਈ ਵਿਕਲਪਿਕ AI ਸਕੈਨ ਵਰਤੋ।',
          }
        : {
            en: `Detected ${count} lab marker${count === 1 ? '' : 's'} (${abnormalCount} outside typical adult range). Supportive biochemic salts below are educational wellness companions only.`,
            hi: `${count} जांच मान पहचाने गए (${abnormalCount} सामान्य सीमा से बाहर)। नीचे दिए बायोकेमिक लवण केवल सहायक स्वास्थ्य संदर्भ हैं।`,
            pa: `${count} ਲੈਬ ਮਾਨ ਪਛਾਣੇ ਗਏ (${abnormalCount} ਆਮ ਸੀਮਾ ਤੋਂ ਬਾਹਰ)। ਹੇਠਾਂ ਦਿੱਤੇ ਬਾਇਓਕੈਮਿਕ ਲੂਣ ਸਿਰਫ਼ ਸਹਾਇਕ ਜਾਣਕਾਰੀ ਹਨ।`,
          },
    disclaimer: {
      en: 'Always discuss lab reports with a qualified physician. Never stop, reduce, or replace prescribed medicines based on this wellness reference.',
      hi: 'लैब रिपोर्ट की व्याख्या हमेशा योग्य डॉक्टर से कराएं। इस संदर्भ के आधार पर डॉक्टर की निर्धारित दवा कभी बंद या परिवर्तित न करें।',
      pa: 'ਲੈਬ ਰਿਪੋਰਟ ਹਮੇਸ਼ਾ ਯੋਗ ਡਾਕਟਰ ਨੂੰ ਦਿਖਾਓ। ਡਾਕਟਰ ਦੀ ਦਵਾਈ ਕਦੇ ਨਾ ਰੋਕੋ।',
    },
  };
}
