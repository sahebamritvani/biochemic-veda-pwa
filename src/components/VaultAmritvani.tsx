import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  Sparkles,
  Check,
  Plus,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Layers,
  Heart,
  X,
  Bell,
  Volume2,
  VolumeX,
  Play,
  Square,
  Clock,
  Download,
  Share2,
  Palette,
} from 'lucide-react';
import { Language } from '../types';
import { speakText, stopTts } from '../utils/speechTts';
import {
  DAILY_AMRITVANI_30,
  getCombinedAmritvaniList,
  getDailyAmritvani,
  VaniItem,
} from '../data/amritvaniData';
import {
  formatLocalDateLabel,
  getLocalDateKey,
  getMsUntilNextLocalMidnight,
} from '../utils/dailyRotation';
import {
  RoseEmblem,
  LotusBandagiEmblem,
  drawRoseEmblemOnCanvas,
  drawLotusBandagiOnCanvas,
  stripPlainShareEmojis,
} from './SacredEmblems';

type ShareCardTheme = 'cream' | 'cosmic' | 'pearl';

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  const words = cleaned.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
      }
      if (ctx.measureText(word).width <= maxWidth) {
        current = word;
      } else {
        // Soft break extremely long tokens
        let chunk = '';
        for (const ch of Array.from(word)) {
          if (ctx.measureText(chunk + ch).width <= maxWidth) {
            chunk += ch;
          } else {
            if (chunk) lines.push(chunk);
            chunk = ch;
          }
        }
        current = chunk;
      }
    }
  }
  if (current) lines.push(current);
  return lines;
}

// Shared VaniItem imported from ../data/amritvaniData

interface VaultAmritvaniProps {
  lang: Language;
  playChime?: () => void;
}

