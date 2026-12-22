import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Camera,
  Upload,
  Sparkles,
  ShieldCheck,
  RefreshCw,
  Trash2,
  BookmarkPlus,
  MessageSquareHeart,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Layers,
  AlertTriangle,
  Check,
  X,
  WifiOff,
  Loader2,
  Sun,
  Eye,
  ZoomIn,
  ZoomOut,
  Move,
  Download,
  FileDown,
  Image as ImageIcon,
} from 'lucide-react';
import {
  FaceDiagnosisReport,
  FaceLightingQuality,
  FaceSignChipId,
  FacialZoneKey,
  FacialZoneMetrics,
  Language,
  PatientNotebookEntry,
  VaultTab,
} from '../types';
import { TISSUE_SALTS } from '../data/saltsData';
import { BIO_COMBINATIONS } from '../data/bioCombinationsData';
import {
  FACE_SIGN_CHIPS,
  NormalizedFaceBounds,
  analyzeFaceImageOffline,
  buildFaceDiagnosisReport,
  createCompressedThumbnail,
  createNormalizedFaceDataUrl,
  detectFaceBoundsOffline,
} from '../utils/offlineFaceDiagnosis';
import { loadSecureNotebook, saveSecureNotebook } from '../utils/crypto';
import {
  buildFaceComplaintText,
  formatFrequencyForLang,
  formatSaltLabel,
  resolvePatientDemographics,
} from '../utils/caseRecordFormatting';
import { SaltImage } from './SaltImage';
import { EmergencySafetyBanner } from './EmergencySafetyBanner';
import { speakText, stopTts } from '../utils/speechTts';
import { Volume2, VolumeX } from 'lucide-react';
import { exportElementAsPdf, exportElementAsPng } from '../utils/documentExport';

interface FacePhotoAnalyzerProps {
  lang: Language;
  onNavigateVault: (tab: VaultTab, preselectedSaltId?: string) => void;
  onOpenAssistantWithContext?: (promptText: string) => void;
  playChime?: () => void;
}

const ZONE_OVERLAY_METADATA: Array<{
  zone: FacialZoneKey;
  short: Record<Language, string>;
}> = [
  { zone: 'forehead', short: { en: 'Forehead', hi: 'माथा', pa: 'ਮੱਥਾ' } },
  { zone: 'eyes', short: { en: 'Eyes', hi: 'नेत्र', pa: 'ਅੱਖਾਂ' } },
  { zone: 'cheeks', short: { en: 'Cheeks', hi: 'गाल', pa: 'ਗੱਲ੍ਹਾਂ' } },
  { zone: 'nose', short: { en: 'Nose', hi: 'नाक', pa: 'ਨੱਕ' } },
  { zone: 'lips_mouth', short: { en: 'Lips', hi: 'होंठ', pa: 'ਬੁੱਲ੍ਹ' } },
  { zone: 'complexion_skin', short: { en: 'Tone / Skin', hi: 'कांति', pa: 'ਰੰਗਤ' } },
];

function computeZoneStyle(
  zone: FacialZoneKey,
  bounds: NormalizedFaceBounds | null
): React.CSSProperties {
  if (!bounds) {
    const defaultCoords: Record<FacialZoneKey, React.CSSProperties> = {
      forehead: { left: '25%', top: '13%', width: '50%', height: '17%' },
      eyes: { left: '18%', top: '32%', width: '64%', height: '14%' },
      cheeks: { left: '16%', top: '48%', width: '68%', height: '17%' },
      nose: { left: '38%', top: '44%', width: '24%', height: '21%', zIndex: 10 },
      lips_mouth: { left: '30%', top: '67%', width: '40%', height: '12%', zIndex: 10 },
      complexion_skin: { left: '28%', top: '81%', width: '44%', height: '11%', zIndex: 10 },
    };
    return defaultCoords[zone];
  }

  // Dynamic relative to detected face bounds on uploaded photo
  switch (zone) {
    case 'forehead':
      return {
        left: `${(bounds.x + bounds.width * 0.15) * 100}%`,
        top: `${(bounds.y + bounds.height * 0.06) * 100}%`,
        width: `${bounds.width * 0.70 * 100}%`,
        height: `${bounds.height * 0.20 * 100}%`,
      };
    case 'eyes':
      return {
        left: `${(bounds.x + bounds.width * 0.10) * 100}%`,
        top: `${(bounds.y + bounds.height * 0.28) * 100}%`,
        width: `${bounds.width * 0.80 * 100}%`,
        height: `${bounds.height * 0.15 * 100}%`,
      };
    case 'cheeks':
      return {
        left: `${(bounds.x + bounds.width * 0.08) * 100}%`,
        top: `${(bounds.y + bounds.height * 0.44) * 100}%`,
        width: `${bounds.width * 0.84 * 100}%`,
        height: `${bounds.height * 0.22 * 100}%`,
      };
    case 'nose':
      return {
        left: `${(bounds.x + bounds.width * 0.35) * 100}%`,
        top: `${(bounds.y + bounds.height * 0.40) * 100}%`,
        width: `${bounds.width * 0.30 * 100}%`,
        height: `${bounds.height * 0.24 * 100}%`,
        zIndex: 10,
      };
    case 'lips_mouth':
      return {
        left: `${(bounds.x + bounds.width * 0.25) * 100}%`,
        top: `${(bounds.y + bounds.height * 0.67) * 100}%`,
        width: `${bounds.width * 0.50 * 100}%`,
        height: `${bounds.height * 0.14 * 100}%`,
        zIndex: 10,
      };
    case 'complexion_skin':
      return {
        left: `${(bounds.x + bounds.width * 0.22) * 100}%`,
        top: `${(bounds.y + bounds.height * 0.82) * 100}%`,
        width: `${bounds.width * 0.56 * 100}%`,
        height: `${bounds.height * 0.14 * 100}%`,
        zIndex: 10,
      };
  }
}

