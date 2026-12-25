import React, { useState, useMemo } from 'react';
import {
  Baby,
  Utensils,
  Clock,
  Sparkles,
  Flame,
  Wind,
  Droplets,
  Layers,
  Smartphone,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Calendar,
  ShieldCheck,
  Scale,
  Compass,
  BookOpen,
  Coffee,
  Heart,
  Eye,
  Check,
  Zap,
} from 'lucide-react';
import { Language, VaultTab } from '../types';
import {
  PREGNANCY_MONTH_SALTS,
  TRIMESTER_ADVICES,
  NEWBORN_CARE_ITEMS,
  CONCEPTION_DEFICIENCY_EXAMPLES,
  CRAVINGS_MASTER_LIST,
  CRAVING_CLINICAL_CASES,
  ORGAN_CLOCK_12_HOURS,
  EMOTIONAL_SHIFT_MAP,
  MORNING_TO_NIGHT_SCHEDULE,
  PregnancyMonthItem,
} from '../data/referenceLibraryData';
import {
  FaceDiagnosisMapSvg,
  TongueCoatingMapSvg,
  BodyClock5ElementsWheelSvg,
  getPureSaltShortName,
} from './ReferenceSvgDiagrams';
import {
  YIN_YANG_PAIRS_DATA,
  CELLULAR_SYSTEM_STAGES,
  CLINICAL_DECISION_QUESTIONS,
  MUCUS_COLOR_GUIDE,
  THREE_RECALL_FORMULAS_GUIDE,
  TEN_GOLDEN_RULES_GUIDE,
  THIRTEEN_MINERAL_SALTS,
  POTENCY_SELECTION_MATRIX,
  YinYangPair,
  CellularSystemStage,
  EssentialMineralItem,
} from '../data/advancedReferenceData';

interface VaultReferenceLibraryProps {
  lang: Language;
  onNavigateVault: (tab: VaultTab, saltId?: string) => void;
  playChime?: () => void;
}

type ActiveCardTab =
  | 'face'
  | 'tongue'
  | 'bodyclock'
  | 'pregnancy'
  | 'cravings'
  | 'yinyang'
  | 'cellular'
  | 'decision'
  | 'minerals';

const DEVANAGARI_NUMS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
const GURMUKHI_NUMS = ['੦', '੧', '੨', '੩', '੪', '੫', '੬', '੭', '੮', '੯'];

function toLocDigits(val: number | string, lang: Language): string {
  const str = String(val);
  if (lang === 'hi') {
    return str.replace(/\d/g, (d) => DEVANAGARI_NUMS[Number(d)] || d);
  }
  if (lang === 'pa') {
    return str.replace(/\d/g, (d) => GURMUKHI_NUMS[Number(d)] || d);
  }
  return str;
}

