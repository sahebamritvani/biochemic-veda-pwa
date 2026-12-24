import { Language, LocalizedString } from '../types';

export interface PregnancyMonthItem {
  month: number;
  monthSaltNumber: number;
  saltId: string;
  saltName: LocalizedString;
  title: LocalizedString;
  trimester: 1 | 2 | 3;
  fetalDevelopment: LocalizedString;
  maternalIndication: LocalizedString;
  dosageProtocol: LocalizedString;
  safetyCaution: LocalizedString;
}

export interface TrimesterAdvice {
  trimester: 1 | 2 | 3;
  title: LocalizedString;
  duration: LocalizedString;
  summary: LocalizedString;
  saltsInvolved: string[];
  clinicalDirectives: LocalizedString[];
}

export interface NewbornCareItem {
  id: string;
  condition: LocalizedString;
  salts: string[];
  dosageMethod: LocalizedString;
  guidance: LocalizedString;
}

export interface ConceptionDeficiencyExample {
  id: string;
  conceptionDate: LocalizedString;
  birthDate: LocalizedString;
  solarMonths: LocalizedString;
  builtSaltsMonths1to9: string[];
  deficientSalts: Array<{
    saltId: string;
    saltName: LocalizedString;
    organDeficiency: LocalizedString;
  }>;
  explanation: LocalizedString;
  pediatricGuidance: LocalizedString;
}

export interface CravingItem {
  id: string;
  type: 'food' | 'lifestyle' | 'unusual';
  cravingName: LocalizedString;
  subCategory?: LocalizedString;
  primarySaltId: string;
  companionSaltIds: string[];
  rootDeficiency: LocalizedString;
  clinicalSigns: LocalizedString;
  dietaryAdvice: LocalizedString;
}

export interface CravingClinicalCase {
  id: string;
  caseNumber: number;
  title: LocalizedString;
  patientProfile: LocalizedString;
  chiefComplaint: LocalizedString;
  indicatedSalts: string[];
  potencyDosage: LocalizedString;
  duration: LocalizedString;
  clinicalOutcome: LocalizedString;
}

export interface OrganClockItem {
  hourRange: string;
  startHour: number;
  endHour: number;
  organName: LocalizedString;
  elementId: 'earth' | 'water' | 'fire' | 'air' | 'space';
  elementName: LocalizedString;
  color: string;
  accentColor: string;
  primarySaltId: string;
  supportSaltId: string;
  peakAction: LocalizedString;
  emotionalState: LocalizedString;
  lifestyleTip: LocalizedString;
}

export interface PanchaMahabhutaElement {
  id: 'earth' | 'water' | 'fire' | 'air' | 'space';
  name: LocalizedString;
  sanskritTerm: LocalizedString;
  color: string;
  bgColor: string;
  borderColor: string;
  bodyDhatu: LocalizedString;
  governedTissues: LocalizedString;
  linkedSalts: string[];
  balanceMantra: LocalizedString;
}

export interface EmotionalShiftItem {
  imbalanceEmotion: LocalizedString;
  balancedState: LocalizedString;
  governingOrgan: LocalizedString;
  element: LocalizedString;
  primarySaltId: string;
  synergySaltId: string;
  guidance: LocalizedString;
}

export interface DailyScheduleSlot {
  timeWindow: string;
  periodName: LocalizedString;
  phase: LocalizedString;
  saltProtocol: LocalizedString;
  lifestyleGuideline: LocalizedString;
  suggestedSalts: string[];
}

// -------------------------------------------------------------
// 1. PREGNANCY MONTH 1–9 SALTS (Calc Fluor #1 to Nat Mur #9)
// -------------------------------------------------------------
export const PREGNANCY_MONTH_SALTS: PregnancyMonthItem[] = [
  {
    month: 1,
    monthSaltNumber: 1,
    saltId: 'calc-fluor',
    saltName: {
      en: 'Calcarea Fluorica 6X',
      hi: 'कैल्केरिया फ्लोरिका ६एक्स',
      pa: 'ਕੈਲਕੇਰੀਆ ਫ਼ਲੋਰਿਕਾ ੬ਐਕਸ',
    },
    title: {
      en: 'Month 1 — Implantation & Elastic Foundation',
      hi: 'प्रथम माह — आरोपण एवं लचीला आधार',
      pa: 'ਪਹਿਲਾ ਮਹੀਨਾ — ਗਰਭ ਸਥਾਪਨਾ ਅਤੇ ਲਚਕੀਲਾ ਆਧਾਰ',
    },
    trimester: 1,
    fetalDevelopment: {
      en: 'Blastocyst implantation, early trophoblast formation, and embryonic sac development.',
      hi: 'गर्भबीज का गर्भाशय में स्थापन, भ्रूणीय थैली का निर्माण एवं प्रारंभिक कोशिका विभाजन।',
      pa: 'ਗਰਭ ਬੀਜ ਦਾ ਬੱਚੇਦਾਨੀ ਵਿੱਚ ਟਿਕਾਅ ਅਤੇ ਸ਼ੁਰੂਆਤੀ ਸੈੱਲ ਨਿਰਮਾਣ।',
    },
    maternalIndication: {
      en: 'Tone of uterine muscle fibres, prevents early backache and sagging sensations.',
      hi: 'गर्भाशय की मांसपेशियों में लचीलापन, पीठ के निचले हिस्से में भारीपन से बचाव।',
      pa: 'ਬੱਚੇਦਾਨੀ ਦੇ ਪੱਠਿਆਂ ਦੀ ਲਚਕ ਅਤੇ ਕਮਰ ਦਰਦ ਤੋਂ ਸੁਰੱਖਿਆ।',
    },
    dosageProtocol: {
      en: '2 tablets of 6X twice daily with warm water.',
      hi: '२ गोली ६एक्स दिन में दो बार गुनगुने जल के साथ।',
      pa: '੨ ਗੋਲੀਆਂ ੬ਐਕਸ ਦਿਨ ਵਿੱਚ ਦੋ ਵਾਰ ਕੋਸੇ ਪਾਣੀ ਨਾਲ।',
    },
    safetyCaution: {
      en: 'Complement with doctor-prescribed folic acid; report any spotting immediately.',
      hi: 'चिकित्सक द्वारा दी गई फोलिक एसिड अवश्य जारी रखें; किसी भी रक्तस्राव पर तुरंत डॉक्टर से मिलें।',
      pa: 'ਡਾਕਟਰ ਵੱਲੋਂ ਦਿੱਤੀ ਫ਼ੋਲਿਕ ਐਸਿਡ ਜ਼ਰੂਰ ਲਓ; ਖ਼ੂਨ ਪੈਣ ਤੇ ਤੁਰੰਤ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।',
    },
  },
  {
    month: 2,
    monthSaltNumber: 2,
    saltId: 'mag-phos',
    saltName: {
      en: 'Magnesia Phosphorica 6X',
      hi: 'मैग्नेशिया फॉस्फोरिका ६एक्स',
      pa: 'ਮੈਗਨੇਸ਼ੀਆ ਫ਼ਾਸਫ਼ੋਰਿਕਾ ੬ਐਕਸ',
    },
    title: {
      en: 'Month 2 — Neural Impulse & Spasm Calm',
      hi: 'द्वितीय माह — तंत्रिका तरंग एवं ऐंठन शांति',
      pa: 'ਦੂਜਾ ਮਹੀਨਾ — ਨਸਾਂ ਦੀ ਬਣਤਰ ਅਤੇ ਖਿੱਚ ਤੋਂ ਰਾਹਤ',
    },
    trimester: 1,
    fetalDevelopment: {
      en: 'Neural tube closure, early cardiac pulsations, and rudimentary limb buds.',
      hi: 'तंत्रिका नली का संकोच, प्रारंभिक हृदय धड़कन का उद्गम एवं नन्हें हाथ-पैर के अंकुर।',
      pa: 'ਦਿਮਾਗੀ ਨਾੜੀ ਦਾ ਬੰਦ ਹੋਣਾ, ਸ਼ੁਰੂਆਤੀ ਦਿਲ ਦੀ ਧੜਕਣ ਅਤੇ ਅੰਗਾਂ ਦਾ ਵਿਕਾਸ।',
    },
    maternalIndication: {
      en: 'Soothes abdominal cramping, morning stomach spasms, and digestive flutter.',
      hi: 'पेट की मरोड़, प्रातःकाल की उबकाई व ऐंठन को शांत करने में सहायक।',
      pa: 'ਪੇਟ ਦੇ ਕੜਵੱਲ, ਸਵੇਰ ਦੀ ਉਲਟੀ ਤੇ ਖਿੱਚ ਤੋਂ ਸੁੱਖ।',
    },
    dosageProtocol: {
      en: '2 tablets dissolved in warm water twice daily as needed.',
      hi: '२ गोली गुनगुने जल में घोलकर आवश्यकतानुसार दिन में दो बार।',
      pa: '੨ ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਲੋੜ ਅਨੁਸਾਰ ਦਿਨ ਵਿੱਚ ਦੋ ਵਾਰ।',
    },
    safetyCaution: {
      en: 'Severe sharp pain on one side requires immediate ectopic pregnancy medical ultrasound.',
      hi: 'एक ओर तीव्र असहनीय शूल होने पर तत्काल अल्ट्रासाउंड हेतु अस्पताल जाएं।',
      pa: 'ਕਿਸੇ ਇੱਕ ਪਾਸੇ ਤੇਜ਼ ਦਰਦ ਹੋਣ ਤੇ ਤੁਰੰਤ ਡਾਕਟਰੀ ਜਾਂਚ ਕਰਵਾਓ।',
    },
  },
  {
    month: 3,
    monthSaltNumber: 3,
    saltId: 'ferr-phos',
    saltName: {
      en: 'Ferrum Phosphoricum 6X',
      hi: 'फेरम फॉस्फोरिकम ६एक्स',
      pa: 'ਫੇਰਮ ਫ਼ਾਸਫ਼ੋਰਿਕਮ ੬ਐਕਸ',
    },
    title: {
      en: 'Month 3 — Vascularization & Placental Flow',
      hi: 'तृतीय माह — संवहनी परिसंचरण एवं नाल पोषण',
      pa: 'ਤੀਜਾ ਮਹੀਨਾ — ਖ਼ੂਨ ਨਾੜੀਆਂ ਅਤੇ ਔਲ ਦਾ ਪੋਸ਼ਣ',
    },
    trimester: 1,
    fetalDevelopment: {
      en: 'Placenta takes over nourishment, fetal circulatory loop established, facial features emerge.',
      hi: 'अपरा (प्लेसेंटा) द्वारा पोषण आरंभ, स्वतंत्र भ्रूणीय रक्त संचार एवं मुख आकृति निर्माण।',
      pa: 'ਪਲੇਸੈਂਟਾ ਰਾਹੀਂ ਖ਼ੂਨ ਸੰਚਾਰ ਸ਼ੁਰੂ, ਚਿਹਰੇ ਦੇ ਨੈਣ-ਨਕਸ਼ ਬਣਨੇ ਆਰੰਭ।',
    },
    maternalIndication: {
      en: 'Maintains healthy hemoglobin, dispels early gestational exhaustion and flushed head.',
      hi: 'हीमोग्लोबिन स्तर की रक्षा, सिर में भारीपन व प्रारंभिक रक्तहीनता थकान से राहत।',
      pa: 'ਖ਼ੂਨ ਦੀ ਕਮੀ ਤੋਂ ਬਚਾਅ, ਸਿਰ ਦਾ ਭਾਰੀਪਣ ਅਤੇ ਥਕਾਵਟ ਦੂਰ ਕਰਨ ਵਿੱਚ ਸਹਾਈ।',
    },
    dosageProtocol: {
      en: '2 tablets of 6X twice daily before meals.',
      hi: '२ गोली ६एक्स दिन में दो बार भोजन से पूर्व।',
      pa: '੨ ਗੋਲੀਆਂ ੬ਐਕਸ ਦਿਨ ਵਿੱਚ ਦੋ ਵਾਰ ਭੋਜਨ ਤੋਂ ਪਹਿਲਾਂ।',
    },
    safetyCaution: {
      en: 'Biochemic iron supports cellular absorption; never stop clinical obstetric iron if prescribed.',
      hi: 'यह कोशिकीय अवशोषण बढ़ाता है; डॉक्टर द्वारा निर्धारित मुख्य आयरन कभी बंद न करें।',
      pa: 'ਇਹ ਸੈੱਲਾਂ ਦੀ ਖ਼ੁਰਾਕ ਵਧਾਉਂਦਾ ਹੈ; ਡਾਕਟਰ ਦਾ ਦੱਸਿਆ ਆਇਰਨ ਬੰਦ ਨਾ ਕਰੋ।',
    },
  },
  {
    month: 4,
    monthSaltNumber: 4,
    saltId: 'calc-phos',
    saltName: {
      en: 'Calcarea Phosphorica 6X',
      hi: 'कैल्केरिया फॉस्फोरिका ६एक्स',
      pa: 'ਕੈਲਕੇਰੀਆ ਫ਼ਾਸਫ਼ੋਰਿਕਾ ੬ਐਕਸ',
    },
    title: {
      en: 'Month 4 — Skeletal Matrix & Calcium Deposition',
      hi: 'चतुर्थ माह — अस्थि ढांचा एवं कैल्शियम संचय',
      pa: 'ਚੌਥਾ ਮਹੀਨਾ — ਹੱਡੀਆਂ ਦਾ ਢਾਂਚਾ ਅਤੇ ਕੈਲਸ਼ੀਅਮ ਜਮ੍ਹਾਂ',
    },
    trimester: 2,
    fetalDevelopment: {
      en: 'Ossification of long bones, tooth buds embed within jaw, rapid fetal growth phase begins.',
      hi: 'दीर्घ अस्थियों का कड़ा होना, जबड़ों में दांतों की नींव पड़ना एवं तीव्र विकास का आरंभ।',
      pa: 'ਲੰਬੀਆਂ ਹੱਡੀਆਂ ਦੀ ਮਜ਼ਬੂਤੀ, ਜਬਾੜ੍ਹਿਆਂ ਵਿੱਚ ਦੰਦਾਂ ਦੀ ਨੀਂਹ ਅਤੇ ਤੇਜ਼ ਵਾਧਾ।',
    },
    maternalIndication: {
      en: 'Prevents maternal dental decay, protects maternal pelvic bone density, eases growing fatigue.',
      hi: 'माता के दांतों की रक्षा, श्रोणि अस्थि घनत्व की सुरक्षा एवं शारीरिक दुर्बलता से बचाव।',
      pa: 'ਮਾਂ ਦੇ ਦੰਦਾਂ ਤੇ ਹੱਡੀਆਂ ਦੀ ਸੁਰੱਖਿਆ ਅਤੇ ਥਕਾਵਟ ਤੋਂ ਰਾਹਤ।',
    },
    dosageProtocol: {
      en: '3 tablets of 6X twice daily after meals.',
      hi: '३ गोली ६एक्स दिन में दो बार भोजन के उपरांत।',
      pa: '੩ ਗੋਲੀਆਂ ੬ਐਕਸ ਦਿਨ ਵਿੱਚ ਦੋ ਵਾਰ ਖਾਣੇ ਮਗਰੋਂ।',
    },
    safetyCaution: {
      en: 'Maintain high dietary calcium intake (dairy, sesame, greens) alongside this mineral salt.',
      hi: 'इस लवण के साथ दूध, तिल व हरी सब्जियों का पर्याप्त सेवन अवश्य रखें।',
      pa: 'ਇਸ ਨਾਲ ਦੁੱਧ, ਤਿਲ ਅਤੇ ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ ਦੀ ਪੂਰੀ ਖ਼ੁਰਾਕ ਰੱਖੋ।',
    },
  },
  {
    month: 5,
    monthSaltNumber: 5,
    saltId: 'kali-phos',
    saltName: {
      en: 'Kali Phosphoricum 6X',
      hi: 'काली फॉस्फोरिकम ६एक्स',
      pa: 'ਕਾਲੀ ਫ਼ਾਸਫ਼ੋਰਿਕਮ ੬ਐਕਸ',
    },
    title: {
      en: 'Month 5 — Brain Matter & Neuro-Psychic Calm',
      hi: 'पंचम माह — मस्तिष्क विकास एवं मानसिक शांति',
      pa: 'ਪੰਜਵਾਂ ਮਹੀਨਾ — ਦਿਮਾਗੀ ਵਿਕਾਸ ਅਤੇ ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ',
    },
    trimester: 2,
    fetalDevelopment: {
      en: 'Cerebral cortex myelination, sensory organs activate, baby begins hearing maternal heartbeat.',
      hi: 'मस्तिष्क वल्कुट का विकास, ज्ञानेन्द्रियों की जागृति, गर्भस्थ शिशु माता की हृदय ध्वनि सुनता है।',
      pa: 'ਦਿਮਾਗ਼ ਦੇ ਸੈੱਲਾਂ ਦਾ ਵਿਕਾਸ, ਸੁਣਨ ਸ਼ਕਤੀ ਸ਼ੁਰੂ, ਬੱਚਾ ਮਾਂ ਦੇ ਦਿਲ ਦੀ ਧੜਕਣ ਸੁਣਦਾ ਹੈ।',
    },
    maternalIndication: {
      en: 'Soothes maternal mood swings, gestational insomnia, anxiety, and intellectual exhaustion.',
      hi: 'माता की घबराहट, अनिद्रा, भय एवं स्नायु थकावट को शांत कर मन में शांति प्रदान करता है।',
      pa: 'ਮਾਂ ਦੀ ਬੇਚੈਨੀ, ਨੀਂਦ ਦੀ ਕਮੀ, ਡਰ ਅਤੇ ਮਾਨਸਿਕ ਥਕਾਵਟ ਨੂੰ ਦੂਰ ਕਰਦਾ ਹੈ।',
    },
    dosageProtocol: {
      en: '2 tablets of 6X in afternoon and 2 tablets before bedtime.',
      hi: '२ गोली ६एक्स दोपहर में तथा २ गोली रात्रि विश्राम से पूर्व।',
      pa: '੨ ਗੋਲੀਆਂ ੬ਐਕਸ ਦੁਪਹਿਰੇ ਅਤੇ ੨ ਗੋਲੀਆਂ ਸੌਣ ਵੇਲੇ।',
    },
    safetyCaution: {
      en: 'Focus on joyful listening, spiritual reading, and peaceful domestic atmosphere.',
      hi: 'प्रसन्नचित्त रहें, सतगुरु कबीर साहेब की वाणी व शांत वातावरण का आश्रय लें।',
      pa: 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੀ ਵਾਣੀ ਸੁਣੋ ਅਤੇ ਮਨ ਨੂੰ ਸ਼ਾਂਤ ਰੱਖੋ।',
    },
  },
  {
    month: 6,
    monthSaltNumber: 6,
    saltId: 'nat-sulph',
    saltName: {
      en: 'Natrum Sulphuricum 6X',
      hi: 'नैट्रम सल्फ्यूरिकम ६एक्स',
      pa: 'ਨੈਟ੍ਰਮ ਸਲਫ਼ਿਊਰਿਕਮ ੬ਐਕਸ',
    },
    title: {
      en: 'Month 6 — Fluid Elimination & Liver Bile Balance',
      hi: 'षष्ठ माह — जल निष्कासन एवं यकृत पित्त संतुलन',
      pa: 'ਛੇਵਾਂ ਮਹੀਨਾ — ਪਾਣੀ ਦਾ ਨਿਕਾਸ ਅਤੇ ਜਿਗਰ ਸੰਤੁਲਨ',
    },
    trimester: 2,
    fetalDevelopment: {
      en: 'Fetal liver processes bile pigments, lungs form alveolar surfactant precursors.',
      hi: 'शिशु का यकृत पित्त वर्णक संचित करता है तथा फेफड़ों में प्रारंभिक श्वसन तत्व बनते हैं।',
      pa: 'ਬੱਚੇ ਦੇ ਜਿਗਰ ਵਿੱਚ ਪਿੱਤ ਬਣਨਾ ਅਤੇ ਫੇਫੜਿਆਂ ਦੀ ਸ਼ੁਰੂਆਤੀ ਤਿਆਰੀ।',
    },
    maternalIndication: {
      en: 'Prevents ankle edema, supports maternal liver, eliminates excess metabolic fluid stagnation.',
      hi: 'पैरों के टखनों में सूजन, यकृत की सुस्ती तथा जल संचय के निवारण में अत्यंत गुणकारी।',
      pa: 'ਗਿੱਟਿਆਂ ਦੀ ਸੋਜ, ਜਿਗਰ ਦੀ ਸੁਸਤੀ ਅਤੇ ਵਾਧੂ ਪਾਣੀ ਦੇ ਭਾਰ ਤੋਂ ਮੁਕਤੀ।',
    },
    dosageProtocol: {
      en: '2 tablets of 6X in morning and evening with warm water.',
      hi: '२ गोली ६एक्स प्रातः एवं सायं गुनगुने जल के साथ।',
      pa: '੨ ਗੋਲੀਆਂ ੬ਐਕਸ ਸਵੇਰੇ ਤੇ ਸ਼ਾਮ ਕੋਸੇ ਪਾਣੀ ਨਾਲ।',
    },
    safetyCaution: {
      en: 'Sudden rapid swelling of face or hands requires urgent blood pressure and pre-eclampsia check.',
      hi: 'चेहरे अथवा हाथों पर अचानक आई तीव्र सूजन पर तुरंत रक्तचाप व प्रसव-पूर्व जांच कराएं।',
      pa: 'ਚਿਹਰੇ ਜਾਂ ਹੱਥਾਂ ਉੱਤੇ ਅਚਾਨਕ ਸੋਜ ਆਉਣ ਤੇ ਤੁਰੰਤ ਬਲੱਡ ਪ੍ਰੈਸ਼ਰ ਦੀ ਜਾਂਚ ਕਰਵਾਓ।',
    },
  },
  {
    month: 7,
    monthSaltNumber: 7,
    saltId: 'kali-mur',
    saltName: {
      en: 'Kali Muriaticum 6X',
      hi: 'काली म्यूरिएटिकम ६एक्स',
      pa: 'ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ ੬ਐਕਸ',
    },
    title: {
      en: 'Month 7 — Glandular Tone & Fibrin Control',
      hi: 'सप्तम माह — ग्रंथि संतुलन एवं तंतु नियंत्रण',
      pa: 'ਸੱਤਵਾਂ ਮਹੀਨਾ — ਗ੍ਰੰਥੀਆਂ ਦੀ ਸੰਭਾਲ ਅਤੇ ਨਸਾਂ ਦਾ ਬਚਾਅ',
    },
    trimester: 3,
    fetalDevelopment: {
      en: 'Subcutaneous adipose stores deposit, eyelids open, lung air sacs mature.',
      hi: 'त्वचा के नीचे वसा संचय, पलकें खुलना तथा फेफड़ों की कोष्ठिकाओं की परिपक्वता।',
      pa: 'ਚਮੜੀ ਹੇਠ ਚਰਬੀ ਜਮ੍ਹਾਂ ਹੋਣੀ, ਅੱਖਾਂ ਖੁੱਲ੍ਹਣੀਆਂ ਅਤੇ ਫੇਫੜਿਆਂ ਦਾ ਪੱਕਣਾ।',
    },
    maternalIndication: {
      en: 'Prevents maternal varicose veins, breast glandular congestion, and white thick discharges.',
      hi: 'उभरी हुई नसों (वेरिकोज़ वेन्स) से बचाव, स्तन ग्रंथियों का भारीपन एवं गाढ़े स्राव में संतुलन।',
      pa: 'ਫੁੱਲੀਆਂ ਨਾੜਾਂ ਤੋਂ ਬਚਾਅ, ਛਾਤੀ ਦਾ ਭਾਰੀਪਣ ਅਤੇ ਸਫ਼ੈਦ ਗਾੜ੍ਹੇ ਰੇਸ਼ੇ ਤੋਂ ਰਾਹਤ।',
    },
    dosageProtocol: {
      en: '2 tablets of 6X twice daily before meals.',
      hi: '२ गोली ६एक्स दिन में दो बार भोजन से पूर्व।',
      pa: '੨ ਗੋਲੀਆਂ ੬ਐਕਸ ਦਿਨ ਵਿੱਚ ਦੋ ਵਾਰ ਭੋਜਨ ਤੋਂ ਪਹਿਲਾਂ।',
    },
    safetyCaution: {
      en: 'Avoid constrictive tight clothing; elevate legs when resting in the afternoon.',
      hi: 'तंग वस्त्र न पहनें; विश्राम के समय पैरों को तकिये का सहारा देकर थोड़ा ऊपर रखें।',
      pa: 'ਤੰਗ ਕੱਪੜੇ ਨਾ ਪਾਓ; ਆਰਾਮ ਵੇਲੇ ਪੈਰ ਥੋੜ੍ਹੇ ਉੱਚੇ ਰੱਖੋ।',
    },
  },
  {
    month: 8,
    monthSaltNumber: 8,
    saltId: 'calc-fluor',
    saltName: {
      en: 'Calcarea Fluorica 6X',
      hi: 'कैल्केरिया फ्लोरिका ६एक्स',
      pa: 'ਕੈਲਕੇਰੀਆ ਫ਼ਲੋਰਿਕਾ ੬ਐਕਸ',
    },
    title: {
      en: 'Month 8 — Pelvic Elasticity & Perineal Softening',
      hi: 'अष्टम माह — श्रोणि लचीलापन एवं सुखद प्रसव तैयारी',
      pa: 'ਅੱਠਵਾਂ ਮਹੀਨਾ — ਹੱਡੀਆਂ ਦੀ ਲਚਕ ਅਤੇ ਸੌਖੇ ਜਣੇਪੇ ਦੀ ਤਿਆਰੀ',
    },
    trimester: 3,
    fetalDevelopment: {
      en: 'Rapid fetal brain weight accumulation, baby assumes head-down vertex presentation.',
      hi: 'शिशु के मस्तिष्क का त्वरित भार संचय, शिशु का सिर नीचे की ओर व्यवस्थित होना।',
      pa: 'ਬੱਚੇ ਦਾ ਭਾਰ ਤੇਜ਼ੀ ਨਾਲ ਵਧਣਾ, ਬੱਚੇ ਦਾ ਸਿਰ ਹੇਠਾਂ ਵੱਲ ਸਥਿਰ ਹੋਣਾ।',
    },
    maternalIndication: {
      en: 'Repeated to soften perineal elastic fibres, preventing tearing during labour and abdominal stretch marks.',
      hi: 'प्रसव मार्ग के तंतुओं में लचीलापन लाना, प्रसव में चीरा/खिंचाव से बचाव व पेट की त्वचा सुरक्षा।',
      pa: 'ਜਣੇਪੇ ਵਾਲੇ ਰਸਤੇ ਦੇ ਪੱਠਿਆਂ ਦੀ ਲਚਕ ਵਧਾਉਣਾ ਤਾਂ ਜੋ ਚੀਰੇ ਤੋਂ ਬਚਾਅ ਰਹੇ।',
    },
    dosageProtocol: {
      en: '3 tablets of 6X twice daily with warm water.',
      hi: '३ गोली ६एक्स दिन में दो बार गुनगुने जल के साथ।',
      pa: '੩ ਗੋਲੀਆਂ ੬ਐਕਸ ਦਿਨ ਵਿੱਚ ਦੋ ਵਾਰ ਕੋਸੇ ਪਾਣੀ ਨਾਲ।',
    },
    safetyCaution: {
      en: 'Daily gentle walking and pelvic floor breathing under certified midwife guidance.',
      hi: 'प्रतिदिन हल्का पैदल भ्रमण करें तथा कुशल परिचारिका की देखरेख में श्वास अभ्यास रखें।',
      pa: 'ਰੋਜ਼ਾਨਾ ਹਲਕੀ ਸੈਰ ਕਰੋ ਅਤੇ ਸੌਖੇ ਸਾਹ ਦਾ ਅਭਿਆਸ ਰੱਖੋ।',
    },
  },
  {
    month: 9,
    monthSaltNumber: 9,
    saltId: 'nat-mur',
    saltName: {
      en: 'Natrum Muriaticum 6X',
      hi: 'नैट्रम म्यूरिएटिकम ६एक्स',
      pa: 'ਨੈਟ੍ਰਮ ਮਿਊਰੀਏਟਿਕਮ ੬ਐਕਸ',
    },
    title: {
      en: 'Month 9 — Amniotic Equilibrium & Natural Lubrication',
      hi: 'नवम माह — उल्ब जल संतुलन एवं स्वाभाविक स्निग्धता',
      pa: 'ਨੌਵਾਂ ਮਹੀਨਾ — ਗਰਭ ਜਲ ਸੰਤੁਲਨ ਅਤੇ ਕੁਦਰਤੀ ਮੁਲਾਇਮਤਾ',
    },
    trimester: 3,
    fetalDevelopment: {
      en: 'Full-term maturation, lanugo hair sheds, lungs fully capable of independent atmospheric respiration.',
      hi: 'सम्पूर्ण भ्रूण परिपक्वता, कोमल रोमों का गिरना, स्वतंत्र वायुमंडलीय श्वसन हेतु फेफड़ों की पूर्ण तैयारी।',
      pa: 'ਬੱਚਾ ਪੂਰੀ ਤਰ੍ਹਾਂ ਤਿਆਰ, ਸੁਤੰਤਰ ਸਾਹ ਲੈਣ ਲਈ ਫੇਫੜਿਆਂ ਦੀ ਪੂਰੀ ਸਮਰੱਥਾ।',
    },
    maternalIndication: {
      en: 'Regulates amniotic fluid volume, ensures healthy mucous lubrication for gentle spontaneous birth.',
      hi: 'गर्भ जल की मात्रा का नियमन, प्रसव नली में स्वाभाविक चिकनाहट व सहज प्रसव हेतु जल संतुलन।',
      pa: 'ਬੱਚੇਦਾਨੀ ਦੇ ਪਾਣੀ ਦੀ ਮਾਤਰਾ ਠੀਕ ਰੱਖਣਾ ਅਤੇ ਕੁਦਰਤੀ ਸੌਖੇ ਜਣੇਪੇ ਲਈ ਨਮੀ ਬਣਾਈ ਰੱਖਣਾ।',
    },
    dosageProtocol: {
      en: '2 tablets of 6X in morning and evening dissolved on tongue.',
      hi: '२ गोली ६एक्स प्रातः एवं सायं जीभ पर रखकर घोलें।',
      pa: '੨ ਗੋਲੀਆਂ ੬ਐਕਸ ਸਵੇਰੇ ਤੇ ਸ਼ਾਮ ਜੀਭ ਉੱਤੇ ਰੱਖ ਕੇ ਚੂਸੋ।',
    },
    safetyCaution: {
      en: 'Leaking water, regular painful contractions, or decreased baby movements = proceed to hospital immediately!',
      hi: 'जल का रिसाव, नियमित तीव्र संकुचन अथवा शिशु की गति मंद होने पर तुरंत अस्पताल पहुंचे!',
      pa: 'ਪਾਣੀ ਪੈਣਾ, ਲਗਾਤਾਰ ਤੇਜ਼ ਦਰਦਾਂ ਜਾਂ ਬੱਚੇ ਦੀ ਹਲਚਲ ਘਟਣ ਤੇ ਤੁਰੰਤ ਹਸਪਤਾਲ ਪਹੁੰਚੋ!',
    },
  },
];

