import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import {
  MessageSquareHeart,
  X,
  Send,
  Mic,
  MicOff,
  RotateCcw,
  ArrowRight,
  BookmarkPlus,
  AlertTriangle,
  WifiOff,
  Sparkles,
  Layers,
  BookOpen,
  ShieldAlert,
  Loader2,
  Check,
  Camera,
  ScanEye,
  ClipboardList,
  GripHorizontal,
  Hand,
} from 'lucide-react';
import {
  AssistantCaseFormPrefill,
  AssistantMessage,
  AssistantNotebookPrefill,
  AssistantResponsePayload,
  Language,
  ThemeMode,
  VaultTab,
} from '../types';
import { TISSUE_SALTS } from '../data/saltsData';
import { BIO_COMBINATIONS } from '../data/bioCombinationsData';
import { runOfflineBiochemicEngine } from '../utils/biochemicAssistantEngine';
import {
  formatSaltLabel,
  getShortSaltCommonName,
} from '../utils/caseRecordFormatting';

interface BiochemicAssistantProps {
  lang: Language;
  theme: ThemeMode;
  onNavigateVault: (tab: VaultTab, saltId?: string) => void;
  onOpenFacialStudio?: (studio: 'face' | 'tongue' | 'skin' | 'lab') => void;
  onSaveToRxBook: (prefill: AssistantNotebookPrefill) => void;
  onFillCaseForm?: (prefill: AssistantCaseFormPrefill) => void;
  externalPrompt?: { text: string; timestamp: number } | null;
  playChime?: () => void;
}

type EngineMode = 'auto' | 'offline';
type AgeGroupKey = 'infant' | 'child' | 'adult' | 'senior';

interface TriageChipOption {
  id: string;
  label: Record<Language, string>;
  queryHint: string;
  caseOptionId?: string;
}

interface TriageSelectionState {
  discharge?: string;
  betterWith?: string;
  tongue?: string;
  ageGroup?: AgeGroupKey;
}

const LAUNCHER_POS_KEY = 'biochem_veda_assistant_pos_v2';

const DISCHARGE_CHIPS: TriageChipOption[] = [
  {
    id: 'watery',
    label: { hi: 'पानी जैसा / पारदर्शी', pa: 'ਪਾਣੀ ਵਰਗਾ / ਸਾਫ਼', en: 'Watery / Clear' },
    queryHint: 'clear watery discharge',
    caseOptionId: 'watery_clear',
  },
  {
    id: 'white',
    label: { hi: 'सफेद / गाढ़ा', pa: 'ਚਿੱਟਾ / ਗਾੜ੍ਹਾ', en: 'White / Thick' },
    queryHint: 'thick white mucus discharge',
    caseOptionId: 'thick_white',
  },
  {
    id: 'yellow',
    label: { hi: 'पीला / मलाईदार', pa: 'ਪੀਲਾ / ਮਲਾਈਦਾਰ', en: 'Yellow / Creamy' },
    queryHint: 'yellow creamy discharge',
    caseOptionId: 'thick_yellow_creamy',
  },
  {
    id: 'greenish',
    label: { hi: 'हरा-पीला', pa: 'ਹਰਾ-ਪੀਲਾ', en: 'Greenish-Yellow' },
    queryHint: 'yellow greenish discharge',
    caseOptionId: 'yellow_green',
  },
  {
    id: 'none',
    label: { hi: 'कोई स्राव नहीं / सूखापन', pa: 'ਕੋਈ ਰਸਾਅ ਨਹੀਂ', en: 'None / Dry' },
    queryHint: 'dryness no discharge',
  },
];

const BETTER_WITH_CHIPS: TriageChipOption[] = [
  {
    id: 'warmth',
    label: { hi: 'गर्म सिकाई / गर्माहट', pa: 'ਗਰਮ ਸਿਕਾਈ', en: 'Warmth / Heat' },
    queryHint: 'better with warmth hot application',
    caseOptionId: 'warmth',
  },
  {
    id: 'cold',
    label: { hi: 'ठंडी हवा / खुली हवा', pa: 'ਖੁੱਲ੍ਹੀ / ਠੰਢੀ ਹਵਾ', en: 'Cold / Open air' },
    queryHint: 'better in cool open air',
    caseOptionId: 'open_air',
  },
  {
    id: 'rest',
    label: { hi: 'आराम से', pa: 'ਆਰਾਮ ਨਾਲ', en: 'Rest' },
    queryHint: 'better with rest quiet',
  },
  {
    id: 'pressure',
    label: { hi: 'हल्के दबाव / मालिश से', pa: 'ਹਲਕੇ ਦਬਾਅ ਨਾਲ', en: 'Firm pressure' },
    queryHint: 'better with firm pressure rubbing',
    caseOptionId: 'pressure_rubbing',
  },
];

const TONGUE_CHIPS: TriageChipOption[] = [
  {
    id: 'clean_red',
    label: { hi: 'साफ़ / लाल', pa: 'ਸਾਫ਼ / ਲਾਲ', en: 'Clean / Red' },
    queryHint: 'clean red tongue early inflammation',
    caseOptionId: 'clean_red',
  },
  {
    id: 'white_milky',
    label: { hi: 'सफेद / दूधिया परत', pa: 'ਚਿੱਟੀ / ਦੁੱਧ ਵਰਗੀ ਤਹਿ', en: 'White / Milky' },
    queryHint: 'white milky coated tongue',
    caseOptionId: 'white_milky',
  },
  {
    id: 'yellow_slimy',
    label: { hi: 'पीली / चिपचिपी', pa: 'ਪੀਲੀ / ਚਿਪਚਿਪੀ', en: 'Yellow / Slimy' },
    queryHint: 'yellow slimy tongue coating',
    caseOptionId: 'yellow_slimy',
  },
  {
    id: 'golden_creamy',
    label: { hi: 'सुनहरी-पीली / खट्टी', pa: 'ਸੁਨਹਿਰੀ-ਪੀਲੀ', en: 'Golden / Creamy' },
    queryHint: 'golden creamy yellow sour tongue',
    caseOptionId: 'golden_creamy',
  },
  {
    id: 'brown_dirty',
    label: { hi: 'भूरी / फटी जीभ', pa: 'ਭੂਰੀ / ਫਟੀ ਜੀਭ', en: 'Brown / Cracked' },
    queryHint: 'brown dry cracked tongue nerve fatigue',
    caseOptionId: 'brown_dirty',
  },
];

const AGE_GROUP_CHIPS: Array<{
  id: AgeGroupKey;
  label: Record<Language, string>;
  dosageNote: Record<Language, string>;
  potency: '3X' | '6X' | '12X';
}> = [
  {
    id: 'infant',
    label: { hi: 'शिशु (0–2 वर्ष)', pa: 'ਸ਼ਿਸ਼ੂ (0–2 ਸਾਲ)', en: 'Infant (0–2y)' },
    potency: '6X',
    dosageNote: {
      hi: 'शिशु (0–2 वर्ष): 1–2 गोलियां उबालकर ठंडे किए स्वच्छ गुनगुने पानी में पूर्णतः घोलकर चम्मच से दें (सूखी गोली कभी न दें)। बाल रोग विशेषज्ञ से पुष्टि करें।',
      pa: 'ਸ਼ਿਸ਼ੂ (0–2 ਸਾਲ): 1–2 ਗੋਲੀਆਂ ਉਬਾਲ ਕੇ ਠੰਢੇ ਕੀਤੇ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਪੂਰੀ ਤਰ੍ਹਾਂ ਘੋਲ ਕੇ ਚਮਚ ਨਾਲ ਦਿਓ (ਸੁੱਕੀ ਗੋਲੀ ਕਦੇ ਨਾ ਦਿਓ)।',
      en: 'Infant (0–2 yrs): 1–2 tablets FULLY DISSOLVED in boiled, cooled lukewarm water via spoon (never give dry whole tablets). Confirm with a pediatrician.',
    },
  },
  {
    id: 'child',
    label: { hi: 'बालक (2–12 वर्ष)', pa: 'ਬੱਚਾ (2–12 ਸਾਲ)', en: 'Child (2–12y)' },
    potency: '6X',
    dosageNote: {
      hi: 'बालक (2–12 वर्ष): 2 गोलियां दिन में ३ बार (2–5 वर्ष हेतु स्वच्छ गुनगुने पानी में घोलकर)। भोजन/चाय से १५ मिनट का अंतर रखें।',
      pa: 'ਬੱਚਾ (2–12 ਸਾਲ): 2 ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ 3 ਵਾਰ (2–5 ਸਾਲ ਲਈ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ)। ਖਾਣੇ ਤੋਂ 15 ਮਿੰਟ ਦਾ ਅੰਤਰ ਰੱਖੋ।',
      en: 'Child (2–12 yrs): 2 tablets 3 times daily (dissolved in warm water for ages 2–5). Keep a 15-minute gap from meals.',
    },
  },
  {
    id: 'adult',
    label: { hi: 'वयस्क (13–59 वर्ष)', pa: 'ਬਾਲਗ (13–59 ਸਾਲ)', en: 'Adult (13–59y)' },
    potency: '6X',
    dosageNote: {
      hi: 'वयस्क (13–59 वर्ष): 4 गोलियां दिन में ३ बार जीभ के नीचे धीरे-धीरे घोलें या आधे कप गुनगुने पानी में लें (तीव्र लक्षण में 3X/6X, स्नायु तनाव में 12X)।',
      pa: 'ਬਾਲਗ (13–59 ਸਾਲ): 4 ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ 3 ਵਾਰ ਜੀਭ ਹੇਠਾਂ ਜਾਂ ਅੱਧੇ ਕੱਪ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਲਓ (ਤੇਜ਼ ਲੱਛਣਾਂ ਵਿੱਚ 3X/6X, ਨਸਾਂ ਦੇ ਤਣਾਅ ਵਿੱਚ 12X)।',
      en: 'Adult (13–59 yrs): 4 tablets 3 times daily dissolved sublingually or in warm water (3X/6X for acute/general support, 12X for nerve affinity).',
    },
  },
  {
    id: 'senior',
    label: { hi: 'वरिष्ठ (60+ वर्ष)', pa: 'ਬਜ਼ੁਰਗ (60+ ਸਾਲ)', en: 'Senior (60+y)' },
    potency: '6X',
    dosageNote: {
      hi: 'वरिष्ठ (60+ वर्ष): 3–4 गोलियां दिन में २–३ बार गुनगुने पानी में घोलकर लें। नियमित दवाओं के साथ चिकित्सक से सलाह अवश्य लें।',
      pa: 'ਬਜ਼ੁਰਗ (60+ ਸਾਲ): 3–4 ਗੋਲੀਆਂ ਦਿਨ ਵਿੱਚ 2–3 ਵਾਰ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਲਓ। ਨਿਯਮਤ ਦਵਾਈਆਂ ਦੇ ਨਾਲ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।',
      en: 'Senior (60+ yrs): 3–4 tablets 2–3 times daily dissolved gently in warm water. Review alongside regular prescribed medications.',
    },
  },
];