export const VaultReferenceLibrary: React.FC<VaultReferenceLibraryProps> = ({
  lang,
  onNavigateVault,
  playChime,
}) => {
  const [activeCardTab, setActiveCardTab] = useState<ActiveCardTab>('pregnancy');

  // Card 1: Pregnancy states
  const [selectedMonth, setSelectedMonth] = useState<number>(1);
  const [activeTrimesterTab, setActiveTrimesterTab] = useState<1 | 2 | 3>(1);
  const [selectedExampleId, setSelectedExampleId] = useState<string>('march_5_to_dec_5');
  const [expandedNewbornId, setExpandedNewbornId] = useState<string | null>('nb_cranial_teething');

  // Card 2: Cravings states
  const [cravingFilter, setCravingFilter] = useState<'all' | 'food' | 'lifestyle' | 'unusual'>('all');
  const [selectedCravingId, setSelectedCravingId] = useState<string>('cr_sweets');
  const [expandedCaseNumber, setExpandedCaseNumber] = useState<number | null>(1);

  // Card 3: Body Clock states
  const [selectedHourRange, setSelectedHourRange] = useState<string>('07:00 – 09:00');
  const [selectedElementId, setSelectedElementId] = useState<'earth' | 'water' | 'fire' | 'air' | 'space'>('fire');

  // Card 4: Yin-Yang states
  const [selectedYinYangId, setSelectedYinYangId] = useState<string>('pair_1');

  // Card 5: Cellular System states
  const [activeStageNumber, setActiveStageNumber] = useState<number>(1);

  // Card 6: Clinical Decision Tree states
  const [decisionAnswers, setDecisionAnswers] = useState<Record<number, number>>({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 });

  // Card 7: Minerals Matrix states
  const [mineralCategoryFilter, setMineralCategoryFilter] = useState<'all' | 'tissue_salt' | 'gold_chloride'>('all');
  const [selectedMineralId, setSelectedMineralId] = useState<string>('calc-fluor');

  const labels = {
    en: {
      libraryTitle: 'Illustrated Clinical Reference Library (9 Master Cards)',
      librarySub: 'Interactive Face & Tongue Diagrams, 24h Organ Clock Wheel, Timelines, Yin-Yang Pairings, Cellular Systems, Decision Trees & 13 Minerals',
      tabFace: '1. Face Map',
      tabTongue: '2. Tongue Map',
      tabBodyClock: '3. 24h Clock & Elements',
      tabPregnancy: '4. Pregnancy 1–9',
      tabCravings: '5. Cravings & Lifestyle',
      tabYinYang: '6. Yin-Yang Pairs',
      tabCellular: '7. 4-Stage Cellular',
      tabDecision: '8. Decision Tree',
      tabMinerals: '9. 13 Minerals & Potencies',
      jumpSalt: 'View in 12 Tissue Salts Pothi',
      monthPrefix: 'Month',
      trimesterPrefix: 'Trimester',
      conceptionSection: 'Conception-to-Birth 9-Month Salt Progression & Constitutional Gap',
      newbornSection: 'Gentle Newborn Care (Infant Biochemic Milestones)',
      casesSection: '4 Documented Clinical Cases (Real Patient Records)',
      elementsTitle: 'Pancha Mahabhuta (5 Elements) Wheel & Governed Tissues',
      emotionsTitle: 'Emotional Balance & Circadian Tissue Salt Modulation',
      scheduleTitle: 'Morning-to-Night Natural Circadian Dosing Schedule',
      monthTimelineTitle: 'Month 1–9 Tissue Salts Gestational Pathway',
    },
    hi: {
      libraryTitle: 'सचित्र संदर्भ पुस्तकालय (९ मास्टर कार्ड)',
      librarySub: 'चेहरा व जीभ सचित्र मानचित्र, २४-घंटे जीवन-घड़ी, गर्भावस्था समय-रेखा, यिन-यांग जोड़ियाँ, कोशिकीय प्रणाली, निर्णय वृक्ष एवं १३ खनिज',
      tabFace: '१. चेहरा मानचित्र',
      tabTongue: '२. जीभ मानचित्र',
      tabBodyClock: '३. २४घंटे घड़ी व तत्व',
      tabPregnancy: '४. गर्भावस्था १–९',
      tabCravings: '५. भोजन व लालसा',
      tabYinYang: '६. यिन-यांग युग्म',
      tabCellular: '७. ४-चरणीय प्रणाली',
      tabDecision: '८. निर्णय वृक्ष',
      tabMinerals: '९. १३ खनिज व शक्ति',
      jumpSalt: 'द्वादश लवण पोथी में देखें',
      monthPrefix: 'माह',
      trimesterPrefix: 'त्रैमासिक',
      conceptionSection: 'गर्भाधान से जन्म तक ९-माह लवण निर्माण एवं जन्मजात संवैधानिक अंतर',
      newbornSection: 'नवजात शिशु देखरेख (बाल स्वास्थ्य के ५ प्रमुख चरण)',
      casesSection: '४ प्रामाणिक उदाहरण (स्वास्थ्य लाभ अभिलेख)',
      elementsTitle: 'पंचमहाभूत चक्र एवं शारीरिक धातु संतुलन',
      emotionsTitle: 'भावनात्मक संतुलन परिवर्तन एवं ऊतक लवण विधान',
      scheduleTitle: 'प्रातः से रात्रि प्राकृतिक दिनचर्या एवं लवण सेवन समय-सारणी',
      monthTimelineTitle: 'माह १–९ ऊतक लवण गर्भावधि पथ',
    },
    pa: {
      libraryTitle: 'ਸਚਿੱਤਰ ਹਵਾਲਾ ਲਾਇਬ੍ਰੇਰੀ (੯ ਮਾਸਟਰ ਕਾਰਡ)',
      librarySub: 'ਚਿਹਰਾ ਤੇ ਜੀਭ ਨਕਸ਼ੇ, ੨੪-ਘੰਟੇ ਜੀਵਨ-ਘੜੀ, ਗਰਭ ਅਵਸਥਾ ਸਮਾਂ-ਰੇਖਾ, ਯਿਨ-ਯਾਂਗ ਜੋੜੇ, ਸੈੱਲ ਪ੍ਰਣਾਲੀ, ਫ਼ੈਸਲਾ ਰੁੱਖ ਅਤੇ ੧੩ ਖਣਿਜ',
      tabFace: '੧. ਚਿਹਰਾ ਨਕਸ਼ਾ',
      tabTongue: '੨. ਜੀਭ ਨਕਸ਼ਾ',
      tabBodyClock: '੩. ੨੪ਘੰਟੇ ਘੜੀ ਤੇ ਤੱਤ',
      tabPregnancy: '੪. ਗਰਭ ਅਵਸਥਾ ੧–੯',
      tabCravings: '੫. ਭੋਜਨ ਤੇ ਲਾਲਸਾ',
      tabYinYang: '੬. ਯਿਨ-ਯਾਂਗ ਜੋੜੇ',
      tabCellular: '੭. ੪-ਪੜਾਵੀ ਪ੍ਰਣਾਲੀ',
      tabDecision: '੮. ਫ਼ੈਸਲਾ ਰੁੱਖ',
      tabMinerals: '੯. ੧੩ ਖਣਿਜ ਤੇ ਸ਼ਕਤੀ',
      jumpSalt: 'ਬਾਰਾਂ ਲੂਣ ਪੋਥੀ ਚ ਦੇਖੋ',
      monthPrefix: 'ਮਹੀਨਾ',
      trimesterPrefix: 'ਤਿਮਾਹੀ',
      conceptionSection: 'ਗਰਭ ਧਾਰਨ ਤੋਂ ਜਨਮ ਤੱਕ ੯-ਮਹੀਨੇ ਲੂਣ ਨਿਰਮਾਣ ਅਤੇ ਕੁਦਰਤੀ ਕਮੀ',
      newbornSection: 'ਨਵਜੰਮੇ ਬਾਲ ਦੀ ਸੰਭਾਲ (ਬਾਲ ਸਿਹਤ ਦੇ ੫ ਮੁੱਖ ਪੜਾਅ)',
      casesSection: '੪ ਪ੍ਰਮਾਣਿਤ ਉਦਾਹਰਣਾਂ (ਸਿਹਤ ਸੁਧਾਰ ਰਿਕਾਰਡ)',
      elementsTitle: 'ਪੰਚਮਹਾਭੂਤ ਚੱਕਰ ਅਤੇ ਸਰੀਰਕ ਧਾਤੂ ਸੰਤੁਲਨ',
      emotionsTitle: 'ਭਾਵਨਾਤਮਕ ਸੰਤੁਲਨ ਬਦਲਾਅ ਅਤੇ ਟਿਸ਼ੂ ਲੂਣ ਵਿਧੀ',
      scheduleTitle: 'ਸਵੇਰ ਤੋਂ ਰਾਤ ਕੁਦਰਤੀ ਰੁਟੀਨ ਅਤੇ ਲੂਣ ਸੇਵਨ ਸਮਾਂ-ਸਾਰਣੀ',
      monthTimelineTitle: 'ਮਹੀਨੇ ੧–੯ ਟਿਸ਼ੂ ਲੂਣ ਗਰਭ ਮਾਰਗ',
    },
  }[lang];

  // Selected Month Data
  const currentMonthData: PregnancyMonthItem = useMemo(() => {
    return PREGNANCY_MONTH_SALTS.find((m) => m.month === selectedMonth) || PREGNANCY_MONTH_SALTS[0];
  }, [selectedMonth]);

  // Filtered Cravings
  const filteredCravings = useMemo(() => {
    if (cravingFilter === 'all') return CRAVINGS_MASTER_LIST;
    return CRAVINGS_MASTER_LIST.filter((c) => c.type === cravingFilter);
  }, [cravingFilter]);

  // Selected Yin-Yang Pair
  const currentYinYangPair: YinYangPair = useMemo(() => {
    return YIN_YANG_PAIRS_DATA.find((p) => p.id === selectedYinYangId) || YIN_YANG_PAIRS_DATA[0];
  }, [selectedYinYangId]);

  // Selected Cellular Stage
  const currentCellularStage: CellularSystemStage = useMemo(() => {
    return CELLULAR_SYSTEM_STAGES.find((s) => s.stageNumber === activeStageNumber) || CELLULAR_SYSTEM_STAGES[0];
  }, [activeStageNumber]);

  // Filtered Minerals
  const filteredMinerals = useMemo(() => {
    if (mineralCategoryFilter === 'all') return THIRTEEN_MINERAL_SALTS;
    return THIRTEEN_MINERAL_SALTS.filter((m) => m.category === mineralCategoryFilter);
  }, [mineralCategoryFilter]);

  const currentMineralItem: EssentialMineralItem = useMemo(() => {
    return THIRTEEN_MINERAL_SALTS.find((m) => m.id === selectedMineralId) || THIRTEEN_MINERAL_SALTS[0];
  }, [selectedMineralId]);

  // Conception example
  const currentExample = useMemo(() => {
    return (
      CONCEPTION_DEFICIENCY_EXAMPLES.find((ex) => ex.id === selectedExampleId) ||
      CONCEPTION_DEFICIENCY_EXAMPLES[0]
    );
  }, [selectedExampleId]);

  return (
    <div className="w-full space-y-4">
      {/* Top Banner and Navigation for Reference Library */}
      <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-300">
              <Compass className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-base sm:text-lg font-black font-serif text-[var(--text-main)]">
                {labels.libraryTitle}
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                {labels.librarySub}
              </p>
            </div>
          </div>
          <span className="self-start sm:self-auto px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-teal-500/15 text-teal-800 dark:text-teal-300 border border-teal-500/25">
            {lang === 'hi' ? '९ सचित्र मास्टर कार्ड' : lang === 'pa' ? '੯ ਸਚਿੱਤਰ ਮਾਸਟਰ ਕਾਰਡ' : '9 Illustrated Cards'}
          </span>
        </div>

        {/* 9 Main Card Switchers */}
        <div className="mt-3.5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1.5">
          {[
            { id: 'face', label: labels.tabFace, icon: Eye },
            { id: 'tongue', label: labels.tabTongue, icon: Droplets },
            { id: 'bodyclock', label: labels.tabBodyClock, icon: Clock },
            { id: 'pregnancy', label: labels.tabPregnancy, icon: Baby },
            { id: 'cravings', label: labels.tabCravings, icon: Utensils },
            { id: 'yinyang', label: labels.tabYinYang, icon: Scale },
            { id: 'cellular', label: labels.tabCellular, icon: Layers },
            { id: 'decision', label: labels.tabDecision, icon: Compass },
            { id: 'minerals', label: labels.tabMinerals, icon: Sparkles },
          ].map((tab) => {
            const IconComp = tab.icon;
            const isActive = activeCardTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveCardTab(tab.id as ActiveCardTab);
                  playChime?.();
                }}
                className={`min-h-[42px] px-2.5 py-1.5 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-700 to-amber-800 text-white shadow-xs'
                    : 'bg-[var(--bg-card-sub)] text-[var(--text-muted)] hover:text-[var(--text-main)] border border-[var(--border-color)]'
                }`}
              >
                <IconComp className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ============================================================ */}
      {/* CARD 1: CELL SALT FACE DIAGNOSIS MAP SVG                     */}
      {/* ============================================================ */}
      {activeCardTab === 'face' && (
        <FaceDiagnosisMapSvg
          lang={lang}
          onJumpToSalt={(saltId) => onNavigateVault('pothi', saltId)}
          playChime={playChime}
        />
      )}

      {/* ============================================================ */}
      {/* CARD 2: TONGUE COATING CONFIRMATION SVG                      */}
      {/* ============================================================ */}
      {activeCardTab === 'tongue' && (
        <TongueCoatingMapSvg
          lang={lang}
          onJumpToSalt={(saltId) => onNavigateVault('pothi', saltId)}
          playChime={playChime}
        />
      )}

      {/* ============================================================ */}
      {/* CARD 1: PREGNANCY MONTH 1–9 & TRIMESTER GUIDE                */}
      {/* ============================================================ */}
      {activeCardTab === 'pregnancy' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-color)] pb-3">
              <div>
                <h4 className="text-sm sm:text-base font-bold font-serif text-[var(--text-main)] flex items-center gap-2">
                  <Baby className="w-4 h-4 text-rose-600" />
                  <span>{labels.monthTimelineTitle}</span>
                </h4>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  {lang === 'hi'
                    ? 'डॉ. केरी व शुस्लर शास्त्रीय गर्भावधि अनुक्रम — किसी भी माह पर टैप कर भ्रूण विकास व लवण विवरण देखें'
                    : lang === 'pa'
                    ? 'ਡਾ. ਕੇਰੀ ਤੇ ਸ਼ੂਸਲਰ ਸ਼ਾਸਤਰੀ ਗਰਭ ਕ੍ਰਮ — ਕਿਸੇ ਵੀ ਮਹੀਨੇ ਤੇ ਟੈਪ ਕਰਕੇ ਭਰੂਣ ਵਾਧਾ ਤੇ ਲੂਣ ਵੇਰਵਾ ਦੇਖੋ'
                    : 'Dr. George W. Carey & Schüssler 9-month pregnancy matrix — Tap any month to inspect fetal tissue growth & maternal salt'}
                </p>
              </div>
              <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/20">
                {lang === 'hi' ? 'माह १ से ९' : lang === 'pa' ? 'ਮਹੀਨਾ ੧ ਤੋਂ ੯' : 'Months 1 to 9'}
              </span>
            </div>

            {/* Offline Interactive Pregnancy Timeline SVG */}
            <div className="overflow-x-auto pb-1">
              <svg
                viewBox="0 0 920 150"
                className="w-full min-w-[760px] h-[150px] select-none"
                aria-label="Pregnancy Month 1 to 9 Timeline"
              >
                <defs>
                  <linearGradient id="trim1_grad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#FB7185" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#F43F5E" stopOpacity="0.15" />
                  </linearGradient>
                  <linearGradient id="trim2_grad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#0D9488" stopOpacity="0.15" />
                  </linearGradient>
                  <linearGradient id="trim3_grad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#D97706" stopOpacity="0.15" />
                  </linearGradient>
                </defs>

                <rect x="15" y="10" width="280" height="130" rx="14" fill="url(#trim1_grad)" stroke="#F43F5E" strokeOpacity="0.3" strokeWidth="1.2" />
                <rect x="310" y="10" width="285" height="130" rx="14" fill="url(#trim2_grad)" stroke="#0D9488" strokeOpacity="0.3" strokeWidth="1.2" />
                <rect x="610" y="10" width="295" height="130" rx="14" fill="url(#trim3_grad)" stroke="#D97706" strokeOpacity="0.3" strokeWidth="1.2" />

                <text x="155" y="30" textAnchor="middle" fill="#BE123C" fontSize="11" fontWeight="700">
                  {lang === 'hi' ? 'प्रथम त्रैमासिक (माह १–३)' : lang === 'pa' ? 'ਪਹਿਲੀ ਤਿਮਾਹੀ (ਮਹੀਨੇ ੧–੩)' : 'Trimester 1 (Months 1–3)'}
                </text>
                <text x="452" y="30" textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="700">
                  {lang === 'hi' ? 'द्वितीय त्रैमासिक (माह ४–६)' : lang === 'pa' ? 'ਦੂਜੀ ਤਿਮਾਹੀ (ਮਹੀਨੇ ੪–੬)' : 'Trimester 2 (Months 4–6)'}
                </text>
                <text x="757" y="30" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="700">
                  {lang === 'hi' ? 'तृतीय त्रैमासिक (माह ७–९)' : lang === 'pa' ? 'ਤੀਜੀ ਤਿਮਾਹੀ (ਮਹੀਨੇ ੭–੯)' : 'Trimester 3 (Months 7–9)'}
                </text>

                <path d="M 60 78 L 860 78" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" strokeDasharray="6 4" />

                {PREGNANCY_MONTH_SALTS.map((item, idx) => {
                  const cx = 60 + idx * 100;
                  const cy = 78;
                  const isSelected = selectedMonth === item.month;
                  const circleColor =
                    item.trimester === 1 ? '#E11D48' : item.trimester === 2 ? '#0D9488' : '#D97706';

                  return (
                    <g
                      key={item.month}
                      onClick={() => {
                        setSelectedMonth(item.month);
                        playChime?.();
                      }}
                      className="cursor-pointer"
                    >
                      {isSelected && (
                        <circle
                          cx={cx}
                          cy={cy}
                          r="25"
                          fill="none"
                          stroke={circleColor}
                          strokeWidth="2.5"
                          strokeOpacity="0.45"
                          className="animate-pulse"
                        />
                      )}
                      <circle
                        cx={cx}
                        cy={cy}
                        r="20"
                        fill={isSelected ? circleColor : '#FFFFFF'}
                        stroke={circleColor}
                        strokeWidth="2.5"
                      />
                      <text
                        x={cx}
                        y={cy + 4.5}
                        textAnchor="middle"
                        fill={isSelected ? '#FFFFFF' : circleColor}
                        fontSize="12"
                        fontWeight="900"
                        fontFamily="sans-serif"
                      >
                        {toLocDigits(item.month, lang)}
                      </text>
                      <text
                        x={cx}
                        y={cy + 34}
                        textAnchor="middle"
                        fill="currentColor"
                        fontSize="9.5"
                        fontWeight={isSelected ? '800' : '600'}
                      >
                        {item.saltId === 'calc-fluor'
                          ? 'Calc Fluor'
                          : item.saltId === 'mag-phos'
                          ? 'Mag Phos'
                          : item.saltId === 'ferr-phos'
                          ? 'Ferr Phos'
                          : item.saltId === 'calc-phos'
                          ? 'Calc Phos'
                          : item.saltId === 'kali-phos'
                          ? 'Kali Phos'
                          : item.saltId === 'nat-sulph'
                          ? 'Nat Sulph'
                          : item.saltId === 'kali-mur'
                          ? 'Kali Mur'
                          : 'Nat Mur'}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Selected Month Detail Card */}
            <div className="p-3.5 sm:p-4 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-color)] pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-black bg-rose-600 text-white shadow-2xs">
                    {labels.monthPrefix} {toLocDigits(currentMonthData.month, lang)}
                  </span>
                  <h5 className="text-sm font-bold text-[var(--text-main)]">
                    {currentMonthData.title[lang]}
                  </h5>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateVault('pothi', currentMonthData.saltId)}
                  className="self-start sm:self-auto text-xs font-semibold text-amber-700 hover:text-amber-800 dark:text-amber-400 flex items-center gap-1 cursor-pointer"
                >
                  <span>{currentMonthData.saltName[lang]}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1">
                  <span className="font-bold text-rose-700 dark:text-rose-400 block">
                    {lang === 'hi' ? 'भ्रूण ऊतक निर्माण:' : lang === 'pa' ? 'ਭਰੂਣ ਸੈੱਲ ਵਿਕਾਸ:' : 'Fetal Development:'}
                  </span>
                  <p className="text-[var(--text-main)] leading-relaxed">
                    {currentMonthData.fetalDevelopment[lang]}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1">
                  <span className="font-bold text-teal-700 dark:text-teal-400 block">
                    {lang === 'hi' ? 'माता हेतु लाभ व उपयोग:' : lang === 'pa' ? 'ਮਾਂ ਲਈ ਲਾਭ ਤੇ ਵਰਤੋਂ:' : 'Maternal Indication:'}
                  </span>
                  <p className="text-[var(--text-main)] leading-relaxed">
                    {currentMonthData.maternalIndication[lang]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* CARD 2: CRAVINGS & LIFESTYLE REPERTORY                       */}
      {/* ============================================================ */}
      {activeCardTab === 'cravings' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-[var(--border-color)] pb-3">
              <h4 className="text-sm sm:text-base font-bold font-serif text-[var(--text-main)] flex items-center gap-2">
                <Utensils className="w-4 h-4 text-amber-600" />
                <span>
                  {lang === 'hi'
                    ? 'भोजन एवं जीवनशैली लालसा संकलन'
                    : lang === 'pa'
                    ? 'ਭੋਜਨ ਅਤੇ ਜੀਵਨ-ਸ਼ੈਲੀ ਲਾਲਸਾ ਸੰਗ੍ਰਹਿ'
                    : 'Cravings & Lifestyle Repertory'}
                </span>
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {CRAVINGS_MASTER_LIST.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2"
                >
                  <h5 className="font-bold text-xs text-[var(--text-main)]">
                    {item.cravingName[lang]}
                  </h5>
                  <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                    {item.rootDeficiency[lang]}
                  </p>
                  <div className="pt-2 border-t border-[var(--border-color)] flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-amber-700">
                      {item.primarySaltId}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigateVault('pothi', item.primarySaltId)}
                      className="text-xs font-semibold text-amber-700 hover:underline cursor-pointer"
                    >
                      {labels.jumpSalt}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* CARD 3: 24-HOUR BODY CLOCK & 5 ELEMENTS WHEEL                */}
      {/* ============================================================ */}
      {activeCardTab === 'bodyclock' && (
        <div className="space-y-4">
          <BodyClock5ElementsWheelSvg
            lang={lang}
            onJumpToSalt={(saltId) => onNavigateVault('pothi', saltId)}
            playChime={playChime}
            selectedHourRange={selectedHourRange}
            onSelectHourRange={setSelectedHourRange}
            selectedElementId={selectedElementId}
            onSelectElementId={setSelectedElementId}
          />

          {/* 12 Organ Windows Reference Cards */}
          <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-3">
            <h4 className="text-sm sm:text-base font-bold font-serif text-[var(--text-main)] flex items-center gap-2 border-b border-[var(--border-color)] pb-3">
              <Clock className="w-4 h-4 text-teal-600" />
              <span>{labels.elementsTitle}</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {ORGAN_CLOCK_12_HOURS.map((org) => {
                const isSelected = org.hourRange === selectedHourRange;
                return (
                  <div
                    key={org.hourRange}
                    onClick={() => {
                      setSelectedHourRange(org.hourRange);
                      setSelectedElementId(org.elementId);
                      playChime?.();
                    }}
                    className={`p-3 rounded-xl border space-y-1.5 cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-amber-500/10 border-amber-500 shadow-xs'
                        : 'bg-[var(--bg-card-sub)] border-[var(--border-color)] hover:border-amber-400'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-xs px-2 py-0.5 rounded-md bg-teal-700 text-white">
                        {toLocDigits(org.hourRange, lang)}
                      </span>
                      <span className="text-[11px] font-bold" style={{ color: org.color }}>
                        {org.elementName[lang]}
                      </span>
                    </div>
                    <h5 className="text-xs font-bold text-[var(--text-main)]">
                      {org.organName[lang]}
                    </h5>
                    <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                      {org.peakAction[lang]}
                    </p>
                    <div className="pt-1 flex items-center justify-between text-xs">
                      <span className="font-bold text-amber-700 dark:text-amber-300">
                        {getPureSaltShortName(org.primarySaltId, lang)}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigateVault('pothi', org.primarySaltId);
                        }}
                        className="text-[11px] text-amber-700 dark:text-amber-300 font-semibold hover:underline cursor-pointer"
                      >
                        {labels.jumpSalt}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Emotional Balance & Morning-to-Night Schedule */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-2.5">
              <h4 className="text-sm font-bold font-serif text-[var(--text-main)] border-b border-[var(--border-color)] pb-2">
                {labels.emotionsTitle}
              </h4>
              <div className="space-y-2">
                {EMOTIONAL_SHIFT_MAP.map((emo, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <span className="font-bold text-rose-700 dark:text-rose-300">{emo.imbalanceEmotion[lang]}</span>
                      <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">→ {emo.balancedState[lang]}</span>
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)]">{emo.guidance[lang]}</p>
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {[emo.primarySaltId, emo.synergySaltId].map((sid) => (
                        <button
                          key={sid}
                          type="button"
                          onClick={() => onNavigateVault('pothi', sid)}
                          className="px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-amber-500/12 text-amber-800 dark:text-amber-300 hover:underline cursor-pointer"
                        >
                          {getPureSaltShortName(sid, lang)}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-2.5">
              <h4 className="text-sm font-bold font-serif text-[var(--text-main)] border-b border-[var(--border-color)] pb-2">
                {labels.scheduleTitle}
              </h4>
              <div className="space-y-2">
                {MORNING_TO_NIGHT_SCHEDULE.map((slot, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-bold text-teal-700 dark:text-teal-300">
                        {toLocDigits(slot.timeWindow, lang)}
                      </span>
                      <span className="font-bold text-[var(--text-main)]">{slot.periodName[lang]}</span>
                    </div>
                    <p className="text-[11px] font-semibold text-amber-800 dark:text-amber-300">{slot.saltProtocol[lang]}</p>
                    <p className="text-[11px] text-[var(--text-muted)]">{slot.lifestyleGuideline[lang]}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* CARD 4: YIN-YANG TISSUE SALT PAIRING ATLAS (Interactive SVG)  */}
      {/* ============================================================ */}
      {activeCardTab === 'yinyang' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-color)] pb-3">
              <div>
                <h4 className="text-sm sm:text-base font-bold font-serif text-[var(--text-main)] flex items-center gap-2">
                  <Scale className="w-4 h-4 text-amber-600" />
                  <span>
                    {lang === 'hi'
                      ? 'यिन-यांग टिश्यू सॉल्ट युग्म एटलस (६ स्थिर जोड़ियाँ)'
                      : lang === 'pa'
                      ? 'ਯਿਨ-ਯਾਂਗ ਟਿਸ਼ੂ ਲੂਣ ਜੋੜੇ ਐਟਲਸ (੬ ਸਥਿਰ ਜੋੜੇ)'
                      : 'Yin-Yang Tissue Salt Pairing Atlas (6 Fixed Pairs)'}
                  </span>
                </h4>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  {lang === 'hi'
                    ? 'प्रत्येक ऊतक लवण की अपनी यिन (संरचनात्मक) व यांग (ऊर्जावान) पूरक जोड़ी होती है'
                    : lang === 'pa'
                    ? 'ਹਰ ਟਿਸ਼ੂ ਲੂਣ ਦਾ ਆਪਣਾ ਯਿਨ (ਬਣਤਰ) ਅਤੇ ਯਾਂਗ (ਊਰਜਾ) ਪੂਰਕ ਜੋੜਾ ਹੁੰਦਾ ਹੈ'
                    : 'Every tissue salt has its complementary yin (structural) and yang (energetic) pair'}
                </p>
              </div>
            </div>

            {/* Interactive Yin-Yang Pair Selector Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {YIN_YANG_PAIRS_DATA.map((pair) => (
                <button
                  key={pair.id}
                  type="button"
                  onClick={() => {
                    setSelectedYinYangId(pair.id);
                    playChime?.();
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                    selectedYinYangId === pair.id
                      ? 'bg-amber-700 text-white shadow-xs'
                      : 'bg-[var(--bg-card-sub)] text-[var(--text-muted)] hover:text-[var(--text-main)] border border-[var(--border-color)]'
                  }`}
                >
                  {lang === 'hi' ? `जोड़ा #${toLocDigits(pair.pairNumber, 'hi')}` : lang === 'pa' ? `ਜੋੜਾ #${toLocDigits(pair.pairNumber, 'pa')}` : `Pair #${pair.pairNumber}`}
                </button>
              ))}
            </div>

            {/* SVG Visualizer for Yin-Yang Pairing */}
            <div className="p-4 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex flex-col items-center justify-center space-y-4">
              <svg viewBox="0 0 500 220" className="w-full max-w-[480px] h-[200px] select-none" aria-label="Yin Yang Tissue Salt Pairing">
                {/* Background Pods */}
                <rect x="20" y="20" width="200" height="180" rx="16" fill="var(--bg-card)" stroke="#D97706" strokeWidth="2" />
                <rect x="280" y="20" width="200" height="180" rx="16" fill="var(--bg-card)" stroke="#0D9488" strokeWidth="2" />

                {/* Connecting Energy Bridge */}
                <path d="M 220 110 L 280 110" stroke="#F59E0B" strokeWidth="4" strokeDasharray="6 4" />
                <circle cx="250" cy="110" r="10" fill="#F59E0B" />

                {/* Salt A (Yin) */}
                <text x="120" y="55" textAnchor="middle" fill="#D97706" fontSize="12" fontWeight="900">
                  {currentYinYangPair.saltA.code}
                </text>
                <text x="120" y="80" textAnchor="middle" fill="var(--text-main)" fontSize="13" fontWeight="bold" fontFamily="serif">
                  {currentYinYangPair.saltA.name[lang]}
                </text>
                <text x="120" y="115" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontWeight="600">
                  {currentYinYangPair.saltA.property[lang]}
                </text>

                {/* Salt B (Yang) */}
                <text x="380" y="55" textAnchor="middle" fill="#0D9488" fontSize="12" fontWeight="900">
                  {currentYinYangPair.saltB.code}
                </text>
                <text x="380" y="80" textAnchor="middle" fill="var(--text-main)" fontSize="13" fontWeight="bold" fontFamily="serif">
                  {currentYinYangPair.saltB.name[lang]}
                </text>
                <text x="380" y="115" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontWeight="600">
                  {currentYinYangPair.saltB.property[lang]}
                </text>

                {/* Synergy Title Footer inside SVG */}
                <text x="250" y="165" textAnchor="middle" fill="var(--text-main)" fontSize="11.5" fontWeight="800">
                  {currentYinYangPair.synergyTitle[lang]}
                </text>
              </svg>

              {/* Description & Jump buttons */}
              <div className="w-full p-3.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-2 text-xs">
                <span className="font-bold text-amber-800 dark:text-amber-300 block">
                  {lang === 'hi' ? 'क्लिनिकल अनुप्रयोग एवं सामंजस्य:' : lang === 'pa' ? 'ਕਲੀਨਿਕਲ ਵਰਤੋਂ ਅਤੇ ਤਾਲਮੇਲ:' : 'Clinical Synergy & Application:'}
                </span>
                <p className="text-[var(--text-main)] leading-relaxed">
                  {currentYinYangPair.clinicalApplication[lang]}
                </p>

                <div className="pt-2 border-t border-[var(--border-color)] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigateVault('pothi', currentYinYangPair.saltA.id)}
                      className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-800 dark:text-amber-200 font-bold hover:underline cursor-pointer text-[11px]"
                    >
                      {currentYinYangPair.saltA.code}
                    </button>
                    <span className="text-[var(--text-muted)]">+</span>
                    <button
                      type="button"
                      onClick={() => onNavigateVault('pothi', currentYinYangPair.saltB.id)}
                      className="px-2.5 py-1 rounded-lg bg-teal-500/15 text-teal-800 dark:text-teal-200 font-bold hover:underline cursor-pointer text-[11px]"
                    >
                      {currentYinYangPair.saltB.code}
                    </button>
                  </div>
                  <span className="text-[11px] text-[var(--text-muted)] italic">
                    {lang === 'hi' ? 'स्थिर पूरक युग्म' : lang === 'pa' ? 'ਸਥਿਰ ਪੂਰਕ ਜੋੜਾ' : 'Fixed Harmonic Pair'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* CARD 5: 4-STAGE CELLULAR SYSTEM (Purification -> Balance...)  */}
      {/* ============================================================ */}
      {activeCardTab === 'cellular' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-color)] pb-3">
              <div>
                <h4 className="text-sm sm:text-base font-bold font-serif text-[var(--text-main)] flex items-center gap-2">
                  <Layers className="w-4 h-4 text-teal-600" />
                  <span>
                    {lang === 'hi'
                      ? '४-चरणीय कोशिकीय प्रणाली (शुद्धि → संतुलन → ऊर्जा → संरचना)'
                      : lang === 'pa'
                      ? '੪-ਪੜਾਵੀ ਸੈੱਲ ਪ੍ਰਣਾਲੀ (ਸ਼ੁੱਧੀ → ਸੰਤੁਲਨ → ਊਰਜਾ → ਬਣਤਰ)'
                      : '4-Stage Cellular System (Purification -> Balance -> Energy -> Structure)'}
                  </span>
                </h4>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  {lang === 'hi'
                    ? '“सरब रोग का औखद नाम” — सम्पूर्ण चिकित्सा का ४-चरणीय जैविक प्रवाह'
                    : lang === 'pa'
                    ? '“ਸਰਬ ਰੋਗ ਕਾ ഔषध ਨਾਮ” — ਮੁਕੰਮਲ ਇਲਾਜ ਦਾ ੪-ਪੜਾਵੀ ਜੈਵਿਕ ਪ੍ਰਵਾਹ'
                    : '“Sarab Rog Ka Oushad Naam” — The 4-step biological healing pathway'}
                </p>
              </div>
            </div>

            {/* 4 Stage Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CELLULAR_SYSTEM_STAGES.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    setActiveStageNumber(st.stageNumber);
                    playChime?.();
                  }}
                  className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                    activeStageNumber === st.stageNumber
                      ? 'bg-teal-800 text-white border-teal-700 shadow-xs font-bold'
                      : 'bg-[var(--bg-card-sub)] border-[var(--border-color)] text-[var(--text-main)] hover:border-teal-400'
                  }`}
                >
                  <span className="text-[10px] font-mono opacity-80 block">
                    {lang === 'hi' ? `चरण ${toLocDigits(st.stageNumber, 'hi')}` : lang === 'pa' ? `ਪੜਾਅ ${toLocDigits(st.stageNumber, 'pa')}` : `Stage ${st.stageNumber}`}
                  </span>
                  <span className="text-xs font-bold block mt-0.5 truncate">
                    {st.title[lang].split('—')[1] || st.title[lang]}
                  </span>
                </button>
              ))}
            </div>

            {/* Active Stage Details */}
            <div className="p-4 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-2.5">
                <h5 className="text-sm font-bold font-serif text-[var(--text-main)]">
                  {currentCellularStage.title[lang]}
                </h5>
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-teal-500/15 text-teal-800 dark:text-teal-300">
                  {lang === 'hi' ? `चरण ${toLocDigits(currentCellularStage.stageNumber, 'hi')}` : lang === 'pa' ? `ਪੜਾਅ ${toLocDigits(currentCellularStage.stageNumber, 'pa')}` : `Stage ${currentCellularStage.stageNumber}`}
                </span>
              </div>

              <p className="text-xs text-[var(--text-main)] leading-relaxed">
                <span className="font-semibold text-teal-700 dark:text-teal-400">
                  {lang === 'hi' ? 'मुख्य जैविक क्रिया: ' : lang === 'pa' ? 'ਮੁੱਖ ਜੈਵਿਕ ਕਾਰਜ: ' : 'Core Action: '}
                </span>
                {currentCellularStage.action[lang]}
              </p>

              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                {currentCellularStage.description[lang]}
              </p>

              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-900 dark:text-amber-200 italic">
                {currentCellularStage.holisticNote[lang]}
              </div>

              <div className="pt-2 border-t border-[var(--border-color)] flex flex-wrap items-center gap-1.5 text-xs">
                <span className="font-bold mr-1">
                  {lang === 'hi' ? 'इस चरण के प्रमुख लवण:' : lang === 'pa' ? 'ਇਸ ਪੜਾਅ ਦੇ ਮੁੱਖ ਲੂਣ:' : 'Associated Salts:'}
                </span>
                {currentCellularStage.saltsInvolved.map((sid) => (
                  <button
                    key={sid}
                    type="button"
                    onClick={() => onNavigateVault('pothi', sid)}
                    className="px-2.5 py-1 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] font-mono font-bold text-amber-700 hover:underline cursor-pointer text-[11px]"
                  >
                    {sid}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* CARD 6: 5-STEP CLINICAL DECISION TREE & COLOR CODE           */}
      {/* ============================================================ */}
      {activeCardTab === 'decision' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-4">
            <div className="border-b border-[var(--border-color)] pb-3">
              <h4 className="text-sm sm:text-base font-bold font-serif text-[var(--text-main)] flex items-center gap-2">
                <Compass className="w-4 h-4 text-amber-600" />
                <span>
                  {lang === 'hi'
                    ? '५-चरणीय क्लिनिकल निर्णय वृक्ष एवं लक्षण संकेतक'
                    : lang === 'pa'
                    ? '੫-ਪੜਾਵੀ ਕਲੀਨਿਕਲ ਫ਼ੈਸਲਾ ਰੁੱਖ ਅਤੇ ਲੱਛਣ ਸੰਕੇਤਕ'
                    : '5-Step Clinical Decision Tree & Symptom Selector'}
                </span>
              </h4>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                {lang === 'hi'
                  ? 'अपनी स्थिति के अनुरूप विकल्प चुनें और सटीक ऊतक लवण पोटेंसी प्राप्त करें'
                  : lang === 'pa'
                  ? 'ਆਪਣੀ ਸਮੱਸਿਆ ਮੁਤਾਬਕ ਵਿਕਲਪ ਚੁਣੋ ਅਤੇ ਸਹੀ ਟਿਸ਼ੂ ਲੂਣ ਸ਼ਕਤੀ ਪ੍ਰਾਪਤ ਕਰੋ'
                  : 'Select symptoms across the 5 clinical steps to match the ideal biochemic remedy'}
              </p>
            </div>

            {/* 5 Steps Render */}
            <div className="space-y-3">
              {CLINICAL_DECISION_QUESTIONS.map((q) => {
                const currentOptIdx = decisionAnswers[q.step] ?? 0;
                const chosenOpt = q.options[currentOptIdx] || q.options[0];

                return (
                  <div
                    key={q.step}
                    className="p-3.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2.5 text-xs"
                  >
                    <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-2">
                      <span className="font-bold font-serif text-amber-800 dark:text-amber-300">
                        {lang === 'hi' ? `चरण ${toLocDigits(q.step, 'hi')} — ` : lang === 'pa' ? `ਪੜਾਅ ${toLocDigits(q.step, 'pa')} — ` : `Step ${q.step} — `}
                        {q.question[lang]}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const isChosen = currentOptIdx === optIdx;
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => {
                              setDecisionAnswers((prev) => ({ ...prev, [q.step]: optIdx }));
                              playChime?.();
                            }}
                            className={`p-2.5 rounded-xl text-left border cursor-pointer transition-all flex items-start gap-2 ${
                              isChosen
                                ? 'bg-amber-700 text-white border-amber-600 shadow-xs font-bold'
                                : 'bg-[var(--bg-card)] border-[var(--border-color)] text-[var(--text-main)] hover:border-amber-400'
                            }`}
                          >
                            <span className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${isChosen ? 'bg-white border-white text-amber-700' : 'border-[var(--border-color)]'}`}>
                              {isChosen ? '✓' : ''}
                            </span>
                            <span className="leading-relaxed">{opt.label[lang]}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Recommendation box for chosen option */}
                    <div className="p-2.5 rounded-lg bg-[var(--bg-card)] border border-amber-500/30 flex items-center justify-between gap-2 mt-1">
                      <div>
                        <span className="font-bold text-amber-900 dark:text-amber-200 block text-[11px]">
                          {lang === 'hi' ? 'संस्तुत लवण व पोटेंसी:' : lang === 'pa' ? 'ਸਿਫ਼ਾਰਸ਼ੀ ਲੂਣ ਤੇ ਸ਼ਕਤੀ:' : 'Recommended Remedy & Rationale:'}
                        </span>
                        <span className="text-[var(--text-muted)] leading-relaxed">
                          {chosenOpt.rationale[lang]}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigateVault('pothi', chosenOpt.recommendedSaltId)}
                        className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold shrink-0 cursor-pointer"
                      >
                        {getPureSaltShortName(chosenOpt.recommendedSaltId, lang)} ({toLocDigits(chosenOpt.potency, lang)})
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mucus Color Guide & 3-3-3-3 Formula */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2 text-xs">
                <h5 className="font-bold text-[var(--text-main)] border-b border-[var(--border-color)] pb-2">
                  {lang === 'hi' ? 'श्लैष्मिक रंग एवं कफ मार्गदर्शक' : lang === 'pa' ? 'ਰੇਸ਼ੇ ਦਾ ਰੰਗ ਤੇ ਸੂਚਕ' : 'Mucus Color Guide'}
                </h5>
                <div className="space-y-1.5">
                  {MUCUS_COLOR_GUIDE.map((muc, mIdx) => (
                    <div key={mIdx} className="p-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] flex items-center justify-between">
                      <span className="font-bold text-amber-800 dark:text-amber-300">
                        {muc.colorName[lang]}
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigateVault('pothi', muc.saltId)}
                        className="font-bold text-teal-700 dark:text-teal-300 hover:underline cursor-pointer"
                      >
                        {getPureSaltShortName(muc.saltId, lang)}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2 text-xs">
                <h5 className="font-bold text-[var(--text-main)] border-b border-[var(--border-color)] pb-2">
                  {lang === 'hi' ? '३-३-३-३ स्मरण सूत्र (१२ ऊतक लवण)' : lang === 'pa' ? '੩-੩-੩-੩ ਯਾਦ ਰੱਖਣ ਦਾ ਫਾਰਮੂਲਾ' : '3-3-3-3 Memory Recall Formula'}
                </h5>
                <div className="space-y-1.5">
                  {THREE_RECALL_FORMULAS_GUIDE.map((grp, gIdx) => (
                    <div key={gIdx} className="p-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1">
                      <span className="font-bold text-amber-900 dark:text-amber-200 block">
                        {grp.groupName[lang]}
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {grp.salts.map((sid) => (
                          <button
                            key={sid}
                            type="button"
                            onClick={() => onNavigateVault('pothi', sid)}
                            className="px-2 py-0.5 rounded bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[10.5px] font-bold text-[var(--text-main)] hover:border-amber-400 cursor-pointer"
                          >
                            {getPureSaltShortName(sid, lang)}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 10 Golden Rules */}
            <div className="p-3.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2 text-xs">
              <h5 className="font-bold text-[var(--text-main)] border-b border-[var(--border-color)] pb-2">
                {lang === 'hi' ? '१० सुनहरे नियम (डॉ. शुस्लर के सिद्धान्त)' : lang === 'pa' ? '੧੦ ਸੁਨਹਿਰੀ ਨਿਯਮ' : '10 Golden Biochemic Rules'}
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {TEN_GOLDEN_RULES_GUIDE.map((rule) => (
                  <div key={rule.ruleNumber} className="p-2.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1">
                    <span className="font-bold text-amber-700 dark:text-amber-400 block">
                      {lang === 'hi' ? `नियम ${toLocDigits(rule.ruleNumber, 'hi')} — ` : lang === 'pa' ? `ਨਿਯਮ ${toLocDigits(rule.ruleNumber, 'pa')} — ` : `Rule ${rule.ruleNumber} — `}
                      {rule.title[lang]}
                    </span>
                    <p className="text-[var(--text-muted)] leading-relaxed">
                      {rule.desc[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* CARD 7: 13 ESSENTIAL MINERAL SALTS & POTENCIES MATRIX        */}
      {/* ============================================================ */}
      {activeCardTab === 'minerals' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-[var(--border-color)] pb-3">
              <div>
                <h4 className="text-sm sm:text-base font-bold font-serif text-[var(--text-main)] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span>
                    {lang === 'hi'
                      ? '१३ आवश्यक खनिज लवण (१२ टिश्यू सॉल्ट + स्वर्ण क्लोराइड)'
                      : lang === 'pa'
                      ? '੧੩ ਜ਼ਰੂਰੀ ਖਣਿਜ ਲੂਣ (੧੨ ਟਿਸ਼ੂ ਸਾਲਟ + ਸੋਨੇ ਦਾ ਲੂਣ)'
                      : '13 Essential Mineral Salts (12 Tissue Salts + Gold Bi-Chloride)'}
                  </span>
                </h4>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  {lang === 'hi'
                    ? 'प्राकृतिक खाद्य स्रोत, पोटेंसी चयन मैट्रिक्स (निम्न, मध्यम, उच्च) व सहायक जड़ी-बूटियाँ'
                    : lang === 'pa'
                    ? 'ਕੁਦਰਤੀ ਖ਼ੁਰਾਕ ਸਰੋਤ, ਸ਼ਕਤੀ ਚੋਣ ਮੈਟ੍ਰਿਕਸ (ਘੱਟ, ਮੱਧਮ, ਉੱਚ) ਅਤੇ ਸਹਾਇਕ ਜੜ੍ਹੀਆਂ ਬੂਟੀਆਂ'
                    : 'Natural food sources, potency selection matrix, and supportive botanical herbs'}
                </p>
              </div>

              {/* Mineral Filter Pills */}
              <div className="flex items-center gap-1.5">
                {[
                  { id: 'all', label: { en: 'All 13', hi: 'सभी १३', pa: 'ਸਾਰੇ ੧੩' } },
                  { id: 'tissue_salt', label: { en: '12 Tissue Salts', hi: '१२ टिश्यू सॉल्ट', pa: '੧੨ ਟਿਸ਼ੂ ਸਾਲਟ' } },
                  { id: 'gold_chloride', label: { en: 'Gold Salt (#13)', hi: 'स्वर्ण लवण (#१३)', pa: 'ਸੋਨੇ ਦਾ ਲੂਣ (#੧੩)' } },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      setMineralCategoryFilter(f.id as typeof mineralCategoryFilter);
                      playChime?.();
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      mineralCategoryFilter === f.id
                        ? 'bg-amber-700 text-white shadow-xs'
                        : 'bg-[var(--bg-card-sub)] text-[var(--text-muted)] hover:text-[var(--text-main)] border border-[var(--border-color)]'
                    }`}
                  >
                    {f.label[lang]}
                  </button>
                ))}
              </div>
            </div>

            {/* Mineral Chips Selector */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {filteredMinerals.map((m) => {
                const isSelected = selectedMineralId === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setSelectedMineralId(m.id);
                      playChime?.();
                    }}
                    className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all border ${
                      isSelected
                        ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                        : 'bg-[var(--bg-card-sub)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-400'
                    }`}
                  >
                    #{toLocDigits(m.number, lang)} {m.name[lang].split(' ')[0]}
                  </button>
                );
              })}
            </div>

            {/* Selected Mineral Details Card */}
            <div className="p-4 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-color)] pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-black bg-amber-600 text-white">
                    #{toLocDigits(currentMineralItem.number, lang)}
                  </span>
                  <div>
                    <h5 className="text-sm sm:text-base font-bold font-serif text-[var(--text-main)]">
                      {currentMineralItem.name[lang]}
                    </h5>
                    <p className="text-[11px] text-amber-700 dark:text-amber-400 font-mono">
                      {currentMineralItem.latinName} ({currentMineralItem.chemicalFormula})
                    </p>
                  </div>
                </div>

                {currentMineralItem.category === 'tissue_salt' && (
                  <button
                    type="button"
                    onClick={() => onNavigateVault('pothi', currentMineralItem.id)}
                    className="self-start sm:self-auto text-xs font-semibold text-amber-700 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>{labels.jumpSalt}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1">
                  <span className="font-bold text-teal-800 dark:text-teal-300 block">
                    {lang === 'hi' ? 'प्राकृतिक खाद्य स्रोत:' : lang === 'pa' ? 'ਕੁਦਰਤੀ ਖ਼ੁਰਾਕ ਸਰੋਤ:' : 'Natural Food Sources:'}
                  </span>
                  <p className="text-[var(--text-main)] leading-relaxed">
                    {currentMineralItem.naturalFoodSources[lang]}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1">
                  <span className="font-bold text-amber-800 dark:text-amber-300 block">
                    {lang === 'hi' ? 'शारीरिक प्रभाव क्षेत्र:' : lang === 'pa' ? 'ਸਰੀਰਕ ਪ੍ਰਭਾਵ ਖੇਤਰ:' : 'Primary Physiological Affinity:'}
                  </span>
                  <p className="text-[var(--text-main)] leading-relaxed">
                    {currentMineralItem.primaryAffinity[lang]}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                <div className="p-2.5 rounded-lg bg-teal-500/10 border border-teal-500/25">
                  <span className="font-bold text-teal-900 dark:text-teal-200 block mb-0.5">
                    {lang === 'hi' ? 'संस्तुत पोटेंसी विधान:' : lang === 'pa' ? 'ਸਿਫ਼ਾਰਸ਼ੀ ਸ਼ਕਤੀ বিধান:' : 'Potency Recommendation:'}
                  </span>
                  <span className="text-[var(--text-main)]">{currentMineralItem.potencyRecommendation[lang]}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/25">
                  <span className="font-bold text-amber-900 dark:text-amber-200 block mb-0.5">
                    {lang === 'hi' ? 'सहायक आयुर्वेदिक जड़ी-बूटियाँ:' : lang === 'pa' ? 'ਸਹਾਇਕ ਆਯੁਰਵੈਦਿਕ ਜੜ੍ਹੀਆਂ ਬੂਟੀਆਂ:' : 'Supportive Ayurvedic Herbs:'}
                  </span>
                  <span className="text-[var(--text-main)]">{currentMineralItem.supportiveHerb[lang]}</span>
                </div>
              </div>
            </div>

            {/* Potency Selection Matrix Tiers */}
            <div className="p-3.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2 text-xs mt-3">
              <h5 className="font-bold text-[var(--text-main)] border-b border-[var(--border-color)] pb-2 flex items-center gap-1.5">
                <Scale className="w-4 h-4 text-amber-600" />
                <span>
                  {lang === 'hi' ? 'पोटेंसी चयन मैट्रिक्स (निम्न, मध्यम, उच्च श्रेणियां)' : lang === 'pa' ? 'ਪੋਟੈਂਸੀ ਚੋਣ ਮੈਟ੍ਰਿਕਸ (ਘੱਟ, ਮੱਧਮ, ਉੱਚ)' : 'Potency Selection Matrix (Low, Medium, High Tiers)'}
                </span>
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {POTENCY_SELECTION_MATRIX.map((mat, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1">
                    <span className="font-bold text-amber-800 dark:text-amber-300 block">
                      {mat.tier[lang]}
                    </span>
                    <p className="text-[var(--text-muted)] leading-relaxed">
                      {mat.indication[lang]}
                    </p>
                    <p className="text-[11px] font-semibold text-teal-700 dark:text-teal-400 pt-1 border-t border-[var(--border-color)]">
                      {mat.dosageRule[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
