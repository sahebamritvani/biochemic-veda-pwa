import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Sparkles,
  Utensils,
  Scale,
  Compass,
  Stethoscope,
  ListChecks,
  AlertTriangle,
  Heart,
  Eye,
  Droplets,
  Clock,
} from 'lucide-react';
import { Language } from '../types';
import { VaultReferenceLibrary } from './VaultReferenceLibrary';
import {
  FaceDiagnosisMapSvg,
  TongueCoatingMapSvg,
  BodyClock5ElementsWheelSvg,
  getPureSaltShortName,
} from './ReferenceSvgDiagrams';
import {
  TEN_ORIGIN_THEORY_STAGES,
  YIN_YANG_NATURE_KEY,
  GOLDEN_CRAVING_FORMULA,
  MASTER_CRAVINGS_CATEGORIES,
  CRAVING_TONGUE_CONFIRMATION,
  CRAVING_MIND_DIRECTION,
  CRAVING_CLINICAL_CASES,
  CRAVING_FINAL_REMINDER,
  TRIDOSHA_AND_DHATU_MAP,
  POTENCY_SELECTION_TIERS,
  POTENCY_DECISION_FACTORS,
  POTENCY_DISCLAIMER,
  SYSTEM_CONDITIONS_COMBINATIONS,
  HANDBOOK_DECISION_TREE_5_STEPS,
  THREE_RECALL_FORMULAS,
  TEN_GOLDEN_RULES,
  DAILY_TIMING_CHEAT_SHEET,
  HANDBOOK_RED_FLAGS,
} from '../data/tenOriginAndChartsData';

interface TenOriginAndChartsPanelProps {
  lang: Language;
  onJumpToSalt: (saltId: string) => void;
  playChime?: () => void;
}

type PanelKey =
  | ''
  | 'face_svg'
  | 'tongue_svg'
  | 'clock_svg'
  | 'illustrated'
  | 'tam'
  | 'cravings'
  | 'potency'
  | 'sangam'
  | 'conditions'
  | 'handbook';

