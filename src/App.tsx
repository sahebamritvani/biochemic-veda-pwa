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
  X,
  Sparkles,
  Loader2,
  ClipboardList,
  GraduationCap,
  BookOpenCheck,
  Info,
  ShieldAlert,
  Lock,
} from 'lucide-react';
import {
  AssistantCaseFormPrefill,
  AssistantNotebookPrefill,
  Language,
  ThemeMode,
  VaultTab,
} from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { OfflineIndicator } from './components/OfflineIndicator';
import { FirstLaunchDisclaimer } from './components/FirstLaunchDisclaimer';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import type { AppInfoSection } from './components/VaultAppInfo';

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
const VaultStudyHub = React.lazy(() =>
  import('./components/VaultStudyHub').then((m) => ({
    default: m.VaultStudyHub,
  }))
);
const VaultAppInfo = React.lazy(() =>
  import('./components/VaultAppInfo').then((m) => ({
    default: m.VaultAppInfo,
  }))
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
  const [infoSection, setInfoSection] = useState<AppInfoSection>('guide');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerSide, setDrawerSide] = useState<'left' | 'right'>('left');
  const [preselectedSaltId, setPreselectedSaltId] = useState<string | undefined>();
  const [facialInitialStudio, setFacialInitialStudio] = useState<'face' | 'tongue' | 'skin' | 'lab'>('face');
  const [assistantPrefill, setAssistantPrefill] = useState<AssistantNotebookPrefill | null>(null);
  const [assistantCasePrefill, setAssistantCasePrefill] = useState<AssistantCaseFormPrefill | null>(null);
  const [assistantExternalPrompt, setAssistantExternalPrompt] = useState<{
    text: string;
    timestamp: number;
  } | null>(null);

  // Concealed Admin Injector Modal (purely client-side: 7 rapid taps in 4s on drawer v1.0.0)
  const [adminOpen, setAdminOpen] = useState(false);
  const [overridesVersion, setOverridesVersion] = useState(0);
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const versionTapTimesRef = useRef<number[]>([]);

  useEffect(() => {
    document.body.classList.remove('theme-white', 'theme-pothi', 'theme-clinic');
    document.body.classList.add(`theme-${theme}`);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'hi'
        ? 'जैव-चिकित्सा वेद'
        : lang === 'pa'
        ? 'ਜੈਵਿਕ ਚਿਕਿਤਸਾ ਵੇਦ'
        : 'Biochemic Veda';
  }, [lang]);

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
    if (tab !== 'caseform') {
      setSelectedCaseId(null);
    }
    if (saltId) {
      setPreselectedSaltId(saltId);
    }
    playChime();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openInfoSection = (section: AppInfoSection) => {
    setInfoSection(section);
    navigateVault('info');
  };

  const handleSaveFromAssistant = (prefill: AssistantNotebookPrefill) => {
    setAssistantPrefill(prefill);
    setPreselectedSaltId(prefill.saltId);
    setActiveTab('notebook');
    playChime();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenFacialStudio = (studio: 'face' | 'tongue' | 'skin' | 'lab') => {
    setFacialInitialStudio(studio);
    setActiveTab('facial');
    setDrawerOpen(false);
    playChime();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFillCaseFormFromAssistant = (prefill: AssistantCaseFormPrefill) => {
    setSelectedCaseId(null);
    setAssistantCasePrefill(prefill);
    setActiveTab('caseform');
    setDrawerOpen(false);
    playChime();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Single strictly-concealed admin trigger: 7 rapid taps within 4s on drawer/footer v1.0.0
  useEffect(() => {
    const openAdmin = () => {
      setDrawerOpen(false);
      setAdminOpen(true);
    };
    window.addEventListener('biochem_open_admin', openAdmin);
    return () => window.removeEventListener('biochem_open_admin', openAdmin);
  }, []);

  const handleVersionTap = () => {
    const now = Date.now();
    const recent = versionTapTimesRef.current.filter((t) => now - t <= 4000);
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
      study: 'Study Chapters',
      caseform: 'Case Record Form',
      moreHeading: 'Biochemic Veda Menu',
      infoHeading: 'Guide & Policies',
      infoGuide: 'User Guide',
      infoAbout: 'About Us',
      infoDisclaimer: 'Disclaimer',
      infoPrivacy: 'Privacy Policy',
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
      study: 'अध्ययन पाठ',
      caseform: 'रोगी केस प्रपत्र',
      moreHeading: 'अन्य स्वास्थ्य अनुभाग',
      infoHeading: 'मार्गदर्शिका व नीतियाँ',
      infoGuide: 'उपयोगकर्ता मार्गदर्शिका',
      infoAbout: 'हमारे बारे में',
      infoDisclaimer: 'अस्वीकरण',
      infoPrivacy: 'गोपनीयता नीति',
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
      study: 'ਅਧਿਐਨ ਪਾਠ',
      caseform: 'ਕੇਸ ਰਿਕਾਰਡ ਫਾਰਮ',
      moreHeading: 'ਹੋਰ ਸਿਹਤ ਭਾਗ',
      infoHeading: 'ਮਾਰਗਦਰਸ਼ਿਕਾ ਤੇ ਨੀਤੀਆਂ',
      infoGuide: 'ਵਰਤੋਂਕਾਰ ਮਾਰਗਦਰਸ਼ਿਕਾ',
      infoAbout: 'ਸਾਡੇ ਬਾਰੇ',
      infoDisclaimer: 'ਬੇਦਾਅਵਾ',
      infoPrivacy: 'ਗੁਪਤਤਾ ਨੀਤੀ',
    },
  }[lang];

  const isPothiGroup =
    activeTab === 'pothi' || activeTab === 'biocombinations' || activeTab === 'study';
  const isFinderGroup = activeTab === 'repertory' || activeTab === 'facial';

  const primaryDrawerItems: Array<{
    id: VaultTab;
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'pothi', label: tabLabels.pothi, Icon: BookOpen },
    { id: 'biocombinations', label: tabLabels.biocombinations, Icon: Layers },
    { id: 'repertory', label: tabLabels.repertory, Icon: Compass },
    { id: 'facial', label: tabLabels.facial, Icon: Eye },
    { id: 'amritvani', label: tabLabels.amritvani, Icon: Sparkles },
    { id: 'notebook', label: tabLabels.notebook, Icon: ShieldCheck },
  ];

  const drawerItems: Array<{
    id: VaultTab;
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'study', label: tabLabels.study, Icon: GraduationCap },
    { id: 'caseform', label: tabLabels.caseform, Icon: ClipboardList },
    { id: 'profile', label: tabLabels.profile, Icon: User },
    { id: 'quiz', label: tabLabels.quiz, Icon: Trophy },
    { id: 'glossary', label: tabLabels.glossary, Icon: BookA },
    { id: 'faq', label: tabLabels.faq, Icon: HelpCircle },
  ];

  const infoDrawerItems: Array<{
    section: AppInfoSection;
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
  }> = [
    { section: 'guide', label: tabLabels.infoGuide, Icon: BookOpenCheck },
    { section: 'about', label: tabLabels.infoAbout, Icon: Info },
    { section: 'disclaimer', label: tabLabels.infoDisclaimer, Icon: ShieldAlert },
    { section: 'privacy', label: tabLabels.infoPrivacy, Icon: Lock },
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
      <main className="flex-1 max-w-4xl w-full mx-auto px-2.5 sm:px-4 pt-3 pb-24 sm:pb-20">
        {/* Clean Contextual Sub-Bar for Grouped Tabs */}
        {isPothiGroup && (
          <div className="mb-3 grid grid-cols-3 gap-1 p-1 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]">
            <button
              type="button"
              onClick={() => navigateVault('pothi')}
              className={`min-h-[42px] px-2 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                activeTab === 'pothi'
                  ? 'bg-[var(--accent-primary)] text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span className="truncate">{tabLabels.pothi}</span>
            </button>
            <button
              type="button"
              onClick={() => navigateVault('biocombinations')}
              className={`min-h-[42px] px-2 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                activeTab === 'biocombinations'
                  ? 'bg-[var(--accent-primary)] text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <Layers className="w-4 h-4 shrink-0" />
              <span className="truncate">{tabLabels.biocombinations}</span>
            </button>
            <button
              type="button"
              onClick={() => navigateVault('study')}
              className={`min-h-[42px] px-2 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                activeTab === 'study'
                  ? 'bg-[var(--accent-primary)] text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span className="truncate">{tabLabels.study}</span>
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
              initialStudio={facialInitialStudio}
              onOpenAssistantWithContext={(text) =>
                setAssistantExternalPrompt({ text, timestamp: Date.now() })
              }
              playChime={playChime}
            />
          )}

          {activeTab === 'amritvani' && (
            <VaultAmritvani
              key={`amritvani-${overridesVersion}`}
              lang={lang}
              playChime={playChime}
            />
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
              assistantCasePrefill={assistantCasePrefill}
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

          {activeTab === 'study' && (
            <VaultStudyHub
              lang={lang}
              onNavigateVault={navigateVault}
              onFillCaseForm={handleFillCaseFormFromAssistant}
              playChime={playChime}
            />
          )}

          {activeTab === 'info' && (
            <VaultAppInfo
              lang={lang}
              activeSection={infoSection}
              onSelectSection={(section) => {
                setInfoSection(section);
                playChime();
              }}
              playChime={playChime}
            />
          )}
        </Suspense>

        {/* Sacred Anchor Footer inside document flow */}
        <Footer
          lang={lang}
          onOpenInfo={openInfoSection}
          onVersionTap={handleVersionTap}
        />
      </main>

      {/* Clean Full-Height Side Menu Drawer with Smooth Slide Motion & Fluid Scrolling */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          drawerOpen
            ? 'opacity-100 pointer-events-auto bg-black/55 backdrop-blur-xs'
            : 'opacity-0 pointer-events-none bg-black/0'
        }`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden={!drawerOpen}
      >
        <aside
          role="dialog"
          aria-modal="true"
          aria-label={tabLabels.moreHeading}
          onClick={(e) => e.stopPropagation()}
          className={`fixed top-0 bottom-0 ${
            drawerSide === 'left' ? 'left-0 border-r' : 'right-0 border-l'
          } w-72 sm:w-80 max-w-[85vw] h-full bg-[var(--bg-card)] border-[var(--border-color)] shadow-2xl flex flex-col p-4 pb-[max(1rem,env(safe-area-inset-bottom))] transition-transform duration-300 ease-out transform ${
            drawerOpen
              ? 'translate-x-0'
              : drawerSide === 'left'
              ? '-translate-x-full'
              : 'translate-x-full'
          }`}
        >
          {/* Top Header (Pinned, Shrink-0) */}
          <div className="flex items-center justify-between pb-3 border-b border-[var(--border-color)] shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src="/images/biochemic-lotus-mortar-3d.png"
                alt="Biochemic Veda"
                className="w-9 h-9 rounded-full border border-amber-500/50 bg-transparent object-contain shrink-0"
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

          {/* Middle Navigation Section (Flex-1, Scrollable, Fluid Movement) */}
          <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar py-3 space-y-3 pr-1">
            <div className="divide-y divide-[var(--border-color)]">
              {primaryDrawerItems.map(({ id, label, Icon }) => {
                const isActive = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => navigateVault(id)}
                    className={`w-full min-h-[48px] px-2.5 flex items-center gap-3 text-left text-sm font-medium cursor-pointer transition-colors ${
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

            <div className="pt-2 border-t border-[var(--border-color)] divide-y divide-[var(--border-color)]">
              {drawerItems.map(({ id, label, Icon }) => {
                const isActive = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => navigateVault(id)}
                    className={`w-full min-h-[48px] px-2.5 flex items-center gap-3 text-left text-sm font-medium cursor-pointer transition-colors ${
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

            <div className="pt-2 border-t border-[var(--border-color)]">
              <p className="px-2.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {tabLabels.infoHeading}
              </p>
              <div className="divide-y divide-[var(--border-color)]">
                {infoDrawerItems.map(({ section, label, Icon }) => {
                  const isActive = activeTab === 'info' && infoSection === section;
                  return (
                    <button
                      key={section}
                      type="button"
                      onClick={() => openInfoSection(section)}
                      className={`w-full min-h-[46px] px-2.5 flex items-center gap-3 text-left text-sm font-medium cursor-pointer transition-colors ${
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
          </div>

          {/* Bottom-Left Muted Version Number (Single Concealed Trigger: 7 taps within 4s) */}
          <div className="pt-3 border-t border-[var(--border-color)] flex items-center justify-start shrink-0">
            <span
              onClick={handleVersionTap}
              className="text-[11px] font-mono text-[var(--text-muted)]/65 select-none cursor-pointer"
            >
              {APP_VERSION_LABEL}
            </span>
          </div>
        </aside>
      </div>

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

      {/* Movable Floating Scroll Up / Scroll Down Control (Bottom-Right) */}
      <ScrollToTopButton
        lang={lang}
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
          'study',
          'info',
        ]}
        activeTab={activeTab}
      />

      {/* Movable Floating Veda Assistant Button (Bottom-Left) */}
      <Suspense fallback={null}>
        <BiochemicAssistant
          lang={lang}
          theme={theme}
          onNavigateVault={navigateVault}
          onOpenFacialStudio={handleOpenFacialStudio}
          onSaveToRxBook={handleSaveFromAssistant}
          onFillCaseForm={handleFillCaseFormFromAssistant}
          externalPrompt={assistantExternalPrompt}
          playChime={playChime}
        />
      </Suspense>
    </div>
  );
}
