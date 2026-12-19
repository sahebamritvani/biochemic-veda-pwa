import React, { useState, useEffect } from 'react';
import {
  User,
  Sparkles,
  CheckCircle2,
  Save,
  RotateCcw,
  BookOpen,
  HeartHandshake,
  ArrowRight,
  Flame,
  Wind,
  Droplets,
  Activity,
  Award,
} from 'lucide-react';
import { Language, PatientProfile, PrakritiType, VaultTab } from '../types';
import { TISSUE_SALTS } from '../data/saltsData';

interface VaultProfileProps {
  lang: Language;
  onNavigateVault: (tab: VaultTab, preselectedSaltId?: string) => void;
  playChime?: () => void;
}

interface Question {
  id: string;
  topic: { en: string; hi: string; pa: string };
  question: { en: string; hi: string; pa: string };
  options: {
    vata: { en: string; hi: string; pa: string };
    pitta: { en: string; hi: string; pa: string };
    kapha: { en: string; hi: string; pa: string };
  };
}

const PRAKRITI_QUESTIONS: Question[] = [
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

export const VaultProfile: React.FC<VaultProfileProps> = ({
  lang,
  onNavigateVault,
  playChime,
}) => {
  // Saved patient profile state
  const [profile, setProfile] = useState<PatientProfile>(() => {
    try {
      const saved = localStorage.getItem('biochem_patient_profile');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {
      id: 'profile_default',
      name: '',
      age: 32,
      gender: 'Female',
      prakriti: 'Vata-Pitta',
      prakritiScores: { vata: 40, pitta: 40, kapha: 20 },
      primaryComplaints: '',
      preferredPotency: '6X',
      notes: '',
      updatedAt: new Date().toISOString(),
    };
  });

  // Questionnaire answers map: questionId -> 'vata' | 'pitta' | 'kapha'
  const [answers, setAnswers] = useState<Record<string, 'vata' | 'pitta' | 'kapha'>>(() => {
    try {
      const saved = localStorage.getItem('biochem_prakriti_answers');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {
      frame: 'pitta',
      skin: 'vata',
      digestion: 'pitta',
      mind: 'vata',
      sleep: 'vata',
      weather: 'pitta',
    };
  });

  const [activeTab, setActiveTab] = useState<'details' | 'questionnaire' | 'remedies'>('details');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Recalculate Prakriti scores whenever answers change
  const calculatePrakriti = (currentAnswers: Record<string, 'vata' | 'pitta' | 'kapha'>) => {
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

  const handleSelectAnswer = (qId: string, val: 'vata' | 'pitta' | 'kapha') => {
    const updated = { ...answers, [qId]: val };
    setAnswers(updated);
    try {
      localStorage.setItem('biochem_prakriti_answers', JSON.stringify(updated));
    } catch {
      // ignore
    }

    const { prakriti, scores } = calculatePrakriti(updated);
    setProfile((prev) => ({
      ...prev,
      prakriti,
      prakritiScores: scores,
      updatedAt: new Date().toISOString(),
    }));
    playChime?.();
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: PatientProfile = {
      ...profile,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem('biochem_patient_profile', JSON.stringify(updated));
    } catch {
      // ignore
    }
    setSaveSuccess(true);
    playChime?.();
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handleResetQuestionnaire = () => {
    const defaults: Record<string, 'vata' | 'pitta' | 'kapha'> = {
      frame: 'vata',
      skin: 'pitta',
      digestion: 'pitta',
      mind: 'vata',
      sleep: 'kapha',
      weather: 'vata',
    };
    setAnswers(defaults);
    const { prakriti, scores } = calculatePrakriti(defaults);
    setProfile((prev) => ({
      ...prev,
      prakriti,
      prakritiScores: scores,
    }));
    playChime?.();
  };

  // Recommended Tissue Salts based on Prakriti
  const getRecommendedSalts = (prakritiType: string) => {
    if (prakritiType.includes('Vata')) {
      return [
        { id: 'calc-phos', reason: { en: 'Rebuilds vital cellular vitality & nervous tissue', hi: 'स्नायु व अस्थि कोशिकाओं का पोषण', pa: 'ਨਾੜੀਆਂ ਤੇ ਹੱਡੀਆਂ ਦਾ ਪੋਸ਼ਣ' } },
        { id: 'mag-phos', reason: { en: 'Relieves spasms, neuralgia and nervous cramping', hi: 'ऐंठन, स्नायु शूल व नसों के दर्द में शांतिकारक', pa: 'ਕੜਵੱਲ ਤੇ ਨਸਾਂ ਦੇ ਦਰਦ ਚ ਰਾਹਤ' } },
        { id: 'kali-phos', reason: { en: 'Soothes nervous exhaustion, anxiety and insomnia', hi: 'मानसिक थकावट, अनिद्रा व तनाव दूर करता है', pa: 'ਮਾਨਸਿਕ ਥਕਾਵਟ ਤੇ ਬੇਚੈਨੀ ਲਈ ਅੰਮ੍ਰਿਤ' } },
      ];
    }
    if (prakritiType.includes('Pitta')) {
      return [
        { id: 'ferr-phos', reason: { en: 'Dispels cellular heat, vascular congestion and fever', hi: 'आंतरिक दाह, पित्त ज्वर व रक्त संकुलन नाशक', pa: 'ਅੰਦਰੂਨੀ ਗਰਮੀ ਤੇ ਖੂਨ ਦੀ ਸੋਜ ਦੂਰ ਕਰਦਾ ਹੈ' } },
        { id: 'nat-phos', reason: { en: 'Neutralizes hyperacidity, sour bile and uric acid', hi: 'अम्लपित्त, खट्टी डकारें व यूरिक एसिड संतुलित करता है', pa: 'ਤੇਜ਼ਾਬੀਪਨ ਤੇ ਖੱਟੇ ਡਕਾਰਾਂ ਦਾ ਨਿਵਾਰਨ' } },
        { id: 'nat-mur', reason: { en: 'Maintains osmotic hydration balance and cools mucosa', hi: 'कोशिकीय जल संतुलन व शुष्कता का शमन', pa: 'ਸਰੀਰਕ ਪਾਣੀ ਦਾ ਸੰਤੁਲਨ ਬਣਾਉਂਦਾ ਹੈ' } },
      ];
    }
    // Kapha or others
    return [
      { id: 'kali-mur', reason: { en: 'Clears sluggish lymphatic congestion & thick exudates', hi: 'कफ, बलगम व लसीका संकुलन का शोधन', pa: 'ਬਲਗਮ ਤੇ ਲਸੀਕਾ ਗ੍ਰੰਥੀਆਂ ਦੀ ਸਫ਼ਾਈ' } },
      { id: 'calc-fluor', reason: { en: 'Restores elastic tonicity to relaxed heavy tissues', hi: 'शिथिल ऊतकों में लचीलापन व दृढ़ता लाता है', pa: 'ਢਿੱਲੇ ਟਿਸ਼ੂਆਂ ਚ ਲਚਕ ਤੇ ਤਾਕਤ ਭਰਦਾ ਹੈ' } },
      { id: 'nat-sulph', reason: { en: 'Eliminates excess water, stimulates sluggish liver', hi: 'शरीर से अतिरिक्त जल व पित्त का निष्कासन', pa: 'ਵੱਧ ਪਾਣੀ ਕੱਢਦਾ ਹੈ ਤੇ ਜਿਗਰ ਸੁਧਾਰਦਾ ਹੈ' } },
    ];
  };

  const recSalts = getRecommendedSalts(profile.prakriti);

  const labels = {
    en: {
      title: 'Patient Profile & Prakriti Constitution',
      sub: 'Manage primary patient demographics and discover constitutional dosha balance for precision prescribing.',
      tabDetails: 'Patient Details',
      tabQuiz: 'Prakriti Questionnaire',
      tabRemedies: 'Constitutional Salts',
      nameLabel: 'Patient Full Name',
      namePlaceholder: 'e.g. Smt. Gayatri Devi',
      ageLabel: 'Age (Years)',
      genderLabel: 'Gender',
      prakritiLabel: 'Ayurvedic Prakriti (Constitution)',
      complaintLabel: 'Primary Chronic Complaints / Health Goals',
      complaintPlaceholder: 'e.g. Recurrent nervous tension, insomnia, hyperacidity...',
      potencyLabel: 'Preferred Standard Potency',
      notesLabel: 'Clinical Notes & Idiosyncrasies',
      saveBtn: 'Save Patient Profile',
      savedToast: 'Patient Profile Saved Securely!',
      applyToNotebookBtn: 'Open Rx Notebook with this Patient',
      calculatedPrakriti: 'Calculated Constitution:',
      vataTitle: 'Vata (Air & Ether)',
      pittaTitle: 'Pitta (Fire & Water)',
      kaphaTitle: 'Kapha (Earth & Water)',
      resetQuestions: 'Reset Assessment',
      recSaltsTitle: 'Targeted Tissue Salts for this Constitution',
      recSaltsSub: 'Based on Dr. Schüssler principles harmonized with Ayurvedic Tridosha balance:',
      prescribeSalt: 'Prescribe in Notebook',
    },
    hi: {
      title: 'रोगी परिचय व प्रकृति निदान (Profile)',
      sub: 'रोगी का विवरण सुरक्षित करें और सटीक द्वादश लवण चिकित्सा हेतु त्रिदोष प्रकृति का निर्धारण करें।',
      tabDetails: 'रोगी विवरण',
      tabQuiz: 'प्रकृति प्रश्नावली',
      tabRemedies: 'दोष-अनुकूल लवण',
      nameLabel: 'रोगी का पूरा नाम',
      namePlaceholder: 'उदा. श्रीमती गायत्री देवी',
      ageLabel: 'आयु (वर्ष)',
      genderLabel: 'लिंग',
      prakritiLabel: 'आयुर्वेदिक प्रकृति (Constitution)',
      complaintLabel: 'मुख्य स्वास्थ्य समस्या / लक्षण',
      complaintPlaceholder: 'उदा. मानसिक तनाव, अनिद्रा, अम्लपित्त, सिरदर्द...',
      potencyLabel: 'मानक पसंदीदा पोटेन्सी',
      notesLabel: 'चिकित्सकीय विशेष टिप्पणियाँ',
      saveBtn: 'रोगी प्रोफाइल सहेजें',
      savedToast: 'रोगी प्रोफाइल सफलतापूर्वक सहेजी गई!',
      applyToNotebookBtn: 'इस रोगी का पर्चा दैनिकी में बनाएं',
      calculatedPrakriti: 'निर्धारित प्रकृति:',
      vataTitle: 'वात (वायु व आकाश)',
      pittaTitle: 'पित्त (अग्नि व जल)',
      kaphaTitle: 'कफ (पृथ्वी व जल)',
      resetQuestions: 'पुनः प्रारंभ करें',
      recSaltsTitle: 'इस प्रकृति हेतु विशिष्ट ऊतक लवण',
      recSaltsSub: 'डॉ. शूसलर व वैदिक त्रिदोष साम्यावस्था के अनुसार अनुशंसित लवण:',
      prescribeSalt: 'पर्चे में जोड़ें',
    },
    pa: {
      title: 'ਮਰੀਜ਼ ਪ੍ਰੋਫਾਈਲ ਤੇ ਪ੍ਰਕ੍ਰਿਤੀ ਨਿਰਧਾਰਨ',
      sub: 'ਮਰੀਜ਼ ਦੇ ਵੇਰਵੇ ਸੰਭਾਲੋ ਅਤੇ ਸਹੀ ਬਾਇਓਕੈਮਿਕ ਦਵਾਈਆਂ ਲਈ ਤ੍ਰਿਦੋਸ਼ ਪ੍ਰਕ੍ਰਿਤੀ ਦੀ ਜਾਂਚ ਕਰੋ।',
      tabDetails: 'ਮਰੀਜ਼ ਵੇਰਵੇ',
      tabQuiz: 'ਪ੍ਰਕ੍ਰਿਤੀ ਪ੍ਰਸ਼ਨਾਵਲੀ',
      tabRemedies: 'ਅਨੁਕੂਲ ਲੂਣ',
      nameLabel: 'ਮਰੀਜ਼ ਦਾ ਪੂਰਾ ਨਾਂ',
      namePlaceholder: 'ਜਿਵੇਂ: ਸ੍ਰੀਮਤੀ ਗਾਇਤਰੀ ਦੇਵੀ',
      ageLabel: 'ਉਮਰ (ਸਾਲ)',
      genderLabel: 'ਲਿੰਗ',
      prakritiLabel: 'ਆਯੁਰਵੈਦਿਕ ਪ੍ਰਕ੍ਰਿਤੀ',
      complaintLabel: 'ਮੁੱਖ ਲੱਛਣ ਤੇ ਰੋਗ',
      complaintPlaceholder: 'ਜਿਵੇਂ: ਮਾਨਸਿਕ ਤਣਾਅ, ਬੇਚੈਨੀ, ਤੇਜ਼ਾਬੀਪਨ...',
      potencyLabel: 'ਪਸੰਦੀਦਾ ਪੋਟੈਂਸੀ',
      notesLabel: 'ਡਾਕਟਰੀ ਨੋਟਸ',
      saveBtn: 'ਪ੍ਰੋਫਾਈਲ ਸੰਭਾਲੋ',
      savedToast: 'ਮਰੀਜ਼ ਪ੍ਰੋਫਾਈਲ ਸੰਭਾਲੀ ਗਈ!',
      applyToNotebookBtn: 'ਇਸ ਮਰੀਜ਼ ਦਾ ਪਰਚਾ ਡਾਇਰੀ ਚ ਬਣਾਓ',
      calculatedPrakriti: 'ਨਿਰਧਾਰਿਤ ਪ੍ਰਕ੍ਰਿਤੀ:',
      vataTitle: 'ਵਾਤ (ਹਵਾ ਤੇ ਅਕਾਸ਼)',
      pittaTitle: 'ਪਿੱਤ (ਅਗਨੀ ਤੇ ਪਾਣੀ)',
      kaphaTitle: 'ਕਫ਼ (ਮਿੱਟੀ ਤੇ ਪਾਣੀ)',
      resetQuestions: 'ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ',
      recSaltsTitle: 'ਇਸ ਪ੍ਰਕ੍ਰਿਤੀ ਲਈ ਖਾਸ ਬਾਇਓਕੈਮਿਕ ਲੂਣ',
      recSaltsSub: 'ਡਾ. ਸ਼ੂਸਲਰ ਤੇ ਵੈਦਿਕ ਸਿਧਾਂਤ ਅਨੁਸਾਰ ਜ਼ਰੂਰੀ ਲੂਣ:',
      prescribeSalt: 'ਨੁਸਖੇ ਚ ਸ਼ਾਮਲ ਕਰੋ',
    },
  }[lang];

  return (
    <div className="w-full pb-16 space-y-4">
      {/* Header Banner */}
      <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-600 to-teal-800 flex items-center justify-center text-white shadow-xs">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black font-serif text-[var(--text-main)]">
                {labels.title}
              </h2>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                {labels.sub}
              </p>
            </div>
          </div>

          {/* Quick Prakriti Badge */}
          <div className="flex items-center gap-2 bg-[var(--bg-card-sub)] px-3 py-1.5 rounded-xl border border-[var(--border-color)] self-start sm:self-auto">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <div className="text-left">
              <span className="text-[10px] text-[var(--text-muted)] block font-semibold leading-tight">
                {labels.calculatedPrakriti}
              </span>
              <span className="text-xs font-bold text-amber-800 dark:text-amber-300">
                {profile.prakriti}
              </span>
            </div>
          </div>
        </div>

        {/* Tab Switcher: Details vs Questionnaire vs Constitutional Remedies */}
        <div className="flex items-center gap-1.5 mt-4 pt-3 border-t border-[var(--border-color)] overflow-x-auto">
          <button
            onClick={() => {
              setActiveTab('details');
              playChime?.();
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'details'
                ? 'bg-amber-700 text-white shadow-xs'
                : 'bg-[var(--bg-card-sub)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>{labels.tabDetails}</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('questionnaire');
              playChime?.();
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'questionnaire'
                ? 'bg-amber-700 text-white shadow-xs'
                : 'bg-[var(--bg-card-sub)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>{labels.tabQuiz}</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('remedies');
              playChime?.();
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'remedies'
                ? 'bg-amber-700 text-white shadow-xs'
                : 'bg-[var(--bg-card-sub)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>{labels.tabRemedies}</span>
          </button>
        </div>
      </div>

      {/* Visual Prakriti Meter (Always Visible summary) */}
      <div className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs">
        <div className="flex items-center justify-between text-xs font-bold mb-2">
          <span className="text-[var(--text-main)] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Dosha Balance / त्रिदोष संघटन</span>
          </span>
          <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-800 dark:text-amber-300 font-serif">
            {profile.prakriti}
          </span>
        </div>

        {/* 3-Part Bar Meter */}
        <div className="h-3 w-full rounded-full bg-stone-200 dark:bg-stone-800 flex overflow-hidden shadow-inner">
          <div
            style={{ width: `${profile.prakritiScores.vata}%` }}
            className="bg-indigo-500 h-full transition-all duration-500"
            title={`Vata: ${profile.prakritiScores.vata}%`}
          />
          <div
            style={{ width: `${profile.prakritiScores.pitta}%` }}
            className="bg-amber-500 h-full transition-all duration-500"
            title={`Pitta: ${profile.prakritiScores.pitta}%`}
          />
          <div
            style={{ width: `${profile.prakritiScores.kapha}%` }}
            className="bg-teal-600 h-full transition-all duration-500"
            title={`Kapha: ${profile.prakritiScores.kapha}%`}
          />
        </div>

        {/* Dosha Scores Legends */}
        <div className="grid grid-cols-3 gap-2 mt-2.5 text-center text-xs">
          <div className="p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
            <div className="flex items-center justify-center gap-1 text-indigo-700 dark:text-indigo-300 font-bold">
              <Wind className="w-3 h-3" />
              <span>{labels.vataTitle}</span>
            </div>
            <span className="text-sm font-black text-indigo-900 dark:text-indigo-200">
              {profile.prakritiScores.vata}%
            </span>
          </div>

          <div className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20">
            <div className="flex items-center justify-center gap-1 text-amber-700 dark:text-amber-300 font-bold">
              <Flame className="w-3 h-3 text-amber-600" />
              <span>{labels.pittaTitle}</span>
            </div>
            <span className="text-sm font-black text-amber-900 dark:text-amber-200">
              {profile.prakritiScores.pitta}%
            </span>
          </div>

          <div className="p-1.5 rounded-lg bg-teal-500/10 border border-teal-500/20">
            <div className="flex items-center justify-center gap-1 text-teal-700 dark:text-teal-300 font-bold">
              <Droplets className="w-3 h-3 text-teal-600" />
              <span>{labels.kaphaTitle}</span>
            </div>
            <span className="text-sm font-black text-teal-900 dark:text-teal-200">
              {profile.prakritiScores.kapha}%
            </span>
          </div>
        </div>
      </div>

      {/* TAB 1: PATIENT DEMOGRAPHIC DETAILS FORM */}
      {activeTab === 'details' && (
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Patient Name */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[var(--text-main)] mb-1">
                  {labels.nameLabel} *
                </label>
                <input
                  type="text"
                  required
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  placeholder={labels.namePlaceholder}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
                />
              </div>

              {/* Age */}
              <div>
                <label className="block text-xs font-bold text-[var(--text-main)] mb-1">
                  {labels.ageLabel} *
                </label>
                <input
                  type="number"
                  required
                  min={1}
                  max={120}
                  value={profile.age}
                  onChange={(e) => setProfile({ ...profile, age: Number(e.target.value) || 30 })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Gender */}
              <div>
                <label className="block text-xs font-bold text-[var(--text-main)] mb-1">
                  {labels.genderLabel}
                </label>
                <select
                  value={profile.gender}
                  onChange={(e) => setProfile({ ...profile, gender: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
                >
                  <option value="Female">Female / स्त्री</option>
                  <option value="Male">Male / पुरुष</option>
                  <option value="Child">Child / बालक</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Prakriti Constitution Selector */}
              <div>
                <label className="block text-xs font-bold text-[var(--text-main)] mb-1">
                  {labels.prakritiLabel}
                </label>
                <select
                  value={profile.prakriti}
                  onChange={(e) => setProfile({ ...profile, prakriti: e.target.value as PrakritiType })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] font-semibold text-amber-800 dark:text-amber-300 focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
                >
                  <option value="Vata">Vata (Air & Ether)</option>
                  <option value="Pitta">Pitta (Fire & Water)</option>
                  <option value="Kapha">Kapha (Earth & Water)</option>
                  <option value="Vata-Pitta">Vata-Pitta (Dual)</option>
                  <option value="Pitta-Kapha">Pitta-Kapha (Dual)</option>
                  <option value="Vata-Kapha">Vata-Kapha (Dual)</option>
                  <option value="Tridoshic (Sama)">Tridoshic (Sama / Balanced)</option>
                </select>
              </div>

              {/* Preferred Potency */}
              <div>
                <label className="block text-xs font-bold text-[var(--text-main)] mb-1">
                  {labels.potencyLabel}
                </label>
                <select
                  value={profile.preferredPotency || '6X'}
                  onChange={(e) => setProfile({ ...profile, preferredPotency: e.target.value as '3X' | '6X' | '12X' | '30X' | '200X' })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
                >
                  <option value="3X">3X (Dense Mineralization)</option>
                  <option value="6X">6X (Standard Schüssler Baseline)</option>
                  <option value="12X">12X (Deep Dynamic Action)</option>
                  <option value="30X">30X (Chronic Constitutional)</option>
                  <option value="200X">200X (High Constitutional Trigger)</option>
                </select>
              </div>
            </div>

            {/* Primary Complaints */}
            <div>
              <label className="block text-xs font-bold text-[var(--text-main)] mb-1">
                {labels.complaintLabel}
              </label>
              <textarea
                rows={2}
                value={profile.primaryComplaints || ''}
                onChange={(e) => setProfile({ ...profile, primaryComplaints: e.target.value })}
                placeholder={labels.complaintPlaceholder}
                className="w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
              />
            </div>

            {/* Clinical Notes */}
            <div>
              <label className="block text-xs font-bold text-[var(--text-main)] mb-1">
                {labels.notesLabel}
              </label>
              <input
                type="text"
                value={profile.notes || ''}
                onChange={(e) => setProfile({ ...profile, notes: e.target.value })}
                placeholder="Allergies, family diathesis, preferred timings..."
                className="w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
              />
            </div>

            {/* Actions Toolbar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-[var(--border-color)]">
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="submit"
                  className="flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-bold text-white bg-amber-700 hover:bg-amber-800 transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer active:scale-95"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{labels.saveBtn}</span>
                </button>

                {saveSuccess && (
                  <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{labels.savedToast}</span>
                  </span>
                )}
              </div>

              {/* One-click: Transfer to Notebook */}
              <button
                type="button"
                onClick={() => {
                  playChime?.();
                  onNavigateVault('notebook');
                }}
                className="w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-bold text-white bg-teal-800 hover:bg-teal-900 transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer active:scale-95"
              >
                <HeartHandshake className="w-3.5 h-3.5" />
                <span>{labels.applyToNotebookBtn}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </form>
      )}

      {/* TAB 2: INTERACTIVE PRAKRITI QUESTIONNAIRE */}
      {activeTab === 'questionnaire' && (
        <div className="space-y-3.5">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-[var(--text-muted)]">
              Select one option for each diagnostic facet:
            </span>
            <button
              onClick={handleResetQuestionnaire}
              className="text-xs text-amber-700 dark:text-amber-400 font-bold hover:underline flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{labels.resetQuestions}</span>
            </button>
          </div>

          <div className="space-y-3">
            {PRAKRITI_QUESTIONS.map((q, idx) => {
              const currentChoice = answers[q.id];
              return (
                <div
                  key={q.id}
                  className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-2.5"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 font-bold text-[10px] flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <h4 className="text-xs font-bold text-[var(--text-main)] font-serif">
                      {q.topic[lang]}: {q.question[lang]}
                    </h4>
                  </div>

                  {/* 3 Interactive Choices: Vata, Pitta, Kapha */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {/* Vata Option */}
                    <button
                      type="button"
                      onClick={() => handleSelectAnswer(q.id, 'vata')}
                      className={`p-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                        currentChoice === 'vata'
                          ? 'bg-indigo-500/15 border-indigo-500 text-indigo-900 dark:text-indigo-200 ring-1 ring-indigo-500'
                          : 'bg-[var(--bg-card-sub)] border-[var(--border-color)] text-[var(--text-muted)] hover:border-indigo-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-[11px] text-indigo-700 dark:text-indigo-300 flex items-center gap-1">
                          <Wind className="w-3 h-3" />
                          <span>{labels.vataTitle}</span>
                        </span>
                        {currentChoice === 'vata' && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
                        )}
                      </div>
                      <p className="text-[11px] leading-relaxed">
                        {q.options.vata[lang]}
                      </p>
                    </button>

                    {/* Pitta Option */}
                    <button
                      type="button"
                      onClick={() => handleSelectAnswer(q.id, 'pitta')}
                      className={`p-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                        currentChoice === 'pitta'
                          ? 'bg-amber-500/15 border-amber-500 text-amber-900 dark:text-amber-200 ring-1 ring-amber-500'
                          : 'bg-[var(--bg-card-sub)] border-[var(--border-color)] text-[var(--text-muted)] hover:border-amber-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-[11px] text-amber-700 dark:text-amber-300 flex items-center gap-1">
                          <Flame className="w-3 h-3 text-amber-600" />
                          <span>{labels.pittaTitle}</span>
                        </span>
                        {currentChoice === 'pitta' && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
                        )}
                      </div>
                      <p className="text-[11px] leading-relaxed">
                        {q.options.pitta[lang]}
                      </p>
                    </button>

                    {/* Kapha Option */}
                    <button
                      type="button"
                      onClick={() => handleSelectAnswer(q.id, 'kapha')}
                      className={`p-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                        currentChoice === 'kapha'
                          ? 'bg-teal-500/15 border-teal-500 text-teal-900 dark:text-teal-200 ring-1 ring-teal-500'
                          : 'bg-[var(--bg-card-sub)] border-[var(--border-color)] text-[var(--text-muted)] hover:border-teal-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-[11px] text-teal-700 dark:text-teal-300 flex items-center gap-1">
                          <Droplets className="w-3 h-3 text-teal-600" />
                          <span>{labels.kaphaTitle}</span>
                        </span>
                        {currentChoice === 'kapha' && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                        )}
                      </div>
                      <p className="text-[11px] leading-relaxed">
                        {q.options.kapha[lang]}
                      </p>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA to Save Calculated Prakriti to Profile */}
          <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold text-amber-900 dark:text-amber-200 block">
                Calculated Constitution: {profile.prakriti}
              </span>
              <p className="text-[11px] text-[var(--text-muted)]">
                Save to profile to use automatically in prescription generation.
              </p>
            </div>
            <button
              onClick={(e) => handleSaveProfile(e)}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-amber-700 hover:bg-amber-800 transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{labels.saveBtn}</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: CONSTITUTIONAL BIOCHEMIC REMEDIES */}
      {activeTab === 'remedies' && (
        <div className="space-y-3.5">
          <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs">
            <h3 className="text-sm font-bold font-serif text-[var(--text-main)] mb-1">
              {labels.recSaltsTitle} ({profile.prakriti})
            </h3>
            <p className="text-xs text-[var(--text-muted)] mb-3">
              {labels.recSaltsSub}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {recSalts.map((item) => {
                const salt = TISSUE_SALTS.find((s) => s.id === item.id);
                if (!salt) return null;
                return (
                  <div
                    key={salt.id}
                    className="p-3.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300 font-bold text-[10px]">
                          #{salt.number}
                        </span>
                        <span className="text-[10px] text-[var(--text-muted)] font-mono">
                          {salt.chemicalFormula}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-[var(--text-main)]">
                        {salt.latinName}
                      </h4>
                      <p className="text-[11px] text-amber-700 dark:text-amber-400 font-medium">
                        {salt.commonName[lang]}
                      </p>
                      <p className="text-[11px] text-[var(--text-muted)] mt-2 leading-relaxed italic">
                        "{item.reason[lang]}"
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-[var(--border-color)] flex items-center justify-between gap-2">
                      <button
                        onClick={() => onNavigateVault('pothi', salt.id)}
                        className="text-[11px] font-bold text-amber-700 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <BookOpen className="w-3 h-3" />
                        <span>Folio View</span>
                      </button>

                      <button
                        onClick={() => {
                          playChime?.();
                          onNavigateVault('notebook', salt.id);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-teal-800 hover:bg-teal-900 text-white font-bold text-[10px] flex items-center gap-1 cursor-pointer shadow-xs"
                      >
                        <HeartHandshake className="w-3 h-3" />
                        <span>{labels.prescribeSalt}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