export const VaultAmritvani: React.FC<VaultAmritvaniProps> = ({ lang, playChime }) => {
  const [vanis, setVanis] = useState<VaniItem[]>(() => getCombinedAmritvaniList());

  useEffect(() => {
    const refreshVanis = () => setVanis(getCombinedAmritvaniList());
    window.addEventListener('biochem_overrides_updated', refreshVanis);
    return () => window.removeEventListener('biochem_overrides_updated', refreshVanis);
  }, []);

  const [dayOffset, setDayOffset] = useState<number>(0);
  const [todayKey, setTodayKey] = useState<string>(() => getLocalDateKey(0));
  const [showAllLibrary, setShowAllLibrary] = useState<boolean>(false);
  const [speakingVaniId, setSpeakingVaniId] = useState<string | null>(null);

  const activeVaniIndex = React.useMemo(
    () => getDailyAmritvani(vanis, dayOffset).index,
    [vanis, dayOffset, todayKey]
  );

  const handleToggleSpeakVani = (item: VaniItem) => {
    if (speakingVaniId === item.id) {
      stopTts();
      setSpeakingVaniId(null);
      return;
    }
    const text = `${item.vaniText[lang]} ${item.bhavarth[lang]} ${item.healthWisdom[lang]}`;
    setSpeakingVaniId(item.id);
    const ok = speakText(text, lang, {
      rate: lang === 'en' ? 0.88 : 0.82,
      onEnd: () => setSpeakingVaniId(null),
      onError: () => setSpeakingVaniId(null),
    });
    if (!ok) setSpeakingVaniId(null);
  };

  // Daily 6:00 AM Notification Reminder state
  const [reminderEnabled, setReminderEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem('biochem_amritvani_reminder') === 'true';
    } catch {
      return false;
    }
  });
  const [reminderTime, setReminderTime] = useState<string>(() => {
    try {
      return localStorage.getItem('biochem_amritvani_reminder_time') || '06:00';
    } catch {
      return '06:00';
    }
  });

  // Pure 528 Hz Satyanaam Resonance Audio Synthesizer state
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const [audioVolume, setAudioVolume] = useState<number>(0.25);
  const isAudioPlayingRef = useRef<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorNodeRef = useRef<OscillatorNode | null>(null);
  const harmonicOscRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const chimeIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const speechIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Add Custom Vani Modal state
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [customTitle, setCustomTitle] = useState('');
  const [customText, setCustomText] = useState('');
  const [customBhavarth, setCustomBhavarth] = useState('');

  // Toast & in-app notification preview state (never uses window.alert)
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [previewNotification, setPreviewNotification] = useState<{
    title: string;
    body: string;
  } | null>(null);

  // Share Card Generator state
  const [shareCardVani, setShareCardVani] = useState<{ item: VaniItem; dayNum: number } | null>(null);
  const [cardTheme, setCardTheme] = useState<ShareCardTheme>('cream');
  const [cardDataUrl, setCardDataUrl] = useState<string | null>(null);
  const [isGeneratingCard, setIsGeneratingCard] = useState<boolean>(false);
  const shareCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Automatic 12:00 AM Local Midnight Date Rotation
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const scheduleMidnight = () => {
      timer = setTimeout(() => {
        setTodayKey(getLocalDateKey(0));
        scheduleMidnight();
      }, getMsUntilNextLocalMidnight());
    };
    scheduleMidnight();

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        const current = getLocalDateKey(0);
        setTodayKey((prev) => (prev !== current ? current : prev));
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  // Cleanup Web Audio & speech loops cleanly on unmount
  useEffect(() => {
    return () => {
      isAudioPlayingRef.current = false;
      if (chimeIntervalRef.current) {
        clearInterval(chimeIntervalRef.current);
        chimeIntervalRef.current = null;
      }
      if (speechIntervalRef.current) {
        clearInterval(speechIntervalRef.current);
        speechIntervalRef.current = null;
      }
      try {
        oscillatorNodeRef.current?.stop();
        harmonicOscRef.current?.stop();
        audioCtxRef.current?.close();
        audioCtxRef.current = null;
      } catch {
        // ignore
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  // Handle Daily Notification Reminder Scheduler & Notification Permission (once per day guard)
  useEffect(() => {
    if (!reminderEnabled) return;

    const checkReminderTime = () => {
      const now = new Date();
      const dateKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      const currentHHMM = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const firedKey = `${dateKey} ${currentHHMM}`;

      if (currentHHMM === reminderTime) {
        try {
          if (localStorage.getItem('biochemic_amritvani_last_fired') === firedKey) {
            return;
          }
          localStorage.setItem('biochemic_amritvani_last_fired', firedKey);
        } catch {
          // ignore
        }
        triggerNotificationPreview(true);
      }
    };

    const interval = setInterval(checkReminderTime, 25000);
    return () => clearInterval(interval);
  }, [reminderEnabled, reminderTime, activeVaniIndex, lang]);

  const handleReminderTimeChange = (newTime: string) => {
    if (!newTime) return;
    setReminderTime(newTime);
    try {
      localStorage.setItem('biochemic_amritvani_reminder_time', newTime);
    } catch {
      // ignore
    }
  };

  const toggleReminder = async () => {
    const next = !reminderEnabled;
    setReminderEnabled(next);
    try {
      localStorage.setItem('biochem_amritvani_reminder', String(next));
    } catch {
      // ignore
    }

    if (next && typeof window !== 'undefined' && 'Notification' in window) {
      try {
        const perm = await Notification.requestPermission();
        if (perm === 'granted') {
          showToast(
            lang === 'hi'
              ? `🔔 दैनिक ${reminderTime} अमृतवाणी रिमाइंडर सक्रिय हो गया है!`
              : lang === 'pa'
              ? `🔔 ਰੋਜ਼ਾਨਾ ${reminderTime} ਰੀਮਾਈਂਡਰ ਚਾਲੂ ਹੋ ਗਿਆ ਹੈ!`
              : `🔔 Daily ${reminderTime} Amritvani reminder enabled!`
          );
        } else {
          showToast(
            lang === 'hi'
              ? 'ऐप के भीतर दैनिक स्मरण सक्रिय है (ब्राउज़र सूचना अनुमति बंद है)।'
              : lang === 'pa'
              ? 'ਐਪ ਅੰਦਰ ਰੀਮਾਈਂਡਰ ਚਾਲੂ ਹੈ।'
              : 'In-app reminder active (browser notifications blocked).'
          );
        }
      } catch {
        // ignore permission prompt errors
      }
    }
    playChime?.();
  };

  const triggerNotificationPreview = async (isScheduled = false) => {
    const activeItem = vanis[activeVaniIndex] || vanis[0];
    const title =
      lang === 'pa'
        ? '॥ ਸਤਯਨਾਮ ॥ ਅੱਜ ਦੀ ਅੰਮ੍ਰਿਤਵਾਣੀ — Biochemic Veda'
        : '॥ सत्यनाम ॥ आज की अमृतवाणी — Biochemic Veda';
    const closing =
      lang === 'pa'
        ? '।। ਸਾਹੇਬ ਬੰਦਗੀ ਸਾਹੇਬ ।।'
        : lang === 'en'
        ? '|| Saheb Bandagi Saheb ||'
        : '।। साहेब बंदगी साहेब ।।';
    const body = `${activeItem.vaniText[lang]}\n\n${closing}`;

    // Always play a gentle 528 Hz preview chime on test
    if (!isScheduled) {
      playSoft528Chime();
    }

    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      try {
        const reg = await navigator.serviceWorker.ready;
        if (reg && reg.showNotification && typeof Notification !== 'undefined' && Notification.permission === 'granted') {
          await reg.showNotification(title, {
            body,
            icon: '/pwa-192x192.png',
            badge: '/pwa-192x192.png',
          });
          setPreviewNotification({ title, body });
          if (!isScheduled) {
            showToast(
              lang === 'hi'
                ? '🔔 टेस्ट नोटिफिकेशन भेज दिया गया है!'
                : lang === 'pa'
                ? '🔔 ਟੈਸਟ ਨੋਟੀਫਿਕੇਸ਼ਨ ਭੇਜ ਦਿੱਤਾ ਗਿਆ ਹੈ!'
                : '🔔 Test notification sent!'
            );
          }
          return;
        }
      } catch {
        // fallback below
      }
    }

    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(title, { body, icon: '/pwa-192x192.png' });
      } catch {
        // ignore
      }
    }

    // Clean in-app preview banner (works offline & inside iframes without window.alert)
    setPreviewNotification({ title, body });
  };

  // Single soft 528 Hz Solfeggio bell chime pulse
  const playSoft528Chime = (targetCtx?: AudioContext) => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = targetCtx || new AudioCtx();
      const now = ctx.currentTime;

      const bell = ctx.createOscillator();
      const bellGain = ctx.createGain();
      bell.type = 'sine';
      bell.frequency.setValueAtTime(528, now);

      bellGain.gain.setValueAtTime(0.0001, now);
      bellGain.gain.exponentialRampToValueAtTime(Math.min(0.18, audioVolume * 0.65), now + 0.04);
      bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

      bell.connect(bellGain);
      bellGain.connect(ctx.destination);
      bell.start(now);
      bell.stop(now + 3.3);

      if (!targetCtx) {
        setTimeout(() => {
          ctx.close().catch(() => {});
        }, 3500);
      }
    } catch {
      // AudioContext restricted before gesture
    }
  };

  // Pure 528 Hz Chime + C# Harmonic Tanpura Drone + Soft "Satyanaam" Whisper (Strictly ONLY Satyanaam)
  const toggleSatyanaamAudio = () => {
    if (isAudioPlayingRef.current) {
      stopSatyanaamAudio();
    } else {
      startSatyanaamAudio();
    }
  };

  const startSatyanaamAudio = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(Math.max(0.04, audioVolume * 0.45), ctx.currentTime + 1.6);

      // Warm lowpass filter so the harmonic drone feels meditative and soft
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(920, ctx.currentTime);

      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      // Layer 1: Pure 528 Hz Solfeggio sine wave
      const osc528 = ctx.createOscillator();
      osc528.type = 'sine';
      osc528.frequency.setValueAtTime(528, ctx.currentTime);
      const g528 = ctx.createGain();
      g528.gain.setValueAtTime(0.32, ctx.currentTime);
      osc528.connect(g528);
      g528.connect(filter);

      // Layer 2: Soft C# harmonic tanpura drone (277.18 Hz triangle wave)
      const drone = ctx.createOscillator();
      drone.type = 'triangle';
      drone.frequency.setValueAtTime(277.18, ctx.currentTime);
      const gDrone = ctx.createGain();
      gDrone.gain.setValueAtTime(0.28, ctx.currentTime);
      drone.connect(gDrone);
      gDrone.connect(filter);

      osc528.start();
      drone.start();

      oscillatorNodeRef.current = osc528;
      harmonicOscRef.current = drone;
      gainNodeRef.current = masterGain;

      isAudioPlayingRef.current = true;
      setIsAudioPlaying(true);

      // Initial soft 528 Hz bell chime + gentle periodic bell every 18s
      playSoft528Chime(ctx);
      chimeIntervalRef.current = setInterval(() => {
        if (isAudioPlayingRef.current && audioCtxRef.current) {
          playSoft528Chime(audioCtxRef.current);
        }
      }, 18000);

      // Slow gentle meditative whisper of ONLY "सत्यनाम" via Web Speech API (rate 0.72, pitch 0.9, vol 0.25)
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const speakSatyanaam = () => {
          if (!isAudioPlayingRef.current) return;
          try {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(
              lang === 'pa' ? 'ਸਤਯਨਾਮ... ਸਤਯਨਾਮ...' : 'सत्यनाम... सत्यनाम...'
            );
            utterance.lang = lang === 'pa' ? 'pa-IN' : 'hi-IN';
            utterance.rate = 0.72;
            utterance.pitch = 0.9;
            utterance.volume = Math.min(0.35, Math.max(0.15, audioVolume));
            window.speechSynthesis.speak(utterance);
          } catch {
            // ignore
          }
        };

        speakSatyanaam();
        speechIntervalRef.current = setInterval(speakSatyanaam, 12000);
      }
    } catch {
      // AudioContext blocked before user interaction
    }
  };

  const stopSatyanaamAudio = () => {
    isAudioPlayingRef.current = false;
    try {
      if (chimeIntervalRef.current) {
        clearInterval(chimeIntervalRef.current);
        chimeIntervalRef.current = null;
      }
      if (speechIntervalRef.current) {
        clearInterval(speechIntervalRef.current);
        speechIntervalRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      const ctx = audioCtxRef.current;
      const master = gainNodeRef.current;
      const o1 = oscillatorNodeRef.current;
      const o2 = harmonicOscRef.current;
      if (master && ctx) {
        master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
        setTimeout(() => {
          try {
            o1?.stop();
            o2?.stop();
            ctx.close();
          } catch {
            // ignore
          }
          if (audioCtxRef.current === ctx) audioCtxRef.current = null;
        }, 650);
      } else {
        o1?.stop();
        o2?.stop();
        ctx?.close();
        audioCtxRef.current = null;
      }
    } catch {
      // ignore
    }

    setIsAudioPlaying(false);
  };

  const handleVolumeChange = (newVol: number) => {
    setAudioVolume(newVol);
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setValueAtTime(
        Math.max(0.03, newVol * 0.45),
        audioCtxRef.current.currentTime
      );
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const todayDateString = formatLocalDateLabel(dayOffset, lang);
  const relativeDateLabel =
    dayOffset === 0
      ? lang === 'hi'
        ? 'आज'
        : lang === 'pa'
        ? 'ਅੱਜ'
        : 'Today'
      : dayOffset === -1
      ? lang === 'hi'
        ? 'बीता कल'
        : lang === 'pa'
        ? 'ਬੀਤਿਆ ਕੱਲ੍ਹ'
        : 'Yesterday'
      : dayOffset === 1
      ? lang === 'hi'
        ? 'आने वाला कल'
        : lang === 'pa'
        ? 'ਆਉਣ ਵਾਲਾ ਕੱਲ੍ਹ'
        : 'Tomorrow'
      : '';

  const handleAddCustomVani = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim() || !customText.trim()) return;

    const newItem: VaniItem = {
      id: `custom_${Date.now()}`,
      title: { en: customTitle, hi: customTitle, pa: customTitle },
      vaniText: { en: customText, hi: customText, pa: customText },
      bhavarth: {
        en: customBhavarth || 'Sacred wisdom for inner health and wellness.',
        hi: customBhavarth || 'आंतरिक स्वास्थ्य और आरोग्य के लिए पावन संदेश।',
        pa: customBhavarth || 'ਅੰਦਰੂਨੀ ਸਿਹਤ ਅਤੇ ਤੰਦਰੁਸਤੀ ਲਈ ਪਵਿੱਤਰ ਬਚਨ।',
      },
      healthWisdom: {
        en: 'Mindful spiritual reflection fosters physical vitality and calmness.',
        hi: 'आध्यात्मिक चिंतन से मानसिक शांति और शारीरिक ऊर्जा बढ़ती है।',
        pa: 'ਆਤਮਿਕ ਚਿੰਤਨ ਨਾਲ ਮਾਨਸਿਕ ਸਕੂਨ ਅਤੇ ਸਰੀਰਕ ਤੰਦਰੁਸਤੀ ਵਧਦੀ ਹੈ।',
      },
      isCustom: true,
    };

    const updated = [...vanis, newItem];
    setVanis(updated);
    try {
      const customOnly = updated.filter((v) => v.isCustom);
      localStorage.setItem('biochem_custom_vanis_v2', JSON.stringify(customOnly));
    } catch {
      // ignore
    }

    setCustomTitle('');
    setCustomText('');
    setCustomBhavarth('');
    setShowAddModal(false);
    showToast(
      lang === 'hi' ? '✅ नई वाणी सफलतापूर्वक जोड़ दी गई!' : lang === 'pa' ? '✅ ਨਵੀਂ ਬਾਣੀ ਜੋੜ ਦਿੱਤੀ ਗਈ!' : '✅ Custom Vani added successfully!'
    );
    playChime?.();
  };

  const activeVani = vanis[activeVaniIndex] || vanis[0];

  // Render crisp 1080×1350 Satguru Kabir Amritvani Share Card with Rose & Lotus-Bandagi emblems
  // and mathematically balanced vertical centering between header and footer.
  useEffect(() => {
    if (!shareCardVani) {
      setCardDataUrl(null);
      return;
    }

    let cancelled = false;

    const generateCard = async () => {
      setIsGeneratingCard(true);
      try {
        if (typeof document !== 'undefined' && 'fonts' in document) {
          await Promise.race([
            document.fonts.ready,
            new Promise((resolve) => setTimeout(resolve, 650)),
          ]);
        }
      } catch {
        // continue with fallback fonts
      }
      if (cancelled) return;

      const canvas = shareCanvasRef.current || document.createElement('canvas');
      shareCanvasRef.current = canvas;
      const W = 1080;
      const H = 1350;
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setIsGeneratingCard(false);
        return;
      }

      const palette =
        cardTheme === 'cosmic'
          ? {
              bgInner: '#12334a',
              bgMid: '#0b2038',
              bgOuter: '#061120',
              outerBorder: '#d9a441',
              innerBorder: 'rgba(252, 211, 77, 0.45)',
              ornament: '#fbbf24',
              headerText: '#fcd34d',
              subText: 'rgba(226, 232, 240, 0.78)',
              titlePillBg: 'rgba(251, 191, 36, 0.14)',
              titlePillBorder: 'rgba(251, 191, 36, 0.4)',
              titleText: '#fde68a',
              coupletText: '#f8fafc',
              cardBg: 'rgba(13, 33, 56, 0.86)',
              cardBorder: 'rgba(251, 191, 36, 0.36)',
              cardAccent: '#f59e0b',
              bhavarthLabel: '#fcd34d',
              healthLabel: '#5eead4',
              bodyText: '#e2e8f0',
              cardDivider: 'rgba(251, 191, 36, 0.22)',
              footerText: '#fcd34d',
              brandText: 'rgba(203, 213, 225, 0.72)',
              shadowColor: 'rgba(0, 0, 0, 0.35)',
            }
          : cardTheme === 'pearl'
          ? {
              bgInner: '#ffffff',
              bgMid: '#f6faf8',
              bgOuter: '#ebf3ef',
              outerBorder: '#0f766e',
              innerBorder: 'rgba(180, 132, 46, 0.55)',
              ornament: '#b4842e',
              headerText: '#0f5f58',
              subText: '#475569',
              titlePillBg: 'rgba(15, 118, 110, 0.08)',
              titlePillBorder: 'rgba(15, 118, 110, 0.28)',
              titleText: '#0f5f58',
              coupletText: '#0f172a',
              cardBg: 'rgba(255, 255, 255, 0.94)',
              cardBorder: 'rgba(15, 118, 110, 0.25)',
              cardAccent: '#0f766e',
              bhavarthLabel: '#92400e',
              healthLabel: '#0f766e',
              bodyText: '#1e293b',
              cardDivider: 'rgba(15, 118, 110, 0.16)',
              footerText: '#0f5f58',
              brandText: '#64748b',
              shadowColor: 'rgba(15, 76, 69, 0.08)',
            }
          : {
              bgInner: '#fffdf7',
              bgMid: '#fbf2df',
              bgOuter: '#f2e0ba',
              outerBorder: '#b47b24',
              innerBorder: 'rgba(180, 123, 36, 0.48)',
              ornament: '#b45309',
              headerText: '#8c5508',
              subText: '#5c4b32',
              titlePillBg: 'rgba(180, 123, 36, 0.11)',
              titlePillBorder: 'rgba(180, 123, 36, 0.36)',
              titleText: '#7c4a07',
              coupletText: '#1c242b',
              cardBg: 'rgba(255, 252, 245, 0.94)',
              cardBorder: 'rgba(180, 123, 36, 0.38)',
              cardAccent: '#b47b24',
              bhavarthLabel: '#8c5508',
              healthLabel: '#0f6a5e',
              bodyText: '#2c3338',
              cardDivider: 'rgba(180, 123, 36, 0.22)',
              footerText: '#8c5508',
              brandText: '#6b5b43',
              shadowColor: 'rgba(120, 74, 12, 0.09)',
            };

      const fontStack =
        lang === 'pa'
          ? "'Noto Serif Gurmukhi', 'Noto Serif Devanagari', Georgia, serif"
          : lang === 'hi'
          ? "'Noto Serif Devanagari', 'Noto Serif Gurmukhi', Georgia, serif"
          : "'Cinzel', Georgia, serif";
      const bodyFontStack =
        lang === 'pa'
          ? "'Noto Serif Gurmukhi', 'Noto Serif Devanagari', Georgia, sans-serif"
          : lang === 'hi'
          ? "'Noto Serif Devanagari', Georgia, sans-serif"
          : "Georgia, 'Times New Roman', serif";

      // 1. Background gradient
      const bgGrad = ctx.createRadialGradient(W / 2, H * 0.42, 80, W / 2, H / 2, H * 0.72);
      bgGrad.addColorStop(0, palette.bgInner);
      bgGrad.addColorStop(0.58, palette.bgMid);
      bgGrad.addColorStop(1, palette.bgOuter);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // Subtle radiant mandala watermark behind center
      ctx.save();
      ctx.translate(W / 2, H * 0.49);
      ctx.strokeStyle = palette.innerBorder;
      ctx.globalAlpha = cardTheme === 'cosmic' ? 0.1 : 0.12;
      ctx.lineWidth = 1.5;
      for (const radius of [220, 290, 360]) {
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      // 2. Ornamental double borders + corner diamonds
      ctx.strokeStyle = palette.outerBorder;
      ctx.lineWidth = 4;
      drawRoundedRectPath(ctx, 44, 44, W - 88, H - 88, 34);
      ctx.stroke();

      ctx.strokeStyle = palette.innerBorder;
      ctx.lineWidth = 2;
      drawRoundedRectPath(ctx, 60, 60, W - 120, H - 120, 24);
      ctx.stroke();

      const corners: [number, number][] = [
        [60, 60],
        [W - 60, 60],
        [60, H - 60],
        [W - 60, H - 60],
      ];
      ctx.fillStyle = palette.ornament;
      for (const [cx, cy] of corners) {
        ctx.beginPath();
        ctx.moveTo(cx, cy - 8);
        ctx.lineTo(cx + 8, cy);
        ctx.lineTo(cx, cy + 8);
        ctx.lineTo(cx - 8, cy);
        ctx.closePath();
        ctx.fill();
      }

      // 3. Fixed Top Header (Satyanaam flanked by crisp Rose emblems)
      const headerCenterY = 136;
      const headerText =
        lang === 'pa' ? '।। ਸਤਯਨਾਮ ।।' : lang === 'en' ? '|| Satyanaam ||' : '।। सत्यनाम ।।';
      const headerSub =
        lang === 'pa'
          ? 'ਸਤਗੁਰੂ ਕਬੀਰ ਅੰਮ੍ਰਿਤਵਾਣੀ · ਸਿਹਤ ਬੋਧ'
          : lang === 'en'
          ? 'Satguru Kabir Amritvani · Health Wisdom'
          : 'सतगुरु कबीर अमृतवाणी · स्वास्थ्य बोध';

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `700 44px ${fontStack}`;
      ctx.fillStyle = palette.headerText;
      ctx.fillText(headerText, W / 2, headerCenterY);

      const headerWidth = ctx.measureText(headerText).width;
      const roseSize = 52;
      const roseOffset = headerWidth / 2 + 46;
      drawRoseEmblemOnCanvas(ctx, W / 2 - roseOffset, headerCenterY - 2, roseSize);
      drawRoseEmblemOnCanvas(ctx, W / 2 + roseOffset, headerCenterY - 2, roseSize);

      ctx.font = `600 22px ${bodyFontStack}`;
      ctx.fillStyle = palette.subText;
      ctx.fillText(headerSub, W / 2, headerCenterY + 52);

      // Header hairline divider
      const headerBottomY = 224;
      ctx.strokeStyle = palette.innerBorder;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(150, headerBottomY);
      ctx.lineTo(W - 150, headerBottomY);
      ctx.stroke();

      // 4. Fixed Bottom Footer (Saheb Bandagi flanked by crisp Lotus-Bandagi emblems)
      const footerTopY = 1136;
      ctx.strokeStyle = palette.innerBorder;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(150, footerTopY);
      ctx.lineTo(W - 150, footerTopY);
      ctx.stroke();

      const footerCenterY = 1202;
      const footerText =
        lang === 'pa'
          ? '।। ਸਾਹੇਬ ਬੰਦਗੀ ਸਾਹੇਬ ।।'
          : lang === 'en'
          ? '|| Saheb Bandagi Saheb ||'
          : '।। साहेब बंदगी साहेब ।।';
      const brandCaption =
        lang === 'pa'
          ? 'Biochemic Veda · ਜੈਵਿਕ ਚਿਕਿਤਸਾ ਵੇਦ'
          : lang === 'en'
          ? 'Biochemic Veda · Holistic Tissue Salt Wisdom'
          : 'Biochemic Veda · जैव-चिकित्सा वेद';

      ctx.font = `700 38px ${fontStack}`;
      ctx.fillStyle = palette.footerText;
      ctx.fillText(footerText, W / 2, footerCenterY);

      const footerWidth = ctx.measureText(footerText).width;
      const lotusSize = 54;
      const lotusOffset = footerWidth / 2 + 48;
      drawLotusBandagiOnCanvas(ctx, W / 2 - lotusOffset, footerCenterY - 2, lotusSize);
      drawLotusBandagiOnCanvas(ctx, W / 2 + lotusOffset, footerCenterY - 2, lotusSize);

      ctx.font = `500 19px ${bodyFontStack}`;
      ctx.fillStyle = palette.brandText;
      ctx.fillText(brandCaption, W / 2, footerCenterY + 50);

      // 5. Measure middle content block & vertically center evenly between headerBottomY and footerTopY
      const availableTop = headerBottomY + 26;
      const availableBottom = footerTopY - 26;
      const availableHeight = availableBottom - availableTop;

      const { item, dayNum } = shareCardVani;
      const cleanCouplet = `“${stripPlainShareEmojis(item.vaniText[lang])}”`;
      const cleanBhavarth = stripPlainShareEmojis(item.bhavarth[lang]);
      const cleanHealth = item.healthWisdom ? stripPlainShareEmojis(item.healthWisdom[lang]) : '';
      const pillLabel =
        lang === 'pa'
          ? `ਅੰਮ੍ਰਿਤਵਾਣੀ · ਦਿਨ ${dayNum}`
          : lang === 'en'
          ? `AMRITVANI · DAY ${dayNum}`
          : `अमृतवाणी · दिन ${dayNum}`;
      const bhavarthHeading =
        lang === 'pa' ? 'ਭਾਵ-ਅਰਥ' : lang === 'en' ? 'INNER MEANING (BHAVARTH)' : 'भावार्थ';
      const healthHeading =
        lang === 'pa' ? 'ਸਿਹਤ ਬੋਧ' : lang === 'en' ? 'HEALTH INSIGHT' : 'स्वास्थ्य बोध';

      const cardX = 108;
      const cardW = W - cardX * 2;
      const cardPadX = 48;
      const cardTextMaxW = cardW - cardPadX * 2;
      const coupletMaxW = W - 180;

      const computeMetrics = (scale: number) => {
        const coupletFontSize = Math.round((lang === 'en' ? 42 : 46) * scale);
        const coupletLineH = Math.round(coupletFontSize * 1.5);
        ctx.font = `700 ${coupletFontSize}px ${bodyFontStack}`;
        const coupletLines = wrapCanvasText(ctx, cleanCouplet, coupletMaxW);

        const bodyFontSize = Math.round(27 * scale);
        const bodyLineH = Math.round(bodyFontSize * 1.52);
        const headingFontSize = Math.round(22 * scale);

        ctx.font = `500 ${bodyFontSize}px ${bodyFontStack}`;
        const bhavarthLines = wrapCanvasText(ctx, cleanBhavarth, cardTextMaxW);
        const healthLines = cleanHealth ? wrapCanvasText(ctx, cleanHealth, cardTextMaxW) : [];

        const pillH = Math.round(44 * scale);
        const gapPillToCouplet = Math.round(40 * scale);
        const coupletBlockH = coupletLines.length * coupletLineH;
        const gapCoupletToDivider = Math.round(40 * scale);
        const dividerH = 18;
        const gapDividerToCard = Math.round(40 * scale);

        const cardPadY = Math.round(40 * scale);
        const headingLineH = Math.round(headingFontSize * 1.45);
        const sectionGap = Math.round(28 * scale);

        let cardInnerH = headingLineH + Math.round(12 * scale) + bhavarthLines.length * bodyLineH;
        if (healthLines.length > 0) {
          cardInnerH +=
            sectionGap * 2 +
            headingLineH +
            Math.round(12 * scale) +
            healthLines.length * bodyLineH;
        }
        const cardH = cardPadY * 2 + cardInnerH;

        const totalH =
          pillH +
          gapPillToCouplet +
          coupletBlockH +
          gapCoupletToDivider +
          dividerH +
          gapDividerToCard +
          cardH;

        return {
          coupletFontSize,
          coupletLineH,
          coupletLines,
          bodyFontSize,
          bodyLineH,
          headingFontSize,
          headingLineH,
          bhavarthLines,
          healthLines,
          pillH,
          gapPillToCouplet,
          coupletBlockH,
          gapCoupletToDivider,
          dividerH,
          gapDividerToCard,
          cardPadY,
          sectionGap,
          cardH,
          totalH,
        };
      };

      let m = computeMetrics(1);
      if (m.totalH > availableHeight) {
        const fitScale = Math.max(0.76, (availableHeight - 16) / m.totalH);
        m = computeMetrics(fitScale);
      }

      // Mathematically balanced vertical start position
      let cursorY = availableTop + Math.max(0, (availableHeight - m.totalH) / 2);

      // Draw day/title pill
      ctx.font = `700 20px ${bodyFontStack}`;
      const pillW = Math.min(cardW - 80, ctx.measureText(pillLabel).width + 58);
      ctx.fillStyle = palette.titlePillBg;
      ctx.strokeStyle = palette.titlePillBorder;
      ctx.lineWidth = 1.5;
      drawRoundedRectPath(ctx, W / 2 - pillW / 2, cursorY, pillW, m.pillH, m.pillH / 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = palette.titleText;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(pillLabel, W / 2, cursorY + m.pillH / 2 + 1);
      cursorY += m.pillH + m.gapPillToCouplet;

      // Draw Couplet
      ctx.font = `700 ${m.coupletFontSize}px ${bodyFontStack}`;
      ctx.fillStyle = palette.coupletText;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = 0; i < m.coupletLines.length; i++) {
        ctx.fillText(
          m.coupletLines[i],
          W / 2,
          cursorY + i * m.coupletLineH + m.coupletLineH / 2
        );
      }
      cursorY += m.coupletBlockH + m.gapCoupletToDivider;

      // Draw ornamental diamond divider between couplet and Bhavarth card
      const divCenterY = cursorY + m.dividerH / 2;
      ctx.strokeStyle = palette.ornament;
      ctx.globalAlpha = 0.65;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(W / 2 - 140, divCenterY);
      ctx.lineTo(W / 2 - 22, divCenterY);
      ctx.moveTo(W / 2 + 22, divCenterY);
      ctx.lineTo(W / 2 + 140, divCenterY);
      ctx.stroke();
      ctx.fillStyle = palette.ornament;
      ctx.beginPath();
      ctx.moveTo(W / 2, divCenterY - 7);
      ctx.lineTo(W / 2 + 7, divCenterY);
      ctx.lineTo(W / 2, divCenterY + 7);
      ctx.lineTo(W / 2 - 7, divCenterY);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
      cursorY += m.dividerH + m.gapDividerToCard;

      // Draw Bhavarth & Health Insight Card
      ctx.save();
      ctx.shadowColor = palette.shadowColor;
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 8;
      ctx.fillStyle = palette.cardBg;
      drawRoundedRectPath(ctx, cardX, cursorY, cardW, m.cardH, 26);
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = palette.cardBorder;
      ctx.lineWidth = 2;
      drawRoundedRectPath(ctx, cardX, cursorY, cardW, m.cardH, 26);
      ctx.stroke();

      // Subtle vertical gold/emerald accent strip on left inner edge
      ctx.fillStyle = palette.cardAccent;
      drawRoundedRectPath(ctx, cardX + 20, cursorY + m.cardPadY, 5, m.cardH - m.cardPadY * 2, 3);
      ctx.fill();

      // Draw Bhavarth text (zero lightbulb emoji!)
      const innerTextX = cardX + cardPadX + 6;
      const innerTextMaxW = cardW - cardPadX * 2 - 6;
      let innerY = cursorY + m.cardPadY;

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = `700 ${m.headingFontSize}px ${bodyFontStack}`;
      ctx.fillStyle = palette.bhavarthLabel;
      ctx.fillText(bhavarthHeading, innerTextX, innerY + m.headingLineH / 2);
      innerY += m.headingLineH + Math.round(m.cardPadY * 0.3);

      ctx.font = `500 ${m.bodyFontSize}px ${bodyFontStack}`;
      ctx.fillStyle = palette.bodyText;
      for (const line of m.bhavarthLines) {
        ctx.fillText(line, innerTextX, innerY + m.bodyLineH / 2, innerTextMaxW);
        innerY += m.bodyLineH;
      }

      // Draw Health Insight section (zero lightbulb emoji!)
      if (m.healthLines.length > 0) {
        innerY += m.sectionGap;
        ctx.strokeStyle = palette.cardDivider;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(innerTextX, innerY);
        ctx.lineTo(cardX + cardW - cardPadX, innerY);
        ctx.stroke();
        innerY += m.sectionGap;

        ctx.font = `700 ${m.headingFontSize}px ${bodyFontStack}`;
        ctx.fillStyle = palette.healthLabel;
        ctx.fillText(healthHeading, innerTextX, innerY + m.headingLineH / 2);
        innerY += m.headingLineH + Math.round(m.cardPadY * 0.3);

        ctx.font = `500 ${m.bodyFontSize}px ${bodyFontStack}`;
        ctx.fillStyle = palette.bodyText;
        for (const line of m.healthLines) {
          ctx.fillText(line, innerTextX, innerY + m.bodyLineH / 2, innerTextMaxW);
          innerY += m.bodyLineH;
        }
      }

      if (!cancelled) {
        try {
          setCardDataUrl(canvas.toDataURL('image/png'));
        } catch {
          setCardDataUrl(null);
        }
        setIsGeneratingCard(false);
      }
    };

    generateCard();
    return () => {
      cancelled = true;
    };
  }, [shareCardVani, cardTheme, lang]);

  const handleDownloadShareCard = () => {
    if (!cardDataUrl || !shareCardVani) return;
    const link = document.createElement('a');
    link.href = cardDataUrl;
    link.download = `Satguru-Kabir-Amritvani-Day-${shareCardVani.dayNum}-${lang}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(
      lang === 'hi'
        ? 'अमृतवाणी शेयर कार्ड डाउनलोड हो गया!'
        : lang === 'pa'
        ? 'ਅੰਮ੍ਰਿਤਵਾਣੀ ਸ਼ੇਅਰ ਕਾਰਡ ਡਾਊਨਲੋਡ ਹੋ ਗਿਆ!'
        : 'Amritvani share card downloaded!'
    );
    playChime?.();
  };

  const handleShareGeneratedCard = async () => {
    if (!cardDataUrl || !shareCardVani) return;
    const { item, dayNum } = shareCardVani;
    const header =
      lang === 'pa' ? '।। ਸਤਯਨਾਮ ।।' : lang === 'en' ? '|| Satyanaam ||' : '।। सत्यनाम ।।';
    const footer =
      lang === 'pa'
        ? '।। ਸਾਹੇਬ ਬੰਦਗੀ ਸਾਹੇਬ ।।'
        : lang === 'en'
        ? '|| Saheb Bandagi Saheb ||'
        : '।। साहेब बंदगी साहेब ।।';
    const shareText = `${header}\n\n“${stripPlainShareEmojis(item.vaniText[lang])}”\n\n${stripPlainShareEmojis(
      item.bhavarth[lang]
    )}\n\n${footer}`;

    try {
      const response = await fetch(cardDataUrl);
      const blob = await response.blob();
      const file = new File([blob], `Amritvani-Day-${dayNum}-${lang}.png`, {
        type: 'image/png',
      });
      const nav = navigator as Navigator & {
        canShare?: (data: ShareData) => boolean;
      };
      if (nav.share && (!nav.canShare || nav.canShare({ files: [file] }))) {
        await nav.share({
          files: [file],
          title: item.title[lang],
          text: shareText,
        });
        return;
      }
    } catch {
      // fall through to download + clipboard copy
    }

    handleDownloadShareCard();
    try {
      await navigator.clipboard?.writeText(shareText);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const labels = {
    en: {
      todayHeader: "Today's Sacred Vani (30-Day Auto-Rotated)",
      browseAll: 'Browse All 30 Vanis',
      backToToday: "Back to Today's Vani",
      addCustom: 'Add My Vani',
      healthWisdomTitle: 'Holistic Health Wisdom & Science',
      modalTitle: 'Add Custom Amritvani or Sakhi',
      modalSub: 'Automatically framed with Satyanaam and Saheb Bandagi',
      titleLabel: 'Title / Index',
      vaniLabel: 'Vani / Dohra Text',
      bhavarthLabel: 'Bhavarth / Meaning',
      saveBtn: 'Save & Include in Rotation',
      cancel: 'Cancel',
      reminderLabel: '🔔 Daily 6:00 AM Amritvani Reminder',
      reminderDesc: 'Get a daily sacred reminder with Today’s Amritvani verse at 6:00 AM',
      testReminder: 'Test 6:00 AM Alert',
      audioToggle: '🪷 528 Hz Satyanaam Resonance',
      playAudio: 'Play 528 Hz Dhwani',
      stopAudio: 'Pause Dhwani',
      shareCardBtn: 'Share Card',
      shareModalTitle: 'Amritvani Share Card',
      downloadBtn: 'Download PNG',
      shareNowBtn: 'Share Card',
      themeCream: 'Cream & Gold',
      themeCosmic: 'Cosmic Blue',
      themePearl: 'Pearl White',
    },
    hi: {
      todayHeader: 'आज की अमृतवाणी (30-दिवसीय चक्र)',
      browseAll: 'सभी ३० वाणियाँ देखें',
      backToToday: 'आज की मुख्य वाणी पर लौटें',
      addCustom: '+ अपनी वाणी जोड़ें',
      healthWisdomTitle: 'स्वास्थ्य बोध एवं वैज्ञानिक दृष्टिकोण',
      modalTitle: 'अपनी पावन वाणी या साखी जोड़ें',
      modalSub: 'सत्यनाम और साहेब बंदगी फ्रेमिंग के साथ',
      titleLabel: 'वाणी शीर्षक / नाम',
      vaniLabel: 'वाणी / दोहा पाठ',
      bhavarthLabel: 'भावार्थ / स्वास्थ्य बोध',
      saveBtn: 'सहेजें व रोटेशन में शामिल करें',
      cancel: 'रद्द करें',
      reminderLabel: '🔔 सुबह 6:00 AM अमृतवाणी रिमाइंडर',
      reminderDesc: 'प्रत्येक सुबह ठीक 6:00 बजे आज की अमृतवाणी का पावन स्मरण प्राप्त करें',
      testReminder: '🔔 टेस्ट रिमाइंडर',
      audioToggle: '🪷 528 Hz सत्यनाम ध्वनि',
      playAudio: 'ध्वनि शुरू करें',
      stopAudio: 'ध्वनि रोकें',
      shareCardBtn: 'शेयर कार्ड',
      shareModalTitle: 'अमृतवाणी शेयर कार्ड',
      downloadBtn: 'PNG डाउनलोड करें',
      shareNowBtn: 'कार्ड शेयर करें',
      themeCream: 'क्रीम व स्वर्ण',
      themeCosmic: 'कॉस्मिक नीला',
      themePearl: 'मोती श्वेत',
    },
    pa: {
      todayHeader: 'ਅੱਜ ਦੀ ਅੰਮ੍ਰਿਤਵਾਣੀ (30-ਦਿਨਾਂ ਦਾ ਚੱਕਰ)',
      browseAll: 'ਸਾਰੀਆਂ 30 ਵਾਣੀਆਂ ਦੇਖੋ',
      backToToday: 'ਅੱਜ ਦੀ ਮੁੱਖ ਬਾਣੀ ਤੇ ਜਾਓ',
      addCustom: '+ ਆਪਣੀ ਬਾਣੀ ਜੋੜੋ',
      healthWisdomTitle: 'ਸਿਹਤ ਬੋਧ ਅਤੇ ਵਿਗਿਆਨਕ ਦ੍ਰਿਸ਼ਟੀਕੋਣ',
      modalTitle: 'ਆਪਣੀ ਅੰਮ੍ਰਿਤਵਾਣੀ ਜਾਂ ਸਾਖੀ ਜੋੜੋ',
      modalSub: 'ਸਤਯਨਾਮ ਅਤੇ ਸਾਹੇਬ ਬੰਦਗੀ ਫ੍ਰੇਮਿੰਗ ਨਾਲ',
      titleLabel: 'ਬਾਣੀ ਦਾ ਸਿਰਲੇਖ',
      vaniLabel: 'ਬਾਣੀ / ਦੋਹਾ',
      bhavarthLabel: 'ਭਾਵ ਅਤੇ ਸਿਹਤ ਬੋਧ',
      saveBtn: 'ਸੁਰੱਖਿਅਤ ਕਰੋ',
      cancel: 'ਰੱਦ ਕਰੋ',
      reminderLabel: '🔔 ਸਵੇਰੇ 6:00 AM ਅੰਮ੍ਰਿਤਵਾਣੀ ਰੀਮਾਈਂਡਰ',
      reminderDesc: 'ਹਰ ਰੋਜ਼ ਸਵੇਰੇ 6:00 ਵਜੇ ਅੰਮ੍ਰਿਤਵਾਣੀ ਦੀ ਸੂਚਨਾ ਪ੍ਰਾਪਤ ਕਰੋ',
      testReminder: '🔔 ਟੈਸਟ ਰੀਮਾਈਂਡਰ',
      audioToggle: '🪷 528 Hz ਸਤਯਨਾਮ ਧੁਨੀ',
      playAudio: 'ਧੁਨੀ ਚਲਾਓ',
      stopAudio: 'ਰੋਕੋ',
      shareCardBtn: 'ਸ਼ੇਅਰ ਕਾਰਡ',
      shareModalTitle: 'ਅੰਮ੍ਰਿਤਵਾਣੀ ਸ਼ੇਅਰ ਕਾਰਡ',
      downloadBtn: 'PNG ਡਾਊਨਲੋਡ ਕਰੋ',
      shareNowBtn: 'ਕਾਰਡ ਸ਼ੇਅਰ ਕਰੋ',
      themeCream: 'ਕ੍ਰੀਮ ਤੇ ਸੁਨਹਿਰੀ',
      themeCosmic: 'ਕੌਸਮਿਕ ਨੀਲਾ',
      themePearl: 'ਮੋਤੀ ਚਿੱਟਾ',
    },
  }[lang];

  return (
    <div className="space-y-6 pb-12 animate-fade-in">

      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[110] px-4 py-2 rounded-2xl bg-teal-900 text-white text-xs font-bold shadow-2xl border border-amber-300 animate-bounce">
          {toastMessage}
        </div>
      )}

      {previewNotification && (
        <div className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-amber-500/40 shadow-md flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <h4 className="text-xs sm:text-sm font-bold font-serif text-amber-800 dark:text-amber-300">
              {previewNotification.title}
            </h4>
            <p className="text-xs text-[var(--text-main)] whitespace-pre-line leading-relaxed">
              {previewNotification.body}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPreviewNotification(null)}
            className="min-w-[36px] min-h-[36px] p-1.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer shrink-0 flex items-center justify-center"
            aria-label="Dismiss preview"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Top Reminder & 528Hz Audio Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Daily 6:00 AM Reminder Card with Custom Time Picker */}
        <div className="p-4 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-md space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-700 dark:text-amber-300 shrink-0">
                <Bell className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs sm:text-sm font-bold font-serif truncate">
                  {labels.reminderLabel}
                </h4>
                <p className="text-[11px] text-[var(--text-muted)] truncate">
                  {labels.reminderDesc}
                </p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={reminderEnabled}
              onChange={toggleReminder}
              aria-label={labels.reminderLabel}
              className="w-5 h-5 accent-amber-600 rounded cursor-pointer shrink-0"
            />
          </div>

          <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-color)]">
            <input
              type="time"
              value={reminderTime}
              onChange={(e) => handleReminderTimeChange(e.target.value)}
              aria-label="Reminder time"
              className="min-h-[38px] px-2.5 py-1 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-mono text-[var(--text-main)] cursor-pointer"
            />
            <button
              type="button"
              onClick={() => triggerNotificationPreview(false)}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 text-[11px] font-bold cursor-pointer whitespace-nowrap"
              title="Test Notification"
            >
              {labels.testReminder}
            </button>
          </div>
        </div>

        {/* 528 Hz Satyanaam Resonance Audio Card */}
        <div className="p-4 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-md space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2.5 rounded-2xl bg-teal-800/20 text-teal-700 dark:text-teal-300 shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs sm:text-sm font-bold font-serif truncate">
                  {labels.audioToggle}
                </h4>
                <p className="text-[11px] text-[var(--text-muted)] truncate">
                  {isAudioPlaying
                    ? '528 Hz Chime · Satyanaam Dhwani'
                    : 'Pure 528 Hz · C# Drone'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={toggleSatyanaamAudio}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shrink-0 ${
                isAudioPlaying
                  ? 'bg-teal-800 text-white shadow-md'
                  : 'bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] hover:border-teal-500'
              }`}
            >
              {isAudioPlaying ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>{labels.stopAudio}</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{labels.playAudio}</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-3 pt-2 border-t border-[var(--border-color)]">
            <span className="text-[11px] text-[var(--text-muted)] shrink-0">
              {Math.round(audioVolume * 100)}%
            </span>
            <input
              type="range"
              min="0.05"
              max="0.6"
              step="0.02"
              value={audioVolume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              className="flex-1 accent-teal-700 cursor-pointer"
              aria-label="Satyanaam Audio Volume"
            />
          </div>
        </div>
      </div>

      {/* Top Banner & Date Bar */}
      <div className="p-4 sm:p-5 rounded-3xl bg-[var(--bg-card)] border-2 border-amber-500/30 shadow-xl space-y-3 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10 text-amber-600 pointer-events-none">
          <BookOpen className="w-28 h-28" />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setDayOffset((d) => d - 1);
                playChime?.();
              }}
              aria-label={lang === 'hi' ? 'पिछला दिन' : lang === 'pa' ? 'ਪਿਛਲਾ ਦਿਨ' : 'Previous Day'}
              className="min-w-[36px] min-h-[36px] px-2 rounded-xl bg-[var(--bg-card-sub)] border border-amber-500/30 text-amber-800 dark:text-amber-300 hover:border-amber-500 flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (dayOffset !== 0) {
                  setDayOffset(0);
                  playChime?.();
                }
              }}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-500/15 text-amber-800 dark:text-amber-300 text-xs font-bold border border-amber-500/30 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{relativeDateLabel ? `${relativeDateLabel} · ${todayDateString}` : todayDateString}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setDayOffset((d) => d + 1);
                playChime?.();
              }}
              aria-label={lang === 'hi' ? 'अगला दिन' : lang === 'pa' ? 'ਅਗਲਾ ਦਿਨ' : 'Next Day'}
              className="min-w-[36px] min-h-[36px] px-2 rounded-xl bg-[var(--bg-card-sub)] border border-amber-500/30 text-amber-800 dark:text-amber-300 hover:border-amber-500 flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAllLibrary(!showAllLibrary)}
              className="px-3.5 py-1.5 rounded-xl bg-teal-800 hover:bg-teal-900 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-300" />
              <span>{showAllLibrary ? labels.backToToday : labels.browseAll}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="px-3 py-1.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-amber-600" />
              <span>{labels.addCustom}</span>
            </button>
          </div>
        </div>

        <div className="text-center py-1">
          <h2 className="text-sm sm:text-lg font-serif font-black tracking-wide metallic-gold-text inline-flex items-center justify-center gap-2 flex-wrap">
            <RoseEmblem className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
            <span>
              {lang === 'pa'
                ? '।। ਸਤਯਨਾਮ · ਸਤਗੁਰੂ ਕਬੀਰ ਅੰਮ੍ਰਿਤਵਾਣੀ (30-ਦਿਨਾਂ ਦਾ ਚੱਕਰ) ।।'
                : lang === 'en'
                ? '|| Satyanaam · Satguru Kabir Amritvani (30-Day Cycle) ||'
                : '।। सत्यनाम · सतगुरु कबीर अमृतवाणी (30-Day Cycle) ।।'}
            </span>
            <RoseEmblem className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            {showAllLibrary
              ? lang === 'hi'
                ? 'सम्पूर्ण ३०-दिवसीय अमृतवाणी ग्रंथालय'
                : lang === 'pa'
                ? 'ਸਮੁੱਚੀ ੩੦-ਦਿਨਾਂ ਦੀ ਅੰਮ੍ਰਿਤਵਾਣੀ ਲਾਇਬ੍ਰੇਰੀ'
                : 'Complete 30-Day Sacred Amritvani Treasury'
              : labels.todayHeader}
          </p>
        </div>
      </div>

      {/* Vani Display Cards */}
      <div className="space-y-4">
        {(showAllLibrary ? vanis : [activeVani]).map((item, idx) => (
          <div
            key={item.id}
            className="p-5 sm:p-7 rounded-3xl bg-[var(--bg-card)] border-2 border-amber-500/35 shadow-xl space-y-4 relative"
          >
            {/* Card Top Header */}
            <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
              <span className="text-xs font-bold font-serif text-amber-800 dark:text-amber-300">
                {item.title[lang]}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400">
                {showAllLibrary
                  ? lang === 'hi'
                    ? `वाणी #${idx + 1}`
                    : lang === 'pa'
                    ? `ਬਾਣੀ #${idx + 1}`
                    : `Vani Day #${idx + 1}`
                  : lang === 'hi'
                  ? `✨ आज की अमृतवाणी (दिन ${activeVaniIndex + 1} / 30)`
                  : lang === 'pa'
                  ? `✨ ਅੱਜ ਦੀ ਅੰਮ੍ਰਿਤਵਾਣੀ (ਦਿਨ ${activeVaniIndex + 1} / 30)`
                  : `✨ Today's Vani (Day #${activeVaniIndex + 1} of 30)`}
              </span>
            </div>

            {/* Sacred Vani Text with Exact Required Framing & Vector Emblems */}
            <div className="text-center py-4 px-3 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2.5">
              <div className="text-xs font-serif text-amber-700 dark:text-amber-400 font-bold tracking-wider inline-flex items-center justify-center gap-2">
                <RoseEmblem className="w-4 h-4 shrink-0" />
                <span>{lang === 'pa' ? '।। ਸਤਯਨਾਮ ।।' : lang === 'en' ? '|| Satyanaam ||' : '।। सत्यनाम ।।'}</span>
                <RoseEmblem className="w-4 h-4 shrink-0" />
              </div>
              <p className="text-base sm:text-xl font-serif font-bold text-[var(--text-main)] leading-relaxed px-2">
                “{item.vaniText[lang]}”
              </p>
              <div className="text-xs font-serif text-amber-700 dark:text-amber-400 font-bold tracking-wider pt-1 inline-flex items-center justify-center gap-2">
                <LotusBandagiEmblem className="w-5 h-5 shrink-0" />
                <span>{lang === 'pa' ? '।। ਸਾਹੇਬ ਬੰਦਗੀ ਸਾਹੇਬ ।।' : lang === 'en' ? '|| Saheb Bandagi Saheb ||' : '।। साहेब बंदगी साहेब ।।'}</span>
                <LotusBandagiEmblem className="w-5 h-5 shrink-0" />
              </div>
            </div>

            {/* Bhavarth & Health Wisdom */}
            <div className="space-y-3 text-xs sm:text-sm leading-relaxed text-[var(--text-main)]">
              <div>
                <h4 className="font-bold font-serif text-amber-800 dark:text-amber-300 text-xs uppercase tracking-wider mb-1">
                  {lang === 'hi' ? '📖 भावार्थ (Meaning):' : lang === 'pa' ? '📖 ਭਾਵ-ਅਰਥ:' : '📖 Inner Meaning:'}
                </h4>
                <p className="text-[var(--text-main)] pl-2 border-l-2 border-amber-500/40">
                  {item.bhavarth[lang]}
                </p>
              </div>

              {item.healthWisdom && (
                <div className="p-3 rounded-2xl bg-teal-900/10 dark:bg-teal-950/30 border border-teal-600/30 space-y-1">
                  <h4 className="font-bold text-teal-800 dark:text-teal-300 text-xs flex items-center gap-1.5">
                    <span>🧬</span>
                    <span>{labels.healthWisdomTitle}:</span>
                  </h4>
                  <p className="text-xs text-[var(--text-main)] leading-relaxed">
                    {item.healthWisdom[lang]}
                  </p>
                </div>
              )}
            </div>

            {/* Listen & Share Card Action Row */}
            <div className="pt-3 border-t border-[var(--border-color)] flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() =>
                  setShareCardVani({
                    item,
                    dayNum: showAllLibrary ? idx + 1 : activeVaniIndex + 1,
                  })
                }
                className="min-h-[44px] px-4 py-2 rounded-xl bg-amber-500/15 border border-amber-500/40 hover:bg-amber-500/25 text-amber-800 dark:text-amber-300 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>{labels.shareCardBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => handleToggleSpeakVani(item)}
                className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  speakingVaniId === item.id
                    ? 'bg-rose-500/15 border-rose-500/35 text-rose-700 dark:text-rose-300'
                    : 'bg-[var(--bg-card-sub)] border-[var(--border-color)] hover:border-amber-500 text-[var(--text-main)]'
                }`}
              >
                {speakingVaniId === item.id ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4 text-amber-600" />
                )}
                <span>
                  {speakingVaniId === item.id
                    ? lang === 'hi' ? 'रोकें' : lang === 'pa' ? 'ਰੋਕੋ' : 'Stop'
                    : lang === 'hi' ? 'सुनें' : lang === 'pa' ? 'ਸੁਣੋ' : 'Listen'}
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Custom Vani Modal */}
      {showAddModal &&
        createPortal(
          <div
            className="fixed inset-0 z-[120] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowAddModal(false);
            }}
          >
            <div className="bg-[var(--bg-card)] border-2 border-amber-500/40 max-w-lg w-full rounded-3xl p-6 shadow-2xl space-y-4 animate-fade-in text-[var(--text-main)] max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
                <h3 className="font-serif font-black text-base sm:text-lg flex items-center gap-2 text-amber-700 dark:text-amber-300">
                  <RoseEmblem className="w-5 h-5 shrink-0" />
                  <span>{labels.modalTitle}</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="p-1 rounded-full text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-xs text-[var(--text-muted)]">{labels.modalSub}</p>

              <form onSubmit={handleAddCustomVani} className="space-y-3.5">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[var(--text-main)]">
                    {labels.titleLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    placeholder={
                      lang === 'hi'
                        ? 'जैसे: अनमोल वचन या कबीर साखी'
                        : lang === 'pa'
                        ? 'ਜਿਵੇਂ: ਅਨਮੋਲ ਬਚਨ ਜਾਂ ਕਬੀਰ ਸਾਖੀ'
                        : 'e.g. Anmol Vachan or Kabir Sakhi'
                    }
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs sm:text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[var(--text-main)]">
                    {labels.vaniLabel}
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder={
                      lang === 'hi'
                        ? 'यहाँ दोहा या वाणी लिखें...'
                        : lang === 'pa'
                        ? 'ਇੱਥੇ ਦੋਹਾ ਜਾਂ ਬਾਣੀ ਲਿਖੋ...'
                        : 'Enter doha or sacred verse here...'
                    }
                    className="w-full p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs sm:text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[var(--text-main)]">
                    {labels.bhavarthLabel}
                  </label>
                  <textarea
                    rows={3}
                    value={customBhavarth}
                    onChange={(e) => setCustomBhavarth(e.target.value)}
                    placeholder={
                      lang === 'hi'
                        ? 'भावार्थ एवं स्वास्थ्य बोध...'
                        : lang === 'pa'
                        ? 'ਭਾਵ-ਅਰਥ ਅਤੇ ਸਿਹਤ ਬੋਧ...'
                        : 'Inner meaning & holistic wisdom...'
                    }
                    className="w-full p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs sm:text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-bold cursor-pointer"
                  >
                    {labels.cancel}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 text-white text-xs font-bold shadow-md cursor-pointer"
                  >
                    {labels.saveBtn}
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}
      {/* Amritvani Share Card Preview & Export Modal */}
      {shareCardVani &&
        createPortal(
          <div
            className="fixed inset-0 z-[125] bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShareCardVani(null);
            }}
          >
            <div className="bg-[var(--bg-card)] border-2 border-amber-500/40 max-w-md w-full rounded-3xl p-4 sm:p-5 shadow-2xl space-y-3.5 text-[var(--text-main)] max-h-[94vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-2.5">
                <h3 className="font-serif font-black text-sm sm:text-base flex items-center gap-2 text-amber-700 dark:text-amber-300">
                  <RoseEmblem className="w-5 h-5 shrink-0" />
                  <span>{labels.shareModalTitle}</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setShareCardVani(null)}
                  className="p-1.5 rounded-full text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                  aria-label="Close share card preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Theme Selector */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <Palette className="w-4 h-4 text-amber-600 shrink-0 mr-0.5" />
                {(
                  [
                    { id: 'cream', label: labels.themeCream },
                    { id: 'cosmic', label: labels.themeCosmic },
                    { id: 'pearl', label: labels.themePearl },
                  ] as { id: ShareCardTheme; label: string }[]
                ).map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setCardTheme(theme.id)}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-colors cursor-pointer ${
                      cardTheme === theme.id
                        ? 'bg-teal-800 border-teal-700 text-white shadow-xs'
                        : 'bg-[var(--bg-card-sub)] border-[var(--border-color)] text-[var(--text-main)] hover:border-amber-500'
                    }`}
                  >
                    {theme.label}
                  </button>
                ))}
              </div>

              {/* Rendered 4:5 Share Card Preview */}
              <div className="w-full rounded-2xl overflow-hidden border border-amber-500/30 bg-[var(--bg-card-sub)] shadow-lg aspect-[4/5] flex items-center justify-center">
                {cardDataUrl && !isGeneratingCard ? (
                  <img
                    src={cardDataUrl}
                    alt={labels.shareModalTitle}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <span className="text-xs text-[var(--text-muted)] font-serif">
                    {lang === 'hi'
                      ? 'कार्ड तैयार हो रहा है...'
                      : lang === 'pa'
                      ? 'ਕਾਰਡ ਤਿਆਰ ਹੋ ਰਿਹਾ ਹੈ...'
                      : 'Preparing share card...'}
                  </span>
                )}
              </div>

              {/* Download & Share Actions */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleDownloadShareCard}
                  disabled={!cardDataUrl}
                  className="min-h-[44px] px-3 py-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Download className="w-4 h-4 text-amber-600" />
                  <span>{labels.downloadBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={handleShareGeneratedCard}
                  disabled={!cardDataUrl}
                  className="min-h-[44px] px-3 py-2.5 rounded-xl bg-gradient-to-r from-teal-700 to-teal-800 hover:from-teal-800 hover:to-teal-900 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md cursor-pointer disabled:opacity-50"
                >
                  <Share2 className="w-4 h-4" />
                  <span>{labels.shareNowBtn}</span>
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
