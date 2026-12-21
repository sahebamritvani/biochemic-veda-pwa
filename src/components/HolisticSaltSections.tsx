import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Sparkles,
  Calendar,
  HeartHandshake,
  GraduationCap,
  Utensils,
  GitMerge,
  Clock,
  Flower2,
  FlaskConical,
  BookOpen,
  ShieldAlert,
  Volume2,
  VolumeX,
  Leaf,
  Baby,
  Database,
  Table2,
} from 'lucide-react';
import { Language } from '../types';
import {
  HOLISTIC_SALTS_DATA,
  ZODIAC_SALT_MAPPINGS,
  FIRST_AID_QUICK_CARDS,
  calculateZodiacSaltFromDob,
} from '../data/holisticSaltsData';
import {
  FIVE_ELEMENTS_HERBS_DATA,
  PREGNANCY_MONTH_GUIDES,
  PRIVATE_CHART_KNOWLEDGE_SLOTS,
  FOUR_STAGE_SYSTEM,
  MIND_MAP_MNEMONICS,
  QUICK_PAIR_COMBINATIONS,
  DAILY_REGIMEN_8_SLOTS,
  WEEKLY_ROTATION_SCHEDULE,
  PRACTICAL_DECISION_STEPS,
  PRACTICAL_HOUSEHOLD_KITS,
  SACRED_HOLISTIC_VERSE,
} from '../data/extendedHolisticCharts';
import { TISSUE_SALTS } from '../data/saltsData';
import { speakText, stopTts } from '../utils/speechTts';
import {
  CLINICAL_SUMMARY_12,
  TEN_ORIGIN_THEORY_STAGES,
} from '../data/tenOriginAndChartsData';
import { TenOriginAndChartsPanel } from './TenOriginAndChartsPanel';
import { HolisticAtlasBatch3Panel } from './HolisticAtlasBatch3Panel';
import {
  YIN_YANG_FIXED_PAIRS,
  SALT_SPIRITUAL_KABIR_MAP,
} from '../data/holisticAtlasBatch3Data';

interface HolisticSaltSectionsProps {
  saltId: string;
  lang: Language;
  onJumpToSalt: (saltId: string) => void;
  playChime?: () => void;
}

