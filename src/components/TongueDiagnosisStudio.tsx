import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Camera,
  Upload,
  Check,
  Trash2,
  BookmarkPlus,
  BookOpen,
  Layers,
  Volume2,
  VolumeX,
  MessageSquareHeart,
  X,
  WifiOff,
  Loader2,
  AlertTriangle,
} from 'lucide-react';
import { Language, PatientNotebookEntry, VaultTab } from '../types';
import { TONGUE_SIGNS, TongueSignId } from '../data/tongueSignsData';
import { getMergedTongueSigns } from '../utils/adminOverrides';
import {
  TongueOpticalMetrics,
  analyzeTongueImageOffline,
  buildTongueDiagnosisReport,
  getTongueLightingLabel,
} from '../utils/offlineTongueDiagnosis';
import { TISSUE_SALTS } from '../data/saltsData';
import { BIO_COMBINATIONS } from '../data/bioCombinationsData';
import { loadSecureNotebook, saveSecureNotebook } from '../utils/crypto';
import {
  buildTongueComplaintText,
  formatFrequencyForLang,
  formatSaltLabel,
  resolvePatientDemographics,
} from '../utils/caseRecordFormatting';
import { SaltImage } from './SaltImage';
import { EmergencySafetyBanner } from './EmergencySafetyBanner';
import { speakText, stopTts } from '../utils/speechTts';

interface TongueDiagnosisStudioProps {
  lang: Language;
  onNavigateVault: (tab: VaultTab, preselectedSaltId?: string) => void;
  onOpenAssistantWithContext?: (promptText: string) => void;
  playChime?: () => void;
}