// -------------------------------------------------------------
// TRIMESTER 1–3 CLINICAL DIRECTIVES
// -------------------------------------------------------------
export const TRIMESTER_ADVICES: TrimesterAdvice[] = [
  {
    trimester: 1,
    title: {
      en: 'Trimester 1 (Weeks 1–12) — Implantation & Calm Organogenesis',
      hi: 'प्रथम त्रैमासिक (सप्ताह १–१२) — आरोपण एवं अंग निर्माण',
      pa: 'ਪਹਿਲੀ ਤਿਮਾਹੀ (ਹਫ਼ਤੇ ੧–੧੨) — ਗਰਭ ਸਥਾਪਨਾ ਅਤੇ ਅੰਗ ਬਣਤਰ',
    },
    duration: {
      en: 'Months 1 to 3',
      hi: 'प्रथम से तृतीय माह',
      pa: 'ਪਹਿਲੇ ਤੋਂ ਤੀਜੇ ਮਹੀਨੇ ਤੱਕ',
    },
    summary: {
      en: 'Foundational organ creation, cellular division, and hormone surge management.',
      hi: 'मूल अंगों का निर्माण, तीव्र कोशिकीय विभाजन एवं शारीरिक हार्मोन परिवर्तन संतुलन।',
      pa: 'ਮੂਲ ਅੰਗਾਂ ਦਾ ਨਿਰਮਾਣ, ਸੈੱਲਾਂ ਦੀ ਵੰਡ ਅਤੇ ਹਾਰਮੋਨ ਤਬਦੀਲੀਆਂ ਦੀ ਸੰਭਾਲ।',
    },
    saltsInvolved: ['calc-fluor', 'mag-phos', 'ferr-phos'],
    clinicalDirectives: [
      {
        en: 'Preserve maternal uterine elasticity using Calcarea Fluorica 6X to prevent miscarriage tendencies.',
        hi: 'गर्भाशय मांसपेशियों के लचीलेपन हेतु कैल्क फ्लोर ६एक्स का उपयोग करें ताकि गर्भपात की आशंका न रहे।',
        pa: 'ਬੱਚੇਦਾਨੀ ਦੀ ਲਚਕ ਬਣਾਈ ਰੱਖਣ ਲਈ ਕੈਲਕ ਫ਼ਲੋਰ ੬ਐਕਸ ਵਰਤੋ ਤਾਂ ਜੋ ਗਰਭ ਡਿੱਗਣ ਦਾ ਡਰ ਨਾ ਰਹੇ।',
      },
      {
        en: 'Address morning nausea and spasmodic cramps with Magnesia Phosphorica 6X dissolved in warm sips.',
        hi: 'प्रातःकालीन उबकाई व पेट मरोड़ शांत करने हेतु मैग फॉस ६एक्स गुनगुने जल के साथ घूंट-घूंट लें।',
        pa: 'ਸਵੇਰ ਦੀ ਉਲਟੀ ਤੇ ਮਰੋੜ ਲਈ ਮੈਗ ਫ਼ਾਸ ੬ਐਕਸ ਕੋਸੇ ਪਾਣੀ ਦੇ ਘੁੱਟ-ਘੁੱਟ ਨਾਲ ਲਓ।',
      },
      {
        en: 'Support placental circulation and embryonic oxygenation with gentle Ferrum Phosphoricum 6X.',
        hi: 'गर्भनाल में उत्तम रक्त संचार व ऑक्सीजन संवहन हेतु फेरम फॉस ६एक्स का नियमित आश्रय लें।',
        pa: 'ਖ਼ੂਨ ਦੀਆਂ ਨਾੜੀਆਂ ਵਿੱਚ ਆਕਸੀਜਨ ਦੇ ਪੂਰੇ ਪ੍ਰਵਾਹ ਲਈ ਫੇਰਮ ਫ਼ਾਸ ੬ਐਕਸ ਲਓ।',
      },
    ],
  },
  {
    trimester: 2,
    title: {
      en: 'Trimester 2 (Weeks 13–27) — Rapid Growth & Mineral Architecture',
      hi: 'द्वितीय त्रैमासिक (सप्ताह १३–२७) — तीव्र वृद्धि एवं खनिज पोषण',
      pa: 'ਦੂਜੀ ਤਿਮਾਹੀ (ਹਫ਼ਤੇ ੧੩–੨੭) — ਤੇਜ਼ ਵਾਧਾ ਅਤੇ ਖਣਿਜ ਪੋਸ਼ਣ',
    },
    duration: {
      en: 'Months 4 to 6',
      hi: 'चतुर्थ से षष्ठ माह',
      pa: 'ਚੌਥੇ ਤੋਂ ਛੇਵੇਂ ਮਹੀਨੇ ਤੱਕ',
    },
    summary: {
      en: 'Skeletal ossification, cerebral neural expansion, and elimination of tissue edema.',
      hi: 'शिशु की हड्डियों का विकास, मस्तिष्क तंतुओं का विस्तार एवं माता के शरीर में जल संतुलन।',
      pa: 'ਹੱਡੀਆਂ ਦਾ ਪੱਕਣਾ, ਦਿਮਾਗ਼ ਦਾ ਵਿਕਾਸ ਅਤੇ ਮਾਂ ਦੇ ਸਰੀਰ ਵਿੱਚ ਸੋਜ ਤੋਂ ਬਚਾਅ।',
    },
    saltsInvolved: ['calc-phos', 'kali-phos', 'nat-sulph'],
    clinicalDirectives: [
      {
        en: 'Nourish growing embryonic bones and protect maternal teeth with Calcarea Phosphorica 6X.',
        hi: 'शिशु की अस्थियों के निर्माण व माता के दांतों की सुरक्षा हेतु कैल्क फॉस ६एक्स का सेवन करें।',
        pa: 'ਬੱਚੇ ਦੀਆਂ ਹੱਡੀਆਂ ਤੇ ਮਾਂ ਦੇ ਦੰਦਾਂ ਦੀ ਮਜ਼ਬੂਤੀ ਲਈ ਕੈਲਕ ਫ਼ਾਸ ੬ਐਕਸ ਦੀ ਵਰਤੋਂ ਕਰੋ।',
      },
      {
        en: 'Strengthen maternal mental calm and fetal brain tissue with Kali Phosphoricum 6X.',
        hi: 'माता के मन को शांत रखने तथा शिशु के मस्तिष्क पोषण हेतु काली फॉस ६एक्स सर्वोत्तम है।',
        pa: 'ਮਾਂ ਦੇ ਮਨ ਦੀ ਸ਼ਾਂਤੀ ਅਤੇ ਬੱਚੇ ਦੇ ਦਿਮਾਗੀ ਵਿਕਾਸ ਲਈ ਕਾਲੀ ਫ਼ਾਸ ੬ਐਕਸ ਵਰਤੋ।',
      },
      {
        en: 'Regulate bile and prevent lower limb water retention with Natrum Sulphuricum 6X.',
        hi: 'पित्त स्राव संतुलित रखने तथा पैरों की सूजन रोकने हेतु नैट सल्फ ६एक्स का प्रयोग करें।',
        pa: 'ਪਿੱਤ ਦਾ ਸੰਤੁਲਨ ਰੱਖਣ ਅਤੇ ਪੈਰਾਂ ਦੀ ਸੋਜ ਹਟਾਉਣ ਲਈ ਨੈਟ ਸਲਫ਼ ੬ਐਕਸ ਲਓ।',
      },
    ],
  },
  {
    trimester: 3,
    title: {
      en: 'Trimester 3 (Weeks 28–40) — Pelvic Readiness & Harmonious Birth',
      hi: 'तृतीय त्रैमासिक (सप्ताह २८–४०) — श्रोणि विश्राम एवं सहज प्रसव',
      pa: 'ਤੀਜੀ ਤਿਮਾਹੀ (ਹਫ਼ਤੇ ੨੮–੪੦) — ਜਣੇਪੇ ਦੀ ਤਿਆਰੀ ਅਤੇ ਕੁਦਰਤੀ ਸੁੱਖ',
    },
    duration: {
      en: 'Months 7 to 9',
      hi: 'सप्तम से नवम माह',
      pa: 'ਸੱਤਵੇਂ ਤੋਂ ਨੌਵੇਂ ਮਹੀਨੇ ਤੱਕ',
    },
    summary: {
      en: 'Venous circulation, perineal elastic readiness, and amniotic fluid equilibrium.',
      hi: 'शिरा परिसंचरण, प्रसव मार्ग का कोमल लचीलापन एवं गर्भस्थ जल की शुद्धि।',
      pa: 'ਨਾੜੀਆਂ ਦਾ ਖ਼ੂਨ ਸੰਚਾਰ, ਜਣੇਪੇ ਵਾਲੇ ਰਸਤੇ ਦੀ ਲਚਕ ਅਤੇ ਗਰਭ ਜਲ ਦਾ ਸੰਤੁਲਨ।',
    },
    saltsInvolved: ['kali-mur', 'calc-fluor', 'nat-mur'],
    clinicalDirectives: [
      {
        en: 'Prevent varicose swelling and breast duct congestion with Kali Muriaticum 6X.',
        hi: 'नसों के फूलने एवं स्तनों में दूध नलिकाओं के अवरोध से बचाव हेतु काली म्यूर ६एक्स लें।',
        pa: 'ਨਾੜਾਂ ਦੀ ਸੋਜ ਅਤੇ ਛਾਤੀ ਦੀ ਜਕੜਨ ਤੋਂ ਬਚਣ ਲਈ ਕਾਲੀ ਮਿਊਰ ੬ਐਕਸ ਲਓ।',
      },
      {
        en: 'Re-administer Calcarea Fluorica 6X to soften the birth canal and prevent perineal lacerations.',
        hi: 'प्रसव नली को कोमल व लचीला बनाने तथा चीरा लगने से बचाने हेतु कैल्क फ्लोर ६एक्स पुनः लें।',
        pa: 'ਜਣੇਪਾ ਸੌਖਾ ਕਰਨ ਅਤੇ ਰਸਤੇ ਦੇ ਖਿੱਚ-ਚੀਰੇ ਤੋਂ ਬਚਾਅ ਲਈ ਕੈਲਕ ਫ਼ਲੋਰ ੬ਐਕਸ ਮੁੜ ਲਓ।',
      },
      {
        en: 'Balance amniotic fluid and ensure mucosal birth lubrication with Natrum Muriaticum 6X.',
        hi: 'गर्भ जल संतुलित रखने तथा स्वाभाविक प्रसव में स्निग्धता हेतु नैट म्यूर ६एक्स का सेवन करें।',
        pa: 'ਗਰਭ ਜਲ ਸੰਤੁਲਿਤ ਰੱਖਣ ਅਤੇ ਕੁਦਰਤੀ ਮੁਲਾਇਮਤਾ ਲਈ ਨੈਟ ਮਿਊਰ ੬ਐਕਸ ਲਓ।',
      },
    ],
  },
];