export const HolisticSaltSections: React.FC<HolisticSaltSectionsProps> = ({
  saltId,
  lang,
  onJumpToSalt,
  playChime,
}) => {
  const [openKey, setOpenKey] = useState<string>('physical');
  const [dobInput, setDobInput] = useState<string>('');
  const [showFirstAid, setShowFirstAid] = useState<boolean>(false);
  const [showPregnancy, setShowPregnancy] = useState<boolean>(false);
  const [showStagesMindMap, setShowStagesMindMap] = useState<boolean>(false);
  const [showDailyKits, setShowDailyKits] = useState<boolean>(false);
  const [showMatrix, setShowMatrix] = useState<boolean>(false);
  const [showRegistry, setShowRegistry] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  const data = HOLISTIC_SALTS_DATA[saltId];
  const fiveElement = FIVE_ELEMENTS_HERBS_DATA[saltId];
  const clinicalExt = CLINICAL_SUMMARY_12[saltId];
  const tamStages = TEN_ORIGIN_THEORY_STAGES.filter((st) => st.saltIds.includes(saltId));
  const yyPair = YIN_YANG_FIXED_PAIRS.find(
    (p) => p.yinSaltId === saltId || p.yangSaltId === saltId
  );
  const spiritualKabir = SALT_SPIRITUAL_KABIR_MAP[saltId];
  const currentSalt = TISSUE_SALTS.find((s) => s.id === saltId);
  if (!data || !currentSalt) return null;

  const birthMatch = dobInput ? calculateZodiacSaltFromDob(dobInput) : null;
  const birthSalt = birthMatch ? TISSUE_SALTS.find((s) => s.id === birthMatch.saltId) : null;

  const toggleSection = (key: string) => {
    setOpenKey((prev) => (prev === key ? '' : key));
    playChime?.();
  };

  const titles = {
    en: {
      heading: 'Holistic Encyclopedia (Expandable Chart)',
      sub: 'All 10 verified Dr. Schüssler dimensions — designed to expand seamlessly',
      physical: 'Physical, Facial & Tongue Signs',
      mental: 'Mental & Emotional Sphere',
      education: 'Education & Learning Support',
      relationships: 'Relationships & Social Harmony',
      cravings: 'Food Cravings & Aversions',
      synergy: 'Salt Relationships & Synergy Matrix',
      timeAges: 'Time, Months, Seasons & Age Stages',
      ayurveda: 'Ayurveda, Five Elements & Chakras',
      astrology: 'Astrology & Birth Salt Connection',
      labs: 'Lab Test & Medical Correlations',
      synergyLabel: 'Synergistic Partners:',
      followUpLabel: 'Follow-Up Remedies:',
      potencyLabel: '6X vs 12X Guidance:',
      cautionLabel: 'Safety & Caution:',
      dobHeading: 'Interactive DOB Cell Salt Calculator',
      dobLabel: 'Enter Date of Birth to find your traditional birth tissue salt:',
      firstAidBtn: '12 Everyday First-Aid Quick Cards',
      viewSalt: 'Open Folio',
      listen: 'Listen',
      stop: 'Stop',
      bcLabel: 'Bio-Combinations:',
      monthPeak: 'Month/Peak:',
      season: 'Season:',
      timePattern: 'Time Pattern:',
      element: 'Element:',
      dosha: 'Dosha:',
      dhatu: 'Sapta Dhatu:',
      chakra: 'Chakra:',
      dinacharya: 'Dinacharya:',
      fiveElements: 'Five Elements, Meridians, Chakras & Food Sources',
      wuXingLabel: 'Five Element:',
      organPairLabel: 'Organ Affinity:',
      meridianLabel: 'Meridian / Organ Clock (Cultural Model):',
      chakraLabel: 'Chakra Focus (Cultural Model):',
      herbsLabel: 'Ayurvedic Partners:',
      foodsLabel: 'Natural Food Sources:',
      stagesMindMapBtn: '4-Stage Cellular System & 12-Salt Mind Map',
      dailyKitsBtn: '8-Slot Daily Routine, Weekly Plan & 10 Wellness Kits',
      decisionTitle: '5-Step Practical Selection Rule',
      dailySlotsTitle: 'Daily 8-Slot Reference Schedule',
      weeklyTitle: 'Weekly Maintenance Rotation',
      kitsTitle: '10 Everyday Household Wellness Kits',
      pregnancyBtn: 'Pregnancy Months 1–9 Reference Schedule',
      pregnancySafety: 'OB/GYN Safety Mandate: Never skip prescribed folic acid, iron, calcium, scans, or doctor visits. Any bleeding, fluid leak, high BP, severe pain, or reduced baby movement requires immediate maternity hospital care.',
      matrixBtn: 'Interactive All-12 Salt Synergy Matrix',
      matrixSaltCol: 'Tissue Salt',
      matrixPartnersCol: 'Synergistic Partners',
      matrixFollowUpCol: 'Follow-Up',
      registryBtn: 'Private Chart Knowledge Registry (Zero Images Public)',
      registryStatusVerified: 'Verified',
    },
    hi: {
      heading: 'समग्र बायोकेमिक विश्वकोश (विस्तार योग्य)',
      sub: 'डॉ. शूस्लर पद्धति के सभी प्रामाणिक आयाम — सरल हिन्दी में',
      physical: 'शारीरिक, मुखाकृति एवं जिह्वा संकेत',
      mental: 'मानसिक एवं भावनात्मक क्षेत्र',
      education: 'शिक्षा, स्मृति एवं अध्ययन सहायता',
      relationships: 'रिश्ते एवं सामाजिक सामंजस्य',
      cravings: 'भोजन इच्छा एवं अरुचि (Cravings)',
      synergy: 'लवण परस्पर संबंध व सिनर्जी मैट्रिक्स',
      timeAges: 'समय, मास, ऋतु एवं आयु वर्ग',
      ayurveda: 'आयुर्वेद, पंचमहाभूत एवं चक्र',
      astrology: 'ज्योतिष एवं जन्म लवण संबंध',
      labs: 'मेडिकल लैब रिपोर्ट व जांच सहसंबंध',
      synergyLabel: 'सहायक जोड़ीदार लवण:',
      followUpLabel: 'अनुगामी (Follow-Up) लवण:',
      potencyLabel: '6X बनाम 12X तुलना:',
      cautionLabel: 'सावधानी व सुरक्षा:',
      dobHeading: 'जन्मतिथि (DOB) से जन्म लवण कैलकुलेटर',
      dobLabel: 'अपनी जन्मतिथि चुनकर अपना पारंपरिक जन्म टिश्यू सॉल्ट जानें:',
      firstAidBtn: '१२ दैनिक प्राथमिक सहायता कार्ड (First-Aid)',
      viewSalt: 'पोथी खोलें',
      listen: 'सुनें',
      stop: 'रोकें',
      bcLabel: 'बायो-कॉम्बिनेशन:',
      monthPeak: 'मास/अवधि:',
      season: 'ऋतु:',
      timePattern: 'समय चक्र:',
      element: 'तत्व:',
      dosha: 'दोष:',
      dhatu: 'सप्त धातु:',
      chakra: 'चक्र:',
      dinacharya: 'दिनचर्या:',
      fiveElements: 'पंच तत्व, मेरिडियन, चक्र एवं प्राकृतिक आहार स्रोत',
      wuXingLabel: 'पंच तत्व:',
      organPairLabel: 'संबंधित अंग तंत्र:',
      meridianLabel: 'मेरिडियन घड़ी (सांस्कृतिक शैक्षिक मॉडल):',
      chakraLabel: 'चक्र संतुलन (शैक्षिक संदर्भ):',
      herbsLabel: 'सहायक आयुर्वेदिक औषधियां:',
      foodsLabel: 'प्राकृतिक खाद्य स्रोत:',
      stagesMindMapBtn: '४-चरणीय कोशिकीय प्रणाली व १२-लवण माइंड मैप',
      dailyKitsBtn: '८-समय दैनिक दिनचर्या, साप्ताहिक चक्र व १० घरेलू किट',
      decisionTitle: '५-चरणीय व्यावहारिक चयन नियम',
      dailySlotsTitle: 'दैनिक ८-समय संदर्भ सारणी',
      weeklyTitle: 'साप्ताहिक रखरखाव चक्र',
      kitsTitle: '१० व्यावहारिक घरेलू स्वास्थ्य किट',
      pregnancyBtn: 'गर्भावस्था माह १–९ पारंपरिक संदर्भ तालिका',
      pregnancySafety: 'स्त्री रोग चिकित्सक सुरक्षा नियम: डॉक्टर की फोलिक एसिड, आयरन, कैल्शियम दवा व अल्ट्रासाउंड कभी न छोड़ें। रक्तस्राव, पानी छूटना, हाई BP, तेज़ दर्द या शिशु की हलचल कम होने पर तुरंत अस्पताल जाएं।',
      matrixBtn: 'इंटरएक्टिव १२-लवण सिनर्जी मैट्रिक्स (तालिका)',
      matrixSaltCol: 'टिश्यू सॉल्ट',
      matrixPartnersCol: 'सहायक जोड़ीदार',
      matrixFollowUpCol: 'अनुगामी लवण',
      registryBtn: 'निजी चार्ट ज्ञान रजिस्ट्री (कोई मूल इमेज सार्वजनिक नहीं)',
      registryStatusVerified: 'सत्यापित',
    },
    pa: {
      heading: 'ਸਮੁੱਚਾ ਬਾਇਓਕੈਮਿਕ ਵਿਸ਼ਵਕੋਸ਼ (ਵਿਸਤਾਰ ਯੋਗ)',
      sub: 'ਡਾ. ਸ਼ੂਸਲਰ ਪ੍ਰਣਾਲੀ ਦੇ ਸਾਰੇ ਪ੍ਰਮਾਣਿਤ ਆਯਾਮ',
      physical: 'ਸਰੀਰਕ, ਚਿਹਰਾ ਤੇ ਜੀਭ ਸੰਕੇਤ',
      mental: 'ਮਾਨਸਿਕ ਤੇ ਭਾਵਨਾਤਮਕ ਖੇਤਰ',
      education: 'ਸਿੱਖਿਆ ਤੇ ਯਾਦਦਾਸ਼ਤ ਸਹਾਇਤਾ',
      relationships: 'ਰਿਸ਼ਤੇ ਤੇ ਸਮਾਜਿਕ ਸਾਂਝ',
      cravings: 'ਖੁਰਾਕ ਇੱਛਾ ਤੇ ਅਰੁਚੀ',
      synergy: 'ਲੂਣ ਆਪਸੀ ਸਬੰਧ ਤੇ ਸਿਨਰਜੀ',
      timeAges: 'ਸਮਾਂ, ਮਹੀਨੇ, ਰੁੱਤਾਂ ਤੇ ਉਮਰ ਵਰਗ',
      ayurveda: 'ਆਯੁਰਵੇਦ, ਪੰਜ ਤੱਤ ਤੇ ਚੱਕਰ',
      astrology: 'ਜੋਤਿਸ਼ ਤੇ ਜਨਮ ਲੂਣ ਸਬੰਧ',
      labs: 'ਲੈਬ ਰਿਪੋਰਟ ਤੇ ਜਾਂਚ ਸਬੰਧ',
      synergyLabel: 'ਸਹਾਇਕ ਜੋੜੀਦਾਰ ਲੂਣ:',
      followUpLabel: 'ਅਗਲੇ ਲੂਣ:',
      potencyLabel: '6X ਬਨਾਮ 12X:',
      cautionLabel: 'ਸਾਵਧਾਨੀ:',
      dobHeading: 'ਜਨਮ ਤਾਰੀਖ (DOB) ਤੋਂ ਜਨਮ ਲੂਣ ਕੈਲਕੁਲੇਟਰ',
      dobLabel: 'ਆਪਣੀ ਜਨਮ ਤਾਰੀਖ ਚੁਣ ਕੇ ਆਪਣਾ ਜਨਮ ਲੂਣ ਜਾਣੋ:',
      firstAidBtn: '12 ਰੋਜ਼ਾਨਾ ਮੁੱਢਲੀ ਸਹਾਇਤਾ ਕਾਰਡ',
      viewSalt: 'ਪੋਥੀ ਖੋਲ੍ਹੋ',
      listen: 'ਸੁਣੋ',
      stop: 'ਰੋਕੋ',
      bcLabel: 'ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ:',
      monthPeak: 'ਮਹੀਨਾ/ਸਮਾਂ:',
      season: 'ਰੁੱਤ:',
      timePattern: 'ਸਮਾਂ ਚੱਕਰ:',
      element: 'ਤੱਤ:',
      dosha: 'ਦੋਸ਼:',
      dhatu: 'ਸਪਤ ਧਾਤੂ:',
      chakra: 'ਚੱਕਰ:',
      dinacharya: 'ਦਿਨਚਰਿਆ:',
      fiveElements: 'ਪੰਜ ਤੱਤ, ਮੈਰੀਡੀਅਨ, ਚੱਕਰ ਤੇ ਖੁਰਾਕ ਸਰੋਤ',
      wuXingLabel: 'ਪੰਜ ਤੱਤ:',
      organPairLabel: 'ਸਬੰਧਤ ਅੰਗ:',
      meridianLabel: 'ਮੈਰੀਡੀਅਨ ਘੜੀ (ਸੱਭਿਆਚਾਰਕ ਮਾਡਲ):',
      chakraLabel: 'ਚੱਕਰ ਸੰਤੁਲਨ (ਸਿੱਖਿਆਤਮਕ ਮਾਡਲ):',
      herbsLabel: 'ਆਯੁਰਵੈਦਿਕ ਜੜੀ-ਬੂਟੀਆਂ:',
      foodsLabel: 'ਕੁਦਰਤੀ ਖੁਰਾਕ ਸਰੋਤ:',
      stagesMindMapBtn: '4-ਪੜਾਵੀ ਪ੍ਰਣਾਲੀ ਤੇ 12-ਲੂਣ ਮਾਈਂਡ ਮੈਪ',
      dailyKitsBtn: '8-ਵੇਲੇ ਰੋਜ਼ਾਨਾ ਨਿਯਮ, ਹਫ਼ਤਾਵਾਰੀ ਚੱਕਰ ਤੇ 10 ਕਿੱਟਾਂ',
      decisionTitle: '5-ਪੜਾਵੀ ਚੋਣ ਨਿਯਮ',
      dailySlotsTitle: 'ਰੋਜ਼ਾਨਾ 8-ਵੇਲੇ ਸਾਰਣੀ',
      weeklyTitle: 'ਹਫ਼ਤਾਵਾਰੀ ਸੰਭਾਲ ਚੱਕਰ',
      kitsTitle: '10 ਰੋਜ਼ਾਨਾ ਘਰੇਲੂ ਸਿਹਤ ਕਿੱਟਾਂ',
      pregnancyBtn: 'ਗਰਭ ਅਵਸਥਾ ਮਹੀਨਾ 1–9 ਸੰਦਰਭ ਸਾਰਣੀ',
      pregnancySafety: 'ਡਾਕਟਰੀ ਸੁਰੱਖਿਆ ਨਿਯਮ: ਡਾਕਟਰ ਦੀ ਫੋਲਿਕ ਐਸਿਡ, ਆਇਰਨ, ਕੈਲਸ਼ੀਅਮ ਤੇ ਸਕੈਨ ਕਦੇ ਨਾ ਛੱਡੋ। ਖੂਨ ਜਾਂ ਪਾਣੀ ਪੈਣ, ਹਾਈ BP, ਤੇਜ਼ ਦਰਦ ਜਾਂ ਬੱਚੇ ਦੀ ਹਲਚਲ ਘਟਣ ਤੇ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ।',
      matrixBtn: 'ਇੰਟਰਐਕਟਿਵ 12-ਲੂਣ ਸਿਨਰਜੀ ਮੈਟ੍ਰਿਕਸ',
      matrixSaltCol: 'ਟਿਸ਼ੂ ਸਾਲਟ',
      matrixPartnersCol: 'ਸਹਾਇਕ ਜੋੜੀਦਾਰ',
      matrixFollowUpCol: 'ਅਗਲੇ ਲੂਣ',
      registryBtn: 'ਨਿੱਜੀ ਚਾਰਟ ਗਿਆਨ ਰਜਿਸਟਰੀ (ਕੋਈ ਫੋਟੋ ਪਬਲਿਕ ਨਹੀਂ)',
      registryStatusVerified: 'ਪ੍ਰਮਾਣਿਤ',
    },
  }[lang];

  const sections: Array<{
    key: string;
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
    content: React.ReactNode;
  }> = [
    {
      key: 'physical',
      label: titles.physical,
      Icon: Sparkles,
      content: <p className="text-xs leading-relaxed text-[var(--text-main)]">{data.physicalFacialTongue[lang]}</p>,
    },
    {
      key: 'mental',
      label: titles.mental,
      Icon: HeartHandshake,
      content: <p className="text-xs leading-relaxed text-[var(--text-main)]">{data.mentalEmotional[lang]}</p>,
    },
    {
      key: 'education',
      label: titles.education,
      Icon: GraduationCap,
      content: <p className="text-xs leading-relaxed text-[var(--text-main)]">{data.educationLearning[lang]}</p>,
    },
    {
      key: 'relationships',
      label: titles.relationships,
      Icon: HeartHandshake,
      content: <p className="text-xs leading-relaxed text-[var(--text-main)]">{data.relationshipsHarmony[lang]}</p>,
    },
    {
      key: 'cravings',
      label: titles.cravings,
      Icon: Utensils,
      content: <p className="text-xs leading-relaxed text-[var(--text-main)]">{data.cravingsAversions[lang]}</p>,
    },
    {
      key: 'synergy',
      label: titles.synergy,
      Icon: GitMerge,
      content: (
        <div className="space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-bold text-[var(--text-main)]">{titles.synergyLabel}</span>
            {data.saltRelationships.synergyIds.map((id) => {
              const s = TISSUE_SALTS.find((x) => x.id === id);
              return s ? (
                <button
                  key={id}
                  type="button"
                  onClick={() => onJumpToSalt(id)}
                  className="px-2 py-0.5 rounded-lg bg-amber-500/15 text-amber-800 dark:text-amber-300 font-semibold hover:underline cursor-pointer"
                >
                  #{s.number} {s.latinName}
                </button>
              ) : null;
            })}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-bold text-[var(--text-main)]">{titles.followUpLabel}</span>
            {data.saltRelationships.followUpIds.map((id) => {
              const s = TISSUE_SALTS.find((x) => x.id === id);
              return s ? (
                <button
                  key={id}
                  type="button"
                  onClick={() => onJumpToSalt(id)}
                  className="px-2 py-0.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)] font-semibold hover:underline cursor-pointer"
                >
                  #{s.number} {s.latinName}
                </button>
              ) : null;
            })}
          </div>
          <p className="text-[var(--text-main)]">
            <span className="font-bold">{titles.potencyLabel} </span>
            {data.saltRelationships.potencyCompare[lang]}
          </p>
          <div className="text-[var(--text-muted)]">
            <span className="font-bold text-[var(--text-main)]">{titles.bcLabel} </span>
            {data.saltRelationships.recommendedBCs.join(', ')}
          </div>
          <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-900 dark:text-rose-200 flex items-start gap-1.5">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
            <span>
              <strong>{titles.cautionLabel} </strong>
              {data.saltRelationships.cautionNote[lang]}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: 'timeAges',
      label: titles.timeAges,
      Icon: Clock,
      content: (
        <div className="space-y-1.5 text-xs text-[var(--text-main)]">
          <p><strong>{titles.monthPeak}</strong> {data.timeSeasonsAges.peakMonths[lang]} · <strong>{titles.season}</strong> {data.timeSeasonsAges.season[lang]}</p>
          <p><strong>{titles.timePattern}</strong> {data.timeSeasonsAges.worstTime[lang]}</p>
          <p className="text-[var(--text-muted)]">{data.timeSeasonsAges.ageGuidance[lang]}</p>
        </div>
      ),
    },
    {
      key: 'ayurveda',
      label: titles.ayurveda,
      Icon: Flower2,
      content: (
        <div className="space-y-1.5 text-xs text-[var(--text-main)]">
          <p><strong>{titles.element}</strong> {data.ayurvedaElementsChakras.element[lang]} · <strong>{titles.dosha}</strong> {data.ayurvedaElementsChakras.dosha[lang]}</p>
          <p><strong>{titles.dhatu}</strong> {data.ayurvedaElementsChakras.dhatu[lang]} · <strong>{titles.chakra}</strong> {data.ayurvedaElementsChakras.chakra[lang]}</p>
          <p className="text-[var(--text-muted)]"><strong>{titles.dinacharya}</strong> {data.ayurvedaElementsChakras.dinacharya[lang]}</p>
        </div>
      ),
    },
    {
      key: 'astrology',
      label: titles.astrology,
      Icon: Calendar,
      content: (() => {
        const saltZodiac = ZODIAC_SALT_MAPPINGS.find((z) => z.saltId === saltId);
        return (
          <div className="space-y-1.5 text-xs text-[var(--text-main)]">
            <p>
              <strong>
                {saltZodiac ? `${saltZodiac.symbol} ${saltZodiac.signName[lang]}` : data.zodiacInfo.signName[lang]}
              </strong>{' '}
              ({saltZodiac ? saltZodiac.dateRangeLabel[lang] : data.zodiacInfo.dateRange})
            </p>
            <p className="text-[var(--text-muted)]">
              {saltZodiac ? saltZodiac.trait[lang] : data.zodiacInfo.birthTrait[lang]}
            </p>
          </div>
        );
      })(),
    },
    {
      key: 'labs',
      label: titles.labs,
      Icon: FlaskConical,
      content: <p className="text-xs leading-relaxed text-[var(--text-main)]">{data.labCorrelations[lang]}</p>,
    },
    ...(fiveElement
      ? [
          {
            key: 'fiveElements',
            label: titles.fiveElements,
            Icon: Leaf,
            content: (
              <div className="space-y-1.5 text-xs text-[var(--text-main)]">
                <p>
                  <strong>{titles.wuXingLabel}</strong> {fiveElement.wuXingElement[lang]}
                </p>
                <p>
                  <strong>{titles.organPairLabel}</strong> {fiveElement.organPair[lang]}
                </p>
                <p>
                  <strong>{titles.meridianLabel}</strong> {fiveElement.meridianClock[lang]}
                </p>
                <p>
                  <strong>{titles.chakraLabel}</strong> {fiveElement.chakra[lang]}
                </p>
                <p>
                  <strong>{titles.herbsLabel}</strong> {fiveElement.ayurvedicHerbs[lang]}
                </p>
                <p>
                  <strong>{titles.foodsLabel}</strong> {fiveElement.wholeFoodSources[lang]}
                </p>
                <p className="text-[var(--text-muted)]">{fiveElement.wellnessNote[lang]}</p>
              </div>
            ),
          },
        ]
      : []),
  ];

  const handleSpeakCurrent = () => {
    if (isSpeaking) {
      stopTts();
      setIsSpeaking(false);
      return;
    }
    const text = `${currentSalt.latinName}. ${currentSalt.commonName[lang]}. ${currentSalt.tagline[lang]}. ${data.physicalFacialTongue[lang]} ${data.mentalEmotional[lang]} ${data.saltRelationships.cautionNote[lang]}`;
    setIsSpeaking(true);
    const ok = speakText(text, lang, {
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
    if (!ok) setIsSpeaking(false);
  };

  return (
    <div className="space-y-4 mt-4 pt-4 border-t border-[var(--border-color)]">
      {/* Section Header + Voice Read-Aloud */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold font-serif text-[var(--text-main)]">{titles.heading}</h4>
          <p className="text-[11px] text-[var(--text-muted)]">{titles.sub}</p>
        </div>
        <button
          type="button"
          onClick={handleSpeakCurrent}
          className="shrink-0 min-h-[38px] px-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-semibold text-[var(--text-main)] flex items-center gap-1.5 cursor-pointer"
        >
          {isSpeaking ? (
            <VolumeX className="w-4 h-4 text-rose-600" />
          ) : (
            <Volume2 className="w-4 h-4 text-amber-700 dark:text-amber-400" />
          )}
          <span className="hidden sm:inline">{isSpeaking ? titles.stop : titles.listen}</span>
        </button>
      </div>

      {/* Expandable Accordion (NOT fixed to 8 tabs!) */}
      <div className="divide-y divide-[var(--border-color)] border border-[var(--border-color)] rounded-2xl overflow-hidden bg-[var(--bg-card-sub)]">
        {sections.map(({ key, label, Icon, content }) => {
          const isOpen = openKey === key;
          return (
            <div key={key}>
              <button
                type="button"
                onClick={() => toggleSection(key)}
                className="w-full min-h-[46px] px-3.5 py-2.5 flex items-center justify-between gap-2 text-left text-xs font-bold text-[var(--text-main)] hover:bg-amber-500/5 cursor-pointer transition-colors"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <Icon className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
                  <span className="truncate">{label}</span>
                </span>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                )}
              </button>
              {isOpen && (
                <div className="px-3.5 pb-3.5 pt-0.5 bg-[var(--bg-card)]/60">
                  {content}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Interactive DOB Cell Salt Calculator */}
      <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/25 space-y-2.5">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-900 dark:text-amber-200">
          <Calendar className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
          <span>{titles.dobHeading}</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <label htmlFor="dob-salt-input" className="text-[11px] text-[var(--text-muted)] flex-1">
            {titles.dobLabel}
          </label>
          <input
            id="dob-salt-input"
            type="date"
            value={dobInput}
            onChange={(e) => setDobInput(e.target.value)}
            className="min-h-[40px] px-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-xs text-[var(--text-main)]"
          />
        </div>
        {birthMatch && birthSalt && (
          <div className="p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div className="space-y-0.5">
              <div className="font-bold text-[var(--text-main)]">
                {birthMatch.symbol} {birthMatch.signName[lang]} → #{birthSalt.number} {birthSalt.latinName}
              </div>
              <div className="text-[11px] text-[var(--text-muted)]">{birthMatch.trait[lang]}</div>
            </div>
            <button
              type="button"
              onClick={() => onJumpToSalt(birthSalt.id)}
              className="self-start sm:self-center shrink-0 px-3 py-1.5 rounded-xl bg-[var(--accent-primary)] text-white text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{titles.viewSalt}</span>
            </button>
          </div>
        )}
        <div className="flex flex-wrap gap-1 pt-0.5">
          {ZODIAC_SALT_MAPPINGS.map((z) => (
            <button
              key={z.key}
              type="button"
              onClick={() => onJumpToSalt(z.saltId)}
              title={`${z.signName[lang]} (${z.dateRangeLabel[lang]})`}
              className={`px-2 py-0.5 rounded-lg border text-[10px] cursor-pointer transition-colors ${
                z.saltId === saltId
                  ? 'bg-amber-600 text-white border-amber-600 font-semibold'
                  : 'bg-[var(--bg-card)]/80 border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              {z.symbol} {z.signName[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* 12 Everyday First-Aid Quick Cards */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden">
        <button
          type="button"
          onClick={() => {
            setShowFirstAid((v) => !v);
            playChime?.();
          }}
          className="w-full min-h-[48px] px-3.5 py-2.5 flex items-center justify-between text-xs font-bold text-[var(--text-main)] cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{titles.firstAidBtn}</span>
          </span>
          {showFirstAid ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showFirstAid && (
          <div className="p-3 pt-1 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {FIRST_AID_QUICK_CARDS.map((card) => (
              <div
                key={card.id}
                className="p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1.5 text-xs"
              >
                <div className="font-bold text-[var(--text-main)]">{card.title[lang]}</div>
                <div className="text-[11px] text-[var(--text-muted)]">{card.situation[lang]}</div>
                <div className="flex flex-wrap gap-1">
                  {card.saltIds.map((id) => {
                    const s = TISSUE_SALTS.find((x) => x.id === id);
                    return s ? (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onJumpToSalt(id)}
                        className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-800 dark:text-amber-300 text-[10.5px] font-bold cursor-pointer"
                      >
                        #{s.number} {s.latinName}
                      </button>
                    ) : null;
                  })}
                  {card.bcCode && (
                    <span className="px-2 py-0.5 rounded bg-teal-500/15 text-teal-800 dark:text-teal-300 text-[10.5px] font-bold">
                      {card.bcCode}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[var(--text-main)] leading-relaxed">{card.actionTip[lang]}</p>
                <p className="text-[10.5px] font-semibold text-rose-700 dark:text-rose-300">
                  ⚠ {card.redFlag[lang]}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pregnancy Months 1–9 Classical Reference Schedule */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden">
        <button
          type="button"
          onClick={() => {
            setShowPregnancy((v) => !v);
            playChime?.();
          }}
          className="w-full min-h-[48px] px-3.5 py-2.5 flex items-center justify-between text-xs font-bold text-[var(--text-main)] cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Baby className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
            <span>{titles.pregnancyBtn}</span>
          </span>
          {showPregnancy ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showPregnancy && (
          <div className="p-3 pt-1 space-y-2.5">
            <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-[11px] font-semibold text-rose-900 dark:text-rose-200 flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{titles.pregnancySafety}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {PREGNANCY_MONTH_GUIDES.map((m) => (
                <div
                  key={m.month}
                  className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1.5 text-xs"
                >
                  <div className="font-bold text-[var(--text-main)]">{m.title[lang]}</div>
                  <div className="flex flex-wrap gap-1">
                    {m.recommendedSalts.map((id) => {
                      const s = TISSUE_SALTS.find((x) => x.id === id);
                      return s ? (
                        <button
                          key={id}
                          type="button"
                          onClick={() => onJumpToSalt(id)}
                          className="px-1.5 py-0.5 rounded bg-teal-500/15 text-teal-800 dark:text-teal-300 text-[10px] font-bold cursor-pointer hover:underline"
                        >
                          #{s.number} {s.latinName}
                        </button>
                      ) : null;
                    })}
                  </div>
                  <p className="text-[11px] text-[var(--text-main)]">{m.focusArea[lang]}</p>
                  <p className="text-[10px] text-[var(--text-muted)]">{m.gentleNote[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Interactive All-12 Salt Synergy Matrix */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden">
        <button
          type="button"
          onClick={() => {
            setShowMatrix((v) => !v);
            playChime?.();
          }}
          className="w-full min-h-[48px] px-3.5 py-2.5 flex items-center justify-between text-xs font-bold text-[var(--text-main)] cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Table2 className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
            <span>{titles.matrixBtn}</span>
          </span>
          {showMatrix ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showMatrix && (
          <div className="p-3 pt-1 overflow-x-auto">
            <table className="w-full text-left border-collapse text-[11px]">
              <thead>
                <tr className="border-b border-[var(--border-color)] text-[var(--text-muted)]">
                  <th className="py-1.5 pr-2 font-bold">{titles.matrixSaltCol}</th>
                  <th className="py-1.5 px-2 font-bold">{titles.matrixPartnersCol}</th>
                  <th className="py-1.5 pl-2 font-bold">{titles.matrixFollowUpCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-color)]">
                {TISSUE_SALTS.map((salt) => {
                  const h = HOLISTIC_SALTS_DATA[salt.id];
                  if (!h) return null;
                  const isActive = salt.id === saltId;
                  return (
                    <tr
                      key={salt.id}
                      className={isActive ? 'bg-amber-500/10' : ''}
                    >
                      <td className="py-2 pr-2 align-top whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onJumpToSalt(salt.id)}
                          className="font-bold text-[var(--text-main)] hover:underline cursor-pointer"
                        >
                          #{salt.number} {salt.latinName}
                        </button>
                      </td>
                      <td className="py-2 px-2 align-top">
                        <div className="flex flex-wrap gap-1">
                          {h.saltRelationships.synergyIds.map((pid) => {
                            const ps = TISSUE_SALTS.find((x) => x.id === pid);
                            return ps ? (
                              <button
                                key={pid}
                                type="button"
                                onClick={() => onJumpToSalt(pid)}
                                className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-800 dark:text-amber-300 font-semibold cursor-pointer hover:underline"
                              >
                                {ps.latinName}
                              </button>
                            ) : null;
                          })}
                        </div>
                      </td>
                      <td className="py-2 pl-2 align-top">
                        <div className="flex flex-wrap gap-1">
                          {h.saltRelationships.followUpIds.map((fid) => {
                            const fs = TISSUE_SALTS.find((x) => x.id === fid);
                            return fs ? (
                              <button
                                key={fid}
                                type="button"
                                onClick={() => onJumpToSalt(fid)}
                                className="px-1.5 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)] font-semibold cursor-pointer hover:underline"
                              >
                                {fs.latinName}
                              </button>
                            ) : null;
                          })}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 4-Stage Cellular Framework & 12-Salt Memory Mind Map */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden">
        <button
          type="button"
          onClick={() => {
            setShowStagesMindMap((v) => !v);
            playChime?.();
          }}
          className="w-full min-h-[48px] px-3.5 py-2.5 flex items-center justify-between text-xs font-bold text-[var(--text-main)] cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <GitMerge className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
            <span>{titles.stagesMindMapBtn}</span>
          </span>
          {showStagesMindMap ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showStagesMindMap && (
          <div className="p-3 pt-1 space-y-3 text-xs">
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-900 dark:text-amber-200 font-serif font-semibold text-center">
              {SACRED_HOLISTIC_VERSE[lang]}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {FOUR_STAGE_SYSTEM.map((st) => (
                <div key={st.stageNumber} className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1.5">
                  <div className="font-bold text-[var(--text-main)]">{st.title[lang]}</div>
                  <p className="text-[11px] text-[var(--text-muted)]">{st.subtitle[lang]}</p>
                  <div className="flex flex-wrap gap-1">
                    {st.saltIds.map((id) => {
                      const s = TISSUE_SALTS.find((x) => x.id === id);
                      return s ? (
                        <button
                          key={id}
                          type="button"
                          onClick={() => onJumpToSalt(id)}
                          className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-800 dark:text-amber-300 text-[10.5px] font-bold cursor-pointer hover:underline"
                        >
                          #{s.number} {s.latinName}
                        </button>
                      ) : null;
                    })}
                  </div>
                  <p className="text-[10.5px] text-[var(--text-muted)]">{st.spacingRule[lang]}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
              {MIND_MAP_MNEMONICS.map((m) => (
                <button
                  key={m.saltId}
                  type="button"
                  onClick={() => onJumpToSalt(m.saltId)}
                  className={`p-2 rounded-xl border text-left text-[11px] cursor-pointer transition-colors ${
                    m.saltId === saltId
                      ? 'bg-amber-500/15 border-amber-500 font-bold'
                      : 'bg-[var(--bg-card)] border-[var(--border-color)] hover:border-amber-400'
                  }`}
                >
                  {m.hook[lang]}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {QUICK_PAIR_COMBINATIONS.map((qp) => (
                <div key={qp.id} className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1">
                  <div className="font-bold text-[11px] text-[var(--text-main)]">{qp.title[lang]}</div>
                  <div className="text-[10.5px] text-[var(--text-muted)]">{qp.note[lang]}</div>
                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {qp.saltIds.map((id) => {
                      const s = TISSUE_SALTS.find((x) => x.id === id);
                      return s ? (
                        <button
                          key={id}
                          type="button"
                          onClick={() => onJumpToSalt(id)}
                          className="px-1.5 py-0.5 rounded bg-teal-500/15 text-teal-800 dark:text-teal-300 text-[10px] font-bold cursor-pointer"
                        >
                          {s.latinName}
                        </button>
                      ) : null;
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 8-Slot Daily Schedule, Weekly Rotation & 10 Household Kits */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden">
        <button
          type="button"
          onClick={() => {
            setShowDailyKits((v) => !v);
            playChime?.();
          }}
          className="w-full min-h-[48px] px-3.5 py-2.5 flex items-center justify-between text-xs font-bold text-[var(--text-main)] cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
            <span>{titles.dailyKitsBtn}</span>
          </span>
          {showDailyKits ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showDailyKits && (
          <div className="p-3 pt-1 space-y-3 text-xs">
            <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1">
              <div className="font-bold text-[var(--text-main)]">{titles.decisionTitle}</div>
              <ul className="space-y-1 text-[11px] text-[var(--text-muted)]">
                {PRACTICAL_DECISION_STEPS.map((st, idx) => (
                  <li key={idx}>{st[lang]}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-1.5">
              <div className="font-bold text-[var(--text-main)]">{titles.dailySlotsTitle}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {DAILY_REGIMEN_8_SLOTS.map((slot) => {
                  const s = TISSUE_SALTS.find((x) => x.id === slot.saltId);
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => onJumpToSalt(slot.saltId)}
                      className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-left hover:border-amber-500 cursor-pointer space-y-0.5"
                    >
                      <div className="text-[10.5px] font-bold text-amber-800 dark:text-amber-300">{slot.slotLabel[lang]}</div>
                      <div className="font-bold text-[var(--text-main)]">{s?.latinName || slot.saltId}</div>
                      <div className="text-[10.5px] text-[var(--text-muted)]">{slot.focus[lang]}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="font-bold text-[var(--text-main)]">{titles.weeklyTitle}</div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {WEEKLY_ROTATION_SCHEDULE.map((w, idx) => {
                  const s = TISSUE_SALTS.find((x) => x.id === w.saltId);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => onJumpToSalt(w.saltId)}
                      className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-left hover:border-amber-500 cursor-pointer space-y-0.5"
                    >
                      <div className="text-[10.5px] font-bold text-teal-800 dark:text-teal-300">{w.days[lang]}</div>
                      <div className="font-bold text-[var(--text-main)]">{s?.latinName || w.saltId}</div>
                      <div className="text-[10px] text-[var(--text-muted)]">{w.focus[lang]}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="font-bold text-[var(--text-main)]">{titles.kitsTitle}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {PRACTICAL_HOUSEHOLD_KITS.map((kit) => (
                  <div key={kit.id} className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1">
                    <div className="font-bold text-[var(--text-main)]">{kit.title[lang]}</div>
                    <div className="flex flex-wrap gap-1">
                      {kit.saltIds.map((id) => {
                        const s = TISSUE_SALTS.find((x) => x.id === id);
                        return s ? (
                          <button
                            key={id}
                            type="button"
                            onClick={() => onJumpToSalt(id)}
                            className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-800 dark:text-amber-300 text-[10px] font-bold cursor-pointer"
                          >
                            {s.latinName}
                          </button>
                        ) : null;
                      })}
                    </div>
                    <p className="text-[10.5px] text-[var(--text-muted)]">{kit.guidance[lang]}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Per-Salt Clinical Summary, Ayurveda Sangam & Ten Origin (TAM) Card */}
      {clinicalExt && (
        <div className="rounded-2xl border border-amber-500/30 bg-[var(--bg-card)] p-3.5 space-y-2.5 text-[11px]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-serif font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
              <span
                className="w-3 h-3 rounded-full inline-block border border-black/15 shrink-0"
                style={{ backgroundColor: clinicalExt.colorCodeHex }}
              />
              <span>
                {lang === 'hi'
                  ? 'क्लिनिकल सारांश, मानसिक-आध्यात्मिक संकेत व TAM'
                  : lang === 'pa'
                  ? 'ਕਲੀਨੀਕਲ ਸਾਰ, ਮਾਨਸਿਕ ਸੰਕੇਤ ਤੇ TAM'
                  : 'Clinical Summary, Ayurveda Sangam & TAM Stage'}
              </span>
            </span>
            <span className="px-2 py-0.5 rounded-lg bg-amber-500/15 text-amber-900 dark:text-amber-200 text-[10px] font-bold">
              {clinicalExt.memoryKeyword[lang]}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="p-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-0.5">
              <div className="text-[10px] font-bold text-[var(--text-muted)]">
                {lang === 'hi' ? 'संवैधानिक विकार व मुख्य अंग' : lang === 'pa' ? 'ਮੁੱਖ ਵਿਕਾਰ ਤੇ ਅੰਗ' : 'Constitutional Disorder & Organs'}
              </div>
              <div className="text-[var(--text-main)]">{clinicalExt.constitutionalDisorder[lang]}</div>
              <div className="text-[10.5px] text-[var(--text-muted)]">{clinicalExt.mainOrgans[lang]}</div>
            </div>
            <div className="p-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-0.5">
              <div className="text-[10px] font-bold text-[var(--text-muted)]">
                {lang === 'hi' ? 'घटन-वर्धन (Modalities)' : lang === 'pa' ? 'ਵਾਧਾ / ਘਾਟਾ' : 'Modalities (Worse / Better)'}
              </div>
              <div className="text-rose-800 dark:text-rose-300">
                <strong>{lang === 'hi' ? 'बढ़े:' : lang === 'pa' ? 'ਵਧੇ:' : 'Worse:'}</strong> {clinicalExt.worseBy[lang]}
              </div>
              <div className="text-emerald-800 dark:text-emerald-300">
                <strong>{lang === 'hi' ? 'आराम:' : lang === 'pa' ? 'ਆਰਾਮ:' : 'Better:'}</strong> {clinicalExt.betterBy[lang]}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="p-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-1">
              <div className="text-[10px] font-bold text-[var(--text-muted)]">
                {lang === 'hi' ? 'आयुर्वेद संगम व पंचमहाभूत' : lang === 'pa' ? 'ਆਯੁਰਵੇਦ ਸੰਗਮ ਤੇ ਪੰਜ-ਤੱਤ' : 'Ayurveda Sangam & Elements'}
              </div>
              <div className="text-[10.5px] text-[var(--text-main)]">
                <strong>{lang === 'hi' ? 'धातु:' : lang === 'pa' ? 'ਧਾਤੂ:' : 'Dhatu:'}</strong> {clinicalExt.ayurvedaDhatu[lang]} ·{' '}
                <strong>{lang === 'hi' ? 'दोष:' : lang === 'pa' ? 'ਦੋਸ਼:' : 'Dosha:'}</strong> {clinicalExt.ayurvedaDosha[lang]} ·{' '}
                {clinicalExt.panchMahabhuta[lang]}
              </div>
              <div className="text-[10.5px] text-amber-800 dark:text-amber-300 italic">
                “{clinicalExt.oneLineAffirmation[lang]}”
              </div>
            </div>
            <div className="p-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-1">
              <div className="text-[10px] font-bold text-[var(--text-muted)]">
                {lang === 'hi' ? 'मानसिक संकेत व TAM अवस्था' : lang === 'pa' ? 'ਮਾਨਸਿਕ ਸੰਕੇਤ ਤੇ TAM' : 'Mental Indications & TAM Stage'}
              </div>
              <div className="text-[10.5px] text-[var(--text-main)]">
                {clinicalExt.mentalSpiritual.map((m) => m[lang]).join(' · ')}
              </div>
              {tamStages.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {tamStages.map((st) => (
                    <span
                      key={st.stage}
                      className="px-2 py-0.5 rounded bg-purple-500/15 text-purple-800 dark:text-purple-300 text-[9.5px] font-bold"
                    >
                      {st.title[lang]} ({st.nature.toUpperCase()})
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {(yyPair || spiritualKabir) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {yyPair && (() => {
                const isYin = yyPair.yinSaltId === saltId;
                const partnerId = isYin ? yyPair.yangSaltId : yyPair.yinSaltId;
                const partnerSalt = TISSUE_SALTS.find((x) => x.id === partnerId);
                return (
                  <div className="p-2 rounded-xl bg-sky-500/10 border border-sky-500/25 space-y-1">
                    <div className="text-[10px] font-bold text-sky-900 dark:text-sky-200">
                      {lang === 'hi'
                        ? 'यिन-यांग स्थिर पूरक जोड़ी'
                        : lang === 'pa'
                        ? 'ਯਿਨ-ਯਾਂਗ ਪੱਕੀ ਪੂਰਕ ਜੋੜੀ'
                        : 'Yin–Yang Fixed Complementary Pair'}
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] text-[var(--text-main)]">
                      <span className="px-1.5 py-0.5 rounded bg-[var(--bg-card)] font-bold">
                        {isYin ? 'YIN' : 'YANG'}
                      </span>
                      <span>↔</span>
                      <button
                        type="button"
                        onClick={() => onJumpToSalt(partnerId)}
                        className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-900 dark:text-amber-300 font-bold hover:underline cursor-pointer"
                      >
                        {partnerSalt ? partnerSalt.latinName : partnerId} ({isYin ? 'YANG' : 'YIN'})
                      </button>
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)]">{yyPair.balanceInsight[lang]}</div>
                  </div>
                );
              })()}
              {spiritualKabir && (
                <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/25 space-y-1">
                  <div className="text-[10px] font-bold text-purple-900 dark:text-purple-200">
                    {lang === 'hi'
                      ? 'सतगुरु कबीर साहेब प्रेरणा व भावनात्मक संकेत'
                      : lang === 'pa'
                      ? 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਪ੍ਰੇਰਨਾ ਤੇ ਸੰਕੇਤ'
                      : 'Satguru Kabir Inspiration & Emotional Note'}
                  </div>
                  <div className="text-[10.5px] font-serif italic text-[var(--text-main)]">
                    {spiritualKabir.kabirQuote[lang]}
                  </div>
                  <div className="text-[10px] text-[var(--text-muted)]">
                    {spiritualKabir.spiritualCue[lang]} · {spiritualKabir.emotionalExtra[lang]}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Extended Reference Charts Library (TAM, Cravings, Potency, Sangam, Conditions, Golden Rules) */}
      <TenOriginAndChartsPanel
        lang={lang}
        onJumpToSalt={onJumpToSalt}
        playChime={playChime}
      />

      {/* Batch 3 Deep Holistic Atlas (Yin-Yang Fixed Pairs, 24h Jeevan Ghadi, Sadhak Sutra, Modern Life & Digital Repertory) */}
      <HolisticAtlasBatch3Panel
        lang={lang}
        onJumpToSalt={onJumpToSalt}
        playChime={playChime}
      />

      {/* Private Chart Knowledge Registry (Text-Only Status, Zero Raw Images Exposed) */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden">
        <button
          type="button"
          onClick={() => {
            setShowRegistry((v) => !v);
            playChime?.();
          }}
          className="w-full min-h-[44px] px-3.5 py-2 flex items-center justify-between text-[11px] font-bold text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Database className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0" />
            <span>{titles.registryBtn}</span>
          </span>
          {showRegistry ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showRegistry && (
          <div className="p-3 pt-1 space-y-2">
            {PRIVATE_CHART_KNOWLEDGE_SLOTS.map((rec) => (
              <div
                key={rec.chartId}
                className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1 text-[11px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[var(--text-main)]">{rec.topic[lang]}</span>
                  <span className="shrink-0 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">
                    {titles.registryStatusVerified}
                  </span>
                </div>
                <div className="text-[10px] text-[var(--text-muted)]">{rec.sourceLabel}</div>
                {rec.verifiedFacts.map((fact, idx) => (
                  <p key={idx} className="text-[11px] text-[var(--text-main)] leading-relaxed">
                    {fact[lang]}
                  </p>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
