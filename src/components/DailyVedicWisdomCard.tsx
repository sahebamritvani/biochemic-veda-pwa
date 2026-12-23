import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Lightbulb,
  Quote,
} from 'lucide-react';
import { Language } from '../types';
import { getDailyWisdom, VEDIC_WISDOM_LIST } from '../data/wisdomData';
import { TISSUE_SALTS } from '../data/saltsData';
import {
  formatLocalDateLabel,
  getLocalDateKey,
  getMsUntilNextLocalMidnight,
} from '../utils/dailyRotation';

interface DailyVedicWisdomCardProps {
  lang: Language;
  onNavigateSalt?: (saltId: string) => void;
  playChime?: () => void;
}

export const DailyVedicWisdomCard: React.FC<DailyVedicWisdomCardProps> = ({
  lang,
  onNavigateSalt,
  playChime,
}) => {
  const [dayOffset, setDayOffset] = useState(0);
  const [todayKey, setTodayKey] = useState(() => getLocalDateKey(0));

  useEffect(() => {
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
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      clearTimeout(timeoutId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  // todayKey dependency ensures automatic re-computation at 12:00 AM local midnight
  const { wisdom: currentWisdom, index: currentIndex } = React.useMemo(
    () => getDailyWisdom(undefined, dayOffset),
    [dayOffset, todayKey]
  );

  const dateLabel = React.useMemo(
    () => formatLocalDateLabel(dayOffset, lang),
    [dayOffset, lang, todayKey]
  );

  const handleShiftDay = (delta: number) => {
    setDayOffset((prev) => prev + delta);
    playChime?.();
  };

  const relatedSalt = currentWisdom.relatedSaltId
    ? TISSUE_SALTS.find((s) => s.id === currentWisdom.relatedSaltId)
    : null;

  const labels = {
    en: {
      badge: 'Daily Vedic Amrit Vichar',
      sub: 'Cellular Philosophy & Living Heritage · 12:00 AM Daily',
      tipHeader: 'Daily Practical Guideline:',
      viewSalt: 'Explore Related Salt',
      prevDay: 'Previous Day',
      nextDay: 'Next Day',
      todayBtn: 'Today',
      yesterdayTag: 'Yesterday',
      tomorrowTag: 'Tomorrow',
    },
    hi: {
      badge: 'दैनिक वैदिक अमृत विचार',
      sub: 'कोशिकीय दर्शन एवं आरोग्य सूक्ति · प्रतिदिन रात्रि १२:०० बजे नवपरिवर्तन',
      tipHeader: 'आज का व्यावहारिक सूत्र:',
      viewSalt: 'संबद्ध लवण देखें',
      prevDay: 'पिछला दिन',
      nextDay: 'अगला दिन',
      todayBtn: 'आज',
      yesterdayTag: 'बीता कल',
      tomorrowTag: 'आने वाला कल',
    },
    pa: {
      badge: 'ਰੋਜ਼ਾਨਾ ਵੈਦਿਕ ਅੰਮ੍ਰਿਤ ਵਿਚਾਰ',
      sub: 'ਕੋਸ਼ਿਕਾ ਦਰਸ਼ਨ ਅਤੇ ਅਰੋਗਤਾ ਸੂਤਰ · ਰੋਜ਼ ਰਾਤ ੧੨:੦੦ ਵਜੇ ਨਵਾਂ ਵਿਚਾਰ',
      tipHeader: 'ਅੱਜ ਦਾ ਅਮਲੀ ਸੂਤਰ:',
      viewSalt: 'ਸੰਬੰਧਿਤ ਲੂਣ ਵੇਖੋ',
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

  return (
    <div className="w-full relative rounded-2xl sm:rounded-3xl p-4 sm:p-5 overflow-hidden transition-all duration-300 bg-gradient-to-br from-amber-500/10 via-[var(--bg-card)] to-amber-700/10 border-2 border-amber-500/30 shadow-md">
      {/* Ambient sacred top glow */}
      <div className="absolute top-0 right-0 -mr-8 -mt-8 w-28 h-28 bg-amber-400/15 rounded-full blur-2xl pointer-events-none" />

      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3">
        <div className="flex items-center gap-2.5">
          <img
            src="/images/biochemic-lotus-mortar-3d.png"
            alt="Biochemic Veda"
            className="w-12 h-12 rounded-full border border-amber-500/50 bg-transparent object-contain shrink-0 drop-shadow-xs"
          />
          <div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs sm:text-sm font-black font-serif tracking-wide text-amber-900 dark:text-amber-200">
                {labels.badge}
              </span>
              <span className="text-[11px] text-[var(--text-muted)] font-mono font-bold tabular-nums">
                · {currentIndex + 1}/{VEDIC_WISDOM_LIST.length}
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
            className="min-w-[36px] min-h-[36px] px-2 rounded-xl bg-[var(--bg-card-sub)] border border-amber-500/30 text-[var(--text-main)] hover:border-amber-500 flex items-center justify-center cursor-pointer active:scale-95"
          >
            <ChevronLeft className="w-4 h-4 text-amber-700 dark:text-amber-300" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (dayOffset !== 0) {
                setDayOffset(0);
                playChime?.();
              }
            }}
            className="min-h-[36px] px-2.5 py-1 rounded-xl bg-[var(--bg-card-sub)] border border-amber-500/30 text-[11px] font-bold text-[var(--text-main)] hover:border-amber-500 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Calendar className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>{relativeTag ? `${relativeTag} · ${dateLabel}` : dateLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => handleShiftDay(1)}
            aria-label={labels.nextDay}
            title={labels.nextDay}
            className="min-w-[36px] min-h-[36px] px-2 rounded-xl bg-[var(--bg-card-sub)] border border-amber-500/30 text-[var(--text-main)] hover:border-amber-500 flex items-center justify-center cursor-pointer active:scale-95"
          >
            <ChevronRight className="w-4 h-4 text-amber-700 dark:text-amber-300" />
          </button>
        </div>
      </div>

      {/* Sanskrit Mantra / Sacred Heading */}
      <div className="my-2.5 p-2.5 sm:p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center">
        <p className="text-sm sm:text-base font-bold font-serif text-amber-900 dark:text-amber-200 tracking-wide drop-shadow-xs">
          ॥ {currentWisdom.sanskritMantra} ॥
        </p>
      </div>

      {/* Main Principle Quote */}
      <div className="relative pl-3.5 my-3">
        <Quote className="w-4 h-4 text-amber-600/45 inline-block mr-1.5 align-text-top" />
        <blockquote className="inline text-xs sm:text-sm font-medium text-[var(--text-main)] italic leading-relaxed">
          "{currentWisdom.principle[lang]}"
        </blockquote>
        <p className="text-[11px] text-amber-800 dark:text-amber-300 font-semibold mt-1">
          — {currentWisdom.author[lang]}
        </p>
      </div>

      {/* Cellular Biological Insight */}
      <p className="text-[11px] sm:text-xs text-[var(--text-muted)] leading-relaxed mt-2.5">
        {currentWisdom.insight[lang]}
      </p>

      {/* Daily Practical Tip Box */}
      <div className="mt-3 p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex items-start gap-2.5">
        <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
        <div className="text-[11px] text-[var(--text-main)]">
          <strong className="text-amber-800 dark:text-amber-300 mr-1 font-serif">
            {labels.tipHeader}
          </strong>
          <span>{currentWisdom.practicalTip[lang]}</span>
        </div>
      </div>

      {/* Bottom Footer: Related Salt Action */}
      {relatedSalt && onNavigateSalt && (
        <div className="mt-3 pt-2.5 border-t border-amber-500/20 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-amber-600" />
            <span className="text-[11px] font-medium text-[var(--text-muted)]">
              {lang === 'hi' ? 'संबद्ध धातु लवण:' : lang === 'pa' ? 'ਸੰਬੰਧਿਤ ਲੂਣ:' : 'Harmonizing Salt:'}
            </span>
            <span className="text-[11px] font-bold text-amber-800 dark:text-amber-300">
              {relatedSalt.latinName} ({relatedSalt.chemicalFormula})
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              playChime?.();
              onNavigateSalt(relatedSalt.id);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-bold shadow-xs transition-all cursor-pointer"
          >
            <BookOpen className="w-3 h-3" />
            <span>{labels.viewSalt}</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  );
};