// -------------------------------------------------------------
// NEWBORN CARE (प्रथम शिशु देखरेख)
// -------------------------------------------------------------
export const NEWBORN_CARE_ITEMS: NewbornCareItem[] = [
  {
    id: 'nb_cranial_teething',
    condition: {
      en: 'Cranial Bone Closure & Early Teething Foundation',
      hi: 'शिशु कपाल अस्थि संधान एवं दंतोद्गम आधार',
      pa: 'ਬੱਚੇ ਦੇ ਸਿਰ ਦੀਆਂ ਹੱਡੀਆਂ ਜੁੜਨਾ ਅਤੇ ਦੰਦਾਂ ਦੀ ਨੀਂਹ',
    },
    salts: ['calc-phos'],
    dosageMethod: {
      en: '1 tablet of Calcarea Phosphorica 6X crushed finely in 5 ml boiled lukewarm water once daily.',
      hi: '१ गोली कैल्क फॉस ६एक्स पीसकर ५ मिलीलीटर उबले गुनगुने जल में घोलकर दिन में एक बार।',
      pa: '੧ ਗੋਲੀ ਕੈਲਕ ਫ਼ਾਸ ੬ਐਕਸ ਪੀਸ ਕੇ ੫ ਮਿਲੀਲੀਟਰ ਕੋਸੇ ਪਾਣੀ ਚ ਘੋਲ ਕੇ ਦਿਨ ਚ ਇੱਕ ਵਾਰ।',
    },
    guidance: {
      en: 'Supports fontanelle closure, builds robust tooth buds within the gums, aids healthy infant bone density.',
      hi: 'सिर के तालू (फॉन्टानेल) को भरने में सहायक, मसूड़ों में मजबूत दांतों का निर्माण एवं अस्थि पोषण।',
      pa: 'ਸਿਰ ਦਾ ਤਾਲੂ ਭਰਨ ਵਿੱਚ ਸਹਾਈ, ਮਸੂੜਿਆਂ ਵਿੱਚ ਪੱਕੇ ਦੰਦਾਂ ਦਾ ਆਧਾਰ ਅਤੇ ਹੱਡੀਆਂ ਦੀ ਤਾਕਤ।',
    },
  },
  {
    id: 'nb_colic_spasms',
    condition: {
      en: 'Infant Colic, Abdominal Cramps & Night Crying',
      hi: 'शिशु उदर शूल, पेट मरोड़ एवं रात्रि क्रंदन',
      pa: 'ਬਾਲ ਪੇਟ ਦਰਦ, ਕੜਵੱਲ ਅਤੇ ਰਾਤ ਦਾ ਰੋਣਾ',
    },
    salts: ['mag-phos'],
    dosageMethod: {
      en: '1 tablet of Magnesia Phosphorica 6X dissolved in 1 teaspoon warm water, given warm by spoon.',
      hi: '१ गोली मैग फॉस ६एक्स एक चम्मच गर्म जल में घोलकर गुनगुनी ही चम्मच से पिलाएं।',
      pa: '੧ ਗੋਲੀ ਮੈਗ ਫ਼ਾਸ ੬ਐਕਸ ਇੱਕ ਚਮਚ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਚਮਚ ਨਾਲ ਪਿਲਾਓ।',
    },
    guidance: {
      en: 'Relaxes smooth intestinal muscle spasms, dispels trapped gas, soothes baby into calm restful sleep.',
      hi: 'आंतों की मांसपेशियों की ऐंठन तुरंत शांत करता है, रुकी हुई गैस बाहर निकाल शिशु को शांति देता है।',
      pa: 'ਆਂਤੜੀਆਂ ਦੀ ਖਿੱਚ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ, ਰੁਕੀ ਗੈਸ ਕੱਢ ਕੇ ਬੱਚੇ ਨੂੰ ਗੂੜ੍ਹੀ ਨੀਂਦ ਦਿੰਦਾ ਹੈ।',
    },
  },
  {
    id: 'nb_cradle_cap',
    condition: {
      en: 'Cradle Cap, Eye Discharge & White Scalp Crusts',
      hi: 'शिशु सिर की पपड़ी, नेत्र स्राव एवं सफेद मैल',
      pa: 'ਸਿਰ ਦੀ ਸਿਕਰੀ ਪਪੜੀ ਅਤੇ ਅੱਖਾਂ ਦਾ ਚਿਪਚਿਪਾ ਪਾਣੀ',
    },
    salts: ['kali-mur', 'ferr-phos'],
    dosageMethod: {
      en: '1 tablet Kali Muriaticum 6X dissolved in mother milk or boiled water once daily; clean scalp with sweet almond oil.',
      hi: '१ गोली काली म्यूर ६एक्स माता के दूध या उबले जल में दिन में एक बार; सिर पर मीठे बादाम तेल की मालिश।',
      pa: '੧ ਗੋਲੀ ਕਾਲੀ ਮਿਊਰ ੬ਐਕਸ ਮਾਂ ਦੇ ਦੁੱਧ ਜਾਂ ਕੋਸੇ ਪਾਣੀ ਚ ਦਿਨ ਚ ਇੱਕ ਵਾਰ; ਸਿਰ ਤੇ ਬਦਾਮ ਰੋਗਨ ਲਗਾਓ।',
    },
    guidance: {
      en: 'Dissolves thick fibrin deposits, clears sticky eyelid secretions, normalizes sebaceous scalp balance.',
      hi: 'गाढ़े सफेद स्रावों को घोलता है, आंखों के चिपचिपेपन को दूर कर सिर की त्वचा को साफ करता है।',
      pa: 'ਜੰਮੇ ਹੋਏ ਚਿੱਟੇ ਰੇਸ਼ੇ ਨੂੰ ਸਾਫ਼ ਕਰਦਾ ਹੈ ਅਤੇ ਚਮੜੀ ਨੂੰ ਤੰਦਰੁਸਤ ਬਣਾਉਂਦਾ ਹੈ।',
    },
  },
  {
    id: 'nb_jaundice_recovery',
    condition: {
      en: 'Physiological Newborn Jaundice Supportive Recovery',
      hi: 'नवजात शिशु पीलिया स्वास्थ्य सुधार सहायता',
      pa: 'ਨਵਜੰਮੇ ਬੱਚੇ ਦੇ ਪੀਲੀਏ ਵਿੱਚ ਸਹਾਇਕ ਸੁਧਾਰ',
    },
    salts: ['nat-sulph'],
    dosageMethod: {
      en: '1 tablet Natrum Sulphuricum 6X dissolved in water once daily alongside doctor phototherapy monitoring.',
      hi: '१ गोली नैट सल्फ ६एक्स जल में घोलकर दिन में एक बार; डॉक्टर की फोटोथेरेपी निगरानी अनिवार्य।',
      pa: '੧ ਗੋਲੀ ਨੈਟ ਸਲਫ਼ ੬ਐਕਸ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਦਿਨ ਚ ਇੱਕ ਵਾਰ; ਡਾਕਟਰੀ ਜਾਂਚ ਲਾਜ਼ਮੀ ਰੱਖੋ।',
    },
    guidance: {
      en: 'Aids gentle bile flow and metabolic clearing of bilirubin; mandatory serum bilirubin lab checks apply.',
      hi: 'यकृत से पित्त निष्कासन को सुगम बनाता है; सीरम बिलीरुबिन की चिकित्सीय जांच सदैव जारी रखें।',
      pa: 'ਜਿਗਰ ਵਿੱਚੋਂ ਵਾਧੂ ਪਿੱਤ ਕੱਢਣ ਵਿੱਚ ਮਦਦਗਾਰ; ਖ਼ੂਨ ਦੀ ਲੈਬ ਜਾਂਚ ਲਗਾਤਾਰ ਕਰਵਾਓ।',
    },
  },
  {
    id: 'nb_diaper_irritation',
    condition: {
      en: 'Diaper Moisture Rash & Skin Excoriation',
      hi: 'गीलेपन से त्वचा लाली एवं दाने',
      pa: 'ਗਿੱਲੇਪਨ ਨਾਲ ਚਮੜੀ ਦੀ ਲਾਲੀ ਅਤੇ ਦਾਣੇ',
    },
    salts: ['calc-sulph', 'ferr-phos'],
    dosageMethod: {
      en: '1 tablet Calcarea Sulphurica 6X daily; keep area dry, clean with pure calendula infusion.',
      hi: '१ गोली कैल्क सल्फ ६एक्स प्रतिदिन; स्थान को सूखा रखें एवं कैलेंडुला अर्क से स्वच्छ करें।',
      pa: '੧ ਗੋਲੀ ਕੈਲਕ ਸਲਫ਼ ੬ਐਕਸ ਰੋਜ਼ਾਨਾ; ਥਾਂ ਸੁੱਕੀ ਰੱਖੋ ਅਤੇ ਸਾਫ਼ ਪਾਣੀ ਨਾਲ ਧੋਵੋ।',
    },
    guidance: {
      en: 'Promotes rapid epithelial repair, prevents secondary fungal irritation, restores soft skin barrier.',
      hi: 'त्वचा की ऊपरी परत का पुनर्निर्माण करता है तथा संक्रमण से बचाकर कोमल त्वचा बनाए रखता है।',
      pa: 'ਚਮੜੀ ਨੂੰ ਛੇਤੀ ਠੀਕ ਕਰਦਾ ਹੈ ਅਤੇ ਕਿਸੇ ਵੀ ਨਵੇਂ ਦਾਗ਼ ਜਾਂ ਦਾਣੇ ਤੋਂ ਬਚਾਉਂਦਾ ਹੈ।',
    },
  },
];

// -------------------------------------------------------------
// CONCEPTION-TO-BIRTH DEFICIENCY EXAMPLES
// -------------------------------------------------------------
export const CONCEPTION_DEFICIENCY_EXAMPLES: ConceptionDeficiencyExample[] = [
  {
    id: 'march_5_to_dec_5',
    conceptionDate: {
      en: 'March 5 (Pisces Solar House)',
      hi: '५ मार्च (मीन राशि काल)',
      pa: '੫ ਮਾਰਚ (ਮੀਨ ਰਾਸ਼ੀ ਕਾਲ)',
    },
    birthDate: {
      en: 'December 5 (Sagittarius Solar House)',
      hi: '५ दिसंबर (धनु राशि काल)',
      pa: '੫ ਦਸੰਬਰ (ਧਨੁ ਰਾਸ਼ੀ ਕਾਲ)',
    },
    solarMonths: {
      en: '9 Solar Gestational Months (March 5 to December 5)',
      hi: '९ सौर गर्भावधि माह (५ मार्च से ५ दिसंबर)',
      pa: '੯ ਸੂਰਜੀ ਗਰਭ ਮਹੀਨੇ (੫ ਮਾਰਚ ਤੋਂ ੫ ਦਸੰਬਰ)',
    },
    builtSaltsMonths1to9: [
      'calc-fluor',
      'mag-phos',
      'ferr-phos',
      'calc-phos',
      'kali-phos',
      'nat-sulph',
      'kali-mur',
      'calc-fluor',
      'nat-mur',
    ],
    deficientSalts: [
      {
        saltId: 'calc-phos',
        saltName: {
          en: 'Calcarea Phosphorica (Capricorn)',
          hi: 'कैल्केरिया फॉस्फोरिका (मकर)',
          pa: 'ਕੈਲਕੇਰੀਆ ਫ਼ਾਸਫ਼ੋਰਿਕਾ (ਮਕਰ)',
        },
        organDeficiency: {
          en: 'Bone density reserves, growing pains susceptibility, teething delay in early childhood.',
          hi: 'अस्थि घनत्व संचय की न्यूनता, बढ़ते बच्चों में जोड़ों का दर्द तथा दांत देर से आना।',
          pa: 'ਹੱਡੀਆਂ ਦੀ ਮਜ਼ਬੂਤੀ ਦੀ ਕਮੀ, ਵਧਦੀ ਉਮਰ ਦਾ ਦਰਦ ਅਤੇ ਦੰਦ ਦੇਰੀ ਨਾਲ ਨਿਕਲਣਾ।',
        },
      },
      {
        saltId: 'nat-mur',
        saltName: {
          en: 'Natrum Muriaticum (Aquarius)',
          hi: 'नैट्रम म्यूरिएटिकम (कुंभ)',
          pa: 'ਨੈਟ੍ਰਮ ਮਿਊਰੀਏਟਿਕਮ (ਕੁੰਭ)',
        },
        organDeficiency: {
          en: 'Hydration imbalance, tendency to dry mucous membranes or morning sinus dripping.',
          hi: 'जल संतुलन की कमी, त्वचा व श्लैष्मिक झिल्ली में सूखापन अथवा प्रातःकालीन छींकें।',
          pa: 'ਪਾਣੀ ਦੇ ਸੰਤੁਲਨ ਦੀ ਕਮੀ, ਚਮੜੀ ਦਾ ਸੁੱਕਾਪਣ ਅਤੇ ਸਵੇਰ ਦੀ ਛਿੱਕਾਂ ਦੀ ਸਮੱਸਿਆ।',
        },
      },
      {
        saltId: 'ferr-phos',
        saltName: {
          en: 'Ferrum Phosphoricum (Pisces)',
          hi: 'फेरम फॉस्फोरिकम (मीन)',
          pa: 'ਫੇਰਮ ਫ਼ਾਸਫ਼ੋਰਿਕਮ (ਮੀਨ)',
        },
        organDeficiency: {
          en: 'Blood oxygen carrying capacity, mild vulnerability to acute seasonal congestion & fevers.',
          hi: 'रक्त में ऑक्सीजन संवहन की शिथिलता, मौसमी सर्दी-बुखार व संकुलन के प्रति संवेदनशीलता।',
          pa: 'ਖ਼ੂਨ ਵਿੱਚ ਆਕਸੀਜਨ ਦੀ ਕਮੀ, ਮੌਸਮੀ ਬੁਖ਼ਾਰ ਤੇ ਜ਼ੁਕਾਮ ਦੀ ਛੇਤੀ ਪਕੜ।',
        },
      },
    ],
    explanation: {
      en: 'According to Dr. George W. Carey’s biological matrix, a 9-month human pregnancy builds 9 mineral salts inside the womb. The remaining 3 months of the 12-month solar wheel (December 5 to March 5) represent the constitutional cellular gap that this child will naturally require as life tonics.',
      hi: 'डॉ. जॉर्ज डब्ल्यू. केरी के जैविक सिद्धांत अनुसार, ९ माह के गर्भकाल में माता के शरीर द्वारा ९ लवणों का निर्माण होता है। वार्षिक चक्र के शेष ३ माह (५ दिसंबर से ५ मार्च) का खनिज अभाव शिशु का जन्मजात संवैधानिक अंतर बनता है, जिसकी पूर्ति इन लवणों के सेवन से होती है।',
      pa: 'ਡਾ. ਜਾਰਜ ਕੇਰੀ ਦੇ ਜੈਵਿਕ ਸਿਧਾਂਤ ਅਨੁਸਾਰ ੯ ਮਹੀਨਿਆਂ ਵਿੱਚ ੯ ਲੂਣਾਂ ਦੀ ਨੀਂਹ ਬਣਦੀ ਹੈ। ਸਾਲ ਦੇ ਬਾਕੀ ੩ ਮਹੀਨੇ (੫ ਦਸੰਬਰ ਤੋਂ ੫ ਮਾਰਚ) ਬੱਚੇ ਦੀ ਕੁਦਰਤੀ ਕਮੀ ਬਣਦੇ ਹਨ, ਜਿਸ ਨੂੰ ਇਨ੍ਹਾਂ ਲੂਣਾਂ ਨਾਲ ਪੂਰਾ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।',
    },
    pediatricGuidance: {
      en: 'Supplement the child with Calc Phos 6X + Ferr Phos 6X in alternating seasons to prevent winter fatigue and bone sluggishness.',
      hi: 'शिशु को सर्दी के मौसम में कैल्क फॉस ६एक्स एवं फेरम फॉस ६एक्स की पूरक खुराक देने से अस्थि विकास व रोग प्रतिरोधक क्षमता सुदृढ़ रहती है।',
      pa: 'ਸਿਆਲ ਵਿੱਚ ਬੱਚੇ ਨੂੰ ਕੈਲਕ ਫ਼ਾਸ ੬ਐਕਸ ਤੇ ਫੇਰਮ ਫ਼ਾਸ ੬ਐਕਸ ਦੇਣ ਨਾਲ ਹੱਡੀਆਂ ਮਜ਼ਬੂਤ ਹੁੰਦੀਆਂ ਹਨ ਅਤੇ ਰੋਗਾਂ ਨਾਲ ਲੜਨ ਦੀ ਤਾਕਤ ਵਧਦੀ ਹੈ।',
    },
  },
  {
    id: 'march_21_to_dec_21',
    conceptionDate: {
      en: 'March 21 (Aries Equinox)',
      hi: '२१ मार्च (मेष विषुव काल)',
      pa: '੨੧ ਮਾਰਚ (ਮੇਖ ਬਿਖੁਵ ਕਾਲ)',
    },
    birthDate: {
      en: 'December 21 (Winter Solstice / Capricorn Cusp)',
      hi: '२१ दिसंबर (शीत अयनांत / मकर संक्रांति आरंभ)',
      pa: '੨੧ ਦਸੰਬਰ (ਸਿਆਲ ਦਾ ਵੱਡਾ ਦਿਨ / ਮਕਰ ਆਰੰਭ)',
    },
    solarMonths: {
      en: '9 Solar Gestational Months (March 21 to December 21)',
      hi: '९ सौर गर्भावधि माह (२१ मार्च से २१ दिसंबर)',
      pa: '੯ ਸੂਰਜੀ ਗਰਭ ਮਹੀਨੇ (੨੧ ਮਾਰਚ ਤੋਂ ੨੧ ਦਸੰਬਰ)',
    },
    builtSaltsMonths1to9: [
      'calc-fluor',
      'mag-phos',
      'ferr-phos',
      'calc-phos',
      'kali-phos',
      'nat-sulph',
      'kali-mur',
      'calc-fluor',
      'nat-mur',
    ],
    deficientSalts: [
      {
        saltId: 'calc-phos',
        saltName: {
          en: 'Calcarea Phosphorica (Capricorn Solstice)',
          hi: 'कैल्केरिया फॉस्फोरिका (मकर अयनांत)',
          pa: 'ਕੈਲਕੇਰੀਆ ਫ਼ਾਸਫ਼ੋਰਿਕਾ (ਮਕਰ ਸੰਕ੍ਰਾਂਤੀ)',
        },
        organDeficiency: {
          en: 'Skeleton structural density, knee cartilage tone, infant teething speed.',
          hi: 'अस्थि संरचना घनत्व, घुटनों के स्नायुओं की शक्ति एवं दाँत निकलने की गति।',
          pa: 'ਹੱਡੀਆਂ ਦੀ ਬਣਤਰ, ਗੋਡਿਆਂ ਦੇ ਜੋੜਾਂ ਦੀ ਤਾਕਤ ਅਤੇ ਦੰਦ ਨਿਕਲਣ ਦੀ ਰਫ਼ਤਾਰ।',
        },
      },
      {
        saltId: 'nat-mur',
        saltName: {
          en: 'Natrum Muriaticum (Aquarius Wave)',
          hi: 'नैट्रम म्यूरिएटिकम (कुंभ तरंग)',
          pa: 'ਨੈਟ੍ਰਮ ਮਿਊਰੀਏਟਿਕਮ (ਕੁੰਭ ਲਹਿਰ)',
        },
        organDeficiency: {
          en: 'Cellular osmotic balance, salt cravings, dryness of skin and lips in winter.',
          hi: 'कोशिकीय जल संतुलन, नमकीन की लालसा तथा सर्दियों में होठों व त्वचा का फटना।',
          pa: 'ਸੈੱਲਾਂ ਦਾ ਪਾਣੀ ਸੰਤੁਲਨ, ਲੂਣ ਦੀ ਭੁੱਖ ਅਤੇ ਸਰਦੀਆਂ ਚ ਬੁੱਲ੍ਹਾਂ ਦਾ ਫਟਣਾ।',
        },
      },
      {
        saltId: 'ferr-phos',
        saltName: {
          en: 'Ferrum Phosphoricum (Pisces Ocean)',
          hi: 'फेरम फॉस्फोरिकम (मीन जलतत्व)',
          pa: 'ਫੇਰਮ ਫ਼ਾਸਫ਼ੋਰਿਕਮ (ਮੀਨ ਜਲ ਤੱਤ)',
        },
        organDeficiency: {
          en: 'Iron vitality, cold hands and feet tendency, sudden low-grade childhood fevers.',
          hi: 'लौह जीवनशक्ति, हाथ-पैरों का ठंडा रहना तथा बचपन में अचानक हल्का बुखार आना।',
          pa: 'ਆਇਰਨ ਦੀ ਤਾਕਤ, ਹੱਥਾਂ-ਪੈਰਾਂ ਦਾ ਠੰਢਾ ਰਹਿਣਾ ਅਤੇ ਅਚਾਨਕ ਹਲਕਾ ਬੁਖ਼ਾਰ।',
        },
      },
    ],
    explanation: {
      en: 'The child conceived on the Spring Equinox and delivered at the Winter Solstice absorbs the fire and water salts of spring, summer, and autumn. The unbuilt winter triad (Capricorn, Aquarius, Pisces) forms the child’s innate constitution, needing regular biochemic replenishment.',
      hi: 'वसंत विषुव पर गर्भ में आया तथा शीत अयनांत पर जन्मा शिशु वसंत, ग्रीष्म व शरद ऋतु के लवण आत्मसात करता है। बिना बने शीत ऋतु के तीन लवण (मकर, कुंभ, मीन) उस बालक की आंतरिक प्रकृति बनाते हैं, जिनका सेवन स्वास्थ्य को स्थिर रखता है।',
      pa: 'ਬਸੰਤ ਰੁੱਤ ਚ ਗਰਭ ਧਾਰਨ ਕਰਕੇ ਸਿਆਲ ਵਿੱਚ ਜੰਮਿਆ ਬੱਚਾ ਗਰਮੀ ਤੇ ਪਤਝੜ ਦੇ ਲੂਣ ਜਜ਼ਬ ਕਰਦਾ ਹੈ। ਸਿਆਲ ਦੇ ੩ ਲੂਣ (ਮਕਰ, ਕੁੰਭ, ਮੀਨ) ਉਸ ਦਾ ਸੰਵਿਧਾਨਕ ਅੰਤਰ ਬਣਦੇ ਹਨ, ਜਿਨ੍ਹਾਂ ਦੀ ਪੂਰਤੀ ਨਾਲ ਸਿਹਤ ਕਾਇਮ ਰਹਿੰਦੀ ਹੈ।',
    },
    pediatricGuidance: {
      en: 'Incorporate Biochemic BC-28 (all 12 salts) or periodic courses of Calc Phos 6X + Nat Mur 6X during growing school years.',
      hi: 'बढ़ते बच्चों को पाठशाला काल में बायो-कॉम्बिनेशन २८ अथवा कैल्क फॉस ६एक्स व नैट म्यूर ६एक्स का सामयिक चक्र कराएं।',
      pa: 'ਪੜ੍ਹਾਈ ਦੇ ਦਿਨਾਂ ਵਿੱਚ ਬੱਚੇ ਨੂੰ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ੨੮ ਜਾਂ ਕੈਲਕ ਫ਼ਾਸ ੬ਐਕਸ ਤੇ ਨੈਟ ਮਿਊਰ ੬ਐਕਸ ਦਾ ਕੋਰਸ ਕਰਵਾਓ।',
    },
  },
];

