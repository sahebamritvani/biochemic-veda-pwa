import React, { useEffect, useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Language } from '../types';
import {
  getCombinedAmritvaniList,
  getDailyAmritvani,
} from '../data/amritvaniData';
import {
  formatLocalDateLabel,
  getLocalDateKey,
  getMsUntilNextLocalMidnight,
} from '../utils/dailyRotation';
import { speakText, stopTts } from '../utils/speechTts';

interface DailyAmritvaniHomeCardProps {
  lang: Language;
  onOpenFullAmritvani?: () => void;
  playChime?: () => void;
}

export const DailyAmritvaniHomeCard: React.FC<DailyAmritvaniHomeCardProps> = ({
  lang,
  onOpenFullAmritvani,
  playChime,
}) => {
  const [dayOffset, setDayOffset] = useState(0);
  const [todayKey, setTodayKey] = useState(() => getLocalDateKey(0));
  const [isSpeaking, setIsSpeaking] = useState(false);

  const [vanis, setVanis] = useState(() => getCombinedAmritvaniList());

  useEffect(() => {
    const refreshVanis = () => setVanis(getCombinedAmritvaniList());
    window.addEventListener('biochem_overrides_updated', refreshVanis);
    let timeoutId: ReturnType<typeof setTimeout>;
    const scheduleMidnight = () => {
      timeoutId = setTimeout(() => {
        setTodayKey(getLocalDateKey(0));
        scheduleMidnight();
      }, getMsUntilNextLocalMidnight());
    };
    scheduleMidnight();

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        const current = getLocalDateKey(0);
        setTodayKey((prev) => (prev !== current ? current : prev));
        refreshVanis();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('biochem_overrides_updated', refreshVanis);
      clearTimeout(timeoutId);
      document.removeEventListener('visibilitychange', handleVisibility);
      stopTts();
    };
  }, []);

  const { item: activeVani, index: activeIndex, total } = React.useMemo(
    () => getDailyAmritvani(vanis, dayOffset),
    [vanis, dayOffset, todayKey]
  );

  const dateLabel = React.useMemo(
    () => formatLocalDateLabel(dayOffset, lang),
    [dayOffset, lang, todayKey]
  );

  const labels = {
    en: {
      badge: 'Daily Amritvani',
      sub: 'Satguru Kabir Sacred Couplet · 12:00 AM Daily',
      satyanaam: '|| Satyanaam ||',
      saheb: '|| Saheb Bandagi Saheb ||',
      bhavarthTitle: 'Inner Meaning:',
      healthTitle: 'Holistic Wellness:',
      listen: 'Listen Vani',
      stop: 'Stop Audio',
      openFull: 'Open Full Amritvani',
      prevDay: 'Previous Day',
      nextDay: 'Next Day',
      todayBtn: 'Today',
      yesterdayTag: 'Yesterday',
      tomorrowTag: 'Tomorrow',
    },
    hi: {
      badge: 'दैनिक अमृतवाणी',
      sub: 'सतगुरु कबीर पावन दोहा · प्रतिदिन रात्रि १२:०० बजे नवपरिवर्तन',
      satyanaam: '॥ सत्यनाम ॥',
      saheb: '।। साहेब बंदगी साहेब ।।',
      bhavarthTitle: 'भावार्थ:',
      healthTitle: 'स्वास्थ्य बोध:',
      listen: 'वाणी सुनें',
      stop: 'रोकें',
      openFull: 'पूर्ण अमृतवाणी खोलें',
      prevDay: 'पिछला दिन',
      nextDay: 'अगला दिन',
      todayBtn: 'आज',
      yesterdayTag: 'बीता कल',
      tomorrowTag: 'आने वाला कल',
    },
    pa: {
      badge: 'ਰੋਜ਼ਾਨਾ ਅੰਮ੍ਰਿਤਵਾਣੀ',
      sub: 'ਸਤਗੁਰੂ ਕਬੀਰ ਪਵਿੱਤਰ ਦੋਹਾ · ਰੋਜ਼ ਰਾਤ ੧੨:੦੦ ਵਜੇ ਨਵੀਂ ਵਾਣੀ',
      satyanaam: '॥ ਸਤਯਨਾਮ ॥',
      saheb: '।। ਸਾਹੇਬ ਬੰਦਗੀ ਸਾਹੇਬ ।।',
      bhavarthTitle: 'ਭਾਵ-ਅਰਥ:',
      healthTitle: 'ਸਿਹਤ ਬੋਧ:',
      listen: 'ਵਾਣੀ ਸੁਣੋ',
      stop: 'ਰੋਕੋ',
      openFull: 'ਪੂਰੀ ਅੰਮ੍ਰਿਤਵਾਣੀ ਖੋਲ੍ਹੋ',
      prevDay: 'ਪਿਛਲਾ ਦਿਨ',
      nextDay: 'ਅਗਲਾ ਦਿਨ',
      todayBtn: 'ਅੱਜ',
      yesterdayTag: 'ਬੀਤਿਆ ਕੱਲ੍ਹ',
      tomorrowTag: 'ਆਉਣ ਵਾਲਾ ਕੱਲ੍ਹ',
    },
  }[lang];

  const relativeTag =
    dayOffset === 0
      ? labels.todayBtn
      : dayOffset === -1
      ? labels.yesterdayTag
      : dayOffset === 1
      ? labels.tomorrowTag
      : '';

  const handleShiftDay = (delta: number) => {
    stopTts();
    setIsSpeaking(false);
    setDayOffset((prev) => prev + delta);
    playChime?.();
  };

  const handleToggleSpeak = () => {
    if (isSpeaking) {
      stopTts();
      setIsSpeaking(false);
      return;
    }
    const text = `${activeVani.vaniText[lang]} ${activeVani.bhavarth[lang]} ${activeVani.healthWisdom[lang]}`;
    setIsSpeaking(true);
    const ok = speakText(text, lang, {
      rate: lang === 'en' ? 0.88 : 0.82,
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
    if (!ok) setIsSpeaking(false);
  };

  return (
    <div className="w-full relative rounded-2xl sm:rounded-3xl p-4 sm:p-5 overflow-hidden transition-all duration-300 bg-gradient-to-br from-teal-700/10 via-[var(--bg-card)] to-amber-500/10 border-2 border-teal-600/30 shadow-md">
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-11 h-11 rounded-2xl bg-teal-600/15 border border-teal-600/35 flex items-center justify-center text-teal-700 dark:text-teal-300 shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs sm:text-sm font-black font-serif tracking-wide text-teal-900 dark:text-teal-200">
                {labels.badge}
              </span>
              <span className="text-[11px] text-[var(--text-muted)] font-mono font-bold tabular-nums">
                · {activeIndex + 1}/{total}
              </span>
            </div>
            <p className="text-[10px] text-[var(--text-muted)]">
              {labels.sub}
            </p>
          </div>
        </div>

        {/* Datewise Navigation Controls (< Today >) */}
        <div className="flex items-center gap-1.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => handleShiftDay(-1)}
            aria-label={labels.prevDay}
            title={labels.prevDay}
            className="min-w-[36px] min-h-[36px] px-2 rounded-xl bg-[var(--bg-card-sub)] border border-teal-600/30 text-[var(--text-main)] hover:border-teal-500 flex items-center justify-center cursor-pointer active:scale-95"
          >
            <ChevronLeft className="w-4 h-4 text-teal-700 dark:text-teal-300" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (dayOffset !== 0) {
                stopTts();
                setIsSpeaking(false);
                setDayOffset(0);
                playChime?.();
              }
            }}
            className="min-h-[36px] px-2.5 py-1 rounded-xl bg-[var(--bg-card-sub)] border border-teal-600/30 text-[11px] font-bold text-[var(--text-main)] hover:border-teal-500 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Calendar className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            <span>{relativeTag ? `${relativeTag} · ${dateLabel}` : dateLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => handleShiftDay(1)}
            aria-label={labels.nextDay}
            title={labels.nextDay}
            className="min-w-[36px] min-h-[36px] px-2 rounded-xl bg-[var(--bg-card-sub)] border border-teal-600/30 text-[var(--text-main)] hover:border-teal-500 flex items-center justify-center cursor-pointer active:scale-95"
          >
            <ChevronRight className="w-4 h-4 text-teal-700 dark:text-teal-300" />
          </button>
        </div>
      </div>

      {/* Sacred Vani Box */}
      <div className="my-2 p-3 sm:p-4 rounded-2xl bg-[var(--bg-card-sub)] border border-amber-500/25 text-center space-y-2">
        <p className="text-[11px] font-bold font-serif text-amber-800 dark:text-amber-300">
          {labels.satyanaam}
        </p>
        <p className="text-sm sm:text-base font-black font-serif text-[var(--text-main)] leading-relaxed">
          “{activeVani.vaniText[lang]}”
        </p>
        <p className="text-[11px] font-bold font-serif text-amber-800 dark:text-amber-300">
          {labels.saheb}
        </p>
      </div>

      {/* Meaning & Wellness */}
      <div className="space-y-1.5 mt-2.5 text-xs text-[var(--text-main)] leading-relaxed">
        <p>
          <strong className="text-teal-800 dark:text-teal-300 mr-1.5">
            {labels.bhavarthTitle}
          </strong>
          <span className="text-[var(--text-muted)]">{activeVani.bhavarth[lang]}</span>
        </p>
        <p>
          <strong className="text-amber-800 dark:text-amber-300 mr-1.5">
            {labels.healthTitle}
          </strong>
          <span className="text-[var(--text-muted)]">{activeVani.healthWisdom[lang]}</span>
        </p>
      </div>

      {/* Action Footer */}
      <div className="mt-3 pt-2.5 border-t border-teal-600/20 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={handleToggleSpeak}
          className="min-h-[36px] px-3 py-1 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-teal-500 text-xs font-bold text-[var(--text-main)] inline-flex items-center gap-1.5 cursor-pointer"
        >
          {isSpeaking ? (
            <VolumeX className="w-3.5 h-3.5 text-rose-600 shrink-0" />
          ) : (
            <Volume2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
          )}
          <span>{isSpeaking ? labels.stop : labels.listen}</span>
        </button>

        {onOpenFullAmritvani && (
          <button
            type="button"
            onClick={() => {
              playChime?.();
              onOpenFullAmritvani();
            }}
            className="min-h-[36px] px-3 py-1 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>{labels.openFull}</span>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        )}
      </div>
    </div>
  );
};
