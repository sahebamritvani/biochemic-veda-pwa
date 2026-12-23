import React, { useState } from 'react';
import { BookOpen, FlaskConical, Layers, Sparkles } from 'lucide-react';
import { AssistantCaseFormPrefill, Language, VaultTab } from '../types';
import { stopTts } from '../utils/speechTts';
import { VaultStudyChapter01 } from './VaultStudyChapter01';
import { VaultStudyChapter02 } from './VaultStudyChapter02';
import { VaultStudyChapter03 } from './VaultStudyChapter03';
import { VaultStudyChapter04 } from './VaultStudyChapter04';

interface VaultStudyHubProps {
  lang: Language;
  onNavigateVault: (tab: VaultTab, saltId?: string) => void;
  onFillCaseForm?: (prefill: AssistantCaseFormPrefill) => void;
  playChime?: () => void;
}

export const VaultStudyHub: React.FC<VaultStudyHubProps> = ({
  lang,
  onNavigateVault,
  onFillCaseForm,
  playChime,
}) => {
  const [activeChapter, setActiveChapter] = useState<1 | 2 | 3 | 4>(1);

  const labels = {
    en: {
      ch1: 'Ch 01: Biochemic System',
      ch2: 'Ch 02: Potency & Dosage',
      ch3: 'Ch 03: All 12 Tissue Salts',
      ch4: 'Ch 04: Bio-Comb (BC 1–28)',
    },
    hi: {
      ch1: 'अध्याय 01: बायोकेमिक पद्धति',
      ch2: 'अध्याय 02: पोटेंसी व नियम',
      ch3: 'अध्याय 03: 12 ऊतक लवण',
      ch4: 'अध्याय 04: बायो-कॉम्ब (1–28)',
    },
    pa: {
      ch1: 'ਅਧਿਆਇ 01: ਬਾਇਓਕੈਮਿਕ ਪ੍ਰਣਾਲੀ',
      ch2: 'ਅਧਿਆਇ 02: ਪੋਟੈਂਸੀ ਤੇ ਨਿਯਮ',
      ch3: 'ਅਧਿਆਇ 03: 12 ਟਿਸ਼ੂ ਲੂਣ',
      ch4: 'ਅਧਿਆਇ 04: ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ',
    },
  }[lang];

  const handleSelectChapter = (chapter: 1 | 2 | 3 | 4) => {
    if (chapter === activeChapter) return;
    stopTts();
    playChime?.();
    setActiveChapter(chapter);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full space-y-4">
      {/* Chapter Switcher Navigation */}
      <nav
        aria-label="Study Chapters"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]"
      >
        <button
          type="button"
          onClick={() => handleSelectChapter(1)}
          aria-pressed={activeChapter === 1}
          className={`min-h-[44px] px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
            activeChapter === 1
              ? 'bg-[var(--accent-primary)] text-white shadow-sm'
              : 'bg-[var(--bg-card-sub)] text-[var(--text-main)] hover:border-amber-500 border border-transparent'
          }`}
        >
          <BookOpen className="w-4 h-4 shrink-0" />
          <span className="truncate">{labels.ch1}</span>
        </button>

        <button
          type="button"
          onClick={() => handleSelectChapter(2)}
          aria-pressed={activeChapter === 2}
          className={`min-h-[44px] px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
            activeChapter === 2
              ? 'bg-[var(--accent-primary)] text-white shadow-sm'
              : 'bg-[var(--bg-card-sub)] text-[var(--text-main)] hover:border-amber-500 border border-transparent'
          }`}
        >
          <FlaskConical className="w-4 h-4 shrink-0" />
          <span className="truncate">{labels.ch2}</span>
        </button>

        <button
          type="button"
          onClick={() => handleSelectChapter(3)}
          aria-pressed={activeChapter === 3}
          className={`min-h-[44px] px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
            activeChapter === 3
              ? 'bg-[var(--accent-primary)] text-white shadow-sm'
              : 'bg-[var(--bg-card-sub)] text-[var(--text-main)] hover:border-amber-500 border border-transparent'
          }`}
        >
          <Sparkles className="w-4 h-4 shrink-0" />
          <span className="truncate">{labels.ch3}</span>
        </button>

        <button
          type="button"
          onClick={() => handleSelectChapter(4)}
          aria-pressed={activeChapter === 4}
          className={`min-h-[44px] px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
            activeChapter === 4
              ? 'bg-[var(--accent-primary)] text-white shadow-sm'
              : 'bg-[var(--bg-card-sub)] text-[var(--text-main)] hover:border-amber-500 border border-transparent'
          }`}
        >
          <Layers className="w-4 h-4 shrink-0" />
          <span className="truncate">{labels.ch4}</span>
        </button>
      </nav>

      {activeChapter === 1 && (
        <VaultStudyChapter01
          lang={lang}
          onNavigateVault={onNavigateVault}
          onSelectChapter={handleSelectChapter}
          playChime={playChime}
        />
      )}

      {activeChapter === 2 && (
        <VaultStudyChapter02
          lang={lang}
          onSelectChapter={handleSelectChapter}
          onNavigateVault={onNavigateVault}
          playChime={playChime}
        />
      )}

      {activeChapter === 3 && (
        <VaultStudyChapter03
          lang={lang}
          onSelectChapter={handleSelectChapter}
          onNavigateVault={onNavigateVault}
          onFillCaseForm={onFillCaseForm}
          playChime={playChime}
        />
      )}

      {activeChapter === 4 && (
        <VaultStudyChapter04
          lang={lang}
          onSelectChapter={handleSelectChapter}
          onNavigateVault={onNavigateVault}
          onFillCaseForm={onFillCaseForm}
          playChime={playChime}
        />
      )}
    </div>
  );
};
