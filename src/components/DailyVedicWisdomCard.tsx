import React, { useState, useEffect } from 'react';
import { Sparkles, RefreshCw, BookOpen, Quote, ChevronRight, Lightbulb, Compass } from 'lucide-react';
import { Language, VedicWisdom } from '../types';
import { getDailyWisdom, VEDIC_WISDOM_LIST } from '../data/wisdomData';
import { TISSUE_SALTS } from '../data/saltsData';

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
  const [currentWisdom, setCurrentWisdom] = useState<VedicWisdom>(VEDIC_WISDOM_LIST[0]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRotating, setIsRotating] = useState(false);

  useEffect(() => {
    const { wisdom, index } = getDailyWisdom();
    setCurrentWisdom(wisdom);
    setCurrentIndex(index);
  }, []);

  const handleNextWisdom = () => {
    setIsRotating(true);
    playChime?.();
    const nextIdx = (currentIndex + 1) % VEDIC_WISDOM_LIST.length;
    setTimeout(() => {
      setCurrentIndex(nextIdx);
      setCurrentWisdom(VEDIC_WISDOM_LIST[nextIdx]);
      try {
        localStorage.setItem('biochem_wisdom_index', String(nextIdx));
      } catch {
        // ignore
      }
      setIsRotating(false);
    }, 200);
  };

  const relatedSalt = currentWisdom.relatedSaltId
    ? TISSUE_SALTS.find((s) => s.id === currentWisdom.relatedSaltId)
    : null;

  const labels = {
    en: {
      badge: 'Daily Vedic Wisdom',
      sub: 'Cellular Philosophy & Living Heritage',
      authorPrefix: 'Source:',
      tipHeader: 'Daily Practical Guideline:',
      viewSalt: 'Explore Related Salt',
      rotateBtn: 'Next Pearl',
    },
    hi: {
      badge: 'दैनिक वैदिक अमृत विचार',
      sub: 'कोशिकीय दर्शन एवं आरोग्य सूक्ति',
      authorPrefix: 'स्रोत:',
      tipHeader: 'आज का व्यावहारिक सूत्र:',
      viewSalt: 'संबद्ध लवण देखें',
      rotateBtn: 'अगला विचार',
    },
    pa: {
      badge: 'ਰੋਜ਼ਾਨਾ ਵੈਦਿਕ ਵਿਚਾਰ',
      sub: 'ਕੋਸ਼ਿਕਾ ਦਰਸ਼ਨ ਅਤੇ ਅਰੋਗਤਾ ਸੂਤਰ',
      authorPrefix: 'ਸਰੋਤ:',
      tipHeader: 'ਅੱਜ ਦਾ ਅਮਲੀ ਸੂਤਰ:',
      viewSalt: 'ਸੰਬੰਧਿਤ ਲੂਣ ਵੇਖੋ',
      rotateBtn: 'ਅਗਲਾ ਵਿਚਾਰ',
    },
  }[lang];

  return (
    <div className="w-full relative rounded-2xl sm:rounded-3xl p-4 sm:p-5 overflow-hidden transition-all duration-300 bg-gradient-to-br from-amber-500/10 via-[var(--bg-card)] to-amber-700/10 border-2 border-amber-500/30 shadow-md">
      {/* Ambient sacred top glow */}
      <div className="absolute top-0 right-0 -mr-8 -mt-8 w-28 h-28 bg-amber-400/15 rounded-full blur-2xl pointer-events-none" />

      {/* Top Header Row */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-500 text-white flex items-center justify-center shadow-xs">
            <Sparkles className="w-4 h-4 text-amber-100 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs sm:text-sm font-black font-serif tracking-wide text-amber-900 dark:text-amber-200">
                {labels.badge}
              </span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-300 font-mono font-bold">
                #{currentIndex + 1}/{VEDIC_WISDOM_LIST.length}
              </span>
            </div>
            <p className="text-[10px] text-[var(--text-muted)] tracking-wider">
              {labels.sub}
            </p>
          </div>
        </div>

        {/* Rotate / Next Quote Button */}
        <button
          onClick={handleNextWisdom}
          className="p-1.5 sm:px-2.5 sm:py-1 rounded-xl bg-[var(--bg-card-sub)] border border-amber-500/30 text-[var(--text-main)] hover:border-amber-500 text-[11px] font-bold flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 shadow-xs"
          title={labels.rotateBtn}
        >
          <RefreshCw className={`w-3 h-3 text-amber-600 ${isRotating ? 'animate-spin' : ''}`} />
          <span className="hidden sm:inline text-xs">{labels.rotateBtn}</span>
        </button>
      </div>

      {/* Sanskrit Mantra / Sacred Heading */}
      <div className="my-2.5 p-2.5 sm:p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center">
        <p className="text-sm sm:text-base font-bold font-serif text-amber-900 dark:text-amber-200 tracking-wide drop-shadow-xs">
          ॥ {currentWisdom.sanskritMantra} ॥
        </p>
      </div>

      {/* Main Principle Quote */}
      <div className="relative pl-3.5 border-l-2 border-amber-600 my-3">
        <Quote className="w-4 h-4 text-amber-600/40 absolute -left-2 -top-2 bg-[var(--bg-card)]" />
        <blockquote className="text-xs sm:text-sm font-medium text-[var(--text-main)] italic leading-relaxed">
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
