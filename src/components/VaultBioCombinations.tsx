import React, { useState } from 'react';
import {
  Layers,
  Search,
  Zap,
  Check,
  ChevronRight,
  Filter,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { BioCombination, Language, PatientNotebookEntry, VaultTab } from '../types';
import { BIO_COMBINATIONS } from '../data/bioCombinationsData';
import { TISSUE_SALTS } from '../data/saltsData';
import { getMergedBioCombinations } from '../utils/adminOverrides';
import { loadSecureNotebook, saveSecureNotebook } from '../utils/crypto';
import {
  formatFrequencyForLang,
  formatSaltLabel,
  resolvePatientDemographics,
} from '../utils/caseRecordFormatting';
import {
  formatLocalizedBcCode,
  formatLocalizedPotency,
  getLocalizedSaltShortName,
  toLocalizedDigits,
} from '../data/bcMatrixData';
import { BiocombinationMatrixSection } from './BiocombinationMatrixSection';

interface VaultBioCombinationsProps {
  lang: Language;
  onNavigateVault: (tab: VaultTab, preselectedSaltId?: string) => void;
  playChime?: () => void;
}

export const VaultBioCombinations: React.FC<VaultBioCombinationsProps> = ({
  lang,
  onNavigateVault,
  playChime,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'matrix' | 'cards'>('matrix');
  const [quickAddedCode, setQuickAddedCode] = useState<string | null>(null);
  const allCombinations = getMergedBioCombinations();

  const categories = [
    { id: 'all', label: { en: 'All 28 Formulations', hi: 'सभी २८ योग', pa: 'ਸਾਰੇ ੨੮ ਫਾਰਮੂਲੇ' } },
    { id: 'digestive', label: { en: 'Digestive & Liver', hi: 'पाचन, गैस व उदर', pa: 'ਪਾਚਨ ਤੇ ਪੇਟ' } },
    { id: 'respiratory', label: { en: 'Cold & Cough', hi: 'जुकाम, खांसी व श्वास', pa: 'ਖੰਘ ਤੇ ਜ਼ੁਕਾਮ' } },
    { id: 'nervous', label: { en: 'Nerves & Headache', hi: 'स्नायु, सिरदर्द व अनिद्रा', pa: 'ਸਿਰਦਰਦ ਤੇ ਨਸਾਂ' } },
    { id: 'fevers', label: { en: 'Fevers', hi: 'ज्वर व बुखार', pa: 'ਬੁਖਾਰ' } },
    { id: 'pediatric', label: { en: 'Children & Teething', hi: 'बाल रोग व दांत', pa: 'ਬੱਚਿਆਂ ਦੇ ਰੋਗ' } },
    { id: 'skin_musculoskeletal', label: { en: 'Skin & Joints', hi: 'चर्म रोग व गठिया', pa: 'ਚਮੜੀ ਤੇ ਜੋੜ' } },
    { id: 'general', label: { en: 'Vitality & Tonics', hi: 'ओज, धातु व टॉनिक', pa: 'ਤਾਕਤ ਤੇ ਟਾਨਿਕ' } },
  ];

  const filteredCombinations = (allCombinations.length ? allCombinations : BIO_COMBINATIONS).filter((bc) => {
    if (selectedCategory !== 'all' && bc.category !== selectedCategory) {
      return false;
    }
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      bc.code.toLowerCase().includes(q) ||
      bc.number.toString() === q ||
      bc.title.en.toLowerCase().includes(q) ||
      bc.title.hi.toLowerCase().includes(q) ||
      bc.title.pa.toLowerCase().includes(q) ||
      bc.indications[lang].some((ind) => ind.toLowerCase().includes(q)) ||
      bc.composition.some((c) => c.saltId.toLowerCase().includes(q))
    );
  });

  const handleQuickAddPrescription = async (bc: BioCombination) => {
    try {
      const { patientName, age: patientAge, gender: patientGender, prakriti: patientPrakriti } =
        resolvePatientDemographics(lang);

      const bcPrefix =
        lang === 'hi'
          ? 'बायो-कॉम्बिनेशन'
          : lang === 'pa'
          ? 'ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ'
          : 'Bio-Combination';
      const compPrefix =
        lang === 'hi' ? 'संरचना' : lang === 'pa' ? 'ਬਣਤਰ' : 'Composition';
      const compText = bc.composition
        .map((c) => `${formatSaltLabel(c.saltId, lang)} ${c.potency}`)
        .join(', ');

      const newEntry: PatientNotebookEntry = {
        id: 'bc_case_' + Date.now(),
        patientName,
        age: patientAge,
        gender: patientGender,
        primaryComplaint: bc.title[lang],
        saltId: bc.composition[0]?.saltId || 'calc-phos',
        potency: '3X',
        frequency: formatFrequencyForLang('TDS (3 times daily)', lang),
        dosageInstructions: bc.dosage[lang],
        followUpNotes: `${bcPrefix} ${bc.code}: ${bc.title[lang]}. ${compPrefix}: ${compText}`,
        consultationDate: new Date().toLocaleDateString(lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
        updatedAt: new Date().toISOString(),
        prakriti: patientPrakriti,
        customClinicalNotes: bc.clinicalNote[lang],
      };

      const existing = (await loadSecureNotebook()) || [];
      const updated = [newEntry, ...existing];
      await saveSecureNotebook(updated);

      setQuickAddedCode(bc.code);
      playChime?.();
      setTimeout(() => setQuickAddedCode(null), 3000);
    } catch (err) {
      console.warn('Quick add error:', err);
    }
  };

  const handleQuickAddByCode = (code: string) => {
    const list = allCombinations.length ? allCombinations : BIO_COMBINATIONS;
    const found = list.find((item) => item.code === code);
    if (found) {
      void handleQuickAddPrescription(found);
    }
  };

  const labels = {
    en: {
      vaultTitle: 'Bio-Combinations Codex (BC 1 to BC 28)',
      vaultSub: 'Standard Classical Schüssler Synergy Formulations ✦ 28 Master Combinations',
      searchPlaceholder: 'Search by condition, salt, or BC-1...',
      composition: 'Synergistic Mineral Composition:',
      indications: 'Clinical Indications:',
      dosage: 'Standard Dosage Regimen:',
      clinicalRationale: 'Cellular Synergy Principle:',
      quickAdd: '⚡ Quick Add to Rx Book',
      quickAdded: '✓ Added to Rx Book!',
      openSaltInPothi: 'Examine in 12 Pothi',
      matrixMode: 'Renewal Matrix & Color Wheel',
      cardsMode: 'Detailed Cards (28)',
    },
    hi: {
      vaultTitle: 'बायोकॉम्बिनेशन महा-संहिता (बी.सी. १ से २८)',
      vaultSub: 'प्रामाणिक शूस्लर मिश्रित लवण योग ✦ २८ शास्त्रीय रोग-निवारक संयोजन',
      searchPlaceholder: 'रोग (बुखार, सिरदर्द, गैस), लवण या बी.सी. १ खोजें...',
      composition: 'संयुक्त लवण संरचना:',
      indications: 'प्रमुख रोग लक्षण व उपयोग:',
      dosage: 'मानक सेवन विधि व मात्रा:',
      clinicalRationale: 'कोशिकीय संतुलन क्रिया-विधि:',
      quickAdd: '⚡ पर्चे में दर्ज करें',
      quickAdded: '✓ पर्चे में दर्ज हुआ!',
      openSaltInPothi: 'पोथी में लवण देखें',
      matrixMode: 'नवीनीकरण मैट्रिक्स व रंग चक्र',
      cardsMode: 'विस्तृत योग कार्ड (२८)',
    },
    pa: {
      vaultTitle: 'ਬਾਇਓਕੰਬੀਨੇਸ਼ਨ ਮਹਾਂ-ਸੰਹਿਤਾ (ਬੀ.ਸੀ. ੧ ਤੋਂ ੨੮)',
      vaultSub: 'ਪ੍ਰਮਾਣਿਤ ਸ਼ੂਸਲਰ ਮਿਸ਼ਰਤ ਲੂਣ ਯੋਗ ✦ ੨੮ ਰੋਗ-ਨਿਵਾਰਕ ਸੁਮੇਲ',
      searchPlaceholder: 'ਰੋਗ (ਬੁਖਾਰ, ਦਰਦ, ਗੈਸ) ਜਾਂ ਬੀ.ਸੀ. ੧ ਖੋਜੋ...',
      composition: 'ਮਿਸ਼ਰਤ ਲੂਣ ਫਾਰਮੂਲਾ:',
      indications: 'ਮੁੱਖ ਲੱਛਣ ਤੇ ਵਰਤੋਂ:',
      dosage: 'ਸੇਵਨ ਵਿਧੀ ਤੇ ਖੁਰਾਕ:',
      clinicalRationale: 'ਸੈੱਲ ਮੁਰੰਮਤ ਸਿਧਾਂਤ:',
      quickAdd: '⚡ ਪਰਚੇ ਚ ਸ਼ਾਮਲ ਕਰੋ',
      quickAdded: '✓ ਪਰਚੇ ਚ ਦਰਜ ਹੋ ਗਿਆ!',
      openSaltInPothi: 'ਪੋਥੀ ਚ ਦੇਖੋ',
      matrixMode: 'ਨਵੀਨੀਕਰਨ ਮੈਟ੍ਰਿਕਸ ਤੇ ਰੰਗ ਚੱਕਰ',
      cardsMode: 'ਵਿਸਤ੍ਰਿਤ ਯੋਗ ਕਾਰਡ (੨੮)',
    },
  }[lang];

  return (
    <div className="w-full pb-24 space-y-4">
      {/* Top Banner and Vault Headline */}
      <div className="p-3.5 sm:p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-xl bg-amber-500/10 text-amber-700 text-base">🧪</span>
              <h2 className="text-base sm:text-lg font-black font-serif text-[var(--text-main)]">
                {labels.vaultTitle}
              </h2>
            </div>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              {labels.vaultSub}
            </p>
          </div>

          <span className="self-start sm:self-auto px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/25">
            {lang === 'hi' ? '२८ योग उपलब्ध' : lang === 'pa' ? '੨੮ ਫਾਰਮੂਲੇ ਉਪਲਬਧ' : '28 Formulations Available'}
          </span>
        </div>

        {/* Mode Switcher: Renewal Matrix & Color Wheel vs Detailed Cards */}
        <div className="mt-3 grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]">
          <button
            type="button"
            onClick={() => {
              setViewMode('matrix');
              playChime?.();
            }}
            className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              viewMode === 'matrix'
                ? 'bg-[var(--accent-primary)] text-white shadow-xs'
                : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{labels.matrixMode}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setViewMode('cards');
              playChime?.();
            }}
            className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              viewMode === 'cards'
                ? 'bg-[var(--accent-primary)] text-white shadow-xs'
                : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{labels.cardsMode}</span>
          </button>
        </div>

        {/* Search Bar & Category Pills (Detailed Cards View) */}
        {viewMode === 'cards' && (
          <>
            <div className="mt-3 relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={labels.searchPlaceholder}
                className="w-full min-h-[40px] pl-9 pr-9 py-2 text-xs sm:text-sm rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] placeholder-[var(--text-muted)]/75 text-ellipsis focus:outline-hidden focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              <Filter className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    playChime?.();
                  }}
                  className={`px-2.5 py-1 rounded-full text-[10.5px] font-semibold whitespace-nowrap cursor-pointer transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-amber-700 text-white shadow-xs font-bold'
                      : 'bg-[var(--bg-card-sub)] text-[var(--text-muted)] hover:text-[var(--text-main)] border border-[var(--border-color)]'
                  }`}
                >
                  {cat.label[lang]}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* VIEW 1: Searchable Biocombination Renewal Matrix & Interactive Functional Color SVG Diagram */}
      {viewMode === 'matrix' && (
        <BiocombinationMatrixSection
          lang={lang}
          onNavigateVault={onNavigateVault}
          onQuickAddByCode={handleQuickAddByCode}
          quickAddedCode={quickAddedCode}
          playChime={playChime}
        />
      )}

      {/* VIEW 2: Bio-Combinations Detailed Cards Grid */}
      {viewMode === 'cards' && (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filteredCombinations.map((bc) => (
          <div
            key={bc.code}
            className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs hover:border-amber-400 transition-all flex flex-col justify-between space-y-3"
          >
            {/* Top row: Code Badge + Title */}
            <div className="space-y-1.5 border-b border-[var(--border-color)] pb-2.5">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-2xs">
                  {formatLocalizedBcCode(bc.number, lang)}
                </span>
                <span className="text-[10px] text-[var(--text-muted)] font-semibold">
                  {lang === 'hi'
                    ? `योग #${toLocalizedDigits(bc.number, 'hi')}`
                    : lang === 'pa'
                    ? `ਯੋਗ #${toLocalizedDigits(bc.number, 'pa')}`
                    : `Formula #${bc.number}`}
                </span>
              </div>
              <h3 className="text-sm font-bold font-serif text-[var(--text-main)] leading-snug">
                {bc.title[lang]}
              </h3>
            </div>

            {/* Synergistic Composition Pills */}
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-[var(--text-muted)] tracking-wider">
                {labels.composition}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {bc.composition.map((comp, cIdx) => {
                  const s = TISSUE_SALTS.find((salt) => salt.id === comp.saltId);
                  return (
                    <button
                      key={cIdx}
                      onClick={() => onNavigateVault('pothi', comp.saltId)}
                      className="px-2 py-0.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-900 dark:text-amber-200 border border-amber-500/25 text-[10.5px] font-serif font-bold flex items-center gap-1 cursor-pointer transition-colors"
                      title={s?.latinName || comp.saltId}
                    >
                      <span>{getLocalizedSaltShortName(comp.saltId, lang)}</span>
                      <span className="text-[9.5px] opacity-85">
                        {formatLocalizedPotency(comp.potency, lang)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Indications Bullet Points */}
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-[var(--text-muted)] tracking-wider">
                {labels.indications}
              </span>
              <ul className="space-y-1 text-xs text-[var(--text-main)]">
                {bc.indications[lang].map((ind, iIdx) => (
                  <li key={iIdx} className="flex items-start gap-1.5 leading-relaxed">
                    <span className="text-amber-600 shrink-0 mt-0.5">▪</span>
                    <span>{ind}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dosage & Cellular Principle */}
            <div className="p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-1 text-xs">
              <div className="text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                <span className="font-bold">{labels.dosage} </span>
                <span>{bc.dosage[lang]}</span>
              </div>
              <p className="text-[10.5px] text-[var(--text-muted)] italic leading-normal">
                "{bc.clinicalNote[lang]}"
              </p>
            </div>

            {/* Bottom Actions */}
            <div className="pt-2 border-t border-[var(--border-color)] flex items-center justify-between gap-2">
              <button
                onClick={() => handleQuickAddPrescription(bc)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs active:scale-95 ${
                  quickAddedCode === bc.code
                    ? 'bg-emerald-700 text-white'
                    : 'bg-amber-500/15 text-amber-800 dark:text-amber-200 hover:bg-amber-500/25 border border-amber-500/30'
                }`}
              >
                {quickAddedCode === bc.code ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-white" />
                    <span>{labels.quickAdded}</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-3.5 h-3.5 text-amber-600 fill-amber-600" />
                    <span>{labels.quickAdd}</span>
                  </>
                )}
              </button>

              <button
                onClick={() => onNavigateVault('pothi', bc.composition[0]?.saltId)}
                className="px-2.5 py-1 text-xs font-bold text-amber-800 dark:text-amber-300 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>{labels.openSaltInPothi}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
      )}
    </div>
  );
};
