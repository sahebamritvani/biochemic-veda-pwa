import React, { useState, useEffect, useRef } from 'react';
import { Timer, Play, RotateCcw, Check, Coffee, BookmarkPlus } from 'lucide-react';
import { Language, PatientNotebookEntry } from '../types';
import { TISSUE_SALTS } from '../data/saltsData';
import { loadSecureNotebook, saveSecureNotebook } from '../utils/crypto';
import {
  formatDosageForLang,
  formatFrequencyForLang,
  formatSaltLabel,
  resolvePatientDemographics,
} from '../utils/caseRecordFormatting';

interface SmartDosageTimerProps {
  lang: Language;
  playChime?: () => void;
  onLogged?: () => void;
}

export const SmartDosageTimer: React.FC<SmartDosageTimerProps> = ({
  lang,
  playChime,
  onLogged,
}) => {
  const [selectedSaltId, setSelectedSaltId] = useState('ferr-phos');
  const [phase, setPhase] = useState<'idle' | 'dissolve' | 'spacing' | 'done'>('idle');
  const [secondsLeft, setSecondsLeft] = useState(45);
  const [loggedNotice, setLoggedNotice] = useState(false);
  const timerRef = useRef<number | null>(null);

  const stopTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    return () => stopTimer();
  }, []);

  const startPhase = (nextPhase: 'dissolve' | 'spacing', durationSeconds: number) => {
    stopTimer();
    setPhase(nextPhase);
    setSecondsLeft(durationSeconds);
    playChime?.();
    timerRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          stopTimer();
          playChime?.();
          setPhase(nextPhase === 'dissolve' ? 'done' : 'idle');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleReset = () => {
    stopTimer();
    setPhase('idle');
    setSecondsLeft(45);
  };

  const handleOneTapLog = async () => {
    try {
      const salt = TISSUE_SALTS.find((s) => s.id === selectedSaltId);
      const dailyFallback =
        lang === 'hi' ? 'दैनिक खुराक लॉग' : lang === 'pa' ? 'ਰੋਜ਼ਾਨਾ ਖੁਰਾਕ ਲੌਗ' : 'Daily Dose Log';
      const { patientName, age, gender, prakriti } = resolvePatientDemographics(
        lang,
        undefined,
        dailyFallback
      );
      const saltLabel = salt ? formatSaltLabel(salt.id, lang) : selectedSaltId;
      const complaintPrefix =
        lang === 'hi'
          ? 'स्मार्ट टाइमर खुराक'
          : lang === 'pa'
          ? 'ਸਮਾਰਟ ਟਾਈਮਰ ਖੁਰਾਕ'
          : 'Smart Timer Dose';
      const noteText =
        lang === 'hi'
          ? '४५ सेकंड में पूर्णतः घोला गया'
          : lang === 'pa'
          ? '45 ਸਕਿੰਟਾਂ ਵਿੱਚ ਪੂਰੀ ਤਰ੍ਹਾਂ ਘੋਲਿਆ ਗਿਆ'
          : '45s dissolve completed';
      const followUp =
        lang === 'hi'
          ? `स्मार्ट खुराक टाइमर द्वारा दर्ज समय: ${new Date().toLocaleTimeString('hi-IN')}`
          : lang === 'pa'
          ? `ਸਮਾਰਟ ਖੁਰਾਕ ਟਾਈਮਰ ਰਾਹੀਂ ਦਰਜ ਸਮਾਂ: ${new Date().toLocaleTimeString('pa-IN')}`
          : `Logged via Smart Dosage Timer at ${new Date().toLocaleTimeString()}`;

      const entry: PatientNotebookEntry = {
        id: 'dose_' + Date.now(),
        patientName,
        age,
        gender,
        primaryComplaint: `${complaintPrefix}: ${saltLabel}`,
        saltId: selectedSaltId,
        potency: '6X',
        frequency: formatFrequencyForLang('Logged dose', lang),
        dosageInstructions: formatDosageForLang(
          'Dissolved sublingually (45s timer); 15 min spacing from food/tea/coffee.',
          lang
        ),
        followUpNotes: followUp,
        consultationDate: new Date().toLocaleDateString(
          lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US',
          { year: 'numeric', month: 'short', day: 'numeric' }
        ),
        updatedAt: new Date().toISOString(),
        prakriti,
        doseLogs: [{ timestamp: new Date().toISOString(), note: noteText }],
      };
      const existing = (await loadSecureNotebook()) || [];
      await saveSecureNotebook([entry, ...existing]);
      setLoggedNotice(true);
      playChime?.();
      onLogged?.();
      setTimeout(() => setLoggedNotice(false), 3000);
    } catch {
      // ignore storage errors
    }
  };

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const t = {
    en: {
      heading: 'Smart Dosage & Spacing Timer',
      sub: '45-sec sublingual dissolve with 528 Hz chime + 15-min food/tea/coffee gap',
      startDissolve: 'Start 45s Dissolve',
      startSpacing: '15m Food/Tea Gap',
      reset: 'Reset',
      logBtn: '1-Tap Log Dose',
      logged: 'Logged!',
      dissolveLabel: 'Let tablets dissolve slowly under the tongue...',
      spacingLabel: 'Wait before tea, coffee, mint, or meals...',
      doneLabel: 'Dissolve complete! Now wait 15 min before food or tea.',
    },
    hi: {
      heading: 'स्मार्ट खुराक एवं अंतराल टाइमर',
      sub: '४५ सेकंड जीभ के नीचे घोलने का टाइमर (528 Hz घंटी) + १५ मिनट भोजन/चाय अंतराल',
      startDissolve: '४५ से. घोलें',
      startSpacing: '१५ मि. अंतराल',
      reset: 'रीसेट',
      logBtn: '१-टैप लॉग करें',
      logged: 'दर्ज हुआ!',
      dissolveLabel: 'गोलियों को जीभ के नीचे धीरे-धीरे घुलने दें...',
      spacingLabel: 'चाय, कॉफी, पुदीना या भोजन से पूर्व प्रतीक्षा करें...',
      doneLabel: 'खुराक पूरी हुई! अब १५ मिनट भोजन/चाय न लें।',
    },
    pa: {
      heading: 'ਸਮਾਰਟ ਖੁਰਾਕ ਤੇ ਵਕਫਾ ਟਾਈਮਰ',
      sub: '45 ਸਕਿੰਟ ਜੀਭ ਹੇਠ ਘੋਲਣ ਦਾ ਟਾਈਮਰ + 15 ਮਿੰਟ ਚਾਹ/ਖਾਣਾ ਵਕਫਾ',
      startDissolve: '45 ਸਕਿੰਟ ਘੋਲੋ',
      startSpacing: '15 ਮਿ. ਵਕਫਾ',
      reset: 'ਰੀਸੈੱਟ',
      logBtn: '1-ਟੈਪ ਲੌਗ',
      logged: 'ਦਰਜ ਹੋਇਆ!',
      dissolveLabel: 'ਗੋਲੀਆਂ ਨੂੰ ਜੀਭ ਹੇਠ ਹੌਲੀ-ਹੌਲੀ ਘੁਲਣ ਦਿਓ...',
      spacingLabel: 'ਚਾਹ, ਕੌਫੀ ਜਾਂ ਖਾਣੇ ਤੋਂ ਪਹਿਲਾਂ ਉਡੀਕ ਕਰੋ...',
      doneLabel: 'ਪੂਰਾ ਹੋਇਆ! ਹੁਣ 15 ਮਿੰਟ ਖਾਣਾ/ਚਾਹ ਨਾ ਲਓ।',
    },
  }[lang];

  return (
    <section
      aria-label={t.heading}
      className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-4 space-y-3 mb-4 no-print"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm sm:text-base font-bold font-serif text-[var(--text-main)] flex items-center gap-2">
            <Timer className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
            <span>{t.heading}</span>
          </h3>
          <p className="text-[11px] text-[var(--text-muted)] mt-0.5">{t.sub}</p>
        </div>
        <div className="text-xl sm:text-2xl font-mono font-bold tabular-nums text-amber-800 dark:text-amber-300 shrink-0">
          {formatTime(secondsLeft)}
        </div>
      </div>

      {phase !== 'idle' && (
        <p className="text-xs font-medium text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 rounded-xl px-3 py-2">
          {phase === 'dissolve' ? t.dissolveLabel : phase === 'spacing' ? t.spacingLabel : t.doneLabel}
        </p>
      )}

      <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
        <select
          value={selectedSaltId}
          onChange={(e) => setSelectedSaltId(e.target.value)}
          aria-label="Select salt for dose timer"
          className="min-h-[42px] px-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs text-[var(--text-main)] flex-1"
        >
          {TISSUE_SALTS.map((s) => (
            <option key={s.id} value={s.id}>
              #{s.number} {s.latinName}
            </option>
          ))}
        </select>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => startPhase('dissolve', 45)}
            className="min-h-[42px] px-3 rounded-xl bg-[var(--accent-primary)] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{t.startDissolve}</span>
          </button>
          <button
            type="button"
            onClick={() => startPhase('spacing', 15 * 60)}
            className="min-h-[42px] px-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Coffee className="w-3.5 h-3.5 text-amber-700" />
            <span>{t.startSpacing}</span>
          </button>
          {phase !== 'idle' && (
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[42px] px-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-muted)] text-xs flex items-center cursor-pointer"
              aria-label={t.reset}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={handleOneTapLog}
            className={`min-h-[42px] px-3 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
              loggedNotice
                ? 'bg-emerald-700 text-white'
                : 'bg-amber-500/15 text-amber-900 dark:text-amber-200 border border-amber-500/30'
            }`}
          >
            {loggedNotice ? <Check className="w-3.5 h-3.5" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
            <span>{loggedNotice ? t.logged : t.logBtn}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