// -------------------------------------------------------------
// 2. CRAVINGS & LIFESTYLE REPERTORY (8 Food + Screen + Pica)
// -------------------------------------------------------------
export const CRAVINGS_MASTER_LIST: CravingItem[] = [
  // --- 8 Food Cravings ---
  {
    id: 'cr_sweets',
    type: 'food',
    cravingName: {
      en: 'Sweets & Sugars (Candy, Pastries, Desserts)',
      hi: 'मीठा व शर्करा (मिठाई, पेस्ट्री, चीनी)',
      pa: 'ਮਿੱਠਾ ਤੇ ਖੰਡ (ਮਿਠਾਈਆਂ, ਪੇਸਟਰੀਆਂ, ਚੀਨੀ)',
    },
    primarySaltId: 'nat-phos',
    companionSaltIds: ['kali-phos'],
    rootDeficiency: {
      en: 'Excess lactic acid stagnation in blood and nervous system glucose-depletion.',
      hi: 'रक्त में लैक्टिक अम्ल की अधिकता तथा स्नायु तंत्र में त्वरित ग्लूकोज की मांग।',
      pa: 'ਖ਼ੂਨ ਵਿੱਚ ਤੇਜ਼ਾਬੀਪਣ ਦਾ ਵਾਧਾ ਅਤੇ ਨਸਾਂ ਦੀ ਗਲੂਕੋਜ਼ ਭੁੱਖ।',
    },
    clinicalSigns: {
      en: 'Yellow tongue coating at root, sour regurgitation, late afternoon mental lethargy.',
      hi: 'जीभ के पिछले भाग पर पीली परत, खट्टी डकारें तथा दोपहर बाद मानसिक सुस्ती।',
      pa: 'ਜੀਭ ਦੇ ਪਿਛਲੇ ਪਾਸੇ ਪੀਲਾਪਣ, ਖੱਟੇ ਡਕਾਰ ਅਤੇ ਦੁਪਹਿਰ ਮਗਰੋਂ ਸੁਸਤੀ।',
    },
    dietaryAdvice: {
      en: 'Shift to ripe dates, soaked raisins, and natural whole fruits; take Nat Phos 6X after meals.',
      hi: 'मीठे की तलब में पके खजूर, मुनक्का व ताजे फल लें; भोजनोपरांत नैट फॉस ६एक्स का सेवन करें।',
      pa: 'ਮਿੱਠੇ ਦੀ ਥਾਂ ਖਜੂਰ, ਸੌਗੀ ਅਤੇ ਤਾਜ਼ੇ ਫਲ ਖਾਓ; ਭੋਜਨ ਮਗਰੋਂ ਨੈਟ ਫ਼ਾਸ ੬ਐਕਸ ਲਓ।',
    },
  },
  {
    id: 'cr_salt',
    type: 'food',
    cravingName: {
      en: 'Salt & Salty Snacks (Chips, Pickles, Wafers)',
      hi: 'अत्यधिक नमक व नमकीन (चिप्स, अचार, नमकीन)',
      pa: 'ਵੱਧ ਲੂਣ ਤੇ ਨਮਕੀਨ (ਚਿਪਸ, ਅਚਾਰ, ਪਾਪੜ)',
    },
    primarySaltId: 'nat-mur',
    companionSaltIds: ['calc-phos'],
    rootDeficiency: {
      en: 'Cellular dehydration and intracellular sodium chloride osmotic starvation.',
      hi: 'कोशिकीय निर्जलीकरण तथा कोशिकाओं के भीतर सोडियम क्लोराइड की गहरी कमी।',
      pa: 'ਸੈੱਲਾਂ ਵਿੱਚ ਪਾਣੀ ਦੀ ਕਮੀ ਅਤੇ ਅੰਦਰੂਨੀ ਨਮਕ ਦਾ ਅਸੰਤੁਲਨ।',
    },
    clinicalSigns: {
      en: 'Dry cracked lips, mapping on tongue, craving salt despite swollen ankles or thirst.',
      hi: 'सूखे फटे होंठ, जीभ पर नक्शे जैसी लकीरें, अत्यधिक प्यास के बावजूद नमकीन की तलब।',
      pa: 'ਸੁੱਕੇ ਬੁੱਲ੍ਹ, ਜੀਭ ਉੱਤੇ ਨਕਸ਼ੇ ਵਰਗੀਆਂ ਲਕੀਰਾਂ ਅਤੇ ਲਗਾਤਾਰ ਪਿਆਸ।',
    },
    dietaryAdvice: {
      en: 'Hydrate with plain spring water and unrefined pink rock salt in moderation; take Nat Mur 6X.',
      hi: 'सेंधा नमक का अल्प उपयोग करें एवं दिन भर सादा गुनगुना जल पिएं; नैट म्यूर ६एक्स लें।',
      pa: 'ਸੇਂਧਾ ਲੂਣ ਘੱਟ ਮਾਤਰਾ ਵਿੱਚ ਵਰਤੋ ਅਤੇ ਸਾਫ਼ ਪਾਣੀ ਵੱਧ ਪੀਓ; ਨੈਟ ਮਿਊਰ ੬ਐਕਸ ਲਓ।',
    },
  },
  {
    id: 'cr_sour',
    type: 'food',
    cravingName: {
      en: 'Sour & Acidic Foods (Lemon, Vinegar, Green Mango)',
      hi: 'खट्टा व अम्लीय (नींबू, सिरका, कच्चा आम)',
      pa: 'ਖੱਟਾ ਤੇ ਤੇਜ਼ਾਬੀ (ਨਿੰਬੂ, ਸਿਰਕਾ, ਅੰਬੀ)',
    },
    primarySaltId: 'ferr-phos',
    companionSaltIds: ['nat-phos'],
    rootDeficiency: {
      en: 'Hepatic oxygen sluggishness, low cellular iron utilization, sluggish bile flow.',
      hi: 'यकृत में ऑक्सीजन संवहन की मंदता, लौह तत्व की न्यूनता तथा मंद पित्त प्रवाह।',
      pa: 'ਜਿਗਰ ਵਿੱਚ ਆਕਸੀਜਨ ਦੀ ਕਮੀ, ਆਇਰਨ ਦੀ ਘਾਟ ਅਤੇ ਮੰਦ ਪਿੱਤ।',
    },
    clinicalSigns: {
      en: 'Pale gums, pale conjunctiva, afternoon flushed cheeks, craving tart tastes to stimulate liver.',
      hi: 'मसूड़ों में पीलापन, आंखों में लाली का अभाव, दोपहर में गालों का गर्म होना।',
      pa: 'ਮਸੂੜਿਆਂ ਦਾ ਫਿੱਕਾਪਣ, ਅੱਖਾਂ ਵਿੱਚ ਪੀਲਾਪਣ ਅਤੇ ਦੁਪਹਿਰੇ ਗੱਲ੍ਹਾਂ ਦੀ ਲਾਲੀ।',
    },
    dietaryAdvice: {
      en: 'Fresh amla (Indian gooseberry) juice, beetroot, pomegranate; take Ferr Phos 6X twice daily.',
      hi: 'ताजे आंवले का रस, चुकंदर एवं अनार का सेवन करें; फेरम फॉस ६एक्स दिन में दो बार लें।',
      pa: 'ਤਾਜ਼ਾ ਔਲ਼ੇ ਦਾ ਰਸ, ਚੁਕੰਦਰ ਤੇ ਅਨਾਰ ਖਾਓ; ਫੇਰਮ ਫ਼ਾਸ ੬ਐਕਸ ਦਿਨ ਚ ਦੋ ਵਾਰ ਲਓ।',
    },
  },
  {
    id: 'cr_spicy',
    type: 'food',
    cravingName: {
      en: 'Spicy & Pungent Condiments (Chillies, Black Pepper, Mustard)',
      hi: 'तीखा व चटपटा (हरी मिर्च, काली मिर्च, राई)',
      pa: 'ਤਿੱਖਾ ਤੇ ਮਸਾਲੇਦਾਰ (ਹਰੀ ਮਿਰਚ, ਕਾਲੀ ਮਿਰਚ, ਰਾਈ)',
    },
    primarySaltId: 'nat-sulph',
    companionSaltIds: ['kali-sulph'],
    rootDeficiency: {
      en: 'Torpid liver, intestinal mucus stagnation, deficient internal digestive fire (Jatharagni).',
      hi: 'यकृत की शिथिलता, आंतों में कफ का संचय तथा मंद जठराग्नि को जगाने का आंतरिक प्रयास।',
      pa: 'ਜਿਗਰ ਦੀ ਸੁਸਤੀ, ਪੇਟ ਵਿੱਚ ਰੇਸ਼ਾ ਜੰਮਣਾ ਅਤੇ ਮੰਦ ਪਾਚਨ ਅਗਨੀ।',
    },
    clinicalSigns: {
      en: 'Bitter morning mouth taste, yellowish-green tongue coating, heaviness in right ribcage.',
      hi: 'प्रातःकाल मुंह में कड़वा स्वाद, जीभ पर पीली-हरी परत तथा दायीं पसली में भारीपन।',
      pa: 'ਸਵੇਰੇ ਮੂੰਹ ਦਾ ਕੌੜਾ ਸੁਆਦ, ਜੀਭ ਤੇ ਹਰੀ-ਪੀਲੀ ਪਰਤ ਅਤੇ ਪਸਲੀਆਂ ਵਿੱਚ ਭਾਰੀਪਣ।',
    },
    dietaryAdvice: {
      en: 'Warm ginger-cumin decoction, radish, light steamed vegetables; take Nat Sulph 6X.',
      hi: 'अदरक व जीरे का हल्का काढ़ा लें, भोजन में मूली व लौकी शामिल करें; नैट सल्फ ६एक्स लें।',
      pa: 'ਅਦਰਕ ਤੇ ਜੀਰੇ ਦਾ ਕੋਸਾ ਕਾੜ੍ਹਾ ਪੀਓ, ਹਲਕੀ ਖ਼ੁਰਾਕ ਲਓ; ਨੈਟ ਸਲਫ਼ ੬ਐਕਸ ਲਓ।',
    },
  },
  {
    id: 'cr_fried',
    type: 'food',
    cravingName: {
      en: 'Fried & Fatty Foods (Pakoras, Samosas, Heavy Creams)',
      hi: 'तला-भुना व चिकनाई (समोसा, पकौड़े, मक्खन-मलाई)',
      pa: 'ਤਲਿਆ-ਭੁੰਨਿਆ ਤੇ ਚਿਕਨਾਈ (ਸਮੋਸੇ, ਪਕੌੜੇ, ਮਲਾਈ)',
    },
    primarySaltId: 'kali-mur',
    companionSaltIds: ['nat-phos'],
    rootDeficiency: {
      en: 'Sluggish fat emulsification, thick fibrin accumulation, lymphatic congestion.',
      hi: 'वसा के पाचन में शिथिलता, रक्त में गाढ़े तंतुओं का संचय तथा लसीका ग्रंथि रुकावट।',
      pa: 'ਚਰਬੀ ਪਚਾਉਣ ਵਿੱਚ ਕਮਜ਼ੋਰੀ, ਖ਼ੂਨ ਵਿੱਚ ਰੇਸ਼ੇ ਦਾ ਜੰਮਣਾ ਅਤੇ ਗਲ਼ੇ ਦੀਆਂ ਗਿਲਟੀਆਂ।',
    },
    clinicalSigns: {
      en: 'Thick pasty white tongue coating, sluggish bowels, skin eruptions with milky fluid.',
      hi: 'जीभ पर गाढ़ी सफेद मलाईदार परत, कब्जियत तथा त्वचा पर सफेद मवाद वाले दाने।',
      pa: 'ਜੀਭ ਤੇ ਗਾੜ੍ਹੀ ਚਿੱਟੀ ਪਰਤ, ਕਬਜ਼ ਅਤੇ ਚਮੜੀ ਤੇ ਚਿੱਟੇ ਦਾਣੇ।',
    },
    dietaryAdvice: {
      en: 'Warm water with roasted carom seeds (ajwain); strictly reduce deep-fried foods; Kali Mur 6X.',
      hi: 'भुनी अजवाइन के साथ गुनगुना पानी लें; तले खाद्य बंद करें; काली म्यूर ६एक्स लें।',
      pa: 'ਭੁੰਨੀ ਅਜਵਾਇਣ ਨਾਲ ਕੋਸਾ ਪਾਣੀ ਲਓ; ਤਲੀਆਂ ਚੀਜ਼ਾਂ ਬੰਦ ਕਰੋ; ਕਾਲੀ ਮਿਊਰ ੬ਐਕਸ ਲਓ।',
    },
  },
  {
    id: 'cr_cold_drinks',
    type: 'food',
    cravingName: {
      en: 'Cold Drinks & Chilled Water (Ice-cold water, Sodas)',
      hi: 'अत्यधिक ठंडा पेय व बर्फ का पानी (शीतल पेय, बर्फ)',
      pa: 'ਠੰਢਾ ਪਾਣੀ ਤੇ ਬਰਫ਼ੀਲੇ ਪੇਅ (ਠੰਢਾ ਪਾਣੀ, ਸੋਡਾ)',
    },
    primarySaltId: 'ferr-phos',
    companionSaltIds: ['nat-mur'],
    rootDeficiency: {
      en: 'Vascular congestion heat, hyperaemia of stomach lining, acute tissue inflammation.',
      hi: 'रक्त वाहिकाओं में आंतरिक ऊष्मा, आमाशय की झिल्ली में जलन तथा तीव्र रक्त संकुलन।',
      pa: 'ਨਾੜੀਆਂ ਵਿੱਚ ਅੰਦਰੂਨੀ ਗਰਮੀ, ਪੇਟ ਦੀ ਜਲਣ ਅਤੇ ਤੇਜ਼ ਖ਼ੂਨ ਦੀ ਗਰਮ ਲਹਿਰ।',
    },
    clinicalSigns: {
      en: 'Red flushed tongue tip, rapid pulse, dry burning throat, feeling internal furnace.',
      hi: 'जीभ की नोक पर गहरी लाली, तेज नाड़ी, गले में जलन तथा भीतर से भभका उठना।',
      pa: 'ਜੀਭ ਦੀ ਨੋਕ ਤੇ ਲਾਲੀ, ਤੇਜ਼ ਨਬਜ਼, ਗਲੇ ਚ ਜਲਣ ਅਤੇ ਅੰਦਰੂਨੀ ਗਰਮੀ।',
    },
    dietaryAdvice: {
      en: 'Clay-pot room-temperature water with vetiver (khus) or fennel; Ferr Phos 6X.',
      hi: 'मिट्टी के घड़े का सामान्य जल, सौंफ व खस का पानी पिएं; फेरम फॉस ६एक्स लें।',
      pa: 'ਮਿੱਟੀ ਦੇ ਘੜੇ ਦਾ ਸਾਦਾ ਪਾਣੀ, ਸੌਂਫ ਦਾ ਅਰਕ ਲਓ; ਫੇਰਮ ਫ਼ਾਸ ੬ਐਕਸ ਲਓ।',
    },
  },
  {
    id: 'cr_coffee',
    type: 'food',
    cravingName: {
      en: 'Coffee & Strong Stimulants (Tea, Energy Drinks, Espresso)',
      hi: 'कॉफ़ी व तेज उत्तेजक पेय (कड़क चाय, एनर्जी ड्रिंक)',
      pa: 'ਕਾਫ਼ੀ ਤੇ ਤੇਜ਼ ਉਤੇਜਕ ਪੇਅ (ਕੜਕ ਚਾਹ, ਕੌਫ਼ੀ)',
    },
    primarySaltId: 'kali-phos',
    companionSaltIds: ['mag-phos'],
    rootDeficiency: {
      en: 'Adrenal neural collapse, potassium phosphate deficit in brain gray matter.',
      hi: 'अधिवृक्क ग्रंथि की दुर्बलता तथा मस्तिष्क के धूसर द्रव्य में पोटेशियम फॉस्फेट का अभाव।',
      pa: 'ਦਿਮਾਗ਼ ਦੇ ਸੈੱਲਾਂ ਦੀ ਭਾਰੀ ਥਕਾਵਟ ਅਤੇ ਪੋਟਾਸ਼ੀਅਮ ਫ਼ਾਸਫ਼ੇਟ ਦੀ ਭਾਰੀ ਕਮੀ।',
    },
    clinicalSigns: {
      en: 'Nervous prostration, trembling hands when hungry, brain fog, morning sluggishness.',
      hi: 'स्नायु शिथिलता, भूख लगने पर हाथों का कांपना, दिमाग में धुंध तथा सुबह उठने में भारीपन।',
      pa: 'ਨਸਾਂ ਦੀ ਕਮਜ਼ੋਰੀ, ਹੱਥਾਂ ਦਾ ਕੰਬਣਾ, ਦਿਮਾਗ਼ ਚ ਧੁੰਦਲਾਪਣ ਅਤੇ ਸਵੇਰ ਦੀ ਬੇਚੈਨੀ।',
    },
    dietaryAdvice: {
      en: 'Herbal ashwagandha and brahmi tea, soaked almonds; Kali Phos 6X in afternoon.',
      hi: 'अश्वगंधा व ब्राह्मी की चाय, रात के भीगे बादाम चबाएं; काली फॉस ६एक्स दोपहर में लें।',
      pa: 'ਅਸ਼ਵਗੰਧਾ ਤੇ ਬ੍ਰਾਹਮੀ ਦੀ ਚਾਹ, ਭਿੱਜੇ ਬਦਾਮ ਖਾਓ; ਕਾਲੀ ਫ਼ਾਸ ੬ਐਕਸ ਲਓ।',
    },
  },
  {
    id: 'cr_chocolate',
    type: 'food',
    cravingName: {
      en: 'Chocolate (Dark & Milk Chocolate Bars)',
      hi: 'चॉकलेट (डार्क व सादी चॉकलेट)',
      pa: 'ਚਾਕਲੇਟ (ਕਾਲੀ ਤੇ ਮਿੱਠੀ ਚਾਕਲੇਟ)',
    },
    primarySaltId: 'mag-phos',
    companionSaltIds: ['calc-phos'],
    rootDeficiency: {
      en: 'Cellular magnesium deficit, musculoskeletal irritability, neuromuscular tension.',
      hi: 'कोशिकीय मैग्नीशियम की कमी, मांसपेशियों में खिंचाव तथा स्नायु-पेशीय तनाव।',
      pa: 'ਸਰੀਰ ਵਿੱਚ ਮੈਗਨੀਸ਼ੀਅਮ ਦੀ ਕਮੀ, ਪੱਠਿਆਂ ਦੀ ਖਿੱਚ ਅਤੇ ਨਸਾਂ ਦਾ ਤਣਾਅ।',
    },
    clinicalSigns: {
      en: 'Muscle twitching under eye, calf cramps at night, craving cocoa before menses.',
      hi: 'आंख की पलक फड़कना, रात में पिंडलियों में ऐंठन, मासिक धर्म पूर्व चॉकलेट की तीव्र इच्छा।',
      pa: 'ਅੱਖ ਦਾ ਫੜਕਣਾ, ਪਿੰਨੀਆਂ ਵਿੱਚ ਕੜਵੱਲ ਅਤੇ ਮਾਹਵਾਰੀ ਤੋਂ ਪਹਿਲਾਂ ਚਾਕਲੇਟ ਦੀ ਭੁੱਖ।',
    },
    dietaryAdvice: {
      en: 'Pumpkin seeds, roasted flaxseeds, spinach; Mag Phos 6X dissolved in warm water.',
      hi: 'कद्दू के बीज, भुनी अलसी, पालक का सूप लें; मैग फॉस ६एक्स गर्म जल में लें।',
      pa: 'ਕੱਦੂ ਦੇ ਬੀਜ, ਭੁੰਨੀ ਅਲਸੀ ਤੇ ਪਾਲਕ ਦਾ ਸੂਪ ਲਓ; ਮੈਗ ਫ਼ਾਸ ੬ਐਕਸ ਗਰਮ ਪਾਣੀ ਚ ਲਓ।',
    },
  },

  // --- Modern Lifestyle Cravings & Screen Fatigue ---
  {
    id: 'cr_screen_reels',
    type: 'lifestyle',
    cravingName: {
      en: 'Continuous Mobile, Short Video & Screen Binge Fatigue',
      hi: 'मोबाइल, रील्स व सतत स्क्रीन थकान की तलब',
      pa: 'ਮੋਬਾਈਲ, ਰੀਲਜ਼ ਅਤੇ ਸਕ੍ਰੀਨ ਦੀ ਲਗਾਤਾਰ ਥਕਾਵਟ',
    },
    subCategory: {
      en: 'Modern Digital Lifestyle Exhaustion',
      hi: 'आधुनिक डिजिटल जीवनशैली थकावट',
      pa: 'ਆਧੁਨਿਕ ਡਿਜੀਟਲ ਜੀਵਨ-ਸ਼ੈਲੀ ਥਕਾਵਟ',
    },
    primarySaltId: 'kali-phos',
    companionSaltIds: ['mag-phos', 'calc-phos'],
    rootDeficiency: {
      en: 'Dopamine receptor exhaustion from rapid video scrolling; blue light depleting Kali Phos, ocular motor spasm draining Mag Phos, and postural text-neck draining Calc Phos.',
      hi: 'लगातार वीडियो देखने से डोपामाइन थकावट, नीली रोशनी से काली फॉस की कमी, आंखों की नसों में खिंचाव से मैग फॉस की न्यूनता तथा गर्दन के झुकाव से कैल्क फॉस का क्षरण।',
      pa: 'ਲਗਾਤਾਰ ਰੀਲਾਂ ਦੇਖਣ ਨਾਲ ਦਿਮਾਗ਼ੀ ਨਸਾਂ ਦੀ ਥਕਾਵਟ, ਅੱਖਾਂ ਦੇ ਤਣਾਅ ਨਾਲ ਮੈਗ ਫ਼ਾਸ ਦੀ ਕਮੀ ਅਤੇ ਗਰਦਨ ਦੇ ਝੁਕਾਅ ਨਾਲ ਕੈਲਕ ਫ਼ਾਸ ਦਾ ਖ਼ਾਤਮਾ।',
    },
    clinicalSigns: {
      en: 'Tired burning eyes, compulsive urge to check phone at night, brain fog, inability to read long text, tension headache.',
      hi: 'आंखों में जलन, आधी रात को फोन देखने की विवशता, सिर में भारीपन, एकाग्रता का अभाव व गर्दन का जकड़ना।',
      pa: 'ਅੱਖਾਂ ਚ ਜਲਣ, ਅੱਧੀ ਰਾਤ ਫ਼ੋਨ ਦੇਖਣ ਦੀ ਆਦਤ, ਦਿਮਾਗ਼ੀ ਧੁੰਦ ਅਤੇ ਗਰਦਨ ਦੀ ਜਕੜਨ।',
    },
    dietaryAdvice: {
      en: 'Strict screen curfew 1 hour before bed; palming relaxation for eyes; Kali Phos 6X + Mag Phos 6X in warm water at 9 PM.',
      hi: 'सोने से १ घंटा पूर्व स्क्रीन बंद रखें; आंखों पर हथेलियां रखकर विश्राम दें; रात्रि ९ बजे काली फॉस ६एक्स व मैग फॉस ६एक्स लें।',
      pa: 'ਸੌਣ ਤੋਂ ੧ ਘੰਟਾ ਪਹਿਲਾਂ ਫ਼ੋਨ ਬੰਦ ਕਰੋ; ਅੱਖਾਂ ਤੇ ਹਥੇਲੀਆਂ ਰੱਖ ਕੇ ਆਰਾਮ ਕਰੋ; ਰਾਤ ੯ ਵਜੇ ਕਾਲੀ ਫ਼ਾਸ ਤੇ ਮੈਗ ਫ਼ਾਸ ਲਓ।',
    },
  },

  // --- Unusual Cravings (Pica) ---
  {
    id: 'cr_chalk_clay',
    type: 'unusual',
    cravingName: {
      en: 'Chalk, Clay, Earth, Soil & Slate-Pencil Eating (Pica)',
      hi: 'मिट्टी, चाक, मुल्तानी मिट्टी व स्लेट बत्ती खाना',
      pa: 'ਮਿੱਟੀ, ਚਾਕ, ਗਾਚੀ ਅਤੇ ਸਲੇਟ ਖਾਣ ਦੀ ਇੱਛਾ',
    },
    subCategory: {
      en: 'Deep Skeletal Calcium Hunger',
      hi: 'गंभीर अस्थि कैल्शियम व खनिज भूख',
      pa: 'ਹੱਡੀਆਂ ਵਿੱਚ ਕੈਲਸ਼ੀਅਮ ਦੀ ਭਾਰੀ ਘਾਟ',
    },
    primarySaltId: 'calc-phos',
    companionSaltIds: ['silicea'],
    rootDeficiency: {
      en: 'Profound systemic phosphate of lime deficiency, intestinal malabsorption of minerals, chronic worm irritation.',
      hi: 'शरीर में चूने व फास्फेट की गंभीर कमी, आंतों द्वारा खनिज न सोख पाना तथा पेट में कीड़ों की संभावना।',
      pa: 'ਸਰੀਰ ਵਿੱਚ ਕੈਲਸ਼ੀਅਮ ਤੇ ਫ਼ਾਸਫ਼ੋਰਸ ਦੀ ਭਾਰੀ ਕਮੀ, ਪੇਟ ਦੇ ਕੀੜੇ ਅਤੇ ਖਣਿਜ ਜਜ਼ਬ ਨਾ ਹੋਣਾ।',
    },
    clinicalSigns: {
      en: 'Pale emaciated children or pregnant women secretly eating clay or wall plaster; delayed dentition; sunken eyes.',
      hi: 'बच्चों या गर्भवती महिलाओं द्वारा छिपकर मिट्टी व दीवार की पपड़ी खाना, दांत देर से निकलना, आंखें धंसी होना।',
      pa: 'ਬੱਚਿਆਂ ਜਾਂ ਗਰਭਵਤੀਆਂ ਵੱਲੋਂ ਚੋਰੀ ਮਿੱਟੀ ਜਾਂ ਕੰਧ ਦੀ ਪਪੜੀ ਖਾਣਾ, ਕਮਜ਼ੋਰੀ ਅਤੇ ਦੰਦਾਂ ਦੀ ਖ਼ਰਾਬੀ।',
    },
    dietaryAdvice: {
      en: 'Deworming check; sesame seeds, ragi (finger millet) porridge; Calc Phos 6X 4 tablets twice daily for 8 weeks.',
      hi: 'पेट के कीड़ों की जांच कराएं; रागी व तिल का हलवा दें; कैल्क फॉस ६एक्स ४ गोली दिन में दो बार ८ सप्ताह तक लें।',
      pa: 'ਪੇਟ ਦੇ ਕੀੜਿਆਂ ਦੀ ਜਾਂਚ ਕਰਵਾਓ; ਰਾਗੀ ਤੇ ਤਿਲ ਖੁਆਓ; ਕੈਲਕ ਫ਼ਾਸ ੬ਐਕਸ ੪ ਗੋਲੀਆਂ ਦਿਨ ਚ ਦੋ ਵਾਰ ੮ ਹਫ਼ਤੇ ਲਓ।',
    },
  },
  {
    id: 'cr_ice_frost',
    type: 'unusual',
    cravingName: {
      en: 'Chewing Ice Cubes & Refrigerator Frost (Pagophagia)',
      hi: 'बर्फ के टुकड़े व फ्रीजर की बर्फ चबाना',
      pa: 'ਬਰਫ਼ ਦੇ ਟੁਕੜੇ ਤੇ ਫਰਿੱਜ ਦੀ ਬਰਫ਼ ਚਿੱਥਣਾ',
    },
    subCategory: {
      en: 'Severe Iron / Ferritin Depletion Flag',
      hi: 'गंभीर लौह तत्व व फेरिटिन न्यूनता का संकेत',
      pa: 'ਖ਼ੂਨ ਅਤੇ ਆਇਰਨ ਦੀ ਭਾਰੀ ਕਮੀ ਦਾ ਸੰਕੇਤ',
    },
    primarySaltId: 'ferr-phos',
    companionSaltIds: ['calc-phos'],
    rootDeficiency: {
      en: 'Biochemically proven marker of clinical iron deficiency and low serum ferritin causing lingual inflammation.',
      hi: 'रक्त में फेरिटिन व हीमोग्लोबिन की गंभीर कमी का प्रमाणित संकेत, जिससे जीभ व मुंह में जलन शांत करने हेतु बर्फ की चाह होती है।',
      pa: 'ਖ਼ੂਨ ਵਿੱਚ ਆਇਰਨ ਤੇ ਫ਼ੈਰੀਟਿਨ ਦੀ ਭਾਰੀ ਘਾਟ ਦਾ ਪੱਕਾ ਸੰਕੇਤ, ਜਿਸ ਨਾਲ ਮੂੰਹ ਦੀ ਜਲਣ ਸ਼ਾਂਤ ਕਰਨ ਲਈ ਬਰਫ਼ ਖਾਣ ਦਾ ਦਿਲ ਕਰਦਾ ਹੈ।',
    },
    clinicalSigns: {
      en: 'Compulsive crunching of ice from freezer tray, spoon-shaped nails (koilonychia), shortness of breath climbing stairs.',
      hi: 'ट्रे से बर्फ निकालकर लगातार चबाना, नाखूनों का चपटा या चम्मच जैसा होना, सीढ़ी चढ़ने पर सांस फूलना।',
      pa: 'ਫਰਿੱਜ ਵਿੱਚੋਂ ਬਰਫ਼ ਕੱਢ ਕੇ ਚਿੱਥਣਾ, ਨਹੁੰਆਂ ਦਾ ਕਮਜ਼ੋਰ ਹੋਣਾ ਅਤੇ ਪੌੜੀਆਂ ਚੜ੍ਹਦਿਆਂ ਸਾਹ ਚੜ੍ਹਨਾ।',
    },
    dietaryAdvice: {
      en: 'Mandatory clinical Complete Blood Count (CBC) and serum ferritin test; Ferr Phos 6X + Calc Phos 6X alongside doctor treatment.',
      hi: 'तत्काल रक्त जांच (सम्पूर्ण रक्त गणना व सीरम फेरिटिन) कराएं; डॉक्टर के उपचार के साथ फेरम फॉस ६एक्स व कैल्क फॉस ६एक्स लें।',
      pa: 'ਤੁਰੰਤ ਖ਼ੂਨ ਦਾ ਟੈਸਟ (ਸੰਪੂਰਨ ਖ਼ੂਨ ਜਾਂਚ ਤੇ ਫ਼ੈਰੀਟਿਨ) ਕਰਵਾਓ; ਡਾਕਟਰੀ ਇਲਾਜ ਦੇ ਨਾਲ ਫ਼ੇਰਮ ਫ਼ਾਸ ੬ਐਕਸ ਤੇ ਕੈਲਕ ਫ਼ਾਸ ਲਓ।',
    },
  },
];