export const FacePhotoAnalyzer: React.FC<FacePhotoAnalyzerProps> = ({
  lang,
  onNavigateVault,
  onOpenAssistantWithContext,
  playChime,
}) => {
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [aiNotice, setAiNotice] = useState<string | null>(null);

  // Camera live capture state
  const [cameraOpen, setCameraOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const selfieInputRef = useRef<HTMLInputElement | null>(null);

  // Offline analysis results + user-confirmed sign chips
  const [zoneMetrics, setZoneMetrics] = useState<FacialZoneMetrics[] | null>(null);
  const [lighting, setLighting] = useState<FaceLightingQuality | null>(null);
  const [selectedChips, setSelectedChips] = useState<FaceSignChipId[]>([]);
  const [aiReportOverride, setAiReportOverride] = useState<FaceDiagnosisReport | null>(null);

  // Face detection, pan, zoom and framing states
  const [detectedBounds, setDetectedBounds] = useState<NormalizedFaceBounds | null>(null);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState<number>(1.0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStartRef = useRef<{ x: number; y: number; startPanX: number; startPanY: number } | null>(null);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [isExportingPng, setIsExportingPng] = useState(false);

  // UI interactions
  const [focusedZone, setFocusedZone] = useState<FacialZoneKey | null>(null);
  const [expandedZone, setExpandedZone] = useState<FacialZoneKey | null>('forehead');
  const [showZoneOverlay, setShowZoneOverlay] = useState(true);
  const [saveThumbnailOptIn, setSaveThumbnailOptIn] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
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
      heading: 'Offline Face Photo Analysis',
      sub: 'On-device 6-zone Schüssler optical check · Works offline · Zero upload by default',
      uploadBtn: 'Upload Photo',
      cameraBtn: 'Take Selfie',
      captureBtn: 'Capture Photo',
      cancelCam: 'Cancel',
      tips: 'Best results: Natural daylight · Front-facing · Remove glasses or heavy filters',
      privacyShort: 'Private by default: photo stays in device memory and is never uploaded unless you tap Enhanced AI Scan.',
      analyzing: 'Scanning 6 facial zones on device...',
      overlayOn: 'Zones On',
      overlayOff: 'Zones Off',
      clearPhoto: 'Clear Photo',
      newScan: 'New Photo',
      centerFace: 'Center Face',
      zoomLabel: 'Zoom',
      panHint: 'Drag photo to adjust frame · Tap Center Face to realign',
      autoDetected: 'Face auto-detected & centered',
      downloadPdf: 'Download PDF',
      savePng: 'Save Image',
      exporting: 'Exporting...',
      verifyHeading: 'Confirm what you see in the mirror',
      verifySub: 'Tap any matching cues below to refine your biochemic recommendations live. Lighting can hide subtle lines or lip dryness.',
      enhancedAiBtn: 'Enhanced AI Scan (Optional)',
      aiLoading: 'Requesting optional online AI analysis...',
      aiOnlineNote: 'Optional online scan requires internet and sends only this resized portrait to the server.',
      offlineActive: '100% Offline Analysis Active',
      aiActive: 'Online AI Analysis Active',
      topSaltsTitle: 'Recommended Tissue Salts',
      primaryLabel: 'Primary match',
      supportiveLabel: 'Supportive match',
      viewInPothi: 'View in Pothi',
      bioCombTitle: 'Relevant Bio-Combinations',
      openBioComb: 'Open Bio-Comb',
      zoneBreakdownTitle: 'Zone-by-Zone Breakdown',
      potencyTitle: 'Potency & Usage Reference',
      dietTitle: 'Diet & Lifestyle Support',
      saveThumbLabel: 'Include small private photo thumbnail in encrypted journal',
      saveJournalBtn: 'Save to Wellness Journal',
      savedJournalBtn: 'Saved to Journal',
      askAssistantBtn: 'Ask Biochemic Assistant',
      cameraDenied: 'Camera permission was denied or unavailable on this device. Please use Upload Photo instead.',
      invalidFile: 'Please select a valid image file (JPG, PNG, or WebP).',
      aiFailedFallback: 'Optional AI scan is unavailable right now (offline or server unreachable). Your offline report remains ready below.',
    },
    hi: {
      heading: 'ऑफलाइन फेस फोटो परीक्षण (मुखाकृति स्कैन)',
      sub: 'आपके फोन पर ही ६ मुखमंडलों की जांच · बिना इंटरनेट कार्यशील · डिफ़ॉल्ट रूप से अपलोड नहीं',
      uploadBtn: 'फोटो अपलोड करें',
      cameraBtn: 'सेल्फी लें',
      captureBtn: 'फोटो खींचें',
      cancelCam: 'रद्द करें',
      tips: 'सटीक परिणाम हेतु: दिन की प्राकृतिक रोशनी · सीधा चेहरा · चश्मा व फिल्टर हटाएं',
      privacyShort: 'पूर्ण गोपनीयता: आपकी फोटो केवल फोन की मेमोरी में रहती है। जब तक आप वैकल्पिक AI स्कैन न दबाएं, कहीं भेजी नहीं जाती।',
      analyzing: 'आपके फोन पर ६ मुखमंडलों का विश्लेषण हो रहा है...',
      overlayOn: 'चिह्न दिखाएं',
      overlayOff: 'चिह्न छुपाएं',
      clearPhoto: 'फोटो हटाएं',
      newScan: 'नई फोटो',
      centerFace: 'चेहरा केंद्रित करें',
      zoomLabel: 'ज़ूम',
      panHint: 'ड्रैग करके फ़ोटो संरेखित करें · स्वतः संरेखण हेतु चेहरा केंद्रित करें दबाएं',
      autoDetected: 'चेहरा स्वतः संरेखित व केंद्रित',
      downloadPdf: 'PDF डाउनलोड करें',
      savePng: 'इमेज सेव करें',
      exporting: 'एक्सपोर्ट हो रहा है...',
      verifyHeading: 'दर्पण में दिखने वाले लक्षणों की पुष्टि करें',
      verifySub: 'रोशनी के कारण बारीक झुर्रियां या होंठों का सूखापन छुप सकता है। नीचे मिलते-जुलते संकेतों पर टैप करें—दवा सूची तुरंत अपडेट होगी।',
      enhancedAiBtn: 'वैकल्पिक ऑनलाइन AI स्कैन',
      aiLoading: 'वैकल्पिक ऑनलाइन AI विश्लेषण चल रहा है...',
      aiOnlineNote: 'ऑनलाइन AI स्कैन केवल तभी चलता है जब इंटरनेट उपलब्ध हो और आप इस बटन को दबाएं।',
      offlineActive: '100% ऑफलाइन विश्लेषण सक्रिय',
      aiActive: 'ऑनलाइन AI विश्लेषण सक्रिय',
      topSaltsTitle: 'उपयुक्त बायोकेमिक लवण',
      primaryLabel: 'प्रमुख लवण',
      supportiveLabel: 'सहायक लवण',
      viewInPothi: 'पोथी में देखें',
      bioCombTitle: 'उपयुक्त बायो-कॉम्बिनेशन',
      openBioComb: 'बायो-28 देखें',
      zoneBreakdownTitle: 'चेहरे के ६ क्षेत्रों का विस्तृत विवरण',
      potencyTitle: 'क्षमता व सेवन संदर्भ',
      dietTitle: 'आहार व जीवनशैली सुझाव',
      saveThumbLabel: 'एन्क्रिप्टेड दैनिकी में छोटा निजी थंबनेल फोटो भी सहेजें',
      saveJournalBtn: 'दैनिकी में सहेजें',
      savedJournalBtn: 'दैनिकी में सहेजा गया',
      askAssistantBtn: 'वेद सहायक से आगे पूछें',
      cameraDenied: 'इस डिवाइस पर कैमरा अनुमति नहीं मिली। कृपया फोटो अपलोड करें विकल्प चुनें।',
      invalidFile: 'कृपया सही इमेज फाइल (JPG, PNG, या WebP) चुनें।',
      aiFailedFallback: 'ऑनलाइन AI स्कैन अभी उपलब्ध नहीं है (ऑफलाइन या सर्वर संपर्क बाधित)। नीचे आपका ऑफलाइन विवरण तैयार है।',
    },
    pa: {
      heading: 'ਆਫ਼ਲਾਈਨ ਫੇਸ ਫੋਟੋ ਜਾਂਚ (ਮੁਖਾਕ੍ਰਿਤੀ ਸਕੈਨ)',
      sub: 'ਤੁਹਾਡੇ ਫੋਨ ਤੇ ਹੀ 6 ਚਿਹਰਾ ਖੇਤਰਾਂ ਦੀ ਜਾਂਚ · ਬਿਨਾਂ ਇੰਟਰਨੈੱਟ · ਡਿਫਾਲਟ ਤੌਰ ਤੇ ਅੱਪਲੋਡ ਨਹੀਂ',
      uploadBtn: 'ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ',
      cameraBtn: 'ਸੈਲਫੀ ਲਓ',
      captureBtn: 'ਫੋਟੋ ਖਿੱਚੋ',
      cancelCam: 'ਰੱਦ ਕਰੋ',
      tips: 'ਵਧੀਆ ਨਤੀਜਿਆਂ ਲਈ: ਦਿਨ ਦੀ ਕੁਦਰਤੀ ਰੋਸ਼ਨੀ · ਸਿੱਧਾ ਚਿਹਰਾ · ਐਨਕ ਤੇ ਫਿਲਟਰ ਹਟਾਓ',
      privacyShort: 'ਪੂਰੀ ਨਿੱਜਤਾ: ਤੁਹਾਡੀ ਫੋਟੋ ਸਿਰਫ਼ ਫੋਨ ਦੀ ਮੈਮੋਰੀ ਚ ਰਹਿੰਦੀ ਹੈ, ਜਦੋਂ ਤੱਕ ਤੁਸੀਂ ਆਨਲਾਈਨ AI ਸਕੈਨ ਨਾ ਦਬਾਓ ਕਿਤੇ ਨਹੀਂ ਭੇਜੀ ਜਾਂਦੀ।',
      analyzing: 'ਤੁਹਾਡੇ ਫੋਨ ਤੇ 6 ਚਿਹਰਾ ਖੇਤਰਾਂ ਦੀ ਜਾਂਚ ਹੋ ਰਹੀ ਹੈ...',
      overlayOn: 'ਚਿੰਨ੍ਹ ਦਿਖਾਓ',
      overlayOff: 'ਚਿੰਨ੍ਹ ਲੁਕਾਓ',
      clearPhoto: 'ਫੋਟੋ ਹਟਾਓ',
      newScan: 'ਨਵੀਂ ਫੋਟੋ',
      centerFace: 'ਚਿਹਰਾ ਕੇਂਦਰਿਤ ਕਰੋ',
      zoomLabel: 'ਜ਼ੂਮ',
      panHint: 'ਡਰੈਗ ਕਰਕੇ ਫੋਟੋ ਸੈੱਟ ਕਰੋ · ਸਹੀ ਕਰਨ ਲਈ ਚਿਹਰਾ ਕੇਂਦਰਿਤ ਕਰੋ ਦਬਾਓ',
      autoDetected: 'ਚਿਹਰਾ ਸਵੈ-ਸੰਰੇਖਿਤ ਤੇ ਕੇਂਦਰਿਤ',
      downloadPdf: 'PDF ਡਾਊਨਲੋਡ ਕਰੋ',
      savePng: 'ਇਮੇਜ ਸੇਵ ਕਰੋ',
      exporting: 'ਐਕਸਪੋਰਟ ਹੋ ਰਿਹਾ ਹੈ...',
      verifyHeading: 'ਸ਼ੀਸ਼ੇ ਚ ਦਿਸਣ ਵਾਲੇ ਲੱਛਣਾਂ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ',
      verifySub: 'ਰੋਸ਼ਨੀ ਕਰਕੇ ਬਾਰੀਕ ਲਕੀਰਾਂ ਜਾਂ ਬੁੱਲ੍ਹਾਂ ਦਾ ਸੁੱਕਾਪਨ ਲੁਕ ਸਕਦਾ ਹੈ। ਹੇਠਾਂ ਮਿਲਦੇ ਸੰਕੇਤਾਂ ਤੇ ਟੈਪ ਕਰੋ—ਦਵਾਈ ਸੂਚੀ ਤੁਰੰਤ ਅਪਡੇਟ ਹੋਵੇਗੀ।',
      enhancedAiBtn: 'ਵਿਕਲਪਿਕ ਆਨਲਾਈਨ AI ਸਕੈਨ',
      aiLoading: 'ਵਿਕਲਪਿਕ ਆਨਲਾਈਨ AI ਜਾਂਚ ਚੱਲ ਰਹੀ ਹੈ...',
      aiOnlineNote: 'ਆਨਲਾਈਨ AI ਸਕੈਨ ਸਿਰਫ਼ ਉਦੋਂ ਚੱਲਦਾ ਹੈ ਜਦੋਂ ਇੰਟਰਨੈੱਟ ਹੋਵੇ ਅਤੇ ਤੁਸੀਂ ਇਹ ਬਟਨ ਦਬਾਓ।',
      offlineActive: '100% ਆਫ਼ਲਾਈਨ ਵਿਸ਼ਲੇਸ਼ਣ ਸਰਗਰਮ',
      aiActive: 'ਆਨਲਾਈਨ AI ਵਿਸ਼ਲੇਸ਼ਣ ਸਰਗਰਮ',
      topSaltsTitle: 'ਢੁਕਵੇਂ ਬਾਇਓਕੈਮਿਕ ਲੂਣ',
      primaryLabel: 'ਮੁੱਖ ਲੂਣ',
      supportiveLabel: 'ਸਹਾਇਕ ਲੂਣ',
      viewInPothi: 'ਪੋਥੀ ਚ ਦੇਖੋ',
      bioCombTitle: 'ਢੁਕਵੇਂ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ',
      openBioComb: 'ਬਾਇਓ-28 ਦੇਖੋ',
      zoneBreakdownTitle: 'ਚਿਹਰੇ ਦੇ 6 ਖੇਤਰਾਂ ਦਾ ਵਿਸਤ੍ਰਿਤ ਵੇਰਵਾ',
      potencyTitle: 'ਸ਼ਕਤੀ ਤੇ ਵਰਤੋਂ ਜਾਣਕਾਰੀ',
      dietTitle: 'ਖੁਰਾਕ ਤੇ ਜੀਵਨਸ਼ੈਲੀ ਸੁਝਾਅ',
      saveThumbLabel: 'ਏਨਕ੍ਰਿਪਟਡ ਡਾਇਰੀ ਚ ਛੋਟਾ ਨਿੱਜੀ ਫੋਟੋ ਥੰਬਨੇਲ ਵੀ ਸੁਰੱਖਿਅਤ ਕਰੋ',
      saveJournalBtn: 'ਡਾਇਰੀ ਚ ਸੇਵ ਕਰੋ',
      savedJournalBtn: 'ਡਾਇਰੀ ਚ ਸੇਵ ਹੋ ਗਿਆ',
      askAssistantBtn: 'ਵੇਦ ਸਹਾਇਕ ਨੂੰ ਪੁੱਛੋ',
      cameraDenied: 'ਇਸ ਡਿਵਾਈਸ ਤੇ ਕੈਮਰਾ ਮਨਜ਼ੂਰੀ ਨਹੀਂ ਮਿਲੀ। ਕਿਰਪਾ ਕਰਕੇ ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ ਵਰਤੋ।',
      invalidFile: 'ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਫੋਟੋ ਫਾਈਲ (JPG, PNG, WebP) ਚੁਣੋ।',
      aiFailedFallback: 'ਆਨਲਾਈਨ AI ਸਕੈਨ ਹੁਣ ਉਪਲਬਧ ਨਹੀਂ ਹੈ। ਹੇਠਾਂ ਤੁਹਾਡੀ ਆਫ਼ਲਾਈਨ ਰਿਪੋਰਟ ਤਿਆਰ ਹੈ।',
    },
  }[lang];

  const handleCenterFace = (boundsOverride?: NormalizedFaceBounds | null) => {
    const activeBounds = boundsOverride !== undefined ? boundsOverride : detectedBounds;
    if (activeBounds) {
      const offsetX = (0.5 - (activeBounds.x + activeBounds.width / 2)) * 260;
      const offsetY = (0.45 - (activeBounds.y + activeBounds.height / 2)) * 325;
      const autoZoom =
        activeBounds.width < 0.45
          ? Math.min(2.0, Math.max(1.15, 0.58 / activeBounds.width))
          : 1.0;
      setPan({ x: Math.round(offsetX * autoZoom), y: Math.round(offsetY * autoZoom) });
      setZoom(Number(autoZoom.toFixed(2)));
    } else {
      setPan({ x: 0, y: 0 });
      setZoom(1.0);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore synthetic/inactive capture errors
    }
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      startPanX: pan.x,
      startPanY: pan.y,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPan({
      x: dragStartRef.current.startPanX + dx,
      y: dragStartRef.current.startPanY + dy,
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    dragStartRef.current = null;
    setIsDragging(false);
  };

  const runOfflineScan = async (normalizedDataUrl: string) => {
    setIsAnalyzing(true);
    setErrorMsg(null);
    setAiNotice(null);
    setAiReportOverride(null);
    setSavedNotice(false);
    try {
      const [result, bounds] = await Promise.all([
        analyzeFaceImageOffline(normalizedDataUrl),
        detectFaceBoundsOffline(normalizedDataUrl),
      ]);
      setZoneMetrics(result.metrics);
      setLighting(result.lighting);
      setSelectedChips(result.suggestedChips);
      setFocusedZone(null);
      setExpandedZone(
        result.suggestedChips.length > 0
          ? FACE_SIGN_CHIPS.find((c) => c.id === result.suggestedChips[0])?.zone || 'forehead'
          : 'forehead'
      );
      setDetectedBounds(bounds);
      handleCenterFace(bounds);
      playChime?.();
    } catch {
      setErrorMsg(t.invalidFile);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg(t.invalidFile);
      return;
    }
    stopCamera();
    try {
      const normalized = await createNormalizedFaceDataUrl(file, 640);
      setPhotoDataUrl(normalized);
      await runOfflineScan(normalized);
    } catch {
      setErrorMsg(t.invalidFile);
    }
  };

  const handleOpenCamera = async () => {
    setErrorMsg(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      selfieInputRef.current?.click();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 640 },
          height: { ideal: 800 },
        },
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
      selfieInputRef.current?.click();
    }
  };

  const handleCaptureSelfie = async () => {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0) return;

    const canvas = document.createElement('canvas');
    const ratio = video.videoWidth > 640 ? 640 / video.videoWidth : 1;
    canvas.width = Math.round(video.videoWidth * ratio);
    canvas.height = Math.round(video.videoHeight * ratio);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Mirror horizontally so the captured selfie feels natural like a mirror
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.86);
    stopCamera();
    setPhotoDataUrl(dataUrl);
    await runOfflineScan(dataUrl);
  };

  const handleClear = () => {
    stopCamera();
    setPhotoDataUrl(null);
    setZoneMetrics(null);
    setLighting(null);
    setSelectedChips([]);
    setAiReportOverride(null);
    setErrorMsg(null);
    setAiNotice(null);
    setSavedNotice(false);
    setFocusedZone(null);
  };

  const handleToggleChip = (chipId: FaceSignChipId) => {
    setAiReportOverride(null);
    setSavedNotice(false);
    setSelectedChips((prev) =>
      prev.includes(chipId) ? prev.filter((id) => id !== chipId) : [...prev, chipId]
    );
    playChime?.();
  };

  const handleRunOptionalAiScan = async () => {
    if (!photoDataUrl || isAiLoading) return;
    setIsAiLoading(true);
    setAiNotice(null);
    try {
      const response = await fetch('/api/facial-diagnosis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageDataUrl: photoDataUrl,
          lang,
          confirmedSigns: selectedChips,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data?.report) {
        setAiNotice(typeof data?.message === 'string' ? data.message : t.aiFailedFallback);
        return;
      }

      const aiRep = data.report as Partial<FaceDiagnosisReport>;
      const baseReport = buildFaceDiagnosisReport(
        zoneMetrics || [],
        lighting || {
          status: 'good',
          avgLuminance: 140,
          message: { en: '', hi: '', pa: '' },
        },
        selectedChips,
        'ai'
      );

      setAiReportOverride({
        ...baseReport,
        engine: 'ai',
        analyzedAt: new Date().toISOString(),
        summary: aiRep.summary || baseReport.summary,
        topSalts:
          Array.isArray(aiRep.topSalts) && aiRep.topSalts.length > 0
            ? aiRep.topSalts
            : baseReport.topSalts,
        bioCombinations:
          Array.isArray(aiRep.bioCombinations) && aiRep.bioCombinations.length > 0
            ? aiRep.bioCombinations
            : baseReport.bioCombinations,
        zoneRows:
          Array.isArray(aiRep.zoneRows) && aiRep.zoneRows.length > 0
            ? aiRep.zoneRows
            : baseReport.zoneRows,
        potencyGuidance: aiRep.potencyGuidance || baseReport.potencyGuidance,
        dietLifestyleTips: aiRep.dietLifestyleTips || baseReport.dietLifestyleTips,
      });
      playChime?.();
    } catch {
      setAiNotice(t.aiFailedFallback);
    } finally {
      setIsAiLoading(false);
    }
  };

  const report: FaceDiagnosisReport | null = useMemo(() => {
    if (!zoneMetrics || !lighting) return null;
    if (aiReportOverride) return aiReportOverride;
    return buildFaceDiagnosisReport(zoneMetrics, lighting, selectedChips, 'offline');
  }, [zoneMetrics, lighting, selectedChips, aiReportOverride]);

  const handleSaveToJournal = async () => {
    if (!report || report.topSalts.length === 0) return;
    try {
      const { patientName, age: patientAge, gender: patientGender, prakriti } =
        resolvePatientDemographics(lang);

      const primarySalt = report.topSalts[0];
      const saltSummary = report.topSalts
        .map((s) => formatSaltLabel(s.saltId, lang, s.role))
        .join(', ');
      const bcPrefix =
        lang === 'hi'
          ? 'बायो-कॉम्बिनेशन'
          : lang === 'pa'
          ? 'ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ'
          : 'Bio-Combination';
      const bcSummary = report.bioCombinations.length
        ? ` | ${bcPrefix}: ${report.bioCombinations.map((b) => b.code).join(', ')}`
        : '';

      const thumbnail =
        saveThumbnailOptIn && photoDataUrl
          ? await createCompressedThumbnail(photoDataUrl, 140)
          : undefined;

      const entry: PatientNotebookEntry = {
        id: 'face_scan_' + Date.now(),
        patientName,
        age: patientAge,
        gender: patientGender,
        primaryComplaint: buildFaceComplaintText(
          report.detectedChipIds,
          (id) => FACE_SIGN_CHIPS.find((c) => c.id === id)?.label[lang] || id,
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
        followUpNotes: `${saltSummary}${bcSummary}`,
        consultationDate: new Date().toLocaleDateString(
          lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US',
          { year: 'numeric', month: 'short', day: 'numeric' }
        ),
        updatedAt: new Date().toISOString(),
        prakriti,
        customClinicalNotes: `${report.summary[lang]} | ${report.potencyGuidance[lang]}`,
        ...(thumbnail ? { photoThumbnail: thumbnail } : {}),
      };

      const existing = (await loadSecureNotebook()) || [];
      await saveSecureNotebook([entry, ...existing]);
      setSavedNotice(true);
      playChime?.();
      setTimeout(() => setSavedNotice(false), 3500);
    } catch {
      // ignore storage errors gracefully
    }
  };

  const handleAskAssistant = () => {
    if (!report || !onOpenAssistantWithContext) return;
    const chipNames = report.detectedChipIds
      .map((id) => FACE_SIGN_CHIPS.find((c) => c.id === id)?.label[lang] || id)
      .slice(0, 4)
      .join(', ');
    const saltNames = report.topSalts
      .slice(0, 2)
      .map((s) => TISSUE_SALTS.find((ts) => ts.id === s.saltId)?.latinName || s.saltId)
      .join(', ');

    const prompt =
      lang === 'hi'
        ? `मेरे चेहरे के विश्लेषण में ये संकेत मिले हैं: ${chipNames}। सुझाए गए मुख्य लवण: ${saltNames}। कृपया सटीक मिलान व देखभाल मार्गदर्शन बताएं।`
        : lang === 'pa'
        ? `ਮੇਰੇ ਚਿਹਰੇ ਦੀ ਜਾਂਚ ਚ ਇਹ ਸੰਕੇਤ ਮਿਲੇ ਹਨ: ${chipNames}। ਸੁਝਾਏ ਮੁੱਖ ਲੂਣ: ${saltNames}। ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਸਲਾਹ ਦਿਓ।`
        : `My face photo analysis showed these indicators: ${chipNames}. Top suggested salts: ${saltNames}. Please guide me further.`;
    onOpenAssistantWithContext(prompt);
  };

  const handleSelectZoneOnPhoto = (zone: FacialZoneKey) => {
    setFocusedZone(zone);
    setExpandedZone(zone);
    playChime?.();
  };

  const handleToggleSpeakReport = () => {
    if (!report) return;
    if (isSpeaking) {
      stopTts();
      setIsSpeaking(false);
      return;
    }
    const saltNames = report.topSalts
      .map((s) => TISSUE_SALTS.find((ts) => ts.id === s.saltId)?.latinName || s.saltId)
      .join(', ');
    const text = `${report.summary[lang]} ${saltNames ? `${t.topSaltsTitle}: ${saltNames}.` : ''} ${report.potencyGuidance[lang]}`;
    setIsSpeaking(true);
    const ok = speakText(text, lang, {
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
    if (!ok) setIsSpeaking(false);
  };

  const handleExportPdf = async () => {
    const el = document.getElementById('face-diagnosis-report-card');
    if (!el) return;
    setIsExportingPdf(true);
    await exportElementAsPdf(el, `Biochemic_Face_Diagnosis_${new Date().toISOString().slice(0, 10)}`, {
      title: 'Biochemic Face Diagnosis Report',
    });
    setIsExportingPdf(false);
  };

  const handleExportPng = async () => {
    const el = document.getElementById('face-diagnosis-report-card');
    if (!el) return;
    setIsExportingPng(true);
    await exportElementAsPng(el, `Biochemic_Face_Diagnosis_${new Date().toISOString().slice(0, 10)}`);
    setIsExportingPng(false);
  };

  return (
    <section
      aria-label={t.heading}
      className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-4 sm:p-5 pt-4 sm:pt-5 space-y-4 overflow-visible"
    >
      {/* Emergency Red-Flag Notice */}
      <EmergencySafetyBanner lang={lang} compact />

      {/* Clean Header with safe padding and responsive action buttons row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[var(--border-color)] pb-3.5 pt-1">
        <div className="min-w-0 flex-1">
          <h3 className="text-base sm:text-lg font-bold font-serif text-[var(--text-main)] leading-snug">
            {t.heading}
          </h3>
          <p className="text-xs text-[var(--text-muted)] mt-1 leading-normal break-words">
            {t.sub}
          </p>
        </div>

        {(photoDataUrl || cameraOpen) && (
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[var(--bg-card-sub)] hover:bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs font-semibold text-[var(--text-main)] flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors active:scale-95"
            >
              <RefreshCw className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>{t.newScan}</span>
            </button>
            {photoDataUrl && !cameraOpen && (
              <button
                type="button"
                onClick={() => handleCenterFace()}
                className="min-h-[38px] px-3 py-1.5 rounded-xl bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/30 text-xs font-semibold text-teal-800 dark:text-teal-300 flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors active:scale-95"
                title={t.centerFace}
              >
                <Move className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                <span>{t.centerFace}</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleClear}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-xs font-semibold text-rose-700 dark:text-rose-300 flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors active:scale-95"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{t.clearPhoto}</span>
            </button>
          </div>
        )}
      </div>

      {/* Hidden Gallery & Front Selfie Inputs */}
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

      {/* Error Notice */}
      {errorMsg && (
        <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/25 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Initial Empty / Camera Mode */}
      {!photoDataUrl && !cameraOpen && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-5 flex flex-col items-center justify-center rounded-2xl border border-dashed border-amber-500/40 bg-[var(--bg-card-sub)] p-5 text-center aspect-[4/3] md:aspect-[4/4.2] max-w-[300px] mx-auto w-full">
            {/* Minimal clean face-guide SVG illustration */}
            <svg
              viewBox="0 0 120 140"
              className="w-24 h-28 text-amber-700/70 dark:text-amber-400/70"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <ellipse cx="60" cy="68" rx="38" ry="50" strokeDasharray="5 5" />
              <path d="M36 56c4-4 10-4 14 0" strokeLinecap="round" />
              <path d="M70 56c4-4 10-4 14 0" strokeLinecap="round" />
              <path d="M60 56v22l-5 4h10" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M46 93c8 6 20 6 28 0" strokeLinecap="round" />
            </svg>
            <p className="text-[11px] text-[var(--text-muted)] mt-2 leading-relaxed">
              {t.tips}
            </p>
          </div>

          <div className="md:col-span-7 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="min-h-[52px] px-4 py-3 rounded-2xl bg-[var(--accent-primary)] hover:opacity-95 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer transition-opacity active:scale-[0.98]"
              >
                <Upload className="w-4 h-4 shrink-0" />
                <span className="whitespace-nowrap">{t.uploadBtn}</span>
              </button>
              <button
                type="button"
                onClick={handleOpenCamera}
                className="min-h-[52px] px-4 py-3 rounded-2xl bg-[var(--bg-card-sub)] hover:bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-main)] font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors active:scale-[0.98]"
              >
                <Camera className="w-4 h-4 shrink-0 text-amber-700 dark:text-amber-400" />
                <span className="whitespace-nowrap">{t.cameraBtn}</span>
              </button>
            </div>

            <div className="flex items-start gap-2 text-[11px] text-[var(--text-muted)] leading-relaxed pt-1">
              <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-700 dark:text-emerald-400 mt-0.5" />
              <span>{t.privacyShort}</span>
            </div>
          </div>
        </div>
      )}

      {/* Live Front-Camera Selfie View */}
      {cameraOpen && (
        <div className="space-y-3 max-w-sm mx-auto">
          <div className="relative rounded-2xl overflow-hidden bg-black aspect-[4/5] w-full border border-amber-400/40">
            <video
              ref={videoRef}
              playsInline
              muted
              autoPlay
              className="w-full h-full object-cover -scale-x-100"
            />
            {/* SVG Oval Face & 6-Zone Alignment Framing Guide */}
            <svg
              viewBox="0 0 320 400"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <ellipse
                cx="160"
                cy="196"
                rx="105"
                ry="140"
                fill="none"
                stroke="#FCD34D"
                strokeWidth="2.5"
                strokeDasharray="8 6"
              />
              <line x1="85" y1="154" x2="235" y2="154" stroke="#FCD34D" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="95" y1="268" x2="225" y2="268" stroke="#FCD34D" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="4 4" />
            </svg>
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-center">
              <p className="text-[11px] text-white/95">{t.tips}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleCaptureSelfie}
              className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-[var(--accent-primary)] text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span>{t.captureBtn}</span>
            </button>
            <button
              type="button"
              onClick={stopCamera}
              className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>{t.cancelCam}</span>
            </button>
          </div>
        </div>
      )}

      {/* Analyzed Photo + Live 2-Column Workspace */}
      {photoDataUrl && !cameraOpen && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column: Portrait + Interactive 6-Zone Map + Confirmation Chips */}
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-2.5">
              <div
                className="relative rounded-2xl overflow-hidden bg-black/95 aspect-[4/5] w-full max-w-[340px] mx-auto border border-[var(--border-color)] select-none touch-none cursor-grab active:cursor-grabbing shadow-inner"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
              >
                {/* Transformed Pan & Zoom Image + Dynamic Zone Markers */}
                <div
                  style={{
                    transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                    transformOrigin: 'center center',
                    width: '100%',
                    height: '100%',
                    transition: isDragging ? 'none' : 'transform 0.15s ease-out',
                  }}
                  className="relative w-full h-full"
                >
                  <img
                    src={photoDataUrl}
                    alt="Uploaded face for offline biochemic observation"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover pointer-events-none"
                    draggable={false}
                  />

                  {/* 6 Dynamic Facial Zone Overlay Boxes pinned to detected face */}
                  {showZoneOverlay &&
                    ZONE_OVERLAY_METADATA.map((ov) => {
                      const isActive = focusedZone === ov.zone;
                      const hasHit = selectedChips.some(
                        (cid) => FACE_SIGN_CHIPS.find((c) => c.id === cid)?.zone === ov.zone
                      );
                      const style = computeZoneStyle(ov.zone, detectedBounds);
                      return (
                        <button
                          key={ov.zone}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectZoneOnPhoto(ov.zone);
                          }}
                          style={style}
                          aria-label={ov.short[lang]}
                          className={`absolute rounded-xl border transition-all cursor-pointer flex items-end justify-center pb-0.5 pointer-events-auto ${
                            isActive
                              ? 'border-amber-300 bg-amber-400/30 ring-2 ring-amber-300/80 shadow-md'
                              : hasHit
                              ? 'border-amber-400/90 bg-amber-400/15 hover:bg-amber-400/25'
                              : 'border-white/60 bg-white/10 hover:bg-white/20'
                          }`}
                        >
                          <span className="text-[10px] font-semibold text-white bg-black/65 px-1.5 py-0.5 rounded shadow-sm">
                            {ov.short[lang]}
                          </span>
                        </button>
                      );
                    })}
                </div>

                {/* Subtle Face Alignment Oval Guide */}
                <svg
                  viewBox="0 0 320 400"
                  className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
                  aria-hidden="true"
                >
                  <ellipse
                    cx="160"
                    cy="196"
                    rx="105"
                    ry="140"
                    fill="none"
                    stroke="#FCD34D"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                  <line x1="85" y1="154" x2="235" y2="154" stroke="#FCD34D" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="4 4" />
                  <line x1="95" y1="268" x2="225" y2="268" stroke="#FCD34D" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="4 4" />
                </svg>

                {isAnalyzing && (
                  <div className="absolute inset-0 bg-black/65 flex flex-col items-center justify-center text-white gap-2 z-20">
                    <Loader2 className="w-6 h-6 animate-spin text-amber-300" />
                    <span className="text-xs font-medium px-4 text-center">{t.analyzing}</span>
                  </div>
                )}
              </div>

              {/* Pan & Zoom Controls Toolbar */}
              <div className="w-full max-w-[340px] mx-auto p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-2 shadow-2xs">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-1 min-w-0">
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.max(1.0, Number((z - 0.2).toFixed(1))))}
                      className="min-h-[32px] w-8 rounded-lg bg-[var(--bg-card-sub)] hover:bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-main)] flex items-center justify-center cursor-pointer transition-colors active:scale-95"
                      title={t.zoomLabel}
                    >
                      <ZoomOut className="w-3.5 h-3.5" />
                    </button>
                    <input
                      type="range"
                      min="1.0"
                      max="3.0"
                      step="0.1"
                      value={zoom}
                      onChange={(e) => setZoom(parseFloat(e.target.value))}
                      className="flex-1 accent-teal-800 h-1.5 bg-stone-300 dark:bg-stone-700 rounded-lg cursor-pointer"
                      aria-label={t.zoomLabel}
                    />
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.min(3.0, Number((z + 0.2).toFixed(1))))}
                      className="min-h-[32px] w-8 rounded-lg bg-[var(--bg-card-sub)] hover:bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-main)] flex items-center justify-center cursor-pointer transition-colors active:scale-95"
                      title={t.zoomLabel}
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[11px] font-mono text-[var(--text-muted)] w-8 text-right tabular-nums">
                      {zoom.toFixed(1)}x
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCenterFace()}
                    className="min-h-[32px] px-2.5 py-1 rounded-lg bg-teal-500/10 hover:bg-teal-500/20 text-teal-800 dark:text-teal-300 border border-teal-500/30 text-[11px] font-semibold flex items-center gap-1 cursor-pointer shrink-0 transition-colors active:scale-95"
                  >
                    <Move className="w-3 h-3" />
                    <span>{t.centerFace}</span>
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-[var(--border-color)] pt-1.5">
                  <button
                    type="button"
                    onClick={() => setShowZoneOverlay((v) => !v)}
                    className="min-h-[32px] px-2.5 py-1 rounded-lg bg-[var(--bg-card-sub)] hover:bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--accent-primary)] font-bold text-xs flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5 shrink-0" />
                    <span>{showZoneOverlay ? t.overlayOff : t.overlayOn}</span>
                  </button>
                  <span className="text-[10px] text-[var(--text-muted)] truncate text-right">
                    {detectedBounds ? t.autoDetected : t.panHint}
                  </span>
                </div>
              </div>
            </div>

            {/* Step 2: Interactive Visual Confirmation Chips */}
            <div className="space-y-2 pt-2 border-t border-[var(--border-color)]">
              <div>
                <h4 className="text-sm font-bold font-serif text-[var(--text-main)]">
                  {t.verifyHeading}
                </h4>
                <p className="text-[11px] text-[var(--text-muted)] mt-0.5 leading-relaxed">
                  {t.verifySub}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {FACE_SIGN_CHIPS.map((chip) => {
                  const active = selectedChips.includes(chip.id);
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => handleToggleChip(chip.id)}
                      className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-medium text-left transition-colors cursor-pointer flex items-center gap-1.5 ${
                        active
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'bg-[var(--bg-card-sub)] text-[var(--text-main)] border border-[var(--border-color)] hover:bg-[var(--bg-secondary)]'
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                      <span>{chip.label[lang]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Online AI Enhancement */}
            <div className="pt-2 border-t border-[var(--border-color)] space-y-1.5">
              <button
                type="button"
                onClick={handleRunOptionalAiScan}
                disabled={isAiLoading}
                className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[var(--bg-card-sub)] hover:bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs font-semibold text-[var(--text-main)] flex items-center justify-center gap-2 cursor-pointer transition-colors disabled:opacity-60"
              >
                {isAiLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{t.aiLoading}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <span>{t.enhancedAiBtn}</span>
                  </>
                )}
              </button>
              <p className="text-[11px] text-[var(--text-muted)] text-center">
                {t.aiOnlineNote}
              </p>
              {aiNotice && (
                <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-[11px] text-amber-900 dark:text-amber-200 flex items-start gap-2">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-600" />
                  <span>{aiNotice}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Full Detailed Report (1 + 2 + 3) */}
          {report && (
            <div id="face-diagnosis-report-card" className="lg:col-span-7 space-y-5 bg-[var(--bg-card)] p-4 sm:p-5 rounded-3xl border border-[var(--border-color)]">
              {/* Summary & Lighting Quality */}
              <div className="space-y-2 pb-3 border-b border-[var(--border-color)]">
                <div className="flex items-start gap-2 text-xs text-[var(--text-muted)]">
                  <Sun
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      report.lighting.status === 'good'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-amber-600 dark:text-amber-400'
                    }`}
                  />
                  <span>
                    {report.lighting.message[lang]}
                    {' · '}
                    <span className="tabular-nums font-mono">
                      L {report.lighting.avgLuminance}
                    </span>
                  </span>
                </div>
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm text-[var(--text-main)] leading-relaxed font-medium">
                    {report.summary[lang]}
                  </p>
                  <button
                    type="button"
                    onClick={handleToggleSpeakReport}
                    className="shrink-0 min-h-[38px] min-w-[38px] px-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] flex items-center justify-center gap-1 text-xs font-semibold cursor-pointer"
                    aria-label={isSpeaking ? 'Stop reading' : 'Read aloud'}
                  >
                    {isSpeaking ? (
                      <VolumeX className="w-4 h-4 text-rose-600" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                    )}
                  </button>
                </div>
              </div>

              {/* 1. Top Matching Tissue Salts (Strictly Evidence-Based) */}
              {report.topSalts.length === 0 ? (
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-900 dark:text-amber-200 leading-relaxed space-y-1.5">
                  <p className="font-bold">
                    {lang === 'hi'
                      ? 'कोई अनुमानित दवा नहीं दिखाई गई (० पुष्ट संकेत)'
                      : lang === 'pa'
                      ? 'ਕੋਈ ਅਨੁਮਾਨਿਤ ਦਵਾਈ ਨਹੀਂ ਦਿਖਾਈ ਗਈ (0 ਪੁਸ਼ਟ ਸੰਕੇਤ)'
                      : 'No Blind Default Shown (0 Confirmed Signs)'}
                  </p>
                  <p>
                    {lang === 'hi'
                      ? 'कृपया दर्पण में देखकर नीचे दिए गए स्पष्ट संकेतों (जैसे सूखे होंठ, आंखों के नीचे छाया, तैलीय नाक, माथे की चमक) को चुनें। तभी प्रामाणिक डॉ. शूस्लर लवण मिलान दिखेगा।'
                      : lang === 'pa'
                      ? 'ਕਿਰਪਾ ਕਰਕੇ ਸ਼ੀਸ਼ੇ ਵਿੱਚ ਦੇਖ ਕੇ ਹੇਠਾਂ ਦਿੱਤੇ ਸਾਫ਼ ਸੰਕੇਤ (ਜਿਵੇਂ ਸੁੱਕੇ ਬੁੱਲ੍ਹ, ਅੱਖਾਂ ਹੇਠ ਛਾਂ, ਤੇਲੀ ਨੱਕ) ਚੁਣੋ।'
                      : 'Please check your face in natural daylight and select any clearly visible sign chips on the left to display evidence-based Dr. Schüssler tissue salt matches.'}
                  </p>
                </div>
              ) : (
              <div className="space-y-2.5">
                <h4 className="text-sm font-bold font-serif text-[var(--text-main)]">
                  {t.topSaltsTitle}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {report.topSalts.map((match) => {
                    const salt = TISSUE_SALTS.find((s) => s.id === match.saltId);
                    if (!salt) return null;
                    return (
                      <div
                        key={match.saltId}
                        className="p-3 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex flex-col justify-between gap-2.5"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-12 h-12 rounded-xl p-1 bg-white/90 border border-amber-500/20 shrink-0">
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
                              <span>
                                {match.role === 'primary'
                                  ? t.primaryLabel
                                  : t.supportiveLabel}
                              </span>
                              <span aria-hidden="true"> · </span>
                              <span className="font-mono tabular-nums">#{salt.number}</span>
                            </div>
                            <h5 className="text-sm font-bold font-serif text-[var(--text-main)] truncate">
                              {salt.latinName}
                            </h5>
                            <p className="text-[11px] text-[var(--text-muted)] truncate">
                              {salt.commonName[lang]} · {salt.chemicalFormula}
                            </p>
                          </div>
                        </div>

                        <p className="text-xs text-[var(--text-main)] leading-relaxed">
                          {match.reason[lang]}
                        </p>

                        <button
                          type="button"
                          onClick={() => onNavigateVault('pothi', salt.id)}
                          className="self-start min-h-[36px] text-xs font-semibold text-[var(--accent-primary)] hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>{t.viewInPothi}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
              )}

              {/* 2. Relevant Bio-Combinations */}
              {report.bioCombinations.length > 0 && (
                <div className="space-y-2 pt-3 border-t border-[var(--border-color)]">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold font-serif text-[var(--text-main)]">
                      {t.bioCombTitle}
                    </h4>
                    <button
                      type="button"
                      onClick={() => onNavigateVault('biocombinations')}
                      className="text-xs font-semibold text-[var(--accent-primary)] hover:underline flex items-center gap-1 cursor-pointer min-h-[36px]"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>{t.openBioComb}</span>
                    </button>
                  </div>
                  <div className="divide-y divide-[var(--border-color)]">
                    {report.bioCombinations.map((bc) => {
                      const bcInfo = BIO_COMBINATIONS.find((x) => x.code === bc.code);
                      return (
                        <div key={bc.code} className="py-2 flex flex-col gap-0.5">
                          <div className="text-xs font-bold text-[var(--text-main)]">
                            <span className="font-mono tabular-nums">{bc.code}</span>
                            {bcInfo && (
                              <>
                                <span aria-hidden="true"> · </span>
                                <span>{bcInfo.title[lang]}</span>
                              </>
                            )}
                          </div>
                          <p className="text-xs text-[var(--text-muted)]">{bc.reason[lang]}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 3. Zone-by-Zone Breakdown (Expandable Hairline Rows) */}
              <div className="space-y-2 pt-3 border-t border-[var(--border-color)]">
                <h4 className="text-sm font-bold font-serif text-[var(--text-main)]">
                  {t.zoneBreakdownTitle}
                </h4>
                <div className="divide-y divide-[var(--border-color)] border-t border-b border-[var(--border-color)]">
                  {report.zoneRows.map((row) => {
                    const isOpen = expandedZone === row.zone;
                    const salt = TISSUE_SALTS.find((s) => s.id === row.matchedSaltId);
                    return (
                      <div key={row.zone}>
                        <button
                          type="button"
                          onClick={() => {
                            setExpandedZone(isOpen ? null : row.zone);
                            setFocusedZone(row.zone);
                          }}
                          className="w-full min-h-[48px] py-2.5 flex items-center justify-between gap-3 text-left cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="text-xs sm:text-sm font-semibold text-[var(--text-main)]">
                              {row.label[lang]}
                              <span className="text-[var(--text-muted)] font-normal">
                                {' · '}
                                {salt ? salt.latinName : row.matchedSaltId}
                              </span>
                            </div>
                            <div className="text-[11px] text-[var(--text-muted)] truncate tabular-nums">
                              {row.metricSummary[lang]}
                            </div>
                          </div>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="pb-3 space-y-1 text-xs text-[var(--text-main)]">
                            <p className="font-medium">{row.observedCue[lang]}</p>
                            <p className="text-[var(--text-muted)] leading-relaxed">
                              {row.tissueNote[lang]}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Potency, Diet, Pediatric Safety & Statutory Disclaimer */}
              <div className="space-y-3 pt-2 text-xs leading-relaxed">
                <div>
                  <h5 className="font-bold text-[var(--text-main)]">{t.potencyTitle}</h5>
                  <p className="text-[var(--text-muted)] mt-0.5">{report.potencyGuidance[lang]}</p>
                </div>

                <div>
                  <h5 className="font-bold text-[var(--text-main)]">{t.dietTitle}</h5>
                  <ul className="list-disc list-inside text-[var(--text-muted)] mt-0.5 space-y-0.5">
                    {report.dietLifestyleTips[lang].map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-amber-900 dark:text-amber-200 space-y-1.5">
                  <p className="font-medium">{report.pediatricSafety[lang]}</p>
                  <p className="text-[11px] opacity-90">{report.medicalDisclaimer[lang]}</p>
                </div>
              </div>

              {/* Privacy Opt-In Thumbnail & Primary Actions */}
              <div className="pt-3 border-t border-[var(--border-color)] space-y-3">
                <label className="flex items-start gap-2.5 text-xs text-[var(--text-main)] cursor-pointer select-none min-h-[40px]">
                  <input
                    type="checkbox"
                    checked={saveThumbnailOptIn}
                    onChange={(e) => setSaveThumbnailOptIn(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-amber-700 cursor-pointer"
                  />
                  <span>{t.saveThumbLabel}</span>
                </label>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    disabled={report.topSalts.length === 0}
                    onClick={handleSaveToJournal}
                    className={`flex-1 min-h-[48px] px-4 py-2.5 rounded-2xl text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                      savedNotice
                        ? 'bg-emerald-700 text-white'
                        : 'bg-[var(--accent-primary)] hover:opacity-95 text-white'
                    }`}
                  >
                    {savedNotice ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>{t.savedJournalBtn}</span>
                      </>
                    ) : (
                      <>
                        <BookmarkPlus className="w-4 h-4" />
                        <span>{t.saveJournalBtn}</span>
                      </>
                    )}
                  </button>

                  {onOpenAssistantWithContext && (
                    <button
                      type="button"
                      onClick={handleAskAssistant}
                      className="flex-1 min-h-[48px] px-4 py-2.5 rounded-2xl bg-[var(--bg-card-sub)] hover:bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-main)] text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                    >
                      <MessageSquareHeart className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                      <span>{t.askAssistantBtn}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
