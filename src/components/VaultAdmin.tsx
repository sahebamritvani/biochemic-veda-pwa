import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Lock,
  Save,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  UploadCloud,
  CheckCircle2,
  AlertTriangle,
  Eye,
  EyeOff,
  Loader2,
  Copy,
  Check,
  Download,
  Upload,
  Plus,
  Trash2,
  Leaf,
  Layers,
  ScanFace,
  Sparkles,
  FileJson,
  Pill,
  MessageSquareHeart,
  Search,
  Activity,
  BookOpen,
  Code2,
  ShieldCheck,
} from 'lucide-react';
import { Language } from '../types';
import { TISSUE_SALTS } from '../data/saltsData';
import { BIO_COMBINATIONS } from '../data/bioCombinationsData';
import { FACIAL_SIGNS } from '../data/facialSignsData';
import { TONGUE_SIGNS } from '../data/tongueSignsData';
import { VaniItem } from '../data/amritvaniData';
import { VERIFIED_SOURCE_AUDIT } from '../data/biochemicFoundationsData';
import { PRIVATE_CHART_KNOWLEDGE_SLOTS } from '../data/extendedHolisticCharts';
import {
  AdminAssistantRule,
  AdminBioCombinationOverride,
  AdminDosageGuidelines,
  AdminFacialSignOverride,
  AdminOverridesPayload,
  AdminSaltOverride,
  AdminTongueSignOverride,
  AssistantRuleDomain,
  DEFAULT_ASSISTANT_RULE_PRESETS,
  DEFAULT_DOSAGE_GUIDELINES,
  buildFullPreloadedOverrides,
  clearLocalPreviewOverrides,
  countOverrideChanges,
  getActiveAdminOverrides,
  saveLocalPreviewOverrides,
  validateOverridesPayload,
} from '../utils/adminOverrides';

interface VaultAdminProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onOverridesUpdated?: () => void;
}

type AdminSectionTab = 'salts' | 'bcs' | 'face' | 'tongue' | 'dosage' | 'rules' | 'vanis' | 'json' | 'audit';

const DEFAULT_OWNER_PINS = ['7777'];
const CUSTOM_PIN_STORAGE_KEY = 'biochem_admin_custom_pin';
const MAX_FAILED_ATTEMPTS = 3;
const LOCKOUT_MS = 60_000;
const LOCKOUT_STORAGE_KEY = 'biochem_admin_lockout_until';
const GITHUB_TOKEN_STORAGE_KEY = 'biochem_github_pat';

const RULE_DOMAINS: Array<{ id: AssistantRuleDomain; label: string }> = [
  { id: 'respiratory_fever', label: 'Respiratory & Fever' },
  { id: 'head_nerves', label: 'Head & Nerves' },
  { id: 'digestive', label: 'Digestive & Liver' },
  { id: 'pain_joints', label: 'Pain & Joints' },
  { id: 'skin_dental', label: 'Skin & Dental' },
  { id: 'womens_general', label: "Women's & General" },
];

