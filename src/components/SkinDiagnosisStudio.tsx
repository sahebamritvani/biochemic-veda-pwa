import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Camera,
  Check,
  History,
  Layers,
  Loader2,
  MessageSquareHeart,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
  WifiOff,
  X,
} from 'lucide-react';
import { Language, PatientNotebookEntry, VaultTab } from '../types';
import { TISSUE_SALTS } from '../data/saltsData';
import { BIO_COMBINATIONS } from '../data/bioCombinationsData';
import { loadSecureNotebook, saveSecureNotebook } from '../utils/crypto';
import {
  formatFrequencyForLang,
  resolvePatientDemographics,
} from '../utils/caseRecordFormatting';
import {
  SKIN_BODY_AREAS,
  SKIN_SYMPTOMS,
  SkinBodyAreaId,
  SkinOpticalMetrics,
  SkinSymptomId,
  analyzeSkinImageOffline,
  buildSkinDiagnosisReport,
  compressSkinPhotoThumbnail,
  getSkinLightingNote,
} from '../utils/offlineSkinDiagnosis';
import { SaltImage } from './SaltImage';
import { speakText, stopTts } from '../utils/speechTts';

interface SkinDiagnosisStudioProps {
  lang: Language;
  onNavigateVault: (tab: VaultTab, preselectedSaltId?: string) => void;
  onOpenAssistantWithContext?: (promptText: string) => void;
  playChime?: () => void;
}

interface HealingTrackerRecord {
  id: string;
  bodyArea: SkinBodyAreaId;
  beforePhoto?: string;
  beforeDate?: string;
  afterPhoto?: string;
  afterDate?: string;
  note: string;
}

const HEALING_TRACKER_STORAGE_KEY = 'biochem_skin_healing_tracker_v1';

function localizePotencyLabel(potency: '6X' | '12X', lang: Language): string {
  if (lang === 'hi') return potency === '12X' ? '१२एक्स' : '६एक्स';
  if (lang === 'pa') return potency === '12X' ? '੧੨ਐਕਸ' : '੬ਐਕਸ';
  return potency;
}

function localizeBcCode(code: string, lang: Language): string {
  const num = code.replace(/\D+/g, '');
  if (lang === 'hi') {
    const devDigits = num.replace(/\d/g, (d) => '०१२३४५६७८९'[Number(d)]);
    return `बायो-कॉम्बिनेशन ${devDigits}`;
  }
  if (lang === 'pa') {
    const gurDigits = num.replace(/\d/g, (d) => '੦੧੨੩੪੫੬੭੮੯'[Number(d)]);
    return `ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ${gurDigits}`;
  }
  return code;
}

