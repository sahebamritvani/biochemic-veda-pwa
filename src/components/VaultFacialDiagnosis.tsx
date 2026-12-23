import React, { useState } from 'react';
import {
  Sparkles,
  ChevronRight,
  Zap,
  Check,
  Search,
  BookOpen,
  Info,
  Layers,
} from 'lucide-react';
import { FacialSign, Language, PatientNotebookEntry, VaultTab } from '../types';
import { FACIAL_SIGNS } from '../data/facialSignsData';
import { TISSUE_SALTS } from '../data/saltsData';
import { getMergedFacialSigns } from '../utils/adminOverrides';
import { loadSecureNotebook, saveSecureNotebook } from '../utils/crypto';
import {
  formatDosageForLang,
  formatFrequencyForLang,
  resolvePatientDemographics,
} from '../utils/caseRecordFormatting';
import { FacePhotoAnalyzer } from './FacePhotoAnalyzer';
import { TongueDiagnosisStudio } from './TongueDiagnosisStudio';
import { SkinDiagnosisStudio } from './SkinDiagnosisStudio';
import { LabReportAnalyzer } from './LabReportAnalyzer';
import { FileText, ScanFace, ChevronDown, ChevronUp, Hand } from 'lucide-react';
import { FACE_DIAGNOSIS_DAILY_ZONES, CLINICAL_SUMMARY_12 } from '../data/tenOriginAndChartsData';

interface VaultFacialDiagnosisProps {
  lang: Language;
  onNavigateVault: (tab: VaultTab, preselectedSaltId?: string) => void;
  onOpenAssistantWithContext?: (promptText: string) => void;
  initialStudio?: 'face' | 'tongue' | 'skin' | 'lab';
  playChime?: () => void;
}

