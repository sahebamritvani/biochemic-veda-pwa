import React from 'react';
import { Sun, BookOpen, Moon, Volume2, VolumeX, Sparkles, Menu } from 'lucide-react';
import { Language, ThemeMode } from '../types';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  lang: Language;
  onLanguageChange: (newLang: Language) => void;
  theme: ThemeMode;
  onThemeChange: (newTheme: ThemeMode) => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  seniorMode?: boolean;
  onToggleSeniorMode?: () => void;
  onOpenMenu?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onLanguageChange,
  theme,
  onThemeChange,
  audioEnabled,
  onToggleAudio,
  seniorMode = false,
  onToggleSeniorMode,
  onOpenMenu,
}) => {
  const sacredTitles: Record<Language, string> = {
    hi: '🌿 ।।जैव-चिकित्सा वेद।। 🌿',
    pa: '🌿 ।।ਜੈਵਿਕ ਚਿਕਿਤਸਾ ਵੇਦ।। 🌿',
    en: '🌿 ।।Biochemic Veda।। 🌿',
  };

  const themeTooltips: Record<ThemeMode, Record<Language, string>> = {
    white: {
      en: 'Academic White',
      hi: 'शैक्षिकी श्वेत',
      pa: 'ਅਕਾਦਮਿਕ ਚਿੱਟਾ',
    },
    pothi: {
      en: 'Pothi Folio',
      hi: 'प्राचीन पोथी',
      pa: 'ਪੁਰਾਤਨ ਪੋਥੀ',
    },
    clinic: {
      en: 'Night Clinic',
      hi: 'रात्री क्लीनिक',
      pa: 'ਰਾਤਰੀ ਕਲੀਨਿਕ',
    },
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b backdrop-blur-md transition-colors duration-300 bg-[var(--bg-card)]/95 border-[var(--border-color)] shadow-xs overflow-x-clip">
      <div className="max-w-4xl mx-auto px-2 sm:px-3 py-1.5 sm:py-2.5">
        {/* Top Control Bar: Menu, Language, Audio, PWA, Themes - Arranged smoothly for mobile screens */}
        <div className="flex items-center justify-between gap-1 sm:gap-2 mb-1 min-w-0">
          {/* Left Group: Hamburger Menu + Language Selector */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            {onOpenMenu && (
              <button
                type="button"
                onClick={onOpenMenu}
                className="p-1.5 rounded-full bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] hover:border-amber-500 transition-colors cursor-pointer shrink-0 flex items-center justify-center"
                aria-label={lang === 'hi' ? 'मेनू खोलें' : lang === 'pa' ? 'ਮੇਨੂ ਖੋਲ੍ਹੋ' : 'Open Menu'}
                title={lang === 'hi' ? 'मेनू खोलें' : lang === 'pa' ? 'ਮੇਨੂ ਖੋਲ੍ਹੋ' : 'Open Menu'}
              >
                <Menu className="w-4 h-4 text-amber-700 dark:text-amber-300" />
              </button>
            )}

            {/* Language Selector */}
            <div className="inline-flex items-center p-0.5 rounded-full bg-[var(--bg-card-sub)] border border-[var(--border-color)] shrink-0">
            <button
              onClick={() => onLanguageChange('hi')}
              className={`px-1.5 sm:px-2.5 py-0.5 text-[10px] sm:text-xs font-bold rounded-full transition-all cursor-pointer ${
                lang === 'hi'
                  ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-xs'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              हिन्दी
            </button>
            <button
              onClick={() => onLanguageChange('pa')}
              className={`px-1.5 sm:px-2.5 py-0.5 text-[10.5px] sm:text-xs font-bold rounded-full transition-all cursor-pointer ${
                lang === 'pa'
                  ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-xs'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              ਪੰਜਾਬੀ
            </button>
            <button
              onClick={() => onLanguageChange('en')}
              className={`px-1.5 sm:px-2.5 py-0.5 text-[10.5px] sm:text-xs font-bold rounded-full transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-xs'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              EN
            </button>
            </div>
          </div>

          {/* Right Tools: PWA Button + Senior A+ + Audio + Theme Modes */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <PWAInstallButton lang={lang} />

            {onToggleSeniorMode && (
              <button
                type="button"
                onClick={onToggleSeniorMode}
                className={`px-1.5 py-1 rounded-full text-[10px] sm:text-xs font-extrabold border transition-colors cursor-pointer shrink-0 ${
                  seniorMode
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-[var(--bg-card-sub)] text-[var(--text-muted)] border-[var(--border-color)] hover:text-[var(--text-main)]'
                }`}
                title={lang === 'hi' ? 'बड़े अक्षर (वरिष्ठ मोड)' : lang === 'pa' ? 'ਵੱਡੇ ਅੱਖਰ (ਬਜ਼ੁਰਗ ਮੋਡ)' : 'Senior Large Font Mode'}
                aria-label="Toggle Senior Large Font Mode"
                aria-pressed={seniorMode}
              >
                A+
              </button>
            )}

            {/* Audio chime toggle */}
            <button
              onClick={onToggleAudio}
              className="p-1 sm:p-1.5 rounded-full text-[var(--text-muted)] hover:text-[var(--text-main)] bg-[var(--bg-card-sub)] border border-[var(--border-color)] transition-colors cursor-pointer shrink-0"
              title={audioEnabled ? 'Mute Chimes' : 'Unmute Chimes'}
              aria-label="Toggle Audio"
            >
              {audioEnabled ? (
                <Volume2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-600" />
              ) : (
                <VolumeX className="w-3 h-3 sm:w-3.5 sm:h-3.5 opacity-60" />
              )}
            </button>

            {/* Triple Theme Switcher */}
            <div className="inline-flex items-center p-0.5 rounded-full bg-[var(--bg-card-sub)] border border-[var(--border-color)] shrink-0">
              <button
                onClick={() => onThemeChange('white')}
                className={`p-1 sm:p-1.5 rounded-full transition-all cursor-pointer ${
                  theme === 'white'
                    ? 'bg-white text-teal-800 shadow-xs ring-1 ring-teal-600/30'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
                title={themeTooltips.white[lang]}
                aria-label="Academic White"
              >
                <Sun className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </button>
              <button
                onClick={() => onThemeChange('pothi')}
                className={`p-1 sm:p-1.5 rounded-full transition-all cursor-pointer ${
                  theme === 'pothi'
                    ? 'bg-[#8B0000] text-amber-100 shadow-xs ring-1 ring-amber-400/40'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
                title={themeTooltips.pothi[lang]}
                aria-label="Pothi Folio Mode"
              >
                <BookOpen className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </button>
              <button
                onClick={() => onThemeChange('clinic')}
                className={`p-1 sm:p-1.5 rounded-full transition-all cursor-pointer ${
                  theme === 'clinic'
                    ? 'bg-[#1E1E1E] text-emerald-400 shadow-xs ring-1 ring-emerald-500/40'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
                title={themeTooltips.clinic[lang]}
                aria-label="Low-Light Clinic Mode"
              >
                <Moon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Sacred Header Title (Mandatory exact specifications) */}
        <div className="text-center py-1 select-none">
          <h1 className="text-base sm:text-xl font-black tracking-wider transition-all duration-300 drop-shadow-xs font-serif metallic-gold-text">
            {sacredTitles[lang]}
          </h1>
          <p className="text-[10px] sm:text-xs font-medium text-[var(--text-muted)] tracking-widest uppercase flex items-center justify-center gap-1.5 mt-0.5">
            <Sparkles className="w-2.5 h-2.5 text-amber-500" />
            <span>
              {lang === 'hi'
                ? 'द्वादश ऊतक लवण चिकित्सा व त्वरित लक्षण संकेतक'
                : lang === 'pa'
                ? 'ਬਾਰਾਂ ਜੈਵਿਕ ਲੂਣ ਚਿਕਿਤਸਾ ਅਤੇ ਲੱਛਣ ਸੰਕੇਤਕ'
                : 'Schussler 12 Biochemic Salts & Clinical Repertory'}
            </span>
            <Sparkles className="w-2.5 h-2.5 text-amber-500" />
          </p>
        </div>
      </div>
    </header>
  );
};
