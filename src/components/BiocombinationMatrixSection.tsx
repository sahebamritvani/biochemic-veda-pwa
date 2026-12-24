import React, { useMemo, useState } from 'react';
import { Check, ChevronRight, RotateCcw, Search, Zap } from 'lucide-react';
import { Language, VaultTab } from '../types';
import {
  BC_FUNCTIONAL_CATEGORIES,
  BC_MATRIX_28,
  BcFunctionalCategoryId,
  formatLocalizedBcCode,
  formatLocalizedPotency,
  getLocalizedSaltShortName,
  toLocalizedDigits,
} from '../data/bcMatrixData';

interface BiocombinationMatrixSectionProps {
  lang: Language;
  onNavigateVault: (tab: VaultTab, preselectedSaltId?: string) => void;
  onQuickAddByCode?: (code: string) => void;
  quickAddedCode?: string | null;
  playChime?: () => void;
}

const OUTER_CATEGORY_IDS: BcFunctionalCategoryId[] = [
  'acute_inflammatory',
  'digestive_metabolic',
  'nervous_vitality',
  'structural_regenerative',
  'womens_health',
  'skin_lymph_elimination',
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function buildAnnularSectorPath(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  startDeg: number,
  endDeg: number
): string {
  const outerStart = polarToCartesian(cx, cy, outerR, startDeg);
  const outerEnd = polarToCartesian(cx, cy, outerR, endDeg);
  const innerEnd = polarToCartesian(cx, cy, innerR, endDeg);
  const innerStart = polarToCartesian(cx, cy, innerR, startDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;

  return [
    `M ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
    `L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

export const BiocombinationMatrixSection: React.FC<BiocombinationMatrixSectionProps> = ({
  lang,
  onNavigateVault,
  onQuickAddByCode,
  quickAddedCode,
  playChime,
}) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<BcFunctionalCategoryId | 'all'>('all');
  const [matrixSearch, setMatrixSearch] = useState('');

  const labels = {
    en: {
      heading: 'Biocombination Renewal Matrix (BC 1–28)',
      subheading: 'Functional Color Classification Diagram · Complete Disease, Function & Potency Guide',
      svgTitle: 'Functional Color Classification Wheel (Click any color group to filter)',
      svgCenterTop: 'BC-28',
      svgCenterBottom: 'All 12 Salts',
      svgCaption: 'Tap any colored sector or the central BC-28 hub to filter the renewal matrix below.',
      allGroups: 'Show All 28',
      resetBtn: 'Reset Filter',
      searchPlaceholder: 'Search BC number, disease, function, or salt...',
      showingPrefix: 'Showing',
      showingOf: 'of 28 formulations',
      colCode: 'Code',
      colDisease: 'Disease / Condition',
      colFunction: 'Category & Cellular Function',
      colSalts: 'Tissue Salts & Potencies',
      colAction: 'Rx / Pothi',
      quickAdd: 'Add Rx',
      quickAdded: 'Added',
      emptyMsg: 'No biocombination matches your search. Try clearing filters.',
      bcListPrefix: 'Formulas:',
      potencyPrefix: 'Potency:',
      saltHint: 'Tap any salt to open its 12 Tissue Salts folio',
    },
    hi: {
      heading: 'बायोकॉम्बिनेशन नवीनीकरण मैट्रिक्स (बीसी १–२८)',
      subheading: 'कार्यात्मक रंग वर्गीकरण चित्र · रोग, कार्य एवं सटीक शक्ति निर्देशिका',
      svgTitle: 'कार्यात्मक रंग वर्गीकरण चक्र (फ़िल्टर करने हेतु किसी भी रंग वर्ग पर टैप करें)',
      svgCenterTop: 'बी.सी. २८',
      svgCenterBottom: 'सभी १२ लवण',
      svgCaption: 'नीचे दी गई तालिका छानने हेतु चक्र के किसी भी रंग भाग अथवा केंद्र में बी.सी. २८ पर क्लिक करें।',
      allGroups: 'सभी २८ दिखाएं',
      resetBtn: 'फ़िल्टर हटाएं',
      searchPlaceholder: 'संख्या, रोग, कार्य या लवण खोजें...',
      showingPrefix: 'प्रदर्शित:',
      showingOf: 'कुल २८ योगों में से',
      colCode: 'कूट',
      colDisease: 'रोग / स्थिति',
      colFunction: 'वर्ग एवं कोशिकीय कार्य',
      colSalts: 'ऊतक लवण एवं शक्ति',
      colAction: 'पर्चा / पोथी',
      quickAdd: 'पर्चे में जोड़ें',
      quickAdded: 'दर्ज हुआ',
      emptyMsg: 'इस खोज से कोई बायोकॉम्बिनेशन नहीं मिला। कृपया फ़िल्टर हटाकर पुनः देखें।',
      bcListPrefix: 'सम्मिलित योग:',
      potencyPrefix: 'शक्ति:',
      saltHint: 'पोथी में विवरण देखने हेतु किसी भी लवण पर टैप करें',
    },
    pa: {
      heading: 'ਬਾਇਓਕੰਬੀਨੇਸ਼ਨ ਨਵੀਨੀਕਰਨ ਮੈਟ੍ਰਿਕਸ (ਬੀ.ਸੀ. ੧–੨੮)',
      subheading: 'ਕਾਰਜਸ਼ੀਲ ਰੰਗ ਵਰਗੀਕਰਨ ਚਿੱਤਰ · ਰੋਗ, ਕਾਰਜ ਅਤੇ ਸਹੀ ਸ਼ਕਤੀ ਸੂਚੀ',
      svgTitle: 'ਕਾਰਜਸ਼ੀਲ ਰੰਗ ਵਰਗੀਕਰਨ ਚੱਕਰ (ਛਾਣਨ ਲਈ ਕਿਸੇ ਵੀ ਰੰਗ ਭਾਗ ਤੇ ਟੈਪ ਕਰੋ)',
      svgCenterTop: 'ਬੀ.ਸੀ. ੨੮',
      svgCenterBottom: 'ਸਾਰੇ ੧੨ ਲੂਣ',
      svgCaption: 'ਹੇਠਾਂ ਸਾਰਣੀ ਨੂੰ ਛਾਣਨ ਲਈ ਚੱਕਰ ਦੇ ਕਿਸੇ ਵੀ ਰੰਗ ਭਾਗ ਜਾਂ ਵਿਚਕਾਰ ਬੀ.ਸੀ. ੨੮ ਉੱਤੇ ਟੈਪ ਕਰੋ।',
      allGroups: 'ਸਾਰੇ ੨੮ ਦਿਖਾਓ',
      resetBtn: 'ਫ਼ਿਲਟਰ ਹਟਾਓ',
      searchPlaceholder: 'ਨੰਬਰ, ਰੋਗ, ਕਾਰਜ ਜਾਂ ਲੂਣ ਖੋਜੋ...',
      showingPrefix: 'ਦਿਖਾਏ ਜਾ ਰਹੇ:',
      showingOf: 'ਕੁੱਲ ੨੮ ਵਿੱਚੋਂ',
      colCode: 'ਕੋਡ',
      colDisease: 'ਰੋਗ / ਅਵਸਥਾ',
      colFunction: 'ਵਰਗ ਅਤੇ ਸੈੱਲ ਕਾਰਜ',
      colSalts: 'ਟਿਸ਼ੂ ਲੂਣ ਅਤੇ ਸ਼ਕਤੀ',
      colAction: 'ਪਰਚਾ / ਪੋਥੀ',
      quickAdd: 'ਪਰਚੇ ਚ ਜੋੜੋ',
      quickAdded: 'ਦਰਜ ਹੋਇਆ',
      emptyMsg: 'ਇਸ ਖੋਜ ਨਾਲ ਕੋਈ ਬਾਇਓਕੰਬੀਨੇਸ਼ਨ ਨਹੀਂ ਮਿਲਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਫ਼ਿਲਟਰ ਹਟਾਓ।',
      bcListPrefix: 'ਸ਼ਾਮਲ ਯੋਗ:',
      potencyPrefix: 'ਸ਼ਕਤੀ:',
      saltHint: 'ਪੋਥੀ ਵਿੱਚ ਵੇਰਵਾ ਦੇਖਣ ਲਈ ਕਿਸੇ ਵੀ ਲੂਣ ਤੇ ਟੈਪ ਕਰੋ',
    },
  }[lang];

  const categoryMap = useMemo(() => {
    const map: Record<string, (typeof BC_FUNCTIONAL_CATEGORIES)[number]> = {};
    for (const c of BC_FUNCTIONAL_CATEGORIES) {
      map[c.id] = c;
    }
    return map;
  }, []);

  const filteredRows = useMemo(() => {
    const q = matrixSearch.trim().toLowerCase();
    return BC_MATRIX_28.filter((row) => {
      if (selectedCategoryId !== 'all' && row.categoryId !== selectedCategoryId) {
        return false;
      }
      if (!q) return true;
      const cat = categoryMap[row.categoryId];
      const localizedCode = formatLocalizedBcCode(row.number, lang).toLowerCase();
      const numStr = String(row.number);
      const localNum = toLocalizedDigits(row.number, lang);

      return (
        row.code.toLowerCase().includes(q) ||
        localizedCode.includes(q) ||
        numStr === q ||
        localNum === q ||
        row.disease.en.toLowerCase().includes(q) ||
        row.disease.hi.toLowerCase().includes(q) ||
        row.disease.pa.toLowerCase().includes(q) ||
        row.cellularFunction.en.toLowerCase().includes(q) ||
        row.cellularFunction.hi.toLowerCase().includes(q) ||
        row.cellularFunction.pa.toLowerCase().includes(q) ||
        cat.name.en.toLowerCase().includes(q) ||
        cat.name.hi.toLowerCase().includes(q) ||
        cat.name.pa.toLowerCase().includes(q) ||
        row.salts.some((s) => {
          const enName = getLocalizedSaltShortName(s.saltId, 'en').toLowerCase();
          const hiName = getLocalizedSaltShortName(s.saltId, 'hi').toLowerCase();
          const paName = getLocalizedSaltShortName(s.saltId, 'pa').toLowerCase();
          const potEn = s.potency.toLowerCase();
          const potLoc = formatLocalizedPotency(s.potency, lang).toLowerCase();
          return (
            s.saltId.includes(q) ||
            enName.includes(q) ||
            hiName.includes(q) ||
            paName.includes(q) ||
            potEn.includes(q) ||
            potLoc.includes(q)
          );
        })
      );
    });
  }, [matrixSearch, selectedCategoryId, lang, categoryMap]);

  const activeCategoryObj =
    selectedCategoryId !== 'all' ? categoryMap[selectedCategoryId] : null;

  const handleToggleCategory = (id: BcFunctionalCategoryId) => {
    setSelectedCategoryId((prev) => (prev === id ? 'all' : id));
    playChime?.();
  };

  const centerHub = categoryMap.comprehensive_cellular;
  const isCenterSelected = selectedCategoryId === 'comprehensive_cellular';

  return (
    <section className="space-y-4">
      {/* Header + Interactive Functional Color Classification SVG Diagram */}
      <div className="p-4 sm:p-5 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base sm:text-xl font-black font-serif text-[var(--text-main)]">
              {labels.heading}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
              {labels.subheading}
            </p>
          </div>
          {selectedCategoryId !== 'all' && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategoryId('all');
                playChime?.();
              }}
              className="self-start sm:self-auto min-h-[38px] px-3 py-1.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 text-xs font-bold text-[var(--text-main)] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-amber-600" />
              <span>{labels.resetBtn}</span>
            </button>
          )}
        </div>

        {/* SVG Wheel Container */}
        <div className="p-3 sm:p-4 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]">
          <p className="text-[11px] sm:text-xs font-bold text-center text-[var(--text-muted)] mb-2">
            {labels.svgTitle}
          </p>

          <svg
            viewBox="0 0 640 380"
            role="img"
            aria-label={labels.svgTitle}
            className="w-full max-w-[600px] mx-auto h-auto select-none"
          >
            <defs>
              <radialGradient id="bcHubGrad" cx="50%" cy="35%" r="70%">
                <stop offset="0%" stopColor="#0f766e" />
                <stop offset="100%" stopColor="#b45309" />
              </radialGradient>
              <filter id="bcSectorShadow" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodOpacity="0.18" />
              </filter>
            </defs>

            {/* Subtle background concentric rings */}
            <circle
              cx="320"
              cy="190"
              r="176"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.1"
              strokeWidth="1.5"
              strokeDasharray="5 5"
              className="text-[var(--text-muted)]"
            />

            {/* 6 Outer Functional Color Sectors */}
            {OUTER_CATEGORY_IDS.map((catId, idx) => {
              const cat = categoryMap[catId];
              const startDeg = idx * 60 + 2;
              const endDeg = (idx + 1) * 60 - 2;
              const midDeg = idx * 60 + 30;
              const isSelected = selectedCategoryId === catId;
              const isDimmed = selectedCategoryId !== 'all' && !isSelected;

              const pathD = buildAnnularSectorPath(320, 190, 76, 166, startDeg, endDeg);
              const labelPos = polarToCartesian(320, 190, 122, midDeg);
              const countPos = polarToCartesian(320, 190, 92, midDeg);
              const countText = toLocalizedDigits(cat.bcCodes.length, lang);

              return (
                <g
                  key={catId}
                  role="button"
                  tabIndex={0}
                  aria-label={`${cat.name[lang]} (${countText})`}
                  aria-pressed={isSelected}
                  onClick={() => handleToggleCategory(catId)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleToggleCategory(catId);
                    }
                  }}
                  style={{
                    cursor: 'pointer',
                    opacity: isDimmed ? 0.42 : 1,
                    transition: 'opacity 220ms ease, transform 220ms ease',
                  }}
                  filter={isSelected ? 'url(#bcSectorShadow)' : undefined}
                >
                  <path
                    d={pathD}
                    fill={cat.color}
                    stroke={isSelected ? '#fef08a' : '#ffffff'}
                    strokeWidth={isSelected ? 4 : 2}
                    strokeLinejoin="round"
                  />
                  <text
                    x={labelPos.x}
                    y={labelPos.y - 5}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="#ffffff"
                    fontSize={lang === 'en' ? '12.5' : '13'}
                    fontWeight="800"
                  >
                    {cat.shortName[lang]}
                  </text>
                  <circle
                    cx={countPos.x}
                    cy={countPos.y + 8}
                    r="12"
                    fill="rgba(255,255,255,0.24)"
                    stroke="rgba(255,255,255,0.75)"
                    strokeWidth="1.2"
                  />
                  <text
                    x={countPos.x}
                    y={countPos.y + 9}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="#ffffff"
                    fontSize="11.5"
                    fontWeight="900"
                  >
                    {countText}
                  </text>
                </g>
              );
            })}

            {/* Central Medallion Hub: BC-28 Complete Cellular Support */}
            <g
              role="button"
              tabIndex={0}
              aria-label={centerHub.name[lang]}
              aria-pressed={isCenterSelected}
              onClick={() => handleToggleCategory('comprehensive_cellular')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleToggleCategory('comprehensive_cellular');
                }
              }}
              style={{
                cursor: 'pointer',
                opacity: selectedCategoryId !== 'all' && !isCenterSelected ? 0.52 : 1,
                transition: 'opacity 220ms ease',
              }}
              filter="url(#bcSectorShadow)"
            >
              <circle
                cx="320"
                cy="190"
                r="66"
                fill="url(#bcHubGrad)"
                stroke={isCenterSelected ? '#fef08a' : '#ffffff'}
                strokeWidth={isCenterSelected ? 5 : 3.5}
              />
              <circle
                cx="320"
                cy="190"
                r="56"
                fill="none"
                stroke="rgba(254, 240, 138, 0.55)"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <text
                x="320"
                y="181"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#fef3c7"
                fontSize={lang === 'en' ? '18' : '16.5'}
                fontWeight="900"
              >
                {labels.svgCenterTop}
              </text>
              <text
                x="320"
                y="204"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#ffffff"
                fontSize={lang === 'en' ? '11.5' : '12'}
                fontWeight="700"
              >
                {labels.svgCenterBottom}
              </text>
            </g>
          </svg>

          <p className="text-[11px] text-center text-[var(--text-muted)] mt-2">
            {labels.svgCaption}
          </p>
        </div>

        {/* Interactive 7-Category Color Legend Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedCategoryId('all');
              playChime?.();
            }}
            className={`min-h-[46px] p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
              selectedCategoryId === 'all'
                ? 'bg-[var(--accent-primary)] text-white border-transparent shadow-xs'
                : 'bg-[var(--bg-card-sub)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-500'
            }`}
          >
            <span className="text-xs font-bold">{labels.allGroups}</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                selectedCategoryId === 'all'
                  ? 'bg-white/25 text-white'
                  : 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
              }`}
            >
              {toLocalizedDigits(28, lang)}
            </span>
          </button>

          {BC_FUNCTIONAL_CATEGORIES.map((cat) => {
            const isSelected = selectedCategoryId === cat.id;
            const formattedCodes = cat.bcCodes
              .map((c) => toLocalizedDigits(c.replace('BC-', ''), lang))
              .join(', ');
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleToggleCategory(cat.id)}
                style={{
                  backgroundColor: isSelected ? cat.softBg : undefined,
                  borderColor: isSelected ? cat.color : undefined,
                }}
                className={`min-h-[46px] p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-0.5 ${
                  isSelected
                    ? 'shadow-xs ring-1 ring-amber-400/50'
                    : 'bg-[var(--bg-card-sub)] border-[var(--border-color)] hover:border-amber-500/60'
                }`}
              >
                <div className="flex items-center justify-between gap-1.5 w-full">
                  <span className="flex items-center gap-1.5 min-w-0">
                    <span
                      className="w-3 h-3 rounded-full shrink-0 border border-white/60"
                      style={{ backgroundColor: cat.color }}
                    />
                    <span className="text-[11.5px] font-bold text-[var(--text-main)] truncate">
                      {cat.name[lang]}
                    </span>
                  </span>
                  <span className="text-[10.5px] font-bold text-[var(--text-muted)] shrink-0">
                    {toLocalizedDigits(cat.bcCodes.length, lang)}
                  </span>
                </div>
                <span className="text-[10px] text-[var(--text-muted)] truncate pl-4.5">
                  {lang === 'hi'
                    ? `बी.सी. ${formattedCodes}`
                    : lang === 'pa'
                    ? `ਬੀ.ਸੀ. ${formattedCodes}`
                    : `BC-${formattedCodes}`}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Category Description Callout */}
        {activeCategoryObj && (
          <div
            className="p-3 rounded-2xl border text-xs leading-relaxed flex items-start gap-2.5"
            style={{
              backgroundColor: activeCategoryObj.softBg,
              borderColor: activeCategoryObj.borderColor,
            }}
          >
            <span
              className="w-3 h-3 rounded-full mt-1 shrink-0"
              style={{ backgroundColor: activeCategoryObj.color }}
            />
            <div>
              <span className={`font-bold ${activeCategoryObj.textColorClass}`}>
                {activeCategoryObj.name[lang]}:{' '}
              </span>
              <span className="text-[var(--text-main)]">
                {activeCategoryObj.description[lang]}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Search & Status Toolbar */}
      <div className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-2">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={matrixSearch}
            onChange={(e) => setMatrixSearch(e.target.value)}
            placeholder={labels.searchPlaceholder}
            className="w-full min-h-[42px] pl-9 pr-9 py-2 text-xs sm:text-sm rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] placeholder-[var(--text-muted)]/75 text-ellipsis focus:outline-hidden focus:ring-1 focus:ring-amber-500"
          />
          {matrixSearch && (
            <button
              type="button"
              onClick={() => setMatrixSearch('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
              aria-label={labels.resetBtn}
            >
              ✕
            </button>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-muted)] px-0.5">
          <span className="font-semibold">
            {labels.showingPrefix}{' '}
            <strong className="text-[var(--text-main)]">
              {toLocalizedDigits(filteredRows.length, lang)}
            </strong>{' '}
            {labels.showingOf}
          </span>
          <span>{labels.saltHint}</span>
        </div>
      </div>

      {/* Matrix Output: Empty State / Desktop Table / Mobile Cards */}
      {filteredRows.length === 0 ? (
        <div className="p-8 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] text-center text-xs sm:text-sm text-[var(--text-muted)]">
          {labels.emptyMsg}
        </div>
      ) : (
        <>
          {/* Desktop Responsive Matrix Table */}
          <div className="hidden md:block rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[var(--bg-card-sub)] border-b border-[var(--border-color)] text-[11px] font-bold text-[var(--text-muted)]">
                    <th className="py-3 px-3 whitespace-nowrap">{labels.colCode}</th>
                    <th className="py-3 px-3">{labels.colDisease}</th>
                    <th className="py-3 px-3">{labels.colFunction}</th>
                    <th className="py-3 px-3">{labels.colSalts}</th>
                    {onQuickAddByCode && (
                      <th className="py-3 px-3 text-right whitespace-nowrap">{labels.colAction}</th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-color)] text-xs">
                  {filteredRows.map((row) => {
                    const cat = categoryMap[row.categoryId];
                    const isAdded = quickAddedCode === row.code;
                    return (
                      <tr
                        key={row.code}
                        className="hover:bg-[var(--bg-card-sub)]/60 transition-colors align-top"
                      >
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span
                            className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-black text-white shadow-2xs"
                            style={{ backgroundColor: cat.color }}
                          >
                            {formatLocalizedBcCode(row.number, lang)}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <div className="font-bold text-[var(--text-main)] leading-snug">
                            {row.disease[lang]}
                          </div>
                          <div className="text-[10.5px] text-[var(--text-muted)] mt-0.5">
                            {labels.potencyPrefix} {row.potencySummary[lang]}
                          </div>
                        </td>
                        <td className="py-3 px-3 max-w-[260px]">
                          <span
                            className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-md mb-1"
                            style={{
                              backgroundColor: cat.softBg,
                              color: cat.color,
                            }}
                          >
                            {cat.name[lang]}
                          </span>
                          <p className="text-[11.5px] text-[var(--text-main)] leading-relaxed">
                            {row.cellularFunction[lang]}
                          </p>
                        </td>
                        <td className="py-3 px-3">
                          <div className="flex flex-wrap gap-1.5">
                            {row.salts.map((s) => (
                              <button
                                key={s.saltId}
                                type="button"
                                onClick={() => {
                                  playChime?.();
                                  onNavigateVault('pothi', s.saltId);
                                }}
                                className="px-2 py-0.5 rounded-lg bg-[var(--bg-card-sub)] hover:bg-amber-500/15 border border-[var(--border-color)] hover:border-amber-500/50 text-[11px] font-semibold text-[var(--text-main)] inline-flex items-center gap-1 cursor-pointer transition-colors"
                              >
                                <span>{getLocalizedSaltShortName(s.saltId, lang)}</span>
                                <span className="text-[10px] font-bold text-amber-800 dark:text-amber-300">
                                  {formatLocalizedPotency(s.potency, lang)}
                                </span>
                              </button>
                            ))}
                          </div>
                        </td>
                        {onQuickAddByCode && (
                          <td className="py-3 px-3 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => onQuickAddByCode(row.code)}
                              className={`min-h-[34px] px-2.5 py-1 rounded-xl text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                                isAdded
                                  ? 'bg-emerald-700 text-white'
                                  : 'bg-amber-500/15 text-amber-900 dark:text-amber-200 border border-amber-500/35 hover:bg-amber-500/25'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="w-3 h-3" />
                                  <span>{labels.quickAdded}</span>
                                </>
                              ) : (
                                <>
                                  <Zap className="w-3 h-3 text-amber-600" />
                                  <span>{labels.quickAdd}</span>
                                </>
                              )}
                            </button>
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Responsive Matrix Cards */}
          <div className="md:hidden space-y-2.5">
            {filteredRows.map((row) => {
              const cat = categoryMap[row.categoryId];
              const isAdded = quickAddedCode === row.code;
              return (
                <article
                  key={row.code}
                  className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-2.5 shadow-xs"
                  style={{ borderLeftWidth: '4px', borderLeftColor: cat.color }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className="px-2 py-0.5 rounded-full text-[11px] font-black text-white"
                          style={{ backgroundColor: cat.color }}
                        >
                          {formatLocalizedBcCode(row.number, lang)}
                        </span>
                        <span
                          className="text-[10px] font-bold px-2 py-0.5 rounded-md"
                          style={{
                            backgroundColor: cat.softBg,
                            color: cat.color,
                          }}
                        >
                          {cat.shortName[lang]}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-[var(--text-main)] leading-snug pt-0.5">
                        {row.disease[lang]}
                      </h4>
                    </div>
                  </div>

                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    {row.cellularFunction[lang]}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {row.salts.map((s) => (
                      <button
                        key={s.saltId}
                        type="button"
                        onClick={() => {
                          playChime?.();
                          onNavigateVault('pothi', s.saltId);
                        }}
                        className="px-2 py-1 rounded-lg bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[11px] font-semibold text-[var(--text-main)] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>{getLocalizedSaltShortName(s.saltId, lang)}</span>
                        <span className="text-[10px] font-bold text-amber-800 dark:text-amber-300">
                          {formatLocalizedPotency(s.potency, lang)}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-[var(--border-color)] flex items-center justify-between gap-2 text-[11px]">
                    <span className="text-[var(--text-muted)] font-semibold">
                      {labels.potencyPrefix} {row.potencySummary[lang]}
                    </span>
                    <div className="flex items-center gap-2">
                      {onQuickAddByCode && (
                        <button
                          type="button"
                          onClick={() => onQuickAddByCode(row.code)}
                          className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                            isAdded
                              ? 'bg-emerald-700 text-white'
                              : 'bg-amber-500/15 text-amber-900 dark:text-amber-200 border border-amber-500/35'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3 h-3" />
                              <span>{labels.quickAdded}</span>
                            </>
                          ) : (
                            <>
                              <Zap className="w-3 h-3 text-amber-600" />
                              <span>{labels.quickAdd}</span>
                            </>
                          )}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          playChime?.();
                          onNavigateVault('pothi', row.salts[0]?.saltId);
                        }}
                        className="text-amber-800 dark:text-amber-300 font-bold inline-flex items-center gap-0.5 cursor-pointer"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
};