function getClampedPos(x: number, y: number, w = 64, h = 68) {
  if (typeof window === 'undefined') return { x, y };
  return {
    x: Math.max(6, Math.min(window.innerWidth - w - 6, x)),
    y: Math.max(52, Math.min(window.innerHeight - h - 8, y)),
  };
}

export const BiochemicAssistant: React.FC<BiochemicAssistantProps> = ({
  lang,
  theme,
  onNavigateVault,
  onOpenFacialStudio,
  onSaveToRxBook,
  onFillCaseForm,
  externalPrompt,
  playChime,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<EngineMode>('offline');
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [interimText, setInterimText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  // Triage selections keyed by messageId
  const [triageByMsg, setTriageByMsg] = useState<Record<string, TriageSelectionState>>({});
  const [lastTriage, setLastTriage] = useState<TriageSelectionState>({ ageGroup: 'adult' });
  // Clarifying selections keyed by `${messageId}:${questionId}`
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});

  // Voice Speech-to-Text state
  const [isListening, setIsListening] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  // Persistent movable floating launcher position
  const [launcherPos, setLauncherPos] = useState<{ x: number; y: number } | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const saved = localStorage.getItem(LAUNCHER_POS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { x?: number; y?: number };
        if (typeof parsed.x === 'number' && typeof parsed.y === 'number') {
          return getClampedPos(parsed.x, parsed.y);
        }
      }
    } catch {
      // ignore storage errors
    }
    return null;
  });

  const launcherDragRef = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    origLeft: number;
    origTop: number;
  }>({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    origLeft: 0,
    origTop: 0,
  });
  const launcherBtnRef = useRef<HTMLButtonElement | null>(null);
  const latestLauncherPosRef = useRef<{ x: number; y: number } | null>(launcherPos);

  // Optional desktop draggable modal offset
  const [modalOffset, setModalOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const modalDragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({ active: false, startX: 0, startY: 0, origX: 0, origY: 0 });

  useEffect(() => {
    const handleResize = () => {
      setLauncherPos((prev) => (prev ? getClampedPos(prev.x, prev.y) : null));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLauncherPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = launcherBtnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    launcherDragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      origLeft: rect.left,
      origTop: rect.top,
    };
    try {
      el.setPointerCapture(e.pointerId);
    } catch {
      // ignore inactive pointer capture errors
    }
  };

  const handleLauncherPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!launcherDragRef.current.active) return;
    const dx = e.clientX - launcherDragRef.current.startX;
    const dy = e.clientY - launcherDragRef.current.startY;
    if (!launcherDragRef.current.moved && Math.hypot(dx, dy) > 6) {
      launcherDragRef.current.moved = true;
    }
    if (!launcherDragRef.current.moved) return;

    const el = launcherBtnRef.current;
    const w = el?.offsetWidth ?? 64;
    const h = el?.offsetHeight ?? 68;
    const next = getClampedPos(
      launcherDragRef.current.origLeft + dx,
      launcherDragRef.current.origTop + dy,
      w,
      h
    );
    latestLauncherPosRef.current = next;
    setLauncherPos(next);
  };

  const handleLauncherPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!launcherDragRef.current.active) return;
    launcherDragRef.current.active = false;
    try {
      launcherBtnRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    if (launcherDragRef.current.moved && latestLauncherPosRef.current) {
      try {
        localStorage.setItem(LAUNCHER_POS_KEY, JSON.stringify(latestLauncherPosRef.current));
      } catch {
        // ignore
      }
    }
  };

  const handleModalHeaderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.innerWidth < 640) return;
    const target = e.target as HTMLElement;
    if (target.closest('button')) return;
    modalDragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: modalOffset.x,
      origY: modalOffset.y,
    };
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // ignore inactive pointer capture errors
    }
  };

  const handleModalHeaderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!modalDragRef.current.active) return;
    const dx = e.clientX - modalDragRef.current.startX;
    const dy = e.clientY - modalDragRef.current.startY;
    const maxShiftX = Math.max(80, window.innerWidth * 0.35);
    const maxShiftY = Math.max(40, window.innerHeight * 0.25);
    setModalOffset({
      x: Math.max(-maxShiftX, Math.min(maxShiftX, modalDragRef.current.origX + dx)),
      y: Math.max(-maxShiftY, Math.min(maxShiftY, modalDragRef.current.origY + dy)),
    });
  };

  const handleModalHeaderPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!modalDragRef.current.active) return;
    modalDragRef.current.active = false;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    }
  }, [isOpen, messages, isLoading, errorBanner]);

  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.stop?.();
      } catch {
        // ignore
      }
    };
  }, []);

  const lastExternalTsRef = useRef<number | null>(null);
  useEffect(() => {
    if (externalPrompt && externalPrompt.timestamp !== lastExternalTsRef.current) {
      lastExternalTsRef.current = externalPrompt.timestamp;
      setIsOpen(true);
      setInputText(externalPrompt.text);
      setErrorBanner(null);
      playChime?.();
    }
  }, [externalPrompt, playChime]);

  const activeStep: 1 | 2 | 3 = (() => {
    if (messages.length === 0) return 1;
    const lastAst = [...messages].reverse().find((m) => m.sender === 'assistant');
    if (lastAst?.payload?.stage === 'recommend') return 3;
    return 2;
  })();

  const t = {
    hi: {
      launcher: 'वेद सहायक',
      title: 'बायोकेमिक वेद सहायक v2.0',
      subAuto: 'हाइब्रिड (ऑनलाइन AI + १००% ऑफ़लाइन वेद इंजन)',
      subOffline: '१००% ऑफ़लाइन वेद इंजन · १२ लवण एवं BC 1–28',
      modeAuto: 'ऑटो (AI + ऑफ़लाइन)',
      modeOffline: 'ऑफ़लाइन मोड',
      reset: 'नया परामर्श',
      step1: '१. लक्षण',
      step2: '२. पहचान',
      step3: '३. उपचार',
      welcomeTitle: 'अपनी समस्या लिखें या बोलकर बताएं',
      welcomeSub:
        '३-चरणीय स्मार्ट जांच द्वारा सहायक स्राव के रंग, राहत के कारण, जीभ की परत व आयु वर्ग के आधार पर सटीक शुस्लर लवण सुझाएगा।',
      faceCheckBtn: 'फेस फोटो से ऑफ़लाइन जांच करें',
      tongueCheckBtn: 'जिह्वा (जीभ) जांच जोड़ें',
      skinCheckBtn: 'त्वचा एवं अंग परीक्षण',
      quickPrompts: [
        'सिर दर्द और थकावट है',
        'बुखार और गले में खराश है',
        'एसिडिटी, गैस और पेट में जलन',
        'सर्दी, छींकें और जुकाम',
        'जोड़ों और कमर में दर्द',
        'त्वचा पर दाने या फोड़े-फुंसी',
      ],
      triageHead: 'स्मार्ट लक्षण पहचान (शीघ्र टैप करें)',
      triageDischarge: 'स्राव का रंग:',
      triageBetter: 'आराम किससे मिलता है:',
      triageTongue: 'जीभ की परत:',
      triageAge: 'आयु वर्ग (खुराक हेतु):',
      placeholder: 'अपनी समस्या लिखें (जैसे: रात में खांसी, सिरदर्द)...',
      micStart: 'बोलकर लिखें',
      micStop: 'रिकॉर्डिंग रोकें',
      listening: 'सुन रहे हैं... कृपया अपनी समस्या बोलें',
      micUnsupported: 'इस ब्राउज़र में माइक वॉयस टाइपिंग समर्थित नहीं है। कृपया टाइप करें।',
      micDenied: 'माइक की अनुमति नहीं मिली। कृपया ब्राउज़र सेटिंग जांचें या टाइप करें।',
      thinking: 'लक्षणों और १२ ऊतक लवणों का मिलान हो रहा है...',
      confirmAnswers: 'उत्तर भेजें व उपचार कार्ड देखें',
      skipClarify: 'सीधे मुख्य दवा बताएं',
      primarySalts: 'प्रमुख बायोकेमिक लवण',
      supportiveSalts: 'सहायक लवण',
      bioCombTitle: 'उपयुक्त बायो-कॉम्बिनेशन (BC 1–28)',
      ageDosageTitle: 'आयु-अनुसार मात्रा व पोटेंसी (6X / 3X / 12X)',
      modalitiesTitle: 'मुख्य लक्षण व चयनित संकेत',
      lifestyleTitle: 'आहार व जीवनशैली परामर्श',
      pediatricTitle: 'शिशु व बाल सुरक्षा',
      fillCaseBtn: 'केस प्रपत्र (A4 Form) में भरें',
      saveToRx: 'Rx दैनिकी में सहेजें',
      viewSalt: 'पोथी में खोलें',
      viewBc: 'BC सूची देखें',
      engineAi: 'ऑनलाइन AI',
      engineOffline: 'ऑफ़लाइन वेद इंजन',
      useOfflineBtn: 'ऑफ़लाइन वेद इंजन से तुरंत उत्तर देखें',
      dragHint: 'खींचकर कहीं भी रखें',
      close: 'बंद करें',
    },
    pa: {
      launcher: 'ਵੇਦ ਸਹਾਇਕ',
      title: 'ਬਾਇਓਕੈਮਿਕ ਵੇਦ ਸਹਾਇਕ v2.0',
      subAuto: 'ਹਾਈਬ੍ਰਿਡ (ਆਨਲਾਈਨ AI + 100% ਆਫ਼ਲਾਈਨ ਇੰਜਣ)',
      subOffline: '100% ਆਫ਼ਲਾਈਨ ਵੇਦ ਇੰਜਣ · 12 ਲੂਣ ਤੇ BC 1–28',
      modeAuto: 'ਆਟੋ (AI + ਆਫ਼ਲਾਈਨ)',
      modeOffline: 'ਆਫ਼ਲਾਈਨ ਮੋਡ',
      reset: 'ਨਵਾਂ ਪਰਮਾਰਸ਼',
      step1: '੧. ਲੱਛਣ',
      step2: '੨. ਪਛਾਣ',
      step3: '੩. ਉਪਚਾਰ',
      welcomeTitle: 'ਆਪਣੀ ਸਮੱਸਿਆ ਲਿਖੋ ਜਾਂ ਬੋਲ ਕੇ ਦੱਸੋ',
      welcomeSub:
        '3-ਪੜਾਵੀ ਸਮਾਰਟ ਜਾਂਚ ਰਾਹੀਂ ਰਸਾਅ ਦਾ ਰੰਗ, ਰਾਹਤ ਦਾ ਤਰੀਕਾ, ਜੀਭ ਦੀ ਤਹਿ ਅਤੇ ਉਮਰ ਵਰਗ ਅਨੁਸਾਰ ਸਹੀ ਸ਼ੂਸਲਰ ਲੂਣ ਜਾਣੋ।',
      faceCheckBtn: 'ਫੇਸ ਫੋਟੋ ਨਾਲ ਆਫ਼ਲਾਈਨ ਜਾਂਚ ਕਰੋ',
      tongueCheckBtn: 'ਜੀਭ (ਜ਼ੁਬਾਨ) ਜਾਂਚ ਜੋੜੋ',
      skinCheckBtn: 'ਚਮੜੀ ਅਤੇ ਅੰਗ ਜਾਂਚ',
      quickPrompts: [
        'ਸਿਰ ਦਰਦ ਅਤੇ ਥਕਾਵਟ ਹੈ',
        'ਬੁਖਾਰ ਅਤੇ ਗਲੇ ਵਿੱਚ ਦਰਦ',
        'ਗੈਸ, ਐਸਿਡਿਟੀ ਅਤੇ ਜਲਣ',
        'ਜ਼ੁਕਾਮ, ਛਿੱਕਾਂ ਅਤੇ ਖੰਘ',
        'ਜੋੜਾਂ ਅਤੇ ਕਮਰ ਦਾ ਦਰਦ',
        'ਚਮੜੀ ਤੇ ਦਾਣੇ ਜਾਂ ਖੁਜਲੀ',
      ],
      triageHead: 'ਸਮਾਰਟ ਲੱਛਣ ਪਛਾਣ (ਤੁਰੰਤ ਚੁਣੋ)',
      triageDischarge: 'ਰਸਾਅ ਦਾ ਰੰਗ:',
      triageBetter: 'ਆਰਾਮ ਕਿਸ ਨਾਲ ਮਿਲਦਾ ਹੈ:',
      triageTongue: 'ਜੀਭ ਦੀ ਤਹਿ:',
      triageAge: 'ਉਮਰ ਵਰਗ (ਖੁਰਾਕ ਲਈ):',
      placeholder: 'ਆਪਣੀ ਸਮੱਸਿਆ ਲਿਖੋ...',
      micStart: 'ਬੋਲ ਕੇ ਲਿਖੋ',
      micStop: 'ਰੋਕੋ',
      listening: 'ਸੁਣ ਰਹੇ ਹਾਂ... ਕਿਰਪਾ ਕਰਕੇ ਬੋਲੋ',
      micUnsupported: 'ਇਸ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਵੌਇਸ ਟਾਈਪਿੰਗ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।',
      micDenied: 'ਮਾਈਕ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ ਮਿਲੀ। ਕਿਰਪਾ ਕਰਕੇ ਟਾਈਪ ਕਰੋ।',
      thinking: 'ਲੱਛਣਾਂ ਅਤੇ 12 ਲੂਣਾਂ ਦਾ ਮਿਲਾਨ ਹੋ ਰਿਹਾ ਹੈ...',
      confirmAnswers: 'ਜਵਾਬ ਭੇਜੋ ਤੇ ਉਪਚਾਰ ਕਾਰਡ ਦੇਖੋ',
      skipClarify: 'ਸਿੱਧਾ ਇਲਾਜ ਦੱਸੋ',
      primarySalts: 'ਮੁੱਖ ਬਾਇਓਕੈਮਿਕ ਲੂਣ',
      supportiveSalts: 'ਸਹਾਇਕ ਲੂਣ',
      bioCombTitle: 'ਢੁਕਵਾਂ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ (BC 1–28)',
      ageDosageTitle: 'ਉਮਰ ਅਨੁਸਾਰ ਖੁਰਾਕ ਤੇ ਪੋਟੈਂਸੀ',
      modalitiesTitle: 'ਮੁੱਖ ਲੱਛਣ ਤੇ ਚੁਣੇ ਸੰਕੇਤ',
      lifestyleTitle: 'ਖੁਰਾਕ ਤੇ ਜੀਵਨਸ਼ੈਲੀ ਸਲਾਹ',
      pediatricTitle: 'ਬਾਲ ਸੁਰੱਖਿਆ',
      fillCaseBtn: 'ਕੇਸ ਫਾਰਮ (A4 Form) ਵਿੱਚ ਭਰੋ',
      saveToRx: 'Rx ਡਾਇਰੀ ਵਿੱਚ ਸਾਂਭੋ',
      viewSalt: 'ਪੋਥੀ ਵਿੱਚ ਦੇਖੋ',
      viewBc: 'BC ਸੂਚੀ ਦੇਖੋ',
      engineAi: 'ਆਨਲਾਈਨ AI',
      engineOffline: 'ਆਫ਼ਲਾਈਨ ਇੰਜਣ',
      useOfflineBtn: 'ਆਫ਼ਲਾਈਨ ਵੇਦ ਇੰਜਣ ਨਾਲ ਤੁਰੰਤ ਜਵਾਬ ਲਓ',
      dragHint: 'ਖਿੱਚ ਕੇ ਕਿਤੇ ਵੀ ਰੱਖੋ',
      close: 'ਬੰਦ ਕਰੋ',
    },
    en: {
      launcher: 'Veda Assistant',
      title: 'Biochemic Veda Assistant v2.0',
      subAuto: 'Hybrid (Online AI + 100% Offline Engine)',
      subOffline: '100% Offline Veda Engine · 12 Salts & BC 1–28',
      modeAuto: 'Auto (AI + Offline)',
      modeOffline: 'Offline Only',
      reset: 'Clear Chat',
      step1: '1. Symptoms',
      step2: '2. Triage',
      step3: '3. Remedy',
      welcomeTitle: 'Describe any health problem by typing or speaking',
      welcomeSub:
        'Guided 3-step triage narrows discharge color, ameliorations, tongue coating, and age group before showing your remedy card.',
      faceCheckBtn: 'Analyze Face Photo (Offline)',
      tongueCheckBtn: 'Add Tongue Diagnosis Check',
      skinCheckBtn: 'Skin & Body Part Diagnosis',
      quickPrompts: [
        'Headache and mental fatigue',
        'Fever with sore throat',
        'Acidity, gas and heartburn',
        'Cold, sneezing and cough',
        'Joint stiffness or back pain',
        'Skin boils or itching',
      ],
      triageHead: 'Smart 3-Factor Quick Triage',
      triageDischarge: 'Discharge color:',
      triageBetter: 'Better with:',
      triageTongue: 'Tongue coating:',
      triageAge: 'Age group (for dosing):',
      placeholder: 'Describe your symptoms (e.g. headache worse in sun)...',
      micStart: 'Voice Input',
      micStop: 'Stop Mic',
      listening: 'Listening... please speak your symptoms',
      micUnsupported: 'Voice typing is not supported in this browser. Please type your symptoms.',
      micDenied: 'Microphone permission was denied. Please allow mic access or type instead.',
      thinking: 'Matching symptoms with 12 Tissue Salts & BC 1–28...',
      confirmAnswers: 'Send Triage & View Remedy Card',
      skipClarify: 'Skip & Show Remedy Now',
      primarySalts: 'Primary Tissue Salts',
      supportiveSalts: 'Supportive Salts',
      bioCombTitle: 'Recommended Bio-Combination (BC 1–28)',
      ageDosageTitle: 'Age-Specific Dosage & Potency (6X / 3X / 12X)',
      modalitiesTitle: 'Selected Modalities & Triage Cues',
      lifestyleTitle: 'Dietary & Lifestyle Guidance',
      pediatricTitle: 'Pediatric Safety Advisory',
      fillCaseBtn: 'Fill Case Record Form (A4)',
      saveToRx: 'Save to Rx Book',
      viewSalt: 'Open in Pothi',
      viewBc: 'Open Bio-Comb',
      engineAi: 'Online AI',
      engineOffline: 'Offline Veda Engine',
      useOfflineBtn: 'Generate Answer with Offline Veda Engine',
      dragHint: 'Drag to move anywhere',
      close: 'Close',
    },
  }[lang];

  const getSavedPrakriti = (): string | undefined => {
    try {
      const raw = localStorage.getItem('biochem_patient_profile');
      if (!raw) return undefined;
      const parsed = JSON.parse(raw) as { prakriti?: string };
      return parsed.prakriti;
    } catch {
      return undefined;
    }
  };

  const dispatchQuery = useCallback(
    async (
      nextHistory: AssistantMessage[],
      options?: { forceRecommend?: boolean; forceOffline?: boolean }
    ) => {
      setIsLoading(true);
      setErrorBanner(null);

      const simplifiedHistory = nextHistory.map((m) => ({
        sender: m.sender,
        text: m.text,
      }));
      const prakriti = getSavedPrakriti();
      const isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true;
      const shouldUseOffline = options?.forceOffline || mode === 'offline' || !isOnline;

      if (shouldUseOffline) {
        const payload = runOfflineBiochemicEngine({
          messages: simplifiedHistory,
          lang,
          prakriti,
          forceRecommend: options?.forceRecommend,
        });
        const replyMsg: AssistantMessage = {
          id: `ast_${Date.now()}`,
          sender: 'assistant',
          text: payload.reply,
          timestamp: new Date().toISOString(),
          engine: 'offline',
          payload,
        };
        setMessages([...nextHistory, replyMsg]);
        setIsLoading(false);
        playChime?.();
        return;
      }

      try {
        const response = await fetch('/api/biochemic-assistant', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            lang,
            messages: simplifiedHistory,
            prakriti,
            forceRecommend: options?.forceRecommend === true,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          if (response.status === 429 || data?.error === 'QUOTA_EXCEEDED') {
            // Automatically fall back to 100% offline Veda Engine without showing error banner
            const payload = runOfflineBiochemicEngine({
              messages: simplifiedHistory,
              lang,
              prakriti,
              forceRecommend: options?.forceRecommend,
            });
            const replyMsg: AssistantMessage = {
              id: `ast_${Date.now()}`,
              sender: 'assistant',
              text: payload.reply,
              timestamp: new Date().toISOString(),
              engine: 'offline',
              payload,
            };
            setMessages([...nextHistory, replyMsg]);
            setIsLoading(false);
            playChime?.();
            return;
          }
          const msg =
            typeof data?.message === 'string' && data.message.trim()
              ? data.message
              : 'Online assistant could not complete this request.';
          setErrorBanner(msg);
          setIsLoading(false);
          return;
        }

        const payload = data as AssistantResponsePayload;
        const replyMsg: AssistantMessage = {
          id: `ast_${Date.now()}`,
          sender: 'assistant',
          text: payload.reply,
          timestamp: new Date().toISOString(),
          engine: 'ai',
          payload,
        };
        setMessages([...nextHistory, replyMsg]);
        playChime?.();
      } catch {
        // Seamless offline fallback
        const payload = runOfflineBiochemicEngine({
          messages: simplifiedHistory,
          lang,
          prakriti,
          forceRecommend: options?.forceRecommend,
        });
        setMessages([
          ...nextHistory,
          {
            id: `ast_${Date.now()}`,
            sender: 'assistant',
            text: payload.reply,
            timestamp: new Date().toISOString(),
            engine: 'offline',
            payload,
          },
        ]);
        if (typeof navigator !== 'undefined' && navigator.onLine) {
          setErrorBanner(
            lang === 'hi'
              ? 'ऑनलाइन AI सर्वर उपलब्ध नहीं था — ऑफ़लाइन वेद इंजन से उत्तर तैयार किया गया।'
              : lang === 'pa'
              ? 'ਆਨਲਾਈਨ AI ਸਰਵਰ ਉਪਲਬਧ ਨਹੀਂ ਸੀ — ਆਫ਼ਲਾਈਨ ਵੇਦ ਇੰਜਣ ਨਾਲ ਜਵਾਬ ਤਿਆਰ ਕੀਤਾ ਗਿਆ।'
              : 'Online AI server was unreachable — answered immediately using the Offline Veda Engine.'
          );
        }
      } finally {
        setIsLoading(false);
      }
    },
    [lang, mode, playChime]
  );

  const handleSendText = async (customText?: string, forceRecommend = false) => {
    const trimmed = (customText ?? inputText).trim();
    if (!trimmed || isLoading) return;

    const userMsg: AssistantMessage = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toISOString(),
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!customText) {
      setInputText('');
      setInterimText('');
    }
    await dispatchQuery(nextHistory, { forceRecommend });
  };

  const updateTriageChip = (
    msgId: string,
    field: keyof TriageSelectionState,
    value: string
  ) => {
    const current = triageByMsg[msgId] || {};
    const next: TriageSelectionState = {
      ...current,
      [field]: current[field] === value ? undefined : value,
    };
    setTriageByMsg((prev) => ({ ...prev, [msgId]: next }));
    setLastTriage((lt) => ({ ...lt, ...next }));
    playChime?.();
  };

  const handleClarifyOptionSelect = (msgId: string, qId: string, optionText: string) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [`${msgId}:${qId}`]: optionText,
    }));
  };

  const handleSubmitClarifyingAnswers = async (msg: AssistantMessage) => {
    if (isLoading) return;
    const questions = msg.payload?.clarifyingQuestions || [];
    const triage = triageByMsg[msg.id] || {};
    const parts: string[] = [];

    if (triage.discharge) {
      const d = DISCHARGE_CHIPS.find((c) => c.id === triage.discharge);
      if (d) parts.push(`${t.triageDischarge} ${d.label[lang]} (${d.queryHint})`);
    }
    if (triage.betterWith) {
      const b = BETTER_WITH_CHIPS.find((c) => c.id === triage.betterWith);
      if (b) parts.push(`${t.triageBetter} ${b.label[lang]} (${b.queryHint})`);
    }
    if (triage.tongue) {
      const tg = TONGUE_CHIPS.find((c) => c.id === triage.tongue);
      if (tg) parts.push(`${t.triageTongue} ${tg.label[lang]} (${tg.queryHint})`);
    }
    if (triage.ageGroup) {
      const ag = AGE_GROUP_CHIPS.find((c) => c.id === triage.ageGroup);
      if (ag) parts.push(`${t.triageAge} ${ag.label[lang]}`);
      setLastTriage((prev) => ({ ...prev, ...triage }));
    }

    questions.forEach((q) => {
      const ans = selectedAnswers[`${msg.id}:${q.id}`];
      if (ans) parts.push(`${q.question} -> ${ans}`);
    });

    if (parts.length === 0) return;
    await handleSendText(parts.join(' | '), true);
  };

  const handleSkipToRemedy = async () => {
    if (isLoading || messages.length === 0) return;
    await dispatchQuery(messages, { forceRecommend: true });
  };

  const handleFallbackOffline = async () => {
    if (isLoading || messages.length === 0) return;
    await dispatchQuery(messages, { forceOffline: true });
  };

  const handleReset = () => {
    setMessages([]);
    setSelectedAnswers({});
    setTriageByMsg({});
    setLastTriage({ ageGroup: 'adult' });
    setErrorBanner(null);
    setVoiceNotice(null);
    setInterimText('');
    setInputText('');
    playChime?.();
  };

  const handleToggleVoice = () => {
    setVoiceNotice(null);
    if (isListening) {
      try {
        recognitionRef.current?.stop?.();
      } catch {
        // ignore
      }
      setIsListening(false);
      setInterimText('');
      return;
    }

    const SpeechRecognition =
      (window as unknown as { SpeechRecognition?: any }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: any }).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceNotice(t.micUnsupported);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-IN';
      recognitionRef.current = recognition;

      setIsListening(true);
      setInterimText('');
      playChime?.();

      recognition.onresult = (event: any) => {
        let finalStr = '';
        let interimStr = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const piece = event.results[i]?.[0]?.transcript || '';
          if (event.results[i].isFinal) {
            finalStr += piece;
          } else {
            interimStr += piece;
          }
        }
        if (finalStr.trim()) {
          setInputText((prev) => (prev ? `${prev} ${finalStr.trim()}` : finalStr.trim()));
          setInterimText('');
        } else {
          setInterimText(interimStr);
        }
      };

      recognition.onerror = (ev: any) => {
        setIsListening(false);
        setInterimText('');
        if (ev?.error === 'not-allowed' || ev?.error === 'service-not-allowed') {
          setVoiceNotice(t.micDenied);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        setInterimText('');
      };

      recognition.start();
    } catch {
      setIsListening(false);
      setInterimText('');
      setVoiceNotice(t.micUnsupported);
    }
  };

  const getAgeDosageEntry = () => {
    const key = lastTriage.ageGroup || 'adult';
    return AGE_GROUP_CHIPS.find((a) => a.id === key) || AGE_GROUP_CHIPS[2];
  };

  const getSelectedModalitySummary = () => {
    const items: string[] = [];
    if (lastTriage.discharge) {
      const d = DISCHARGE_CHIPS.find((c) => c.id === lastTriage.discharge);
      if (d) items.push(`${t.triageDischarge} ${d.label[lang]}`);
    }
    if (lastTriage.betterWith) {
      const b = BETTER_WITH_CHIPS.find((c) => c.id === lastTriage.betterWith);
      if (b) items.push(`${t.triageBetter} ${b.label[lang]}`);
    }
    if (lastTriage.tongue) {
      const tg = TONGUE_CHIPS.find((c) => c.id === lastTriage.tongue);
      if (tg) items.push(`${t.triageTongue} ${tg.label[lang]}`);
    }
    if (lastTriage.ageGroup) {
      const ag = AGE_GROUP_CHIPS.find((c) => c.id === lastTriage.ageGroup);
      if (ag) items.push(`${t.triageAge} ${ag.label[lang]}`);
    }
    return items;
  };

  const handleSaveResultToRx = (payload: AssistantResponsePayload) => {
    const firstPrimary = payload.primarySalts?.[0] || payload.supportiveSalts?.[0];
    if (!firstPrimary) return;

    const firstUserQuery = messages.find((m) => m.sender === 'user')?.text || '';
    const ageDose = getAgeDosageEntry();
    const bcPrefix =
      lang === 'hi'
        ? 'बायो-कॉम्बिनेशन'
        : lang === 'pa'
        ? 'ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ'
        : 'Bio-Combination';
    const bcSummary = payload.bioCombinations?.length
      ? `${bcPrefix}: ${payload.bioCombinations.map((b) => b.code).join(', ')}. `
      : '';
    const allSaltsSummary = [...(payload.primarySalts || []), ...(payload.supportiveSalts || [])]
      .map((s) => `${formatSaltLabel(s.saltId, lang, s.role)}: ${s.reason}`)
      .join(' | ');

    onSaveToRxBook({
      saltId: firstPrimary.saltId,
      complaint:
        firstUserQuery.slice(0, 140) ||
        (lang === 'hi'
          ? 'वेद सहायक परामर्श (सामान्य संतुलन)'
          : lang === 'pa'
          ? 'ਵੇਦ ਸਹਾਇਕ ਪਰਮਾਰਸ਼ (ਆਮ ਸੰਤੁਲਨ)'
          : 'Veda Assistant Consultation'),
      potency: ageDose.potency,
      notes: `${bcSummary}${allSaltsSummary} | ${ageDose.dosageNote[lang]}`,
      timestamp: Date.now(),
    });
    setIsOpen(false);
  };

  const handleFillA4CaseForm = (payload: AssistantResponsePayload) => {
    if (!onFillCaseForm) return;
    const firstUserQuery = messages.find((m) => m.sender === 'user')?.text || '';
    const ageDose = getAgeDosageEntry();

    const primaryNames = (payload.primarySalts || [])
      .map((s) => formatSaltLabel(s.saltId, lang, 'primary'))
      .join(', ');
    const supportiveNames = (payload.supportiveSalts || [])
      .map((s) => formatSaltLabel(s.saltId, lang, 'supportive'))
      .join(', ');

    const bcPrefix =
      lang === 'hi'
        ? 'बायो-कॉम्बिनेशन'
        : lang === 'pa'
        ? 'ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ'
        : 'Bio-Combination';
    const bcSummary = payload.bioCombinations?.length
      ? `${bcPrefix}: ${payload.bioCombinations
          .map((b) => {
            const obj = BIO_COMBINATIONS.find((x) => x.code === b.code);
            return obj ? `${b.code} (${obj.title[lang]})` : b.code;
          })
          .join(', ')}`
      : '';

    const tongueOptId = TONGUE_CHIPS.find((c) => c.id === lastTriage.tongue)?.caseOptionId;
    const dischargeOptId = DISCHARGE_CHIPS.find((c) => c.id === lastTriage.discharge)?.caseOptionId;
    const amelOptId = BETTER_WITH_CHIPS.find((c) => c.id === lastTriage.betterWith)?.caseOptionId;

    const modalitiesList = getSelectedModalitySummary();
    const defaultComplaint =
      lang === 'hi'
        ? 'वेद सहायक परामर्श: सामान्य दैनिक लवण संतुलन हेतु'
        : lang === 'pa'
        ? 'ਵੇਦ ਸਹਾਇਕ ਪਰਮਾਰਸ਼: ਆਮ ਰੋਜ਼ਾਨਾ ਲੂਣ ਸੰਤੁਲਨ ਲਈ'
        : 'Veda Assistant Consultation: General daily tissue-salt balance';

    const potencyNotesParts = [
      primaryNames,
      supportiveNames,
      bcSummary,
      ageDose.dosageNote[lang],
      payload.potencyGuidance || '',
    ].filter(Boolean);

    const dietParts = [payload.lifestyleTip || '', payload.pediatricSafety || ''].filter(Boolean);

    onFillCaseForm({
      chiefComplaint: firstUserQuery.trim() || defaultComplaint,
      modalitiesText: modalitiesList.join(' · '),
      onsetAndCourse:
        lang === 'hi'
          ? 'वेद सहायक v2.0 स्मार्ट पहचान द्वारा संकलित'
          : lang === 'pa'
          ? 'ਵੇਦ ਸਹਾਇਕ v2.0 ਸਮਾਰਟ ਪਛਾਣ ਰਾਹੀਂ ਤਿਆਰ'
          : 'Structured via Veda Assistant v2.0 Smart Triage',
      tongueCoating: tongueOptId ? [tongueOptId] : [],
      dischargeAppearance: dischargeOptId ? [dischargeOptId] : [],
      ameliorations: amelOptId ? [amelOptId] : [],
      potencyBioCombNotes: potencyNotesParts.join(' | '),
      dietRegimenAdvice: dietParts.join(' | '),
      ageGroupHint: lastTriage.ageGroup,
      timestamp: Date.now(),
    });
    setIsOpen(false);
  };

  const modalSheet =
    isOpen && typeof document !== 'undefined'
      ? createPortal(
          <div
            className={`theme-${theme} fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-xs sm:p-4`}
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsOpen(false);
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={t.title}
              style={
                modalOffset.x !== 0 || modalOffset.y !== 0
                  ? { transform: `translate(${modalOffset.x}px, ${modalOffset.y}px)` }
                  : undefined
              }
              className="w-full sm:max-w-xl bg-[var(--bg-card)] text-[var(--text-main)] border-t sm:border border-[var(--border-color)] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col max-h-[90dvh] sm:max-h-[86vh] overflow-hidden"
            >
              {/* Mobile Drag Handle */}
              <div className="sm:hidden pt-2.5 pb-1 flex justify-center bg-[var(--bg-card)]">
                <span className="w-10 h-1.5 rounded-full bg-[var(--border-color)]" />
              </div>

              {/* Draggable Desktop Header */}
              <div
                onPointerDown={handleModalHeaderPointerDown}
                onPointerMove={handleModalHeaderPointerMove}
                onPointerUp={handleModalHeaderPointerUp}
                onPointerCancel={handleModalHeaderPointerUp}
                className="px-4 py-3 border-b border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-between gap-2 shrink-0 sm:cursor-move select-none"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <GripHorizontal className="hidden sm:block w-4 h-4 text-[var(--text-muted)] shrink-0" />
                    <MessageSquareHeart className="w-5 h-5 text-[var(--accent-primary)] shrink-0" />
                    <h2 className="text-sm sm:text-base font-bold font-serif truncate">
                      {t.title}
                    </h2>
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)] mt-0.5 truncate">
                    {mode === 'offline' ? t.subOffline : t.subAuto}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-[38px] px-2.5 py-1.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] hover:border-amber-500 flex items-center gap-1 cursor-pointer transition-colors text-[11px] font-bold"
                    title={t.reset}
                    aria-label={t.reset}
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                    <span className="hidden sm:inline">{t.reset}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="min-w-[40px] min-h-[40px] p-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)] flex items-center justify-center cursor-pointer transition-colors"
                    aria-label={t.close}
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Engine Switcher + 3-Step Triage Indicator */}
              <div className="px-4 py-2 bg-[var(--bg-card-sub)] border-b border-[var(--border-color)] flex flex-wrap items-center justify-between gap-2 shrink-0">
                <div className="inline-flex p-0.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]">
                  <button
                    type="button"
                    onClick={() => setMode('auto')}
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1 ${
                      mode === 'auto'
                        ? 'bg-[var(--accent-primary)] text-white shadow-2xs'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>{t.modeAuto}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('offline')}
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1 ${
                      mode === 'offline'
                        ? 'bg-[var(--accent-primary)] text-white shadow-2xs'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    <WifiOff className="w-3 h-3" />
                    <span>{t.modeOffline}</span>
                  </button>
                </div>

                {/* 3-Step Triage Progress */}
                <div className="flex items-center gap-1 text-[10px] font-bold">
                  {[
                    { num: 1, label: t.step1 },
                    { num: 2, label: t.step2 },
                    { num: 3, label: t.step3 },
                  ].map((s, idx) => (
                    <React.Fragment key={s.num}>
                      <span
                        className={`px-1.5 py-0.5 rounded-md ${
                          activeStep === s.num
                            ? 'bg-amber-600 text-white'
                            : activeStep > s.num
                            ? 'bg-emerald-600/20 text-emerald-800 dark:text-emerald-300'
                            : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {s.label}
                      </span>
                      {idx < 2 && <span className="text-[var(--text-muted)]">›</span>}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Scrollable Conversation Stage */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-[var(--bg-main)]">
                {messages.length === 0 ? (
                  <div className="space-y-3.5 py-1">
                    <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]">
                      <h3 className="text-sm sm:text-base font-bold font-serif">
                        {t.welcomeTitle}
                      </h3>
                      <p className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">
                        {t.welcomeSub}
                      </p>
                    </div>

                    {/* Quick Face, Tongue & Skin Studio Checks */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setIsOpen(false);
                          if (onOpenFacialStudio) {
                            onOpenFacialStudio('face');
                          } else {
                            onNavigateVault('facial');
                          }
                        }}
                        className="w-full min-h-[46px] px-3 py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/35 text-xs font-bold text-amber-900 dark:text-amber-200 flex items-center justify-between gap-2 transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-2 text-left">
                          <Camera className="w-4 h-4 shrink-0 text-amber-700 dark:text-amber-400" />
                          <span className="leading-tight">{t.faceCheckBtn}</span>
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsOpen(false);
                          if (onOpenFacialStudio) {
                            onOpenFacialStudio('tongue');
                          } else {
                            onNavigateVault('facial');
                          }
                        }}
                        className="w-full min-h-[46px] px-3 py-2.5 rounded-xl bg-teal-600/10 hover:bg-teal-600/20 border border-teal-600/35 text-xs font-bold text-teal-900 dark:text-teal-200 flex items-center justify-between gap-2 transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-2 text-left">
                          <ScanEye className="w-4 h-4 shrink-0 text-teal-700 dark:text-teal-400" />
                          <span className="leading-tight">{t.tongueCheckBtn}</span>
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsOpen(false);
                          if (onOpenFacialStudio) {
                            onOpenFacialStudio('skin');
                          } else {
                            onNavigateVault('facial');
                          }
                        }}
                        className="w-full min-h-[46px] px-3 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/35 text-xs font-bold text-rose-900 dark:text-rose-200 flex items-center justify-between gap-2 transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-2 text-left">
                          <Hand className="w-4 h-4 shrink-0 text-rose-700 dark:text-rose-400" />
                          <span className="leading-tight">{t.skinCheckBtn}</span>
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {t.quickPrompts.map((prompt, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSendText(prompt)}
                          className="min-h-[44px] px-3.5 py-2.5 text-left rounded-xl bg-[var(--bg-card)] hover:bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-medium text-[var(--text-main)] flex items-center justify-between gap-2 transition-colors cursor-pointer"
                        >
                          <span className="leading-snug">{prompt}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  messages.map((msg, mIdx) => {
                    const isLastAssistant =
                      msg.sender === 'assistant' && mIdx === messages.length - 1;

                    if (msg.sender === 'user') {
                      return (
                        <div key={msg.id} className="flex justify-end">
                          <div className="max-w-[88%] px-3.5 py-2.5 rounded-2xl rounded-br-sm bg-[var(--accent-primary)] text-white text-xs sm:text-sm leading-relaxed shadow-xs">
                            {msg.text}
                          </div>
                        </div>
                      );
                    }

                    const payload = msg.payload;
                    const questions = payload?.clarifyingQuestions || [];
                    const triage = triageByMsg[msg.id] || {};
                    const hasAnyTriage =
                      Boolean(triage.discharge) ||
                      Boolean(triage.betterWith) ||
                      Boolean(triage.tongue) ||
                      Boolean(triage.ageGroup);
                    const hasAnySelection =
                      hasAnyTriage ||
                      questions.some((q) => Boolean(selectedAnswers[`${msg.id}:${q.id}`]));
                    const ageDose = getAgeDosageEntry();
                    const modalitySummary = getSelectedModalitySummary();

                    return (
                      <div key={msg.id} className="space-y-3">
                        {/* Engine Meta Line */}
                        <div className="text-[11px] text-[var(--text-muted)] flex items-center gap-1.5">
                          <span>{msg.engine === 'ai' ? t.engineAi : t.engineOffline}</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {lang === 'hi'
                              ? 'बायोकेमिक वेद'
                              : lang === 'pa'
                              ? 'ਬਾਇਓਕੈਮਿਕ ਵੇਦ'
                              : 'Biochemic Veda'}
                          </span>
                        </div>

                        {/* Assistant Narrative Bubble */}
                        <div className="p-3.5 rounded-2xl rounded-tl-sm bg-[var(--bg-card)] border border-[var(--border-color)] text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                          {msg.text}
                        </div>

                        {/* Step 2: Structured Smart 3-Factor Triage + Domain Clarifying Chips */}
                        {payload?.stage === 'clarify' && (
                          <div className="space-y-3 p-3.5 rounded-2xl bg-[var(--bg-card)] border border-amber-500/35">
                            <p className="text-xs font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>{t.triageHead}</span>
                            </p>

                            {/* Discharge Color Chips */}
                            <div className="space-y-1.5">
                              <p className="text-[11px] font-bold text-[var(--text-main)]">
                                {t.triageDischarge}
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {DISCHARGE_CHIPS.map((opt) => {
                                  const active = triage.discharge === opt.id;
                                  return (
                                    <button
                                      key={opt.id}
                                      type="button"
                                      disabled={!isLastAssistant || isLoading}
                                      onClick={() => updateTriageChip(msg.id, 'discharge', opt.id)}
                                      className={`px-2.5 py-1.5 rounded-xl text-[11px] border font-medium transition-colors cursor-pointer disabled:opacity-70 flex items-center gap-1 ${
                                        active
                                          ? 'bg-teal-800 text-white border-teal-700 font-bold'
                                          : 'bg-[var(--bg-card-sub)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-500'
                                      }`}
                                    >
                                      {active && <Check className="w-3 h-3" />}
                                      <span>{opt.label[lang]}</span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Better With Chips */}
                            <div className="space-y-1.5">
                              <p className="text-[11px] font-bold text-[var(--text-main)]">
                                {t.triageBetter}
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {BETTER_WITH_CHIPS.map((opt) => {
                                  const active = triage.betterWith === opt.id;
                                  return (
                                    <button
                                      key={opt.id}
                                      type="button"
                                      disabled={!isLastAssistant || isLoading}
                                      onClick={() => updateTriageChip(msg.id, 'betterWith', opt.id)}
                                      className={`px-2.5 py-1.5 rounded-xl text-[11px] border font-medium transition-colors cursor-pointer disabled:opacity-70 flex items-center gap-1 ${
                                        active
                                          ? 'bg-teal-800 text-white border-teal-700 font-bold'
                                          : 'bg-[var(--bg-card-sub)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-500'
                                      }`}
                                    >
                                      {active && <Check className="w-3 h-3" />}
                                      <span>{opt.label[lang]}</span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Tongue Coating Chips */}
                            <div className="space-y-1.5">
                              <p className="text-[11px] font-bold text-[var(--text-main)]">
                                {t.triageTongue}
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {TONGUE_CHIPS.map((opt) => {
                                  const active = triage.tongue === opt.id;
                                  return (
                                    <button
                                      key={opt.id}
                                      type="button"
                                      disabled={!isLastAssistant || isLoading}
                                      onClick={() => updateTriageChip(msg.id, 'tongue', opt.id)}
                                      className={`px-2.5 py-1.5 rounded-xl text-[11px] border font-medium transition-colors cursor-pointer disabled:opacity-70 flex items-center gap-1 ${
                                        active
                                          ? 'bg-teal-800 text-white border-teal-700 font-bold'
                                          : 'bg-[var(--bg-card-sub)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-500'
                                      }`}
                                    >
                                      {active && <Check className="w-3 h-3" />}
                                      <span>{opt.label[lang]}</span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Age Group Chips */}
                            <div className="space-y-1.5">
                              <p className="text-[11px] font-bold text-[var(--text-main)]">
                                {t.triageAge}
                              </p>
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                                {AGE_GROUP_CHIPS.map((opt) => {
                                  const active = triage.ageGroup === opt.id;
                                  return (
                                    <button
                                      key={opt.id}
                                      type="button"
                                      disabled={!isLastAssistant || isLoading}
                                      onClick={() => updateTriageChip(msg.id, 'ageGroup', opt.id)}
                                      className={`px-2 py-1.5 rounded-xl text-[11px] border font-medium transition-colors cursor-pointer disabled:opacity-70 flex items-center justify-center gap-1 text-center ${
                                        active
                                          ? 'bg-amber-600 text-white border-amber-500 font-bold'
                                          : 'bg-[var(--bg-card-sub)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-500'
                                      }`}
                                    >
                                      {active && <Check className="w-3 h-3 shrink-0" />}
                                      <span className="leading-tight">{opt.label[lang]}</span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Additional Domain Clarifying Questions */}
                            {questions.map((q) => {
                              const picked = selectedAnswers[`${msg.id}:${q.id}`];
                              return (
                                <div key={q.id} className="space-y-2 pt-2 border-t border-[var(--border-color)]">
                                  <p className="text-xs font-bold text-[var(--text-main)]">
                                    {q.question}
                                  </p>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                    {q.options.map((opt) => {
                                      const isSelected = picked === opt;
                                      return (
                                        <button
                                          key={opt}
                                          type="button"
                                          disabled={!isLastAssistant || isLoading}
                                          onClick={() =>
                                            handleClarifyOptionSelect(msg.id, q.id, opt)
                                          }
                                          className={`min-h-[40px] px-3 py-1.5 text-left rounded-xl border text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer disabled:opacity-70 ${
                                            isSelected
                                              ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)] font-semibold'
                                              : 'bg-[var(--bg-card-sub)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-500/60'
                                          }`}
                                        >
                                          <span className="leading-snug">{opt}</span>
                                          {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              );
                            })}

                            {isLastAssistant && (
                              <div className="pt-1 flex flex-wrap items-center gap-2">
                                <button
                                  type="button"
                                  disabled={!hasAnySelection || isLoading}
                                  onClick={() => handleSubmitClarifyingAnswers(msg)}
                                  className="min-h-[44px] flex-1 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-45 text-white text-xs font-bold transition-colors cursor-pointer"
                                >
                                  {t.confirmAnswers}
                                </button>
                                <button
                                  type="button"
                                  disabled={isLoading}
                                  onClick={handleSkipToRemedy}
                                  className="min-h-[44px] px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-semibold text-[var(--text-main)] hover:border-amber-500 cursor-pointer"
                                >
                                  {t.skipClarify}
                                </button>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Step 3: Rich Structured Clinical Remedy Card */}
                        {payload?.stage === 'recommend' && (
                          <div className="rounded-2xl bg-[var(--bg-card)] border-2 border-teal-700/30 shadow-sm overflow-hidden divide-y divide-[var(--border-color)]">
                            {/* Primary Salts */}
                            {payload.primarySalts && payload.primarySalts.length > 0 && (
                              <div className="p-3.5 space-y-2.5">
                                <h4 className="text-xs font-bold text-teal-800 dark:text-teal-300 uppercase tracking-wide">
                                  {t.primarySalts}
                                </h4>
                                <div className="space-y-2">
                                  {payload.primarySalts.map((rec) => {
                                    const salt = TISSUE_SALTS.find((s) => s.id === rec.saltId);
                                    if (!salt) return null;
                                    return (
                                      <button
                                        key={rec.saltId}
                                        type="button"
                                        onClick={() => {
                                          onNavigateVault('pothi', salt.id);
                                          setIsOpen(false);
                                        }}
                                        className="w-full text-left p-3 rounded-xl bg-amber-500/8 hover:border-amber-500/60 border border-amber-500/25 transition-colors cursor-pointer space-y-1"
                                      >
                                        <div className="flex items-start justify-between gap-2">
                                          <span className="text-xs sm:text-sm font-bold text-[var(--text-main)]">
                                            #{salt.number} · {getShortSaltCommonName(salt.id, lang)} ({salt.latinName})
                                          </span>
                                          <span className="text-[11px] font-semibold text-[var(--accent-primary)] inline-flex items-center gap-1 shrink-0">
                                            <BookOpen className="w-3 h-3" />
                                            <span>{t.viewSalt}</span>
                                          </span>
                                        </div>
                                        <div className="text-[11px] text-[var(--text-muted)] font-mono">
                                          {salt.chemicalFormula}
                                        </div>
                                        <p className="text-xs text-[var(--text-main)] leading-relaxed pt-0.5">
                                          {rec.reason}
                                        </p>
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            )}

                            {/* Supportive Salts */}
                            {payload.supportiveSalts && payload.supportiveSalts.length > 0 && (
                              <div className="p-3.5 space-y-2">
                                <h4 className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wide">
                                  {t.supportiveSalts}
                                </h4>
                                <div className="space-y-2">
                                  {payload.supportiveSalts.map((rec) => {
                                    const salt = TISSUE_SALTS.find((s) => s.id === rec.saltId);
                                    if (!salt) return null;
                                    return (
                                      <button
                                        key={rec.saltId}
                                        type="button"
                                        onClick={() => {
                                          onNavigateVault('pothi', salt.id);
                                          setIsOpen(false);
                                        }}
                                        className="w-full text-left p-2.5 rounded-xl bg-[var(--bg-card-sub)] hover:border-amber-500/60 border border-[var(--border-color)] transition-colors cursor-pointer"
                                      >
                                        <div className="flex items-start justify-between gap-2">
                                          <span className="text-xs font-bold">
                                            #{salt.number} · {getShortSaltCommonName(salt.id, lang)} ({salt.latinName})
                                          </span>
                                          <span className="text-[11px] text-[var(--accent-primary)] font-semibold shrink-0">
                                            {t.viewSalt}
                                          </span>
                                        </div>
                                        <p className="text-[11px] text-[var(--text-muted)] mt-0.5 leading-relaxed">
                                          {rec.reason}
                                        </p>
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            )}

                            {/* Recommended Bio-Combination (BC 1–28) */}
                            {payload.bioCombinations && payload.bioCombinations.length > 0 && (
                              <div className="p-3.5 space-y-2">
                                <h4 className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wide">
                                  {t.bioCombTitle}
                                </h4>
                                <div className="space-y-2">
                                  {payload.bioCombinations.map((bcRec) => {
                                    const bcObj = BIO_COMBINATIONS.find((b) => b.code === bcRec.code);
                                    return (
                                      <button
                                        key={bcRec.code}
                                        type="button"
                                        onClick={() => {
                                          onNavigateVault('biocombinations');
                                          setIsOpen(false);
                                        }}
                                        className="w-full text-left p-2.5 rounded-xl bg-[var(--bg-card-sub)] hover:border-amber-500/60 border border-[var(--border-color)] transition-colors cursor-pointer"
                                      >
                                        <div className="flex items-center justify-between gap-2">
                                          <span className="text-xs font-bold flex items-center gap-1.5">
                                            <Layers className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                                            <span>
                                              {bcRec.code}
                                              {bcObj ? ` · ${bcObj.title[lang]}` : ''}
                                            </span>
                                          </span>
                                          <span className="text-[11px] text-[var(--accent-primary)] font-semibold shrink-0">
                                            {t.viewBc}
                                          </span>
                                        </div>
                                        <p className="text-[11px] text-[var(--text-muted)] mt-0.5 leading-relaxed">
                                          {bcRec.reason}
                                        </p>
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            )}

                            {/* Age-Specific Dosage, Modalities, Lifestyle & Safety */}
                            <div className="p-3.5 space-y-2.5 text-xs leading-relaxed">
                              <div className="p-2.5 rounded-xl bg-teal-600/10 border border-teal-600/25">
                                <div className="font-bold text-teal-900 dark:text-teal-200">
                                  {t.ageDosageTitle}
                                </div>
                                <p className="text-[var(--text-main)] mt-0.5">
                                  {ageDose.dosageNote[lang]}
                                </p>
                              </div>

                              {modalitySummary.length > 0 && (
                                <div>
                                  <div className="font-bold text-[var(--text-main)]">
                                    {t.modalitiesTitle}
                                  </div>
                                  <p className="text-[var(--text-muted)] mt-0.5">
                                    {modalitySummary.join(' · ')}
                                  </p>
                                </div>
                              )}

                              {payload.lifestyleTip && (
                                <div>
                                  <div className="font-bold text-[var(--text-main)]">
                                    {t.lifestyleTitle}
                                  </div>
                                  <p className="text-[var(--text-muted)] mt-0.5">
                                    {payload.lifestyleTip}
                                  </p>
                                </div>
                              )}

                              {payload.pediatricSafety && (
                                <div className="pt-2 border-t border-[var(--border-color)]">
                                  <div className="font-bold text-amber-700 dark:text-amber-400">
                                    {t.pediatricTitle}
                                  </div>
                                  <p className="text-[var(--text-muted)] mt-0.5">
                                    {payload.pediatricSafety}
                                  </p>
                                </div>
                              )}

                              {payload.medicalConsultNote && (
                                <div className="pt-2 border-t border-[var(--border-color)] flex items-start gap-2 text-[11px] text-[var(--text-muted)]">
                                  <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                  <p>{payload.medicalConsultNote}</p>
                                </div>
                              )}

                              {/* Primary Action Buttons: Fill A4 Case Record Form + Save to Rx Book */}
                              {payload.primarySalts?.length || payload.supportiveSalts?.length ? (
                                <div className="pt-2 border-t border-[var(--border-color)] grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  {onFillCaseForm && (
                                    <button
                                      type="button"
                                      onClick={() => handleFillA4CaseForm(payload)}
                                      className="min-h-[44px] px-3.5 py-2 rounded-xl bg-teal-800 hover:bg-teal-900 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors shadow-xs"
                                    >
                                      <ClipboardList className="w-4 h-4 text-amber-300 shrink-0" />
                                      <span>{t.fillCaseBtn}</span>
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => handleSaveResultToRx(payload)}
                                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[var(--accent-primary)] hover:opacity-95 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-opacity"
                                  >
                                    <BookmarkPlus className="w-4 h-4 shrink-0" />
                                    <span>{t.saveToRx}</span>
                                  </button>
                                </div>
                              ) : null}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}

                {isLoading && (
                  <div className="p-3 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] flex items-center gap-2.5 text-xs text-[var(--text-muted)]">
                    <Loader2 className="w-4 h-4 animate-spin text-[var(--accent-primary)] shrink-0" />
                    <span>{t.thinking}</span>
                  </div>
                )}

                {errorBanner && (
                  <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/40 space-y-2.5 text-xs">
                    <div className="flex items-start gap-2 text-[var(--text-main)]">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <p className="leading-relaxed">{errorBanner}</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleFallbackOffline}
                      className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <WifiOff className="w-3.5 h-3.5" />
                      <span>{t.useOfflineBtn}</span>
                    </button>
                  </div>
                )}

                <div ref={scrollEndRef} />
              </div>

              {/* Voice / Composer Footer */}
              <div className="p-3 bg-[var(--bg-card)] border-t border-[var(--border-color)] space-y-2 shrink-0 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
                {isListening && (
                  <div className="text-[11px] font-semibold text-red-600 dark:text-red-400 px-1 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
                    <span>{interimText || t.listening}</span>
                  </div>
                )}
                {voiceNotice && (
                  <div className="text-[11px] text-amber-700 dark:text-amber-300 px-1">
                    {voiceNotice}
                  </div>
                )}

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendText();
                  }}
                  className="flex items-center gap-2"
                >
                  <button
                    type="button"
                    onClick={handleToggleVoice}
                    className={`min-w-[44px] min-h-[44px] rounded-xl border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                      isListening
                        ? 'bg-red-600 text-white border-red-600 animate-pulse'
                        : 'bg-[var(--bg-card-sub)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-500'
                    }`}
                    title={isListening ? t.micStop : t.micStart}
                    aria-label={isListening ? t.micStop : t.micStart}
                  >
                    {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </button>

                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder={t.placeholder}
                    className="flex-1 min-w-0 min-h-[44px] px-3.5 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] focus:outline-none focus:border-amber-500 text-xs sm:text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)]"
                  />

                  <button
                    type="submit"
                    disabled={!inputText.trim() || isLoading}
                    className="min-w-[44px] min-h-[44px] px-3.5 rounded-xl bg-[var(--accent-primary)] text-white disabled:opacity-45 flex items-center justify-center cursor-pointer transition-opacity shrink-0"
                    aria-label="Send"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  const launcherStyle: React.CSSProperties = launcherPos
    ? { left: `${launcherPos.x}px`, top: `${launcherPos.y}px`, touchAction: 'none' }
    : { left: '10px', bottom: '10px', touchAction: 'none' };

  return (
    <>
      <button
        ref={launcherBtnRef}
        type="button"
        onPointerDown={handleLauncherPointerDown}
        onPointerMove={handleLauncherPointerMove}
        onPointerUp={handleLauncherPointerUp}
        onPointerCancel={handleLauncherPointerUp}
        onClick={() => {
          if (launcherDragRef.current.moved) {
            launcherDragRef.current.moved = false;
            return;
          }
          setIsOpen(true);
          playChime?.();
        }}
        style={launcherStyle}
        className="fixed z-40 flex flex-col items-center gap-0.5 select-none cursor-grab active:cursor-grabbing group opacity-92 hover:opacity-100 transition-opacity"
        aria-label={t.title}
        title={`${t.title} · ${t.dragHint}`}
      >
        <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[var(--bg-card)]/95 border-2 border-amber-500/80 shadow-lg flex items-center justify-center overflow-hidden p-0.5 transition-transform group-hover:scale-105 group-active:scale-95">
          <img
            src="/images/biochemic-lotus-mortar-3d.png"
            alt={t.launcher}
            draggable={false}
            className="w-full h-full object-contain rounded-full pointer-events-none"
          />
        </span>
        <span className="px-1.5 py-0.5 rounded-md bg-teal-950/92 text-amber-200 border border-amber-400/55 text-[8.5px] sm:text-[9px] font-bold leading-none shadow-sm whitespace-nowrap flex items-center gap-0.5">
          <GripHorizontal className="w-2.5 h-2.5 opacity-75" />
          <span>{t.launcher}</span>
        </span>
      </button>

      {modalSheet}
    </>
  );
};