export const TongueDiagnosisStudio: React.FC<TongueDiagnosisStudioProps> = ({
  lang,
  onNavigateVault,
  onOpenAssistantWithContext,
  playChime,
}) => {
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [metrics, setMetrics] = useState<TongueOpticalMetrics | null>(null);
  const [selectedSigns, setSelectedSigns] = useState<TongueSignId[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const selfieInputRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    setCameraOpen(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
      stopTts();
    };
  }, []);

  const t = {
    en: {
      heading: 'Tongue Diagnosis Studio (जिह्वा परीक्षण)',
      sub: 'Dr. W.H. Schüssler verified tongue coating guide · 100% offline photo or visual check',
      uploadBtn: 'Upload Tongue Photo',
      cameraBtn: 'Take Tongue Selfie',
      captureBtn: 'Snap Selfie',
      cancelBtn: 'Cancel',
      clearBtn: 'Clear',
      tips: 'Best view: Natural daylight · Gently extend tongue · Avoid right after tea, turmeric, coffee, or colored candy.',
      selectTitle: 'Confirm what you clearly see on your tongue',
      selectSub: 'No medicine is shown until at least 1 real tongue sign is confirmed. Tap one or more indicators below:',
      noSignTitle: 'No Tongue Sign Confirmed Yet',
      noSignBody: 'Please observe your tongue in natural daylight and tap matching coatings or textures above to view authentic Schüssler tissue salt matches.',
      topSalts: 'Matched Dr. Schüssler Tissue Salts',
      primary: 'Primary Match',
      supportive: 'Supportive',
      bcs: 'Relevant Bio-Combinations',
      diet: 'Supportive Diet & Hygiene',
      viewPothi: 'Open in Pothi',
      saveJournal: 'Save to Wellness Journal',
      saved: 'Saved to Journal',
      askAssistant: 'Ask Veda Assistant',
      offlineBadge: '100% Offline Analysis',
      scanning: 'Checking tongue coating colors locally...',
      invalidFile: 'Please select a valid photo (JPG, PNG, WebP).',
      camError: 'Camera unavailable or permission denied. Please use Upload Tongue Photo.',
    },
    hi: {
      heading: 'जिह्वा परीक्षण स्टूडियो (Tongue Diagnosis)',
      sub: 'डॉ. शूस्लर द्वारा सत्यापित जीभ लेप विज्ञान · 100% ऑफलाइन फोटो या प्रत्यक्ष मिलान',
      uploadBtn: 'जीभ का फोटो अपलोड करें',
      cameraBtn: 'जीभ की सेल्फी लें',
      captureBtn: 'सेल्फी खींचें',
      cancelBtn: 'रद्द करें',
      clearBtn: 'हटाएं',
      tips: 'सही जांच हेतु: प्राकृतिक दिन की रोशनी · जीभ सामान्य रूप से बाहर निकालें · चाय, कॉफी, हल्दी या पान खाने के तुरंत बाद जांच न करें।',
      selectTitle: 'अपनी जीभ पर स्पष्ट दिखने वाले संकेतों की पुष्टि करें',
      selectSub: 'जब तक कम से कम १ वास्तविक संकेत न चुना जाए, कोई अनुमानित दवा नहीं दिखाई जाएगी:',
      noSignTitle: 'अभी कोई जिह्वा संकेत पुष्ट नहीं है',
      noSignBody: 'कृपया प्राकृतिक रोशनी में दर्पण देखकर ऊपर दिए गए सही लेप/बनावट को चुनें। तभी प्रामाणिक डॉ. शूस्लर लवण मिलान दिखेगा।',
      topSalts: 'मेल खाने वाले डॉ. शूस्लर लवण',
      primary: 'प्रमुख मिलान',
      supportive: 'सहायक',
      bcs: 'उपयुक्त बायो-कॉम्बिनेशन',
      diet: 'सहायक आहार व स्वच्छता',
      viewPothi: 'पोथी में देखें',
      saveJournal: 'दैनिकी में सहेजें',
      saved: 'दैनिकी में सहेजा गया',
      askAssistant: 'वेद सहायक से पूछें',
      offlineBadge: '100% ऑफलाइन विश्लेषण',
      scanning: 'जीभ के रंग व परत की स्थानीय जांच हो रही है...',
      invalidFile: 'कृपया सही फोटो फाइल (JPG, PNG, WebP) चुनें।',
      camError: 'कैमरा उपलब्ध नहीं है। कृपया फोटो अपलोड करें विकल्प चुनें।',
    },
    pa: {
      heading: 'ਜੀਭ ਜਾਂਚ ਸਟੂਡੀਓ (Tongue Diagnosis)',
      sub: 'ਡਾ. ਸ਼ੂਸਲਰ ਪ੍ਰਮਾਣਿਤ ਜੀਭ ਪਰਤ ਵਿਗਿਆਨ · 100% ਆਫ਼ਲਾਈਨ ਫੋਟੋ ਜਾਂ ਸਿੱਧਾ ਮਿਲਾਣ',
      uploadBtn: 'ਜੀਭ ਦੀ ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ',
      cameraBtn: 'ਜੀਭ ਦੀ ਸੈਲਫੀ ਲਓ',
      captureBtn: 'ਸੈਲਫੀ ਖਿੱਚੋ',
      cancelBtn: 'ਰੱਦ ਕਰੋ',
      clearBtn: 'ਹਟਾਓ',
      tips: 'ਸਹੀ ਜਾਂਚ ਲਈ: ਕੁਦਰਤੀ ਰੋਸ਼ਨੀ · ਚਾਹ, ਕੌਫੀ ਜਾਂ ਹਲਦੀ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਜਾਂਚ ਨਾ ਕਰੋ।',
      selectTitle: 'ਆਪਣੀ ਜੀਭ ਤੇ ਸਾਫ਼ ਦਿਸਣ ਵਾਲੇ ਸੰਕੇਤਾਂ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ',
      selectSub: 'ਜਦੋਂ ਤੱਕ ਘੱਟੋ-ਘੱਟ 1 ਅਸਲੀ ਸੰਕੇਤ ਨਹੀਂ ਚੁਣਿਆ ਜਾਂਦਾ, ਕੋਈ ਦਵਾਈ ਨਹੀਂ ਦਿਖਾਈ ਜਾਵੇਗੀ:',
      noSignTitle: 'ਹਾਲੇ ਕੋਈ ਜੀਭ ਸੰਕੇਤ ਪੁਸ਼ਟ ਨਹੀਂ ਹੋਇਆ',
      noSignBody: 'ਕਿਰਪਾ ਕਰਕੇ ਸ਼ੀਸ਼ੇ ਵਿੱਚ ਦੇਖ ਕੇ ਉੱਪਰ ਦਿੱਤੇ ਲੱਛਣ ਚੁਣੋ।',
      topSalts: 'ਮੇਲ ਖਾਂਦੇ ਡਾ. ਸ਼ੂਸਲਰ ਲੂਣ',
      primary: 'ਮੁੱਖ ਮੇਲ',
      supportive: 'ਸਹਾਇਕ',
      bcs: 'ਢੁਕਵੇਂ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ',
      diet: 'ਸਹਾਇਕ ਖੁਰਾਕ ਤੇ ਸਫਾਈ',
      viewPothi: 'ਪੋਥੀ ਚ ਦੇਖੋ',
      saveJournal: 'ਡਾਇਰੀ ਚ ਸੇਵ ਕਰੋ',
      saved: 'ਸੇਵ ਹੋ ਗਿਆ',
      askAssistant: 'ਵੇਦ ਸਹਾਇਕ ਨੂੰ ਪੁੱਛੋ',
      offlineBadge: '100% ਆਫ਼ਲਾਈਨ ਜਾਂਚ',
      scanning: 'ਜੀਭ ਦੇ ਰੰਗ ਦੀ ਲੋਕਲ ਜਾਂਚ ਹੋ ਰਹੀ ਹੈ...',
      invalidFile: 'ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਫੋਟੋ ਚੁਣੋ (JPG, PNG, WebP)।',
      camError: 'ਕੈਮਰਾ ਉਪਲਬਧ ਨਹੀਂ ਹੈ। ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ ਵਰਤੋ।',
    },
  }[lang];

  const report = useMemo(
    () => buildTongueDiagnosisReport(selectedSigns, metrics),
    [selectedSigns, metrics]
  );

  const handleToggleSign = (id: TongueSignId) => {
    setSavedNotice(false);
    setSelectedSigns((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    playChime?.();
  };

  const runScan = async (dataUrl: string) => {
    setIsScanning(true);
    setErrorMsg(null);
    setSavedNotice(false);
    try {
      const res = await analyzeTongueImageOffline(dataUrl);
      setMetrics(res.metrics);
      setSelectedSigns(res.suggestedSignIds);
      playChime?.();
    } catch {
      setErrorMsg(t.invalidFile);
    } finally {
      setIsScanning(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg(t.invalidFile);
      return;
    }
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result === 'string') {
        stopCamera();
        setPhotoDataUrl(reader.result);
        await runScan(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleOpenCamera = async () => {
    setErrorMsg(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      selfieInputRef.current?.click();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 640 } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraOpen(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      }, 60);
    } catch {
      // Seamless fallback to front-facing selfie camera / file picker without dead error state
      selfieInputRef.current?.click();
    }
  };

  const handleCapture = async () => {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0) return;
    const canvas = document.createElement('canvas');
    canvas.width = Math.min(640, video.videoWidth);
    canvas.height = Math.round((video.videoHeight / video.videoWidth) * canvas.width);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.86);
    stopCamera();
    setPhotoDataUrl(dataUrl);
    await runScan(dataUrl);
  };

  const handleClear = () => {
    stopCamera();
    stopTts();
    setIsSpeaking(false);
    setPhotoDataUrl(null);
    setMetrics(null);
    setSelectedSigns([]);
    setErrorMsg(null);
    setSavedNotice(false);
  };

  const handleToggleSpeak = () => {
    if (isSpeaking) {
      stopTts();
      setIsSpeaking(false);
      return;
    }
    const saltNames = report.topSalts
      .map((s) => TISSUE_SALTS.find((ts) => ts.id === s.saltId)?.latinName || s.saltId)
      .join(', ');
    const text = `${report.summary[lang]} ${saltNames ? `${t.topSalts}: ${saltNames}.` : ''} ${report.dietTips[lang].join(' ')}`;
    setIsSpeaking(true);
    const ok = speakText(text, lang, {
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
    if (!ok) setIsSpeaking(false);
  };

  const handleSaveToJournal = async () => {
    if (!report.hasEvidence || report.topSalts.length === 0) return;
    try {
      const { patientName, age, gender, prakriti } = resolvePatientDemographics(lang);
      const primarySalt = report.topSalts[0];
      const bcPrefix =
        lang === 'hi'
          ? 'बायो-कॉम्बिनेशन'
          : lang === 'pa'
          ? 'ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ'
          : 'Bio-Combination';
      const bcEmpty =
        lang === 'hi' ? 'कोई नहीं' : lang === 'pa' ? 'ਕੋਈ ਨਹੀਂ' : 'None';
      const saltSummary = report.topSalts
        .map((s) => formatSaltLabel(s.saltId, lang, s.role))
        .join(', ');
      const entry: PatientNotebookEntry = {
        id: 'tongue_scan_' + Date.now(),
        patientName,
        age,
        gender,
        primaryComplaint: buildTongueComplaintText(
          selectedSigns,
          (id) => getMergedTongueSigns().find((s) => s.id === id)?.shortLabel[lang] || id,
          lang
        ),
        saltId: primarySalt.saltId,
        potency: '6X',
        frequency: formatFrequencyForLang('TDS (3 times daily)', lang),
        dosageInstructions:
          lang === 'hi'
            ? '४ गोलियां गुनगुने पानी में घोलकर (शिशुओं हेतु पूर्णतः पानी में घोलें)'
            : lang === 'pa'
            ? '4 ਗੋਲੀਆਂ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ (ਬੱਚਿਆਂ ਲਈ ਪੂਰੀ ਤਰ੍ਹਾਂ ਘੋਲੋ)'
            : '4 tablets dissolved in warm water (fully dissolve for children)',
        followUpNotes: `${saltSummary} | ${bcPrefix}: ${report.bioCombinations.join(', ') || bcEmpty}`,
        consultationDate: new Date().toLocaleDateString(
          lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US',
          { year: 'numeric', month: 'short', day: 'numeric' }
        ),
        updatedAt: new Date().toISOString(),
        prakriti,
        customClinicalNotes: report.summary[lang],
      };
      const existing = (await loadSecureNotebook()) || [];
      await saveSecureNotebook([entry, ...existing]);
      setSavedNotice(true);
      playChime?.();
      setTimeout(() => setSavedNotice(false), 3000);
    } catch {
      // ignore storage failure gracefully
    }
  };

  const handleAskAssistant = () => {
    if (!onOpenAssistantWithContext || !report.hasEvidence) return;
    const signText = selectedSigns
      .map((id) => getMergedTongueSigns().find((s) => s.id === id)?.shortLabel[lang] || id)
      .join(', ');
    const saltNames = report.topSalts
      .slice(0, 2)
      .map((s) => TISSUE_SALTS.find((ts) => ts.id === s.saltId)?.latinName || s.saltId)
      .join(', ');
    const prompt =
      lang === 'hi'
        ? `मेरी जीभ परीक्षण में ये संकेत दिखे हैं: ${signText}। सुझाए गए लवण: ${saltNames}। कृपया आगे का मार्गदर्शन बताएं।`
        : lang === 'pa'
        ? `ਮੇਰੀ ਜੀਭ ਜਾਂਚ ਵਿੱਚ ਇਹ ਸੰਕੇਤ ਮਿਲੇ ਹਨ: ${signText}। ਸੁਝਾਏ ਲੂਣ: ${saltNames}। ਕਿਰਪਾ ਕਰਕੇ ਸਲਾਹ ਦਿਓ।`
        : `My tongue diagnosis showed: ${signText}. Suggested salts: ${saltNames}. Please guide me further.`;
    onOpenAssistantWithContext(prompt);
  };

  return (
    <section
      aria-label={t.heading}
      className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-4 sm:p-5 space-y-4"
    >
      <EmergencySafetyBanner lang={lang} compact />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-color)] pb-3">
        <div>
          <h3 className="text-base sm:text-lg font-bold font-serif text-[var(--text-main)]">
            {t.heading}
          </h3>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">{t.sub}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1">
            <WifiOff className="w-3.5 h-3.5" />
            <span>{t.offlineBadge}</span>
          </span>
          {(photoDataUrl || selectedSigns.length > 0) && (
            <button
              type="button"
              onClick={handleClear}
              className="min-h-[38px] px-2.5 rounded-xl bg-rose-500/10 text-rose-700 dark:text-rose-300 text-xs font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{t.clearBtn}</span>
            </button>
          )}
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
      <input
        ref={selfieInputRef}
        type="file"
        accept="image/*"
        capture="user"
        onChange={handleFileChange}
        className="hidden"
      />

      {errorMsg && (
        <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/25 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Optional Photo Capture / Upload */}
      {!cameraOpen ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          {photoDataUrl ? (
            <div className="md:col-span-4 relative rounded-2xl overflow-hidden border border-[var(--border-color)] aspect-[4/3] bg-black/5">
              <img
                src={photoDataUrl}
                alt="Tongue observation portrait"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              {isScanning && (
                <div className="absolute inset-0 bg-black/55 flex flex-col items-center justify-center text-white gap-1.5 text-xs">
                  <Loader2 className="w-5 h-5 animate-spin text-amber-300" />
                  <span>{t.scanning}</span>
                </div>
              )}
            </div>
          ) : null}

          <div className={photoDataUrl ? 'md:col-span-8 space-y-2' : 'md:col-span-12 space-y-2'}>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="min-h-[46px] px-4 py-2 rounded-2xl bg-[var(--accent-primary)] text-white text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>{t.uploadBtn}</span>
              </button>
              <button
                type="button"
                onClick={handleOpenCamera}
                className="min-h-[46px] px-4 py-2 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer"
              >
                <Camera className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                <span>{t.cameraBtn}</span>
              </button>
            </div>
            <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">{t.tips}</p>
            {metrics && (
              <p className="text-[11px] font-medium text-amber-800 dark:text-amber-300">
                {getTongueLightingLabel(metrics.lightingStatus, lang)}
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="max-w-sm mx-auto space-y-2.5">
          <div className="relative rounded-2xl overflow-hidden bg-black aspect-[4/3] border border-amber-400/40">
            <video ref={videoRef} playsInline muted autoPlay className="w-full h-full object-cover -scale-x-100" />
            <svg viewBox="0 0 320 240" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
              <ellipse cx="160" cy="128" rx="68" ry="82" fill="none" stroke="#FCD34D" strokeWidth="2.2" strokeDasharray="6 5" />
              <line x1="160" y1="60" x2="160" y2="196" stroke="#FCD34D" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="4 4" />
            </svg>
            <div className="absolute bottom-0 inset-x-0 px-3 py-1.5 bg-gradient-to-t from-black/80 to-transparent text-center">
              <p className="text-[11px] text-white/95">{t.tips}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleCapture}
              className="min-h-[46px] rounded-2xl bg-[var(--accent-primary)] text-white text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span>{t.captureBtn}</span>
            </button>
            <button
              type="button"
              onClick={stopCamera}
              className="min-h-[46px] rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>{t.cancelBtn}</span>
            </button>
          </div>
        </div>
      )}

      {/* 9 Verified Tongue Coating Indicators */}
      <div className="space-y-2.5 pt-2 border-t border-[var(--border-color)]">
        <div>
          <h4 className="text-sm font-bold font-serif text-[var(--text-main)]">{t.selectTitle}</h4>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">{t.selectSub}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {(getMergedTongueSigns().length ? getMergedTongueSigns() : TONGUE_SIGNS).map((sign) => {
            const active = selectedSigns.includes(sign.id);
            return (
              <button
                key={sign.id}
                type="button"
                onClick={() => handleToggleSign(sign.id)}
                className={`p-3 rounded-2xl text-left border transition-all cursor-pointer flex flex-col gap-1.5 ${
                  active
                    ? 'bg-amber-500/15 border-amber-600 ring-1 ring-amber-500/40'
                    : 'bg-[var(--bg-card-sub)] border-[var(--border-color)] hover:border-amber-400'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-4 h-4 rounded-full border border-black/20 shrink-0"
                      style={{ backgroundColor: sign.swatchHex }}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-bold text-[var(--text-main)] leading-snug">
                      {sign.shortLabel[lang]}
                    </span>
                  </div>
                  {active && <Check className="w-4 h-4 text-amber-700 dark:text-amber-300 shrink-0" />}
                </div>
                <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                  {sign.appearance[lang]}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Strictly Evidence-Based Report */}
      <div className="space-y-3 pt-3 border-t border-[var(--border-color)]">
        {!report.hasEvidence ? (
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-900 dark:text-amber-200 space-y-1">
            <p className="font-bold">{t.noSignTitle}</p>
            <p className="leading-relaxed">{t.noSignBody}</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-medium text-[var(--text-main)] leading-relaxed">
                {report.summary[lang]}
              </p>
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

            <div className="space-y-2">
              <h4 className="text-sm font-bold font-serif text-[var(--text-main)]">{t.topSalts}</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {report.topSalts.map((m) => {
                  const salt = TISSUE_SALTS.find((s) => s.id === m.saltId);
                  if (!salt) return null;
                  return (
                    <div
                      key={m.saltId}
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
                        <div className="min-w-0 flex-1">
                          <div className="text-[11px] text-[var(--text-muted)]">
                            {m.role === 'primary' ? t.primary : t.supportive} · #{salt.number}
                          </div>
                          <div className="text-sm font-bold font-serif text-[var(--text-main)] truncate">
                            {salt.latinName}
                          </div>
                          <div className="text-[11px] text-[var(--text-muted)] truncate">
                            {salt.commonName[lang]}
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-[var(--text-main)] leading-relaxed">{m.reason[lang]}</p>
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

            {report.bioCombinations.length > 0 && (
              <div className="space-y-1.5 pt-2 border-t border-[var(--border-color)]">
                <h4 className="text-sm font-bold font-serif text-[var(--text-main)]">{t.bcs}</h4>
                <div className="flex flex-wrap gap-2">
                  {report.bioCombinations.map((code) => {
                    const bc = BIO_COMBINATIONS.find((x) => x.code === code);
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => onNavigateVault('biocombinations')}
                        className="px-3 py-1.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-semibold text-[var(--text-main)] flex items-center gap-1.5 cursor-pointer hover:border-amber-500"
                      >
                        <Layers className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                        <span>{code}{bc ? ` · ${bc.title[lang]}` : ''}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {report.dietTips[lang].length > 0 && (
              <div className="space-y-1 pt-2 border-t border-[var(--border-color)]">
                <h4 className="text-xs font-bold text-[var(--text-main)]">{t.diet}</h4>
                <ul className="list-disc list-inside text-xs text-[var(--text-muted)] space-y-0.5">
                  {report.dietTips[lang].map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleSaveToJournal}
                className={`flex-1 min-h-[46px] px-4 rounded-2xl text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer ${
                  savedNotice ? 'bg-emerald-700 text-white' : 'bg-[var(--accent-primary)] text-white'
                }`}
              >
                {savedNotice ? <Check className="w-4 h-4" /> : <BookmarkPlus className="w-4 h-4" />}
                <span>{savedNotice ? t.saved : t.saveJournal}</span>
              </button>
              {onOpenAssistantWithContext && (
                <button
                  type="button"
                  onClick={handleAskAssistant}
                  className="flex-1 min-h-[46px] px-4 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquareHeart className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                  <span>{t.askAssistant}</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
