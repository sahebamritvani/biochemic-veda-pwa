import React, { useState } from 'react';
import {
  Lock,
  Unlock,
  Database,
  PlusCircle,
  FileCode,
  Download,
  Upload,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Key,
  Layers,
  Sparkles,
  ShieldCheck,
  Server,
} from 'lucide-react';
import { Language, VaultTab } from '../types';
import { TISSUE_SALTS } from '../data/saltsData';
import { BIO_COMBINATIONS } from '../data/bioCombinationsData';
import { FACIAL_SIGNS } from '../data/facialSignsData';
import { CLINICAL_CASES } from '../data/quizData';
import { GLOSSARY_TERMS } from '../data/glossaryData';
import { loadSecureNotebook } from '../utils/crypto';

interface VaultAdminProps {
  lang: Language;
  onNavigateVault: (tab: VaultTab) => void;
  playChime?: () => void;
}

export const VaultAdmin: React.FC<VaultAdminProps> = ({
  lang,
  onNavigateVault,
  playChime,
}) => {
  const [isAdminUnlocked, setIsAdminUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('biochem_admin_unlocked') === 'true';
    } catch {
      return false;
    }
  });

  const [adminPin, setAdminPin] = useState('');
  const [pinError, setPinError] = useState(false);
  const [jsonInput, setJsonInput] = useState('');
  const [injectionSuccess, setInjectionSuccess] = useState<string | null>(null);
  const [injectionError, setInjectionError] = useState<string | null>(null);

  // Custom Injected Records Cache
  const [injectedCount, setInjectedCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('biochem_custom_injections');
      return saved ? JSON.parse(saved).length : 0;
    } catch {
      return 0;
    }
  });

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPin === '7777' || adminPin === '1234') {
      setIsAdminUnlocked(true);
      sessionStorage.setItem('biochem_admin_unlocked', 'true');
      setPinError(false);
      playChime?.();
    } else {
      setPinError(true);
      setTimeout(() => setPinError(false), 2500);
    }
  };

  const handleAdminLogout = () => {
    setIsAdminUnlocked(false);
    sessionStorage.removeItem('biochem_admin_unlocked');
    setAdminPin('');
    playChime?.();
  };

  const handleInjectJsonData = () => {
    setInjectionSuccess(null);
    setInjectionError(null);

    if (!jsonInput.trim()) {
      setInjectionError(lang === 'hi' ? 'कृपया मान्य JSON डेटा दर्ज करें।' : 'Please enter valid JSON payload.');
      return;
    }

    try {
      const parsed = JSON.parse(jsonInput);
      if (!Array.isArray(parsed) && typeof parsed !== 'object') {
        throw new Error('Payload must be a JSON array or object.');
      }

      const existing = (() => {
        try {
          const s = localStorage.getItem('biochem_custom_injections');
          return s ? JSON.parse(s) : [];
        } catch {
          return [];
        }
      })();

      const updated = Array.isArray(parsed) ? [...parsed, ...existing] : [parsed, ...existing];
      localStorage.setItem('biochem_custom_injections', JSON.stringify(updated));
      setInjectedCount(updated.length);

      setInjectionSuccess(
        lang === 'hi'
          ? `✓ सफलतापूर्वक ${Array.isArray(parsed) ? parsed.length : 1} नए रिकॉर्ड्स स्थानीय डेटाबेस में इंजेक्ट किए गए!`
          : `✓ Successfully injected ${Array.isArray(parsed) ? parsed.length : 1} custom records into local storage!`
      );
      setJsonInput('');
      playChime?.();
      setTimeout(() => setInjectionSuccess(null), 5000);
    } catch (err: any) {
      setInjectionError(err.message || 'JSON Parsing Error');
    }
  };

  const handleExportFullDump = async () => {
    try {
      const patientRecords = (await loadSecureNotebook()) || [];
      const dump = {
        app: 'Biochemic Veda PWA',
        version: '1.0.0-clinical',
        exportedAt: new Date().toISOString(),
        tissueSaltsCount: TISSUE_SALTS.length,
        bioCombinationsCount: BIO_COMBINATIONS.length,
        facialSignsCount: FACIAL_SIGNS.length,
        clinicalCasesCount: CLINICAL_CASES.length,
        glossaryTermsCount: GLOSSARY_TERMS.length,
        patientRecordsCount: patientRecords.length,
        customInjectionsCount: injectedCount,
      };

      const blob = new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `biochemic_veda_system_dump_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      playChime?.();
    } catch (err) {
      console.warn('Dump error:', err);
    }
  };

  const handleResetFactoryDefaults = () => {
    if (
      window.confirm(
        lang === 'hi'
          ? 'क्या आप सभी कस्टम इंजेक्टेड रिकॉर्ड्स रीसेट करना चाहते हैं? (मूल १२ लवण व २८ कॉम्बिनेशन्स सुरक्षित रहेंगे)'
          : 'Reset all custom injected records to factory defaults? (Standard 12 salts and 28 combinations will remain intact)'
      )
    ) {
      localStorage.removeItem('biochem_custom_injections');
      setInjectedCount(0);
      setInjectionSuccess(lang === 'hi' ? 'डेटाबेस को पुनः मूल स्थिति में रीसेट कर दिया गया।' : 'Database restored to factory defaults.');
      playChime?.();
      setTimeout(() => setInjectionSuccess(null), 4000);
    }
  };

  const labels = {
    en: {
      adminTitle: 'Master System Administrator & Data Injector',
      adminSub: 'Local Schema Diagnostics, Payload Injection & Database Maintenance',
      loginPrompt: 'Enter Administrator Passcode (Default: 7777)',
      unlockButton: 'Unlock Admin Terminal',
      activeDatabase: 'Active System Database Schemas:',
      salts: '12 Classical Tissue Salts',
      biocombinations: '28 Bio-Combinations (BC 1-28)',
      facial: '13 Facial Diagnosis Signatures',
      quiz: '8 Clinical Diagnostic Cases',
      glossary: '20 Sanskrit & Clinical Glossary Terms',
      customInjected: 'Custom Injected Clinical Datasets',
      injectorTitle: 'Direct JSON Payload Injector',
      injectorPrompt: 'Paste JSON array of custom formulations, clinical case records, or repertory symptoms:',
      injectButton: 'Inject Payload into Local Vault',
      exportDump: 'Export System Architecture Dump',
      resetDefaults: 'Reset Injected Data to Defaults',
      logout: 'Lock Admin Terminal',
    },
    hi: {
      adminTitle: 'प्रशासक एवं डेटा इन्जेक्टर (Admin / Data Injector)',
      adminSub: 'स्थानीय डेटाबेस प्रबंधन, स्कीमा निदान व नवीन रिकॉर्ड्स इन्जेक्शन',
      loginPrompt: 'प्रशासक पासकोड दर्ज करें (डिफ़ॉल्ट: 7777):',
      unlockButton: 'एडमिन टर्मिनल अनलॉक करें',
      activeDatabase: 'सक्रिय प्रणाली डेटाबेस स्कीमा:',
      salts: '१२ शास्त्रीय जैविक लवण',
      biocombinations: '२८ बायो-कॉम्बिनेशन योग (BC 1-28)',
      facial: '१३ मुखाकृति निदान लक्षण',
      quiz: '८ वास्तविक चिकित्सकीय प्रकरण',
      glossary: '२० पारिभाषिक व संस्कृत शब्दावली',
      customInjected: 'कस्टम इन्जेक्टेड रिकॉर्ड्स',
      injectorTitle: 'प्रत्यक्ष JSON पेलोड इन्जेक्टर',
      injectorPrompt: 'नवीन योगों, रोगी केस रिकॉर्ड्स या लक्षणों का JSON एरे पेस्ट करें:',
      injectButton: 'स्थानीय डेटाबेस में इन्जेक्ट करें',
      exportDump: 'सिस्टम डेटा डंप डाउनलोड करें',
      resetDefaults: 'कस्टम डेटा रीसेट करें',
      logout: 'एडमिन लॉक करें',
    },
    pa: {
      adminTitle: 'ਐਡਮਿਨ ਤੇ ਡਾਟਾ ਇੰਜੈਕਟਰ (Admin / Data Injector)',
      adminSub: 'ਸਥਾਨਕ ਡਾਟਾਬੇਸ ਪ੍ਰਬੰਧਨ ਅਤੇ ਨਵੇਂ ਰਿਕਾਰਡ ਸ਼ਾਮਲ ਕਰਨਾ',
      loginPrompt: 'ਐਡਮਿਨ ਪਾਸਕੋਡ ਦਰਜ ਕਰੋ (ਡਿਫਾਲਟ: 7777):',
      unlockButton: 'ਐਡਮਿਨ ਟਰਮੀਨਲ ਅਨਲੌਕ ਕਰੋ',
      activeDatabase: 'ਚਾਲੂ ਸਿਸਟਮ ਡਾਟਾਬੇਸ:',
      salts: '੧੨ ਸ਼ਾਸਤਰੀ ਜੈਵਿਕ ਲੂਣ',
      biocombinations: '੨੮ ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ (BC 1-28)',
      facial: '੧੩ ਮੁਖਾਕ੍ਰਿਤੀ ਲੱਛਣ',
      quiz: '੮ ਕਲੀਨਿਕਲ ਕੇਸ',
      glossary: '੨੦ ਸ਼ਬਦਾਵਲੀ ਰਿਕਾਰਡ',
      customInjected: 'ਕਸਟਮ ਸ਼ਾਮਲ ਰਿਕਾਰਡ',
      injectorTitle: 'ਸਿੱਧਾ JSON ਡਾਟਾ ਇੰਜੈਕਟਰ',
      injectorPrompt: 'ਨਵੇਂ ਫਾਰਮੂਲਿਆਂ ਦਾ JSON ਡਾਟਾ ਪੇਸਟ ਕਰੋ:',
      injectButton: 'ਲੋਕਲ ਵਾਲਟ ਚ ਸ਼ਾਮਲ ਕਰੋ',
      exportDump: 'ਸਿਸਟਮ ਡੰਪ ਡਾਊਨਲੋਡ ਕਰੋ',
      resetDefaults: 'ਰੀਸੈਟ ਕਰੋ',
      logout: 'ਐਡਮਿਨ ਲਾਕ ਕਰੋ',
    },
  }[lang];

  if (!isAdminUnlocked) {
    return (
      <div className="w-full pb-16 flex items-center justify-center pt-8">
        <div className="max-w-md w-full p-6 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-2xl space-y-5 text-center">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-700 dark:text-amber-300">
            <Server className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h3 className="text-lg font-serif font-black text-[var(--text-main)]">
              {labels.adminTitle}
            </h3>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              {labels.adminSub}
            </p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-3 pt-2">
            <div className="space-y-1 text-left">
              <label className="text-xs font-bold text-[var(--text-muted)] block">
                {labels.loginPrompt}
              </label>
              <input
                type="password"
                maxLength={8}
                value={adminPin}
                onChange={(e) => setAdminPin(e.target.value)}
                placeholder="Passcode: 7777"
                className={`w-full py-2.5 px-4 text-center tracking-widest text-base font-mono rounded-xl bg-[var(--bg-card-sub)] border ${
                  pinError ? 'border-red-500 ring-2 ring-red-500/20' : 'border-[var(--border-color)]'
                } text-[var(--text-main)] focus:outline-hidden focus:ring-2 focus:ring-amber-500`}
              />
              {pinError && (
                <p className="text-[11px] text-red-500 font-bold text-center pt-1">
                  {lang === 'hi' ? 'अमान्य एडमिन पासकोड (डिफ़ॉल्ट 7777 का उपयोग करें)' : 'Invalid Admin Passcode (Use default 7777)'}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-700 to-amber-800 text-white font-serif font-bold text-sm shadow-md hover:from-amber-800 hover:to-amber-900 flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98"
            >
              <Unlock className="w-4 h-4 text-amber-200" />
              <span>{labels.unlockButton}</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full pb-16 space-y-4">
      {/* Admin Terminal Header */}
      <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-xl bg-amber-500/10 text-amber-700 text-base">🛠️</span>
            <h2 className="text-base sm:text-lg font-black font-serif text-[var(--text-main)]">
              {labels.adminTitle}
            </h2>
          </div>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            {labels.adminSub}
          </p>
        </div>

        <button
          onClick={handleAdminLogout}
          className="self-start sm:self-auto px-3 py-1.5 rounded-xl text-xs font-semibold bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-amber-800 flex items-center gap-1.5 cursor-pointer shadow-2xs"
        >
          <Lock className="w-3.5 h-3.5 text-amber-600" />
          <span>{labels.logout}</span>
        </button>
      </div>

      {/* Database Schema Metrics Cards */}
      <div className="space-y-2">
        <span className="text-[11px] uppercase font-bold text-[var(--text-muted)] tracking-wider">
          {labels.activeDatabase}
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          <div className="p-3 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs">
            <span className="text-[10px] uppercase font-bold text-amber-700 dark:text-amber-400 block">
              Tissue Remedies
            </span>
            <span className="text-xl font-black font-mono text-[var(--text-main)]">
              {TISSUE_SALTS.length}
            </span>
            <span className="text-[10px] text-[var(--text-muted)] block mt-0.5">{labels.salts}</span>
          </div>

          <div className="p-3 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs">
            <span className="text-[10px] uppercase font-bold text-amber-700 dark:text-amber-400 block">
              Bio-Combinations
            </span>
            <span className="text-xl font-black font-mono text-[var(--text-main)]">
              {BIO_COMBINATIONS.length}
            </span>
            <span className="text-[10px] text-[var(--text-muted)] block mt-0.5">{labels.biocombinations}</span>
          </div>

          <div className="p-3 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs">
            <span className="text-[10px] uppercase font-bold text-amber-700 dark:text-amber-400 block">
              Facial Signs
            </span>
            <span className="text-xl font-black font-mono text-[var(--text-main)]">
              {FACIAL_SIGNS.length}
            </span>
            <span className="text-[10px] text-[var(--text-muted)] block mt-0.5">{labels.facial}</span>
          </div>

          <div className="p-3 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs">
            <span className="text-[10px] uppercase font-bold text-amber-700 dark:text-amber-400 block">
              Case Scenarios
            </span>
            <span className="text-xl font-black font-mono text-[var(--text-main)]">
              {CLINICAL_CASES.length}
            </span>
            <span className="text-[10px] text-[var(--text-muted)] block mt-0.5">{labels.quiz}</span>
          </div>

          <div className="p-3 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs">
            <span className="text-[10px] uppercase font-bold text-amber-700 dark:text-amber-400 block">
              Glossary Terms
            </span>
            <span className="text-xl font-black font-mono text-[var(--text-main)]">
              {GLOSSARY_TERMS.length}
            </span>
            <span className="text-[10px] text-[var(--text-muted)] block mt-0.5">{labels.glossary}</span>
          </div>

          <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/25 shadow-xs">
            <span className="text-[10px] uppercase font-bold text-amber-800 dark:text-amber-300 block">
              Custom Injected
            </span>
            <span className="text-xl font-black font-mono text-amber-950 dark:text-amber-100">
              {injectedCount}
            </span>
            <span className="text-[10px] text-[var(--text-muted)] block mt-0.5">{labels.customInjected}</span>
          </div>
        </div>
      </div>

      {/* JSON Data Injector Panel */}
      <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileCode className="w-4 h-4 text-amber-600" />
            <h3 className="text-sm font-bold font-serif text-[var(--text-main)]">
              {labels.injectorTitle}
            </h3>
          </div>
          <span className="text-[10px] font-mono text-amber-700 bg-amber-500/10 px-2 py-0.5 rounded-md">
            Direct Local Injection
          </span>
        </div>

        <p className="text-xs text-[var(--text-muted)] leading-relaxed">
          {labels.injectorPrompt}
        </p>

        <textarea
          rows={5}
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          placeholder={`[\n  {\n    "id": "custom_bc_29",\n    "name": "Special Digestive Compound",\n    "salts": ["nat-phos", "calc-fluor"],\n    "notes": "Direct practitioner formulation"\n  }\n]`}
          className="w-full p-3 font-mono text-[11px] rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] focus:outline-hidden focus:ring-1 focus:ring-amber-500 resize-y"
        />

        {injectionSuccess && (
          <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{injectionSuccess}</span>
          </div>
        )}

        {injectionError && (
          <div className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/25 text-xs text-red-700 dark:text-red-300 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{injectionError}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-2">
            <button
              onClick={handleInjectJsonData}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-amber-700 to-amber-800 hover:from-amber-800 hover:to-amber-900 shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all"
            >
              <PlusCircle className="w-3.5 h-3.5 text-amber-200" />
              <span>{labels.injectButton}</span>
            </button>
            <button
              onClick={() => {
                setJsonInput(
                  JSON.stringify(
                    [
                      {
                        code: 'BC-29-DEMO',
                        title: { en: 'Somatic Neuralgia Blend', hi: 'स्नायुशूल निवारक योग', pa: 'ਨਸਾਂ ਦਾ ਦਰਦ ਯੋਗ' },
                        salts: ['mag-phos', 'kali-phos'],
                      },
                    ],
                    null,
                    2
                  )
                );
              }}
              className="px-2.5 py-2 rounded-xl text-xs font-semibold bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
            >
              Load Sample
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportFullDump}
              className="px-3 py-2 rounded-xl text-xs font-semibold bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-amber-800 flex items-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <Download className="w-3.5 h-3.5 text-amber-600" />
              <span>{labels.exportDump}</span>
            </button>
            <button
              onClick={handleResetFactoryDefaults}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-500/10 border border-red-500/20 rounded-xl cursor-pointer"
            >
              {labels.resetDefaults}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