export const SkinDiagnosisStudio: React.FC<SkinDiagnosisStudioProps> = ({
  lang,
  onNavigateVault,
  onOpenAssistantWithContext,
  playChime,
}) => {
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [isScanning, setIsScanning] = useState(false);
  const [metrics, setMetrics] = useState<SkinOpticalMetrics | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [bodyArea, setBodyArea] = useState<SkinBodyAreaId>('general_skin');
  const [selectedSymptoms, setSelectedSymptoms] = useState<SkinSymptomId[]>([]);
  const [isDiabetic, setIsDiabetic] = useState(false);
  const [isSpreadingOrFever, setIsSpreadingOrFever] = useState(false);

  const [savedRxNotice, setSavedRxNotice] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Local Before & After Healing Tracker
  const [trackerRecords, setTrackerRecords] = useState<HealingTrackerRecord[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(HEALING_TRACKER_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [trackerNotice, setTrackerNotice] = useState<string | null>(null);
  const trackerAfterInputRef = useRef<{ recordId: string } | null>(null);

  const galleryInputRef = useRef<HTMLInputElement | null>(null);
  const nativeCameraInputRef = useRef<HTMLInputElement | null>(null);
  const trackerUploadRef = useRef<HTMLInputElement | null>(null);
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

  const persistTracker = (next: HealingTrackerRecord[]) => {
    setTrackerRecords(next);
    try {
      localStorage.setItem(HEALING_TRACKER_STORAGE_KEY, JSON.stringify(next));
    } catch {
      setTrackerNotice(t.storageFull);
    }
  };

  const t = {
    en: {
      heading: 'Skin & Body Part Diagnosis',
      sub: 'Dr. Schüssler 12 Tissue Salts & BC-20 guidance for allergies, rashes, boils, pimples & swelling',
      offlineBadge: '100% Offline Analysis',
      privacyNote:
        'Privacy Guarantee: Photos stay strictly on your device during this session and are never uploaded or stored on any external server.',
      photoGuide: 'Photo Guide: Use bright natural light, avoid flash glare, hold 15cm away.',
      captureBtn: 'Open Camera (Front / Back)',
      uploadBtn: 'Upload from Gallery',
      switchCamBtn: 'Switch Camera',
      frontLabel: 'Front Camera',
      backLabel: 'Back Camera',
      snapBtn: 'Capture Photo',
      cancelBtn: 'Cancel',
      clearBtn: 'Reset',
      scanning: 'Checking local skin color & surface lighting...',
      invalidFile: 'Please select a valid photo file.',
      areaHeading: '1. Select Body Area',
      symptomHeading: '2. Select Visible Skin Symptoms',
      symptomSub: 'Tap all symptoms clearly visible on the affected area:',
      safetyHeading: '3. Urgent Medical Safety Checks',
      diabeticLabel: 'Diabetic Patient?',
      feverSpreadingLabel: 'High Fever / Rapidly Spreading Redness?',
      yesLabel: 'Yes',
      noLabel: 'No',
      emptyTitle: 'No Skin Symptom Selected Yet',
      emptyBody:
        'Capture or upload a clear photo (optional) and select at least one visible symptom above to view matched Dr. Schüssler tissue salts and safety instructions.',
      cautionTitle: 'Caution & Warning',
      urgentBanner:
        'High-Priority Medical Alert: Because diabetes or high fever / rapidly spreading redness is selected, consult a qualified physician in person immediately.',
      saltsTitle: 'Matched Dr. Schüssler Tissue Salts (6X / 12X)',
      primary: 'Primary Salt',
      supportive: 'Supportive Salt',
      potencyPrefix: 'Potency:',
      dosagePrefix: 'Dosage:',
      viewPothi: 'Open in Pothi',
      bcTitle: 'Relevant Bio-Combinations',
      viewBc: 'View Formula',
      pasteTitle: 'External Paste Method',
      addSlipBtn: 'Add to Prescription Slip',
      addedSlipBtn: 'Added to Prescription Slip',
      openSlipLink: 'View Prescription Slip',
      askAssistant: 'Ask Veda Assistant',
      trackerHeading: 'Before & After Healing Tracker (On-Device)',
      trackerSub:
        'Save compressed recovery snapshots locally in your browser to compare healing progress over days.',
      saveBeforeBtn: 'Save Current Photo as Before',
      addAfterBtn: 'Add After Photo',
      saveAfterFromCurrent: 'Use Current Photo as After',
      beforeBadge: 'Before Photo',
      afterBadge: 'After Photo',
      noAfterYet: 'Awaiting follow-up photo',
      deleteRecord: 'Remove',
      savedBeforeMsg: 'Saved Before photo locally in browser storage.',
      savedAfterMsg: 'Updated After recovery photo locally.',
      needPhotoMsg: 'Capture or upload a photo first to save into the tracker.',
      storageFull: 'Browser storage limit reached. Remove an old comparison entry first.',
    },
    hi: {
      heading: 'त्वचा एवं अंग परीक्षण',
      sub: 'एलर्जी, दाने, चकत्ते, फोड़े, मुंहासे व सूजन हेतु डॉ. शूस्लर १२ लवण व बायो-कॉम्बिनेशन २० मार्गदर्शन',
      offlineBadge: '१००% ऑफ़लाइन विश्लेषण',
      privacyNote:
        'पूर्ण गोपनीयता: आपकी फोटो केवल आपके उपकरण व वर्तमान सत्र में सुरक्षित रहती है — किसी बाहरी सर्वर पर कभी सहेजी या भेजी नहीं जाती।',
      photoGuide: 'फोटो निर्देश: तेज़ प्राकृतिक दिन की रोशनी में बिना फ़्लैश चमक के, लगभग १५ सेमी दूर से स्पष्ट फोटो लें।',
      captureBtn: 'कैमरे से फोटो लें (आगे / पीछे)',
      uploadBtn: 'गैलरी से फोटो चुनें',
      switchCamBtn: 'कैमरा बदलें',
      frontLabel: 'आगे का कैमरा',
      backLabel: 'पीछे का कैमरा',
      snapBtn: 'फोटो खींचें',
      cancelBtn: 'रद्द करें',
      clearBtn: 'साफ़ करें',
      scanning: 'त्वचा के रंग व स्थानीय प्रकाश की जांच हो रही है...',
      invalidFile: 'कृपया एक मान्य फोटो चुनें।',
      areaHeading: '१. शरीर का प्रभावित अंग चुनें',
      symptomHeading: '२. दिखने वाले त्वचा लक्षण चुनें',
      symptomSub: 'प्रभावित भाग पर स्पष्ट दिखने वाले एक या अधिक लक्षण चुनें:',
      safetyHeading: '३. आवश्यक सुरक्षा जांच',
      diabeticLabel: 'मधुमेह रोगी',
      feverSpreadingLabel: 'तेज़ बुखार या तेज़ी से फैलती लाली?',
      yesLabel: 'हाँ',
      noLabel: 'नहीं',
      emptyTitle: 'अभी कोई त्वचा लक्षण नहीं चुना गया है',
      emptyBody:
        'कृपया ऊपर कम से कम एक स्पष्ट लक्षण चुनें (फोटो वैकल्पिक है) ताकि प्रामाणिक डॉ. शूस्लर लवण व सुरक्षा विधि दिख सके।',
      cautionTitle: 'सावधानी एवं चेतावनी',
      urgentBanner:
        'अत्यावश्यक चिकित्सा चेतावनी: मधुमेह रोगी या तेज़ बुखार व फैलती लाली चुने जाने के कारण कृपया तुरंत योग्य चिकित्सक से प्रत्यक्ष जांच कराएं।',
      saltsTitle: 'मेल खाने वाले डॉ. शूस्लर ऊतक लवण',
      primary: 'प्रमुख लवण',
      supportive: 'सहायक लवण',
      potencyPrefix: 'शक्ति:',
      dosagePrefix: 'मात्रा:',
      viewPothi: 'पोथी में देखें',
      bcTitle: 'उपयुक्त बायो-कॉम्बिनेशन',
      viewBc: 'संयोजन देखें',
      pasteTitle: 'बाहरी लेप विधि',
      addSlipBtn: 'पर्ची में जोड़ें',
      addedSlipBtn: 'पर्ची में जोड़ा गया',
      openSlipLink: 'पर्ची देखें',
      askAssistant: 'वेद सहायक से पूछें',
      trackerHeading: 'उपचार से पहले व बाद की प्रगति तालिका (केवल उपकरण में)',
      trackerSub: 'सुधार की तुलना करने के लिए फोटो को अपने उपकरण के ब्राउज़र में सुरक्षित सहेजें।',
      saveBeforeBtn: 'वर्तमान फोटो को पहले के रूप में सहेजें',
      addAfterBtn: 'बाद की फोटो जोड़ें',
      saveAfterFromCurrent: 'वर्तमान फोटो को बाद के रूप में जोड़ें',
      beforeBadge: 'पहले की स्थिति',
      afterBadge: 'बाद की स्थिति',
      noAfterYet: 'अनुवर्ती फोटो प्रतीक्षित',
      deleteRecord: 'हटाएं',
      savedBeforeMsg: 'पहले की स्थिति वाली फोटो सफलतापूर्वक ब्राउज़र में सहेजी गई।',
      savedAfterMsg: 'बाद की सुधार फोटो सफलतापूर्वक अपडेट की गई।',
      needPhotoMsg: 'तालिका में सहेजने के लिए पहले कैमरा या गैलरी से फोटो चुनें।',
      storageFull: 'ब्राउज़र मेमोरी भर गई है — कृपया कोई पुराना रिकॉर्ड हटाएं।',
    },
    pa: {
      heading: 'ਚਮੜੀ ਅਤੇ ਅੰਗ ਜਾਂਚ',
      sub: 'ਐਲਰਜੀ, ਦਾਣੇ, ਧੱਫੜ, ਫੋੜੇ, ਕਿੱਲ-ਮੁਹਾਸੇ ਤੇ ਸੋਜ ਲਈ ਡਾ. ਸ਼ੂਸਲਰ ੧੨ ਲੂਣ ਤੇ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ੨੦ ਜਾਣਕਾਰੀ',
      offlineBadge: '੧੦੦% ਆਫ਼ਲਾਈਨ ਜਾਂਚ',
      privacyNote:
        'ਪੂਰੀ ਗੁਪਤਤਾ: ਤੁਹਾਡੀ ਫੋਟੋ ਸਿਰਫ਼ ਤੁਹਾਡੇ ਫੋਨ ਅਤੇ ਮੌਜੂਦਾ ਸੈਸ਼ਨ ਵਿੱਚ ਰਹਿੰਦੀ ਹੈ — ਕਿਸੇ ਬਾਹਰੀ ਸਰਵਰ ਉੱਤੇ ਕਦੇ ਨਹੀਂ ਭੇਜੀ ਜਾਂਦੀ।',
      photoGuide: 'ਫੋਟੋ ਸਲਾਹ: ਤੇਜ਼ ਕੁਦਰਤੀ ਰੋਸ਼ਨੀ ਵਿੱਚ ਬਿਨਾਂ ਫਲੈਸ਼ ਚਮਕ ਦੇ, ਲਗਭਗ ੧੫ ਸੈਂਟੀਮੀਟਰ ਦੂਰ ਤੋਂ ਸਾਫ਼ ਫੋਟੋ ਲਓ।',
      captureBtn: 'ਕੈਮਰੇ ਨਾਲ ਫੋਟੋ ਲਓ (ਅੱਗੇ / ਪਿੱਛੇ)',
      uploadBtn: 'ਗੈਲਰੀ ਤੋਂ ਫੋਟੋ ਚੁਣੋ',
      switchCamBtn: 'ਕੈਮਰਾ ਬਦਲੋ',
      frontLabel: 'ਅੱਗੇ ਵਾਲਾ ਕੈਮਰਾ',
      backLabel: 'ਪਿੱਛੇ ਵਾਲਾ ਕੈਮਰਾ',
      snapBtn: 'ਫੋਟੋ ਖਿੱਚੋ',
      cancelBtn: 'ਰੱਦ ਕਰੋ',
      clearBtn: 'ਸਾਫ਼ ਕਰੋ',
      scanning: 'ਚਮੜੀ ਦੇ ਰੰਗ ਅਤੇ ਰੋਸ਼ਨੀ ਦੀ ਸਥਾਨਕ ਜਾਂਚ ਹੋ ਰਹੀ ਹੈ...',
      invalidFile: 'ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਫੋਟੋ ਚੁਣੋ।',
      areaHeading: '੧. ਸਰੀਰ ਦਾ ਹਿੱਸਾ ਚੁਣੋ',
      symptomHeading: '੨. ਦਿਸਣ ਵਾਲੇ ਚਮੜੀ ਲੱਛਣ ਚੁਣੋ',
      symptomSub: 'ਪ੍ਰਭਾਵਿਤ ਥਾਂ ਉੱਤੇ ਸਾਫ਼ ਦਿਸਣ ਵਾਲੇ ਇੱਕ ਜਾਂ ਵੱਧ ਲੱਛਣ ਚੁਣੋ:',
      safetyHeading: '੩. ਜ਼ਰੂਰੀ ਸੁਰੱਖਿਆ ਜਾਂਚ',
      diabeticLabel: 'ਸ਼ੂਗਰ ਰੋਗ',
      feverSpreadingLabel: 'ਤੇਜ਼ ਬੁਖਾਰ ਜਾਂ ਤੇਜ਼ੀ ਨਾਲ ਫੈਲਦੀ ਲਾਲੀ?',
      yesLabel: 'ਹਾਂ',
      noLabel: 'ਨਹੀਂ',
      emptyTitle: 'ਹਾਲੇ ਕੋਈ ਚਮੜੀ ਲੱਛਣ ਨਹੀਂ ਚੁਣਿਆ ਗਿਆ',
      emptyBody:
        'ਕਿਰਪਾ ਕਰਕੇ ਉੱਪਰ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਸਾਫ਼ ਲੱਛਣ ਚੁਣੋ (ਫੋਟੋ ਵਿਕਲਪਿਕ ਹੈ) ਤਾਂ ਜੋ ਢੁਕਵੇਂ ਡਾ. ਸ਼ੂਸਲਰ ਲੂਣ ਅਤੇ ਸੁਰੱਖਿਆ ਵਿਧੀ ਦਿਖਾਈ ਜਾ ਸਕੇ।',
      cautionTitle: 'ਸਾਵਧਾਨੀ ਅਤੇ ਚੇਤਾਵਨੀ',
      urgentBanner:
        'ਜ਼ਰੂਰੀ ਡਾਕਟਰੀ ਚੇਤਾਵਨੀ: ਸ਼ੂਗਰ ਰੋਗ ਜਾਂ ਤੇਜ਼ ਬੁਖਾਰ ਅਤੇ ਫੈਲਦੀ ਲਾਲੀ ਚੁਣੇ ਹੋਣ ਕਰਕੇ ਕਿਰਪਾ ਕਰਕੇ ਤੁਰੰਤ ਯੋਗ ਡਾਕਟਰ ਕੋਲੋਂ ਸਿੱਧੀ ਜਾਂਚ ਕਰਵਾਓ।',
      saltsTitle: 'ਮੇਲ ਖਾਂਦੇ ਡਾ. ਸ਼ੂਸਲਰ ਲੂਣ',
      primary: 'ਮੁੱਖ ਲੂਣ',
      supportive: 'ਸਹਾਇਕ ਲੂਣ',
      potencyPrefix: 'ਤਾਕਤ:',
      dosagePrefix: 'ਖੁਰਾਕ:',
      viewPothi: 'ਪੋਥੀ ਵਿੱਚ ਦੇਖੋ',
      bcTitle: 'ਢੁਕਵੇਂ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ',
      viewBc: 'ਵੇਰਵਾ ਦੇਖੋ',
      pasteTitle: 'ਬਾਹਰੀ ਲੇਪ ਵਿਧੀ',
      addSlipBtn: 'ਪਰਚੀ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ',
      addedSlipBtn: 'ਪਰਚੀ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਇਆ',
      openSlipLink: 'ਪਰਚੀ ਦੇਖੋ',
      askAssistant: 'ਵੇਦ ਸਹਾਇਕ ਨੂੰ ਪੁੱਛੋ',
      trackerHeading: 'ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ ਦੀ ਠੀਕ ਹੋਣ ਦੀ ਤਸਵੀਰ (ਸਿਰਫ਼ ਫੋਨ ਵਿੱਚ)',
      trackerSub: 'ਫਰਕ ਦੇਖਣ ਲਈ ਆਪਣੀਆਂ ਤਸਵੀਰਾਂ ਨੂੰ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਸੁਰੱਖਿਅਤ ਰੱਖੋ।',
      saveBeforeBtn: 'ਮੌਜੂਦਾ ਫੋਟੋ ਨੂੰ ਪਹਿਲਾਂ ਵਜੋਂ ਸਾਂਭੋ',
      addAfterBtn: 'ਬਾਅਦ ਦੀ ਫੋਟੋ ਜੋੜੋ',
      saveAfterFromCurrent: 'ਮੌਜੂਦਾ ਫੋਟੋ ਨੂੰ ਬਾਅਦ ਵਜੋਂ ਜੋੜੋ',
      beforeBadge: 'ਪਹਿਲਾਂ ਦੀ ਤਸਵੀਰ',
      afterBadge: 'ਬਾਅਦ ਦੀ ਤਸਵੀਰ',
      noAfterYet: 'ਅਗਲੀ ਫੋਟੋ ਦੀ ਉਡੀਕ',
      deleteRecord: 'ਹਟਾਓ',
      savedBeforeMsg: 'ਪਹਿਲਾਂ ਵਾਲੀ ਫੋਟੋ ਸਫਲਤਾਪੂਰਵਕ ਸਾਂਭੀ ਗਈ।',
      savedAfterMsg: 'ਬਾਅਦ ਵਾਲੀ ਸੁਧਾਰ ਫੋਟੋ ਅਪਡੇਟ ਹੋ ਗਈ।',
      needPhotoMsg: 'ਪਹਿਲਾਂ ਕੈਮਰੇ ਜਾਂ ਗੈਲਰੀ ਤੋਂ ਫੋਟੋ ਚੁਣੋ।',
      storageFull: 'ਬ੍ਰਾਊਜ਼ਰ ਸਟੋਰੇਜ ਭਰ ਗਈ ਹੈ — ਕਿਰਪਾ ਕਰਕੇ ਪੁਰਾਣੀ ਐਂਟਰੀ ਹਟਾਓ।',
    },
  }[lang];

  const report = useMemo(
    () =>
      buildSkinDiagnosisReport({
        bodyArea,
        selectedSymptoms,
        isDiabetic,
        isSpreadingOrFever,
        metrics,
      }),
    [bodyArea, selectedSymptoms, isDiabetic, isSpreadingOrFever, metrics]
  );

  const startLiveCamera = async (requestedFacing: 'environment' | 'user') => {
    setErrorMsg(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      nativeCameraInputRef.current?.click();
      return;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: requestedFacing },
          width: { ideal: 720 },
          height: { ideal: 720 },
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
      nativeCameraInputRef.current?.click();
    }
  };

  const handleToggleCameraFacing = async () => {
    const nextFacing = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(nextFacing);
    if (cameraOpen) {
      await startLiveCamera(nextFacing);
    }
  };

  const runPhotoAnalysis = async (dataUrl: string) => {
    setIsScanning(true);
    setErrorMsg(null);
    setSavedRxNotice(false);
    try {
      const result = await analyzeSkinImageOffline(dataUrl);
      setMetrics(result.metrics);
      if (result.suggestedSymptoms.length > 0 && selectedSymptoms.length === 0) {
        setSelectedSymptoms(result.suggestedSymptoms);
      }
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
        await runPhotoAnalysis(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCaptureFrame = async () => {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0) return;
    const canvas = document.createElement('canvas');
    canvas.width = Math.min(720, video.videoWidth);
    canvas.height = Math.round((video.videoHeight / video.videoWidth) * canvas.width);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (facingMode === 'user') {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.86);
    stopCamera();
    setPhotoDataUrl(dataUrl);
    await runPhotoAnalysis(dataUrl);
  };

  const handleToggleSymptom = (id: SkinSymptomId) => {
    setSavedRxNotice(false);
    setSelectedSymptoms((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    playChime?.();
  };

  const handleReset = () => {
    stopCamera();
    stopTts();
    setIsSpeaking(false);
    setPhotoDataUrl(null);
    setMetrics(null);
    setSelectedSymptoms([]);
    setIsDiabetic(false);
    setIsSpreadingOrFever(false);
    setErrorMsg(null);
    setSavedRxNotice(false);
  };

  const handleToggleSpeak = () => {
    if (isSpeaking) {
      stopTts();
      setIsSpeaking(false);
      return;
    }
    const saltNames = report.salts
      .map((m) => {
        const s = TISSUE_SALTS.find((ts) => ts.id === m.saltId);
        if (!s) return m.saltId;
        return lang === 'en' ? s.latinName : s.commonName[lang];
      })
      .join(', ');
    const spoken = `${report.summary[lang]} ${saltNames ? `${t.saltsTitle}: ${saltNames}.` : ''} ${report.pasteMethod.steps[lang].join(' ')}`;
    setIsSpeaking(true);
    const ok = speakText(spoken, lang, {
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
    if (!ok) setIsSpeaking(false);
  };

  const handleAddToPrescriptionSlip = async () => {
    if (!report.hasEvidence || report.salts.length === 0) return;
    try {
      const { patientName, age, gender, prakriti } = resolvePatientDemographics(lang);
      const areaLabel =
        SKIN_BODY_AREAS.find((a) => a.id === bodyArea)?.label[lang] || bodyArea;
      const symptomLabels = selectedSymptoms
        .map((id) => SKIN_SYMPTOMS.find((s) => s.id === id)?.label[lang] || id)
        .join(', ');

      const primarySalt = report.salts[0];
      const saltSummary = report.salts
        .map((s) => {
          const ts = TISSUE_SALTS.find((x) => x.id === s.saltId);
          const name = lang === 'en' ? ts?.latinName || s.saltId : ts?.commonName[lang] || s.saltId;
          return `${name} (${localizePotencyLabel(s.potency, lang)})`;
        })
        .join(' · ');

      const bcSummary = report.bioCombinations
        .map((b) => localizeBcCode(b.code, lang))
        .join(', ');

      const complaintPrefix =
        lang === 'hi'
          ? 'त्वचा एवं अंग परीक्षण'
          : lang === 'pa'
          ? 'ਚਮੜੀ ਅਤੇ ਅੰਗ ਜਾਂਚ'
          : 'Skin & Body Part Diagnosis';

      const safetyNote = report.isUrgentSafetyFlag
        ? lang === 'hi'
          ? ' [मधुमेह या तेज़ बुखार चेतावनी सक्रिय]'
          : lang === 'pa'
          ? ' [ਸ਼ੂਗਰ ਜਾਂ ਤੇਜ਼ ਬੁਖਾਰ ਚੇਤਾਵਨੀ]'
          : ' [Diabetes/Fever Red-Flag Marked]'
        : '';

      const pasteLine = report.pasteMethod.steps[lang][1] || report.pasteMethod.safetyRule[lang];
      const thumbnail = photoDataUrl
        ? await compressSkinPhotoThumbnail(photoDataUrl, 140, 0.72).catch(() => undefined)
        : undefined;

      const entry: PatientNotebookEntry = {
        id: 'skin_scan_' + Date.now(),
        patientName,
        age,
        gender,
        primaryComplaint: `${complaintPrefix} (${areaLabel}): ${symptomLabels}${safetyNote}`,
        saltId: primarySalt.saltId,
        potency: primarySalt.potency,
        frequency: formatFrequencyForLang('TDS (3 times daily)', lang),
        dosageInstructions: primarySalt.dosage[lang],
        followUpNotes: `${saltSummary} | ${bcSummary} | ${t.pasteTitle}: ${pasteLine}`,
        consultationDate: new Date().toLocaleDateString(
          lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US',
          { year: 'numeric', month: 'short', day: 'numeric' }
        ),
        updatedAt: new Date().toISOString(),
        prakriti,
        customClinicalNotes: `${report.summary[lang]} | ${report.cautionAlerts[lang][0]}`,
        ...(thumbnail ? { photoThumbnail: thumbnail } : {}),
      };

      const existing = (await loadSecureNotebook()) || [];
      await saveSecureNotebook([entry, ...existing]);
      setSavedRxNotice(true);
      playChime?.();
      setTimeout(() => setSavedRxNotice(false), 4500);
    } catch {
      // graceful fallback
    }
  };

  const handleSaveBeforeTracker = async () => {
    if (!photoDataUrl) {
      setTrackerNotice(t.needPhotoMsg);
      return;
    }
    try {
      const thumb = await compressSkinPhotoThumbnail(photoDataUrl, 340, 0.76);
      const areaLabel =
        SKIN_BODY_AREAS.find((a) => a.id === bodyArea)?.label[lang] || bodyArea;
      const symptomLabels = selectedSymptoms
        .map((id) => SKIN_SYMPTOMS.find((s) => s.id === id)?.label[lang] || id)
        .join(', ');
      const newRec: HealingTrackerRecord = {
        id: 'skin_track_' + Date.now(),
        bodyArea,
        beforePhoto: thumb,
        beforeDate: new Date().toLocaleDateString(
          lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US',
          { year: 'numeric', month: 'short', day: 'numeric' }
        ),
        note: symptomLabels ? `${areaLabel} · ${symptomLabels}` : areaLabel,
      };
      persistTracker([newRec, ...trackerRecords].slice(0, 8));
      setTrackerNotice(t.savedBeforeMsg);
      playChime?.();
      setTimeout(() => setTrackerNotice(null), 3000);
    } catch {
      setTrackerNotice(t.invalidFile);
    }
  };

  const handleAttachAfterFromCurrent = async (recordId: string) => {
    if (!photoDataUrl) {
      trackerAfterInputRef.current = { recordId };
      trackerUploadRef.current?.click();
      return;
    }
    try {
      const thumb = await compressSkinPhotoThumbnail(photoDataUrl, 340, 0.76);
      const afterDate = new Date().toLocaleDateString(
        lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US',
        { year: 'numeric', month: 'short', day: 'numeric' }
      );
      persistTracker(
        trackerRecords.map((rec) =>
          rec.id === recordId ? { ...rec, afterPhoto: thumb, afterDate } : rec
        )
      );
      setTrackerNotice(t.savedAfterMsg);
      playChime?.();
      setTimeout(() => setTrackerNotice(null), 3000);
    } catch {
      setTrackerNotice(t.invalidFile);
    }
  };

  const handleTrackerAfterFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    const pending = trackerAfterInputRef.current;
    trackerAfterInputRef.current = null;
    if (!file || !pending) return;
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result !== 'string') return;
      try {
        const thumb = await compressSkinPhotoThumbnail(reader.result, 340, 0.76);
        const afterDate = new Date().toLocaleDateString(
          lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US',
          { year: 'numeric', month: 'short', day: 'numeric' }
        );
        persistTracker(
          trackerRecords.map((rec) =>
            rec.id === pending.recordId ? { ...rec, afterPhoto: thumb, afterDate } : rec
          )
        );
        setTrackerNotice(t.savedAfterMsg);
        playChime?.();
        setTimeout(() => setTrackerNotice(null), 3000);
      } catch {
        setTrackerNotice(t.invalidFile);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAskAssistant = () => {
    if (!onOpenAssistantWithContext || !report.hasEvidence) return;
    const areaLabel = SKIN_BODY_AREAS.find((a) => a.id === bodyArea)?.label[lang] || bodyArea;
    const symLabels = selectedSymptoms
      .map((id) => SKIN_SYMPTOMS.find((s) => s.id === id)?.label[lang] || id)
      .join(', ');
    const saltNames = report.salts
      .slice(0, 3)
      .map((m) => {
        const ts = TISSUE_SALTS.find((x) => x.id === m.saltId);
        return lang === 'en' ? ts?.latinName || m.saltId : ts?.commonName[lang] || m.saltId;
      })
      .join(', ');
    const prompt =
      lang === 'hi'
        ? `त्वचा एवं अंग परीक्षण (${areaLabel}): लक्षण — ${symLabels}। सुझाए लवण — ${saltNames}। कृपया सुरक्षित मार्गदर्शन बताएं।`
        : lang === 'pa'
        ? `ਚਮੜੀ ਅਤੇ ਅੰਗ ਜਾਂਚ (${areaLabel}): ਲੱਛਣ — ${symLabels}। ਸੁਝਾਏ ਲੂਣ — ${saltNames}। ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਸਲਾਹ ਦਿਓ।`
        : `Skin & Body Part Diagnosis (${areaLabel}): Symptoms — ${symLabels}. Suggested salts — ${saltNames}. Please guide me safely.`;
    onOpenAssistantWithContext(prompt);
  };

  return (
    <section
      aria-label={t.heading}
      className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-4 sm:p-5 space-y-5"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-color)] pb-3">
        <div>
          <h3 className="text-base sm:text-lg font-bold font-serif text-[var(--text-main)]">
            {t.heading}
          </h3>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">{t.sub}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1 whitespace-nowrap">
            <WifiOff className="w-3.5 h-3.5" />
            <span>{t.offlineBadge}</span>
          </span>
          {(photoDataUrl || selectedSymptoms.length > 0 || isDiabetic || isSpreadingOrFever) && (
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[38px] px-3 rounded-xl bg-rose-500/10 text-rose-700 dark:text-rose-300 text-xs font-semibold flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{t.clearBtn}</span>
            </button>
          )}
        </div>
      </div>

      {/* Privacy Guarantee & Photo Guide */}
      <div className="rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] p-3 space-y-1.5 text-xs">
        <div className="flex items-start gap-2 text-emerald-800 dark:text-emerald-300 font-medium">
          <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{t.privacyNote}</span>
        </div>
        <p className="text-[11px] text-[var(--text-muted)] leading-relaxed pl-6">
          {t.photoGuide}
        </p>
      </div>

      {/* Hidden inputs */}
      <input
        ref={galleryInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
      <input
        ref={nativeCameraInputRef}
        type="file"
        accept="image/*"
        capture={facingMode}
        onChange={handleFileChange}
        className="hidden"
      />
      <input
        ref={trackerUploadRef}
        type="file"
        accept="image/*"
        onChange={handleTrackerAfterFile}
        className="hidden"
      />

      {errorMsg && (
        <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/25 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* 1. Camera / Upload Block */}
      {!cameraOpen ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          {photoDataUrl && (
            <div className="md:col-span-4 relative rounded-2xl overflow-hidden border border-[var(--border-color)] aspect-[4/3] bg-black/5">
              <img
                src={photoDataUrl}
                alt={t.heading}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              {isScanning && (
                <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white gap-1.5 text-xs p-2 text-center">
                  <Loader2 className="w-5 h-5 animate-spin text-amber-300" />
                  <span>{t.scanning}</span>
                </div>
              )}
            </div>
          )}

          <div className={photoDataUrl ? 'md:col-span-8 space-y-2.5' : 'md:col-span-12 space-y-2.5'}>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => startLiveCamera(facingMode)}
                className="min-h-[44px] px-4 py-2 rounded-2xl bg-[var(--accent-primary)] text-white text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer"
              >
                <Camera className="w-4 h-4 shrink-0" />
                <span>{t.captureBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => galleryInputRef.current?.click()}
                className="min-h-[44px] px-4 py-2 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer"
              >
                <Upload className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
                <span>{t.uploadBtn}</span>
              </button>

              <button
                type="button"
                onClick={handleToggleCameraFacing}
                className="min-h-[44px] px-3.5 py-2 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400 shrink-0" />
                <span>{facingMode === 'environment' ? t.backLabel : t.frontLabel}</span>
              </button>
            </div>

            {metrics && (
              <p className="text-[11px] font-medium text-amber-800 dark:text-amber-300">
                {getSkinLightingNote(metrics.lightingStatus, lang)}
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="max-w-md mx-auto space-y-2.5">
          <div className="relative rounded-2xl overflow-hidden bg-black aspect-[4/3] border border-amber-400/40">
            <video
              ref={videoRef}
              playsInline
              muted
              autoPlay
              className={`w-full h-full object-cover ${facingMode === 'user' ? '-scale-x-100' : ''}`}
            />
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <div className="w-44 h-44 rounded-3xl border-2 border-dashed border-amber-300/80" />
            </div>
            <div className="absolute bottom-0 inset-x-0 px-3 py-1.5 bg-gradient-to-t from-black/80 to-transparent text-center">
              <p className="text-[11px] text-white/95">{t.photoGuide}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={handleCaptureFrame}
              className="min-h-[44px] rounded-2xl bg-[var(--accent-primary)] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Camera className="w-4 h-4 shrink-0" />
              <span>{t.snapBtn}</span>
            </button>
            <button
              type="button"
              onClick={handleToggleCameraFacing}
              className="min-h-[44px] rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 shrink-0" />
              <span>{t.switchCamBtn}</span>
            </button>
            <button
              type="button"
              onClick={stopCamera}
              className="min-h-[44px] rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <X className="w-4 h-4 shrink-0" />
              <span>{t.cancelBtn}</span>
            </button>
          </div>
        </div>
      )}

      {/* 2. Quick Body Area Selector */}
      <div className="space-y-2 pt-2 border-t border-[var(--border-color)]">
        <h4 className="text-sm font-bold font-serif text-[var(--text-main)]">{t.areaHeading}</h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
          {SKIN_BODY_AREAS.map((area) => {
            const active = bodyArea === area.id;
            return (
              <button
                key={area.id}
                type="button"
                onClick={() => {
                  setBodyArea(area.id);
                  playChime?.();
                }}
                className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-primary)] text-white border-transparent'
                    : 'bg-[var(--bg-card-sub)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-500'
                }`}
              >
                {area.label[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Quick Symptom Multi-Selector */}
      <div className="space-y-2 pt-2 border-t border-[var(--border-color)]">
        <div>
          <h4 className="text-sm font-bold font-serif text-[var(--text-main)]">{t.symptomHeading}</h4>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">{t.symptomSub}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {SKIN_SYMPTOMS.map((sym) => {
            const active = selectedSymptoms.includes(sym.id);
            return (
              <button
                key={sym.id}
                type="button"
                onClick={() => handleToggleSymptom(sym.id)}
                className={`min-h-[48px] p-3 rounded-2xl text-left border transition-colors cursor-pointer flex flex-col gap-1 ${
                  active
                    ? 'bg-amber-500/15 border-amber-600 ring-1 ring-amber-500/40'
                    : 'bg-[var(--bg-card-sub)] border-[var(--border-color)] hover:border-amber-400'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                      style={{ backgroundColor: sym.swatchHex }}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-bold text-[var(--text-main)] leading-snug">
                      {sym.label[lang]}
                    </span>
                  </div>
                  {active && <Check className="w-4 h-4 text-amber-700 dark:text-amber-300 shrink-0" />}
                </div>
                <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                  {sym.visualCue[lang]}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Urgent Medical Safety Toggles */}
      <div className="space-y-2 pt-2 border-t border-[var(--border-color)]">
        <h4 className="text-sm font-bold font-serif text-[var(--text-main)]">{t.safetyHeading}</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => {
              setIsDiabetic((v) => !v);
              playChime?.();
            }}
            aria-pressed={isDiabetic}
            className={`min-h-[48px] px-3.5 py-2.5 rounded-2xl border flex items-center justify-between gap-3 text-left cursor-pointer transition-colors ${
              isDiabetic
                ? 'bg-rose-600/15 border-rose-600 text-rose-900 dark:text-rose-200'
                : 'bg-[var(--bg-card-sub)] border-[var(--border-color)] text-[var(--text-main)]'
            }`}
          >
            <span className="text-xs font-bold">{t.diabeticLabel}</span>
            <span
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                isDiabetic
                  ? 'bg-rose-600 text-white'
                  : 'bg-[var(--bg-card)] text-[var(--text-muted)] border border-[var(--border-color)]'
              }`}
            >
              {isDiabetic ? t.yesLabel : t.noLabel}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsSpreadingOrFever((v) => !v);
              playChime?.();
            }}
            aria-pressed={isSpreadingOrFever}
            className={`min-h-[48px] px-3.5 py-2.5 rounded-2xl border flex items-center justify-between gap-3 text-left cursor-pointer transition-colors ${
              isSpreadingOrFever
                ? 'bg-rose-600/15 border-rose-600 text-rose-900 dark:text-rose-200'
                : 'bg-[var(--bg-card-sub)] border-[var(--border-color)] text-[var(--text-main)]'
            }`}
          >
            <span className="text-xs font-bold">{t.feverSpreadingLabel}</span>
            <span
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                isSpreadingOrFever
                  ? 'bg-rose-600 text-white'
                  : 'bg-[var(--bg-card)] text-[var(--text-muted)] border border-[var(--border-color)]'
              }`}
            >
              {isSpreadingOrFever ? t.yesLabel : t.noLabel}
            </span>
          </button>
        </div>
      </div>

      {/* 5. Results Section */}
      <div className="space-y-4 pt-3 border-t border-[var(--border-color)]">
        {!report.hasEvidence ? (
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-900 dark:text-amber-200 space-y-1">
            <p className="font-bold">{t.emptyTitle}</p>
            <p className="leading-relaxed">{t.emptyBody}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Mandatory Prominent Caution & Red-Flag Box */}
            <div
              role="alert"
              aria-label={t.cautionTitle}
              className={`rounded-2xl border-2 p-4 space-y-2 ${
                report.isUrgentSafetyFlag
                  ? 'border-rose-600 bg-rose-600/15 text-rose-950 dark:text-rose-100'
                  : 'border-amber-600/75 bg-amber-500/15 text-amber-950 dark:text-amber-100'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm text-rose-800 dark:text-rose-300">
                <ShieldAlert className="w-5 h-5 shrink-0 text-rose-600 dark:text-rose-400" />
                <span>{t.cautionTitle}</span>
              </div>
              {report.isUrgentSafetyFlag && (
                <p className="text-xs font-bold text-rose-800 dark:text-rose-200 leading-relaxed">
                  {t.urgentBanner}
                </p>
              )}
              <ul className="list-disc list-inside text-xs space-y-1 leading-relaxed">
                {report.cautionAlerts[lang].map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>

            {/* Summary + Read Aloud */}
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-medium text-[var(--text-main)] leading-relaxed">
                {report.summary[lang]}
              </p>
              <button
                type="button"
                onClick={handleToggleSpeak}
                className="shrink-0 min-h-[40px] min-w-[40px] rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex items-center justify-center cursor-pointer"
                aria-label={t.heading}
              >
                {isSpeaking ? (
                  <VolumeX className="w-4 h-4 text-rose-600" />
                ) : (
                  <Volume2 className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                )}
              </button>
            </div>

            {/* Matched Tissue Salts */}
            <div className="space-y-2.5">
              <h4 className="text-sm font-bold font-serif text-[var(--text-main)]">{t.saltsTitle}</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {report.salts.map((m) => {
                  const salt = TISSUE_SALTS.find((s) => s.id === m.saltId);
                  if (!salt) return null;
                  const saltDisplayName =
                    lang === 'en' ? salt.latinName : salt.commonName[lang];
                  const potencyStr = localizePotencyLabel(m.potency, lang);
                  return (
                    <div
                      key={m.saltId}
                      className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex flex-col gap-2"
                    >
                      <div className="flex items-start gap-2.5">
                        <div className="w-11 h-11 rounded-xl p-1 bg-white/90 border border-amber-500/20 shrink-0">
                          <SaltImage
                            src={salt.svgPath}
                            alt={saltDisplayName}
                            formula={salt.chemicalFormula}
                            saltNumber={salt.number}
                            themeColor={salt.themeColor}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[11px] text-[var(--text-muted)]">
                            {m.role === 'primary' ? t.primary : t.supportive} · {t.potencyPrefix}{' '}
                            {potencyStr}
                          </div>
                          <div className="text-sm font-bold font-serif text-[var(--text-main)] leading-snug">
                            {saltDisplayName}
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-[var(--text-main)] leading-relaxed">{m.reason[lang]}</p>
                      <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                        <span className="font-semibold text-[var(--text-main)]">{t.dosagePrefix}</span>{' '}
                        {m.dosage[lang]}
                      </p>
                      <button
                        type="button"
                        onClick={() => onNavigateVault('pothi', salt.id)}
                        className="self-start text-xs font-semibold text-[var(--accent-primary)] hover:underline flex items-center gap-1 cursor-pointer min-h-[36px]"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{t.viewPothi}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bio-Combinations (BC-20 etc.) */}
            {report.bioCombinations.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-[var(--border-color)]">
                <h4 className="text-sm font-bold font-serif text-[var(--text-main)]">{t.bcTitle}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {report.bioCombinations.map((rec) => {
                    const bc = BIO_COMBINATIONS.find((x) => x.code === rec.code);
                    return (
                      <div
                        key={rec.code}
                        className="p-3 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[var(--text-main)] flex items-center gap-1.5">
                            <Layers className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0" />
                            <span>
                              {localizeBcCode(rec.code, lang)}
                              {bc ? ` · ${bc.title[lang]}` : ''}
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() => onNavigateVault('biocombinations')}
                            className="text-[11px] font-semibold text-[var(--accent-primary)] hover:underline cursor-pointer shrink-0"
                          >
                            {t.viewBc}
                          </button>
                        </div>
                        <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                          {rec.reason[lang]}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Safe External Paste Method */}
            <div className="rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] p-3.5 space-y-2">
              <h4 className="text-sm font-bold font-serif text-[var(--text-main)]">{t.pasteTitle}</h4>
              <ol className="list-decimal list-inside text-xs text-[var(--text-main)] space-y-1 leading-relaxed">
                {report.pasteMethod.steps[lang].map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
              <p className="text-[11px] font-medium text-amber-800 dark:text-amber-300">
                {report.pasteMethod.safetyRule[lang]}
              </p>
            </div>

            {/* 1-Click Add to Prescription Slip (with biochemic-lotus-mortar-3d.png) & Veda Assistant */}
            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleAddToPrescriptionSlip}
                className={`flex-1 min-h-[48px] px-4 py-2 rounded-2xl text-sm font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                  savedRxNotice
                    ? 'bg-emerald-700 text-white'
                    : 'bg-[var(--accent-primary)] text-white hover:opacity-95'
                }`}
              >
                <img
                  src="/images/biochemic-lotus-mortar-3d.png"
                  alt=""
                  aria-hidden="true"
                  className="w-6 h-6 rounded-full object-contain bg-white/90 p-0.5 shrink-0"
                />
                <span>{savedRxNotice ? t.addedSlipBtn : t.addSlipBtn}</span>
              </button>

              {savedRxNotice && (
                <button
                  type="button"
                  onClick={() => onNavigateVault('notebook')}
                  className="min-h-[48px] px-4 py-2 rounded-2xl bg-amber-500/15 border border-amber-500/40 text-amber-900 dark:text-amber-200 text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{t.openSlipLink}</span>
                </button>
              )}

              {onOpenAssistantWithContext && (
                <button
                  type="button"
                  onClick={handleAskAssistant}
                  className="flex-1 min-h-[48px] px-4 py-2 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquareHeart className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
                  <span>{t.askAssistant}</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* 6. Local Before & After Healing Tracker */}
      <div className="space-y-3 pt-4 border-t border-[var(--border-color)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-bold font-serif text-[var(--text-main)] flex items-center gap-1.5">
              <History className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
              <span>{t.trackerHeading}</span>
            </h4>
            <p className="text-[11px] text-[var(--text-muted)] mt-0.5">{t.trackerSub}</p>
          </div>
          <button
            type="button"
            onClick={handleSaveBeforeTracker}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 text-xs font-bold text-[var(--text-main)] flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <Camera className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0" />
            <span>{t.saveBeforeBtn}</span>
          </button>
        </div>

        {trackerNotice && (
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
            {trackerNotice}
          </p>
        )}

        {trackerRecords.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {trackerRecords.map((rec) => (
              <div
                key={rec.id}
                className="p-3 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[var(--text-main)] truncate">{rec.note}</span>
                  <button
                    type="button"
                    onClick={() => persistTracker(trackerRecords.filter((x) => x.id !== rec.id))}
                    className="text-[11px] text-rose-700 dark:text-rose-400 hover:underline flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>{t.deleteRecord}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <div className="text-[10px] font-semibold text-[var(--text-muted)]">
                      {t.beforeBadge} {rec.beforeDate ? `· ${rec.beforeDate}` : ''}
                    </div>
                    {rec.beforePhoto && (
                      <img
                        src={rec.beforePhoto}
                        alt={t.beforeBadge}
                        referrerPolicy="no-referrer"
                        className="w-full aspect-square object-cover rounded-xl border border-[var(--border-color)]"
                      />
                    )}
                  </div>

                  <div className="space-y-1">
                    <div className="text-[10px] font-semibold text-[var(--text-muted)]">
                      {t.afterBadge} {rec.afterDate ? `· ${rec.afterDate}` : ''}
                    </div>
                    {rec.afterPhoto ? (
                      <img
                        src={rec.afterPhoto}
                        alt={t.afterBadge}
                        referrerPolicy="no-referrer"
                        className="w-full aspect-square object-cover rounded-xl border border-[var(--border-color)]"
                      />
                    ) : (
                      <div className="w-full aspect-square rounded-xl border border-dashed border-[var(--border-color)] flex flex-col items-center justify-center p-2 text-center gap-2 bg-[var(--bg-card)]">
                        <span className="text-[10px] text-[var(--text-muted)]">{t.noAfterYet}</span>
                        <button
                          type="button"
                          onClick={() => handleAttachAfterFromCurrent(rec.id)}
                          className="min-h-[34px] px-2.5 py-1 rounded-lg bg-[var(--accent-primary)] text-white text-[10px] font-bold cursor-pointer"
                        >
                          {photoDataUrl ? t.saveAfterFromCurrent : t.addAfterBtn}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
