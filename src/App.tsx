/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback, useEffect, useRef, Suspense } from 'react';
import {
  BookOpen,
  Compass,
  Trophy,
  ShieldCheck,
  HelpCircle,
  BookA,
  User,
  Layers,
  Eye,
  Menu,
  X,
  Sparkles,
  Loader2,
  ClipboardList,
} from 'lucide-react';
import { AssistantNotebookPrefill, Language, ThemeMode, VaultTab } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { OfflineIndicator } from './components/OfflineIndicator';
import { FirstLaunchDisclaimer } from './components/FirstLaunchDisclaimer';
import { ScrollToTopButton } from './components/ScrollToTopButton';

const BiochemicAssistant = React.lazy(() =>
  import('./components/BiochemicAssistant').then((m) => ({
    default: m.BiochemicAssistant,
  }))
);

const VaultPothi = React.lazy(() =>
  import('./components/VaultPothi').then((m) => ({ default: m.VaultPothi }))
);
const VaultRepertory = React.lazy(() =>
  import('./components/VaultRepertory').then((m) => ({ default: m.VaultRepertory }))
);
const VaultBioCombinations = React.lazy(() =>
  import('./components/VaultBioCombinations').then((m) => ({
    default: m.VaultBioCombinations,
  }))
);
const VaultFacialDiagnosis = React.lazy(() =>
  import('./components/VaultFacialDiagnosis').then((m) => ({
    default: m.VaultFacialDiagnosis,
  }))
);
const VaultQuiz = React.lazy(() =>
  import('./components/VaultQuiz').then((m) => ({ default: m.VaultQuiz }))
);
const VaultNotebook = React.lazy(() =>
  import('./components/VaultNotebook').then((m) => ({ default: m.VaultNotebook }))
);
const VaultProfile = React.lazy(() =>
  import('./components/VaultProfile').then((m) => ({ default: m.VaultProfile }))
);
const FamilyProfileManager = React.lazy(() =>
  import('./components/FamilyProfileManager').then((m) => ({
    default: m.FamilyProfileManager,
  }))
);
const SmartDosageTimer = React.lazy(() =>
  import('./components/SmartDosageTimer').then((m) => ({
    default: m.SmartDosageTimer,
  }))
);
const VaultFAQ = React.lazy(() =>
  import('./components/VaultFAQ').then((m) => ({ default: m.VaultFAQ }))
);
const VaultGlossary = React.lazy(() =>
  import('./components/VaultGlossary').then((m) => ({ default: m.VaultGlossary }))
);
const VaultAmritvani = React.lazy(() =>
  import('./components/VaultAmritvani').then((m) => ({ default: m.VaultAmritvani }))
);
const VaultCaseForm = React.lazy(() =>
  import('./components/VaultCaseForm').then((m) => ({ default: m.VaultCaseForm }))
);
const VaultAdmin = React.lazy(() => import('./components/VaultAdmin'));

const APP_VERSION_LABEL = 'v1.0.0';