function encodeUtf8Base64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function splitLines(raw: string): string[] {
  return raw
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

function splitCsv(raw: string): string[] {
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export const VaultAdmin: React.FC<VaultAdminProps> = ({
  isOpen,
  onClose,
  lang,
  onOverridesUpdated,
}) => {
  const [pinInput, setPinInput] = useState('');
  const [showPinInput, setShowPinInput] = useState(false);
  const [customPin, setCustomPin] = useState<string>(() => {
    try {
      return (localStorage.getItem(CUSTOM_PIN_STORAGE_KEY) || '').trim();
    } catch {
      return '';
    }
  });
  const [newPinDraft, setNewPinDraft] = useState('');
  const [confirmPinDraft, setConfirmPinDraft] = useState('');
  const [showNewPin, setShowNewPin] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockoutUntil, setLockoutUntil] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(LOCKOUT_STORAGE_KEY) || '0');
      return Number.isFinite(saved) ? saved : 0;
    } catch {
      return 0;
    }
  });
  const [nowTs, setNowTs] = useState(() => Date.now());
  const [pinError, setPinError] = useState<string | null>(null);

  // Navigation & Editor State
  const [activeTab, setActiveTab] = useState<AdminSectionTab>('salts');
  const [editLang, setEditLang] = useState<Language>(lang);
  const [draftOverrides, setDraftOverrides] = useState<AdminOverridesPayload>(() =>
    getActiveAdminOverrides()
  );

  // Active item selectors
  const [selectedSaltId, setSelectedSaltId] = useState<string>(TISSUE_SALTS[0].id);
  const [selectedBcCode, setSelectedBcCode] = useState<string>(BIO_COMBINATIONS[0].code);
  const [selectedFaceId, setSelectedFaceId] = useState<string>(FACIAL_SIGNS[0].id);
  const [selectedTongueId, setSelectedTongueId] = useState<string>(TONGUE_SIGNS[0].id);
  const [selectedRuleIdx, setSelectedRuleIdx] = useState<number>(0);
  const [selectedVaniIdx, setSelectedVaniIdx] = useState<number>(0);
  const [filterQuery, setFilterQuery] = useState<string>('');

  // JSON / Code Export & Import State
  const [exportFullSnapshot, setExportFullSnapshot] = useState<boolean>(false);
  const [exportFormat, setExportFormat] = useState<'json' | 'code'>('json');
  const [copiedJson, setCopiedJson] = useState<boolean>(false);
  const [pasteJsonText, setPasteJsonText] = useState<string>('');
  const fileImportRef = useRef<HTMLInputElement | null>(null);

  const [statusNotice, setStatusNotice] = useState<{
    type: 'success' | 'error' | 'info';
    text: string;
  } | null>(null);

  // Collapsible GitHub Direct Publish Section
  const [githubOpen, setGithubOpen] = useState(false);
  const [ghOwner, setGhOwner] = useState('sahebamritvani');
  const [ghRepo, setGhRepo] = useState('biochemic-veda-pwa');
  const [ghBranch, setGhBranch] = useState('main');
  const [ghPath, setGhPath] = useState('src/data/admin_overrides.json');
  const [ghToken, setGhToken] = useState<string>(() => {
    try {
      return localStorage.getItem(GITHUB_TOKEN_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [showToken, setShowToken] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [isCheckingSync, setIsCheckingSync] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setDraftOverrides(getActiveAdminOverrides());
    setEditLang(lang);
    setPinError(null);
    setStatusNotice(null);
    setFilterQuery('');
  }, [isOpen, lang]);

  useEffect(() => {
    if (lockoutUntil <= Date.now()) return;
    const timer = window.setInterval(() => {
      const current = Date.now();
      setNowTs(current);
      if (current >= lockoutUntil) {
        setLockoutUntil(0);
        try {
          localStorage.removeItem(LOCKOUT_STORAGE_KEY);
        } catch {
          // ignore
        }
      }
    }, 500);
    return () => window.clearInterval(timer);
  }, [lockoutUntil]);

  const changeCounts = useMemo(
    () => countOverrideChanges(draftOverrides),
    [draftOverrides]
  );

  const exportPayload = useMemo(() => {
    if (exportFullSnapshot) {
      return buildFullPreloadedOverrides(draftOverrides);
    }
    return {
      ...draftOverrides,
      version: 2,
      updatedAt: new Date().toISOString(),
    };
  }, [draftOverrides, exportFullSnapshot]);

  const exportJsonString = useMemo(
    () => JSON.stringify(exportPayload, null, 2) + '\n',
    [exportPayload]
  );

  const exportCodeString = useMemo(
    () =>
      `// Biochemic Veda — Exported Admin Data (${new Date().toISOString().slice(0, 10)})\n` +
      `// Paste JSON payload into src/data/admin_overrides.json\n` +
      `export const ADMIN_OVERRIDES_EXPORT = ${JSON.stringify(exportPayload, null, 2)} as const;\n`,
    [exportPayload]
  );

  const exportDisplayText = exportFormat === 'code' ? exportCodeString : exportJsonString;

  // Custom Amrit Vani list from draft overrides
  const customVanisList: VaniItem[] = useMemo(
    () => draftOverrides.customVanis || [],
    [draftOverrides.customVanis]
  );

  // Ensure rules list is always pre-populated for editing
  const activeRules: AdminAssistantRule[] = useMemo(
    () =>
      draftOverrides.assistantRules && draftOverrides.assistantRules.length > 0
        ? draftOverrides.assistantRules
        : DEFAULT_ASSISTANT_RULE_PRESETS,
    [draftOverrides.assistantRules]
  );

  if (!isOpen || typeof document === 'undefined') return null;

  const isLockedOut = lockoutUntil > nowTs;
  const remainingSec = Math.max(0, Math.ceil((lockoutUntil - nowTs) / 1000));

  const pinModalText = {
    en: {
      restrictedTitle: 'Restricted Access',
      enterPinHeading: 'Enter Owner PIN',
      enterPinSub: 'Authorized owner verification on this device.',
      pinPlaceholder: 'Enter PIN',
      showPin: 'Show PIN',
      hidePin: 'Hide PIN',
      unlockBtn: 'Unlock',
      closeLabel: 'Close',
      tooManyAttempts: 'Too many incorrect attempts. Locked for 60 seconds.',
      wrongPin: (count: number, max: number) => `Incorrect PIN (${count}/${max}).`,
      lockoutWait: (sec: number) => `Locked. Please try again in ${sec} seconds.`,
      resetDone: 'Owner PIN reset to default (7777).',
    },
    hi: {
      restrictedTitle: 'सीमित प्रवेश',
      enterPinHeading: 'स्वामी सुरक्षा कूट दर्ज करें',
      enterPinSub: 'इस उपकरण पर अधिकृत स्वामी सत्यापन।',
      pinPlaceholder: 'सुरक्षा कूट',
      showPin: 'कूट दिखाएं',
      hidePin: 'कूट छिपाएं',
      unlockBtn: 'खोलें',
      closeLabel: 'बंद करें',
      tooManyAttempts: 'अधिक गलत प्रयास। ६० सेकंड के लिए बंद किया गया।',
      wrongPin: (count: number, max: number) => `गलत सुरक्षा कूट (${count}/${max})।`,
      lockoutWait: (sec: number) => `सुरक्षा रोक जारी। कृपया ${sec} सेकंड बाद पुनः प्रयास करें।`,
      resetDone: 'स्वामी सुरक्षा कूट मूल मान (7777) पर पुनर्स्थापित किया गया।',
    },
    pa: {
      restrictedTitle: 'ਸੀਮਿਤ ਦਾਖ਼ਲਾ',
      enterPinHeading: 'ਮਾਲਕ ਸੁਰੱਖਿਆ ਕੋਡ ਦਰਜ ਕਰੋ',
      enterPinSub: 'ਇਸ ਡਿਵਾਈਸ ਉੱਤੇ ਅਧਿਕਾਰਤ ਮਾਲਕ ਜਾਂਚ।',
      pinPlaceholder: 'ਸੁਰੱਖਿਆ ਕੋਡ',
      showPin: 'ਕੋਡ ਦਿਖਾਓ',
      hidePin: 'ਕੋਡ ਲੁਕਾਓ',
      unlockBtn: 'ਖੋਲ੍ਹੋ',
      closeLabel: 'ਬੰਦ ਕਰੋ',
      tooManyAttempts: 'ਬਹੁਤ ਗ਼ਲਤ ਕੋਸ਼ਿਸ਼ਾਂ। ੬੦ ਸਕਿੰਟਾਂ ਲਈ ਬੰਦ ਕੀਤਾ ਗਿਆ।',
      wrongPin: (count: number, max: number) => `ਗ਼ਲਤ ਸੁਰੱਖਿਆ ਕੋਡ (${count}/${max})।`,
      lockoutWait: (sec: number) => `ਸੁਰੱਖਿਆ ਰੋਕ ਜਾਰੀ। ਕਿਰਪਾ ਕਰਕੇ ${sec} ਸਕਿੰਟ ਬਾਅਦ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।`,
      resetDone: 'ਮਾਲਕ ਸੁਰੱਖਿਆ ਕੋਡ ਮੂਲ ਮੁੱਲ (7777) ਤੇ ਵਾਪਸ ਕਰ ਦਿੱਤਾ ਗਿਆ।',
    },
  }[lang];

  const verifyOwnerPin = (enteredRaw: string): boolean => {
    const entered = enteredRaw.trim();
    if (!entered) return false;
    if (customPin) {
      return entered === customPin;
    }
    return DEFAULT_OWNER_PINS.includes(entered);
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLockedOut) return;

    if (verifyOwnerPin(pinInput)) {
      setIsUnlocked(true);
      setFailedAttempts(0);
      setPinError(null);
      setPinInput('');
      return;
    }

    const nextFailures = failedAttempts + 1;
    setFailedAttempts(nextFailures);
    setPinInput('');
    if (nextFailures >= MAX_FAILED_ATTEMPTS) {
      const until = Date.now() + LOCKOUT_MS;
      setLockoutUntil(until);
      setNowTs(Date.now());
      setFailedAttempts(0);
      try {
        localStorage.setItem(LOCKOUT_STORAGE_KEY, String(until));
      } catch {
        // ignore
      }
      setPinError(pinModalText.tooManyAttempts);
    } else {
      setPinError(pinModalText.wrongPin(nextFailures, MAX_FAILED_ATTEMPTS));
    }
  };

  const handleSaveCustomPin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newPinDraft.trim();
    const confirmed = confirmPinDraft.trim();
    if (cleaned.length < 4) {
      setStatusNotice({
        type: 'error',
        text: 'Custom PIN/passphrase must be at least 4 characters.',
      });
      return;
    }
    if (cleaned !== confirmed) {
      setStatusNotice({
        type: 'error',
        text: 'New PIN and confirmation do not match.',
      });
      return;
    }
    try {
      localStorage.setItem(CUSTOM_PIN_STORAGE_KEY, cleaned);
    } catch {
      // ignore
    }
    setCustomPin(cleaned);
    setNewPinDraft('');
    setConfirmPinDraft('');
    setStatusNotice({
      type: 'success',
      text: 'Custom owner PIN updated locally on this device.',
    });
  };

  const handleResetCustomPin = () => {
    try {
      localStorage.removeItem(CUSTOM_PIN_STORAGE_KEY);
    } catch {
      // ignore
    }
    setCustomPin('');
    setNewPinDraft('');
    setConfirmPinDraft('');
    setStatusNotice({
      type: 'info',
      text: pinModalText.resetDone,
    });
  };

  // --- SALT UPDATERS ---
  const baseSalt = TISSUE_SALTS.find((s) => s.id === selectedSaltId) || TISSUE_SALTS[0];
  const saltPatch: AdminSaltOverride = draftOverrides.salts?.[baseSalt.id] || {};

  const updateSaltText = (
    field: 'tagline' | 'psychologicalMindProfile' | 'physiologicalAffinity' | 'ayurvedicDoshicAffinity' | 'clinicalNotes',
    value: string
  ) => {
    setDraftOverrides((prev) => ({
      ...prev,
      salts: {
        ...(prev.salts || {}),
        [baseSalt.id]: {
          ...(prev.salts?.[baseSalt.id] || {}),
          [field]: {
            ...(prev.salts?.[baseSalt.id]?.[field] || {}),
            [editLang]: value,
          },
        },
      },
    }));
  };

  const updateSaltSymptoms = (rawText: string) => {
    setDraftOverrides((prev) => ({
      ...prev,
      salts: {
        ...(prev.salts || {}),
        [baseSalt.id]: {
          ...(prev.salts?.[baseSalt.id] || {}),
          guidingSymptoms: {
            ...(prev.salts?.[baseSalt.id]?.guidingSymptoms || {}),
            [editLang]: splitLines(rawText),
          },
        },
      },
    }));
  };

  const updateSaltModality = (kind: 'aggravation' | 'amelioration', rawText: string) => {
    setDraftOverrides((prev) => ({
      ...prev,
      salts: {
        ...(prev.salts || {}),
        [baseSalt.id]: {
          ...(prev.salts?.[baseSalt.id] || {}),
          modalities: {
            ...(prev.salts?.[baseSalt.id]?.modalities || {}),
            [kind]: {
              ...(prev.salts?.[baseSalt.id]?.modalities?.[kind] || {}),
              [editLang]: splitLines(rawText),
            },
          },
        },
      },
    }));
  };

  const updateSaltPotency = (
    pot: 'potency3X' | 'potency6X' | 'potency12X' | 'potency200X',
    value: string
  ) => {
    setDraftOverrides((prev) => ({
      ...prev,
      salts: {
        ...(prev.salts || {}),
        [baseSalt.id]: {
          ...(prev.salts?.[baseSalt.id] || {}),
          constitutionalDosageGuide: {
            ...(prev.salts?.[baseSalt.id]?.constitutionalDosageGuide || {}),
            [pot]: {
              ...(prev.salts?.[baseSalt.id]?.constitutionalDosageGuide?.[pot] || {}),
              [editLang]: value,
            },
          },
        },
      },
    }));
  };

  // --- BIO-COMBINATION UPDATERS ---
  const baseBc = BIO_COMBINATIONS.find((b) => b.code === selectedBcCode) || BIO_COMBINATIONS[0];
  const bcPatch: AdminBioCombinationOverride = draftOverrides.bioCombinations?.[baseBc.code] || {};

  const updateBcText = (field: 'title' | 'dosage' | 'clinicalNote', value: string) => {
    setDraftOverrides((prev) => ({
      ...prev,
      bioCombinations: {
        ...(prev.bioCombinations || {}),
        [baseBc.code]: {
          ...(prev.bioCombinations?.[baseBc.code] || {}),
          [field]: {
            ...(prev.bioCombinations?.[baseBc.code]?.[field] || {}),
            [editLang]: value,
          },
        },
      },
    }));
  };

  const updateBcIndications = (rawText: string) => {
    setDraftOverrides((prev) => ({
      ...prev,
      bioCombinations: {
        ...(prev.bioCombinations || {}),
        [baseBc.code]: {
          ...(prev.bioCombinations?.[baseBc.code] || {}),
          indications: {
            ...(prev.bioCombinations?.[baseBc.code]?.indications || {}),
            [editLang]: splitLines(rawText),
          },
        },
      },
    }));
  };

  // --- FACIAL SIGN UPDATERS ---
  const baseFace = FACIAL_SIGNS.find((f) => f.id === selectedFaceId) || FACIAL_SIGNS[0];
  const facePatch: AdminFacialSignOverride = draftOverrides.facialSigns?.[baseFace.id] || {};

  const updateFaceText = (
    field: 'zoneLabel' | 'signName' | 'visualDescription' | 'clinicalPathology' | 'restorationTip',
    value: string
  ) => {
    setDraftOverrides((prev) => ({
      ...prev,
      facialSigns: {
        ...(prev.facialSigns || {}),
        [baseFace.id]: {
          ...(prev.facialSigns?.[baseFace.id] || {}),
          [field]: {
            ...(prev.facialSigns?.[baseFace.id]?.[field] || {}),
            [editLang]: value,
          },
        },
      },
    }));
  };

  const updateFaceSalt = (saltId: string) => {
    setDraftOverrides((prev) => ({
      ...prev,
      facialSigns: {
        ...(prev.facialSigns || {}),
        [baseFace.id]: {
          ...(prev.facialSigns?.[baseFace.id] || {}),
          saltDeficiencyId: saltId,
        },
      },
    }));
  };

  // --- TONGUE SIGN UPDATERS ---
  const baseTongue = TONGUE_SIGNS.find((t) => t.id === selectedTongueId) || TONGUE_SIGNS[0];
  const tonguePatch: AdminTongueSignOverride = draftOverrides.tongueSigns?.[baseTongue.id] || {};

  const updateTongueText = (
    field: 'shortLabel' | 'appearance' | 'tasteOrSensation' | 'clinicalBasis' | 'dietGuidance',
    value: string
  ) => {
    setDraftOverrides((prev) => ({
      ...prev,
      tongueSigns: {
        ...(prev.tongueSigns || {}),
        [baseTongue.id]: {
          ...(prev.tongueSigns?.[baseTongue.id] || {}),
          [field]: {
            ...(prev.tongueSigns?.[baseTongue.id]?.[field] || {}),
            [editLang]: value,
          },
        },
      },
    }));
  };

  const updateTongueMeta = (
    patch: Partial<Pick<AdminTongueSignOverride, 'primarySaltId' | 'secondarySaltId' | 'bcCodes'>>
  ) => {
    setDraftOverrides((prev) => ({
      ...prev,
      tongueSigns: {
        ...(prev.tongueSigns || {}),
        [baseTongue.id]: {
          ...(prev.tongueSigns?.[baseTongue.id] || {}),
          ...patch,
        },
      },
    }));
  };

  // --- GLOBAL DOSAGE GUIDELINES ---
  const updateDosageGuideline = (key: keyof AdminDosageGuidelines, value: string) => {
    setDraftOverrides((prev) => ({
      ...prev,
      dosageGuidelines: {
        ...(prev.dosageGuidelines || {}),
        [key]: {
          ...(prev.dosageGuidelines?.[key] || {}),
          [editLang]: value,
        },
      },
    }));
  };

  // --- VEDA ASSISTANT RULES ---
  const safeRuleIdx = Math.min(selectedRuleIdx, Math.max(0, activeRules.length - 1));
  const currentRule = activeRules[safeRuleIdx];

  const updateRulesList = (updater: (rules: AdminAssistantRule[]) => AdminAssistantRule[]) => {
    setDraftOverrides((prev) => {
      const base =
        prev.assistantRules && prev.assistantRules.length > 0
          ? prev.assistantRules.map((r) => ({ ...r }))
          : DEFAULT_ASSISTANT_RULE_PRESETS.map((r) => ({ ...r }));
      return {
        ...prev,
        assistantRules: updater(base),
      };
    });
  };

  const handleAddRule = () => {
    const newRule: AdminAssistantRule = {
      id: `custom_${Date.now()}`,
      label: 'New Custom Rule',
      domain: 'womens_general',
      keywords: ['symptom1', 'symptom2'],
      saltIds: ['ferr-phos'],
      bcCodes: ['BC-1'],
      guidance: {
        en: 'Enter guidance note in English.',
        hi: 'हिन्दी मार्गदर्शन यहाँ लिखें।',
        pa: 'ਪੰਜਾਬੀ ਮਾਰਗਦਰਸ਼ਨ ਇੱਥੇ ਲਿਖੋ।',
      },
      enabled: true,
    };
    updateRulesList((list) => [...list, newRule]);
    setSelectedRuleIdx(activeRules.length);
  };

  const handleDeleteRule = (idx: number) => {
    if (activeRules.length <= 1) return;
    updateRulesList((list) => list.filter((_, i) => i !== idx));
    setSelectedRuleIdx(Math.max(0, idx - 1));
  };

  const toggleRuleSalt = (saltId: string) => {
    updateRulesList((list) =>
      list.map((r, i) => {
        if (i !== safeRuleIdx) return r;
        const exists = r.saltIds.includes(saltId);
        return {
          ...r,
          saltIds: exists ? r.saltIds.filter((s) => s !== saltId) : [...r.saltIds, saltId],
        };
      })
    );
  };

  // --- CUSTOM AMRIT VANI UPDATERS ---
  const safeVaniIdx = Math.min(selectedVaniIdx, Math.max(0, customVanisList.length - 1));
  const currentVani: VaniItem | undefined = customVanisList[safeVaniIdx];

  const handleAddCustomVani = () => {
    const newVani: VaniItem = {
      id: `custom_vani_${Date.now()}`,
      title: {
        en: 'Satguru Kabir Amrit Vani',
        hi: 'सतगुरु कबीर साहेब अमृत वाणी',
        pa: 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਅੰਮ੍ਰਿਤ ਬਾਣੀ',
      },
      vaniText: {
        en: 'Satyanaam sumiran sada, Satguru charan adhaar.',
        hi: 'सत्यनाम सुमिरन सदा, सतगुरु चरण अधार॥',
        pa: 'ਸਤਯਨਾਮ ਸਿਮਰਨ ਸਦਾ, ਸਤਗੁਰੂ ਚਰਨ ਅਧਾਰ॥',
      },
      bhavarth: {
        en: 'Constant remembrance of Satyanaam and Satguru Saheb brings inner stillness.',
        hi: 'सत्यनाम और सतगुरु साहेब का स्मरण मन को असीम शांति प्रदान करता है।',
        pa: 'ਸਤਯਨਾਮ ਅਤੇ ਸਤਗੁਰੂ ਸਾਹੇਬ ਦਾ ਸਿਮਰਨ ਮਨ ਨੂੰ ਅਡੋਲ ਸ਼ਾਂਤੀ ਦਿੰਦਾ ਹੈ।',
      },
      healthWisdom: {
        en: 'Calm awareness eases nervous fatigue and supports cellular harmony.',
        hi: 'शांत चिंतन स्नायु थकान दूर कर कोशिकीय संतुलन को सुदृढ़ बनाता है।',
        pa: 'ਸ਼ਾਂਤ ਚਿੰਤਨ ਨਸਾਂ ਦੀ ਥਕਾਵਟ ਘਟਾ ਕੇ ਸੈੱਲਾਂ ਦਾ ਸੰਤੁਲਨ ਬਣਾਈ ਰੱਖਦਾ ਹੈ।',
      },
      isCustom: true,
    };
    setDraftOverrides((prev) => ({
      ...prev,
      customVanis: [...(prev.customVanis || []), newVani],
    }));
    setSelectedVaniIdx(customVanisList.length);
  };

  const handleUpdateVaniField = (
    field: 'title' | 'vaniText' | 'bhavarth' | 'healthWisdom',
    value: string
  ) => {
    setDraftOverrides((prev) => {
      const list = [...(prev.customVanis || [])];
      const target = list[safeVaniIdx];
      if (!target) return prev;
      list[safeVaniIdx] = {
        ...target,
        [field]: {
          ...target[field],
          [editLang]: value,
        },
      };
      return { ...prev, customVanis: list };
    });
  };

  const handleDeleteVani = (idx: number) => {
    setDraftOverrides((prev) => ({
      ...prev,
      customVanis: (prev.customVanis || []).filter((_, i) => i !== idx),
    }));
    setSelectedVaniIdx(Math.max(0, idx - 1));
  };

  // --- ACTIONS ---
  const handleSaveLocalPreview = () => {
    try {
      saveLocalPreviewOverrides(draftOverrides);
      onOverridesUpdated?.();
      setStatusNotice({
        type: 'success',
        text:
          editLang === 'hi'
            ? 'स्थानीय उपकरण पूर्वावलोकन लागू हो गया! सभी परिवर्तन पोथी, संयोजन, चेहरा, जीभ व अमृत वाणी में तुरंत दिखाई देंगे।'
            : editLang === 'pa'
            ? 'ਸਥਾਨਕ ਡਿਵਾਈਸ ਝਲਕ ਲਾਗੂ ਹੋ ਗਈ ਹੈ! ਸਾਰੇ ਬਦਲਾਅ ਪੋਥੀ, ਸੰਯੋਜਨ, ਚਿਹਰਾ, ਜੀਭ ਅਤੇ ਅੰਮ੍ਰਿਤ ਬਾਣੀ ਵਿੱਚ ਤੁਰੰਤ ਦਿਸਣਗੇ।'
            : 'Live local preview applied! Changes are now visible across Pothi, Bio-Comb, Face, Tongue, Amrit Vani & Veda Assistant.',
      });
    } catch {
      setStatusNotice({
        type: 'error',
        text:
          editLang === 'hi'
            ? 'स्थानीय डेटा सहेजने में त्रुटि हुई।'
            : editLang === 'pa'
            ? 'ਸਥਾਨਕ ਡੇਟਾ ਸੰਭਾਲਣ ਵਿੱਚ ਗਲਤੀ ਆਈ।'
            : 'Failed to save local preview overrides.',
      });
    }
  };

  const handleResetLocalPreview = () => {
    clearLocalPreviewOverrides();
    setDraftOverrides(getActiveAdminOverrides());
    onOverridesUpdated?.();
    setStatusNotice({
      type: 'info',
      text:
        editLang === 'hi'
          ? 'स्थानीय परिवर्तन हटा दिए गए। ऐप मूल डेटा पर पुनर्स्थापित हो गया।'
          : editLang === 'pa'
          ? 'ਸਥਾਨਕ ਬਦਲਾਅ ਹਟਾ ਦਿੱਤੇ ਗਏ। ਐਪ ਮੂਲ ਡੇਟਾ ਉੱਤੇ ਵਾਪਸ ਆ ਗਈ।'
          : 'Local preview cleared. App restored to bundled default records.',
    });
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(exportDisplayText);
      setCopiedJson(true);
      setStatusNotice({
        type: 'success',
        text:
          editLang === 'hi'
            ? exportFormat === 'code'
              ? 'कोड प्रतिलिपि हो गया! इसे गूगल एआई स्टूडियो से गिटहब पर सहेजें।'
              : 'संरचित डेटा प्रतिलिपि हो गया! इसे गूगल एआई स्टूडियो के माध्यम से गिटहब पर सहेजें।'
            : editLang === 'pa'
            ? exportFormat === 'code'
              ? 'ਕੋਡ ਕਾਪੀ ਹੋ ਗਿਆ! ਇਸਨੂੰ ਗੂਗਲ ਏਆਈ ਸਟੂਡੀਓ ਰਾਹੀਂ ਗਿੱਟਹਬ ਤੇ ਭੇਜੋ।'
              : 'ਡੇਟਾ ਕਾਪੀ ਹੋ ਗਿਆ! ਇਸਨੂੰ ਗੂਗਲ ਏਆਈ ਸਟੂਡੀਓ ਰਾਹੀਂ ਗਿੱਟਹਬ ਤੇ ਸਾਂਝਾ ਕਰੋ।'
            : exportFormat === 'code'
            ? 'Exported Code copied to clipboard! Paste into Google AI Studio to push to GitHub.'
            : 'Exported JSON copied to clipboard! Paste into Google AI Studio (src/data/admin_overrides.json) to push live to GitHub.',
      });
      setTimeout(() => setCopiedJson(false), 2500);
    } catch {
      setStatusNotice({
        type: 'error',
        text:
          editLang === 'hi'
            ? 'क्लिपबोर्ड अनुमति नहीं मिली। कृपया नीचे से संचिका उतारें।'
            : editLang === 'pa'
            ? 'ਕਲਿੱਪਬੋਰਡ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ ਮਿਲੀ। ਕਿਰਪਾ ਕਰਕੇ ਫ਼ਾਈਲ ਡਾਊਨਲੋਡ ਕਰੋ।'
            : 'Clipboard access blocked. Please use Download .json instead.',
      });
    }
  };

  const handleDownloadJson = () => {
    try {
      const dateStr = new Date().toISOString().slice(0, 10);
      const filename = exportFullSnapshot
        ? `biochemic-veda-full-data-${dateStr}.json`
        : `admin_overrides-${dateStr}.json`;
      const blob = new Blob([exportJsonString], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setStatusNotice({
        type: 'success',
        text:
          editLang === 'hi'
            ? `संचिका (${filename}) सफलतापूर्वक उतारी गई।`
            : editLang === 'pa'
            ? `ਫ਼ਾਈਲ (${filename}) ਸਫਲਤਾਪੂਰਵਕ ਡਾਊਨਲੋਡ ਹੋ ਗਈ।`
            : `Downloaded ${filename} cleanly.`,
      });
    } catch {
      setStatusNotice({
        type: 'error',
        text:
          editLang === 'hi'
            ? 'संचिका डाउनलोड नहीं हो सकी।'
            : editLang === 'pa'
            ? 'ਫ਼ਾਈਲ ਡਾਊਨਲੋਡ ਨਹੀਂ ਹੋ ਸਕੀ।'
            : 'Could not trigger JSON download.',
      });
    }
  };

  const handleImportJsonText = (rawText: string, sourceLabel: string) => {
    try {
      const parsed = JSON.parse(rawText);
      const check = validateOverridesPayload(parsed);
      if (!check.ok || !check.payload) {
        setStatusNotice({
          type: 'error',
          text:
            editLang === 'hi'
              ? 'आयातित डेटा संरचना मान्य नहीं है।'
              : editLang === 'pa'
              ? 'ਇੰਪੋਰਟ ਕੀਤਾ ਡੇਟਾ ਢਾਂਚਾ ਸਹੀ ਨਹੀਂ ਹੈ।'
              : check.error || 'Invalid JSON structure.',
        });
        return;
      }
      const mergedImported: AdminOverridesPayload = {
        ...draftOverrides,
        ...check.payload,
        salts: { ...(draftOverrides.salts || {}), ...(check.payload.salts || {}) },
        bioCombinations: {
          ...(draftOverrides.bioCombinations || {}),
          ...(check.payload.bioCombinations || {}),
        },
        facialSigns: {
          ...(draftOverrides.facialSigns || {}),
          ...(check.payload.facialSigns || {}),
        },
        tongueSigns: {
          ...(draftOverrides.tongueSigns || {}),
          ...(check.payload.tongueSigns || {}),
        },
        dosageGuidelines: {
          ...(draftOverrides.dosageGuidelines || {}),
          ...(check.payload.dosageGuidelines || {}),
        },
        ...(check.payload.customVanis
          ? {
              customVanis: Array.from(
                new Map(
                  [...(draftOverrides.customVanis || []), ...check.payload.customVanis].map(
                    (v) => [v.id, v]
                  )
                ).values()
              ),
            }
          : {}),
      };
      setDraftOverrides(mergedImported);
      saveLocalPreviewOverrides(mergedImported);
      onOverridesUpdated?.();
      setPasteJsonText('');
      setStatusNotice({
        type: 'success',
        text:
          editLang === 'hi'
            ? 'डेटा सफलतापूर्वक आयात कर इस उपकरण पर तुरंत लागू कर दिया गया!'
            : editLang === 'pa'
            ? 'ਡੇਟਾ ਸਫਲਤਾਪੂਰਵਕ ਇੰਪੋਰਟ ਕਰਕੇ ਇਸ ਡਿਵਾਈਸ ਤੇ ਤੁਰੰਤ ਲਾਗੂ ਕਰ ਦਿੱਤਾ ਗਿਆ!'
            : `Imported ${sourceLabel} & applied live preview!`,
      });
    } catch {
      setStatusNotice({
        type: 'error',
        text:
          editLang === 'hi'
            ? 'डेटा प्रारूप त्रुटिपूर्ण है। कृपया मान्य संरचित डेटा जाँचें।'
            : editLang === 'pa'
            ? 'ਡੇਟਾ ਫਾਰਮੈਟ ਗ਼ਲਤ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਡੇਟਾ ਜਾਂਚੋ।'
            : 'Invalid JSON syntax. Please verify the file/text is valid JSON.',
      });
    }
  };

  const handleFileImportChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        handleImportJsonText(reader.result, file.name);
      }
    };
    reader.readAsText(file);
  };

  const handleSaveTokenLocal = (tokenVal: string) => {
    setGhToken(tokenVal);
    try {
      if (tokenVal.trim()) {
        localStorage.setItem(GITHUB_TOKEN_STORAGE_KEY, tokenVal.trim());
      } else {
        localStorage.removeItem(GITHUB_TOKEN_STORAGE_KEY);
      }
    } catch {
      // ignore
    }
  };

  const handlePublishToGitHub = async () => {
    const cleanToken = ghToken.trim();
    const cleanOwner = ghOwner.trim();
    const cleanRepo = ghRepo.trim();
    const cleanBranch = ghBranch.trim() || 'main';
    const cleanPath = ghPath.trim() || 'src/data/admin_overrides.json';

    if (!cleanToken) {
      setStatusNotice({
        type: 'error',
        text: 'Please enter a valid GitHub Personal Access Token (ghp_...) first.',
      });
      return;
    }

    setIsPublishing(true);
    setStatusNotice(null);

    try {
      const jsonString = exportJsonString;
      const contentBase64 = encodeUtf8Base64(jsonString);
      const apiUrl = `https://api.github.com/repos/${encodeURIComponent(cleanOwner)}/${encodeURIComponent(cleanRepo)}/contents/${cleanPath
        .split('/')
        .map((seg) => encodeURIComponent(seg))
        .join('/')}`;

      const headers = {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${cleanToken}`,
        'X-GitHub-Api-Version': '2022-11-28',
      };

      let currentSha: string | undefined;
      const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(cleanBranch)}`, {
        method: 'GET',
        headers,
      });

      if (getRes.ok) {
        const meta = (await getRes.json()) as { sha?: string };
        currentSha = meta.sha;
      } else if (getRes.status !== 404) {
        const errBody = await getRes.json().catch(() => ({}));
        throw new Error(
          typeof errBody?.message === 'string'
            ? `GitHub read failed (${getRes.status}): ${errBody.message}`
            : `GitHub read failed (${getRes.status})`
        );
      }

      const putRes = await fetch(apiUrl, {
        method: 'PUT',
        headers: {
          ...headers,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: `chore(admin): sync ${cleanPath} (${new Date().toISOString()})`,
          content: contentBase64,
          branch: cleanBranch,
          ...(currentSha ? { sha: currentSha } : {}),
        }),
      });

      if (!putRes.ok) {
        const errBody = await putRes.json().catch(() => ({}));
        throw new Error(
          typeof errBody?.message === 'string'
            ? `GitHub commit failed (${putRes.status}): ${errBody.message}`
            : `GitHub commit failed (${putRes.status})`
        );
      }

      saveLocalPreviewOverrides(draftOverrides);
      onOverridesUpdated?.();
      setStatusNotice({
        type: 'success',
        text: `Committed to ${cleanOwner}/${cleanRepo} (${cleanBranch}:${cleanPath}).`,
      });
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      const isCorsOrNetwork =
        errorMsg.includes('Failed to fetch') ||
        errorMsg.includes('NetworkError') ||
        errorMsg.includes('CORS') ||
        errorMsg.includes('Network request failed');
      const fallbackText =
        editLang === 'hi'
          ? isCorsOrNetwork
            ? 'ब्राउज़र सुरक्षा नीति (CORS) के कारण सीधे गिटहब एपीआई कॉल अवरुद्ध है। कृपया ऊपर दिए गए "Download .json" या "Copy JSON" विकल्प का उपयोग करें (आपके स्थानीय बदलाव "Preview Live" द्वारा पहले ही सक्रिय हैं)।'
            : `गिटहब सिंक विफल: ${errorMsg}`
          : editLang === 'pa'
          ? isCorsOrNetwork
            ? 'ਬ੍ਰਾਊਜ਼ਰ ਸੁਰੱਖਿਆ ਨੀਤੀ (CORS) ਕਾਰਨ ਸਿੱਧੀ ਗਿੱਟਹਬ ਕਾਲ ਬਲੌਕ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਉੱਪਰ ਦਿੱਤੇ "Download .json" ਜਾਂ "Copy JSON" ਵਿਕਲਪ ਦੀ ਵਰਤੋਂ ਕਰੋ।'
            : `ਗਿੱਟਹਬ ਸਿੰਕ ਅਸਫ਼ਲ: ${errorMsg}`
          : isCorsOrNetwork
          ? 'Browser direct GitHub API call blocked by CORS policy. Please use "Download .json" or "Copy JSON" above instead (your local edits are already active via Preview Live!).'
          : `GitHub sync failed: ${errorMsg}`;

      setStatusNotice({
        type: 'error',
        text: fallbackText,
      });
    } finally {
      setIsPublishing(false);
    }
  };

  const handleCheckSyncStatus = async () => {
    const cleanToken = ghToken.trim();
    const cleanOwner = ghOwner.trim();
    const cleanRepo = ghRepo.trim();
    const cleanBranch = ghBranch.trim() || 'main';
    const cleanPath = ghPath.trim() || 'src/data/admin_overrides.json';

    if (!cleanOwner || !cleanRepo) {
      setStatusNotice({
        type: 'error',
        text:
          editLang === 'hi'
            ? 'कृपया स्वामी (Owner) एवं रिपॉजिटरी (Repository) नाम दर्ज करें।'
            : editLang === 'pa'
            ? 'ਕਿਰਪਾ ਕਰਕੇ ਮਾਲਕ (Owner) ਅਤੇ ਰਿਪੋਜ਼ਟਰੀ (Repository) ਨਾਮ ਦਰਜ ਕਰੋ।'
            : 'Please enter both Owner and Repository name.',
      });
      return;
    }

    setIsCheckingSync(true);
    setStatusNotice(null);

    try {
      const headers: Record<string, string> = {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
      };
      if (cleanToken) {
        headers.Authorization = `Bearer ${cleanToken}`;
      }

      const apiUrl = `https://api.github.com/repos/${encodeURIComponent(cleanOwner)}/${encodeURIComponent(cleanRepo)}/contents/${cleanPath
        .split('/')
        .map((seg) => encodeURIComponent(seg))
        .join('/')}?ref=${encodeURIComponent(cleanBranch)}`;

      const res = await fetch(apiUrl, { headers });

      if (res.ok) {
        const meta = (await res.json()) as { sha?: string; size?: number };
        const shortSha = meta.sha ? meta.sha.slice(0, 7) : 'ok';
        const successText =
          editLang === 'hi'
            ? `गिटहब कनेक्शन सफल! ${cleanPath} फ़ाइल उपलब्ध है (${cleanBranch} शाखा, SHA: ${shortSha})।`
            : editLang === 'pa'
            ? `ਗਿੱਟਹਬ ਕਨੈਕਸ਼ਨ ਸਫ਼ਲ! ${cleanPath} ਫ਼ਾਈਲ ਮੌਜੂਦ ਹੈ (${cleanBranch} ਬ੍ਰਾਂਚ, SHA: ${shortSha})।`
            : `GitHub connected! Target ${cleanPath} exists on ${cleanBranch} (SHA: ${shortSha}).`;
        setStatusNotice({ type: 'success', text: successText });
      } else if (res.status === 404) {
        const notFoundText =
          editLang === 'hi'
            ? `रिपॉजिटरी (${cleanOwner}/${cleanRepo}) उपलब्ध है। लक्ष्य फ़ाइल (${cleanPath}) अभी कमिट नहीं है; कमिट करने पर यह निर्मित हो जाएगी।`
            : editLang === 'pa'
            ? `ਰਿਪੋਜ਼ਟਰੀ (${cleanOwner}/${cleanRepo}) ਮਿਲ ਗਈ ਹੈ। ਟੀਚਾ ਫ਼ਾਈਲ (${cleanPath}) ਅਜੇ ਕਮਿਟ ਨਹੀਂ ਹੈ; ਕਮਿਟ ਕਰਨ 'ਤੇ ਇਹ ਬਣ ਜਾਵੇਗੀ।`
            : `Repository connected! ${cleanPath} is not committed yet; clicking Commit will create it.`;
        setStatusNotice({ type: 'info', text: notFoundText });
      } else if (res.status === 401 || res.status === 403) {
        const authErr =
          editLang === 'hi'
            ? `गिटहब प्रमाणीकरण विफल (${res.status})। कृपया टोकन की जांच करें (contents:write अनुमति आवश्यक है)।`
            : editLang === 'pa'
            ? `ਗਿੱਟਹਬ ਪ੍ਰਮਾਣੀਕਰਨ ਅਸਫ਼ਲ (${res.status})। ਕਿਰਪਾ ਕਰਕੇ ਟੋਕਨ ਜਾਂਚੋ।`
            : `GitHub authentication failed (${res.status}). Verify token validity and permissions.`;
        setStatusNotice({ type: 'error', text: authErr });
      } else {
        const otherErr =
          editLang === 'hi'
            ? `गिटहब जांच स्थिति कोड: ${res.status}`
            : editLang === 'pa'
            ? `ਗਿੱਟਹਬ ਜਾਂਚ ਕੋਡ: ${res.status}`
            : `GitHub status check returned HTTP ${res.status}`;
        setStatusNotice({ type: 'error', text: otherErr });
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      const isCorsOrNetwork =
        errorMsg.includes('Failed to fetch') ||
        errorMsg.includes('NetworkError') ||
        errorMsg.includes('CORS') ||
        errorMsg.includes('Network request failed');

      const fallbackText =
        editLang === 'hi'
          ? isCorsOrNetwork
            ? 'ब्राउज़र सुरक्षा (CORS) के कारण सीधे गिटहब स्टेटस जांच अवरुद्ध है। निश्चिंत रहें, आपके सभी संपादन "Preview Live" द्वारा स्थानीय रूप से पूर्णतः सक्रिय हैं। स्थायी सुरक्षित बैकअप हेतु ऊपर "Download .json" का उपयोग करें।'
            : `गिटहब जांच विफल: ${errorMsg}`
          : editLang === 'pa'
          ? isCorsOrNetwork
            ? 'ਬ੍ਰਾਊਜ਼ਰ ਸੁਰੱਖਿਆ (CORS) ਕਾਰਨ ਸਿੱਧੀ ਗਿੱਟਹਬ ਸਥਿਤੀ ਜਾਂਚ ਬਲੌਕ ਹੈ। ਤੁਹਾਡੇ ਸਾਰੇ ਬਦਲਾਅ "Preview Live" ਰਾਹੀਂ ਐਕਟਿਵ ਹਨ। ਬੈਕਅੱਪ ਲਈ "Download .json" ਵਰਤੋ।'
            : `ਗਿੱਟਹਬ ਜਾਂਚ ਅਸਫ਼ਲ: ${errorMsg}`
          : isCorsOrNetwork
          ? 'Browser direct GitHub check blocked by CORS policy. Your edits remain fully active locally via "Preview Live". Use "Download .json" above for permanent storage.'
          : `GitHub check failed: ${errorMsg}`;

      setStatusNotice({ type: 'info', text: fallbackText });
    } finally {
      setIsCheckingSync(false);
    }
  };

  const TABS: Array<{
    id: AdminSectionTab;
    label: string;
    icon: React.FC<{ className?: string }>;
    badge?: number;
  }> = [
    {
      id: 'salts',
      label: editLang === 'hi' ? '१२ लवण' : editLang === 'pa' ? '੧੨ ਲੂਣ' : '12 Salts',
      icon: Leaf,
      badge: changeCounts.salts || undefined,
    },
    {
      id: 'bcs',
      label: editLang === 'hi' ? 'संयोजन १–२८' : editLang === 'pa' ? 'ਸੰਯੋਜਨ ੧–੨੮' : 'BC 1–28',
      icon: Layers,
      badge: changeCounts.bcs || undefined,
    },
    {
      id: 'face',
      label: editLang === 'hi' ? 'चेहरा संकेत' : editLang === 'pa' ? 'ਚਿਹਰਾ ਸੰਕੇਤ' : 'Face Signs',
      icon: ScanFace,
      badge: changeCounts.face || undefined,
    },
    {
      id: 'tongue',
      label: editLang === 'hi' ? 'जीभ संकेत' : editLang === 'pa' ? 'ਜੀਭ ਸੰਕੇਤ' : 'Tongue Signs',
      icon: Sparkles,
      badge: changeCounts.tongue || undefined,
    },
    {
      id: 'dosage',
      label: editLang === 'hi' ? 'मात्रा नियम' : editLang === 'pa' ? 'ਮਾਤਰਾ ਨਿਯਮ' : 'Dosage',
      icon: Pill,
      badge: changeCounts.dosage || undefined,
    },
    {
      id: 'rules',
      label: editLang === 'hi' ? 'वेद नियम' : editLang === 'pa' ? 'ਵੇਦ ਨਿਯਮ' : 'Veda Rules',
      icon: MessageSquareHeart,
      badge: changeCounts.rules || undefined,
    },
    {
      id: 'vanis',
      label: editLang === 'hi' ? 'अमृत वाणी' : editLang === 'pa' ? 'ਅੰਮ੍ਰਿਤ ਬਾਣੀ' : 'Amrit Vani',
      icon: BookOpen,
      badge: changeCounts.vanis || undefined,
    },
    {
      id: 'json',
      label: editLang === 'hi' ? 'निर्यात / आयात' : editLang === 'pa' ? 'ਐਕਸਪੋਰਟ / ਇੰਪੋਰਟ' : 'Export / Import',
      icon: FileJson,
    },
    {
      id: 'audit',
      label: editLang === 'hi' ? 'सत्यापन ऑडिट' : editLang === 'pa' ? 'ਤਸਦੀਕ ਆਡਿਟ' : 'Source Audit',
      icon: ShieldCheck,
    },
  ];

  const q = filterQuery.trim().toLowerCase();
  const filteredSalts = q
    ? TISSUE_SALTS.filter(
        (s) =>
          s.latinName.toLowerCase().includes(q) ||
          s.commonName.hi.toLowerCase().includes(q) ||
          s.commonName.pa.toLowerCase().includes(q) ||
          s.id.includes(q)
      )
    : TISSUE_SALTS;

  const filteredBcs = q
    ? BIO_COMBINATIONS.filter(
        (b) =>
          b.code.toLowerCase().includes(q) ||
          b.title.en.toLowerCase().includes(q) ||
          b.title.hi.toLowerCase().includes(q) ||
          b.title.pa.toLowerCase().includes(q)
      )
    : BIO_COMBINATIONS;

  const filteredFaces = q
    ? FACIAL_SIGNS.filter(
        (f) =>
          f.zone.toLowerCase().includes(q) ||
          f.signName.en.toLowerCase().includes(q) ||
          f.signName.hi.toLowerCase().includes(q) ||
          f.saltDeficiencyId.toLowerCase().includes(q)
      )
    : FACIAL_SIGNS;

  const filteredTongues = q
    ? TONGUE_SIGNS.filter(
        (t) =>
          t.shortLabel.en.toLowerCase().includes(q) ||
          t.shortLabel.hi.toLowerCase().includes(q) ||
          t.primarySaltId.toLowerCase().includes(q)
      )
    : TONGUE_SIGNS;

  return createPortal(
    <div
      className="fixed inset-0 z-[130] bg-black/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`w-full ${
          isUnlocked ? 'max-w-4xl max-h-[94vh]' : 'max-w-sm'
        } rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-2xl flex flex-col overflow-hidden text-[var(--text-main)]`}
      >
        {/* Top Header */}
        <div className="px-4 py-3 border-b border-[var(--border-color)] flex items-center justify-between gap-2 bg-[var(--bg-card-sub)] shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center shrink-0">
              <Lock className="w-4 h-4 text-amber-700 dark:text-amber-300" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold font-serif truncate">
                {isUnlocked
                  ? editLang === 'hi'
                    ? 'जैव-चिकित्सा वेद — विशेष डेटा संपादक'
                    : editLang === 'pa'
                    ? 'ਜੈਵਿਕ ਚਿਕਿਤਸਾ ਵੇਦ — ਵਿਸ਼ੇਸ਼ ਡੇਟਾ ਸੰਪਾਦਕ'
                    : 'Biochemic Veda — Clinical Data Editor'
                  : pinModalText.restrictedTitle}
              </h2>
              {isUnlocked && (
                <p className="text-[11px] text-[var(--text-muted)] truncate">
                  {editLang === 'hi'
                    ? `ऑफ़लाइन कार्यक्षेत्र · ${TISSUE_SALTS.length} लवण · ${BIO_COMBINATIONS.length} संयोजन · ${customVanisList.length} अमृत वाणी${changeCounts.total > 0 ? ` · ${changeCounts.total} संपादित` : ''}`
                    : editLang === 'pa'
                    ? `ਆਫ਼ਲਾਈਨ ਕਾਰਜਖੇਤਰ · ${TISSUE_SALTS.length} ਲੂਣ · ${BIO_COMBINATIONS.length} ਸੰਯੋਜਨ · ${customVanisList.length} ਅੰਮ੍ਰਿਤ ਬਾਣੀ${changeCounts.total > 0 ? ` · ${changeCounts.total} ਸੰਪਾਦਿਤ` : ''}`
                    : `Pre-loaded offline workspace · ${TISSUE_SALTS.length} Salts · ${BIO_COMBINATIONS.length} BCs · ${customVanisList.length} Custom Vani${changeCounts.total > 0 ? ` · ${changeCounts.total} edited` : ''}`}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isUnlocked && (
              <div className="grid grid-cols-3 gap-0.5 p-0.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]">
                {(['hi', 'pa', 'en'] as Language[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setEditLang(code)}
                    className={`min-h-[30px] px-2 rounded-lg text-[11px] font-bold uppercase cursor-pointer transition-colors ${
                      editLang === code
                        ? 'bg-amber-600 text-white'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              className="min-w-[38px] min-h-[38px] rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
              aria-label={pinModalText.closeLabel}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Hidden JSON File Input */}
        <input
          ref={fileImportRef}
          type="file"
          accept=".json,application/json"
          onChange={handleFileImportChange}
          className="hidden"
        />

        {/* Discreet Locked PIN Screen */}
        {!isUnlocked ? (
          <div className="p-6 flex items-center justify-center">
            <form onSubmit={handlePinSubmit} className="w-full max-w-xs py-2 space-y-4 text-center">
              <div className="space-y-1">
                <h3 className="text-sm font-bold">{pinModalText.enterPinHeading}</h3>
                <p className="text-xs text-[var(--text-muted)]">
                  {pinModalText.enterPinSub}
                </p>
              </div>
              <div className="relative">
                <input
                  type={showPinInput ? 'text' : 'password'}
                  inputMode="numeric"
                  maxLength={32}
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  disabled={isLockedOut}
                  placeholder={pinModalText.pinPlaceholder}
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  autoFocus
                  className="w-full text-center tracking-[0.2em] font-mono text-base py-2.5 pl-4 pr-10 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] focus:outline-none focus:border-amber-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPinInput((v) => !v)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                  aria-label={showPinInput ? pinModalText.hidePin : pinModalText.showPin}
                >
                  {showPinInput ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {isLockedOut && (
                <div className="text-xs text-rose-700 dark:text-rose-400 font-semibold">
                  {pinModalText.lockoutWait(remainingSec)}
                </div>
              )}
              {pinError && !isLockedOut && (
                <div className="text-xs text-rose-700 dark:text-rose-400 font-semibold">
                  {pinError}
                </div>
              )}
              <button
                type="submit"
                disabled={isLockedOut || !pinInput.trim()}
                className="w-full min-h-[44px] rounded-xl bg-[var(--accent-primary)] text-white text-xs font-bold disabled:opacity-45 cursor-pointer"
              >
                {pinModalText.unlockBtn}
              </button>
            </form>
          </div>
        ) : (
          <>
            {/* Navigation Tabs */}
            <div className="px-3 py-2 border-b border-[var(--border-color)] bg-[var(--bg-card)] flex items-center gap-1.5 overflow-x-auto shrink-0">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      setFilterQuery('');
                    }}
                    className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                      active
                        ? 'bg-[var(--accent-primary)] text-white border-transparent shadow-xs'
                        : 'bg-[var(--bg-card-sub)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-500/50'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{tab.label}</span>
                    {tab.badge ? (
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                          active ? 'bg-white/25 text-white' : 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                        }`}
                      >
                        {tab.badge}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* Scrollable Editor Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {statusNotice && (
                <div
                  className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                    statusNotice.type === 'success'
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-800 dark:text-emerald-300'
                      : statusNotice.type === 'error'
                      ? 'bg-rose-500/10 border-rose-500/40 text-rose-800 dark:text-rose-300'
                      : 'bg-amber-500/10 border-amber-500/40 text-amber-800 dark:text-amber-300'
                  }`}
                >
                  {statusNotice.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  )}
                  <span className="leading-relaxed">{statusNotice.text}</span>
                </div>
              )}

              {/* Quick Filter for catalog tabs */}
              {['salts', 'bcs', 'face', 'tongue'].includes(activeTab) && (
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                  <input
                    type="text"
                    value={filterQuery}
                    onChange={(e) => setFilterQuery(e.target.value)}
                    placeholder="Filter list by name, code, salt or Hindi/Punjabi text..."
                    className="w-full min-h-[38px] pl-9 pr-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>
              )}

              {/* ========== TAB 1: 12 TISSUE SALTS ========== */}
              {activeTab === 'salts' && (
                <div className="space-y-3 text-xs">
                  <div className="flex flex-wrap gap-1.5">
                    {filteredSalts.map((s) => {
                      const edited = Boolean(draftOverrides.salts?.[s.id]);
                      const selected = s.id === baseSalt.id;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setSelectedSaltId(s.id)}
                          className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold cursor-pointer flex items-center gap-1 ${
                            selected
                              ? 'bg-amber-600 text-white border-amber-700'
                              : edited
                              ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-800 dark:text-emerald-300'
                              : 'bg-[var(--bg-card-sub)] border-[var(--border-color)] text-[var(--text-main)]'
                          }`}
                        >
                          <span className="font-mono">#{s.number}</span>
                          <span>{s.latinName}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-3">
                    <div className="flex items-center justify-between gap-2 border-b border-[var(--border-color)] pb-2">
                      <div>
                        <h3 className="text-sm font-bold font-serif">
                          #{baseSalt.number} {baseSalt.latinName}{' '}
                          <span className="font-mono text-xs text-[var(--text-muted)]">({baseSalt.chemicalFormula})</span>
                        </h3>
                        <p className="text-[11px] text-[var(--text-muted)]">{baseSalt.commonName[editLang]}</p>
                      </div>
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/15 text-amber-800 dark:text-amber-300">
                        Editing {editLang}
                      </span>
                    </div>

                    <FieldInput
                      label={`Tagline (${editLang.toUpperCase()})`}
                      value={saltPatch.tagline?.[editLang] ?? baseSalt.tagline[editLang]}
                      onChange={(v) => updateSaltText('tagline', v)}
                    />
                    <FieldArea
                      label={`Psychological / Mind Profile (${editLang.toUpperCase()})`}
                      rows={2}
                      value={saltPatch.psychologicalMindProfile?.[editLang] ?? baseSalt.psychologicalMindProfile[editLang]}
                      onChange={(v) => updateSaltText('psychologicalMindProfile', v)}
                    />
                    <FieldArea
                      label={`Physiological Affinity (${editLang.toUpperCase()})`}
                      rows={2}
                      value={saltPatch.physiologicalAffinity?.[editLang] ?? baseSalt.physiologicalAffinity[editLang]}
                      onChange={(v) => updateSaltText('physiologicalAffinity', v)}
                    />
                    <FieldInput
                      label={`Ayurvedic Doshic Affinity (${editLang.toUpperCase()})`}
                      value={saltPatch.ayurvedicDoshicAffinity?.[editLang] ?? baseSalt.ayurvedicDoshicAffinity[editLang]}
                      onChange={(v) => updateSaltText('ayurvedicDoshicAffinity', v)}
                    />
                    <FieldArea
                      label={`Guiding Symptoms (One per line · ${editLang.toUpperCase()})`}
                      rows={4}
                      value={(saltPatch.guidingSymptoms?.[editLang] ?? baseSalt.guidingSymptoms[editLang]).join('\n')}
                      onChange={updateSaltSymptoms}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <FieldArea
                        label={`Aggravation / Worse (One per line · ${editLang.toUpperCase()})`}
                        rows={2}
                        value={(saltPatch.modalities?.aggravation?.[editLang] ?? baseSalt.modalities.aggravation[editLang]).join('\n')}
                        onChange={(v) => updateSaltModality('aggravation', v)}
                      />
                      <FieldArea
                        label={`Amelioration / Better (One per line · ${editLang.toUpperCase()})`}
                        rows={2}
                        value={(saltPatch.modalities?.amelioration?.[editLang] ?? baseSalt.modalities.amelioration[editLang]).join('\n')}
                        onChange={(v) => updateSaltModality('amelioration', v)}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <FieldArea
                        label={`3X Dosage (${editLang.toUpperCase()})`}
                        rows={2}
                        value={saltPatch.constitutionalDosageGuide?.potency3X?.[editLang] ?? baseSalt.constitutionalDosageGuide.potency3X[editLang]}
                        onChange={(v) => updateSaltPotency('potency3X', v)}
                      />
                      <FieldArea
                        label={`6X Dosage (${editLang.toUpperCase()})`}
                        rows={2}
                        value={saltPatch.constitutionalDosageGuide?.potency6X?.[editLang] ?? baseSalt.constitutionalDosageGuide.potency6X[editLang]}
                        onChange={(v) => updateSaltPotency('potency6X', v)}
                      />
                      <FieldArea
                        label={`12X Dosage (${editLang.toUpperCase()})`}
                        rows={2}
                        value={saltPatch.constitutionalDosageGuide?.potency12X?.[editLang] ?? baseSalt.constitutionalDosageGuide.potency12X[editLang]}
                        onChange={(v) => updateSaltPotency('potency12X', v)}
                      />
                      <FieldArea
                        label={`200X Dosage (${editLang.toUpperCase()})`}
                        rows={2}
                        value={saltPatch.constitutionalDosageGuide?.potency200X?.[editLang] ?? baseSalt.constitutionalDosageGuide.potency200X[editLang]}
                        onChange={(v) => updateSaltPotency('potency200X', v)}
                      />
                    </div>
                    <FieldArea
                      label={`Extra Admin Clinical Note (${editLang.toUpperCase()})`}
                      rows={2}
                      value={saltPatch.clinicalNotes?.[editLang] ?? ''}
                      onChange={(v) => updateSaltText('clinicalNotes', v)}
                      placeholder="Optional extra clinical reference note..."
                    />
                  </div>
                </div>
              )}

              {/* ========== TAB 2: BIO-COMBINATIONS BC 1–28 ========== */}
              {activeTab === 'bcs' && (
                <div className="space-y-3 text-xs">
                  <div className="max-h-32 overflow-y-auto flex flex-wrap gap-1.5 p-2 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]">
                    {filteredBcs.map((bc) => {
                      const edited = Boolean(draftOverrides.bioCombinations?.[bc.code]);
                      const selected = bc.code === baseBc.code;
                      return (
                        <button
                          key={bc.code}
                          type="button"
                          onClick={() => setSelectedBcCode(bc.code)}
                          className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold cursor-pointer ${
                            selected
                              ? 'bg-amber-600 text-white border-amber-700'
                              : edited
                              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-800 dark:text-emerald-300'
                              : 'bg-[var(--bg-card)] border-[var(--border-color)] text-[var(--text-main)]'
                          }`}
                        >
                          {bc.code}
                        </button>
                      );
                    })}
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-3">
                    <div className="border-b border-[var(--border-color)] pb-2 space-y-1">
                      <h3 className="text-sm font-bold font-serif">
                        {baseBc.code} · {bcPatch.title?.[editLang] ?? baseBc.title[editLang]}
                      </h3>
                      <div className="flex flex-wrap gap-1">
                        {baseBc.composition.map((comp) => (
                          <span
                            key={comp.saltId}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-color)]"
                          >
                            {comp.saltId} {comp.potency}
                          </span>
                        ))}
                      </div>
                    </div>

                    <FieldInput
                      label={`Title (${editLang.toUpperCase()})`}
                      value={bcPatch.title?.[editLang] ?? baseBc.title[editLang]}
                      onChange={(v) => updateBcText('title', v)}
                    />
                    <FieldArea
                      label={`Indications (One per line · ${editLang.toUpperCase()})`}
                      rows={4}
                      value={(bcPatch.indications?.[editLang] ?? baseBc.indications[editLang]).join('\n')}
                      onChange={updateBcIndications}
                    />
                    <FieldArea
                      label={`Dosage (${editLang.toUpperCase()})`}
                      rows={2}
                      value={bcPatch.dosage?.[editLang] ?? baseBc.dosage[editLang]}
                      onChange={(v) => updateBcText('dosage', v)}
                    />
                    <FieldArea
                      label={`Clinical Note (${editLang.toUpperCase()})`}
                      rows={2}
                      value={bcPatch.clinicalNote?.[editLang] ?? baseBc.clinicalNote[editLang]}
                      onChange={(v) => updateBcText('clinicalNote', v)}
                    />
                  </div>
                </div>
              )}

              {/* ========== TAB 3: FACE DIAGNOSIS SIGNS ========== */}
              {activeTab === 'face' && (
                <div className="space-y-3 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                        Select Facial Sign ({filteredFaces.length})
                      </label>
                      <select
                        value={baseFace.id}
                        onChange={(e) => setSelectedFaceId(e.target.value)}
                        className="w-full min-h-[40px] px-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-semibold"
                      >
                        {filteredFaces.map((f) => (
                          <option key={f.id} value={f.id}>
                            [{f.zone}] {f.signName[editLang].slice(0, 48)}
                            {draftOverrides.facialSigns?.[f.id] ? ' (Edited)' : ''}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                        Mapped Deficiency Salt
                      </label>
                      <select
                        value={facePatch.saltDeficiencyId || baseFace.saltDeficiencyId}
                        onChange={(e) => updateFaceSalt(e.target.value)}
                        className="w-full min-h-[40px] px-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-semibold"
                      >
                        {TISSUE_SALTS.map((s) => (
                          <option key={s.id} value={s.id}>
                            #{s.number} {s.latinName}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-3">
                    <FieldInput
                      label={`Zone Label (${editLang.toUpperCase()})`}
                      value={facePatch.zoneLabel?.[editLang] ?? baseFace.zoneLabel[editLang]}
                      onChange={(v) => updateFaceText('zoneLabel', v)}
                    />
                    <FieldInput
                      label={`Sign Name (${editLang.toUpperCase()})`}
                      value={facePatch.signName?.[editLang] ?? baseFace.signName[editLang]}
                      onChange={(v) => updateFaceText('signName', v)}
                    />
                    <FieldArea
                      label={`Visual Description (${editLang.toUpperCase()})`}
                      rows={3}
                      value={facePatch.visualDescription?.[editLang] ?? baseFace.visualDescription[editLang]}
                      onChange={(v) => updateFaceText('visualDescription', v)}
                    />
                    <FieldArea
                      label={`Clinical Pathology (${editLang.toUpperCase()})`}
                      rows={2}
                      value={facePatch.clinicalPathology?.[editLang] ?? baseFace.clinicalPathology[editLang]}
                      onChange={(v) => updateFaceText('clinicalPathology', v)}
                    />
                    <FieldArea
                      label={`Restoration Tip (${editLang.toUpperCase()})`}
                      rows={2}
                      value={facePatch.restorationTip?.[editLang] ?? baseFace.restorationTip[editLang]}
                      onChange={(v) => updateFaceText('restorationTip', v)}
                    />
                  </div>
                </div>
              )}

              {/* ========== TAB 4: TONGUE DIAGNOSIS SIGNS ========== */}
              {activeTab === 'tongue' && (
                <div className="space-y-3 text-xs">
                  <div className="flex flex-wrap gap-1.5">
                    {filteredTongues.map((tSign) => {
                      const selected = tSign.id === baseTongue.id;
                      const edited = Boolean(draftOverrides.tongueSigns?.[tSign.id]);
                      return (
                        <button
                          key={tSign.id}
                          type="button"
                          onClick={() => setSelectedTongueId(tSign.id)}
                          className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer ${
                            selected
                              ? 'bg-amber-600 text-white border-amber-700'
                              : edited
                              ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-800 dark:text-emerald-300'
                              : 'bg-[var(--bg-card-sub)] border-[var(--border-color)]'
                          }`}
                        >
                          <span
                            className="w-3 h-3 rounded-full border border-black/25 shrink-0"
                            style={{ backgroundColor: tSign.swatchHex }}
                          />
                          <span>{tSign.shortLabel[editLang].slice(0, 26)}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div>
                        <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                          Primary Salt
                        </label>
                        <select
                          value={tonguePatch.primarySaltId || baseTongue.primarySaltId}
                          onChange={(e) => updateTongueMeta({ primarySaltId: e.target.value })}
                          className="w-full min-h-[38px] px-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-xs"
                        >
                          {TISSUE_SALTS.map((s) => (
                            <option key={s.id} value={s.id}>
                              #{s.number} {s.latinName}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                          Secondary Salt (Optional)
                        </label>
                        <select
                          value={tonguePatch.secondarySaltId ?? baseTongue.secondarySaltId ?? ''}
                          onChange={(e) => updateTongueMeta({ secondarySaltId: e.target.value || undefined })}
                          className="w-full min-h-[38px] px-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-xs"
                        >
                          <option value="">None</option>
                          {TISSUE_SALTS.map((s) => (
                            <option key={s.id} value={s.id}>
                              #{s.number} {s.latinName}
                            </option>
                          ))}
                        </select>
                      </div>
                      <FieldInput
                        label="Bio-Comb Codes (comma-separated)"
                        value={(tonguePatch.bcCodes ?? baseTongue.bcCodes).join(', ')}
                        onChange={(v) => updateTongueMeta({ bcCodes: splitCsv(v) })}
                      />
                    </div>

                    <FieldInput
                      label={`Short Label (${editLang.toUpperCase()})`}
                      value={tonguePatch.shortLabel?.[editLang] ?? baseTongue.shortLabel[editLang]}
                      onChange={(v) => updateTongueText('shortLabel', v)}
                    />
                    <FieldArea
                      label={`Appearance (${editLang.toUpperCase()})`}
                      rows={2}
                      value={tonguePatch.appearance?.[editLang] ?? baseTongue.appearance[editLang]}
                      onChange={(v) => updateTongueText('appearance', v)}
                    />
                    <FieldArea
                      label={`Taste / Sensation (${editLang.toUpperCase()})`}
                      rows={2}
                      value={tonguePatch.tasteOrSensation?.[editLang] ?? baseTongue.tasteOrSensation[editLang]}
                      onChange={(v) => updateTongueText('tasteOrSensation', v)}
                    />
                    <FieldArea
                      label={`Clinical Basis (${editLang.toUpperCase()})`}
                      rows={2}
                      value={tonguePatch.clinicalBasis?.[editLang] ?? baseTongue.clinicalBasis[editLang]}
                      onChange={(v) => updateTongueText('clinicalBasis', v)}
                    />
                    <FieldArea
                      label={`Diet & Hygiene Guidance (${editLang.toUpperCase()})`}
                      rows={2}
                      value={tonguePatch.dietGuidance?.[editLang] ?? baseTongue.dietGuidance[editLang]}
                      onChange={(v) => updateTongueText('dietGuidance', v)}
                    />
                  </div>
                </div>
              )}

              {/* ========== TAB 5: GLOBAL DOSAGE GUIDELINES ========== */}
              {activeTab === 'dosage' && (
                <div className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-3 text-xs">
                  <div className="border-b border-[var(--border-color)] pb-2">
                    <h3 className="text-sm font-bold font-serif">
                      Global Dosage & Potency Guidelines ({editLang.toUpperCase()})
                    </h3>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      Pre-populated clinical dosing rules across Adults, Children, Infants, and Potencies 3X–200X.
                    </p>
                  </div>
                  {(
                    [
                      ['adult', 'Adult Standard Dosage'],
                      ['child', 'Child Dosage (5–12 yrs)'],
                      ['infant', 'Infant / Toddler Safety (0–5 yrs)'],
                      ['generalRule', 'General Administration Rules'],
                      ['potency3X', 'Potency 3X Guideline'],
                      ['potency6X', 'Potency 6X Guideline'],
                      ['potency12X', 'Potency 12X Guideline'],
                      ['potency200X', 'Potency 200X Guideline'],
                    ] as Array<[keyof AdminDosageGuidelines, string]>
                  ).map(([key, label]) => (
                    <FieldArea
                      key={key}
                      label={`${label} (${editLang.toUpperCase()})`}
                      rows={2}
                      value={
                        draftOverrides.dosageGuidelines?.[key]?.[editLang] ??
                        DEFAULT_DOSAGE_GUIDELINES[key][editLang]
                      }
                      onChange={(v) => updateDosageGuideline(key, v)}
                    />
                  ))}
                </div>
              )}

              {/* ========== TAB 6: VEDA ASSISTANT KNOWLEDGE RULES ========== */}
              {activeTab === 'rules' && (
                <div className="space-y-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {activeRules.map((rule, idx) => (
                        <button
                          key={rule.id}
                          type="button"
                          onClick={() => setSelectedRuleIdx(idx)}
                          className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold cursor-pointer flex items-center gap-1.5 ${
                            idx === safeRuleIdx
                              ? 'bg-amber-600 text-white border-amber-700'
                              : rule.enabled
                              ? 'bg-[var(--bg-card-sub)] border-[var(--border-color)]'
                              : 'bg-[var(--bg-card-sub)] border-[var(--border-color)] opacity-50 line-through'
                          }`}
                        >
                          <span>{rule.label}</span>
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={handleAddRule}
                      className="min-h-[34px] px-3 rounded-xl bg-teal-800 text-white text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Rule</span>
                    </button>
                  </div>

                  {currentRule && (
                    <div className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-color)] pb-2">
                        <label className="flex items-center gap-2 font-semibold cursor-pointer">
                          <input
                            type="checkbox"
                            checked={currentRule.enabled}
                            onChange={(e) =>
                              updateRulesList((list) =>
                                list.map((r, i) => (i === safeRuleIdx ? { ...r, enabled: e.target.checked } : r))
                              )
                            }
                            className="w-4 h-4 accent-teal-800"
                          />
                          <span>Rule Enabled in Veda Assistant</span>
                        </label>
                        {activeRules.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleDeleteRule(safeRuleIdx)}
                            className="min-h-[32px] px-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <FieldInput
                          label="Rule Label"
                          value={currentRule.label}
                          onChange={(v) =>
                            updateRulesList((list) =>
                              list.map((r, i) => (i === safeRuleIdx ? { ...r, label: v } : r))
                            )
                          }
                        />
                        <div>
                          <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                            Symptom Domain
                          </label>
                          <select
                            value={currentRule.domain}
                            onChange={(e) =>
                              updateRulesList((list) =>
                                list.map((r, i) =>
                                  i === safeRuleIdx
                                    ? { ...r, domain: e.target.value as AssistantRuleDomain }
                                    : r
                                )
                              )
                            }
                            className="w-full min-h-[38px] px-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-xs"
                          >
                            {RULE_DOMAINS.map((d) => (
                              <option key={d.id} value={d.id}>
                                {d.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <FieldArea
                        label="Trigger Keywords (comma-separated, EN / HI / PA)"
                        rows={2}
                        value={currentRule.keywords.join(', ')}
                        onChange={(v) =>
                          updateRulesList((list) =>
                            list.map((r, i) =>
                              i === safeRuleIdx ? { ...r, keywords: splitCsv(v) } : r
                            )
                          )
                        }
                      />

                      <div>
                        <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1.5">
                          Linked Tissue Salts (tap to toggle)
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {TISSUE_SALTS.map((s) => {
                            const active = currentRule.saltIds.includes(s.id);
                            return (
                              <button
                                key={s.id}
                                type="button"
                                onClick={() => toggleRuleSalt(s.id)}
                                className={`px-2 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer ${
                                  active
                                    ? 'bg-teal-800 text-white border-teal-900'
                                    : 'bg-[var(--bg-card)] border-[var(--border-color)]'
                                }`}
                              >
                                {s.latinName}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <FieldInput
                        label="Linked Bio-Combinations (comma-separated, e.g., BC-11, BC-6)"
                        value={currentRule.bcCodes.join(', ')}
                        onChange={(v) =>
                          updateRulesList((list) =>
                            list.map((r, i) =>
                              i === safeRuleIdx ? { ...r, bcCodes: splitCsv(v) } : r
                            )
                          )
                        }
                      />

                      <FieldArea
                        label={`Assistant Guidance Note (${editLang.toUpperCase()})`}
                        rows={2}
                        value={currentRule.guidance[editLang] ?? ''}
                        onChange={(v) =>
                          updateRulesList((list) =>
                            list.map((r, i) =>
                              i === safeRuleIdx
                                ? { ...r, guidance: { ...r.guidance, [editLang]: v } }
                                : r
                            )
                          )
                        }
                      />
                    </div>
                  )}
                </div>
              )}

              {/* ========== TAB 7: CUSTOM AMRIT VANI ENTRIES ========== */}
              {activeTab === 'vanis' && (
                <div className="space-y-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {customVanisList.length === 0 ? (
                        <span className="text-[11px] text-[var(--text-muted)] py-1.5">
                          {editLang === 'hi'
                            ? 'अभी कोई अतिरिक्त अमृत वाणी प्रविष्टि नहीं है। नई वाणी जोड़ें या डेटा आयात करें।'
                            : editLang === 'pa'
                            ? 'ਅਜੇ ਕੋਈ ਵਾਧੂ ਅੰਮ੍ਰਿਤ ਬਾਣੀ ਦਰਜ ਨਹੀਂ ਹੈ। ਨਵੀਂ ਬਾਣੀ ਜੋੜੋ ਜਾਂ ਡੇਟਾ ਇੰਪੋਰਟ ਕਰੋ।'
                            : 'No custom Amrit Vani entries yet. Add one below or import from JSON.'}
                        </span>
                      ) : (
                        customVanisList.map((v, idx) => (
                          <button
                            key={v.id}
                            type="button"
                            onClick={() => setSelectedVaniIdx(idx)}
                            className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold cursor-pointer ${
                              idx === safeVaniIdx
                                ? 'bg-amber-600 text-white border-amber-700'
                                : 'bg-[var(--bg-card-sub)] border-[var(--border-color)]'
                            }`}
                          >
                            {v.title[editLang] || v.title.hi || v.title.en}
                          </button>
                        ))
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={handleAddCustomVani}
                      className="min-h-[34px] px-3 rounded-xl bg-teal-800 text-white text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>
                        {editLang === 'hi'
                          ? 'नई अमृत वाणी जोड़ें'
                          : editLang === 'pa'
                          ? 'ਨਵੀਂ ਅੰਮ੍ਰਿਤ ਬਾਣੀ ਜੋੜੋ'
                          : 'Add Custom Vani'}
                      </span>
                    </button>
                  </div>

                  {currentVani && (
                    <div className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-3">
                      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-color)] pb-2">
                        <span className="text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                          {editLang === 'hi'
                            ? 'पावन वर्तनी: सतगुरु · सत्यनाम · साहेब'
                            : editLang === 'pa'
                            ? 'ਪਵਿੱਤਰ ਸ਼ਬਦ: ਸਤਗੁਰੂ · ਸਤਯਨਾਮ · ਸਾਹੇਬ'
                            : 'Sacred Spelling: Satguru · Satyanaam · Saheb'}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteVani(safeVaniIdx)}
                          className="min-h-[30px] px-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>
                            {editLang === 'hi' ? 'हटाएं' : editLang === 'pa' ? 'ਹਟਾਓ' : 'Delete'}
                          </span>
                        </button>
                      </div>

                      <FieldInput
                        label={
                          editLang === 'hi'
                            ? 'वाणी शीर्षक (हिन्दी)'
                            : editLang === 'pa'
                            ? 'ਬਾਣੀ ਸਿਰਲੇਖ (ਪੰਜਾਬੀ)'
                            : 'Vani Title (EN)'
                        }
                        value={currentVani.title[editLang] ?? ''}
                        onChange={(v) => handleUpdateVaniField('title', v)}
                      />
                      <FieldArea
                        label={
                          editLang === 'hi'
                            ? 'मूल दोहा / वाणी पाठ (हिन्दी)'
                            : editLang === 'pa'
                            ? 'ਮੂਲ ਦੋਹਾ / ਬਾਣੀ ਪਾਠ (ਪੰਜਾਬੀ)'
                            : 'Sacred Couplet / Vani Text (EN)'
                        }
                        rows={2}
                        value={currentVani.vaniText[editLang] ?? ''}
                        onChange={(v) => handleUpdateVaniField('vaniText', v)}
                      />
                      <FieldArea
                        label={
                          editLang === 'hi'
                            ? 'सरल भावार्थ (हिन्दी)'
                            : editLang === 'pa'
                            ? 'ਸਰਲ ਭਾਵਅਰਥ (ਪੰਜਾਬੀ)'
                            : 'Inner Meaning / Bhavarth (EN)'
                        }
                        rows={2}
                        value={currentVani.bhavarth[editLang] ?? ''}
                        onChange={(v) => handleUpdateVaniField('bhavarth', v)}
                      />
                      <FieldArea
                        label={
                          editLang === 'hi'
                            ? 'आरोग्य व स्वास्थ्य चिंतन (हिन्दी)'
                            : editLang === 'pa'
                            ? 'ਸਿਹਤ ਤੇ ਤੰਦਰੁਸਤੀ ਸੂਝ (ਪੰਜਾਬੀ)'
                            : 'Health & Cellular Wisdom (EN)'
                        }
                        rows={2}
                        value={currentVani.healthWisdom[editLang] ?? ''}
                        onChange={(v) => handleUpdateVaniField('healthWisdom', v)}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* ========== TAB 8: TWO-WAY EXPORT DATA (JSON / CODE) & IMPORT JSON ========== */}
              {activeTab === 'json' && (
                <div className="space-y-4 text-xs">
                  {/* Pure Trilingual APK-to-GitHub Workflow Instruction Note */}
                  <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/35 text-[var(--text-main)] space-y-1.5">
                    <div className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-300">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>
                        {editLang === 'hi'
                          ? 'स्थानीय उपकरण एवं वैश्विक प्रकाशन निर्देश'
                          : editLang === 'pa'
                          ? 'ਸਥਾਨਕ ਡਿਵਾਈਸ ਅਤੇ ਵਿਸ਼ਵ-ਵਿਆਪੀ ਪ੍ਰਕਾਸ਼ਨ ਸੂਚਨਾ'
                          : 'Device-Local APK Storage & Global Release Note'}
                      </span>
                    </div>
                    <p className="text-[11.5px] leading-relaxed text-[var(--text-main)]">
                      {editLang === 'hi'
                        ? 'इस मोबाइल ऐप में जोड़े गए ऊतक लवण के विशेष नोट्स, बायोकॉम्बिनेशन संयोजन या अमृत वाणी प्रविष्टियाँ केवल इसी स्थानीय उपकरण पर सुरक्षित रहती हैं, जब तक कि आप इन्हें नीचे से डेटा प्रतिलिपि या डेटा संचिका रूप में निर्यात करके गूगल एआई स्टूडियो के माध्यम से गिटहब पर वैश्विक जीवंत प्रकाशन हेतु न भेजें।'
                        : editLang === 'pa'
                        ? 'ਇਸ ਮੋਬਾਈਲ ਐਪ ਵਿੱਚ ਸਹੇਜੇ ਗਏ ਟਿਸ਼ੂ ਲੂਣ ਦੇ ਨੋਟਸ, ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ਜਾਂ ਅੰਮ੍ਰਿਤ ਬਾਣੀ ਦੀਆਂ ਐਂਟਰੀਆਂ ਕੇਵਲ ਇਸੇ ਸਥਾਨਕ ਡਿਵਾਈਸ ਉੱਤੇ ਰਹਿੰਦੀਆਂ ਹਨ, ਜਦੋਂ ਤੱਕ ਤੁਸੀਂ ਇਨ੍ਹਾਂ ਨੂੰ ਹੇਠਾਂ ਦਿੱਤੇ ਬਟਨਾਂ ਰਾਹੀਂ ਡੇਟਾ ਕਾਪੀ ਜਾਂ ਫ਼ਾਈਲ ਡਾਊਨਲੋਡ ਕਰਕੇ ਗੂਗਲ ਏਆਈ ਸਟੂਡੀਓ ਰਾਹੀਂ ਗਿੱਟਹਬ ਤੇ ਲਾਈਵ ਪ੍ਰਕਾਸ਼ਨ ਲਈ ਨਹੀਂ ਭੇਜਦੇ।'
                        : 'Entries saved inside this APK (custom Tissue Salt notes, Bio-Combination edits, or Amrit Vani entries) stay strictly on this local device until you Export Data (Copy JSON or Download .json) and push them via Google AI Studio to GitHub for global live release.'}
                    </p>
                  </div>

                  {/* Export Controls */}
                  <div className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold font-serif">
                          {editLang === 'hi'
                            ? 'डेटा निर्यात (प्रतिलिपि / संचिका डाउनलोड)'
                            : editLang === 'pa'
                            ? 'ਡੇਟਾ ਐਕਸਪੋਰਟ (ਕਾਪੀ / ਫ਼ਾਈਲ ਡਾਊਨਲੋਡ)'
                            : 'Export Data (JSON / Code)'}
                        </h3>
                        <p className="text-[11px] text-[var(--text-muted)]">
                          {editLang === 'hi'
                            ? 'सभी अनुकूलित लवण नोट्स, संयोजन व अमृत वाणी एक साथ निर्यात करें।'
                            : editLang === 'pa'
                            ? 'ਸਾਰੇ ਖਾਸ ਲੂਣ ਨੋਟਸ, ਸੰਯੋਜਨ ਅਤੇ ਅੰਮ੍ਰਿਤ ਬਾਣੀ ਇਕੱਠੇ ਐਕਸਪੋਰਟ ਕਰੋ।'
                            : 'Export custom Tissue Salt notes, Bio-Combinations, and Amrit Vani entries together.'}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <div className="inline-flex p-0.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]">
                          <button
                            type="button"
                            onClick={() => setExportFormat('json')}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                              exportFormat === 'json'
                                ? 'bg-amber-600 text-white'
                                : 'text-[var(--text-muted)]'
                            }`}
                          >
                            {editLang === 'hi' ? 'डेटा प्रारूप' : editLang === 'pa' ? 'ਡੇਟਾ ਰੂਪ' : 'JSON'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setExportFormat('code')}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer ${
                              exportFormat === 'code'
                                ? 'bg-amber-600 text-white'
                                : 'text-[var(--text-muted)]'
                            }`}
                          >
                            <Code2 className="w-3 h-3" />
                            <span>{editLang === 'hi' ? 'कोड प्रारूप' : editLang === 'pa' ? 'ਕੋਡ ਰੂਪ' : 'Code'}</span>
                          </button>
                        </div>
                        <label className="flex items-center gap-1.5 text-[11px] font-semibold cursor-pointer">
                          <input
                            type="checkbox"
                            checked={exportFullSnapshot}
                            onChange={(e) => setExportFullSnapshot(e.target.checked)}
                            className="w-4 h-4 accent-amber-600"
                          />
                          <span>
                            {editLang === 'hi'
                              ? 'सम्पूर्ण डेटा शामिल करें'
                              : editLang === 'pa'
                              ? 'ਪੂਰਾ ਡੇਟਾ ਸ਼ਾਮਲ ਕਰੋ'
                              : 'Full snapshot'}
                          </span>
                        </label>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={handleCopyJson}
                        className="min-h-[40px] px-4 rounded-xl bg-teal-800 hover:bg-teal-900 text-white font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        {copiedJson ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        <span>
                          {copiedJson
                            ? editLang === 'hi'
                              ? 'प्रतिलिपि हो गई!'
                              : editLang === 'pa'
                              ? 'ਕਾਪੀ ਹੋ ਗਿਆ!'
                              : 'Copied!'
                            : editLang === 'hi'
                            ? exportFormat === 'code'
                              ? 'डेटा निर्यात (कोड प्रतिलिपि)'
                              : 'डेटा निर्यात (प्रतिलिपि करें)'
                            : editLang === 'pa'
                            ? exportFormat === 'code'
                              ? 'ਡੇਟਾ ਐਕਸਪੋਰਟ (ਕੋਡ ਕਾਪੀ)'
                              : 'ਡੇਟਾ ਐਕਸਪੋਰਟ (ਕਾਪੀ ਕਰੋ)'
                            : exportFormat === 'code'
                            ? 'Export Data (Copy Code)'
                            : 'Export Data (Copy JSON)'}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={handleDownloadJson}
                        className="min-h-[40px] px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>
                          {editLang === 'hi'
                            ? 'डेटा फ़ाइल डाउनलोड करें'
                            : editLang === 'pa'
                            ? 'ਡੇਟਾ ਫ਼ਾਈਲ ਡਾਊਨਲੋਡ ਕਰੋ'
                            : 'Download .json'}
                        </span>
                      </button>
                    </div>

                    <textarea
                      readOnly
                      rows={8}
                      value={exportDisplayText}
                      className="w-full p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] font-mono text-[11px] leading-relaxed"
                    />
                  </div>

                  {/* Two-Way Import JSON (Upload File OR Paste Text) */}
                  <div className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-bold text-xs">
                        {editLang === 'hi'
                          ? 'डेटा आयात (फ़ाइल चुनें या पाठ चिपकाएं)'
                          : editLang === 'pa'
                          ? 'ਡੇਟਾ ਇੰਪੋਰਟ (ਫ਼ਾਈਲ ਚੁਣੋ ਜਾਂ ਪੇਸਟ ਕਰੋ)'
                          : 'Import JSON (Paste or Upload .json)'}
                      </h4>
                      <button
                        type="button"
                        onClick={() => fileImportRef.current?.click()}
                        className="min-h-[36px] px-3.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-500 font-semibold flex items-center gap-1.5 cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5 text-amber-600" />
                        <span>
                          {editLang === 'hi'
                            ? 'फ़ाइल से आयात करें'
                            : editLang === 'pa'
                            ? 'ਫ਼ਾਈਲ ਤੋਂ ਇੰਪੋਰਟ ਕਰੋ'
                            : 'Upload .json File'}
                        </span>
                      </button>
                    </div>
                    <textarea
                      rows={3}
                      value={pasteJsonText}
                      onChange={(e) => setPasteJsonText(e.target.value)}
                      placeholder={
                        editLang === 'hi'
                          ? 'निर्यातित डेटा (लवण नोट्स, संयोजन या अमृत वाणी) यहाँ चिपकाएं...'
                          : editLang === 'pa'
                          ? 'ਐਕਸਪੋਰਟ ਕੀਤਾ ਡੇਟਾ (ਲੂਣ ਨੋਟਸ, ਸੰਯੋਜਨ ਜਾਂ ਅੰਮ੍ਰਿਤ ਬਾਣੀ) ਇੱਥੇ ਪੇਸਟ ਕਰੋ...'
                          : 'Paste exported JSON ({ "salts": {...}, "bioCombinations": {...}, "customVanis": [...] }) here...'
                      }
                      className="w-full p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] font-mono text-[11px]"
                    />
                    <button
                      type="button"
                      disabled={!pasteJsonText.trim()}
                      onClick={() => handleImportJsonText(pasteJsonText, 'pasted JSON')}
                      className="min-h-[38px] px-4 rounded-xl bg-[var(--accent-primary)] text-white font-bold disabled:opacity-45 cursor-pointer"
                    >
                      {editLang === 'hi'
                        ? 'डेटा आयात करें व लागू करें'
                        : editLang === 'pa'
                        ? 'ਡੇਟਾ ਇੰਪੋਰਟ ਤੇ ਲਾਗੂ ਕਰੋ'
                        : 'Import JSON'}
                    </button>
                  </div>

                  {/* Collapsible Publish to GitHub (Permanent Sync) */}
                  <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setGithubOpen((v) => !v)}
                      className="w-full min-h-[46px] px-3.5 py-2.5 flex items-center justify-between text-xs font-bold cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <UploadCloud className="w-4 h-4 text-amber-600" />
                        <span>
                          {editLang === 'hi'
                            ? 'सीधा गिटहब कमिट व सिंक (वैकल्पिक स्थायी बैकअप)'
                            : editLang === 'pa'
                            ? 'ਸਿੱਧਾ ਗਿੱਟਹਬ ਕਮਿਟ ਤੇ ਸਿੰਕ (ਵਿਕਲਪਿਕ ਸਥਾਈ ਬੈਕਅੱਪ)'
                            : 'Direct GitHub Commit (Optional Permanent Sync)'}
                        </span>
                      </span>
                      {githubOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>

                    {githubOpen && (
                      <div className="p-3.5 pt-1 border-t border-[var(--border-color)] space-y-3 text-xs">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <FieldInput
                            label={editLang === 'hi' ? 'स्वामी (Owner)' : editLang === 'pa' ? 'ਮਾਲਕ (Owner)' : 'Owner'}
                            value={ghOwner}
                            onChange={setGhOwner}
                            mono
                          />
                          <FieldInput
                            label={editLang === 'hi' ? 'रिपॉजिटरी (Repository)' : editLang === 'pa' ? 'ਰਿਪੋਜ਼ਟਰੀ (Repository)' : 'Repository'}
                            value={ghRepo}
                            onChange={setGhRepo}
                            mono
                          />
                          <FieldInput
                            label={editLang === 'hi' ? 'शाखा (Branch)' : editLang === 'pa' ? 'ਬ੍ਰਾਂਚ (Branch)' : 'Branch'}
                            value={ghBranch}
                            onChange={setGhBranch}
                            mono
                          />
                          <FieldInput
                            label={editLang === 'hi' ? 'फ़ाइल पथ (Path)' : editLang === 'pa' ? 'ਫ਼ਾਈਲ ਪਥ (Path)' : 'File Path'}
                            value={ghPath}
                            onChange={setGhPath}
                            mono
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] text-[var(--text-muted)] mb-1">
                            {editLang === 'hi'
                              ? 'गिटहब पर्सनल एक्सेस टोकन (ghp_...)'
                              : editLang === 'pa'
                              ? 'ਗਿੱਟਹਬ ਪਰਸਨਲ ਐਕਸੈਸ ਟੋਕਨ (ghp_...)'
                              : 'GitHub Personal Access Token (ghp_...)'}
                          </label>
                          <div className="flex items-center gap-2">
                            <input
                              type={showToken ? 'text' : 'password'}
                              value={ghToken}
                              onChange={(e) => handleSaveTokenLocal(e.target.value)}
                              placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                              className="flex-1 px-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] font-mono"
                            />
                            <button
                              type="button"
                              onClick={() => setShowToken((v) => !v)}
                              className="min-w-[40px] min-h-[38px] rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] flex items-center justify-center cursor-pointer"
                              aria-label={showToken ? 'Hide token' : 'Show token'}
                            >
                              {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                          <button
                            type="button"
                            disabled={isCheckingSync || isPublishing}
                            onClick={handleCheckSyncStatus}
                            className="min-h-[42px] px-3.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-400 text-[var(--text-main)] font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55 transition-colors"
                          >
                            {isCheckingSync ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin text-amber-600" />
                                <span>
                                  {editLang === 'hi'
                                    ? 'जांच हो रही है...'
                                    : editLang === 'pa'
                                    ? 'ਜਾਂਚ ਹੋ ਰਹੀ ਹੈ...'
                                    : 'Checking Status...'}
                                </span>
                              </>
                            ) : (
                              <>
                                <Activity className="w-4 h-4 text-amber-600" />
                                <span>
                                  {editLang === 'hi'
                                    ? 'सिंक स्थिति जांचें'
                                    : editLang === 'pa'
                                    ? 'ਸਿੰਕ ਸਥਿਤੀ ਜਾਂਚੋ'
                                    : 'Check Sync Status'}
                                </span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            disabled={isPublishing || isCheckingSync}
                            onClick={handlePublishToGitHub}
                            className="min-h-[42px] px-4 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55 transition-colors"
                          >
                            {isPublishing ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>
                                  {editLang === 'hi'
                                    ? 'कमिट हो रहा है...'
                                    : editLang === 'pa'
                                    ? 'ਕਮਿਟ ਹੋ ਰਿਹਾ ਹੈ...'
                                    : 'Committing...'}
                                </span>
                              </>
                            ) : (
                              <>
                                <UploadCloud className="w-4 h-4" />
                                <span>
                                  {editLang === 'hi'
                                    ? 'गिटहब पर कमिट करें'
                                    : editLang === 'pa'
                                    ? 'ਗਿੱਟਹਬ ਤੇ ਕਮਿਟ ਕਰੋ'
                                    : 'Commit & Sync to GitHub'}
                                </span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Owner PIN Customization (Client-Side Only) */}
                  <form
                    onSubmit={handleSaveCustomPin}
                    className="p-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h4 className="text-xs font-bold flex items-center gap-1.5">
                          <Lock className="w-3.5 h-3.5 text-amber-600" />
                          <span>
                            {editLang === 'hi'
                              ? 'स्वामी सुरक्षा पिन'
                              : editLang === 'pa'
                              ? 'ਮਾਲਕ ਸੁਰੱਖਿਆ ਪਿੰਨ'
                              : 'Owner Access PIN'}
                          </span>
                        </h4>
                        <p className="text-[11px] text-[var(--text-muted)]">
                          {customPin
                            ? editLang === 'hi'
                              ? 'इस उपकरण पर व्यक्तिगत पिन सक्रिय है।'
                              : editLang === 'pa'
                              ? 'ਇਸ ਡਿਵਾਈਸ ਉੱਤੇ ਨਿੱਜੀ ਪਿੰਨ ਸਰਗਰਮ ਹੈ।'
                              : 'Custom PIN is active on this device.'
                            : editLang === 'hi'
                            ? 'मानक स्वामी पिन (7777) उपयोग में है।'
                            : editLang === 'pa'
                            ? 'ਮਿਆਰੀ ਮਾਲਕ ਪਿੰਨ (7777) ਵਰਤੋਂ ਵਿੱਚ ਹੈ।'
                            : 'Using default owner PIN (7777).'}
                        </p>
                      </div>
                      {customPin && (
                        <button
                          type="button"
                          onClick={handleResetCustomPin}
                          className="min-h-[32px] px-3 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-[11px] font-semibold cursor-pointer self-start sm:self-auto"
                        >
                          {editLang === 'hi'
                            ? 'मानक पर पुनर्स्थापित करें'
                            : editLang === 'pa'
                            ? 'ਮੂਲ ਪਿੰਨ ਮੁੜ ਲਾਗੂ ਕਰੋ'
                            : 'Reset to Default'}
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[11px] text-[var(--text-muted)] mb-1">
                          {editLang === 'hi'
                            ? 'नया पिन / पासफ़्रेज़'
                            : editLang === 'pa'
                            ? 'ਨਵਾਂ ਪਿੰਨ / ਪਾਸਫਰੇਜ਼'
                            : 'New PIN / Passphrase'}
                        </label>
                        <div className="flex items-center gap-1.5">
                          <input
                            type={showNewPin ? 'text' : 'password'}
                            value={newPinDraft}
                            onChange={(e) => setNewPinDraft(e.target.value)}
                            maxLength={32}
                            autoComplete="new-password"
                            autoCapitalize="none"
                            spellCheck={false}
                            placeholder={
                              editLang === 'hi'
                                ? 'न्यूनतम ४ अक्षर'
                                : editLang === 'pa'
                                ? 'ਘੱਟੋ-ਘੱਟ ੪ ਅੱਖਰ'
                                : 'Min 4 characters'
                            }
                            className="flex-1 px-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] font-mono"
                          />
                          <button
                            type="button"
                            onClick={() => setShowNewPin((v) => !v)}
                            className="min-w-[38px] min-h-[36px] rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] flex items-center justify-center cursor-pointer"
                            aria-label={showNewPin ? 'Hide new PIN' : 'Show new PIN'}
                          >
                            {showNewPin ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] text-[var(--text-muted)] mb-1">
                          {editLang === 'hi'
                            ? 'नए पिन की पुष्टि करें'
                            : editLang === 'pa'
                            ? 'ਨਵੇਂ ਪਿੰਨ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ'
                            : 'Confirm New PIN'}
                        </label>
                        <input
                          type={showNewPin ? 'text' : 'password'}
                          value={confirmPinDraft}
                          onChange={(e) => setConfirmPinDraft(e.target.value)}
                          maxLength={32}
                          autoComplete="new-password"
                          autoCapitalize="none"
                          spellCheck={false}
                          placeholder={
                            editLang === 'hi'
                              ? 'नया पिन पुनः दर्ज करें'
                              : editLang === 'pa'
                              ? 'ਨਵਾਂ ਪਿੰਨ ਦੁਬਾਰਾ ਦਰਜ ਕਰੋ'
                              : 'Repeat new PIN'
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] font-mono"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={!newPinDraft.trim() || !confirmPinDraft.trim()}
                      className="min-h-[38px] px-4 rounded-xl bg-teal-800 hover:bg-teal-900 text-white text-xs font-bold disabled:opacity-45 cursor-pointer"
                    >
                      {editLang === 'hi'
                        ? 'नया पिन सुरक्षित करें'
                        : editLang === 'pa'
                        ? 'ਨਵਾਂ ਪਿੰਨ ਸੁਰੱਖਿਅਤ ਕਰੋ'
                        : 'Save Custom PIN'}
                    </button>
                  </form>
                </div>
              )}

              {activeTab === 'audit' && (
                <div className="space-y-6">
                  {/* Part 1: Verified Source Reference Audit */}
                  <div className="p-4 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-3">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      <div>
                        <h3 className="text-sm font-bold text-[var(--text-main)]">
                          {editLang === 'hi'
                            ? 'निजी संदर्भ सत्यापन ऑडिट (कोई फ़ाइल सार्वजनिक नहीं)'
                            : editLang === 'pa'
                            ? 'ਨਿੱਜੀ ਹਵਾਲਾ ਤਸਦੀਕ ਆਡਿਟ (ਕੋਈ ਫਾਈਲ ਜਨਤਕ ਨਹੀਂ)'
                            : 'Private Reference Verification Audit (Zero Raw Files)'}
                        </h3>
                        <p className="text-[11px] text-[var(--text-muted)]">
                          {editLang === 'hi'
                            ? '६ शास्त्रीय स्रोत प्रलेख · आंतरिक विकास व सत्यापन हेतु केवल व्यवस्थापक दृश्य।'
                            : editLang === 'pa'
                            ? '6 ਸ਼ਾਸਤਰੀ ਸਰੋਤ ਦਸਤਾਵੇਜ਼ · ਸਿਰਫ਼ ਪ੍ਰਸ਼ਾਸਕ ਦ੍ਰਿਸ਼।'
                            : '6 classical sources audited · Admin verification view only.'}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 pt-1">
                      {VERIFIED_SOURCE_AUDIT.map((src) => {
                        const statusStyle =
                          src.status === 'rejected'
                            ? { color: '#b91c1c', borderColor: 'rgba(185,28,28,0.35)', bg: 'rgba(185,28,28,0.06)' }
                            : src.status === 'partial_corrected'
                            ? { color: '#b45309', borderColor: 'rgba(180,83,9,0.35)', bg: 'rgba(180,83,9,0.06)' }
                            : { color: '#15803d', borderColor: 'rgba(21,128,61,0.35)', bg: 'rgba(21,128,61,0.06)' };
                        return (
                          <div
                            key={src.id}
                            className="rounded-xl border p-3.5 space-y-1.5"
                            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="font-semibold text-xs sm:text-sm text-[var(--text-main)]">
                                {src.sourceLabel[editLang]}
                              </div>
                              <span
                                className="text-[11px] font-bold px-2 py-0.5 rounded border"
                                style={{
                                  color: statusStyle.color,
                                  borderColor: statusStyle.borderColor,
                                  backgroundColor: statusStyle.bg,
                                }}
                              >
                                {src.statusLabel[editLang]}
                              </span>
                            </div>
                            <p className="text-xs leading-relaxed text-[var(--text-main)]">
                              <strong>
                                {editLang === 'hi'
                                  ? 'स्वीकृत ज्ञान:'
                                  : editLang === 'pa'
                                  ? 'ਪ੍ਰਮਾਣਿਤ ਗਿਆਨ:'
                                  : 'Extracted Facts:'}
                              </strong>{' '}
                              {src.extracted[editLang]}
                            </p>
                            <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                              <strong>
                                {editLang === 'hi'
                                  ? 'अस्वीकृत या संशोधित:'
                                  : editLang === 'pa'
                                  ? 'ਰੱਦ ਜਾਂ ਸੁਧਾਰਿਆ:'
                                  : 'Excluded / Corrected:'}
                              </strong>{' '}
                              {src.excluded[editLang]}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Part 2: Private Chart Knowledge Registry */}
                  <div className="p-4 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-3">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                      <div>
                        <h3 className="text-sm font-bold text-[var(--text-main)]">
                          {editLang === 'hi'
                            ? 'निजी चार्ट ज्ञान रजिस्ट्री (कोई मूल इमेज सार्वजनिक नहीं)'
                            : editLang === 'pa'
                            ? 'ਨਿੱਜੀ ਚਾਰਟ ਗਿਆਨ ਰਜਿਸਟਰੀ (ਕੋਈ ਮੂਲ ਇਮੇਜ ਜਨਤਕ ਨਹੀਂ)'
                            : 'Private Chart Knowledge Registry (Zero Raw Images Exposed)'}
                        </h3>
                        <p className="text-[11px] text-[var(--text-muted)]">
                          {editLang === 'hi'
                            ? '१० आंतरिक संदर्भ चार्ट स्लॉट · संपूर्ण ज्ञान कोड रूप में सुरक्षित।'
                            : editLang === 'pa'
                            ? '10 ਅੰਦਰੂਨੀ ਸੰਦਰਭ ਚਾਰਟ ਸਲਾਟ · ਸੰਪੂਰਨ ਗਿਆਨ ਕੋਡ ਰੂਪ ਵਿੱਚ ਸੁਰੱਖਿਅਤ।'
                            : '10 internal reference chart slots · audited text-only status.'}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 pt-1">
                      {PRIVATE_CHART_KNOWLEDGE_SLOTS.map((rec) => {
                        const sourceText =
                          typeof rec.sourceLabel === 'object' && rec.sourceLabel !== null
                            ? (rec.sourceLabel as any)[editLang] || (rec.sourceLabel as any).en
                            : rec.sourceLabel;
                        return (
                          <div
                            key={rec.chartId}
                            className="p-3.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-2 text-xs"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-bold text-sm text-[var(--text-main)]">
                                {rec.topic[editLang]}
                              </span>
                              <span className="shrink-0 px-2.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30">
                                {editLang === 'hi' ? 'सत्यापित' : editLang === 'pa' ? 'ਤਸਦੀਕਸ਼ੁਦਾ' : 'Verified'}
                              </span>
                            </div>
                            <div className="text-[11px] font-medium text-amber-700 dark:text-amber-300">
                              {sourceText}
                            </div>
                            {rec.verifiedFacts.map((fact, idx) => (
                              <p key={idx} className="text-xs text-[var(--text-main)] leading-relaxed">
                                {fact[editLang]}
                              </p>
                            ))}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Persistent Bottom Action Bar */}
            <div className="px-4 py-2.5 border-t border-[var(--border-color)] bg-[var(--bg-card-sub)] flex flex-wrap items-center justify-between gap-2 shrink-0">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleSaveLocalPreview}
                  className="min-h-[38px] px-3.5 rounded-xl bg-teal-800 hover:bg-teal-900 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>
                    {editLang === 'hi'
                      ? 'तुरंत लागू करें'
                      : editLang === 'pa'
                      ? 'ਤੁਰੰਤ ਲਾਗੂ ਕਰੋ'
                      : 'Preview Live'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleResetLocalPreview}
                  className="min-h-[38px] px-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>
                    {editLang === 'hi'
                      ? 'पुनर्स्थापित करें'
                      : editLang === 'pa'
                      ? 'ਮੂਲ ਰੂਪ'
                      : 'Reset'}
                  </span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('json')}
                  className="min-h-[38px] px-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>
                    {editLang === 'hi'
                      ? 'डेटा आयात'
                      : editLang === 'pa'
                      ? 'ਡੇਟਾ ਇੰਪੋਰਟ'
                      : 'Import JSON'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyJson}
                  className="min-h-[38px] px-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedJson ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>
                    {copiedJson
                      ? editLang === 'hi'
                        ? 'प्रतिलिपि हुई'
                        : editLang === 'pa'
                        ? 'ਕਾਪੀ ਹੋਇਆ'
                        : 'Copied'
                      : editLang === 'hi'
                      ? 'डेटा प्रतिलिपि'
                      : editLang === 'pa'
                      ? 'ਡੇਟਾ ਕਾਪੀ'
                      : 'Copy JSON / Code'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadJson}
                  className="min-h-[38px] px-3.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>
                    {editLang === 'hi'
                      ? 'फ़ाइल उतारें'
                      : editLang === 'pa'
                      ? 'ਫ਼ਾਈਲ ਡਾਊਨਲੋਡ'
                      : 'Download .json'}
                  </span>
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>,
    document.body
  );
};

interface FieldInputProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  mono?: boolean;
}

const FieldInput: React.FC<FieldInputProps> = ({ label, value, onChange, mono }) => (
  <div>
    <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
      {label}
    </label>
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`w-full px-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] focus:outline-none focus:border-amber-500 ${
        mono ? 'font-mono' : ''
      }`}
    />
  </div>
);

interface FieldAreaProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  rows?: number;
  placeholder?: string;
}

const FieldArea: React.FC<FieldAreaProps> = ({
  label,
  value,
  onChange,
  rows = 2,
  placeholder,
}) => (
  <div>
    <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
      {label}
    </label>
    <textarea
      rows={rows}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] focus:outline-none focus:border-amber-500 leading-relaxed"
    />
  </div>
);

export default VaultAdmin;
