import React, { useState, useRef, useEffect } from 'react';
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
} from 'lucide-react';
import {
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

interface BiochemicAssistantProps {
  lang: Language;
  theme: ThemeMode;
  onNavigateVault: (tab: VaultTab, saltId?: string) => void;
  onSaveToRxBook: (prefill: AssistantNotebookPrefill) => void;
  externalPrompt?: { text: string; timestamp: number } | null;
  playChime?: () => void;
}

type EngineMode = 'auto' | 'offline';

export const BiochemicAssistant: React.FC<BiochemicAssistantProps> = ({
  lang,
  theme,
  onNavigateVault,
  onSaveToRxBook,
  externalPrompt,
  playChime,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<EngineMode>('offline');
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  // Clarifying selections keyed by `${messageId}:${questionId}`
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});

  // Voice Speech-to-Text state
  const [isListening, setIsListening] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  // Smooth draggable launcher position (defaults to bottom-left above bottom nav bar)
  const [launcherPos, setLauncherPos] = useState<{ x: number; y: number } | null>(null);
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
    el.setPointerCapture(e.pointerId);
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
    const clampedX = Math.max(8, Math.min(window.innerWidth - w - 8, launcherDragRef.current.origLeft + dx));
    const clampedY = Math.max(64, Math.min(window.innerHeight - h - 76, launcherDragRef.current.origTop + dy));
    setLauncherPos({ x: clampedX, y: clampedY });
  };

  const handleLauncherPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!launcherDragRef.current.active) return;
    launcherDragRef.current.active = false;
    try {
      launcherBtnRef.current?.releasePointerCapture(e.pointerId);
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

  const t = {
    hi: {
      launcher: 'वेद सहायक',
      title: 'बायोकेमिक वेद सहायक',
      subAuto: 'हाइब्रिड (ऑनलाइन AI + ऑफलाइन वेद इंजन)',
      subOffline: '100% ऑफलाइन वेद इंजन · 12 लवण एवं BC 1–28',
      modeAuto: 'ऑटो (AI + ऑफलाइन)',
      modeOffline: 'ऑफलाइन मोड',
      reset: 'नया परामर्श',
      welcomeTitle: 'अपनी समस्या लिखें या बोलकर बताएं',
      welcomeSub:
        'सही बायोकेमिक लवण बताने से पहले सहायक आपसे 1–2 सरल स्पष्टीकरण प्रश्न पूछेगा।',
      quickPrompts: [
        'सिर दर्द और थकावट है',
        'बुखार और गले में खराश है',
        'एसिडिटी, गैस और पेट में जलन',
        'सर्दी, छींकें और जुकाम',
        'जोड़ों और कमर में दर्द',
        'त्वचा पर दाने या फोड़े-फुंसी',
      ],
      placeholder: 'अपनी समस्या लिखें (जैसे: रात में खांसी, सिरदर्द)...',
      micStart: 'बोलकर लिखें',
      micStop: 'रिकॉर्डिंग रोकें',
      listening: 'सुन रहे हैं... कृपया अपनी समस्या बोलें',
      micUnsupported: 'इस ब्राउज़र में माइक वॉयस टाइपिंग समर्थित नहीं है। कृपया टाइप करें।',
      micDenied: 'माइक की अनुमति नहीं मिली। कृपया ब्राउज़र सेटिंग जांचें या टाइप करें।',
      thinking: 'लक्षणों और बायोकेमिक लवणों का मिलान हो रहा है...',
      confirmAnswers: 'उत्तर भेजें व दवा देखें',
      skipClarify: 'सीधे मुख्य दवा बताएं',
      primarySalts: 'प्रमुख बायोकेमिक लवण',
      supportiveSalts: 'सहायक लवण',
      bioCombTitle: 'उपयुक्त बायो-कॉम्बिनेशन',
      potencyTitle: 'क्षमता व सेवन मार्गदर्शन',
      pediatricTitle: 'शिशु व बाल सुरक्षा',
      lifestyleTitle: 'सहायक सावधानी',
      saveToRx: 'Rx दैनिकी में सहेजें',
      viewSalt: 'पोथी में खोलें',
      viewBc: 'BC सूची में देखें',
      engineAi: 'ऑनलाइन AI',
      engineOffline: 'ऑफलाइन वेद इंजन',
      useOfflineBtn: 'ऑफलाइन वेद इंजन से तुरंत उत्तर देखें',
      close: 'बंद करें',
    },
    pa: {
      launcher: 'ਵੇਦ ਸਹਾਇਕ',
      title: 'ਬਾਇਓਕੈਮਿਕ ਵੇਦ ਸਹਾਇਕ',
      subAuto: 'ਹਾਈਬ੍ਰਿਡ (ਆਨਲਾਈਨ AI + ਆਫ਼ਲਾਈਨ ਇੰਜਣ)',
      subOffline: '100% ਆਫ਼ਲਾਈਨ ਵੇਦ ਇੰਜਣ · 12 ਲੂਣ ਤੇ BC 1–28',
      modeAuto: 'ਆਟੋ (AI + ਆਫ਼ਲਾਈਨ)',
      modeOffline: 'ਆਫ਼ਲਾਈਨ ਮੋਡ',
      reset: 'ਨਵਾਂ ਸਵਾਲ',
      welcomeTitle: 'ਆਪਣੀ ਸਮੱਸਿਆ ਲਿਖੋ ਜਾਂ ਬੋਲ ਕੇ ਦੱਸੋ',
      welcomeSub:
        'ਸਹੀ ਬਾਇਓਕੈਮਿਕ ਲੂਣ ਦੱਸਣ ਤੋਂ ਪਹਿਲਾਂ ਸਹਾਇਕ 1–2 ਛੋਟੇ ਸਪਸ਼ਟੀਕਰਨ ਸਵਾਲ ਪੁੱਛੇਗਾ।',
      quickPrompts: [
        'ਸਿਰ ਦਰਦ ਅਤੇ ਥਕਾਵਟ ਹੈ',
        'ਬੁਖਾਰ ਅਤੇ ਗਲੇ ਵਿੱਚ ਦਰਦ',
        'ਗੈਸ, ਐਸਿਡਿਟੀ ਅਤੇ ਜਲਣ',
        'ਜ਼ੁਕਾਮ, ਛਿੱਕਾਂ ਅਤੇ ਖੰਘ',
        'ਜੋੜਾਂ ਅਤੇ ਕਮਰ ਦਾ ਦਰਦ',
        'ਚਮੜੀ ਤੇ ਦਾਣੇ ਜਾਂ ਖੁਜਲੀ',
      ],
      placeholder: 'ਆਪਣੀ ਸਮੱਸਿਆ ਲਿਖੋ...',
      micStart: 'ਬੋਲ ਕੇ ਲਿਖੋ',
      micStop: 'ਰੋਕੋ',
      listening: 'ਸੁਣ ਰਹੇ ਹਾਂ... ਕਿਰਪਾ ਕਰਕੇ ਬੋਲੋ',
      micUnsupported: 'ਇਸ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਵੌਇਸ ਟਾਈਪਿੰਗ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।',
      micDenied: 'ਮਾਈਕ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ ਮਿਲੀ। ਕਿਰਪਾ ਕਰਕੇ ਟਾਈਪ ਕਰੋ।',
      thinking: 'ਲੱਛਣਾਂ ਅਤੇ ਲੂਣਾਂ ਦਾ ਮਿਲਾਨ ਹੋ ਰਿਹਾ ਹੈ...',
      confirmAnswers: 'ਜਵਾਬ ਭੇਜੋ ਤੇ ਦਵਾਈ ਦੇਖੋ',
      skipClarify: 'ਸਿੱਧਾ ਇਲਾਜ ਦੱਸੋ',
      primarySalts: 'ਮੁੱਖ ਬਾਇਓਕੈਮਿਕ ਲੂਣ',
      supportiveSalts: 'ਸਹਾਇਕ ਲੂਣ',
      bioCombTitle: 'ਢੁਕਵਾਂ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ',
      potencyTitle: 'ਸ਼ਕਤੀ ਅਤੇ ਸੇਵਨ ਸੇਧ',
      pediatricTitle: 'ਬਾਲ ਸੁਰੱਖਿਆ',
      lifestyleTitle: 'ਸਹਾਇਕ ਸਾਵਧਾਨੀ',
      saveToRx: 'Rx ਡਾਇਰੀ ਵਿੱਚ ਸੁਰੱਖਿਅਤ ਕਰੋ',
      viewSalt: 'ਪੋਥੀ ਵਿੱਚ ਦੇਖੋ',
      viewBc: 'BC ਸੂਚੀ ਵਿੱਚ ਦੇਖੋ',
      engineAi: 'ਆਨਲਾਈਨ AI',
      engineOffline: 'ਆਫ਼ਲਾਈਨ ਇੰਜਣ',
      useOfflineBtn: 'ਆਫ਼ਲਾਈਨ ਵੇਦ ਇੰਜਣ ਨਾਲ ਤੁਰੰਤ ਜਵਾਬ ਲਓ',
      close: 'ਬੰਦ ਕਰੋ',
    },
    en: {
      launcher: 'Veda Assistant',
      title: 'Biochemic Veda Assistant',
      subAuto: 'Hybrid (Online AI + Offline Engine)',
      subOffline: '100% Offline Veda Engine · 12 Salts & BC 1–28',
      modeAuto: 'Auto (AI + Offline)',
      modeOffline: 'Offline Only',
      reset: 'New Consultation',
      welcomeTitle: 'Describe any health problem by typing or speaking',
      welcomeSub:
        'Before recommending tissue salts, the assistant asks 1–2 quick clarifying questions about modalities and stage.',
      quickPrompts: [
        'Headache and mental fatigue',
        'Fever with sore throat',
        'Acidity, gas and heartburn',
        'Cold, sneezing and cough',
        'Joint stiffness or back pain',
        'Skin boils or itching',
      ],
      placeholder: 'Describe your symptoms (e.g. headache worse in sun)...',
      micStart: 'Voice Input',
      micStop: 'Stop Mic',
      listening: 'Listening... please speak your symptoms',
      micUnsupported: 'Voice typing is not supported in this browser. Please type your symptoms.',
      micDenied: 'Microphone permission was denied. Please allow mic access or type instead.',
      thinking: 'Matching symptoms with 12 Tissue Salts & BC 1–28...',
      confirmAnswers: 'Send Answers & View Remedy',
      skipClarify: 'Skip & Show Remedy Now',
      primarySalts: 'Primary Tissue Salts',
      supportiveSalts: 'Supportive Salts',
      bioCombTitle: 'Matched Bio-Combination',
      potencyTitle: 'Potency & Administration Guide',
      pediatricTitle: 'Pediatric Safety Advisory',
      lifestyleTitle: 'Supportive Care Tip',
      saveToRx: 'Save to Rx Book',
      viewSalt: 'Open in Pothi',
      viewBc: 'Open Bio-Comb',
      engineAi: 'Online AI',
      engineOffline: 'Offline Veda Engine',
      useOfflineBtn: 'Generate Answer with Offline Veda Engine',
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

  const dispatchQuery = async (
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
      // Network transport failed (e.g., intermittent mobile drop) -> surface offline switch or run if offline
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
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
      } else {
        setErrorBanner(
          lang === 'hi'
            ? 'ऑनलाइन AI सर्वर से संपर्क नहीं हो पाया। आप नीचे दिए बटन से ऑफलाइन वेद इंजन का तुरंत उपयोग कर सकते हैं।'
            : lang === 'pa'
            ? 'ਆਨਲਾਈਨ AI ਸਰਵਰ ਨਾਲ ਸੰਪਰਕ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਤੁਸੀਂ ਹੇਠਾਂ ਆਫ਼ਲਾਈਨ ਵੇਦ ਇੰਜਣ ਵਰਤ ਸਕਦੇ ਹੋ।'
            : 'Unable to reach the online AI server right now. Use the button below to answer with the Offline Veda Engine.'
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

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
    }
    await dispatchQuery(nextHistory, { forceRecommend });
  };

  const handleClarifyOptionSelect = (msgId: string, qId: string, optionText: string) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [`${msgId}:${qId}`]: optionText,
    }));
  };

  const handleSubmitClarifyingAnswers = async (msg: AssistantMessage) => {
    const questions = msg.payload?.clarifyingQuestions || [];
    const chosenParts = questions
      .map((q) => {
        const ans = selectedAnswers[`${msg.id}:${q.id}`];
        return ans ? `${q.question} -> ${ans}` : null;
      })
      .filter((x): x is string => Boolean(x));

    if (chosenParts.length === 0 || isLoading) return;
    await handleSendText(chosenParts.join(' | '), true);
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
    setErrorBanner(null);
    setVoiceNotice(null);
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
      recognition.interimResults = false;
      recognition.lang = lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-IN';
      recognitionRef.current = recognition;

      setIsListening(true);
      playChime?.();

      recognition.onresult = (event: any) => {
        const transcript = event.results?.[0]?.[0]?.transcript;
        if (transcript && typeof transcript === 'string') {
          setInputText((prev) => (prev ? `${prev} ${transcript}` : transcript));
        }
        setIsListening(false);
      };

      recognition.onerror = (ev: any) => {
        setIsListening(false);
        if (ev?.error === 'not-allowed' || ev?.error === 'service-not-allowed') {
          setVoiceNotice(t.micDenied);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch {
      setIsListening(false);
      setVoiceNotice(t.micUnsupported);
    }
  };

  const handleSaveResultToRx = (payload: AssistantResponsePayload) => {
    const firstPrimary = payload.primarySalts?.[0] || payload.supportiveSalts?.[0];
    if (!firstPrimary) return;

    const firstUserQuery = messages.find((m) => m.sender === 'user')?.text || '';
    const bcSummary = payload.bioCombinations?.length
      ? `Bio-Comb: ${payload.bioCombinations.map((b) => b.code).join(', ')}. `
      : '';
    const allSaltsSummary = [...(payload.primarySalts || []), ...(payload.supportiveSalts || [])]
      .map((s) => {
        const saltObj = TISSUE_SALTS.find((ts) => ts.id === s.saltId);
        return saltObj ? `${saltObj.latinName}: ${s.reason}` : s.saltId;
      })
      .join(' | ');

    onSaveToRxBook({
      saltId: firstPrimary.saltId,
      complaint: firstUserQuery.slice(0, 140),
      potency: '6X',
      notes: `${bcSummary}${allSaltsSummary}${payload.potencyGuidance ? ` | ${payload.potencyGuidance}` : ''}`,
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
              className="w-full sm:max-w-xl bg-[var(--bg-card)] text-[var(--text-main)] border-t sm:border border-[var(--border-color)] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col max-h-[90dvh] sm:max-h-[85vh] overflow-hidden"
            >
              {/* Mobile Drag Handle */}
              <div className="sm:hidden pt-2.5 pb-1 flex justify-center bg-[var(--bg-card)]">
                <span className="w-10 h-1.5 rounded-full bg-[var(--border-color)]" />
              </div>

              {/* Header */}
              <div className="px-4 py-3 border-b border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-between gap-2 shrink-0">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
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
                  {messages.length > 0 && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="min-w-[40px] min-h-[40px] p-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)] flex items-center justify-center cursor-pointer transition-colors"
                      title={t.reset}
                      aria-label={t.reset}
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="min-w-[44px] min-h-[44px] p-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)] flex items-center justify-center cursor-pointer transition-colors"
                    aria-label={t.close}
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Engine Switcher Bar */}
              <div className="px-4 py-2 bg-[var(--bg-card-sub)] border-b border-[var(--border-color)] flex items-center justify-between gap-2 shrink-0">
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

                {messages.length > 0 &&
                  messages[messages.length - 1]?.payload?.stage === 'clarify' &&
                  !isLoading && (
                    <button
                      type="button"
                      onClick={handleSkipToRemedy}
                      className="text-[11px] font-semibold text-[var(--accent-primary)] hover:underline cursor-pointer shrink-0"
                    >
                      {t.skipClarify}
                    </button>
                  )}
              </div>

              {/* Scrollable Conversation Stage */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-[var(--bg-main)]">
                {messages.length === 0 ? (
                  <div className="space-y-4 py-2">
                    <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]">
                      <h3 className="text-sm sm:text-base font-bold font-serif">
                        {t.welcomeTitle}
                      </h3>
                      <p className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">
                        {t.welcomeSub}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setIsOpen(false);
                        onNavigateVault('facial');
                      }}
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-xs font-semibold text-amber-900 dark:text-amber-200 flex items-center justify-between gap-2 transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <Camera className="w-4 h-4 shrink-0 text-amber-700 dark:text-amber-400" />
                        <span>
                          {lang === 'hi'
                            ? 'फेस फोटो से ऑफलाइन जांच करें'
                            : lang === 'pa'
                            ? 'ਫੇਸ ਫੋਟੋ ਨਾਲ ਆਫ਼ਲਾਈਨ ਜਾਂਚ ਕਰੋ'
                            : 'Analyze Face Photo (Offline)'}
                        </span>
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </button>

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
                          <div className="max-w-[85%] px-3.5 py-2.5 rounded-2xl rounded-br-sm bg-[var(--accent-primary)] text-white text-xs sm:text-sm leading-relaxed shadow-xs">
                            {msg.text}
                          </div>
                        </div>
                      );
                    }

                    const payload = msg.payload;
                    const questions = payload?.clarifyingQuestions || [];
                    const hasAnySelection = questions.some(
                      (q) => Boolean(selectedAnswers[`${msg.id}:${q.id}`])
                    );

                    return (
                      <div key={msg.id} className="space-y-3">
                        {/* Unboxed Engine Meta Line */}
                        <div className="text-[11px] text-[var(--text-muted)] flex items-center gap-1.5">
                          <span>{msg.engine === 'ai' ? t.engineAi : t.engineOffline}</span>
                          <span aria-hidden="true">·</span>
                          <span>Biochemic Veda</span>
                        </div>

                        {/* Assistant Narrative Bubble */}
                        <div className="p-3.5 rounded-2xl rounded-tl-sm bg-[var(--bg-card)] border border-[var(--border-color)] text-xs sm:text-sm leading-relaxed">
                          {msg.text}
                        </div>

                        {/* Clarifying Follow-Up Questions */}
                        {payload?.stage === 'clarify' && questions.length > 0 && (
                          <div className="space-y-3 p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]">
                            {questions.map((q) => {
                              const picked = selectedAnswers[`${msg.id}:${q.id}`];
                              return (
                                <div key={q.id} className="space-y-2">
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
                                          className={`min-h-[42px] px-3 py-2 text-left rounded-xl border text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer disabled:opacity-70 ${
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

                        {/* Final Recommendation Cards */}
                        {payload?.stage === 'recommend' && (
                          <div className="space-y-3">
                            {/* Primary Salts */}
                            {payload.primarySalts && payload.primarySalts.length > 0 && (
                              <div className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-2.5">
                                <h4 className="text-xs font-bold text-[var(--text-muted)]">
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
                                        className="w-full text-left p-3 rounded-xl bg-[var(--bg-card-sub)] hover:border-amber-500/60 border border-[var(--border-color)] transition-colors cursor-pointer space-y-1"
                                      >
                                        <div className="flex items-center justify-between gap-2">
                                          <span className="text-xs sm:text-sm font-bold text-[var(--text-main)]">
                                            No. {salt.number} · {salt.latinName} ({salt.chemicalFormula})
                                          </span>
                                          <span className="text-[11px] font-semibold text-[var(--accent-primary)] inline-flex items-center gap-1 shrink-0">
                                            <BookOpen className="w-3 h-3" />
                                            <span>{t.viewSalt}</span>
                                          </span>
                                        </div>
                                        <div className="text-[11px] text-[var(--text-muted)]">
                                          {salt.commonName[lang]}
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
                              <div className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-2">
                                <h4 className="text-xs font-bold text-[var(--text-muted)]">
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
                                        <div className="flex items-center justify-between gap-2">
                                          <span className="text-xs font-bold">
                                            No. {salt.number} · {salt.latinName}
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

                            {/* Matched Bio-Combinations */}
                            {payload.bioCombinations && payload.bioCombinations.length > 0 && (
                              <div className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-2">
                                <h4 className="text-xs font-bold text-[var(--text-muted)]">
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

                            {/* Potency, Pediatric & Medical Safety Block */}
                            <div className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-2.5 text-xs leading-relaxed">
                              {payload.potencyGuidance && (
                                <div>
                                  <div className="font-bold text-[var(--text-main)]">
                                    {t.potencyTitle}
                                  </div>
                                  <p className="text-[var(--text-muted)] mt-0.5">
                                    {payload.potencyGuidance}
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
                              {payload.lifestyleTip && (
                                <div className="pt-2 border-t border-[var(--border-color)]">
                                  <div className="font-bold text-[var(--text-main)]">
                                    {t.lifestyleTitle}
                                  </div>
                                  <p className="text-[var(--text-muted)] mt-0.5">
                                    {payload.lifestyleTip}
                                  </p>
                                </div>
                              )}
                              {payload.medicalConsultNote && (
                                <div className="pt-2 border-t border-[var(--border-color)] flex items-start gap-2 text-[11px] text-[var(--text-muted)]">
                                  <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                  <p>{payload.medicalConsultNote}</p>
                                </div>
                              )}

                              {/* Save to Rx Book CTA */}
                              {(payload.primarySalts?.length || payload.supportiveSalts?.length) ? (
                                <div className="pt-2 border-t border-[var(--border-color)]">
                                  <button
                                    type="button"
                                    onClick={() => handleSaveResultToRx(payload)}
                                    className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[var(--accent-primary)] hover:opacity-95 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-opacity"
                                  >
                                    <BookmarkPlus className="w-4 h-4" />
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
                  <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-300 px-1">
                    {t.listening}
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
                        ? 'bg-red-600 text-white border-red-600'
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
    : { left: '12px', bottom: '135px', touchAction: 'none' };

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
        className="fixed z-40 flex flex-col items-center gap-0.5 select-none cursor-grab active:cursor-grabbing group"
        aria-label={t.title}
        title={t.title}
      >
        <span className="w-11 h-11 rounded-full bg-[var(--bg-card)]/95 border-2 border-amber-500/70 shadow-xl flex items-center justify-center overflow-hidden p-0.5 transition-transform group-hover:scale-105 group-active:scale-95">
          <img
            src="/images/biochemic-lotus-mortar-3d.png"
            alt={t.launcher}
            draggable={false}
            className="w-full h-full object-contain rounded-full pointer-events-none"
          />
        </span>
        <span className="px-1.5 py-0.5 rounded-md bg-teal-950/90 text-amber-200 border border-amber-400/50 text-[9px] font-bold leading-none shadow-sm whitespace-nowrap opacity-95">
          {t.launcher}
        </span>
      </button>

      {modalSheet}
    </>
  );
};
