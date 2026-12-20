import React, { useState, useRef, useEffect } from 'react';
import {
  FileText,
  Upload,
  Sparkles,
  WifiOff,
  Loader2,
  AlertTriangle,
  Volume2,
  VolumeX,
  BookmarkPlus,
  Check,
  BookOpen,
  Layers,
  Trash2,
} from 'lucide-react';
import { Language, PatientNotebookEntry, VaultTab } from '../types';
import {
  LabReportAnalysisResult,
  parseLabReportTextOffline,
} from '../utils/offlineLabReportParser';
import { TISSUE_SALTS } from '../data/saltsData';
import { BIO_COMBINATIONS } from '../data/bioCombinationsData';
import { loadSecureNotebook, saveSecureNotebook } from '../utils/crypto';
import { EmergencySafetyBanner } from './EmergencySafetyBanner';
import { SaltImage } from './SaltImage';
import { speakText, stopTts } from '../utils/speechTts';

interface LabReportAnalyzerProps {
  lang: Language;
  onNavigateVault: (tab: VaultTab, preselectedSaltId?: string) => void;
  playChime?: () => void;
}

export const LabReportAnalyzer: React.FC<LabReportAnalyzerProps> = ({
  lang,
  onNavigateVault,
  playChime,
}) => {
  const [reportText, setReportText] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [uploadedDataUrl, setUploadedDataUrl] = useState<string | null>(null);
  const [result, setResult] = useState<LabReportAnalysisResult | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      stopTts();
    };
  }, []);

  const t = {
    en: {
      heading: 'Lab Report & Prescription Analyzer',
      sub: 'Offline biomarker parser + optional online AI scan for photos/PDFs · Educational support only',
      pasteLabel: 'Paste lab report values or doctor prescription notes',
      pastePlaceholder:
        'Example: Hemoglobin 10.4 g/dL, WBC 8500, Platelets 220000, Fasting Blood Sugar 124, HbA1c 6.2, Uric Acid 7.9, Vitamin D 19, Vitamin B12 185, TSH 5.8, Total Cholesterol 218',
      analyzeOfflineBtn: 'Analyze Offline',
      uploadBtn: 'Upload Photo / PDF',
      aiScanBtn: 'Enhanced AI Scan (Photo / PDF / Text)',
      aiLoading: 'Analyzing report with optional AI...',
      clearBtn: 'Clear',
      sampleBtn: 'Try Sample Text',
      findingsTitle: 'Biomarker Breakdown',
      normal: 'Normal',
      low: 'Low',
      high: 'High',
      refLabel: 'Ref:',
      saltsTitle: 'Supportive Tissue Salts (Educational)',
      bcsTitle: 'Supportive Bio-Combinations',
      viewPothi: 'Open in Pothi',
      saveJournal: 'Save Summary to Journal',
      saved: 'Saved to Journal',
      redFlagAlert:
        'Critical lab value detected! Please contact your physician or visit a hospital promptly—do not rely on supportive wellness aids.',
      invalidFile: 'Please select a JPG, PNG, WebP image or PDF under 4 MB.',
      aiUnavailable: 'Optional online AI scan is unavailable right now. You can paste values above and click Analyze Offline.',
    },
    hi: {
      heading: 'मेडिकल रिपोर्ट व प्रिस्क्रिप्शन विश्लेषक',
      sub: '100% ऑफलाइन बायोमार्कर जांच + फोटो/PDF हेतु वैकल्पिक ऑनलाइन AI स्कैन · केवल शैक्षणिक संदर्भ',
      pasteLabel: 'लैब रिपोर्ट मान या डॉक्टर के नोट्स यहां पेस्ट करें',
      pastePlaceholder:
        'उदाहरण: Hemoglobin 10.4 g/dL, WBC 8500, Fasting Blood Sugar 124, HbA1c 6.2, Uric Acid 7.9, Vitamin D 19, Vitamin B12 185, TSH 5.8, Total Cholesterol 218',
      analyzeOfflineBtn: 'ऑफलाइन जांचें',
      uploadBtn: 'फोटो / PDF अपलोड करें',
      aiScanBtn: 'वैकल्पिक ऑनलाइन AI स्कैन',
      aiLoading: 'AI रिपोर्ट विश्लेषण चल रहा है...',
      clearBtn: 'साफ करें',
      sampleBtn: 'उदाहरण भरें',
      findingsTitle: 'प्रमुख जांच मानों का सरल अर्थ',
      normal: 'सामान्य',
      low: 'कम',
      high: 'अधिक',
      refLabel: 'सीमा:',
      saltsTitle: 'सहायक बायोकेमिक लवण (पूरक अध्ययन)',
      bcsTitle: 'सहायक बायो-कॉम्बिनेशन',
      viewPothi: 'पोथी में देखें',
      saveJournal: 'सारांश दैनिकी में सहेजें',
      saved: 'दैनिकी में सहेजा गया',
      redFlagAlert:
        'गंभीर जांच मान पाया गया है! कृपया तुरंत अपने योग्य डॉक्टर या अस्पताल से संपर्क करें।',
      invalidFile: 'कृपया 4 MB से छोटी JPG, PNG, WebP फोटो या PDF चुनें।',
      aiUnavailable: 'ऑनलाइन AI स्कैन अभी उपलब्ध नहीं है। ऊपर मान पेस्ट करके ऑफलाइन जांचें बटन दबाएं।',
    },
    pa: {
      heading: 'ਲੈਬ ਰਿਪੋਰਟ ਤੇ ਪ੍ਰਿਸਕ੍ਰਿਪਸ਼ਨ ਵਿਸ਼ਲੇਸ਼ਕ',
      sub: '100% ਆਫ਼ਲਾਈਨ ਜਾਂਚ + ਫੋਟੋ/PDF ਲਈ ਵਿਕਲਪਿਕ AI ਸਕੈਨ · ਸਿਰਫ਼ ਵਿਦਿਅਕ ਜਾਣਕਾਰੀ',
      pasteLabel: 'ਲੈਬ ਰਿਪੋਰਟ ਮਾਨ ਜਾਂ ਨੋਟਸ ਇੱਥੇ ਪੇਸਟ ਕਰੋ',
      pastePlaceholder:
        'ਉਦਾਹਰਨ: Hemoglobin 10.4 g/dL, Fasting Blood Sugar 124, HbA1c 6.2, Uric Acid 7.9, Vitamin D 19, TSH 5.8',
      analyzeOfflineBtn: 'ਆਫ਼ਲਾਈਨ ਜਾਂਚੋ',
      uploadBtn: 'ਫੋਟੋ / PDF ਅੱਪਲੋਡ ਕਰੋ',
      aiScanBtn: 'ਵਿਕਲਪਿਕ ਆਨਲਾਈਨ AI ਸਕੈਨ',
      aiLoading: 'AI ਰਿਪੋਰਟ ਜਾਂਚ ਚੱਲ ਰਹੀ ਹੈ...',
      clearBtn: 'ਸਾਫ਼ ਕਰੋ',
      sampleBtn: 'ਉਦਾਹਰਨ ਭਰੋ',
      findingsTitle: 'ਜਾਂਚ ਮਾਨਾਂ ਦਾ ਸਰਲ ਅਰਥ',
      normal: 'ਆਮ',
      low: 'ਘੱਟ',
      high: 'ਵੱਧ',
      refLabel: 'ਸੀਮਾ:',
      saltsTitle: 'ਸਹਾਇਕ ਬਾਇਓਕੈਮਿਕ ਲੂਣ',
      bcsTitle: 'ਸਹਾਇਕ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ',
      viewPothi: 'ਪੋਥੀ ਚ ਦੇਖੋ',
      saveJournal: 'ਡਾਇਰੀ ਚ ਸੇਵ ਕਰੋ',
      saved: 'ਸੇਵ ਹੋ ਗਿਆ',
      redFlagAlert:
        'ਗੰਭੀਰ ਲੈਬ ਮਾਨ ਮਿਲਿਆ ਹੈ! ਕਿਰਪਾ ਕਰਕੇ ਤੁਰੰਤ ਡਾਕਟਰ ਜਾਂ ਹਸਪਤਾਲ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।',
      invalidFile: 'ਕਿਰਪਾ ਕਰਕੇ 4 MB ਤੋਂ ਛੋਟੀ ਫੋਟੋ ਜਾਂ PDF ਚੁਣੋ।',
      aiUnavailable: 'ਆਨਲਾਈਨ AI ਸਕੈਨ ਹੁਣ ਉਪਲਬਧ ਨਹੀਂ ਹੈ। ਉੱਪਰ ਮਾਨ ਪੇਸਟ ਕਰਕੇ ਆਫ਼ਲਾਈਨ ਜਾਂਚੋ।',
    },
  }[lang];

  const handleAnalyzeOffline = () => {
    setAiError(null);
    setSavedNotice(false);
    const parsed = parseLabReportTextOffline(reportText);
    setResult(parsed);
    playChime?.();
  };

  const handleSample = () => {
    setReportText(
      'Hemoglobin 10.4 g/dL, WBC 8400, Platelets 240000, Fasting Blood Sugar 118 mg/dL, HbA1c 6.1%, Uric Acid 7.8 mg/dL, Vitamin D 19 ng/mL, Vitamin B12 185 pg/mL, TSH 5.6'
    );
    playChime?.();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    if (!allowed.includes(file.type) || file.size > 4_200_000) {
      setAiError(t.invalidFile);
      return;
    }
    setAiError(null);
    setUploadedFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAiScan = async () => {
    if ((!uploadedDataUrl && !reportText.trim()) || isAiLoading) return;
    setIsAiLoading(true);
    setAiError(null);
    setSavedNotice(false);
    try {
      const response = await fetch('/api/lab-report-analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lang,
          reportText: reportText.trim().slice(0, 6000),
          fileDataUrl: uploadedDataUrl || undefined,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data?.result) {
        setAiError(typeof data?.message === 'string' ? data.message : t.aiUnavailable);
        return;
      }
      setResult(data.result as LabReportAnalysisResult);
      playChime?.();
    } catch {
      setAiError(t.aiUnavailable);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleClear = () => {
    stopTts();
    setIsSpeaking(false);
    setReportText('');
    setUploadedDataUrl(null);
    setUploadedFileName(null);
    setResult(null);
    setAiError(null);
    setSavedNotice(false);
  };

  const handleToggleSpeak = () => {
    if (!result) return;
    if (isSpeaking) {
      stopTts();
      setIsSpeaking(false);
      return;
    }
    const details = result.findings
      .map((f) => `${f.markerName[lang]}: ${f.detectedValue} ${f.unit}, ${f.explanation[lang]}`)
      .join('. ');
    const text = `${result.summary[lang]} ${details} ${result.disclaimer[lang]}`;
    setIsSpeaking(true);
    const ok = speakText(text, lang, {
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
    if (!ok) setIsSpeaking(false);
  };

  const handleSaveJournal = async () => {
    if (!result || result.findings.length === 0) return;
    try {
      const profileData = (() => {
        try {
          const p = localStorage.getItem('biochem_patient_profile');
          return p ? JSON.parse(p) : null;
        } catch {
          return null;
        }
      })();
      const primarySaltId = result.supportiveSalts[0]?.saltId || 'calc-phos';
      const entry: PatientNotebookEntry = {
        id: 'lab_' + Date.now(),
        patientName:
          profileData?.name?.trim() ||
          (lang === 'hi' ? 'प्राथमिक रोगी' : lang === 'pa' ? 'ਮੁੱਖ ਮਰੀਜ਼' : 'Primary Patient'),
        age: Number(profileData?.age) || 35,
        gender: profileData?.gender || 'Adult',
        primaryComplaint:
          (lang === 'hi' ? 'लैब रिपोर्ट सारांश: ' : lang === 'pa' ? 'ਲੈਬ ਰਿਪੋਰਟ: ' : 'Lab Report Summary: ') +
          result.findings
            .slice(0, 3)
            .map((f) => `${f.markerName[lang]} ${f.detectedValue}`)
            .join(', '),
        saltId: primarySaltId,
        potency: '6X',
        frequency: 'BD / TDS',
        dosageInstructions: result.disclaimer[lang],
        followUpNotes: `BC: ${result.bioCombinations.join(', ') || 'None'} | ${result.summary[lang]}`,
        consultationDate: new Date().toLocaleDateString(
          lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US',
          { year: 'numeric', month: 'short', day: 'numeric' }
        ),
        updatedAt: new Date().toISOString(),
        prakriti: profileData?.prakriti,
      };
      const existing = (await loadSecureNotebook()) || [];
      await saveSecureNotebook([entry, ...existing]);
      setSavedNotice(true);
      playChime?.();
      setTimeout(() => setSavedNotice(false), 3000);
    } catch {
      // ignore storage errors
    }
  };

  const statusBadgeStyle = (status: string) => {
    if (status === 'low') return 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30';
    if (status === 'high') return 'bg-rose-500/15 text-rose-800 dark:text-rose-300 border-rose-500/30';
    return 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30';
  };

  return (
    <section
      aria-label={t.heading}
      className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-4 sm:p-5 space-y-4"
    >
      <EmergencySafetyBanner lang={lang} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-color)] pb-3">
        <div>
          <h3 className="text-base sm:text-lg font-bold font-serif text-[var(--text-main)] flex items-center gap-2">
            <FileText className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0" />
            <span>{t.heading}</span>
          </h3>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">{t.sub}</p>
        </div>
        {(reportText || uploadedFileName || result) && (
          <button
            type="button"
            onClick={handleClear}
            className="self-start min-h-[38px] px-3 rounded-xl bg-rose-500/10 text-rose-700 dark:text-rose-300 text-xs font-semibold flex items-center gap-1 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{t.clearBtn}</span>
          </button>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,application/pdf"
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="lab-report-input"
            className="text-xs font-bold text-[var(--text-main)]"
          >
            {t.pasteLabel}
          </label>
          <button
            type="button"
            onClick={handleSample}
            className="text-xs font-semibold text-[var(--accent-primary)] hover:underline cursor-pointer"
          >
            {t.sampleBtn}
          </button>
        </div>

        <textarea
          id="lab-report-input"
          value={reportText}
          onChange={(e) => setReportText(e.target.value)}
          rows={4}
          placeholder={t.pastePlaceholder}
          className="w-full p-3 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs sm:text-sm text-[var(--text-main)] placeholder-[var(--text-muted)]/70 focus:outline-hidden focus:ring-1 focus:ring-amber-500"
        />

        {uploadedFileName && (
          <div className="text-xs text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 rounded-xl px-3 py-2 flex items-center justify-between gap-2">
            <span className="truncate font-medium">📎 {uploadedFileName}</span>
            <button
              type="button"
              onClick={() => {
                setUploadedFileName(null);
                setUploadedDataUrl(null);
              }}
              className="text-rose-600 font-bold cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button
            type="button"
            onClick={handleAnalyzeOffline}
            disabled={!reportText.trim()}
            className="min-h-[46px] px-3 rounded-2xl bg-[var(--accent-primary)] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <WifiOff className="w-4 h-4 shrink-0" />
            <span>{t.analyzeOfflineBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[46px] px-3 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Upload className="w-4 h-4 shrink-0 text-amber-700 dark:text-amber-400" />
            <span>{t.uploadBtn}</span>
          </button>

          <button
            type="button"
            onClick={handleAiScan}
            disabled={isAiLoading || (!uploadedDataUrl && !reportText.trim())}
            className="min-h-[46px] px-3 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            {isAiLoading ? (
              <Loader2 className="w-4 h-4 animate-spin shrink-0" />
            ) : (
              <Sparkles className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
            )}
            <span className="truncate">{isAiLoading ? t.aiLoading : t.aiScanBtn}</span>
          </button>
        </div>

        {aiError && (
          <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
            <span>{aiError}</span>
          </div>
        )}
      </div>

      {/* Results */}
      {result && (
        <div className="space-y-4 pt-3 border-t border-[var(--border-color)]">
          {result.redFlagDetected && (
            <div className="p-3.5 rounded-2xl bg-rose-600 text-white text-xs font-bold leading-relaxed flex items-start gap-2">
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{t.redFlagAlert}</span>
            </div>
          )}

          <div className="flex items-start justify-between gap-2">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--text-muted)]">
                {result.engine === 'ai' ? (
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                ) : (
                  <WifiOff className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                )}
                <span>{result.engine === 'ai' ? 'Online AI Analysis' : 'Offline Local Parser'}</span>
              </span>
              <p className="text-sm font-medium text-[var(--text-main)] leading-relaxed">
                {result.summary[lang]}
              </p>
            </div>
            <button
              type="button"
              onClick={handleToggleSpeak}
              className="shrink-0 min-h-[38px] min-w-[38px] rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex items-center justify-center cursor-pointer"
              aria-label="Read aloud"
            >
              {isSpeaking ? (
                <VolumeX className="w-4 h-4 text-rose-600" />
              ) : (
                <Volume2 className="w-4 h-4 text-amber-700 dark:text-amber-400" />
              )}
            </button>
          </div>

          {result.findings.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-bold font-serif text-[var(--text-main)]">
                {t.findingsTitle}
              </h4>
              <div className="divide-y divide-[var(--border-color)] border-t border-b border-[var(--border-color)]">
                {result.findings.map((f) => (
                  <div key={f.id} className="py-3 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs sm:text-sm font-bold text-[var(--text-main)]">
                        {f.markerName[lang]}
                        <span className="ml-2 font-mono tabular-nums text-amber-800 dark:text-amber-300">
                          {f.detectedValue} {f.unit}
                        </span>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${statusBadgeStyle(
                          f.status
                        )}`}
                      >
                        {f.status === 'low' ? t.low : f.status === 'high' ? t.high : t.normal}
                      </span>
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      {t.refLabel} {f.referenceRange}
                    </div>
                    <p className="text-xs text-[var(--text-main)] leading-relaxed">
                      {f.explanation[lang]}
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)]">{f.lifestyleTip[lang]}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {result.supportiveSalts.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-bold font-serif text-[var(--text-main)]">
                {t.saltsTitle}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {result.supportiveSalts.map((item) => {
                  const salt = TISSUE_SALTS.find((s) => s.id === item.saltId);
                  if (!salt) return null;
                  return (
                    <div
                      key={item.saltId}
                      className="p-3 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex flex-col gap-2"
                    >
                      <div className="flex items-start gap-2.5">
                        <div className="w-11 h-11 rounded-xl p-1 bg-white/90 border border-amber-500/20 shrink-0">
                          <SaltImage
                            src={salt.svgPath}
                            alt={salt.latinName}
                            formula={salt.chemicalFormula}
                            saltNumber={salt.number}
                            themeColor={salt.themeColor}
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold font-serif text-[var(--text-main)] truncate">
                            #{salt.number} · {salt.latinName}
                          </div>
                          <div className="text-[11px] text-[var(--text-muted)] truncate">
                            {salt.commonName[lang]}
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                        {item.reason[lang]}
                      </p>
                      <button
                        type="button"
                        onClick={() => onNavigateVault('pothi', salt.id)}
                        className="self-start text-xs font-semibold text-[var(--accent-primary)] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{t.viewPothi}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {result.bioCombinations.length > 0 && (
            <div className="space-y-1.5">
              <h4 className="text-sm font-bold font-serif text-[var(--text-main)]">{t.bcsTitle}</h4>
              <div className="flex flex-wrap gap-2">
                {result.bioCombinations.map((code) => {
                  const bc = BIO_COMBINATIONS.find((x) => x.code === code);
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => onNavigateVault('biocombinations')}
                      className="px-3 py-1.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-semibold text-[var(--text-main)] flex items-center gap-1.5 cursor-pointer"
                    >
                      <Layers className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                      <span>{code}{bc ? ` · ${bc.title[lang]}` : ''}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
            {result.disclaimer[lang]}
          </p>

          {result.findings.length > 0 && (
            <button
              type="button"
              onClick={handleSaveJournal}
              className={`w-full sm:w-auto min-h-[46px] px-5 rounded-2xl text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer ${
                savedNotice ? 'bg-emerald-700 text-white' : 'bg-[var(--accent-primary)] text-white'
              }`}
            >
              {savedNotice ? <Check className="w-4 h-4" /> : <BookmarkPlus className="w-4 h-4" />}
              <span>{savedNotice ? t.saved : t.saveJournal}</span>
            </button>
          )}
        </div>
      )}
    </section>
  );
};
