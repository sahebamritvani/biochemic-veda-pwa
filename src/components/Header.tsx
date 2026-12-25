import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Sun,
  BookOpen,
  Moon,
  Volume2,
  VolumeX,
  Menu,
  Settings,
  X,
  Globe,
  Type,
  Palette,
} from 'lucide-react';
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
  const [settingsOpen, setSettingsOpen] = useState(false);

  const labels = {
    hi: {
      appTitleLine1: 'जैव-चिकित्सा वेद',
      appTitleLine2: 'संदर्भ चार्ट पुस्तकालय',
      appName: 'जैव-चिकित्सा वेद • संदर्भ चार्ट पुस्तकालय',
      subtitle: 'द्वादश ऊतक लवण ग्रन्थालय',
      menu: 'मेनू खोलें',
      settings: 'सेटिंग्स',
      settingsTitle: 'उपयोगकर्ता सेटिंग्स',
      language: 'भाषा चुनें',
      theme: 'पठन थीम',
      fontSize: 'पठन अक्षर आकार',
      fontNormal: 'सामान्य',
      fontLarge: 'बड़े अक्षर (A+)',
      audio: 'मधुर ध्वनि (Chimes)',
      audioOn: 'चालू',
      audioOff: 'बंद',
      install: 'ऐप इंस्टॉल करें',
      close: 'बंद करें',
      white: 'शैक्षिकी श्वेत',
      pothi: 'प्राचीन पोथी',
      clinic: 'रात्री क्लीनिक',
    },
    pa: {
      appTitleLine1: 'ਜੈਵਿਕ ਚਿਕਿਤਸਾ ਵੇਦ',
      appTitleLine2: 'ਸੰਦਰਭ ਚਾਰਟ ਲਾਇਬ੍ਰੇਰੀ',
      appName: 'ਜੈਵਿਕ ਚਿਕਿਤਸਾ ਵੇਦ • ਸੰਦਰਭ ਚਾਰਟ ਲਾਇਬ੍ਰੇਰੀ',
      subtitle: 'ਬਾਰਾਂ ਜੈਵਿਕ ਲੂਣ ਗ੍ਰੰਥਾਲਿਆ',
      menu: 'ਮੇਨੂ ਖੋਲ੍ਹੋ',
      settings: 'ਸੈਟਿੰਗਾਂ',
      settingsTitle: 'ਵਰਤੋਂਕਾਰ ਸੈਟਿੰਗਾਂ',
      language: 'ਭਾਸ਼ਾ ਚੁਣੋ',
      theme: 'ਪੜ੍ਹਨ ਥੀਮ',
      fontSize: 'ਅੱਖਰਾਂ ਦਾ ਆਕਾਰ',
      fontNormal: 'ਆਮ',
      fontLarge: 'ਵੱਡੇ ਅੱਖਰ (A+)',
      audio: 'ਧੁਨੀ (Chimes)',
      audioOn: 'ਚਾਲੂ',
      audioOff: 'ਬੰਦ',
      install: 'ਐਪ ਇੰਸਟਾਲ ਕਰੋ',
      close: 'ਬੰਦ ਕਰੋ',
      white: 'ਅਕਾਦਮਿਕ ਚਿੱਟਾ',
      pothi: 'ਪੁਰਾਤਨ ਪੋਥੀ',
      clinic: 'ਰਾਤਰੀ ਕਲੀਨਿਕ',
    },
    en: {
      appTitleLine1: 'Biochemic Veda',
      appTitleLine2: 'Reference Chart Library',
      appName: 'Biochemic Veda • Reference Chart Library',
      subtitle: '12 Tissue Salts Reading Pothi',
      menu: 'Open Menu',
      settings: 'Settings',
      settingsTitle: 'User Settings',
      language: 'Language',
      theme: 'Reading Theme',
      fontSize: 'Reading Text Size',
      fontNormal: 'Normal',
      fontLarge: 'Large (A+)',
      audio: 'Chime Sound',
      audioOn: 'On',
      audioOff: 'Off',
      install: 'Install App',
      close: 'Close',
      white: 'Academic White',
      pothi: 'Pothi Folio',
      clinic: 'Night Clinic',
    },
  }[lang];

  const settingsModal =
    settingsOpen && typeof document !== 'undefined'
      ? createPortal(
          <div
            className="fixed inset-0 z-[100] bg-black/55 backdrop-blur-xs flex items-start justify-center pt-16 px-4 pb-6 overflow-y-auto"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSettingsOpen(false);
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={labels.settingsTitle}
              className="w-full max-w-sm rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-2xl p-4 sm:p-5 space-y-4"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between pb-2.5 border-b border-[var(--border-color)]">
                <div className="flex items-center gap-2">
                  <img
                    src="/images/biochemic-lotus-mortar-3d.png"
                    alt="Biochemic Veda"
                    className="w-8 h-8 rounded-full border border-amber-500/50 bg-transparent object-contain p-0.5 shrink-0"
                  />
                  <h2 className="text-sm sm:text-base font-bold font-serif text-[var(--text-main)]">
                    {labels.settingsTitle}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSettingsOpen(false)}
                  className="w-9 h-9 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                  aria-label={labels.close}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Global Language */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-main)]">
                  <Globe className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                  <span>{labels.language}</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]">
                  {(
                    [
                      { code: 'hi', label: 'हिन्दी' },
                      { code: 'pa', label: 'ਪੰਜਾਬੀ' },
                      { code: 'en', label: 'English' },
                    ] as Array<{ code: Language; label: string }>
                  ).map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => onLanguageChange(item.code)}
                      className={`min-h-[38px] rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        lang === item.code
                          ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-xs'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Theme Mode */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-main)]">
                  <Palette className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                  <span>{labels.theme}</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]">
                  <button
                    type="button"
                    onClick={() => onThemeChange('white')}
                    className={`min-h-[42px] px-1 rounded-lg text-[10.5px] font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-all ${
                      theme === 'white'
                        ? 'bg-white text-teal-800 shadow-xs ring-1 ring-teal-600/30'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                    <span className="truncate w-full text-center">{labels.white}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onThemeChange('pothi')}
                    className={`min-h-[42px] px-1 rounded-lg text-[10.5px] font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-all ${
                      theme === 'pothi'
                        ? 'bg-[#8B0000] text-amber-100 shadow-xs ring-1 ring-amber-400/40'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span className="truncate w-full text-center">{labels.pothi}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onThemeChange('clinic')}
                    className={`min-h-[42px] px-1 rounded-lg text-[10.5px] font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-all ${
                      theme === 'clinic'
                        ? 'bg-[#1E1E1E] text-emerald-400 shadow-xs ring-1 ring-emerald-500/40'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" />
                    <span className="truncate w-full text-center">{labels.clinic}</span>
                  </button>
                </div>
              </div>

              {/* Reading Text Size */}
              {onToggleSeniorMode && (
                <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-main)]">
                    <Type className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
                    <span>{labels.fontSize}</span>
                  </div>
                  <button
                    type="button"
                    onClick={onToggleSeniorMode}
                    aria-pressed={seniorMode}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                      seniorMode
                        ? 'bg-amber-600 text-white border-amber-600'
                        : 'bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-color)]'
                    }`}
                  >
                    {seniorMode ? labels.fontLarge : labels.fontNormal}
                  </button>
                </div>
              )}

              {/* Audio Chime Toggle */}
              <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]">
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-main)]">
                  {audioEnabled ? (
                    <Volume2 className="w-4 h-4 text-amber-600 shrink-0" />
                  ) : (
                    <VolumeX className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                  )}
                  <span>{labels.audio}</span>
                </div>
                <button
                  type="button"
                  onClick={onToggleAudio}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                    audioEnabled
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-[var(--bg-card)] text-[var(--text-muted)] border-[var(--border-color)]'
                  }`}
                >
                  {audioEnabled ? labels.audioOn : labels.audioOff}
                </button>
              </div>

              {/* PWA Install */}
              <div className="pt-1 flex items-center justify-between gap-2">
                <PWAInstallButton lang={lang} />
                <button
                  type="button"
                  onClick={() => setSettingsOpen(false)}
                  className="ml-auto px-4 py-2 rounded-xl bg-[var(--accent-primary)] text-white text-xs font-bold cursor-pointer"
                >
                  {labels.close}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      {/* FROZEN TOP NAVIGATION SUITE: Deep Forest Green Header with ONE centered golden "॥ सत्यनाम ॥" */}
      <div className="sticky top-0 z-40 w-full shadow-sm bg-[#064e3b]">
        {/* 1. TOP-MOST CENTER FREEZE BAR ACROSS THE ENTIRE APP — ONE CENTERED GOLDEN "॥ सत्यनाम ॥" */}
        <div
          role="banner"
          className="w-full bg-[#064e3b] border-b border-amber-400/35 shadow-xs pt-[env(safe-area-inset-top)]"
        >
          <div className="h-9 sm:h-10 flex items-center justify-center px-4">
            <span className="font-serif text-base sm:text-lg font-bold tracking-widest text-amber-300 select-none">
              ॥ सत्यनाम ॥
            </span>
          </div>
        </div>

        {/* 2. FROZEN APP EMBLEM, TITLE & LANGUAGE PILLS BAR */}
        <header className="w-full border-b border-amber-500/30 bg-[#064e3b] text-white transition-colors duration-300">
          <div className="max-w-4xl mx-auto px-2.5 sm:px-4 py-2.5 flex items-center justify-between gap-2">
            {/* Left Group: Menu + Emblem + Title */}
            <div className="flex items-center gap-2.5 min-w-0">
              {onOpenMenu && (
                <button
                  type="button"
                  onClick={onOpenMenu}
                  className="w-10 h-10 rounded-xl bg-emerald-900 border border-amber-400/40 text-amber-200 hover:border-amber-400 transition-colors cursor-pointer shrink-0 flex items-center justify-center"
                  aria-label={labels.menu}
                  title={labels.menu}
                >
                  <Menu className="w-5 h-5" />
                </button>
              )}

              <img
                src="/images/biochemic-lotus-mortar-3d.png"
                alt={labels.appName}
                className="w-11 h-11 rounded-full border border-amber-400/50 bg-emerald-900 object-contain shrink-0 shadow-xs"
              />

              <div className="min-w-0 flex flex-col justify-center">
                <h1 className="text-xs sm:text-sm md:text-base font-black font-serif tracking-wide text-amber-100 leading-tight">
                  {labels.appTitleLine1}
                </h1>
                <p className="text-[10px] sm:text-xs font-semibold text-amber-200/90 leading-tight flex items-center gap-1.5 flex-wrap">
                  <span>{labels.appTitleLine2}</span>
                  <span className="hidden md:inline text-amber-300/70">· {labels.subtitle}</span>
                </p>
              </div>
            </div>

            {/* Right Group: Language Pills (हिन्दी | ਪੰਜਾਬੀ | EN) + Settings */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="hidden sm:flex items-center gap-1 bg-emerald-900/90 border border-amber-400/35 p-1 rounded-xl">
                {(
                  [
                    { code: 'hi', label: 'हिन्दी' },
                    { code: 'pa', label: 'ਪੰਜਾਬੀ' },
                    { code: 'en', label: 'EN' },
                  ] as Array<{ code: Language; label: string }>
                ).map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => onLanguageChange(item.code)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      lang === item.code
                        ? 'bg-amber-500 text-emerald-950 shadow-xs'
                        : 'text-amber-200/80 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                className="min-h-[40px] px-2.5 sm:px-3 rounded-xl bg-emerald-900 border border-amber-400/40 text-amber-200 hover:border-amber-400 transition-colors cursor-pointer flex items-center gap-1.5"
                aria-label={labels.settingsTitle}
                title={labels.settingsTitle}
              >
                <Settings className="w-4 h-4 text-amber-300 shrink-0" />
                <span className="text-xs font-bold hidden sm:inline">{labels.settings}</span>
              </button>
            </div>
          </div>
        </header>
      </div>

      {settingsModal}
    </>
  );
};