// -------------------------------------------------------------
// 4 CLINICAL CASE EXAMPLES
// -------------------------------------------------------------
export const CRAVING_CLINICAL_CASES: CravingClinicalCase[] = [
  {
    caseNumber: 1,
    id: 'case_child_chalk',
    title: {
      en: 'Clinical Case 1 — 8-Year-Old Child Compulsive Clay & Chalk Eating',
      hi: 'क्लिनिकल विवरण १ — ८ वर्षीय बालक में मिट्टी व चाक खाने की लत',
      pa: 'ਕਲੀਨਿਕਲ ਵੇਰਵਾ ੧ — ੮ ਸਾਲਾ ਬਾਲਕ ਵੱਲੋਂ ਮਿੱਟੀ ਤੇ ਚਾਕ ਖਾਣ ਦੀ ਸਮੱਸਿਆ',
    },
    patientProfile: {
      en: '8-year-old school child, underweight, pale complexion, delayed secondary teeth.',
      hi: '८ वर्षीय बालक, कम वजन, पीला चेहरा तथा स्थायी दांत निकलने में अत्यधिक देरी।',
      pa: '੮ ਸਾਲਾ ਸਕੂਲੀ ਬੱਚਾ, ਘੱਟ ਵਜ਼ਨ, ਪੀਲਾ ਰੰਗ ਅਤੇ ਦੰਦ ਦੇਰੀ ਨਾਲ ਨਿਕਲਣਾ।',
    },
    chiefComplaint: {
      en: 'Mother reported child secretly eating blackboard chalk and garden dirt daily; weak legs and growing pains.',
      hi: 'माता ने बताया कि बालक कक्षा का चाक व बगीचे की मिट्टी रोज छिपकर खाता था; टांगों में कमजोरी व दर्द।',
      pa: 'ਮਾਤਾ ਨੇ ਦੱਸਿਆ ਕਿ ਬੱਚਾ ਚੋਰੀ ਚਾਕ ਅਤੇ ਮਿੱਟੀ ਖਾਂਦਾ ਸੀ; ਲੱਤਾਂ ਵਿੱਚ ਕਮਜ਼ੋਰੀ ਤੇ ਦਰਦ ਰਹਿੰਦਾ ਸੀ।',
    },
    indicatedSalts: ['calc-phos'],
    potencyDosage: {
      en: 'Calcarea Phosphorica 6X, 4 tablets dissolved in warm water twice daily before meals.',
      hi: 'कैल्केरिया फॉस्फोरिका ६एक्स, ४ गोली गुनगुने जल में दिन में दो बार भोजन से पूर्व।',
      pa: 'ਕੈਲਕੇਰੀਆ ਫ਼ਾਸਫ਼ੋਰਿਕਾ ੬ਐਕਸ, ੪ ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਦਿਨ ਚ ਦੋ ਵਾਰ ਖਾਣੇ ਤੋਂ ਪਹਿਲਾਂ।',
    },
    duration: {
      en: '6 weeks consistent protocol.',
      hi: '६ सप्ताह का निरंतर सेवन।',
      pa: '੬ ਹਫ਼ਤੇ ਲਗਾਤਾਰ ਸੇਵਨ।',
    },
    clinicalOutcome: {
      en: 'Pica craving completely vanished by Day 20; appetite for healthy grains returned; leg pain stopped and child gained 1.8 kg.',
      hi: '२०वें दिन तक मिट्टी व चाक खाने की इच्छा पूर्णतः समाप्त हो गई; भूख खुली; पैरों का दर्द मिटा व बालक का वजन १.८ किग्रा बढ़ा।',
      pa: '੨੦ਵੇਂ ਦਿਨ ਮਿੱਟੀ ਖਾਣ ਦੀ ਆਦਤ ਬਿਲਕੁਲ ਹਟ ਗਈ; ਚੰਗੀ ਭੁੱਖ ਲੱਗਣ ਲੱਗੀ; ਲੱਤਾਂ ਦਾ ਦਰਦ ਮਿਟਿਆ ਤੇ ਵਜ਼ਨ ੧.੮ ਕਿਲੋ ਵਧਿਆ।',
    },
  },
  {
    caseNumber: 2,
    id: 'case_tech_reels',
    title: {
      en: 'Clinical Case 2 — 32-Year-Old Software Engineer Screen Burnout & Coffee Craving',
      hi: 'क्लिनिकल विवरण २ — ३२ वर्षीय सॉफ्टवेयर कर्मी में स्क्रीन थकान व कॉफ़ी की लत',
      pa: 'ਕਲੀਨਿਕਲ ਵੇਰਵਾ ੨ — ੩੨ ਸਾਲਾ ਸਾਫ਼ਟਵੇਅਰ ਇੰਜੀਨੀਅਰ ਸਕ੍ਰੀਨ ਥਕਾਵਟ ਤੇ ਕੌਫ਼ੀ ਦੀ ਆਦਤ',
    },
    patientProfile: {
      en: '32-year-old male, 11 hours daily screen time, sleep onset insomnia, irritable mood.',
      hi: '३२ वर्षीय पुरुष, प्रतिदिन ११ घंटे स्क्रीन कार्य, रात में नींद न आना तथा चिड़चिड़ा स्वभाव।',
      pa: '੩੨ ਸਾਲਾ ਨੌਜਵਾਨ, ਰੋਜ਼ਾਨਾ ੧੧ ਘੰਟੇ ਸਕ੍ਰੀਨ ਵਰਤੋਂ, ਰਾਤ ਨੂੰ ਨੀਂਦ ਨਾ ਆਉਣੀ ਤੇ ਗੁੱਸਾ।',
    },
    chiefComplaint: {
      en: 'Drinking 6 cups of strong espresso daily to fight brain fog; eye twitching; scrolling mobile reels until 2 AM.',
      hi: 'थकान मिटाने हेतु रोज ६ कप कड़क कॉफ़ी पीना; दाहिनी आंख का फड़कना; रात २ बजे तक मोबाइल रील्स देखना।',
      pa: 'ਥਕਾਵਟ ਦੂਰ ਕਰਨ ਲਈ ਰੋਜ਼ ੬ ਕੱਪ ਕੌਫ਼ੀ ਪੀਣੀ; ਅੱਖ ਦਾ ਫੜਕਣਾ; ਰਾਤ ੨ ਵਜੇ ਤੱਕ ਮੋਬਾਈਲ ਦੇਖਣਾ।',
    },
    indicatedSalts: ['kali-phos', 'mag-phos'],
    potencyDosage: {
      en: 'Kali Phos 6X (4 tabs at 3 PM) + Mag Phos 6X (4 tabs dissolved in warm water at 9:30 PM).',
      hi: 'काली फॉस ६एक्स (४ गोली दोपहर ३ बजे) + मैग फॉस ६एक्स (४ गोली रात्रि ९:३० बजे गुनगुने जल में)।',
      pa: 'ਕਾਲੀ ਫ਼ਾਸ ੬ਐਕਸ (੪ ਗੋਲੀਆਂ ਦੁਪਹਿਰੇ ੩ ਵਜੇ) + ਮੈਗ ਫ਼ਾਸ ੬ਐਕਸ (੪ ਗੋਲੀਆਂ ਰਾਤ ੯:੩੦ ਵਜੇ ਕੋਸੇ ਪਾਣੀ ਚ)।',
    },
    duration: {
      en: '14 days initial protocol followed by maintenance for 1 month.',
      hi: '१४ दिनों का प्राथमिक सेवन तथा १ माह तक अनुरक्षण।',
      pa: '੧੪ ਦਿਨਾਂ ਦਾ ਮੁੱਢਲਾ ਕੋਰਸ ਅਤੇ ੧ ਮਹੀਨਾ ਲਗਾਤਾਰ ਵਰਤੋਂ।',
    },
    clinicalOutcome: {
      en: 'Coffee cravings reduced to 1 gentle cup; eye twitching ceased by Day 4; natural deep sleep restored by 10:45 PM.',
      hi: 'कॉफ़ी की तलब घटकर केवल १ कप रह गई; चौथे दिन आंख का फड़कना बंद हुआ; रात्रि १०:४५ बजे गहरी स्वाभाविक नींद आने लगी।',
      pa: 'ਕੌਫ਼ੀ ਦੀ ਆਦਤ ਘਟ ਕੇ ਸਿਰਫ਼ ੧ ਕੱਪ ਰਹਿ ਗਈ; ਚੌਥੇ ਦਿਨ ਅੱਖ ਫੜਕਣੀ ਬੰਦ ਹੋਈ; ਰਾਤ ੧੦:੪੫ ਵਜੇ ਗੂੜ੍ਹੀ ਨੀਂਦ ਆਉਣ ਲੱਗੀ।',
    },
  },
  {
    caseNumber: 3,
    id: 'case_pregnancy_ice',
    title: {
      en: 'Clinical Case 3 — 27-Year-Old Pregnant Woman (Month 4) Compulsive Ice Crunching',
      hi: 'क्लिनिकल विवरण ३ — २७ वर्षीय गर्भवती (माह ४) में बर्फ चबाने की तीव्र लालसा',
      pa: 'ਕਲੀਨਿਕਲ ਵੇਰਵਾ ੩ — ੨੭ ਸਾਲਾ ਗਰਭਵਤੀ (ਚੌਥਾ ਮਹੀਨਾ) ਵੱਲੋਂ ਬਰਫ਼ ਚਿੱਥਣ ਦੀ ਸਮੱਸਿਆ',
    },
    patientProfile: {
      en: '27-year-old primigravida at 16 weeks gestation, breathlessness on minor exertion, pale conjunctiva.',
      hi: '२७ वर्षीय प्रथम गर्भाधान महिला (१६ सप्ताह), थोड़ा चलने पर सांस फूलना तथा आंखों में पीलापन।',
      pa: '੨੭ ਸਾਲਾ ਗਰਭਵਤੀ (੧੬ ਹਫ਼ਤੇ), ਥੋੜ੍ਹਾ ਤੁਰਨ ਤੇ ਸਾਹ ਚੜ੍ਹਨਾ ਅਤੇ ਅੱਖਾਂ ਚ ਪੀਲਾਪਣ।',
    },
    chiefComplaint: {
      en: 'Incessant urge to chew ice cubes from refrigerator day and night; lips pale and dry; hemoglobin 9.1 g/dL.',
      hi: 'दिन-रात फ्रीजर से बर्फ निकालकर चबाने की विवशता; सूखे पीले होंठ; हीमोग्लोबिन स्तर ९.१ ग्राम/डीएल।',
      pa: 'ਦਿਨ-ਰਾਤ ਫਰਿੱਜ ਚੋਂ ਬਰਫ਼ ਕੱਢ ਕੇ ਚਿੱਥਣ ਦੀ ਆਦਤ; ਸੁੱਕੇ ਬੁੱਲ੍ਹ; ਹੀਮੋਗਲੋਬਿਨ ੯.੧ ਗ੍ਰਾਮ।',
    },
    indicatedSalts: ['ferr-phos', 'calc-phos'],
    potencyDosage: {
      en: 'Ferrum Phos 6X (3 tabs morning) + Calc Phos 6X (3 tabs evening) alongside doctor iron therapy.',
      hi: 'फेरम फॉस ६एक्स (३ गोली प्रातः) + कैल्क फॉस ६एक्स (३ गोली सायं) डॉक्टर के आयरन के साथ।',
      pa: 'ਫੇਰਮ ਫ਼ਾਸ ੬ਐਕਸ (੩ ਗੋਲੀਆਂ ਸਵੇਰੇ) + ਕੈਲਕ ਫ਼ਾਸ ੬ਐਕਸ (੩ ਗੋਲੀਆਂ ਸ਼ਾਮ) ਡਾਕਟਰ ਦੇ ਆਇਰਨ ਨਾਲ।',
    },
    duration: {
      en: '4 weeks with repeat clinical blood test.',
      hi: '४ सप्ताह का सेवन एवं रक्त जांच की पुनरावृत्ति।',
      pa: '੪ ਹਫ਼ਤੇ ਦਾ ਸੇਵਨ ਅਤੇ ਖ਼ੂਨ ਦੀ ਮੁੜ ਜਾਂਚ।',
    },
    clinicalOutcome: {
      en: 'Ice-chewing habit completely vanished within 9 days; hemoglobin rose to 10.8 g/dL; energy level restored.',
      hi: '९वें दिन तक बर्फ चबाने की आदत पूर्णतः छूट गई; हीमोग्लोबिन बढ़कर १०.८ हो गया तथा शरीर में स्फूर्ति लौटी।',
      pa: '੯ਵੇਂ ਦਿਨ ਬਰਫ਼ ਚਿੱਥਣੀ ਬਿਲਕੁਲ ਬੰਦ ਹੋ ਗਈ; ਹੀਮੋਗਲੋਬਿਨ ਵਧ ਕੇ ੧੦.੮ ਹੋ ਗਿਆ ਅਤੇ ਸਰੀਰ ਵਿੱਚ ਤਾਕਤ ਆਈ।',
    },
  },
  {
    caseNumber: 4,
    id: 'case_executive_fried_salt',
    title: {
      en: 'Clinical Case 4 — 45-Year-Old Corporate Executive Midnight Salt & Fried Food Cravings',
      hi: 'क्लिनिकल विवरण ४ — ४५ वर्षीय अधिकारी में आधी रात को नमकीन व तले भोजन की तलब',
      pa: 'ਕਲੀਨਿਕਲ ਵੇਰਵਾ ੪ — ੪੫ ਸਾਲਾ ਅਧਿਕਾਰੀ ਵਿੱਚ ਅੱਧੀ ਰਾਤ ਤਲੇ ਤੇ ਨਮਕੀਨ ਭੋਜਨ ਦੀ ਭੁੱਖ',
    },
    patientProfile: {
      en: '45-year-old male, high stress, late-night dinners, morning acid regurgitation and sour mouth.',
      hi: '४५ वर्षीय पुरुष, उच्च मानसिक तनाव, देर रात का भोजन, प्रातः खट्टी डकारें तथा सीने में जलन।',
      pa: '੪੫ ਸਾਲਾ ਪੁਰਸ਼, ਭਾਰੀ ਮਾਨਸਿਕ ਤਣਾਅ, ਦੇਰ ਰਾਤ ਖਾਣਾ, ਸਵੇਰੇ ਖੱਟੇ ਡਕਾਰ ਅਤੇ ਛਾਤੀ ਦੀ ਜਲਣ।',
    },
    chiefComplaint: {
      en: 'Strong cravings for salty potato chips and fried snacks at 11 PM; yellow coated tongue; morning heartburn.',
      hi: 'रात्रि ११ बजे नमकीन चिप्स व तले पकौड़े खाने की अदम्य इच्छा; जीभ पर पीली परत; प्रातः खट्टा पानी मुंह में आना।',
      pa: 'ਰਾਤ ੧੧ ਵਜੇ ਨਮਕੀਨ ਚਿਪਸ ਤੇ ਤਲੀਆਂ ਚੀਜ਼ਾਂ ਖਾਣ ਦੀ ਤਲਬ; ਜੀਭ ਤੇ ਪੀਲੀ ਪਰਤ; ਛਾਤੀ ਦੀ ਜਲਣ।',
    },
    indicatedSalts: ['nat-phos', 'nat-mur'],
    potencyDosage: {
      en: 'Natrum Phos 6X (4 tabs after dinner) + Natrum Mur 6X (3 tabs morning in warm water).',
      hi: 'नैट्रम फॉस ६एक्स (४ गोली रात्रि भोजनोपरांत) + नैट्रम म्यूर ६एक्स (३ गोली प्रातः गुनगुने जल में)।',
      pa: 'ਨੈਟ੍ਰਮ ਫ਼ਾਸ ੬ਐਕਸ (੪ ਗੋਲੀਆਂ ਰਾਤ ਦੇ ਖਾਣੇ ਮਗਰੋਂ) + ਨੈਟ੍ਰਮ ਮਿਊਰ ੬ਐਕਸ (੩ ਗੋਲੀਆਂ ਸਵੇਰੇ ਕੋਸੇ ਪਾਣੀ ਚ)।',
    },
    duration: {
      en: '3 weeks protocol.',
      hi: '३ सप्ताह का अनुशासित सेवन।',
      pa: '੩ ਹਫ਼ਤੇ ਦਾ ਨਿਯਮਤ ਸੇਵਨ।',
    },
    clinicalOutcome: {
      en: 'Heartburn resolved in 5 days; midnight cravings replaced by restful sleep; tongue cleared of yellow coating.',
      hi: '५वें दिन सीने की जलन समाप्त हुई; आधी रात की भूख मिटी; गहरी नींद आई तथा जीभ की पीली परत पूर्णतः साफ हुई।',
      pa: '੫ਵੇਂ ਦਿਨ ਛਾਤੀ ਦੀ ਜਲਣ ਹਟ ਗਈ; ਅੱਧੀ ਰਾਤ ਦੀ ਭੁੱਖ ਮੁੱਕੀ; ਗੂੜ੍ਹੀ ਨੀਂਦ ਆਈ ਤੇ ਜੀਭ ਬਿਲਕੁਲ ਸਾਫ਼ ਹੋ ਗਈ।',
    },
  },
];

