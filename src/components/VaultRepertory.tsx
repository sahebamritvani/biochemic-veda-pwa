import React, { useState, useMemo } from 'react';
import {
  RotateCcw,
  CheckCircle2,
  Circle,
  Award,
  ChevronRight,
  Filter,
  Sparkles,
  ArrowRight,
  Brain,
  Smile,
  Wind,
  Utensils,
  Activity,
  Feather,
  Search,
  X,
  Zap,
  Check,
  Plus,
} from 'lucide-react';
import { Language, PatientNotebookEntry, TissueSalt, VaultTab } from '../types';
import { REPERTORY_CATEGORIES } from '../data/repertoryData';
import { TISSUE_SALTS } from '../data/saltsData';
import { loadSecureNotebook, saveSecureNotebook } from '../utils/crypto';
import {
  formatDosageForLang,
  formatFrequencyForLang,
  resolvePatientDemographics,
} from '../utils/caseRecordFormatting';

interface VaultRepertoryProps {
  lang: Language;
  onNavigateVault: (tab: VaultTab, preselectedSaltId?: string) => void;
  playChime?: () => void;
}

export const VaultRepertory: React.FC<VaultRepertoryProps> = ({
  lang,
  onNavigateVault,
  playChime,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('mind_head');
  const [selectedSymptomIds, setSelectedSymptomIds] = useState<string[]>([
    'tm_1', // default demo: thick white-coated tongue
  ]);
  const [searchFilter, setSearchFilter] = useState('');
  const [quickAddedSaltId, setQuickAddedSaltId] = useState<string | null>(null);

  // Quick direct add of recommended salt into patient notebook
  const handleQuickAddPrescription = async (salt: TissueSalt, matchedLabels: string[]) => {
    try {
      const existing = await loadSecureNotebook();
      const { patientName, age, gender, prakriti } = resolvePatientDemographics(lang);

      const fallbackSummary =
        lang === 'hi'
          ? 'प्रमुख रिपर्टरी लक्षण मेल'
          : lang === 'pa'
          ? 'ਮੁੱਖ ਰਿਪਰਟਰੀ ਲੱਛਣ ਮੇਲ'
          : 'Repertory Keynote Match';
      const symptomsSummary =
        matchedLabels.length > 0 ? matchedLabels.slice(0, 3).join(', ') : fallbackSummary;
      const complaintPrefix =
        lang === 'hi'
          ? 'लक्षण रिपर्टरी संकेत'
          : lang === 'pa'
          ? 'ਰਿਪਰਟਰੀ ਸੰਕੇਤ'
          : 'Repertory Indication';
      const followUpText =
        lang === 'hi'
          ? `लक्षण रिपर्टरी द्वारा स्वतः अनुशंसित (${matchedLabels.length} प्रमुख लक्षण मेल)`
          : lang === 'pa'
          ? `ਲੱਛਣ ਰਿਪਰਟਰੀ ਵੱਲੋਂ ਸੁਝਾਇਆ ਗਿਆ (${matchedLabels.length} ਮੁੱਖ ਲੱਛਣ ਮੇਲ)`
          : `Auto-recommended by Symptom Repertory (${matchedLabels.length} keynotes match)`;

      const newEntry: PatientNotebookEntry = {
        id: 'rx_' + Date.now(),
        patientName,
        age,
        gender,
        primaryComplaint: `${complaintPrefix}: ${symptomsSummary}`,
        saltId: salt.id,
        potency: '6X',
        frequency: formatFrequencyForLang('TDS (3 times daily)', lang),
        dosageInstructions: formatDosageForLang(
          '4 tablets dissolved in 1/2 cup warm water before meals',
          lang
        ),
        followUpNotes: followUpText,
        consultationDate: new Date().toLocaleDateString(lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
        updatedAt: new Date().toISOString(),
        prakriti,
      };

      const updated = [newEntry, ...(Array.isArray(existing) ? existing : [])];
      await saveSecureNotebook(updated);
      setQuickAddedSaltId(salt.id);
      playChime?.();
      setTimeout(() => setQuickAddedSaltId(null), 3500);
    } catch (err) {
      console.error('Failed to quick add from repertory:', err);
    }
  };

  // Toggle selection of a symptom
  const toggleSymptom = (id: string) => {
    setSelectedSymptomIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      playChime?.();
      return next;
    });
  };

  const clearAllSymptoms = () => {
    setSelectedSymptomIds([]);
    playChime?.();
  };

  // Find category icon
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Brain':
        return <Brain className="w-4 h-4" />;
      case 'Smile':
        return <Smile className="w-4 h-4" />;
      case 'Wind':
        return <Wind className="w-4 h-4" />;
      case 'Utensils':
        return <Utensils className="w-4 h-4" />;
      case 'Activity':
        return <Activity className="w-4 h-4" />;
      case 'Feather':
      default:
        return <Feather className="w-4 h-4" />;
    }
  };

  // Local state scoring algorithm
  const rankedSalts = useMemo(() => {
    if (selectedSymptomIds.length === 0) return [];

    const scores: Record<string, { totalScore: number; matchCount: number; matchedLabels: string[] }> = {};

    TISSUE_SALTS.forEach((salt) => {
      scores[salt.id] = { totalScore: 0, matchCount: 0, matchedLabels: [] };
    });

    for (const cat of REPERTORY_CATEGORIES) {
      for (const sym of cat.symptoms) {
        if (selectedSymptomIds.includes(sym.id)) {
          for (const [saltId, weight] of Object.entries(sym.saltWeights)) {
            if (scores[saltId]) {
              scores[saltId].totalScore += weight;
              scores[saltId].matchCount += 1;
              scores[saltId].matchedLabels.push(sym.label[lang]);
            }
          }
        }
      }
    }

    // Maximum theoretical score for calculating match percentage
    const maxScore = Math.max(...Object.values(scores).map((s) => s.totalScore), 1);

    const results = Object.entries(scores)
      .map(([saltId, data]) => {
        const salt = TISSUE_SALTS.find((s) => s.id === saltId) as TissueSalt;
        const percentage = Math.min(100, Math.round((data.totalScore / maxScore) * 100));
        return {
          salt,
          totalScore: data.totalScore,
          matchCount: data.matchCount,
          percentage,
          matchedLabels: data.matchedLabels,
        };
      })
      .filter((r) => r.totalScore > 0)
      .sort((a, b) => b.totalScore - a.totalScore);

    return results;
  }, [selectedSymptomIds, lang]);

  const topSaltResult = rankedSalts[0];

  const labels = {
    en: {
      title: 'Intelligent Repertory Indicator',
      sub: 'त्वरित लक्षण संकेतक चक्र ✦ Real-Time Symptom Scoring Engine',
      selectedCount: 'Selected Symptoms',
      clearAll: 'Clear All',
      centerpieceTitle: 'Dominant Tissue Salt Centerpiece',
      matchStrength: 'Match Affinity',
      keyAffinity: 'Primary Biological Affinity',
      standardDose: 'Constitutional Prescription',
      symptomChecklist: 'Clinical Symptoms Checklist',
      runnerUps: 'Complementary Tissue Salts',
      prescribeAction: 'Prescribe in Patient Notebook',
      viewInPothi: 'Examine in Digital Pothi',
      selectPrompt: 'Select symptoms across bodily regions above to compute the highest affinity tissue remedy.',
    },
    hi: {
      title: 'त्वरित लक्षण संकेतक चक्र',
      sub: 'बहु-स्तरीय लक्षण अन्वेषक ✦ रीयल-टाइम बायोकेमिक विश्लेषक',
      selectedCount: 'चयनित लक्षण',
      clearAll: 'सभी हटाएं',
      centerpieceTitle: 'सर्वोच्च समीपी लवण (केंद्रबिंदु)',
      matchStrength: 'लक्षण समानता',
      keyAffinity: 'शारीरिक प्रभाव क्षेत्र',
      standardDose: 'संवैधानिक सेवन विधि',
      symptomChecklist: 'लक्षण सूची',
      runnerUps: 'सहयोगी ऊतक लवण',
      prescribeAction: 'दैनिकी में पर्चा लिखें',
      viewInPothi: 'डिजिटल पोथी में देखें',
      selectPrompt: 'शरीर के विभिन्न अंगों के लक्षण चुनें, जिससे सर्वाधिक उपयुक्त लवण की गणना हो सके।',
    },
    pa: {
      title: 'ਤੇਜ਼ ਲੱਛਣ ਸੰਕੇਤਕ ਚੱਕਰ',
      sub: 'ਸਰੀਰਕ ਲੱਛਣ ਫਿਲਟਰ ✦ ਰੀਅਲ-ਟਾਈਮ ਲੂਣ ਵਿਸ਼ਲੇਸ਼ਕ',
      selectedCount: 'ਚੁਣੇ ਹੋਏ ਲੱਛਣ',
      clearAll: 'ਸਭ ਹਟਾਓ',
      centerpieceTitle: 'ਮੁੱਖ ਮੇਲ ਖਾਂਦਾ ਜੈਵਿਕ ਲੂਣ',
      matchStrength: 'ਸਮਰੂਪਤਾ ਅਨੁਪਾਤ',
      keyAffinity: 'ਮੁੱਖ ਪ੍ਰਭਾਵ ਖੇਤਰ',
      standardDose: 'ਸਿਫਾਰਿਸ਼ ਕੀਤੀ ਖੁਰਾਕ',
      symptomChecklist: 'ਲੱਛਣ ਸੂਚੀ',
      runnerUps: 'ਹੋਰ ਸਹਾਇਕ ਲੂਣ',
      prescribeAction: 'ਡਾਇਰੀ ਚ ਦਰਜ ਕਰੋ',
      viewInPothi: 'ਪੋਥੀ ਚ ਖੋਲ੍ਹੋ',
      selectPrompt: 'ਉੱਪਰ ਦਿੱਤੇ ਅੰਗਾਂ ਚੋਂ ਲੱਛਣ ਚੁਣੋ ਤਾਂ ਜੋ ਸਭ ਤੋਂ ਢੁੱਕਵਾਂ ਲੂਣ ਲੱਭਿਆ ਜਾ ਸਕੇ।',
    },
  }[lang];

  return (
    <div className="w-full pb-16 space-y-4">
      {/* Header and Summary Badge */}
      <div className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <div className="flex items-center gap-2.5">
              <img
                src="/images/biochemic-lotus-mortar-3d.png"
                alt="Biochemic Remedy Finder"
                className="w-11 h-11 rounded-full border border-amber-500/45 bg-transparent object-contain shrink-0 drop-shadow-xs"
              />
              <h2 className="text-base sm:text-lg font-black font-serif text-[var(--text-main)]">
                {labels.title}
              </h2>
            </div>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              {labels.sub}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-800 dark:text-amber-200 border border-amber-500/30">
              {labels.selectedCount}: {selectedSymptomIds.length}
            </span>
            {selectedSymptomIds.length > 0 && (
              <button
                onClick={clearAllSymptoms}
                className="px-2.5 py-1 rounded-full text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/40 border border-rose-300 flex items-center gap-1 cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{labels.clearAll}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Universal Symptom Search & Selected Symptoms Tray */}
      <div className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-2.5">
        {/* Real-time Universal Symptom Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder={
              lang === 'hi'
                ? 'सभी शारीरिक प्रणालियों के लक्षण खोजें (जैसे बुखार, सिरदर्द, ऐंठन, अपच)...'
                : lang === 'pa'
                ? 'ਸਾਰੇ ਅੰਗਾਂ ਦੇ ਲੱਛਣ ਖੋਜੋ (ਜਿਵੇਂ ਬੁਖਾਰ, ਸਿਰਦਰਦ, ਐਸਿਡਿਟੀ)...'
                : 'Search symptoms across all bodily systems (e.g. fever, cramp, headache, acidity)...'
            }
            className="w-full pl-9 pr-8 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] placeholder-[var(--text-muted)]/70 focus:outline-hidden focus:ring-1 focus:ring-amber-500"
          />
          {searchFilter && (
            <button
              onClick={() => setSearchFilter('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>

        {/* Selected Symptoms Interactive Chips */}
        {selectedSymptomIds.length > 0 && (
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
              <span className="font-semibold text-amber-800 dark:text-amber-300">
                {lang === 'hi' ? 'सक्रिय चयनित लक्षण (टैप करके हटाएं):' : lang === 'pa' ? 'ਚੁਣੇ ਹੋਏ ਲੱਛਣ:' : 'Active Selected Keynotes (Tap to remove):'}
              </span>
              <button
                onClick={clearAllSymptoms}
                className="text-[10px] text-rose-600 hover:underline font-bold cursor-pointer"
              >
                {labels.clearAll}
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selectedSymptomIds.map((id) => {
                let symLabel = id;
                for (const cat of REPERTORY_CATEGORIES) {
                  const found = cat.symptoms.find((s) => s.id === id);
                  if (found) {
                    symLabel = found.label[lang];
                    break;
                  }
                }
                return (
                  <span
                    key={id}
                    onClick={() => toggleSymptom(id)}
                    className="inline-flex items-center gap-1 px-2.5 py-0.8 text-[11px] font-medium rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-900 dark:text-amber-200 hover:bg-amber-500/25 cursor-pointer transition-all active:scale-95"
                    title="Click to remove"
                  >
                    <span>{symLabel}</span>
                    <X className="w-3 h-3 text-amber-700 dark:text-amber-300" />
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Bodily Regions Navigation Tabs (Visible when not actively searching) */}
      {!searchFilter.trim() && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1.5 custom-scrollbar px-0.5">
          {REPERTORY_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            const selectedInCat = cat.symptoms.filter((s) => selectedSymptomIds.includes(s.id)).length;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  playChime?.();
                }}
                className={`shrink-0 px-3 py-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-2 cursor-pointer ${
                  isSelected
                    ? 'bg-teal-800 text-white border-teal-800 shadow-sm scale-102 ring-1 ring-teal-400'
                    : 'bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-color)] hover:border-teal-600'
                }`}
              >
                <span className={isSelected ? 'text-amber-300' : 'text-teal-600'}>
                  {getCategoryIcon(cat.iconName)}
                </span>
                <span>{cat.name[lang]}</span>
                {selectedInCat > 0 && (
                  <span className="w-4 h-4 rounded-full bg-amber-400 text-teal-950 text-[10px] font-black flex items-center justify-center">
                    {selectedInCat}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Symptoms Checklist Panel */}
      <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[var(--border-color)]">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-amber-600" />
            <span>
              {searchFilter.trim()
                ? `${labels.symptomChecklist} (Search Filter)`
                : labels.symptomChecklist}
            </span>
          </h3>
          <span className="text-[11px] text-[var(--text-muted)]">
            Tap to toggle matching symptoms
          </span>
        </div>

        {/* Symptoms Grid: Filtered by search OR by activeCategory */}
        {(() => {
          let visibleSymptoms: Array<{ id: string; label: Record<Language, string>; catName: Record<Language, string> }> = [];

          if (searchFilter.trim()) {
            const query = searchFilter.toLowerCase().trim();
            for (const cat of REPERTORY_CATEGORIES) {
              for (const sym of cat.symptoms) {
                if (
                  sym.label.en.toLowerCase().includes(query) ||
                  sym.label.hi.toLowerCase().includes(query) ||
                  sym.label.pa.toLowerCase().includes(query)
                ) {
                  visibleSymptoms.push({
                    id: sym.id,
                    label: sym.label,
                    catName: cat.name,
                  });
                }
              }
            }
          } else {
            const currentCat = REPERTORY_CATEGORIES.find((c) => c.id === activeCategory);
            if (currentCat) {
              visibleSymptoms = currentCat.symptoms.map((s) => ({
                id: s.id,
                label: s.label,
                catName: currentCat.name,
              }));
            }
          }

          if (visibleSymptoms.length === 0) {
            return (
              <p className="text-xs text-[var(--text-muted)] py-4 text-center italic">
                {lang === 'hi'
                  ? 'कोई मिलता-जुलता लक्षण नहीं मिला। अन्य शब्द खोजें।'
                  : 'No matching symptoms found. Try another search term.'}
              </p>
            );
          }

          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {visibleSymptoms.map((symptom) => {
                const isChecked = selectedSymptomIds.includes(symptom.id);
                return (
                  <button
                    key={symptom.id}
                    onClick={() => toggleSymptom(symptom.id)}
                    className={`p-3 rounded-xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${
                      isChecked
                        ? 'bg-amber-500/10 border-amber-500 shadow-xs ring-1 ring-amber-400'
                        : 'bg-[var(--bg-card-sub)] border-[var(--border-color)] hover:border-amber-300'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {isChecked ? (
                        <CheckCircle2 className="w-4 h-4 text-amber-600" />
                      ) : (
                        <Circle className="w-4 h-4 text-[var(--text-muted)]" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className={`text-xs leading-relaxed ${isChecked ? 'font-bold text-[var(--text-main)]' : 'text-[var(--text-main)]'}`}>
                        {symptom.label[lang]}
                      </p>
                      {searchFilter.trim() && (
                        <span className="inline-block mt-1 text-[9px] font-bold text-teal-700 bg-teal-50 dark:bg-teal-950/40 px-1.5 py-0.2 rounded border border-teal-200">
                          {symptom.catName[lang]}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          );
        })()}
      </div>

      {/* REACTIVE SCORING CENTERPIECE ENGINE */}
      {topSaltResult ? (
        <div className="space-y-4">
          {/* Top Dominant Salt Centerpiece Card */}
          <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-br from-amber-500/15 via-[var(--bg-card)] to-amber-700/10 border-2 border-amber-500/40 shadow-md relative overflow-hidden">
            <div className="flex items-center justify-between pb-3 border-b border-amber-500/20">
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-600" />
                <span className="text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-200">
                  {labels.centerpieceTitle}
                </span>
              </div>
              <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-amber-600 text-white font-mono font-bold text-xs shadow-xs">
                <span>{topSaltResult.percentage}% Match</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              {/* Salt SVG Graphic */}
              <div className="md:col-span-4 flex flex-col items-center text-center">
                <div className="w-28 h-28 rounded-2xl p-1.5 bg-white shadow-sm border border-amber-300/40 relative">
                  <img
                    src={topSaltResult.salt.svgPath}
                    alt={topSaltResult.salt.latinName}
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute -bottom-2 bg-amber-700 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                    #{topSaltResult.salt.number}
                  </div>
                </div>
                <h3 className="mt-3 text-base font-black font-serif text-[var(--text-main)]">
                  {topSaltResult.salt.latinName}
                </h3>
                <span className="text-xs font-mono font-bold text-amber-700 dark:text-amber-300">
                  {topSaltResult.salt.chemicalFormula}
                </span>
                <p className="text-xs text-[var(--text-muted)] font-medium mt-0.5">
                  {topSaltResult.salt.commonName[lang]}
                </p>
              </div>

              {/* Salt Clinical Guidance Details */}
              <div className="md:col-span-8 space-y-2.5">
                <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]">
                  <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase">
                    {labels.keyAffinity}
                  </span>
                  <p className="text-xs text-[var(--text-main)] mt-0.5 leading-relaxed">
                    {topSaltResult.salt.physiologicalAffinity[lang]}
                  </p>
                </div>

                <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]">
                  <span className="text-[10px] font-bold text-amber-800 dark:text-amber-300 uppercase">
                    {labels.standardDose}
                  </span>
                  <p className="text-xs font-semibold text-[var(--text-main)] mt-0.5">
                    {topSaltResult.salt.constitutionalDosageGuide.potency6X[lang]}
                  </p>
                </div>

                {/* Matched symptoms count */}
                <div className="text-xs text-[var(--text-muted)]">
                  <span>Matches </span>
                  <strong className="text-[var(--text-main)]">{topSaltResult.matchCount}</strong>
                  <span> active clinical keynotes in this case profile.</span>
                </div>

                {/* Actions: Quick Add + Full Consultation Form + Pothi */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {/* Direct 1-Click Quick Add to Patient Notebook */}
                  <button
                    onClick={() => handleQuickAddPrescription(topSaltResult.salt, topSaltResult.matchedLabels)}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-600 hover:bg-amber-700 text-white shadow-xs flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
                  >
                    {quickAddedSaltId === topSaltResult.salt.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-white" />
                        <span>
                          {lang === 'hi'
                            ? '✓ पर्चे में दर्ज हुआ!'
                            : lang === 'pa'
                            ? '✓ ਪਰਚੇ ਵਿੱਚ ਦਰਜ ਹੋਇਆ!'
                            : '✓ Added to Rx Book!'}
                        </span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-3.5 h-3.5 text-amber-200" />
                        <span>
                          {lang === 'hi'
                            ? '⚡ सीधे पर्चे में जोड़ें'
                            : lang === 'pa'
                            ? '⚡ ਸਿੱਧੇ ਪਰਚੇ ਵਿੱਚ ਜੋੜੋ'
                            : '⚡ Quick Add to Rx Book'}
                        </span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => onNavigateVault('notebook', topSaltResult.salt.id)}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-teal-800 hover:bg-teal-900 text-white shadow-xs flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <span>{labels.prescribeAction}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onNavigateVault('pothi', topSaltResult.salt.id)}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[var(--bg-card)] text-[var(--text-main)] border border-[var(--border-color)] hover:border-amber-400 flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <span>{labels.viewInPothi}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Runner-up salts in hierarchy */}
          {rankedSalts.length > 1 && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] px-1">
                {labels.runnerUps}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {rankedSalts.slice(1, 4).map((item) => (
                  <div
                    key={item.salt.id}
                    className="p-3 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg p-0.5 bg-amber-500/10 border border-amber-500/20 shrink-0">
                          <img
                            src={item.salt.svgPath}
                            alt={item.salt.latinName}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div>
                          <div className="flex items-center gap-1">
                            <span className="text-[10px] font-mono font-bold text-amber-700">
                              #{item.salt.number}
                            </span>
                            <span className="text-[10px] font-mono text-[var(--text-muted)]">
                              {item.salt.chemicalFormula}
                            </span>
                          </div>
                          <h5 className="text-xs font-bold text-[var(--text-main)] truncate max-w-[110px]">
                            {item.salt.latinName}
                          </h5>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold text-amber-700 dark:text-amber-400">
                        {item.percentage}%
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 pt-1 border-t border-[var(--border-color)]">
                      <button
                        onClick={() => handleQuickAddPrescription(item.salt, item.matchedLabels)}
                        className="flex-1 py-1 px-1.5 rounded-lg text-[10.5px] font-bold bg-amber-500/10 hover:bg-amber-500/20 text-amber-800 dark:text-amber-200 border border-amber-500/20 flex items-center justify-center gap-1 cursor-pointer transition-colors"
                      >
                        {quickAddedSaltId === item.salt.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3 h-3" />
                            <span>Add Rx</span>
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => onNavigateVault('notebook', item.salt.id)}
                        className="py-1 px-2 rounded-lg text-[10.5px] font-bold bg-[var(--bg-card-sub)] hover:bg-teal-50 dark:hover:bg-teal-950/40 text-teal-800 dark:text-teal-300 border border-[var(--border-color)] cursor-pointer transition-colors"
                      >
                        Detail
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="p-8 rounded-3xl bg-[var(--bg-card)] border border-dashed border-[var(--border-color)] text-center text-xs text-[var(--text-muted)]">
          <Sparkles className="w-6 h-6 mx-auto text-amber-500 mb-2 opacity-60" />
          <p className="max-w-xs mx-auto leading-relaxed">{labels.selectPrompt}</p>
        </div>
      )}
    </div>
  );
};