const DOSHA_BADGE: Record<'kapha' | 'pitta' | 'vata' | 'kapha_pitta', { cls: string; en: string; hi: string; pa: string }> = {
  kapha: { cls: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300', en: 'Kapha', hi: 'कफ', pa: 'ਕਫ਼' },
  pitta: { cls: 'bg-rose-500/15 text-rose-800 dark:text-rose-300', en: 'Pitta', hi: 'पित्त', pa: 'ਪਿੱਤ' },
  vata: { cls: 'bg-sky-500/15 text-sky-800 dark:text-sky-300', en: 'Vata', hi: 'वात', pa: 'ਵਾਤ' },
  kapha_pitta: { cls: 'bg-amber-500/15 text-amber-800 dark:text-amber-300', en: 'Kapha+Pitta', hi: 'कफ+पित्त', pa: 'ਕਫ਼+ਪਿੱਤ' },
};

export const TenOriginAndChartsPanel: React.FC<TenOriginAndChartsPanelProps> = ({
  lang,
  onJumpToSalt,
  playChime,
}) => {
  const [openKey, setOpenKey] = useState<PanelKey>('');
  const [cravingCat, setCravingCat] = useState<string>('all');
  const [conditionCat, setConditionCat] = useState<string>('all');

  const toggle = (key: PanelKey) => {
    setOpenKey((prev) => (prev === key ? '' : key));
    playChime?.();
  };

  const saltShortName = (id: string) => getPureSaltShortName(id, lang);

  const labels = {
    en: {
      heading: 'Extended Reference Charts Library',
      sub: 'Ten Origin Theory (TAM), Cravings Clinical Guide, Potency Selection, Ayurveda Sangam, System Combinations & Golden Rules — 100% offline, zero raw images.',
      faceSvg: 'Cell Salt Face Diagnosis Map (Interactive Diagram)',
      tongueSvg: 'Tongue Coating Confirmation Map (Interactive Diagram)',
      clockSvg: '24-Hour Body Clock & 5 Elements Wheel (Interactive Diagram)',
      tam: 'Ten Origin Theory (TAM) · 10 Stages & Yin/Yang',
      illustrated: '9 Illustrated Reference Cards (Face, Tongue, Pregnancy 1–9, Cravings & 24h Clock)',
      cravings: 'Food Cravings → Tissue Salts & Ayurveda Guide',
      potency: 'Homeopathic Potency Selection (13 Clinical Factors)',
      sangam: 'Ayurveda Sangam · Tridosha, Dhatus & Kabir Vani',
      conditions: 'System Conditions & Cell Salt Combinations',
      handbook: '5-Step Decision Tree, 10 Golden Rules & Daily Timing',
      all: 'All',
      tongueConf: 'Tongue Confirmation',
      mindDir: 'Mind Direction',
      clinicalCases: 'Quick Clinical Cases',
      factorCol: 'Clinical Factor',
      highCol: 'High (1M–LM)',
      medCol: 'Medium (30C/200C)',
      lowCol: 'Low (3X–30X)',
      tridoshaTitle: 'Tridosha Balance',
      dhatuTitle: 'Dhatu Nourishment',
      principlesTitle: 'Ayurvedic Purification Principles',
      kabirTitle: 'Satguru Kabir Saheb Vani Guidance',
      recallTitle: 'Remember in Simple Groups',
      firstSaltTitle: 'First Salt Rule',
      goldenRulesTitle: '10 Golden Rules',
      timingTitle: 'Daily Timing Quick Sheet',
      redFlagsTitle: 'Seek Immediate Medical Care If:',
    },
    hi: {
      heading: 'विस्तृत संदर्भ चार्ट पुस्तकालय',
      sub: 'सचित्र ऑफ़लाइन रेखाचित्र, दस मूल सिद्धांत, भोजन इच्छा, शक्ति चयन, आयुर्वेद संगम, प्रणाली संयोजन व १० सुनहरे नियम — १००% ऑफ़लाइन।',
      faceSvg: 'चेहरे से ऊतक लवण पहचान (सचित्र मानचित्र)',
      tongueSvg: 'जीभ की परत से लवण पुष्टि (सचित्र मानचित्र)',
      clockSvg: '२४-घंटे की जीवन-घड़ी एवं पंचतत्व चक्र (सचित्र पहिया)',
      tam: 'दस मूल सिद्धांत · १० अवस्थाएं व संतुलन',
      illustrated: '९ सचित्र संदर्भ कार्ड (चेहरा, जीभ, गर्भावस्था १–९, भोजन लालसा व २४-घंटे घड़ी)',
      cravings: 'भोजन इच्छाएं → ऊतक लवण व आयुर्वेद',
      potency: 'होम्योपैथिक शक्ति चयन (१३ क्लिनिकल मापदंड)',
      sangam: 'आयुर्वेद संगम · त्रिदोष, धातु व सतगुरु कबीर वाणी',
      conditions: 'रोग प्रणाली एवं कोशिकीय लवण संयोजन',
      handbook: '५-चरणीय निर्णय वृक्ष, १० सुनहरे नियम व दैनिक समय',
      all: 'सभी',
      tongueConf: 'जीभ से पुष्टि',
      mindDir: 'मानसिक दिशा',
      clinicalCases: 'त्वरित उदाहरण',
      factorCol: 'मापदंड',
      highCol: 'उच्च (१एम–एलएम)',
      medCol: 'मध्यम (३०सी/२००सी)',
      lowCol: 'निम्न (३एक्स–३०एक्स)',
      tridoshaTitle: 'त्रिदोष संतुलन',
      dhatuTitle: 'धातु पोषण के अनुसार',
      principlesTitle: 'आयुर्वेदिक शुद्धि सिद्धांत',
      kabirTitle: 'सतगुरु कबीर साहेब वाणी संदेश',
      recallTitle: 'सरल समूहों में याद रखें',
      firstSaltTitle: 'सबसे पहले कौन सा लवण',
      goldenRulesTitle: '१० सुनहरे नियम',
      timingTitle: 'दैनिक समय सारणी',
      redFlagsTitle: 'इन स्थितियों में तुरंत डॉक्टर से मिलें:',
    },
    pa: {
      heading: 'ਵਿਸਤ੍ਰਿਤ ਹਵਾਲਾ ਚਾਰਟ ਲਾਇਬ੍ਰੇਰੀ',
      sub: 'ਸਚਿੱਤਰ ਆਫ਼ਲਾਈਨ ਨਕਸ਼ੇ, ਦਸ ਮੂਲ ਸਿਧਾਂਤ, ਭੋਜਨ ਇੱਛਾਵਾਂ, ਸ਼ਕਤੀ ਚੋਣ, ਆਯੁਰਵੇਦ ਸੰਗਮ ਤੇ ੧੦ ਸੁਨਹਿਰੀ ਨਿਯਮ — ੧੦੦% ਆਫ਼ਲਾਈਨ।',
      faceSvg: 'ਚਿਹਰੇ ਤੋਂ ਟਿਸ਼ੂ ਲੂਣ ਪਛਾਣ (ਸਚਿੱਤਰ ਨਕਸ਼ਾ)',
      tongueSvg: 'ਜੀਭ ਦੀ ਪਰਤ ਤੋਂ ਲੂਣ ਪੁਸ਼ਟੀ (ਸਚਿੱਤਰ ਨਕਸ਼ਾ)',
      clockSvg: '੨੪-ਘੰਟੇ ਦੀ ਜੀਵਨ-ਘੜੀ ਅਤੇ ਪੰਚਤੱਤ ਚੱਕਰ (ਸਚਿੱਤਰ ਪਹੀਆ)',
      tam: 'ਦਸ ਮੂਲ ਸਿਧਾਂਤ · ੧੦ ਅਵਸਥਾਵਾਂ ਤੇ ਸੰਤੁਲਨ',
      illustrated: '੯ ਸਚਿੱਤਰ ਹਵਾਲਾ ਕਾਰਡ (ਚਿਹਰਾ, ਜੀਭ, ਗਰਭ ਅਵਸਥਾ ੧–੯, ਲਾਲਸਾ ਤੇ ੨੪-ਘੰਟੇ ਘੜੀ)',
      cravings: 'ਭੋਜਨ ਇੱਛਾਵਾਂ → ਟਿਸ਼ੂ ਲੂਣ ਤੇ ਆਯੁਰਵੇਦ',
      potency: 'ਹੋਮਿਓਪੈਥਿਕ ਸ਼ਕਤੀ ਚੋਣ (੧੩ ਮਾਪਦੰਡ)',
      sangam: 'ਆਯੁਰਵੇਦ ਸੰਗਮ · ਤ੍ਰਿਦੋਸ਼, ਧਾਤੂ ਤੇ ਸਤਗੁਰੂ ਕਬੀਰ ਵਾਣੀ',
      conditions: 'ਪ੍ਰਣਾਲੀ ਅਨੁਸਾਰ ਲੂਣਾਂ ਦੇ ਸੰਯੋਜਨ',
      handbook: '੫-ਪੜਾਵੀ ਫ਼ੈਸਲਾ ਰੁੱਖ, ੧੦ ਸੁਨਹਿਰੀ ਨਿਯਮ ਤੇ ਸਮਾਂ',
      all: 'ਸਾਰੇ',
      tongueConf: 'ਜੀਭ ਨਾਲ ਪੁਸ਼ਟੀ',
      mindDir: 'ਮਾਨਸਿਕ ਦਿਸ਼ਾ',
      clinicalCases: 'ਤੁਰੰਤ ਉਦਾਹਰਣਾਂ',
      factorCol: 'ਮਾਪਦੰਡ',
      highCol: 'ਉੱਚ (੧ਐਮ–ਐਲਐਮ)',
      medCol: 'ਦਰਮਿਆਨੀ (੩੦ਸੀ/੨੦੦ਸੀ)',
      lowCol: 'ਹੇਠਲੀ (੩ਐਕਸ–੩੦ਐਕਸ)',
      tridoshaTitle: 'ਤ੍ਰਿਦੋਸ਼ ਸੰਤੁਲਨ',
      dhatuTitle: 'ਧਾਤੂ ਪੋਸ਼ਣ ਅਨੁਸਾਰ',
      principlesTitle: 'ਆਯੁਰਵੇਦਿਕ ਸ਼ੁੱਧੀ ਸਿਧਾਂਤ',
      kabirTitle: 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਵਾਣੀ ਸੰਦੇਸ਼',
      recallTitle: 'ਸੌਖੇ ਸਮੂਹਾਂ ਵਿੱਚ ਯਾਦ ਰੱਖੋ',
      firstSaltTitle: 'ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਲੂਣ',
      goldenRulesTitle: '੧੦ ਸੁਨਹਿਰੀ ਨਿਯਮ',
      timingTitle: 'ਰੋਜ਼ਾਨਾ ਸਮਾਂ ਸਾਰਣੀ',
      redFlagsTitle: 'ਇਨ੍ਹਾਂ ਹਾਲਾਤਾਂ ਵਿੱਚ ਤੁਰੰਤ ਡਾਕਟਰ ਕੋਲ ਜਾਓ:',
    },
  }[lang];

  const renderSaltChip = (id: string) => (
    <button
      key={id}
      type="button"
      onClick={() => onJumpToSalt(id)}
      className="px-2 py-0.5 rounded-lg bg-teal-800/12 border border-teal-700/25 text-teal-900 dark:text-teal-200 text-[10.5px] font-bold hover:bg-teal-800/20 cursor-pointer"
    >
      {saltShortName(id)}
    </button>
  );

  const visibleCravingCats =
    cravingCat === 'all'
      ? MASTER_CRAVINGS_CATEGORIES
      : MASTER_CRAVINGS_CATEGORIES.filter((c) => c.id === cravingCat);

  const visibleConditions =
    conditionCat === 'all'
      ? SYSTEM_CONDITIONS_COMBINATIONS
      : SYSTEM_CONDITIONS_COMBINATIONS.filter((g) => g.id === conditionCat);

  return (
    <div className="space-y-3 pt-2">
      <div className="space-y-0.5 px-1">
        <h3 className="text-xs sm:text-sm font-serif font-black text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>{labels.heading}</span>
        </h3>
        <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">{labels.sub}</p>
      </div>

      {/* A. INTERACTIVE FACE DIAGNOSIS MAP SVG */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden">
        <button
          type="button"
          onClick={() => toggle('face_svg')}
          className="w-full min-h-[46px] px-3.5 py-2.5 flex items-center justify-between text-left text-xs font-bold text-[var(--text-main)] hover:bg-amber-500/5 cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span>{labels.faceSvg}</span>
          </span>
          {openKey === 'face_svg' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {openKey === 'face_svg' && (
          <div className="p-3 pt-1">
            <FaceDiagnosisMapSvg lang={lang} onJumpToSalt={onJumpToSalt} playChime={playChime} />
          </div>
        )}
      </div>

      {/* B. INTERACTIVE TONGUE COATING CONFIRMATION SVG */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden">
        <button
          type="button"
          onClick={() => toggle('tongue_svg')}
          className="w-full min-h-[46px] px-3.5 py-2.5 flex items-center justify-between text-left text-xs font-bold text-[var(--text-main)] hover:bg-amber-500/5 cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{labels.tongueSvg}</span>
          </span>
          {openKey === 'tongue_svg' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {openKey === 'tongue_svg' && (
          <div className="p-3 pt-1">
            <TongueCoatingMapSvg lang={lang} onJumpToSalt={onJumpToSalt} playChime={playChime} />
          </div>
        )}
      </div>

      {/* C. INTERACTIVE 24-HOUR BODY CLOCK & 5 ELEMENTS WHEEL SVG */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden">
        <button
          type="button"
          onClick={() => toggle('clock_svg')}
          className="w-full min-h-[46px] px-3.5 py-2.5 flex items-center justify-between text-left text-xs font-bold text-[var(--text-main)] hover:bg-amber-500/5 cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
            <span>{labels.clockSvg}</span>
          </span>
          {openKey === 'clock_svg' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {openKey === 'clock_svg' && (
          <div className="p-3 pt-1">
            <BodyClock5ElementsWheelSvg lang={lang} onJumpToSalt={onJumpToSalt} playChime={playChime} />
          </div>
        )}
      </div>

      {/* 0. ILLUSTRATED REFERENCE CARDS */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden">
        <button
          type="button"
          onClick={() => toggle('illustrated')}
          className="w-full min-h-[46px] px-3.5 py-2.5 flex items-center justify-between text-left text-xs font-bold text-[var(--text-main)] hover:bg-amber-500/5 cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-rose-600 shrink-0" />
            <span className="text-rose-700 dark:text-rose-300 font-bold">{labels.illustrated}</span>
          </span>
          {openKey === 'illustrated' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {openKey === 'illustrated' && (
          <div className="p-3 pt-1 space-y-2.5">
            <VaultReferenceLibrary
              lang={lang}
              onNavigateVault={(_tab, saltId) => {
                if (saltId) onJumpToSalt(saltId);
              }}
              playChime={playChime}
            />
          </div>
        )}
      </div>

      {/* 1. TEN ORIGIN THEORY (TAM) */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden">
        <button
          type="button"
          onClick={() => toggle('tam')}
          className="w-full min-h-[46px] px-3.5 py-2.5 flex items-center justify-between text-left text-xs font-bold text-[var(--text-main)] hover:bg-amber-500/5 cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-amber-600 shrink-0" />
            <span>{labels.tam}</span>
          </span>
          {openKey === 'tam' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {openKey === 'tam' && (
          <div className="p-3 pt-1 space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[10.5px]">
              {(['yin', 'yang', 'balanced'] as const).map((k) => (
                <div
                  key={k}
                  className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)]"
                >
                  {YIN_YANG_NATURE_KEY[k][lang]}
                </div>
              ))}
            </div>
            <div className="space-y-2">
              {TEN_ORIGIN_THEORY_STAGES.map((st) => (
                <div
                  key={st.stage}
                  className="p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1.5 text-[11px]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-serif font-bold text-[var(--text-main)]">{st.title[lang]}</span>
                    <span
                      className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                        st.nature === 'yin'
                          ? 'bg-sky-500/15 text-sky-800 dark:text-sky-300'
                          : st.nature === 'yang'
                          ? 'bg-rose-500/15 text-rose-800 dark:text-rose-300'
                          : 'bg-purple-500/15 text-purple-800 dark:text-purple-300'
                      }`}
                    >
                      {st.natureLabel[lang]}
                    </span>
                  </div>
                  <div className="text-[var(--text-muted)]">
                    <strong>{st.tamMeaning[lang]}</strong> · {st.primaryQuality[lang]}
                  </div>
                  <p className="text-[var(--text-main)] leading-relaxed">{st.matchReason[lang]}</p>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">{st.saltIds.map(renderSaltChip)}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 2. BIOCHEMIC CRAVINGS → TISSUE SALTS & AYURVEDA */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden">
        <button
          type="button"
          onClick={() => toggle('cravings')}
          className="w-full min-h-[46px] px-3.5 py-2.5 flex items-center justify-between text-left text-xs font-bold text-[var(--text-main)] hover:bg-amber-500/5 cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Utensils className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span>{labels.cravings}</span>
          </span>
          {openKey === 'cravings' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {openKey === 'cravings' && (
          <div className="p-3 pt-1 space-y-3">
            {/* 6-step Golden Clinical Formula */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {GOLDEN_CRAVING_FORMULA.map((s) => (
                <div
                  key={s.step}
                  className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/25 text-[10.5px] font-bold text-amber-900 dark:text-amber-200"
                >
                  {s.step}. {s[lang]}
                </div>
              ))}
            </div>

            {/* Category filter */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setCravingCat('all')}
                className={`px-2.5 py-1 rounded-xl text-[10.5px] font-bold border cursor-pointer ${
                  cravingCat === 'all'
                    ? 'bg-teal-800 border-teal-700 text-white'
                    : 'bg-[var(--bg-card)] border-[var(--border-color)] text-[var(--text-main)]'
                }`}
              >
                {labels.all}
              </button>
              {MASTER_CRAVINGS_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCravingCat(cat.id)}
                  className={`px-2.5 py-1 rounded-xl text-[10.5px] font-bold border cursor-pointer ${
                    cravingCat === cat.id
                      ? 'bg-teal-800 border-teal-700 text-white'
                      : 'bg-[var(--bg-card)] border-[var(--border-color)] text-[var(--text-main)]'
                  }`}
                >
                  {cat.title[lang]}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {visibleCravingCats.map((cat) => (
                <div
                  key={cat.id}
                  className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1.5"
                >
                  <div className="text-[11px] font-serif font-bold text-amber-800 dark:text-amber-300">
                    {cat.title[lang]}
                  </div>
                  <div className="space-y-1.5">
                    {cat.items.map((it) => {
                      const dBadge = DOSHA_BADGE[it.dosha];
                      return (
                        <div
                          key={it.id}
                          className="flex items-start justify-between gap-2 text-[10.5px] border-t border-[var(--border-color)]/60 pt-1.5 first:border-t-0 first:pt-0"
                        >
                          <div className="min-w-0">
                            <span className="font-semibold text-[var(--text-main)]">{it.item[lang]}</span>
                            <span className={`ml-1.5 inline-block px-1.5 py-0.2 rounded text-[9.5px] font-bold ${dBadge.cls}`}>
                              {dBadge[lang]}
                            </span>
                          </div>
                          <div className="flex flex-wrap justify-end gap-1 shrink-0">
                            {it.saltIds.map(renderSaltChip)}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Tongue Confirmation + Mind Direction */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1.5">
                <div className="text-[11px] font-bold text-teal-800 dark:text-teal-300">{labels.tongueConf}</div>
                {CRAVING_TONGUE_CONFIRMATION.map((row, idx) => (
                  <div key={idx} className="flex items-center justify-between text-[10.5px] gap-2">
                    <span>{row.clue[lang]}</span>
                    {renderSaltChip(row.saltId)}
                  </div>
                ))}
              </div>
              <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1.5">
                <div className="text-[11px] font-bold text-purple-800 dark:text-purple-300">{labels.mindDir}</div>
                {CRAVING_MIND_DIRECTION.map((row, idx) => (
                  <div key={idx} className="flex items-center justify-between text-[10.5px] gap-2">
                    <span>{row.clue[lang]}</span>
                    {renderSaltChip(row.saltId)}
                  </div>
                ))}
              </div>
            </div>

            {/* 4 Quick Clinical Cases */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold text-[var(--text-main)]">{labels.clinicalCases}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {CRAVING_CLINICAL_CASES.map((cc) => (
                  <div key={cc.id} className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[10.5px] space-y-1">
                    <div className="font-bold text-amber-800 dark:text-amber-300">{cc.title[lang]}</div>
                    <p className="text-[var(--text-muted)]">{cc.pattern[lang]}</p>
                    <div className="flex items-center gap-1.5">
                      {renderSaltChip(cc.saltId)}
                      <span className="text-[10px] font-mono text-[var(--text-muted)]">{cc.potency}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-bold text-emerald-900 dark:text-emerald-200">
              {CRAVING_FINAL_REMINDER[lang]}
            </div>
          </div>
        )}
      </div>

      {/* 3. HOMEOPATHIC POTENCY SELECTION */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden">
        <button
          type="button"
          onClick={() => toggle('potency')}
          className="w-full min-h-[46px] px-3.5 py-2.5 flex items-center justify-between text-left text-xs font-bold text-[var(--text-main)] hover:bg-amber-500/5 cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-sky-700 dark:text-sky-400 shrink-0" />
            <span>{labels.potency}</span>
          </span>
          {openKey === 'potency' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {openKey === 'potency' && (
          <div className="p-3 pt-1 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {POTENCY_SELECTION_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className="p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1.5 text-[11px]"
                >
                  <div className="font-serif font-bold text-[var(--text-main)]">{tier.title[lang]}</div>
                  <div className="text-[10.5px] font-mono font-bold text-amber-700 dark:text-amber-300">
                    {tier.range}
                  </div>
                  <ul className="space-y-1 text-[10.5px] text-[var(--text-muted)] list-disc pl-4">
                    {tier.points.map((pt, i) => (
                      <li key={i}>{pt[lang]}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="overflow-x-auto rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)]">
              <table className="w-full text-left border-collapse text-[10.5px]">
                <thead>
                  <tr className="bg-[var(--bg-card-sub)] border-b border-[var(--border-color)]">
                    <th className="p-2 font-bold">{labels.factorCol}</th>
                    <th className="p-2 font-bold text-sky-800 dark:text-sky-300">{labels.highCol}</th>
                    <th className="p-2 font-bold text-emerald-800 dark:text-emerald-300">{labels.medCol}</th>
                    <th className="p-2 font-bold text-amber-800 dark:text-amber-300">{labels.lowCol}</th>
                  </tr>
                </thead>
                <tbody>
                  {POTENCY_DECISION_FACTORS.map((row) => (
                    <tr key={row.id} className="border-t border-[var(--border-color)]/60">
                      <td className="p-2 font-semibold">{row.factor[lang]}</td>
                      <td className="p-2">{row.high[lang]}</td>
                      <td className="p-2">{row.medium[lang]}</td>
                      <td className="p-2">{row.low[lang]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-[10.5px] flex items-start gap-2 text-amber-900 dark:text-amber-200">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{POTENCY_DISCLAIMER[lang]}</span>
            </div>
          </div>
        )}
      </div>

      {/* 4. AYURVEDA SANGAM & SATGURU KABIR VANI */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden">
        <button
          type="button"
          onClick={() => toggle('sangam')}
          className="w-full min-h-[46px] px-3.5 py-2.5 flex items-center justify-between text-left text-xs font-bold text-[var(--text-main)] hover:bg-amber-500/5 cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{labels.sangam}</span>
          </span>
          {openKey === 'sangam' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {openKey === 'sangam' && (
          <div className="p-3 pt-1 space-y-3 text-[11px]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1.5">
                <div className="font-bold text-amber-800 dark:text-amber-300">{labels.tridoshaTitle}</div>
                {TRIDOSHA_AND_DHATU_MAP.tridosha.map((row, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="font-semibold text-[var(--text-main)]">
                      {row.label[lang]} ({row.numbers.join(', ')})
                    </div>
                    <div className="flex flex-wrap gap-1">{row.saltIds.map(renderSaltChip)}</div>
                  </div>
                ))}
              </div>
              <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1.5">
                <div className="font-bold text-emerald-800 dark:text-emerald-300">{labels.dhatuTitle}</div>
                {TRIDOSHA_AND_DHATU_MAP.dhatus.map((row, idx) => (
                  <div key={idx} className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="font-semibold">{row.label[lang]}</span>
                    <div className="flex flex-wrap gap-1">{row.saltIds.map(renderSaltChip)}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1">
              <div className="font-bold text-teal-800 dark:text-teal-300">{labels.principlesTitle}</div>
              {TRIDOSHA_AND_DHATU_MAP.principles.map((p, i) => (
                <div key={i} className="text-[10.5px] font-medium">• {p[lang]}</div>
              ))}
            </div>

            <div className="space-y-2">
              <div className="font-bold text-amber-800 dark:text-amber-300">{labels.kabirTitle}</div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                {TRIDOSHA_AND_DHATU_MAP.kabirMessages.map((msg) => (
                  <div key={msg.id} className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 space-y-1">
                    <p className="font-serif font-bold text-[11px] text-[var(--text-main)] leading-relaxed">
                      “{msg.doha[lang]}”
                    </p>
                    <p className="text-[10.5px] text-[var(--text-muted)]">{msg.meaning[lang]}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 5. SYSTEM CONDITIONS & COMBINATIONS */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden">
        <button
          type="button"
          onClick={() => toggle('conditions')}
          className="w-full min-h-[46px] px-3.5 py-2.5 flex items-center justify-between text-left text-xs font-bold text-[var(--text-main)] hover:bg-amber-500/5 cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Stethoscope className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
            <span>{labels.conditions}</span>
          </span>
          {openKey === 'conditions' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {openKey === 'conditions' && (
          <div className="p-3 pt-1 space-y-2.5">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setConditionCat('all')}
                className={`px-2.5 py-1 rounded-xl text-[10.5px] font-bold border cursor-pointer ${
                  conditionCat === 'all'
                    ? 'bg-teal-800 border-teal-700 text-white'
                    : 'bg-[var(--bg-card)] border-[var(--border-color)] text-[var(--text-main)]'
                }`}
              >
                {labels.all}
              </button>
              {SYSTEM_CONDITIONS_COMBINATIONS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setConditionCat(g.id)}
                  className={`px-2.5 py-1 rounded-xl text-[10.5px] font-bold border cursor-pointer ${
                    conditionCat === g.id
                      ? 'bg-teal-800 border-teal-700 text-white'
                      : 'bg-[var(--bg-card)] border-[var(--border-color)] text-[var(--text-main)]'
                  }`}
                >
                  {g.title[lang]}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {visibleConditions.map((group) => (
                <div
                  key={group.id}
                  className={`p-3 rounded-xl border space-y-2 ${
                    group.isUrgentSupport
                      ? 'bg-rose-500/5 border-rose-500/30'
                      : 'bg-[var(--bg-card)] border-[var(--border-color)]'
                  }`}
                >
                  <div className="text-[11px] font-serif font-bold text-[var(--text-main)]">
                    {group.title[lang]}
                  </div>
                  {group.safetyNote && (
                    <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/25 text-[10px] text-rose-900 dark:text-rose-200 flex items-start gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{group.safetyNote[lang]}</span>
                    </div>
                  )}
                  <div className="space-y-1.5">
                    {group.entries.map((entry, idx) => (
                      <div key={idx} className="text-[10.5px] space-y-1 border-t border-[var(--border-color)]/60 pt-1.5 first:border-t-0 first:pt-0">
                        <div className="font-semibold text-[var(--text-main)]">{entry.name[lang]}</div>
                        <div className="flex flex-wrap gap-1">{entry.saltIds.map(renderSaltChip)}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 6. 5-STEP DECISION TREE, 3 RECALL FORMULAS, 10 GOLDEN RULES, TIMING & RED FLAGS */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden">
        <button
          type="button"
          onClick={() => toggle('handbook')}
          className="w-full min-h-[46px] px-3.5 py-2.5 flex items-center justify-between text-left text-xs font-bold text-[var(--text-main)] hover:bg-amber-500/5 cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <ListChecks className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
            <span>{labels.handbook}</span>
          </span>
          {openKey === 'handbook' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {openKey === 'handbook' && (
          <div className="p-3 pt-1 space-y-3 text-[11px]">
            <div className="space-y-2">
              {HANDBOOK_DECISION_TREE_5_STEPS.map((st) => (
                <div key={st.step} className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1.5">
                  <div className="font-bold text-teal-800 dark:text-teal-300">
                    {st.step}. {st.question[lang]}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {st.branches.map((br, i) => (
                      <div key={i} className="flex items-center gap-1 flex-wrap text-[10.5px]">
                        <span className="text-[var(--text-muted)]">{br.clue[lang]}</span>
                        {br.saltIds.map(renderSaltChip)}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1.5">
                <div className="font-bold text-amber-800 dark:text-amber-300">{labels.recallTitle}</div>
                {THREE_RECALL_FORMULAS.groupRule.map((gr, i) => (
                  <div key={i} className="text-[10.5px]">
                    <strong>{gr.group}:</strong> {gr.salts} — <span className="text-[var(--text-muted)]">{gr.role[lang]}</span>
                  </div>
                ))}
              </div>
              <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1.5">
                <div className="font-bold text-amber-800 dark:text-amber-300">{labels.firstSaltTitle}</div>
                {THREE_RECALL_FORMULAS.firstSaltRule.map((fs, i) => (
                  <div key={i} className="flex items-center justify-between gap-2 text-[10.5px]">
                    <span>{fs.situation[lang]}</span>
                    {renderSaltChip(fs.saltId)}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1">
                <div className="font-bold text-emerald-800 dark:text-emerald-300">{labels.goldenRulesTitle}</div>
                {TEN_GOLDEN_RULES.map((rule, i) => (
                  <div key={i} className="text-[10.5px] leading-relaxed">{rule[lang]}</div>
                ))}
              </div>
              <div className="space-y-2">
                <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1.5">
                  <div className="font-bold text-sky-800 dark:text-sky-300">{labels.timingTitle}</div>
                  {DAILY_TIMING_CHEAT_SHEET.map((row, i) => (
                    <div key={i} className="flex items-center justify-between gap-2 text-[10.5px]">
                      <span><strong>{row.timing[lang]}</strong> · {row.purpose[lang]}</span>
                      {renderSaltChip(row.saltId)}
                    </div>
                  ))}
                </div>
                <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-1">
                  <div className="font-bold text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>{labels.redFlagsTitle}</span>
                  </div>
                  {HANDBOOK_RED_FLAGS.map((rf, i) => (
                    <div key={i} className="text-[10.5px] text-rose-900 dark:text-rose-200">• {rf[lang]}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