export const VaultFacialDiagnosis: React.FC<VaultFacialDiagnosisProps> = ({
  lang,
  onNavigateVault,
  onOpenAssistantWithContext,
  initialStudio,
  playChime,
}) => {
  const [activeStudio, setActiveStudio] = useState<'face' | 'tongue' | 'skin' | 'lab'>(initialStudio || 'face');

  React.useEffect(() => {
    if (initialStudio) {
      setActiveStudio(initialStudio);
    }
  }, [initialStudio]);
  const [activeZone, setActiveZone] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickAddedSignId, setQuickAddedSignId] = useState<string | null>(null);
  const [showQuickFaceTable, setShowQuickFaceTable] = useState<boolean>(false);
  const allFacialSigns = getMergedFacialSigns();

  const zones = [
    { id: 'all', icon: '👤', label: { en: 'All Zones', hi: 'समस्त मुखमंडल', pa: 'ਸਾਰਾ ਚਿਹਰਾ' } },
    { id: 'forehead', icon: '📐', label: { en: 'Forehead & Brow', hi: 'माथा व भृकुटि', pa: 'ਮੱਥਾ ਤੇ ਭਰਵੱਟੇ' } },
    { id: 'eyes', icon: '👁️', label: { en: 'Eyes & Eyelids', hi: 'नेत्र व पलकें', pa: 'ਅੱਖਾਂ ਤੇ ਪਲਕਾਂ' } },
    { id: 'cheeks', icon: '🌸', label: { en: 'Cheeks', hi: 'गाल व कपोल', pa: 'ਗੱਲ੍ਹਾਂ' } },
    { id: 'nose', icon: '👃', label: { en: 'Nose & Wings', hi: 'नाक व नासापुट', pa: 'ਨੱਕ ਤੇ ਨਾਸਾਂ' } },
    { id: 'lips_mouth', icon: '👄', label: { en: 'Lips & Mouth', hi: 'होंठ व मुख', pa: 'ਬੁੱਲ੍ਹ ਤੇ ਮੂੰਹ' } },
    { id: 'complexion_skin', icon: '✨', label: { en: 'Complexion & Skin', hi: 'मुख-कांति व त्वचा', pa: 'ਚਿਹਰੇ ਦਾ ਰੰਗ' } },
  ];

  const filteredSigns = (allFacialSigns.length ? allFacialSigns : FACIAL_SIGNS).filter((fs) => {
    if (activeZone !== 'all' && fs.zone !== activeZone) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      fs.signName.en.toLowerCase().includes(q) ||
      fs.signName.hi.toLowerCase().includes(q) ||
      fs.signName.pa.toLowerCase().includes(q) ||
      fs.visualDescription[lang].toLowerCase().includes(q) ||
      fs.saltDeficiencyId.toLowerCase().includes(q)
    );
  });

  const handleQuickAddPrescription = async (sign: FacialSign) => {
    try {
      const { patientName, age: patientAge, gender: patientGender, prakriti: patientPrakriti } =
        resolvePatientDemographics(lang);

      const complaintPrefix =
        lang === 'hi'
          ? 'मुखाकृति संकेत'
          : lang === 'pa'
          ? 'ਚਿਹਰਾ ਸੰਕੇਤ'
          : 'Facial Diagnosis Sign';
      const indicatorPrefix =
        lang === 'hi'
          ? 'मुखाकृति संकेत'
          : lang === 'pa'
          ? 'ਚਿਹਰਾ ਸੰਕੇਤ'
          : 'Facial Indicator';
      const appearancePrefix =
        lang === 'hi'
          ? 'बाह्य स्वरूप'
          : lang === 'pa'
          ? 'ਬਾਹਰੀ ਦਿੱਖ'
          : 'Visual appearance';

      const newEntry: PatientNotebookEntry = {
        id: 'facial_case_' + Date.now(),
        patientName,
        age: patientAge,
        gender: patientGender,
        primaryComplaint: `${complaintPrefix}: ${sign.signName[lang]} (${sign.zoneLabel[lang]})`,
        saltId: sign.saltDeficiencyId,
        potency: '6X',
        frequency: formatFrequencyForLang('TDS (3 times daily)', lang),
        dosageInstructions: formatDosageForLang(
          '4 tablets dissolved in lukewarm water before meals',
          lang
        ),
        followUpNotes: `${indicatorPrefix}: ${sign.signName[lang]}. ${appearancePrefix}: ${sign.visualDescription[lang]}`,
        consultationDate: new Date().toLocaleDateString(lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
        updatedAt: new Date().toISOString(),
        prakriti: patientPrakriti,
        customClinicalNotes: sign.clinicalPathology[lang],
      };

      const existing = (await loadSecureNotebook()) || [];
      const updated = [newEntry, ...existing];
      await saveSecureNotebook(updated);

      setQuickAddedSignId(sign.id);
      playChime?.();
      setTimeout(() => setQuickAddedSignId(null), 3000);
    } catch (err) {
      console.warn('Quick add error:', err);
    }
  };

  const labels = {
    en: {
      vaultTitle: 'Advanced Facial Diagnosis Engine (मुखाकृति विज्ञान)',
      vaultSub: 'Facies Biochemic Diagnostic Guide ✦ Kurt Hickethier & Dr. Schüssler Classical Pointers',
      searchPlaceholder: 'Search facial sign, feature, wrinkle, or salt (e.g. Snail track, Forehead)...',
      visualPointer: 'Visual Diagnostic Appearance:',
      saltDeficiency: 'Primary Tissue Salt Deficiency:',
      pathology: 'Cellular Histological Mechanism:',
      restoration: 'Restorative Biochemic Protocol:',
      quickAdd: '⚡ Prescribe Deficiency Remedy',
      quickAdded: '✓ Added to Rx Book!',
      examineInPothi: 'Examine Salt in Pothi',
      methodologyNote: 'Methodology: According to classical biochemic facies diagnosis, cellular mineral deficits manifest in subdermal elasticity, skin transparency, lip fissures, and thermal flush points before physical pathology sets in.',
    },
    hi: {
      vaultTitle: 'मुखाकृति विज्ञान (Advanced Facial Diagnosis)',
      vaultSub: 'चेहरे के लक्षणों से १२ लवणों की कमी की प्रामाणिक पहचान ✦ कर्ट हिकेथियर व डॉ. शूस्लर पद्धति',
      searchPlaceholder: 'चेहरे का लक्षण, झुर्रियां, रंगत या लवण (जैसे माथा, होंठ) खोजें...',
      visualPointer: 'प्रत्यक्ष बाह्य दृश्य लक्षण (Visual Sign):',
      saltDeficiency: 'शरीर में इस मुख्य जैविक लवण की कमी:',
      pathology: 'कोशिकीय विकृति व आंतरिक कारण:',
      restoration: 'पुनर्स्थापक लवण चिकित्सा विधान:',
      quickAdd: '⚡ दैनिकी पर्चे में दर्ज करें',
      quickAdded: '✓ पर्चे में दर्ज हुआ!',
      examineInPothi: 'पोथी में लवण देखें',
      methodologyNote: 'सिद्धांत: बायोकेमिक मुखाकृति विज्ञान अनुसार शरीर में किसी भी लवण की कमी होने पर त्वचा की लोच, झुर्रियों के स्वरूप, होंठों के कटाव व आंखों के रंग में तुरंत सूक्ष्म परिवर्तन दिखाई देने लगते हैं।',
    },
    pa: {
      vaultTitle: 'ਮੁਖਾਕ੍ਰਿਤੀ ਵਿਗਿਆਨ (Facial Diagnosis)',
      vaultSub: 'ਚਿਹਰੇ ਦੇ ਨਿਸ਼ਾਨਾਂ ਤੋਂ ੧੨ ਲੂਣਾਂ ਦੀ ਘਾਟ ਦੀ ਪਛਾਣ ✦ ਡਾ. ਸ਼ੂਸਲਰ ਤੇ ਹਿਕੀਥੀਅਰ ਵਿਧੀ',
      searchPlaceholder: 'ਚਿਹਰੇ ਦੇ ਲੱਛਣ, ਝੁਰੜੀਆਂ ਜਾਂ ਲੂਣ ਖੋਜੋ...',
      visualPointer: 'ਚਿਹਰੇ ਤੇ ਦਿਸਣ ਵਾਲਾ ਨਿਸ਼ਾਨ:',
      saltDeficiency: 'ਮੁੱਖ ਜੈਵਿਕ ਲੂਣ ਦੀ ਘਾਟ:',
      pathology: 'ਅੰਦਰੂਨੀ ਸਰੀਰਕ ਕਾਰਨ:',
      restoration: 'ਇਲਾਜ ਤੇ ਖੁਰਾਕ ਵਿਧੀ:',
      quickAdd: '⚡ ਪਰਚੇ ਚ ਸ਼ਾਮਲ ਕਰੋ',
      quickAdded: '✓ ਪਰਚੇ ਚ ਦਰਜ ਹੋ ਗਿਆ!',
      examineInPothi: 'ਪੋਥੀ ਚ ਲੂਣ ਦੇਖੋ',
      methodologyNote: 'ਸਿਧਾਂਤ: ਬਾਇਓਕੈਮਿਕ ਵਿਗਿਆਨ ਅਨੁਸਾਰ ਸੈੱਲਾਂ ਚ ਖਣਿਜਾਂ ਦੀ ਕਮੀ ਚਿਹਰੇ ਦੀ ਚਮੜੀ, ਬੁੱਲ੍ਹਾਂ ਤੇ ਅੱਖਾਂ ਦੇ ਰੰਗ ਤੋਂ ਸਪੱਸ਼ਟ ਪਛਾਣੀ ਜਾ ਸਕਦੀ ਹੈ।',
    },
  }[lang];

  return (
    <div className="w-full pb-16 space-y-4">
      {/* Studio Switcher: Face | Tongue | Skin & Body Part | Lab Report */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]">
        <button
          type="button"
          onClick={() => {
            setActiveStudio('face');
            playChime?.();
          }}
          className={`min-h-[44px] px-2 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            activeStudio === 'face'
              ? 'bg-[var(--accent-primary)] text-white'
              : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
          }`}
        >
          <ScanFace className="w-4 h-4 shrink-0" />
          <span className="truncate">
            {lang === 'hi' ? 'मुखाकृति' : lang === 'pa' ? 'ਚਿਹਰਾ' : 'Face Photo'}
          </span>
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveStudio('tongue');
            playChime?.();
          }}
          className={`min-h-[44px] px-2 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            activeStudio === 'tongue'
              ? 'bg-[var(--accent-primary)] text-white'
              : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
          }`}
        >
          <Sparkles className="w-4 h-4 shrink-0" />
          <span className="truncate">
            {lang === 'hi' ? 'जिह्वा परीक्षण' : lang === 'pa' ? 'ਜੀਭ ਜਾਂਚ' : 'Tongue'}
          </span>
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveStudio('skin');
            playChime?.();
          }}
          className={`min-h-[44px] px-2 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            activeStudio === 'skin'
              ? 'bg-[var(--accent-primary)] text-white'
              : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
          }`}
        >
          <Hand className="w-4 h-4 shrink-0" />
          <span className="truncate">
            {lang === 'hi' ? 'त्वचा एवं अंग परीक्षण' : lang === 'pa' ? 'ਚਮੜੀ ਅਤੇ ਅੰਗ ਜਾਂਚ' : 'Skin & Body Part'}
          </span>
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveStudio('lab');
            playChime?.();
          }}
          className={`min-h-[44px] px-2 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            activeStudio === 'lab'
              ? 'bg-[var(--accent-primary)] text-white'
              : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
          }`}
        >
          <FileText className="w-4 h-4 shrink-0" />
          <span className="truncate">
            {lang === 'hi' ? 'लैब रिपोर्ट' : lang === 'pa' ? 'ਲੈਬ ਰਿਪੋਰਟ' : 'Lab Report'}
          </span>
        </button>
      </div>

      {activeStudio === 'tongue' && (
        <TongueDiagnosisStudio
          lang={lang}
          onNavigateVault={onNavigateVault}
          onOpenAssistantWithContext={onOpenAssistantWithContext}
          playChime={playChime}
        />
      )}

      {activeStudio === 'skin' && (
        <SkinDiagnosisStudio
          lang={lang}
          onNavigateVault={onNavigateVault}
          onOpenAssistantWithContext={onOpenAssistantWithContext}
          playChime={playChime}
        />
      )}

      {activeStudio === 'lab' && (
        <LabReportAnalyzer
          lang={lang}
          onNavigateVault={onNavigateVault}
          playChime={playChime}
        />
      )}

      {activeStudio === 'face' && (
        <>
          {/* Offline-First Face Photo Analysis Studio */}
          <FacePhotoAnalyzer
            lang={lang}
            onNavigateVault={onNavigateVault}
            onOpenAssistantWithContext={onOpenAssistantWithContext}
            playChime={playChime}
          />

          {/* Top Banner and Vault Headline */}
      <div className="p-3.5 sm:p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-xl bg-amber-500/10 text-amber-700 text-base">🔍</span>
              <h2 className="text-base sm:text-lg font-black font-serif text-[var(--text-main)]">
                {labels.vaultTitle}
              </h2>
            </div>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              {labels.vaultSub}
            </p>
          </div>

          <span className="self-start sm:self-auto px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/25">
            {FACIAL_SIGNS.length} Diagnostic Indicators
          </span>
        </div>

        {/* Search Bar */}
        <div className="mt-3 relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={labels.searchPlaceholder}
            className="w-full pl-9 pr-8 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] placeholder-[var(--text-muted)]/70 focus:outline-hidden focus:ring-1 focus:ring-amber-500"
          />
        </div>

        {/* Interactive Facial Zone Selector Bar */}
        <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {zones.map((zone) => (
            <button
              key={zone.id}
              onClick={() => {
                setActiveZone(zone.id);
                playChime?.();
              }}
              className={`px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap cursor-pointer transition-all flex items-center gap-1.5 ${
                activeZone === zone.id
                  ? 'bg-gradient-to-r from-amber-700 to-amber-800 text-white shadow-xs font-bold'
                  : 'bg-[var(--bg-card-sub)] text-[var(--text-muted)] hover:text-[var(--text-main)] border border-[var(--border-color)]'
              }`}
            >
              <span>{zone.icon}</span>
              <span>{zone.label[lang]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Methodology Advisory Card */}
      <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-[var(--text-muted)] flex items-start gap-2">
        <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed text-[11px]">
          {labels.methodologyNote}
        </p>
      </div>

      {/* Facial Signs Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filteredSigns.map((fs) => {
          const salt = TISSUE_SALTS.find((s) => s.id === fs.saltDeficiencyId);
          return (
            <div
              key={fs.id}
              className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs hover:border-amber-400 transition-all flex flex-col justify-between space-y-3"
            >
              {/* Header: Zone Badge + Sign Name */}
              <div className="space-y-1.5 border-b border-[var(--border-color)] pb-2.5">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-bold bg-amber-500/15 text-amber-800 dark:text-amber-300">
                    {fs.iconSymbol} {fs.zoneLabel[lang]}
                  </span>
                  {salt && (
                    <span className="text-[10px] font-mono text-[var(--text-muted)]">
                      Salt #{salt.number}
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-bold font-serif text-[var(--text-main)] leading-snug">
                  {fs.signName[lang]}
                </h3>
              </div>

              {/* Visual Pointer */}
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-[var(--text-muted)] tracking-wider">
                  {labels.visualPointer}
                </span>
                <p className="text-xs text-[var(--text-main)] leading-relaxed bg-[var(--bg-card-sub)] p-2.5 rounded-xl border border-[var(--border-color)]">
                  {fs.visualDescription[lang]}
                </p>
              </div>

              {/* Salt Deficiency Indicator */}
              <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] uppercase font-bold text-amber-800 dark:text-amber-300 block">
                    {labels.saltDeficiency}
                  </span>
                  <span className="text-xs font-black font-serif text-amber-950 dark:text-amber-100">
                    {salt ? `${salt.latinName} (${salt.chemicalFormula})` : fs.saltDeficiencyId}
                  </span>
                </div>
                {salt && (
                  <button
                    onClick={() => onNavigateVault('pothi', salt.id)}
                    className="p-1 rounded-lg hover:bg-amber-500/20 text-amber-800 dark:text-amber-300 cursor-pointer"
                    title="View in Pothi"
                  >
                    <BookOpen className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Pathology & Restoration */}
              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[var(--text-muted)] tracking-wider block">
                    {labels.pathology}
                  </span>
                  <p className="text-[11px] text-[var(--text-main)] mt-0.5 leading-relaxed">
                    {fs.clinicalPathology[lang]}
                  </p>
                </div>

                <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-900 dark:text-emerald-200">
                  <span className="font-bold">{labels.restoration} </span>
                  <span>{fs.restorationTip[lang]}</span>
                </div>
              </div>

              {/* Action Bar */}
              <div className="pt-2 border-t border-[var(--border-color)] flex items-center justify-between gap-2">
                <button
                  onClick={() => handleQuickAddPrescription(fs)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs active:scale-95 ${
                    quickAddedSignId === fs.id
                      ? 'bg-emerald-700 text-white'
                      : 'bg-amber-500/15 text-amber-800 dark:text-amber-200 hover:bg-amber-500/25 border border-amber-500/30'
                  }`}
                >
                  {quickAddedSignId === fs.id ? (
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

                {salt && (
                  <button
                    onClick={() => onNavigateVault('pothi', salt.id)}
                    className="px-2.5 py-1 text-xs font-bold text-amber-800 dark:text-amber-300 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>{labels.examineInPothi}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Daily 6-Zone Face Check & 12-Salt Quick Face Reference Table */}
      <div className="mt-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] overflow-hidden">
        <button
          type="button"
          onClick={() => setShowQuickFaceTable((v) => !v)}
          className="w-full min-h-[46px] px-4 py-2.5 flex items-center justify-between text-xs font-bold text-[var(--text-main)] hover:bg-amber-500/5 cursor-pointer"
        >
          <span>
            {lang === 'hi'
              ? 'दैनिक 6-क्षेत्र चेहरा जांच व 12-लवण त्वरित तालिका'
              : lang === 'pa'
              ? 'ਰੋਜ਼ਾਨਾ 6-ਖੇਤਰ ਚਿਹਰਾ ਜਾਂਚ ਤੇ 12-ਲੂਣ ਤੁਰੰਤ ਸਾਰਣੀ'
              : 'Daily 6-Zone Face Check & 12-Salt Quick Reference Table'}
          </span>
          {showQuickFaceTable ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showQuickFaceTable && (
          <div className="p-3.5 pt-1 space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {FACE_DIAGNOSIS_DAILY_ZONES.map((z, i) => (
                <div
                  key={i}
                  className="p-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[10.5px]"
                >
                  <div className="font-bold text-amber-800 dark:text-amber-300">{z.zone[lang]}</div>
                  <div className="text-[var(--text-muted)]">{z.check[lang]}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[10.5px]">
              {Object.values(CLINICAL_SUMMARY_12)
                .sort((a, b) => a.number - b.number)
                .map((row) => {
                  const s = TISSUE_SALTS.find((x) => x.id === row.saltId);
                  return (
                    <button
                      key={row.saltId}
                      type="button"
                      onClick={() => onNavigateVault('pothi', row.saltId)}
                      className="flex items-start justify-between gap-2 p-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 text-left cursor-pointer"
                    >
                      <div className="min-w-0">
                        <span className="font-bold text-[var(--text-main)]">
                          {row.number}. {s?.latinName || row.saltId}
                        </span>
                        <p className="text-[10px] text-[var(--text-muted)] leading-snug">
                          {row.faceQuickSigns[lang]}
                        </p>
                      </div>
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0 mt-1"
                        style={{ backgroundColor: row.colorCodeHex }}
                      />
                    </button>
                  );
                })}
            </div>
          </div>
        )}
      </div>
        </>
      )}
    </div>
  );
};