export default function App() {
  // Multilingual State (Hindi, Punjabi, English)
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('biochem_veda_lang');
      if (saved === 'hi' || saved === 'pa' || saved === 'en') return saved;
    } catch {
      // ignore
    }
    return 'hi'; // High-vibration Vedic default
  });

  // Triple Theme Scheme (Academic White, Complete Pothi, Low-Light Clinic)
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('biochem_veda_theme');
      if (saved === 'white' || saved === 'pothi' || saved === 'clinic') return saved;
    } catch {
      // ignore
    }
    return 'pothi'; // Sacred ancient parchment default
  });

  // Active Vault Chamber Tab & Side Menu Drawer
  const [activeTab, setActiveTab] = useState<VaultTab>('pothi');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerSide, setDrawerSide] = useState<'left' | 'right'>('left');
  const [preselectedSaltId, setPreselectedSaltId] = useState<string | undefined>();
  const [assistantPrefill, setAssistantPrefill] = useState<AssistantNotebookPrefill | null>(null);
  const [assistantExternalPrompt, setAssistantExternalPrompt] = useState<{
    text: string;
    timestamp: number;
  } | null>(null);

  // Concealed Admin Injector Modal (only triggered by 7 rapid taps in 3s on drawer v1.0.0)
  const [adminOpen, setAdminOpen] = useState(false);
  const [overridesVersion, setOverridesVersion] = useState(0);
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const versionTapTimesRef = useRef<number[]>([]);

  useEffect(() => {
    document.body.classList.remove('theme-white', 'theme-pothi', 'theme-clinic');
    document.body.classList.add(`theme-${theme}`);
  }, [theme]);

  // Web Audio Synth Bell for Sacred Harmonic Chimes (Zero external deps)
  const [audioEnabled, setAudioEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem('biochem_veda_audio') !== 'false';
    } catch {
      return true;
    }
  });

  // Senior Mode (Large Font Scaling)
  const [seniorMode, setSeniorMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('biochem_veda_senior_mode') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('senior-mode', seniorMode);
  }, [seniorMode]);

  const handleToggleSeniorMode = () => {
    setSeniorMode((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('biochem_veda_senior_mode', String(next));
      } catch {
        // ignore
      }
      return next;
    });
    playChime();
  };

  // Save language and theme to local storage
  const handleLanguageChange = (newLang: Language) => {
    setLang(newLang);
    try {
      localStorage.setItem('biochem_veda_lang', newLang);
    } catch {
      // ignore
    }
    playChime();
  };

  const handleThemeChange = (newTheme: ThemeMode) => {
    setTheme(newTheme);
    try {
      localStorage.setItem('biochem_veda_theme', newTheme);
    } catch {
      // ignore
    }
    playChime();
  };

  const handleToggleAudio = () => {
    setAudioEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('biochem_veda_audio', String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  // Pure Web Audio API 528Hz Solfeggio / Vedic Chime Generator
  const playChime = useCallback(() => {
    if (!audioEnabled) return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(528, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.35);

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.55);
    } catch {
      // AudioContext may be restricted by autoplay policy before user gesture
    }
  }, [audioEnabled]);

  const navigateVault = (tab: VaultTab, saltId?: string) => {
    setActiveTab(tab);
    setDrawerOpen(false);
    if (saltId) {
      setPreselectedSaltId(saltId);
    }
    playChime();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveFromAssistant = (prefill: AssistantNotebookPrefill) => {
    setAssistantPrefill(prefill);
    setPreselectedSaltId(prefill.saltId);
    setActiveTab('notebook');
    playChime();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Single strictly-concealed admin trigger: 7 rapid taps within 3s on drawer v1.0.0
  const handleVersionTap = () => {
    const now = Date.now();
    const recent = versionTapTimesRef.current.filter((t) => now - t <= 3000);
    recent.push(now);
    versionTapTimesRef.current = recent;
    if (recent.length >= 7) {
      versionTapTimesRef.current = [];
      setDrawerOpen(false);
      setAdminOpen(true);
    }
  };

  const tabLabels = {
    en: {
      pothiGroup: 'Pothi & BC',
      finderGroup: 'Finder',
      amritvani: 'Amritvani',
      notebook: 'Journal',
      more: 'More',
      pothi: '12 Salts',
      biocombinations: 'Bio-Comb 28',
      repertory: 'Repertory',
      facial: 'Facial & Photo',
      profile: 'Prakriti Profile',
      quiz: 'Clinical Quiz',
      glossary: 'Glossary',
      faq: 'FAQ',
      caseform: 'Case Record Form',
      moreHeading: 'Biochemic Veda Menu',
    },
    hi: {
      pothiGroup: 'पोथी व BC',
      finderGroup: 'खोजक',
      amritvani: 'अमृतवाणी',
      notebook: 'दैनिकी',
      more: 'अन्य',
      pothi: '12 लवण',
      biocombinations: 'बायो-28',
      repertory: 'संकेतक',
      facial: 'मुखाकृति व फोटो',
      profile: 'प्रकृति प्रोफाइल',
      quiz: 'क्लिनिकल क्विज़',
      glossary: 'शब्दावली',
      faq: 'सामान्य प्रश्न',
      caseform: 'रोगी केस प्रपत्र',
      moreHeading: 'अन्य स्वास्थ्य अनुभाग',
    },
    pa: {
      pothiGroup: 'ਪੋਥੀ ਤੇ BC',
      finderGroup: 'ਖੋਜਕ',
      amritvani: 'ਅੰਮ੍ਰਿਤਵਾਣੀ',
      notebook: 'ਡਾਇਰੀ',
      more: 'ਹੋਰ',
      pothi: '12 ਲੂਣ',
      biocombinations: 'ਬਾਇਓ-28',
      repertory: 'ਸੰਕੇਤਕ',
      facial: 'ਮੁਖਾਕ੍ਰਿਤੀ ਤੇ ਫੋਟੋ',
      profile: 'ਪ੍ਰਕ੍ਰਿਤੀ ਪ੍ਰੋਫਾਈਲ',
      quiz: 'ਕਵਿਜ਼',
      glossary: 'ਸ਼ਬਦਾਵਲੀ',
      faq: 'ਸਵਾਲ-ਜਵਾਬ',
      caseform: 'ਕੇਸ ਰਿਕਾਰਡ ਫਾਰਮ',
      moreHeading: 'ਹੋਰ ਸਿਹਤ ਭਾਗ',
    },
  }[lang];

  const isPothiGroup = activeTab === 'pothi' || activeTab === 'biocombinations';
  const isFinderGroup = activeTab === 'repertory' || activeTab === 'facial';
  const isMoreGroup =
    activeTab === 'caseform' ||
    activeTab === 'profile' ||
    activeTab === 'quiz' ||
    activeTab === 'glossary' ||
    activeTab === 'faq';

  const drawerItems: Array<{
    id: VaultTab;
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'caseform', label: tabLabels.caseform, Icon: ClipboardList },
    { id: 'profile', label: tabLabels.profile, Icon: User },
    { id: 'quiz', label: tabLabels.quiz, Icon: Trophy },
    { id: 'glossary', label: tabLabels.glossary, Icon: BookA },
    { id: 'faq', label: tabLabels.faq, Icon: HelpCircle },
  ];

  const sectionLoader = (
    <div className="py-16 flex items-center justify-center text-[var(--text-muted)]">
      <Loader2 className="w-6 h-6 animate-spin text-amber-600" />
    </div>
  );

  return (
    <div
      className={`theme-${theme} min-h-screen overflow-x-clip bg-[var(--bg-main)] text-[var(--text-main)] flex flex-col font-sans transition-colors duration-300`}
    >
      {/* First-Launch Educational Wellness Disclaimer */}
      <FirstLaunchDisclaimer lang={lang} />

      {/* Offline Status Toast */}
      <OfflineIndicator lang={lang} />

      {/* Dynamic Sacred Header with Language, Theme & PWA */}
      <Header
        lang={lang}
        onLanguageChange={handleLanguageChange}
        theme={theme}
        onThemeChange={handleThemeChange}
        audioEnabled={audioEnabled}
        onToggleAudio={handleToggleAudio}
        seniorMode={seniorMode}
        onToggleSeniorMode={handleToggleSeniorMode}
        onOpenMenu={() => {
          playChime();
          setDrawerSide('left');
          setDrawerOpen((prev) => (prev && drawerSide === 'left' ? false : true));
        }}
      />

      {/* Main Container Stage */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-2.5 sm:px-4 pt-3 pb-28 sm:pb-24">
        {/* Clean Contextual Sub-Bar for Grouped Tabs */}
        {isPothiGroup && (
          <div className="mb-3 grid grid-cols-2 gap-1 p-1 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]">
            <button
              type="button"
              onClick={() => navigateVault('pothi')}
              className={`min-h-[42px] px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                activeTab === 'pothi'
                  ? 'bg-[var(--accent-primary)] text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap">{tabLabels.pothi}</span>
            </button>
            <button
              type="button"
              onClick={() => navigateVault('biocombinations')}
              className={`min-h-[42px] px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                activeTab === 'biocombinations'
                  ? 'bg-[var(--accent-primary)] text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <Layers className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap">{tabLabels.biocombinations}</span>
            </button>
          </div>
        )}

        {isFinderGroup && (
          <div className="mb-3 grid grid-cols-2 gap-1 p-1 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]">
            <button
              type="button"
              onClick={() => navigateVault('repertory')}
              className={`min-h-[42px] px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                activeTab === 'repertory'
                  ? 'bg-[var(--accent-primary)] text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <Compass className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap">{tabLabels.repertory}</span>
            </button>
            <button
              type="button"
              onClick={() => navigateVault('facial')}
              className={`min-h-[42px] px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                activeTab === 'facial'
                  ? 'bg-[var(--accent-primary)] text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <Eye className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap">{tabLabels.facial}</span>
            </button>
          </div>
        )}

        {/* Render Active Vault Chamber (Lazy Loaded) */}
        <Suspense fallback={sectionLoader}>
          {activeTab === 'pothi' && (
            <VaultPothi
              key={`pothi-${overridesVersion}`}
              lang={lang}
              onNavigateVault={navigateVault}
              playChime={playChime}
            />
          )}

          {activeTab === 'repertory' && (
            <VaultRepertory
              key={`repertory-${overridesVersion}`}
              lang={lang}
              onNavigateVault={navigateVault}
              playChime={playChime}
            />
          )}

          {activeTab === 'biocombinations' && (
            <VaultBioCombinations
              key={`bc-${overridesVersion}`}
              lang={lang}
              onNavigateVault={navigateVault}
              playChime={playChime}
            />
          )}

          {activeTab === 'facial' && (
            <VaultFacialDiagnosis
              key={`facial-${overridesVersion}`}
              lang={lang}
              onNavigateVault={navigateVault}
              onOpenAssistantWithContext={(text) =>
                setAssistantExternalPrompt({ text, timestamp: Date.now() })
              }
              playChime={playChime}
            />
          )}

          {activeTab === 'amritvani' && (
            <VaultAmritvani lang={lang} playChime={playChime} />
          )}

          {activeTab === 'notebook' && (
            <>
              <SmartDosageTimer lang={lang} playChime={playChime} />
              <VaultNotebook
                lang={lang}
                preselectedSaltId={preselectedSaltId}
                assistantPrefill={assistantPrefill}
                playChime={playChime}
                onOpenCaseForm={(caseId) => {
                  setSelectedCaseId(caseId || null);
                  navigateVault('caseform');
                }}
              />
            </>
          )}

          {activeTab === 'caseform' && (
            <VaultCaseForm
              key={`caseform-${selectedCaseId || 'fresh'}-${overridesVersion}`}
              lang={lang}
              onNavigateVault={navigateVault}
              playChime={playChime}
              initialCaseId={selectedCaseId}
            />
          )}

          {activeTab === 'profile' && (
            <>
              <FamilyProfileManager
                lang={lang}
                onNavigateVault={navigateVault}
                playChime={playChime}
              />
              <VaultProfile
                lang={lang}
                onNavigateVault={navigateVault}
                playChime={playChime}
              />
            </>
          )}

          {activeTab === 'quiz' && <VaultQuiz lang={lang} playChime={playChime} />}

          {activeTab === 'glossary' && (
            <VaultGlossary
              lang={lang}
              onNavigateVault={navigateVault}
              playChime={playChime}
            />
          )}

          {activeTab === 'faq' && <VaultFAQ lang={lang} playChime={playChime} />}
        </Suspense>

        {/* Sacred Anchor Footer inside document flow */}
        <Footer lang={lang} />
      </main>

      {/* Clean Full-Height Side Menu Drawer (Left from Header ☰, Right from bottom-right अन्य) */}
      {drawerOpen && (
        <div
          className={`fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex ${
            drawerSide === 'left' ? 'justify-start' : 'justify-end'
          }`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <aside
            aria-label={tabLabels.moreHeading}
            className={`h-full w-72 sm:w-80 bg-[var(--bg-card)] ${
              drawerSide === 'left' ? 'border-r' : 'border-l'
            } border-[var(--border-color)] shadow-2xl flex flex-col justify-between p-4 pb-[max(1rem,env(safe-area-inset-bottom))]`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border-color)]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src="/veda-logo-badge.jpg"
                    alt="Biochemic Veda"
                    className="w-8 h-8 rounded-full border border-amber-500/60 bg-white object-contain p-0.5 shrink-0"
                  />
                  <h3 className="text-sm sm:text-base font-bold font-serif text-[var(--text-main)] truncate">
                    {tabLabels.moreHeading}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="min-w-[40px] min-h-[40px] rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer shrink-0"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="divide-y divide-[var(--border-color)]">
                {drawerItems.map(({ id, label, Icon }) => {
                  const isActive = activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => navigateVault(id)}
                      className={`w-full min-h-[52px] px-2.5 flex items-center gap-3 text-left text-sm font-medium cursor-pointer transition-colors ${
                        isActive
                          ? 'text-amber-800 dark:text-amber-300 font-bold bg-amber-500/10 rounded-xl'
                          : 'text-[var(--text-main)] hover:bg-[var(--bg-card-sub)]'
                      }`}
                    >
                      <Icon className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom-Left Muted Version Number (Single Concealed Trigger for Admin PIN 7777) */}
            <div className="pt-3 border-t border-[var(--border-color)] flex items-center justify-start">
              <span
                onClick={handleVersionTap}
                className="text-[11px] font-mono text-[var(--text-muted)]/65 select-none"
              >
                {APP_VERSION_LABEL}
              </span>
            </div>
          </aside>
        </div>
      )}

      {/* Lazy-Loaded Concealed Admin Injector */}
      {adminOpen && (
        <Suspense fallback={null}>
          <VaultAdmin
            isOpen={adminOpen}
            onClose={() => setAdminOpen(false)}
            lang={lang}
            onOverridesUpdated={() => setOverridesVersion((v) => v + 1)}
          />
        </Suspense>
      )}

      {/* 5 Ergonomic Primary Bottom Navigation Tabs */}
      <nav
        aria-label="Primary Vault Navigation"
        className="fixed bottom-0 left-0 right-0 z-40 pointer-events-auto"
      >
        <div className="bg-[var(--bg-card)]/95 backdrop-blur-md border-t border-[var(--border-color)] shadow-[0_-6px_24px_rgba(0,0,0,0.1)] px-1.5 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] sm:max-w-4xl sm:mx-auto sm:rounded-t-2xl sm:border-x">
          <div className="grid grid-cols-5 gap-1">
            <button
              type="button"
              onClick={() => navigateVault(isPothiGroup ? activeTab : 'pothi')}
              className={`min-h-[48px] flex flex-col items-center justify-center py-1 px-0.5 rounded-xl transition-colors cursor-pointer min-w-0 ${
                isPothiGroup
                  ? 'text-amber-800 dark:text-amber-300 font-bold bg-amber-500/15'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <BookOpen className="w-5 h-5 shrink-0" />
              <span className="text-[10px] leading-tight mt-0.5 truncate w-full text-center">
                {tabLabels.pothiGroup}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigateVault(isFinderGroup ? activeTab : 'repertory')}
              className={`min-h-[48px] flex flex-col items-center justify-center py-1 px-0.5 rounded-xl transition-colors cursor-pointer min-w-0 ${
                isFinderGroup
                  ? 'text-amber-800 dark:text-amber-300 font-bold bg-amber-500/15'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <Compass className="w-5 h-5 shrink-0" />
              <span className="text-[10px] leading-tight mt-0.5 truncate w-full text-center">
                {tabLabels.finderGroup}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigateVault('amritvani')}
              className={`min-h-[48px] flex flex-col items-center justify-center py-1 px-0.5 rounded-xl transition-colors cursor-pointer min-w-0 ${
                activeTab === 'amritvani'
                  ? 'text-amber-800 dark:text-amber-300 font-bold bg-amber-500/15'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <Sparkles className="w-5 h-5 shrink-0" />
              <span className="text-[10px] leading-tight mt-0.5 truncate w-full text-center">
                {tabLabels.amritvani}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigateVault('notebook')}
              className={`min-h-[48px] flex flex-col items-center justify-center py-1 px-0.5 rounded-xl transition-colors cursor-pointer min-w-0 ${
                activeTab === 'notebook'
                  ? 'text-amber-800 dark:text-amber-300 font-bold bg-amber-500/15'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <ShieldCheck className="w-5 h-5 shrink-0" />
              <span className="text-[10px] leading-tight mt-0.5 truncate w-full text-center">
                {tabLabels.notebook}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                playChime();
                setDrawerSide('right');
                setDrawerOpen((prev) => (prev && drawerSide === 'right' ? false : true));
              }}
              className={`min-h-[48px] flex flex-col items-center justify-center py-1 px-0.5 rounded-xl transition-colors cursor-pointer min-w-0 ${
                isMoreGroup || drawerOpen
                  ? 'text-amber-800 dark:text-amber-300 font-bold bg-amber-500/15'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <Menu className="w-5 h-5 shrink-0" />
              <span className="text-[10px] leading-tight mt-0.5 truncate w-full text-center">
                {tabLabels.more}
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Movable Floating Scroll Up / Scroll Down Control (Bottom-Right) */}
      <ScrollToTopButton
        showInTabs={[
          'pothi',
          'repertory',
          'biocombinations',
          'facial',
          'amritvani',
          'faq',
          'glossary',
          'profile',
          'quiz',
          'notebook',
          'caseform',
        ]}
        activeTab={activeTab}
      />

      {/* Movable Floating Veda Assistant Button (Bottom-Left) */}
      <Suspense fallback={null}>
        <BiochemicAssistant
          lang={lang}
          theme={theme}
          onNavigateVault={navigateVault}
          onSaveToRxBook={handleSaveFromAssistant}
          externalPrompt={assistantExternalPrompt}
          playChime={playChime}
        />
      </Suspense>
    </div>
  );
}