// -------------------------------------------------------------
// 3. 24-HOUR BODY CLOCK & 5 ELEMENTS (Pancha Mahabhuta Wheel)
// -------------------------------------------------------------
export const ORGAN_CLOCK_12_HOURS: OrganClockItem[] = [
  {
    hourRange: '03:00 – 05:00',
    startHour: 3,
    endHour: 5,
    organName: { en: 'Lungs & Prana Intake', hi: 'फेफड़े एवं प्राण संचय', pa: 'ਫੇਫੜੇ ਅਤੇ ਪ੍ਰਾਣ ਸੰਚਾਰ' },
    elementId: 'air',
    elementName: { en: 'Air (Vayu)', hi: 'वायु तत्व', pa: 'ਵਾਯੂ ਤੱਤ' },
    color: '#38BDF8',
    accentColor: '#0284C7',
    primarySaltId: 'ferr-phos',
    supportSaltId: 'kali-sulph',
    peakAction: {
      en: 'Deep oxygen distribution to every somatic cell; respiratory cleansing and dawn awakening.',
      hi: 'सम्पूर्ण शरीर में ऑक्सीजन का गहन संचरण, श्वसन नलियों की शुद्धि एवं प्रातः जागरण।',
      pa: 'ਸਾਰੇ ਸਰੀਰ ਵਿੱਚ ਆਕਸੀਜਨ ਦੀ ਸਪਲਾਈ, ਫੇਫੜਿਆਂ ਦੀ ਸਫ਼ਾਈ ਅਤੇ ਅੰਮ੍ਰਿਤ ਵੇਲੇ ਦਾ ਜਾਗਣਾ।',
    },
    emotionalState: {
      en: 'Grief release, inspiration, sacred connection to morning spiritual grace.',
      hi: 'शोक व उदासी का विसर्जन, नव प्रेरणा तथा सतगुरु की कृपा का अनुभव।',
      pa: 'ਉਦਾਸੀ ਦਾ ਖ਼ਾਤਮਾ, ਨਵੀਂ ਉਮੰਗ ਅਤੇ ਸਤਗੁਰੂ ਦੀ ਮਿਹਰ ਦਾ ਅਨੁਭਵ।',
    },
    lifestyleTip: {
      en: 'Brahma Muhurta rising; gentle pranayama; intake of lukewarm water with Ferr Phos 6X if congested.',
      hi: 'ब्रह्म मुहूर्त में उठें; शांत प्राणायाम करें; कफ होने पर फेरम फॉस ६एक्स गुनगुने जल से लें।',
      pa: 'ਅੰਮ੍ਰਿਤ ਵੇਲੇ ਉੱਠੋ; ਹੌਲੀ-ਹੌਲੀ ਸਾਹ ਲਓ; ਜ਼ੁਕਾਮ ਵੇਲੇ ਫ਼ੇਰਮ ਫ਼ਾਸ ੬ਐਕਸ ਕੋਸੇ ਪਾਣੀ ਨਾਲ ਲਓ।',
    },
  },
  {
    hourRange: '05:00 – 07:00',
    startHour: 5,
    endHour: 7,
    organName: { en: 'Large Intestine & Evacuation', hi: 'बड़ी आंत एवं मल विसर्जन', pa: 'ਵੱਡੀ ਆਂਤ ਅਤੇ ਸਫ਼ਾਈ' },
    elementId: 'earth',
    elementName: { en: 'Earth (Prithvi)', hi: 'पृथ्वी तत्व', pa: 'ਪ੍ਰਿਥਵੀ ਤੱਤ' },
    color: '#A16207',
    accentColor: '#78350F',
    primarySaltId: 'nat-mur',
    supportSaltId: 'silicea',
    peakAction: {
      en: 'Natural peristalsis, hydration absorption, physiological expulsion of digestive waste.',
      hi: 'प्राकृतिक आंत संकुचन, जल अवशोषण तथा पाचन अपशिष्ट का स्वाभाविक निष्कासन।',
      pa: 'ਆਂਤੜੀਆਂ ਦੀ ਕੁਦਰਤੀ ਹਰਕਤ, ਪਾਣੀ ਜਜ਼ਬ ਹੋਣਾ ਅਤੇ ਪੇਟ ਦਾ ਖੁੱਲ੍ਹ ਕੇ ਸਾਫ਼ ਹੋਣਾ।',
    },
    emotionalState: {
      en: 'Letting go of past baggage, mental lightness, readiness for a fresh day.',
      hi: 'पुरानी चिंताओं का त्याग, मानसिक हल्कापन तथा नवीन दिवस हेतु तत्परता।',
      pa: 'ਪੁਰਾਣੀਆਂ ਗੱਲਾਂ ਨੂੰ ਛੱਡਣਾ, ਮਨ ਦਾ ਹਲਕਾਪਣ ਅਤੇ ਨਵੇਂ ਦਿਨ ਦੀ ਖ਼ੁਸ਼ੀ।',
    },
    lifestyleTip: {
      en: 'Drink 2 glasses of warm water without forcing; walk gently; Nat Mur 6X supports mucosal flow.',
      hi: '२ गिलास गुनगुना जल बिना दबाव पिएं; थोड़ा टहलें; नैट म्यूर ६एक्स आंतों को गति देता है।',
      pa: '੨ ਗਲਾਸ ਕੋਸਾ ਪਾਣੀ ਪੀਓ; ਹਲਕੀ ਸੈਰ ਕਰੋ; ਨੈਟ ਮਿਊਰ ੬ਐਕਸ ਪੇਟ ਸਾਫ਼ ਕਰਨ ਚ ਸਹਾਈ ਹੈ।',
    },
  },
  {
    hourRange: '07:00 – 09:00',
    startHour: 7,
    endHour: 9,
    organName: { en: 'Stomach & Primary Digestion', hi: 'आमाशय एवं जठराग्नि पोषण', pa: 'ਪੇਟ ਅਤੇ ਪਾਚਨ ਅਗਨੀ' },
    elementId: 'fire',
    elementName: { en: 'Fire (Agni)', hi: 'अग्नि तत्व', pa: 'ਅਗਨੀ ਤੱਤ' },
    color: '#EF4444',
    accentColor: '#B91C1C',
    primarySaltId: 'nat-phos',
    supportSaltId: 'calc-phos',
    peakAction: {
      en: 'Gastric acid secretion peaks; optimal hour for wholesome warm breakfast assimilation.',
      hi: 'पाचक रसों का सर्वाधिक स्राव; पौष्टिक एवं गर्म प्रातःकालीन अल्पाहार हेतु सर्वोत्तम वेला।',
      pa: 'ਪਾਚਕ ਰਸਾਂ ਦਾ ਤੇਜ਼ ਵਹਾਅ; ਪੌਸ਼ਟਿਕ ਅਤੇ ਕੋਸੇ ਨਾਸ਼ਤੇ ਲਈ ਸਭ ਤੋਂ ਵਧੀਆ ਸਮਾਂ।',
    },
    emotionalState: {
      en: 'Nourishment, inner contentment, feeling grounded and emotionally fed.',
      hi: 'तृप्ति, मानसिक संतोष तथा जीवन शक्ति की अनुभूति।',
      pa: 'ਸੰਤੁਸ਼ਟੀ, ਮਨ ਦਾ ਠਹਿਰਾਅ ਅਤੇ ਜੀਵਨ ਊਰਜਾ ਦਾ ਸੰਚਾਰ।',
    },
    lifestyleTip: {
      en: 'Warm porridge or cooked grains; avoid icy smoothies; Nat Phos 6X prevents hyperacidity.',
      hi: 'गर्म दलिया या सुपाच्य भोजन लें; ठंडा भोजन न करें; नैट फॉस ६एक्स अम्लता रोकता है।',
      pa: 'ਕੋਸਾ ਦਲੀਆ ਜਾਂ ਹਲਕਾ ਭੋਜਨ ਲਓ; ਠੰਢੀਆਂ ਚੀਜ਼ਾਂ ਨਾ ਖਾਓ; ਨੈਟ ਫ਼ਾਸ ੬ਐਕਸ ਤੇਜ਼ਾਬ ਰੋਕਦਾ ਹੈ।',
    },
  },
  {
    hourRange: '09:00 – 11:00',
    startHour: 9,
    endHour: 11,
    organName: { en: 'Spleen & Pancreatic Enzymes', hi: 'तिल्ली एवं अग्न्याशय रस', pa: 'ਤਿੱਲੀ ਅਤੇ ਪਾਚਕ ਗ੍ਰੰਥੀਆਂ' },
    elementId: 'earth',
    elementName: { en: 'Earth (Prithvi)', hi: 'पृथ्वी तत्व', pa: 'ਪ੍ਰਿਥਵੀ ਤੱਤ' },
    color: '#EAB308',
    accentColor: '#A16207',
    primarySaltId: 'kali-mur',
    supportSaltId: 'nat-phos',
    peakAction: {
      en: 'Transformation of digested food into blood and muscular energy; glycogen storage.',
      hi: 'पचे हुए आहार का रक्त व मांसपेशी ऊर्जा में रूपांतरण; ग्लाइकोजन का संचय।',
      pa: 'ਖਾਧੇ ਭੋਜਨ ਦਾ ਖ਼ੂਨ ਤੇ ਪੱਠਿਆਂ ਦੀ ਤਾਕਤ ਵਿੱਚ ਬਦਲਣਾ।',
    },
    emotionalState: {
      en: 'Clarity of purpose, confidence, stability against overthinking.',
      hi: 'कर्म में स्पष्टता, आत्म-विश्वास तथा व्यर्थ की चिंताओं से मुक्ति।',
      pa: 'ਕੰਮ ਵਿੱਚ ਸਪਸ਼ਟਤਾ, ਆਤਮ-ਵਿਸ਼ਵਾਸ ਅਤੇ ਫ਼ਿਕਰਾਂ ਤੋਂ ਛੁਟਕਾਰਾ।',
    },
    lifestyleTip: {
      en: 'Peak work and study hours; avoid refined sugar spikes; Kali Mur 6X aids enzyme fluidity.',
      hi: 'कठिन कार्य व अध्ययन हेतु श्रेष्ठ समय; मीठी चीजें न खाएं; काली म्यूर ६एक्स पाचक रस सुधारता है।',
      pa: 'ਪੜ੍ਹਾਈ ਅਤੇ ਮਿਹਨਤ ਦਾ ਵਧੀਆ ਸਮਾਂ; ਮਿੱਠੇ ਤੋਂ ਬਚੋ; ਕਾਲੀ ਮਿਊਰ ੬ਐਕਸ ਲਾਭਦਾਇਕ ਹੈ।',
    },
  },
  {
    hourRange: '11:00 – 13:00',
    startHour: 11,
    endHour: 13,
    organName: { en: 'Heart & Vital Circulation', hi: 'हृदय एवं प्राण परिसंचरण', pa: 'ਦਿਲ ਅਤੇ ਖ਼ੂਨ ਦਾ ਦੌਰਾ' },
    elementId: 'fire',
    elementName: { en: 'Fire (Agni)', hi: 'अग्नि तत्व', pa: 'ਅਗਨੀ ਤੱਤ' },
    color: '#DC2626',
    accentColor: '#991B1B',
    primarySaltId: 'kali-phos',
    supportSaltId: 'ferr-phos',
    peakAction: {
      en: 'Systemic blood circulation peaks; mind is alert and joyous; spiritual heart center active.',
      hi: 'रक्त परिसंचरण अपने चरम पर; मन में चेतना व उत्साह; आध्यात्मिक हृदय केंद्र जागृत।',
      pa: 'ਖ਼ੂਨ ਦਾ ਦੌਰਾ ਤੇਜ਼; ਮਨ ਵਿੱਚ ਚੇਤਨਾ ਤੇ ਉਤਸ਼ਾਹ; ਦਿਲ ਦੀ ਸ਼ਾਂਤੀ।',
    },
    emotionalState: {
      en: 'Enthusiasm, warmth, love, avoiding heated anger or arguments.',
      hi: 'उत्साह, प्रेम, आनंद; क्रोध व व्यर्थ के विवाद से बचने का समय।',
      pa: 'ਉਤਸ਼ਾਹ, ਪਿਆਰ, ਖ਼ੁਸ਼ੀ; ਗੁੱਸੇ ਅਤੇ ਝਗੜੇ ਤੋਂ ਪਰਹੇਜ਼ ਰੱਖੋ।',
    },
    lifestyleTip: {
      en: 'Moderate lunch with calm demeanor; avoid strenuous exercise in blazing midday sun; Kali Phos 6X.',
      hi: 'शांत मन से संतुलित दोपहर का भोजन लें; कड़ी धूप में व्यायाम न करें; काली फॉस ६एक्स मन शांत रखेगा।',
      pa: 'ਸ਼ਾਂਤ ਹੋ ਕੇ ਦੁਪਹਿਰ ਦਾ ਖਾਣਾ ਖਾਓ; ਤੇਜ਼ ਧੁੱਪ ਵਿੱਚ ਭਾਰੀ ਕੰਮ ਨਾ ਕਰੋ; ਕਾਲੀ ਫ਼ਾਸ ੬ਐਕਸ ਲਓ।',
    },
  },
  {
    hourRange: '13:00 – 15:00',
    startHour: 13,
    endHour: 15,
    organName: { en: 'Small Intestine & Nutrient Sorting', hi: 'छोटी आंत एवं सार-विभाजन', pa: 'ਛੋਟੀ ਆਂਤ ਅਤੇ ਤੱਤ ਵੰਡ' },
    elementId: 'fire',
    elementName: { en: 'Fire (Agni)', hi: 'अग्नि तत्व', pa: 'ਅਗਨੀ ਤੱਤ' },
    color: '#F97316',
    accentColor: '#C2410C',
    primarySaltId: 'mag-phos',
    supportSaltId: 'nat-phos',
    peakAction: {
      en: 'Sorting the pure from the impure; micro-nutrient absorption into the capillary bloodstream.',
      hi: 'उपयोगी पोषक तत्वों का अवशोषण तथा अनुपयोगी कचरे को पृथक करने की सूक्ष्म क्रिया।',
      pa: 'ਚੰਗੇ ਤੱਤਾਂ ਨੂੰ ਖ਼ੂਨ ਵਿੱਚ ਭੇਜਣਾ ਅਤੇ ਬੇਕਾਰ ਚੀਜ਼ਾਂ ਨੂੰ ਵੱਖ ਕਰਨਾ।',
    },
    emotionalState: {
      en: 'Discernment, wisdom, identifying what serves one’s life and discarding what does not.',
      hi: 'विवेक, निर्णय शक्ति तथा सारग्राही दृष्टि का विकास।',
      pa: 'ਸਮਝ, ਸੱਚ-ਝੂਠ ਦਾ ਨਿਖੇੜਾ ਅਤੇ ਸਹੀ ਫ਼ੈਸਲੇ ਲੈਣ ਦੀ ਸਮਰੱਥਾ।',
    },
    lifestyleTip: {
      en: 'Rest for 15 minutes; sip warm water; Mag Phos 6X relieves post-lunch cramps or bloating.',
      hi: '१५ मिनट का संक्षिप्त विश्राम लें; गुनगुना पानी पिएं; मैग फॉस ६एक्स गैस व मरोड़ रोकता है।',
      pa: '੧੫ ਮਿੰਟ ਸੁਸਤਾਓ; ਕੋਸਾ ਪਾਣੀ ਪੀਓ; ਮੈਗ ਫ਼ਾਸ ੬ਐਕਸ ਅਫ਼ਾਰੇ ਤੇ ਦਰਦ ਤੋਂ ਬਚਾਉਂਦਾ ਹੈ।',
    },
  },
  {
    hourRange: '15:00 – 17:00',
    startHour: 15,
    endHour: 17,
    organName: { en: 'Urinary Bladder & Liquid Waste Flush', hi: 'मूत्राशय एवं द्रव शुद्धि', pa: 'ਮਸਾਨਾ ਅਤੇ ਪਿਸ਼ਾਬ ਪ੍ਰਣਾਲੀ' },
    elementId: 'water',
    elementName: { en: 'Water (Jal)', hi: 'जल तत्व', pa: 'ਜਲ ਤੱਤ' },
    color: '#0284C7',
    accentColor: '#0369A1',
    primarySaltId: 'nat-sulph',
    supportSaltId: 'calc-fluor',
    peakAction: {
      en: 'Filtration and flushing of metabolic acids; afternoon physiological energy reboot.',
      hi: 'अम्लीय अपशिष्ट का छनन व निष्कासन; दोपहर बाद शारीरिक ऊर्जा का पुनः संचरण।',
      pa: 'ਤੇਜ਼ਾਬੀ ਗੰਦਗੀ ਦਾ ਬਾਹਰ ਨਿਕਲਣਾ; ਦੁਪਹਿਰ ਮਗਰੋਂ ਸਰੀਰ ਵਿੱਚ ਨਵੀਂ ਤਾਜ਼ਗੀ।',
    },
    emotionalState: {
      en: 'Release of irritation, patience, restoring calm stamina.',
      hi: 'चिड़चिड़ापन शांत होना, धैर्य तथा कार्य में पुनः स्थिरता।',
      pa: 'ਗੁੱਸੇ ਤੇ ਚਿੜਚਿੜੇਪਣ ਦੀ ਸ਼ਾਂਤੀ, ਧੀਰਜ ਅਤੇ ਦੁਬਾਰਾ ਊਰਜਾ।',
    },
    lifestyleTip: {
      en: 'Drink herbal coriander or green tea; empty bladder naturally; Nat Sulph 6X dispels sluggishness.',
      hi: 'धनिया या सौंफ का कोसा पानी पिएं; पेशाब न रोकें; नैट सल्फ ६एक्स सुस्ती भगाता है।',
      pa: 'ਧਨੀਏ ਜਾਂ ਸੌਂਫ ਦਾ ਕਾੜ੍ਹਾ ਪੀਓ; ਪਿਸ਼ਾਬ ਨਾ ਰੋਕੋ; ਨੈਟ ਸਲਫ਼ ੬ਐਕਸ ਸੁਸਤੀ ਦੂਰ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    hourRange: '17:00 – 19:00',
    startHour: 17,
    endHour: 19,
    organName: { en: 'Kidneys & Deep Vital Essence (Ojas)', hi: 'वृक्क (गुर्दे) एवं ओज संचय', pa: 'ਗੁਰਦੇ ਅਤੇ ਅੰਦਰੂਨੀ ਤਾਕਤ' },
    elementId: 'water',
    elementName: { en: 'Water (Jal)', hi: 'जल तत्व', pa: 'ਜਲ ਤੱਤ' },
    color: '#0369A1',
    accentColor: '#075985',
    primarySaltId: 'calc-phos',
    supportSaltId: 'silicea',
    peakAction: {
      en: 'Preservation of congenital constitutional energy (Ojas); bone marrow rejuvenation.',
      hi: 'जन्मजात जीवन शक्ति (ओज) का संरक्षण तथा अस्थि मज्जा का पोषण।',
      pa: 'ਜਨਮਜਾਤ ਜੀਵਨ ਊਰਜਾ ਦੀ ਸਾਂਭ-ਸੰਭਾਲ ਅਤੇ ਹੱਡੀਆਂ ਦੀ ਤਾਕਤ।',
    },
    emotionalState: {
      en: 'Courage, willpower, overcoming irrational fears and doubts.',
      hi: 'साहस, आत्मबल तथा आंतरिक भय व आशंकाओं पर विजय।',
      pa: 'ਦਲੇਰੀ, ਮਨ ਦਾ ਹੌਸਲਾ ਅਤੇ ਡਰ-ਵਹਿਮਾਂ ਤੋਂ ਛੁਟਕਾਰਾ।',
    },
    lifestyleTip: {
      en: 'Light evening walk; avoid excessive salty or heavy dinners; Calc Phos 6X nourishes cellular roots.',
      hi: 'संध्या कालीन शांत भ्रमण; भारी नमक युक्त भोजन न लें; कैल्क फॉस ६एक्स जीवन शक्ति बढ़ाता है।',
      pa: 'ਸ਼ਾਮ ਦੀ ਹਲਕੀ ਸੈਰ; ਵੱਧ ਲੂਣ ਵਾਲਾ ਖਾਣਾ ਨਾ ਖਾਓ; ਕੈਲਕ ਫ਼ਾਸ ੬ਐਕਸ ਸਰੀਰ ਨੂੰ ਮਜ਼ਬੂਤ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    hourRange: '19:00 – 21:00',
    startHour: 19,
    endHour: 21,
    organName: { en: 'Pericardium & Evening Serenity', hi: 'हृदयावरण एवं सांध्य शांति', pa: 'ਦਿਲ ਦਾ ਘੇਰਾ ਅਤੇ ਸ਼ਾਮ ਦੀ ਸ਼ਾਂਤੀ' },
    elementId: 'fire',
    elementName: { en: 'Fire (Agni)', hi: 'अग्नि तत्व', pa: 'ਅਗਨੀ ਤੱਤ' },
    color: '#BE185D',
    accentColor: '#9D174D',
    primarySaltId: 'kali-phos',
    supportSaltId: 'mag-phos',
    peakAction: {
      en: 'Shielding the heart from emotional shocks; distributing relaxed blood warmth to periphery.',
      hi: 'हृदय की मानसिक आघातों से रक्षा; शरीर में शिथिलता व सुखद ऊष्मा का वितरण।',
      pa: 'ਦਿਲ ਨੂੰ ਮਾਨਸਿਕ ਸੱਟਾਂ ਤੋਂ ਬਚਾਉਣਾ; ਸਰੀਰ ਵਿੱਚ ਆਰਾਮਦਾਇਕ ਗਰਮੀ ਫੈਲਾਉਣਾ।',
    },
    emotionalState: {
      en: 'Gratitude, family bonding, inner peace and contentment.',
      hi: 'कृतज्ञता, पारिवारिक सौहार्द, आंतरिक संतोष व प्रभु स्मरण।',
      pa: 'ਸ਼ੁਕਰਾਨਾ, ਪਰਿਵਾਰਕ ਪਿਆਰ, ਮਨ ਦੀ ਸ਼ਾਂਤੀ ਤੇ ਪ੍ਰਭੂ ਭਗਤੀ।',
    },
    lifestyleTip: {
      en: 'Light supper finished by 8 PM; turn off aggressive news/screens; Kali Phos 6X calms nerves.',
      hi: 'हल्का भोजन रात्रि ८ बजे तक पूर्ण करें; तनावपूर्ण स्क्रीन बंद रखें; काली फॉस ६एक्स शांति देगा।',
      pa: 'ਰਾਤ ਦਾ ਹਲਕਾ ਖਾਣਾ ੮ ਵਜੇ ਤੱਕ ਖਾਓ; ਟੀਵੀ-ਫ਼ੋਨ ਬੰਦ ਕਰੋ; ਕਾਲੀ ਫ਼ਾਸ ੬ਐਕਸ ਸ਼ਾਂਤੀ ਦੇਵੇਗਾ।',
    },
  },
  {
    hourRange: '21:00 – 23:00',
    startHour: 21,
    endHour: 23,
    organName: { en: 'Triple Burner (San Jiao) & Metabolic Harmony', hi: 'त्रिताप एवं अंतःस्रावी संतुलन', pa: 'ਤ੍ਰਿਤਾਪ ਅਤੇ ਹਾਰਮੋਨ ਸੰਤੁਲਨ' },
    elementId: 'space',
    elementName: { en: 'Space (Akasha)', hi: 'आकाश तत्व', pa: 'ਆਕਾਸ਼ ਤੱਤ' },
    color: '#8B5CF6',
    accentColor: '#6D28D9',
    primarySaltId: 'calc-fluor',
    supportSaltId: 'mag-phos',
    peakAction: {
      en: 'Balancing body temperature, cellular fluid pressures, and autonomic nervous relaxation.',
      hi: 'शारीरिक तापमान, ग्रंथियों के स्राव एवं स्वायत्त तंत्रिका तंत्र का शांत संतुलन।',
      pa: 'ਸਰੀਰ ਦਾ ਤਾਪਮਾਨ ਠੀਕ ਰੱਖਣਾ ਅਤੇ ਨਸਾਂ ਨੂੰ ਪੂਰਾ ਆਰਾਮ ਦੇਣਾ।',
    },
    emotionalState: {
      en: 'Tranquility, non-attachment, surrendering the day’s activities to divine will.',
      hi: 'प्रशांत भाव, अनासक्ति तथा दिन भर के कर्मों को प्रभु चरणों में समर्पित करना।',
      pa: 'ਪੂਰਨ ਸ਼ਾਂਤੀ, ਮੋਹ-ਮਾਇਆ ਤੋਂ ਮੁਕਤੀ ਅਤੇ ਸਭ ਕੁਝ ਪ੍ਰਭੂ ਰਜ਼ਾ ਵਿੱਚ ਸੌਂਪਣਾ।',
    },
    lifestyleTip: {
      en: 'Bedtime preparation; silence; Mag Phos 6X in warm water untangles muscular tension.',
      hi: 'सोने की तैयारी; मौन धारण करें; मैग फॉस ६एक्स गर्म जल में लेकर मांसपेशियों को ढीला छोड़ें।',
      pa: 'ਸੌਣ ਦੀ ਤਿਆਰੀ ਕਰੋ; ਚੁੱਪ ਰਹੋ; ਮੈਗ ਫ਼ਾਸ ੬ਐਕਸ ਗਰਮ ਪਾਣੀ ਚ ਲਓ ਤਾਂ ਜੋ ਪੱਠੇ ਢਿੱਲੇ ਹੋਣ।',
    },
  },
  {
    hourRange: '23:00 – 01:00',
    startHour: 23,
    endHour: 1,
    organName: { en: 'Gallbladder & Subconscious Sorting', hi: 'पित्ताशय एवं अवचेतन शोधन', pa: 'ਪਿੱਤਾ ਅਤੇ ਨੀਂਦ ਵਿੱਚ ਸਫ਼ਾਈ' },
    elementId: 'fire',
    elementName: { en: 'Fire (Agni)', hi: 'अग्नि तत्व', pa: 'ਅਗਨੀ ਤੱਤ' },
    color: '#15803D',
    accentColor: '#166534',
    primarySaltId: 'nat-sulph',
    supportSaltId: 'calc-sulph',
    peakAction: {
      en: 'Bile concentration; processing subconscious emotional memories; cellular sleep rejuvenation.',
      hi: 'पित्त का संकेंद्रण; अवचेतन मन की स्मृतियों का परिष्कार एवं गहरी निद्रा में अंगों की मरम्मत।',
      pa: 'ਪਿੱਤ ਦਾ ਇਕੱਠਾ ਹੋਣਾ; ਸੁਪਨਿਆਂ ਰਾਹੀਂ ਮਨ ਦੀ ਸਫ਼ਾਈ ਅਤੇ ਸੈੱਲਾਂ ਦੀ ਨਵੀਂ ਮੁਰੰਮਤ।',
    },
    emotionalState: {
      en: 'Releasing suppressed resentment; forgiving all; clearing mental bitterness.',
      hi: 'मन में दबी कड़वाहट व द्वेष का विसर्जन; सर्व-क्षमा भाव।',
      pa: 'ਮਨ ਵਿੱਚੋਂ ਕਿਸੇ ਵੀ ਗਿਲੇ-ਸ਼ਿਕਵੇ ਨੂੰ ਕੱਢਣਾ ਅਤੇ ਸਾਰਿਆਂ ਨੂੰ ਮਾਫ਼ ਕਰਨਾ।',
    },
    lifestyleTip: {
      en: 'Must be asleep by 11 PM! Late waking severely damages gallbladder-liver synergy.',
      hi: 'रात्रि ११ बजे तक निद्रा में होना अनिवार्य है; देर रात जागने से पित्ताशय व यकृत रोगी होते हैं।',
      pa: 'ਰਾਤ ੧੧ ਵਜੇ ਤੱਕ ਸੌਣਾ ਬਹੁਤ ਜ਼ਰੂਰੀ ਹੈ; ਦੇਰ ਰਾਤ ਜਾਗਣ ਨਾਲ ਜਿਗਰ ਤੇ ਪਿੱਤਾ ਖ਼ਰਾਬ ਹੁੰਦਾ ਹੈ।',
    },
  },
  {
    hourRange: '01:00 – 03:00',
    startHour: 1,
    endHour: 3,
    organName: { en: 'Liver & Deep Blood Cleansing', hi: 'यकृत एवं गहन रक्त शोधन', pa: 'ਜਿਗਰ ਅਤੇ ਖ਼ੂਨ ਦੀ ਗੂੜ੍ਹੀ ਸਫ਼ਾਈ' },
    elementId: 'water',
    elementName: { en: 'Water (Jal)', hi: 'जल तत्व', pa: 'ਜਲ ਤੱਤ' },
    color: '#0F766E',
    accentColor: '#115E59',
    primarySaltId: 'calc-sulph',
    supportSaltId: 'nat-sulph',
    peakAction: {
      en: 'Comprehensive hepatic detoxification of chemical byproducts; blood regeneration.',
      hi: 'रक्त में उपस्थित सभी विजातीय द्रव्यों व विषों का यकृत द्वारा गहन शोधन एवं नव-रक्त संचय।',
      pa: 'ਖ਼ੂਨ ਵਿੱਚੋਂ ਸਾਰੇ ਜ਼ਹਿਰੀਲੇ ਤੱਤਾਂ ਨੂੰ ਸਾਫ਼ ਕਰਨਾ ਅਤੇ ਨਵੇਂ ਖ਼ੂਨ ਦੀ ਤਿਆਰੀ।',
    },
    emotionalState: {
      en: 'Deep restoration of patience, clearing anger, profound biological rebirth.',
      hi: 'धैर्य का पुनर्जागरण, क्रोध का समूल नाश तथा आत्मिक नवजीवन।',
      pa: 'ਧੀਰਜ ਦੀ ਨਵੀਂ ਤਾਕਤ, ਕ੍ਰੋਧ ਦਾ ਖ਼ਾਤਮਾ ਅਤੇ ਸਰੀਰਕ ਨਵਾਂ ਜੀਵਨ।',
    },
    lifestyleTip: {
      en: 'Deep undisturbed sleep; waking at 1–3 AM indicates liver toxicity or unresolved anger.',
      hi: 'गहरी अखंड निद्रा का समय; इस पहर आंख खुलना यकृत पर विषैले दबाव या क्रोध का संकेत है।',
      pa: 'ਗੂੜ੍ਹੀ ਬੇਰੋਕ ਨੀਂਦ; ਇਸ ਵੇਲੇ ਜਾਗ ਆਉਣੀ ਜਿਗਰ ਦੀ ਗਰਮੀ ਜਾਂ ਗੁੱਸੇ ਦਾ ਪੱਕਾ ਲੱਛਣ ਹੈ।',
    },
  },
];

// -------------------------------------------------------------
// PANCHA MAHABHUTA ELEMENTS & LINKED SALTS
// -------------------------------------------------------------
export const PANCHA_MAHABHUTA_LIST: PanchaMahabhutaElement[] = [
  {
    id: 'earth',
    name: { en: 'Earth Element', hi: 'पृथ्वी तत्व', pa: 'ਧਰਤੀ ਤੱਤ' },
    sanskritTerm: { en: 'Prithvi Mahabhuta', hi: 'पृथ्वी महाभूत', pa: 'ਪ੍ਰਿਥਵੀ ਮਹਾਭੂਤ' },
    color: '#B45309',
    bgColor: 'rgba(180, 83, 9, 0.12)',
    borderColor: 'rgba(180, 83, 9, 0.38)',
    bodyDhatu: { en: 'Asthi & Mamsa (Bones & Muscles)', hi: 'अस्थि एवं मांस धातु', pa: 'ਹੱਡੀਆਂ ਅਤੇ ਮਾਸ ਧਾਤੂ' },
    governedTissues: {
      en: 'Teeth, skeleton, joints, tendons, structural tissue architecture.',
      hi: 'दांत, कंकाल, जोड़, मांसपेशी तंतु एवं शरीर का ठोस ढांचा।',
      pa: 'ਦੰਦ, ਹੱਡੀਆਂ, ਜੋੜ, ਪੱਠੇ ਅਤੇ ਸਰੀਰ ਦਾ ਪੱਕਾ ਢਾਂਚਾ।',
    },
    linkedSalts: ['calc-fluor', 'calc-phos', 'silicea'],
    balanceMantra: {
      en: 'Stability, firmness, grounded calm, enduring patience.',
      hi: 'स्थिरता, दृढ़ता, पृथ्वी जैसी सहनशीलता एवं धैर्य।',
      pa: 'ਸਥਿਰਤਾ, ਮਜ਼ਬੂਤੀ, ਧਰਤੀ ਵਰਗਾ ਧੀਰਜ ਤੇ ਸਹਿਣਸ਼ੀਲਤਾ।',
    },
  },
  {
    id: 'water',
    name: { en: 'Water Element', hi: 'जल तत्व', pa: 'ਜਲ ਤੱਤ' },
    sanskritTerm: { en: 'Jal Mahabhuta', hi: 'जल महाभूत', pa: 'ਜਲ ਮਹਾਭੂਤ' },
    color: '#0284C7',
    bgColor: 'rgba(2, 132, 199, 0.12)',
    borderColor: 'rgba(2, 132, 199, 0.38)',
    bodyDhatu: { en: 'Rasa & Meda (Lymph & Body Fluids)', hi: 'रस एवं मेद धातु', pa: 'ਰਸ ਅਤੇ ਚਰਬੀ ਧਾਤੂ' },
    governedTissues: {
      en: 'Blood plasma, saliva, amniotic fluid, synovial joint fluid, bile, tears.',
      hi: 'रक्त द्रव, लार, गर्भ जल, जोड़ों का चिकनाई द्रव, पित्त एवं आंसू।',
      pa: 'ਖ਼ੂਨ ਦਾ ਪਾਣੀ, ਥੁੱਕ, ਗਰਭ ਜਲ, ਜੋੜਾਂ ਦੀ ਮੁਲਾਇਮਤਾ ਅਤੇ ਪਿੱਤ।',
    },
    linkedSalts: ['nat-mur', 'nat-sulph', 'calc-sulph'],
    balanceMantra: {
      en: 'Fluidity, adaptability, emotional flow, cleansing renewal.',
      hi: 'प्रवाह, अनुकूलन, भावनाओं की सहजता एवं निरंतर शुद्धि।',
      pa: 'ਵਹਾਅ, ਹਾਲਾਤਾਂ ਨਾਲ ਰਲਣਾ, ਮਨ ਦੀ ਸ਼ਾਂਤੀ ਅਤੇ ਸਫ਼ਾਈ।',
    },
  },
  {
    id: 'fire',
    name: { en: 'Fire Element', hi: 'अग्नि तत्व', pa: 'ਅਗਨੀ ਤੱਤ' },
    sanskritTerm: { en: 'Agni Mahabhuta', hi: 'अग्नि महाभूत', pa: 'ਅਗਨੀ ਮਹਾਭੂਤ' },
    color: '#DC2626',
    bgColor: 'rgba(220, 38, 38, 0.12)',
    borderColor: 'rgba(220, 38, 38, 0.38)',
    bodyDhatu: { en: 'Rakta & Tejas (Blood & Metabolic Heat)', hi: 'रक्त एवं तेजस', pa: 'ਖ਼ੂਨ ਅਤੇ ਅੰਦਰੂਨੀ ਗਰਮੀ' },
    governedTissues: {
      en: 'Hemoglobin, cellular oxidation, body temperature, digestive enzyme combustion.',
      hi: 'हीमोग्लोबिन, कोशिकीय ऑक्सीजन दहन, शारीरिक तापमान एवं पाचक अग्नि।',
      pa: 'ਹੀਮੋਗਲੋਬਿਨ, ਸੈੱਲਾਂ ਦੀ ਆਕਸੀਜਨ, ਸਰੀਰ ਦਾ ਤਾਪਮਾਨ ਤੇ ਹਾਜ਼ਮਾ।',
    },
    linkedSalts: ['ferr-phos', 'kali-phos'],
    balanceMantra: {
      en: 'Vitality, transformation, clear perception, spiritual warmth.',
      hi: 'जीवन शक्ति, रूपांतरण, तीव्र प्रज्ञा एवं अंतरात्मा का प्रकाश।',
      pa: 'ਜੀਵਨ ਊਰਜਾ, ਬਦਲਾਅ, ਚੰਗੀ ਸੋਚ ਅਤੇ ਅੰਦਰੂਨੀ ਨੂਰ।',
    },
  },
  {
    id: 'air',
    name: { en: 'Air Element', hi: 'वायु तत्व', pa: 'ਵਾਯੂ ਤੱਤ' },
    sanskritTerm: { en: 'Vayu Mahabhuta', hi: 'वायु महाभूत', pa: 'ਵਾਯੂ ਮਹਾਭੂਤ' },
    color: '#0D9488',
    bgColor: 'rgba(13, 148, 136, 0.12)',
    borderColor: 'rgba(13, 148, 136, 0.38)',
    bodyDhatu: { en: 'Prana & Majja (Nerve Impulses & Breath)', hi: 'प्राण एवं मज्जा धातु', pa: 'ਪ੍ਰਾਣ ਅਤੇ ਨਾੜੀ ਪ੍ਰਣਾਲੀ' },
    governedTissues: {
      en: 'Respiratory alveoli, nerve currents, muscle movement, peristaltic motility.',
      hi: 'फेफड़ों की कोष्ठिकाएं, तंत्रिका तरंगें, मांसपेशियों की गति एवं श्वास क्रिया।',
      pa: 'ਫੇਫੜਿਆਂ ਦੀਆਂ ਨਾੜੀਆਂ, ਨਸਾਂ ਦੀ ਹਰਕਤ, ਪੱਠਿਆਂ ਦਾ ਖਿੱਚ-ਘਟਾਅ।',
    },
    linkedSalts: ['kali-mur', 'kali-sulph'],
    balanceMantra: {
      en: 'Mobility, lightness, effortless expansion, breath awareness.',
      hi: 'गतिशीलता, हल्कापन, बाधाहीन प्रसार तथा श्वास-प्रश्वास साधना।',
      pa: 'ਚੁਸਤੀ, ਹਲਕਾਪਣ, ਖੁੱਲ੍ਹਾਪਣ ਅਤੇ ਸਾਹਾਂ ਦੀ ਸੁਰਤ।',
    },
  },
  {
    id: 'space',
    name: { en: 'Space (Ether) Element', hi: 'आकाश तत्व', pa: 'ਆਕਾਸ਼ ਤੱਤ' },
    sanskritTerm: { en: 'Akasha Mahabhuta', hi: 'आकाश महाभूत', pa: 'ਆਕਾਸ਼ ਮਹਾਭੂਤ' },
    color: '#7C3AED',
    bgColor: 'rgba(124, 58, 237, 0.12)',
    borderColor: 'rgba(124, 58, 237, 0.38)',
    bodyDhatu: { en: 'Shukra & Chitta (Consciousness & Interstices)', hi: 'शुक्र एवं चित्त अवकाश', pa: 'ਸ਼ੁੱਕਰ ਅਤੇ ਚਿੱਤ ਆਕਾਸ਼' },
    governedTissues: {
      en: 'Cellular interspaces, hollow visceral cavities, ear canal, throat, neural synapses.',
      hi: 'कोशिकाओं के मध्य का सूक्ष्म अवकाश, उदर गुहा, कान, कंठ तथा तंत्रिका संधि स्थल।',
      pa: 'ਸੈੱਲਾਂ ਵਿਚਕਾਰਲੀ ਖ਼ਾਲੀ ਥਾਂ, ਪੇਟ ਦਾ ਘੇਰਾ, ਕੰਨ, ਗਲਾ ਤੇ ਦਿਮਾਗੀ ਜੋੜ।',
    },
    linkedSalts: ['mag-phos', 'nat-phos'],
    balanceMantra: {
      en: 'Expansiveness, inner silence, pure awareness, release of contraction.',
      hi: 'अनंत विस्तार, मौन, पवित्र आत्म-बोध तथा समस्त बंधनों से मुक्ति।',
      pa: 'ਅਨੰਤ ਫੈਲਾਅ, ਅੰਦਰੂਨੀ ਸ਼ਾਂਤੀ, ਨਿਰਮਲ ਸੋਚ ਅਤੇ ਬੰਧਨ ਮੁਕਤੀ।',
    },
  },
];

// -------------------------------------------------------------
// EMOTIONAL BALANCE TRANSFORMATION
// -------------------------------------------------------------
export const EMOTIONAL_SHIFT_MAP: EmotionalShiftItem[] = [
  {
    imbalanceEmotion: { en: 'Grief, Sadness & Weeping', hi: 'शोक, उदासी एवं रोने की प्रवृत्ति', pa: 'ਸੋਗ, ਉਦਾਸੀ ਅਤੇ ਰੋਣ ਦਾ ਮਨ' },
    balancedState: { en: 'Inspiration, Sacred Surrender, Joy of Breath', hi: 'नव प्रेरणा, प्रभु समर्पण एवं आनंदमय प्राण', pa: 'ਨਵੀਂ ਉਮੰਗ, ਪ੍ਰਭੂ ਭਾਣਾ ਅਤੇ ਆਨੰਦਮਈ ਸਾਹ' },
    governingOrgan: { en: 'Lungs & Heart', hi: 'फेफड़े एवं हृदय', pa: 'ਫੇਫੜੇ ਅਤੇ ਦਿਲ' },
    element: { en: 'Air / Fire', hi: 'वायु / अग्नि', pa: 'ਵਾਯੂ / ਅਗਨੀ' },
    primarySaltId: 'nat-mur',
    synergySaltId: 'ferr-phos',
    guidance: {
      en: 'Natrum Mur restores cellular fluid equilibrium; Ferrum Phos delivers fresh oxygen to relieve somatic heart-heaviness.',
      hi: 'नैट म्यूर जल संतुलन साधता है तथा फेरम फॉस सीने में ऑक्सीजन संचरण बढ़ाकर अवसाद को मिटाता है।',
      pa: 'ਨੈਟ ਮਿਊਰ ਪਾਣੀ ਸੰਤੁਲਿਤ ਕਰਦਾ ਹੈ ਅਤੇ ਫ਼ੇਰਮ ਫ਼ਾਸ ਆਕਸੀਜਨ ਵਧਾ ਕੇ ਦਿਲ ਦਾ ਭਾਰ ਲਾਹੁੰਦਾ ਹੈ।',
    },
  },
  {
    imbalanceEmotion: { en: 'Anger, Resentment & Bitterness', hi: 'क्रोध, कटुता एवं ईर्ष्या', pa: 'ਕ੍ਰੋਧ, ਕੌੜਾਪਣ ਅਤੇ ਸਾੜਾ' },
    balancedState: { en: 'Forgiveness, Flowing Patience, Compassion', hi: 'सर्व-क्षमा, धैर्य एवं अगाध करुणा', pa: 'ਸਭ ਨੂੰ ਮਾਫ਼ੀ, ਧੀਰਜ ਅਤੇ ਬੇਅੰਤ ਦਇਆ' },
    governingOrgan: { en: 'Liver & Gallbladder', hi: 'यकृत एवं पित्ताशय', pa: 'ਜਿਗਰ ਅਤੇ ਪਿੱਤਾ' },
    element: { en: 'Water / Fire', hi: 'जल / अग्नि', pa: 'ਜਲ / ਅਗਨੀ' },
    primarySaltId: 'nat-sulph',
    synergySaltId: 'calc-sulph',
    guidance: {
      en: 'Natrum Sulph expels toxic stagnant bile from liver; Calcarea Sulph purifies blood vessels to dissolve hot temper.',
      hi: 'नैट सल्फ यकृत में रुके हुए पित्त को बाहर फेंकता है तथा कैल्क सल्फ रक्त शुद्धि कर क्रोध को शांत करता है।',
      pa: 'ਨੈਟ ਸਲਫ਼ ਰੁਕੇ ਪਿੱਤ ਨੂੰ ਬਾਹਰ ਕੱਢਦਾ ਹੈ ਅਤੇ ਕੈਲਕ ਸਲਫ਼ ਖ਼ੂਨ ਸਾਫ਼ ਕਰਕੇ ਗੁੱਸਾ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ।',
    },
  },
  {
    imbalanceEmotion: { en: 'Worry, Obsessive Overthinking & Brain Fog', hi: 'चिंता, अत्यधिक विचार एवं मानसिक धुंध', pa: 'ਚਿੰਤਾ, ਲਗਾਤਾਰ ਸੋਚਾਂ ਅਤੇ ਦਿਮਾਗੀ ਧੁੰਦ' },
    balancedState: { en: 'Mental Clarity, Grounded Decisiveness, Trust', hi: 'स्पष्ट विवेक, स्थिर निर्णय एवं अटूट विश्वास', pa: 'ਸਪਸ਼ਟ ਸੋਚ, ਪੱਕਾ ਫ਼ੈਸਲਾ ਅਤੇ ਪ੍ਰਭੂ ਭਰੋਸਾ' },
    governingOrgan: { en: 'Spleen & Stomach', hi: 'तिल्ली एवं आमाशय', pa: 'ਤਿੱਲੀ ਅਤੇ ਪੇਟ' },
    element: { en: 'Earth (Prithvi)', hi: 'पृथ्वी तत्व', pa: 'ਪ੍ਰਿਥਵੀ ਤੱਤ' },
    primarySaltId: 'kali-mur',
    synergySaltId: 'kali-phos',
    guidance: {
      en: 'Kali Mur thins thick sluggish blood; Kali Phos revitalizes brain gray matter to stop obsessive thought loops.',
      hi: 'काली म्यूर गाढ़े रक्त को तरल बनाता है तथा काली फॉस मस्तिष्क कोशिकाओं को पोषण दे विचारों की उलझन मिटाता है।',
      pa: 'ਕਾਲੀ ਮਿਊਰ ਖ਼ੂਨ ਨੂੰ ਸਾਫ਼ ਕਰਦਾ ਹੈ ਅਤੇ ਕਾਲੀ ਫ਼ਾਸ ਦਿਮਾਗ਼ੀ ਸੈੱਲਾਂ ਨੂੰ ਤਾਕਤ ਦੇ ਕੇ ਫ਼ਿਕਰ ਮਿਟਾਉਂਦਾ ਹੈ।',
    },
  },
  {
    imbalanceEmotion: { en: 'Fear, Panic & Insecurity', hi: 'भय, घबराहट एवं असुरक्षा भाव', pa: 'ਡਰ, ਘਬਰਾਹਟ ਅਤੇ ਅਸੁਰੱਖਿਆ' },
    balancedState: { en: 'Fearless Courage, Inner Anchor, Deep Faith', hi: 'निर्भयता, आत्मिक बल एवं दृढ़ आस्था', pa: 'ਨਿਰਭੈਤਾ, ਅੰਦਰੂਨੀ ਹੌਸਲਾ ਅਤੇ ਅਡੋਲ ਵਿਸ਼ਵਾਸ' },
    governingOrgan: { en: 'Kidneys & Adrenals', hi: 'वृक्क एवं अधिवृक्क ग्रंथि', pa: 'ਗੁਰਦੇ ਅਤੇ ਅੰਦਰੂਨੀ ਗ੍ਰੰਥੀਆਂ' },
    element: { en: 'Water (Jal)', hi: 'जल तत्व', pa: 'ਜਲ ਤੱਤ' },
    primarySaltId: 'calc-phos',
    synergySaltId: 'silicea',
    guidance: {
      en: 'Calcarea Phos restores depleted vital bone essence; Silicea builds spiritual grit and nervous fortitude.',
      hi: 'कैल्क फॉस ओज व जीवन ऊर्जा की रक्षा करता है तथा सिलीशिया स्नायुओं को फौलादी संबल प्रदान करता है।',
      pa: 'ਕੈਲਕ ਫ਼ਾਸ ਜੀਵਨ ਸ਼ਕਤੀ ਵਧਾਉਂਦਾ ਹੈ ਅਤੇ ਸਿਲੀਸ਼ੀਆ ਨਸਾਂ ਨੂੰ ਮਜ਼ਬੂਤ ਕਰਕੇ ਡਰ ਕੱਢਦਾ ਹੈ।',
    },
  },
  {
    imbalanceEmotion: { en: 'Restlessness, Impatience & Muscle Spasm', hi: 'बेचैनी, अधीरता एवं मांसपेशियों का तनाव', pa: 'ਬੇਚੈਨੀ, ਕਾਹਲ ਅਤੇ ਪੱਠਿਆਂ ਦੀ ਖਿੱਚ' },
    balancedState: { en: 'Deep Relaxation, Joyful Serenity, Centered Ease', hi: 'गहन विश्राम, आनंदमयी शांति एवं सहजता', pa: 'ਗੂੜ੍ਹਾ ਆਰਾਮ, ਖੇੜਾ ਅਤੇ ਸਹਿਜ ਅਵਸਥਾ' },
    governingOrgan: { en: 'Heart & Small Intestine', hi: 'हृदय एवं छोटी आंत', pa: 'ਦਿਲ ਅਤੇ ਛੋਟੀ ਆਂਤ' },
    element: { en: 'Fire / Space', hi: 'अग्नि / आकाश', pa: 'ਅਗਨੀ / ਆਕਾਸ਼' },
    primarySaltId: 'mag-phos',
    synergySaltId: 'kali-phos',
    guidance: {
      en: 'Mag Phos directly relaxes motor nerve endings; Kali Phos replenishes electric nervous stamina.',
      hi: 'मैग फॉस ऐंठन व कंपन को तुरंत शांत करता है तथा काली फॉस तंत्रिका तंत्र को स्थिर ऊर्जा देता है।',
      pa: 'ਮੈਗ ਫ਼ਾਸ ਖਿੱਚ ਤੇ ਕੰਬਣੀ ਨੂੰ ਰੋਕਦਾ ਹੈ ਅਤੇ ਕਾਲੀ ਫ਼ਾਸ ਨਸਾਂ ਨੂੰ ਸਥਿਰ ਤਾਕਤ ਦਿੰਦਾ ਹੈ।',
    },
  },
];

// -------------------------------------------------------------
// MORNING-TO-NIGHT SCHEDULE
// -------------------------------------------------------------
export const MORNING_TO_NIGHT_SCHEDULE: DailyScheduleSlot[] = [
  {
    timeWindow: '05:30 – 06:30',
    periodName: { en: 'Dawn Awakening & Brahma Muhurta', hi: 'उषाकाल जागरण एवं ब्रह्म मुहूर्त', pa: 'ਅੰਮ੍ਰਿਤ ਵੇਲਾ ਜਾਗਣਾ' },
    phase: { en: 'Cleansing & Pranic Ignition', hi: 'शुद्धि एवं प्राण दीपन', pa: 'ਸਫ਼ਾਈ ਅਤੇ ਪ੍ਰਾਣ ਜਾਗ੍ਰਿਤੀ' },
    saltProtocol: {
      en: 'Natrum Muriaticum 6X (2 tablets on tongue) with 2 glasses of lukewarm water.',
      hi: 'नैट्रम म्यूरिएटिकम ६एक्स (२ गोली जीभ पर) २ गिलास गुनगुने जल के साथ।',
      pa: 'ਨੈਟ੍ਰਮ ਮਿਊਰੀਏਟਿਕਮ ੬ਐਕਸ (੨ ਗੋਲੀਆਂ ਜੀਭ ਤੇ) ੨ ਗਲਾਸ ਕੋਸੇ ਪਾਣੀ ਨਾਲ।',
    },
    lifestyleGuideline: {
      en: 'Silent gratitude, natural morning evacuation without straining, 10 minutes deep belly breathing.',
      hi: 'प्रभु स्मरण, बिना जोर लगाए स्वाभाविक शौच विसर्जन तथा १० मिनट गहरा शांत प्राणायाम।',
      pa: 'ਸਤਗੁਰੂ ਦਾ ਸ਼ੁਕਰਾਨਾ, ਪੇਟ ਦੀ ਕੁਦਰਤੀ ਸਫ਼ਾਈ ਅਤੇ ੧੦ ਮਿੰਟ ਸ਼ਾਂਤ ਸਾਹ ਦਾ ਅਭਿਆਸ।',
    },
    suggestedSalts: ['nat-mur', 'ferr-phos'],
  },
  {
    timeWindow: '07:30 – 08:30',
    periodName: { en: 'Morning Nourishment (Breakfast)', hi: 'प्रातःकालीन अल्पाहार एवं जठराग्नि', pa: 'ਸਵੇਰ ਦਾ ਨਾਸ਼ਤਾ ਤੇ ਪਾਚਨ' },
    phase: { en: 'Assimilation & Acid Balance', hi: 'अवशोषण एवं अम्ल संतुलन', pa: 'ਪੋਸ਼ਣ ਅਤੇ ਤੇਜ਼ਾਬ ਸੰਤੁਲਨ' },
    saltProtocol: {
      en: 'Natrum Phosphoricum 6X (3 tablets) 10 minutes after warm breakfast.',
      hi: 'नैट्रम फॉस्फोरिकम ६एक्स (३ गोली) गर्म नाश्ते के १० मिनट उपरांत।',
      pa: 'ਨੈਟ੍ਰਮ ਫ਼ਾਸਫ਼ੋਰਿਕਮ ੬ਐਕਸ (੩ ਗੋਲੀਆਂ) ਕੋਸੇ ਨਾਸ਼ਤੇ ਤੋਂ ੧੦ ਮਿੰਟ ਬਾਅਦ।',
    },
    lifestyleGuideline: {
      en: 'Fresh warm cooked grains (oatmeal, poha, dahlia); avoid cold milkshakes or excess sugar.',
      hi: 'गर्म दलिया, पोहा या सुपाच्य अन्न लें; ठंडा दूध या अत्यधिक मीठा न लें।',
      pa: 'ਗਰਮ ਦਲੀਆ ਜਾਂ ਹਲਕਾ ਨਾਸ਼ਤਾ ਲਓ; ਠੰਢੀਆਂ ਚੀਜ਼ਾਂ ਜਾਂ ਵੱਧ ਮਿੱਠੇ ਤੋਂ ਬਚੋ।',
    },
    suggestedSalts: ['nat-phos', 'calc-phos'],
  },
  {
    timeWindow: '12:30 – 13:30',
    periodName: { en: 'Midday Meal (Lunch)', hi: 'मध्याह्न भोजन एवं मुख्य ऊर्जा', pa: 'ਦੁਪਹਿਰ ਦਾ ਮੁੱਖ ਭੋਜਨ' },
    phase: { en: 'Peak Digestion & Blood Vitality', hi: 'चरम पाचन एवं रक्त संचरण', pa: 'ਤੇਜ਼ ਹਾਜ਼ਮਾ ਅਤੇ ਖ਼ੂਨ ਦੀ ਤਾਕਤ' },
    saltProtocol: {
      en: 'Ferrum Phosphoricum 6X + Magnesia Phosphorica 6X (2 tablets each) dissolved in water.',
      hi: 'फेरम फॉस्फोरिकम ६एक्स + मैग्नेशिया फॉस्फोरिका ६एक्स (२-२ गोली) जल में घोलकर।',
      pa: 'ਫੇਰਮ ਫ਼ਾਸਫ਼ੋਰਿਕਮ ੬ਐਕਸ + ਮੈਗਨੇਸ਼ੀਆ ਫ਼ਾਸਫ਼ੋਰਿਕਾ ੬ਐਕਸ (੨-੨ ਗੋਲੀਆਂ) ਪਾਣੀ ਵਿੱਚ।',
    },
    lifestyleGuideline: {
      en: 'Eat in peaceful silence; sit in Vajrasana for 5 minutes; short 15-minute eye-rest.',
      hi: 'शांत मन से भोजन करें; भोजनोपरांत ५ मिनट वज्रासन में बैठें; १५ मिनट आंखों को विश्राम दें।',
      pa: 'ਸ਼ਾਂਤੀ ਨਾਲ ਖਾਣਾ ਖਾਓ; ੫ ਮਿੰਟ ਵਜਰਾਸਨ ਲਗਾਓ; ੧੫ ਮਿੰਟ ਅੱਖਾਂ ਮੀਚ ਕੇ ਆਰਾਮ ਕਰੋ।',
    },
    suggestedSalts: ['ferr-phos', 'mag-phos'],
  },
  {
    timeWindow: '17:00 – 18:00',
    periodName: { en: 'Evening Revival & Fatigue Defense', hi: 'सांध्य नवजीवन एवं थकान निवारण', pa: 'ਸ਼ਾਮ ਦੀ ਤਾਜ਼ਗੀ ਤੇ ਥਕਾਵਟ ਮੁਕਤੀ' },
    phase: { en: 'Neural Restoration & Kidney Care', hi: 'स्नायु पोषण एवं वृक्क सुरक्षा', pa: 'ਨਸਾਂ ਦੀ ਤਾਕਤ ਤੇ ਗੁਰਦਾ ਸੰਭਾਲ' },
    saltProtocol: {
      en: 'Kali Phosphoricum 6X (3 tablets on tongue) with a cup of warm herbal water.',
      hi: 'काली फॉस्फोरिकम ६एक्स (३ गोली जीभ पर) एक कप गुनगुने सौंफ के पानी के साथ।',
      pa: 'ਕਾਲੀ ਫ਼ਾਸਫ਼ੋਰਿਕਮ ੬ਐਕਸ (੩ ਗੋਲੀਆਂ ਜੀਭ ਤੇ) ਇੱਕ ਕੱਪ ਕੋਸੇ ਸੌਂਫ ਦੇ ਪਾਣੀ ਨਾਲ।',
    },
    lifestyleGuideline: {
      en: 'Step away from computer/phone; 20 minutes walking in fresh air; let go of workplace tension.',
      hi: 'मोबाइल व कंप्यूटर स्क्रीन बंद करें; २० मिनट खुली हवा में टहलें; कार्यस्थल की चिंता छोड़ें।',
      pa: 'ਮੋਬਾਈਲ ਤੇ ਸਕ੍ਰੀਨ ਤੋਂ ਦੂਰ ਹੋਵੋ; ੨੦ ਮਿੰਟ ਖੁੱਲ੍ਹੀ ਹਵਾ ਚ ਟਹਿਲੋ; ਕੰਮ ਦਾ ਤਣਾਅ ਛੱਡੋ।',
    },
    suggestedSalts: ['kali-phos', 'nat-sulph'],
  },
  {
    timeWindow: '21:30 – 22:30',
    periodName: { en: 'Night Wind-Down & Deep Slumber', hi: 'रात्रि विश्राम एवं गहन निद्रा', pa: 'ਰਾਤ ਦਾ ਆਰਾਮ ਤੇ ਗੂੜ੍ਹੀ ਨੀਂਦ' },
    phase: { en: 'Muscular Release & Cellular Repair', hi: 'मांसपेशी शिथिलता एवं कोशिकीय मरम्मत', pa: 'ਪੱਠਿਆਂ ਦੀ ਢਿੱਲ ਤੇ ਸੈੱਲਾਂ ਦੀ ਮੁਰੰਮਤ' },
    saltProtocol: {
      en: 'Magnesia Phosphorica 6X (4 tablets dissolved in 30 ml hot water, sipped slowly).',
      hi: 'मैग्नेशिया फॉस्फोरिका ६एक्स (४ गोली ३० मिलीलीटर गर्म जल में घोलकर घूंट-घूंट पिएं)।',
      pa: 'ਮੈਗਨੇਸ਼ੀਆ ਫ਼ਾਸਫ਼ੋਰਿਕਾ ੬ਐਕਸ (੪ ਗੋਲੀਆਂ ੩੦ ਮਿਲੀਲੀਟਰ ਗਰਮ ਪਾਣੀ ਚ ਘੋਲ ਕੇ ਪੀਓ)।',
    },
    lifestyleGuideline: {
      en: 'No screens in bedroom; read Satguru Kabir Saheb spiritual couplets; lights out by 10:30 PM.',
      hi: 'शयनकक्ष में कोई स्क्रीन न रखें; सतगुरु कबीर साहेब के दोहों का मनन करें; रात्रि १०:३० बजे तक सोएं।',
      pa: 'ਕਮਰੇ ਵਿੱਚ ਫ਼ੋਨ ਨਾ ਰੱਖੋ; ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੇ ਦੋਹੇ ਪੜ੍ਹੋ; ਰਾਤ ੧੦:੩੦ ਵਜੇ ਤੱਕ ਸੌਂ ਜਾਓ।',
    },
    suggestedSalts: ['mag-phos', 'calc-sulph'],
  },
];
