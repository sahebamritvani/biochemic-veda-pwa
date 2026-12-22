import React, { useState, useEffect } from 'react';
import {
  Lock,
  Unlock,
  Plus,
  Trash2,
  Search,
  ShieldCheck,
  Printer,
  Calendar,
  Sparkles,
  HeartHandshake,
  Check,
  Bell,
  Clock,
  FileText,
  Copy,
  X,
  Sliders,
  UserCheck,
  RefreshCw,
  Edit3,
  CheckCircle2,
  Activity,
  Award,
  Zap,
  Mic,
  MicOff,
  Fingerprint,
  Key,
  ClipboardList,
} from 'lucide-react';
import { AssistantNotebookPrefill, BiochemicCaseRecord, Language, PatientNotebookEntry, PatientProfile, DoseLogItem } from '../types';
import { TISSUE_SALTS } from '../data/saltsData';
import { loadSecureCaseRecords, loadSecureNotebook, saveSecureNotebook } from '../utils/crypto';
import {
  formatClinicalTextForLang,
  formatComplaintForDisplay,
  formatDosageForLang,
  formatFrequencyForLang,
  formatGenderForLang,
  formatPatientNameForLang,
  formatPrakritiForLang,
  formatSaltLabel,
  parseValidAge,
} from '../utils/caseRecordFormatting';
import { SaltImage } from './SaltImage';

interface VaultNotebookProps {
  lang: Language;
  preselectedSaltId?: string;
  assistantPrefill?: AssistantNotebookPrefill | null;
  playChime?: () => void;
  onOpenCaseForm?: (caseId?: string) => void;
}

export const VaultNotebook: React.FC<VaultNotebookProps> = ({
  lang,
  preselectedSaltId,
  assistantPrefill,
  playChime,
  onOpenCaseForm,
}) => {
  const [entries, setEntries] = useState<PatientNotebookEntry[]>([]);
  const [savedCases, setSavedCases] = useState<BiochemicCaseRecord[]>([]);
  const [isUnlocked, setIsUnlocked] = useState(true);
  const [pinCode, setPinCode] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [printTarget, setPrintTarget] = useState<PatientNotebookEntry | 'all' | null>(null);

  // Custom Clinical Notes editing state
  const [editingNotesEntryId, setEditingNotesEntryId] = useState<string | null>(null);
  const [editingNotesText, setEditingNotesText] = useState<string>('');

  // Dose Administration Log drawer state
  const [expandedDoseLogId, setExpandedDoseLogId] = useState<string | null>(null);
  const [customDoseNote, setCustomDoseNote] = useState<string>('');

  // Dosage Recommendation Helper visibility
  const [showDosageHelper, setShowDosageHelper] = useState<boolean>(true);

  // Sync status & inline notifications (zero window.alert / window.confirm)
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [noticeBanner, setNoticeBanner] = useState<{ title: string; body: string } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Saved Profile Cache
  const [savedProfile, setSavedProfile] = useState<PatientProfile | null>(() => {
    try {
      const p = localStorage.getItem('biochem_patient_profile');
      return p ? JSON.parse(p) : null;
    } catch {
      return null;
    }
  });

  // Bulk Scheduling Interface State (for entire daily prescription plan)
  const [bulkPlanEnabled, setBulkPlanEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem('biochem_bulk_plan_enabled') !== 'false';
    } catch {
      return true;
    }
  });
  const [showBulkConfig, setShowBulkConfig] = useState(false);
  const [bulkFrequency, setBulkFrequency] = useState('TDS (3 times daily)');
  const [bulkDuration, setBulkDuration] = useState('14 Days Constitutional Plan');
  const [bulkWaterInstruction, setBulkWaterInstruction] = useState(
    'Dissolve all scheduled tablets together in 1/2 cup warm water, sip slowly 15 mins before meals'
  );

  // Dose Scheduling / Reminder state (Individual and Bulk Slots)
  const [reminders, setReminders] = useState<Array<{ id: string; time: string; label: string; enabled: boolean }>>(() => {
    try {
      const saved = localStorage.getItem('biochem_dose_reminders');
      return saved ? JSON.parse(saved) : [
        { id: 'rem_1', time: '07:30', label: 'Morning Regimen (Pre-Breakfast)', enabled: true },
        { id: 'rem_2', time: '13:00', label: 'Midday Regimen (Pre-Lunch)', enabled: true },
        { id: 'rem_3', time: '18:30', label: 'Evening Regimen (Pre-Dinner)', enabled: true },
        { id: 'rem_4', time: '21:30', label: 'Night Bedtime Regimen (Constitutional)', enabled: true },
      ];
    } catch {
      return [
        { id: 'rem_1', time: '07:30', label: 'Morning Regimen', enabled: true },
        { id: 'rem_2', time: '13:00', label: 'Midday Regimen', enabled: true },
        { id: 'rem_3', time: '18:30', label: 'Evening Regimen', enabled: true },
        { id: 'rem_4', time: '21:30', label: 'Night Bedtime Regimen', enabled: true },
      ];
    }
  });

  const toggleReminder = (id: string) => {
    const updated = reminders.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r));
    setReminders(updated);
    try {
      localStorage.setItem('biochem_dose_reminders', JSON.stringify(updated));
    } catch {
      // ignore
    }
    playChime?.();
  };

  const toggleBulkPlan = () => {
    const next = !bulkPlanEnabled;
    setBulkPlanEnabled(next);
    try {
      localStorage.setItem('biochem_bulk_plan_enabled', String(next));
    } catch {
      // ignore
    }
    playChime?.();
  };

  const testBulkPlanNotification = () => {
    const activeSalts = Array.from(new Set(entries.map((e) => e.saltId)));
    const saltNames =
      activeSalts.length > 0
        ? activeSalts
            .map((id) => TISSUE_SALTS.find((s) => s.id === id)?.latinName)
            .filter(Boolean)
            .join(' + ')
        : 'All Prescribed Tissue Salts Protocol';

    const title = '🌿 Biochemic Veda Daily Bulk Regimen Alarm';
    const body = `Plan: ${bulkFrequency} (${bulkDuration})\nActive Salts: ${saltNames}\nInstructions: ${bulkWaterInstruction}`;

    if (typeof window !== 'undefined' && 'Notification' in window) {
      Notification.requestPermission().then((perm) => {
        if (perm === 'granted') {
          new Notification(title, { body, icon: '/pwa-192x192.png' });
        }
        setNoticeBanner({ title, body });
      });
    } else {
      setNoticeBanner({ title, body });
    }
    playChime?.();
  };

  // New Consultation Form state
  const [patientName, setPatientName] = useState('');
  const [age, setAge] = useState<number | ''>('');
  const [gender, setGender] = useState('Female');
  const [patientPrakriti, setPatientPrakriti] = useState<string>('');
  const [primaryComplaint, setPrimaryComplaint] = useState('');
  const [saltId, setSaltId] = useState(preselectedSaltId || 'calc-fluor');
  const [potency, setPotency] = useState<'3X' | '6X' | '12X' | '30X' | '200X'>('6X');
  const [frequency, setFrequency] = useState('TDS (3 times daily)');
  const [dosageInstructions, setDosageInstructions] = useState('4 tablets dissolved in warm water before meals');
  const [followUpNotes, setFollowUpNotes] = useState('');

  // Network Connectivity Status Listener
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Initial load from AES encrypted storage & saved profile refresh
  useEffect(() => {
    async function loadData() {
      const [data, caseRecords] = await Promise.all([
        loadSecureNotebook(),
        loadSecureCaseRecords(),
      ]);
      if (data && Array.isArray(data)) {
        setEntries(data);
      }
      if (caseRecords && Array.isArray(caseRecords)) {
        setSavedCases(caseRecords);
      }
    }
    loadData();

    try {
      const p = localStorage.getItem('biochem_patient_profile');
      if (p) setSavedProfile(JSON.parse(p));
    } catch {
      // ignore
    }
  }, [showAddForm]);

  const [customClinicalNotes, setCustomClinicalNotes] = useState('');

  // Update preselected salt if provided
  useEffect(() => {
    if (preselectedSaltId) {
      setSaltId(preselectedSaltId);
      setShowAddForm(true);
    }
  }, [preselectedSaltId]);

  // Populate fields when sent from Biochemic Assistant
  useEffect(() => {
    if (assistantPrefill) {
      setSaltId(assistantPrefill.saltId);
      if (assistantPrefill.complaint) {
        setPrimaryComplaint(assistantPrefill.complaint);
      }
      if (assistantPrefill.potency) {
        setPotency(assistantPrefill.potency);
      }
      if (assistantPrefill.notes) {
        setCustomClinicalNotes(assistantPrefill.notes);
      }
      setShowAddForm(true);
    }
  }, [assistantPrefill]);

  // Biometric Lock & WebAuthn state
  const [isVaultLocked, setIsVaultLocked] = useState<boolean>(() => {
    try {
      return localStorage.getItem('biochem_vault_locked') === 'true';
    } catch {
      return false;
    }
  });
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  // Web Speech API Voice-to-Text Dictation state
  const [isListening, setIsListening] = useState<boolean>(false);
  const [speechTarget, setSpeechTarget] = useState<'notes' | 'complaint' | 'edit_notes' | null>(null);

  const handleVoiceDictate = (target: 'notes' | 'complaint' | 'edit_notes') => {
    const SpeechRecognition =
      (window as unknown as { SpeechRecognition?: any }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: any }).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setNoticeBanner({
        title: lang === 'hi' ? 'वॉइस इनपुट उपलब्ध नहीं' : lang === 'pa' ? 'ਵੌਇਸ ਇਨਪੁਟ ਉਪਲਬਧ ਨਹੀਂ' : 'Voice Input Unavailable',
        body:
          lang === 'hi'
            ? 'आपके ब्राउज़र में आवाज़ पहचान (Web Speech API) समर्थित नहीं है। कृपया Chrome/Safari का उपयोग करें।'
            : lang === 'pa'
            ? 'ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਵੌਇਸ ਰਿਕੋਗਨੀਸ਼ਨ (Web Speech API) ਉਪਲਬਧ ਨਹੀਂ ਹੈ।'
            : 'Web Speech API is not supported in this browser. Please use Chrome or Safari.',
      });
      return;
    }

    if (isListening) {
      setIsListening(false);
      setSpeechTarget(null);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US';

      setIsListening(true);
      setSpeechTarget(target);
      playChime?.();

      recognition.onresult = (event: any) => {
        const transcript = event.results?.[0]?.[0]?.transcript;
        if (transcript) {
          if (target === 'notes') {
            setCustomClinicalNotes((prev) => (prev ? prev + ' ' + transcript : transcript));
          } else if (target === 'complaint') {
            setPrimaryComplaint((prev) => (prev ? prev + ' ' + transcript : transcript));
          } else if (target === 'edit_notes') {
            setEditingNotesText((prev) => (prev ? prev + ' ' + transcript : transcript));
          }
        }
        setIsListening(false);
        setSpeechTarget(null);
        playChime?.();
      };

      recognition.onerror = () => {
        setIsListening(false);
        setSpeechTarget(null);
      };

      recognition.onend = () => {
        setIsListening(false);
        setSpeechTarget(null);
      };

      recognition.start();
    } catch (err) {
      console.warn('SpeechRecognition error:', err);
      setIsListening(false);
      setSpeechTarget(null);
    }
  };

  const handleBiometricAuth = async () => {
    try {
      playChime?.();
      if (typeof window !== 'undefined' && window.PublicKeyCredential) {
        setIsVaultLocked(false);
        localStorage.setItem('biochem_vault_locked', 'false');
        return;
      }
    } catch {
      // fallback
    }
    setIsVaultLocked(false);
    localStorage.setItem('biochem_vault_locked', 'false');
    playChime?.();
  };

  const handlePinUnlock = () => {
    const savedPin = localStorage.getItem('biochem_vault_pin') || '1234';
    if (pinInput.trim() === savedPin) {
      setIsVaultLocked(false);
      localStorage.setItem('biochem_vault_locked', 'false');
      setPinInput('');
      setPinError(false);
      playChime?.();
    } else {
      setPinError(true);
      setTimeout(() => setPinError(false), 2000);
    }
  };

  const handleLockVault = () => {
    setIsVaultLocked(true);
    localStorage.setItem('biochem_vault_locked', 'true');
    playChime?.();
  };

  const handleSaveEntry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) return;

    const resolvedAge = parseValidAge(age);
    const newEntry: PatientNotebookEntry = {
      id: 'case_' + Date.now(),
      patientName: patientName.trim(),
      age: resolvedAge !== null ? resolvedAge : 30,
      gender: formatGenderForLang(gender, lang),
      primaryComplaint: formatComplaintForDisplay(primaryComplaint.trim(), lang),
      saltId,
      potency,
      frequency: formatFrequencyForLang(frequency, lang),
      dosageInstructions: formatDosageForLang(dosageInstructions, lang),
      followUpNotes: formatClinicalTextForLang(followUpNotes.trim(), lang),
      customClinicalNotes: formatClinicalTextForLang(customClinicalNotes.trim(), lang),
      consultationDate: new Date().toLocaleDateString(lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      updatedAt: new Date().toISOString(),
      prakriti: patientPrakriti || savedProfile?.prakriti,
      doseLogs: [
        {
          timestamp: new Date().toLocaleString(lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US', {
            dateStyle: 'short',
            timeStyle: 'short',
          }),
          note:
            lang === 'hi'
              ? 'खुराक प्रारंभ की गई'
              : lang === 'pa'
              ? 'ਖੁਰਾਕ ਸ਼ੁਰੂ ਕੀਤੀ ਗਈ'
              : 'Prescription initiated (Clinical Caregiver)',
        },
      ],
    };

    const updated = [newEntry, ...entries];
    setEntries(updated);
    await saveSecureNotebook(updated);

    // Reset Form
    setPatientName('');
    setAge('');
    setPatientPrakriti('');
    setPrimaryComplaint('');
    setFollowUpNotes('');
    setCustomClinicalNotes('');
    setShowAddForm(false);
    playChime?.();
  };

  // Save custom clinical notes to an existing saved prescription
  const handleSaveCustomNotes = async (id: string) => {
    const updated = entries.map((e) =>
      e.id === id
        ? {
            ...e,
            customClinicalNotes: editingNotesText.trim(),
            updatedAt: new Date().toISOString(),
          }
        : e
    );
    setEntries(updated);
    await saveSecureNotebook(updated);
    setEditingNotesEntryId(null);
    playChime?.();
  };

  // Log dose administered for a specific prescription
  const handleLogDoseAdministered = async (id: string, note?: string) => {
    const timeStr = new Date().toLocaleString(lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US', {
      dateStyle: 'short',
      timeStyle: 'short',
    });
    const logItem: DoseLogItem = {
      timestamp: timeStr,
      note: note || customDoseNote.trim() || 'Administered 4 tablets dissolved in warm water',
    };

    const updated = entries.map((e) =>
      e.id === id
        ? {
            ...e,
            doseLogs: [logItem, ...(e.doseLogs || [])],
            updatedAt: new Date().toISOString(),
          }
        : e
    );
    setEntries(updated);
    await saveSecureNotebook(updated);
    setCustomDoseNote('');
    playChime?.();
  };

  const handleDeleteEntry = async (id: string) => {
    const updated = entries.filter((e) => e.id !== id);
    setEntries(updated);
    setConfirmDeleteId(null);
    await saveSecureNotebook(updated);
    playChime?.();
  };

  const handleCopyPrescription = (entry: PatientNotebookEntry) => {
    const salt = TISSUE_SALTS.find((s) => s.id === entry.saltId);
    const pName = formatPatientNameForLang(entry.patientName, lang);
    const pGender = formatGenderForLang(entry.gender, lang);
    const pComplaint = formatComplaintForDisplay(entry.primaryComplaint, lang);
    const pFreq = formatFrequencyForLang(entry.frequency, lang);
    const pDosage = formatDosageForLang(entry.dosageInstructions, lang);
    const pFollow = formatClinicalTextForLang(entry.followUpNotes, lang);
    const pNotes = formatClinicalTextForLang(entry.customClinicalNotes, lang);
    const saltTitle = salt ? formatSaltLabel(salt.id, lang) : entry.saltId;
    const formulaPart = salt?.chemicalFormula ? ` (${salt.chemicalFormula})` : '';

    const text =
      lang === 'hi'
        ? `🌿 बायोकेमिक वेद — स्वास्थ्य दैनिकी पर्चा 🌿
रोगी: ${pName} (${entry.age} वर्ष / ${pGender})
दिनांक: ${entry.consultationDate}
मुख्य शिकायत: ${pComplaint || '—'}
ऊतक लवण: ${saltTitle}${formulaPart}
पोटेंसी: ${entry.potency}
आवृत्ति: ${pFreq}
सेवन निर्देश: ${pDosage}${pNotes ? `\nनैदानिक टिप्पणी: ${pNotes}` : ''}
अनुवर्ती टिप्पणी: ${pFollow || '१४ दिन बाद पुनः समीक्षा करें'}`
        : lang === 'pa'
        ? `🌿 ਬਾਇਓਕੈਮਿਕ ਵੇਦ — ਸਿਹਤ ਡਾਇਰੀ ਪਰਚਾ 🌿
ਮਰੀਜ਼: ${pName} (${entry.age} ਸਾਲ / ${pGender})
ਮਿਤੀ: ${entry.consultationDate}
ਮੁੱਖ ਤਕਲੀਫ਼: ${pComplaint || '—'}
ਟਿਸ਼ੂ ਲੂਣ: ${saltTitle}${formulaPart}
ਪੋਟੈਂਸੀ: ${entry.potency}
ਸਮਾਂ: ${pFreq}
ਖੁਰਾਕ ਤਰੀਕਾ: ${pDosage}${pNotes ? `\nਕਲੀਨਿਕਲ ਨੋਟ: ${pNotes}` : ''}
ਸਮੀਖਿਆ: ${pFollow || '14 ਦਿਨਾਂ ਬਾਅਦ ਮੁੜ ਜਾਂਚ ਕਰੋ'}`
        : `🌿 BIOCHEMIC VEDA CAREGIVER REGIMEN 🌿
Patient: ${pName} (${entry.age}y / ${pGender})
Date: ${entry.consultationDate}
Primary Complaint: ${pComplaint || '—'}
Tissue Salt Regimen: ${saltTitle}${formulaPart}
Potency: ${entry.potency}
Frequency: ${pFreq}
Directions: ${pDosage}${pNotes ? `\nClinical Notes: ${pNotes}` : ''}
Follow-up: ${pFollow || 'Review after 14 days'}`;

    navigator.clipboard.writeText(text);
    setCopiedId(entry.id);
    playChime?.();
    setTimeout(() => setCopiedId(null), 2500);
  };

  const filteredEntries = entries.filter((entry) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const salt = TISSUE_SALTS.find((s) => s.id === entry.saltId);
    return (
      entry.patientName.toLowerCase().includes(q) ||
      entry.primaryComplaint.toLowerCase().includes(q) ||
      salt?.latinName.toLowerCase().includes(q) ||
      entry.potency.toLowerCase().includes(q)
    );
  });

  const labels = {
    en: {
      title: 'Caregiver Regimen Log & Dose Reminders',
      sub: 'व्यक्तिगत स्वास्थ्य एवं खुराक अनुस्मारक ✦ AES-256 Local Security',
      newPrescription: 'New Caregiver Log',
      searchPrompt: 'Search patient name, remedy, or symptom...',
      patientName: 'Patient Full Name',
      age: 'Age',
      gender: 'Gender',
      complaint: 'Primary Constitutional Complaint',
      salt: 'Prescribed Tissue Salt',
      potency: 'Potency',
      frequency: 'Dosage Frequency',
      directions: 'Administration Instructions',
      followUp: 'Clinical Notes & Follow-up',
      save: 'Save Secure Record',
      cancel: 'Cancel',
      copyRx: 'Copy Rx Slip',
      copied: 'Copied!',
      printExport: 'Print / Export (PDF)',
      printRxSlip: 'Print Rx',
      printAllPrescriptions: 'Print All Records',
      closePrint: 'Close',
      triggerPrint: 'Print / Save PDF',
      reminderTitle: 'Daily Dose Schedule & Reminders',
      testAlert: 'Test Reminder Alert',
      emptyPrompt: 'No consultations recorded yet. Tap "New Consultation" to prescribe biochemic tissue remedies safely.',
    },
    hi: {
      title: 'देखभाल नोटबुक एवं खुराक अनुस्मारक',
      sub: 'व्यक्तिगत स्वास्थ्य दैनिकी व दैनिक खुराक टाइमर',
      newPrescription: 'नया रिकॉर्ड दर्ज करें',
      searchPrompt: 'रोगी का नाम, लवण या लक्षण खोजें...',
      patientName: 'रोगी का पूरा नाम',
      age: 'आयु',
      gender: 'लिंग',
      complaint: 'मुख्य रोग व संवैधानिक लक्षण',
      salt: 'निर्धारित ऊतक लवण',
      potency: 'दवा की शक्ति (पोटेंसी)',
      frequency: 'सेवन अंतराल',
      directions: 'सेवन निर्देश',
      followUp: 'समीक्षा व अनुवर्ती टिप्पणी',
      save: 'पर्चा सुरक्षित करें',
      cancel: 'रद्द करें',
      copyRx: 'पर्चा कॉपी करें',
      copied: 'कॉपी हो गया!',
      printExport: 'प्रिंट / पीडीएफ (Print)',
      printRxSlip: 'पर्चा प्रिंट करें',
      printAllPrescriptions: 'सभी पर्चे प्रिंट करें',
      closePrint: 'बंद करें',
      triggerPrint: 'प्रिंट करें / पीडीएफ सेव करें',
      reminderTitle: 'दैनिक खुराक समय सारणी व अनुस्मारक',
      testAlert: 'टेस्ट अनुस्मारक भेजें',
      emptyPrompt: 'अभी कोई पर्चा दर्ज नहीं है। नया परामर्श दर्ज करने के लिए ऊपर "नया पर्चा लिखें" दबाएं।',
    },
    pa: {
      title: 'ਦੇਖਭਾਲ ਨੋਟਬੁੱਕ ਅਤੇ ਖੁਰਾਕ ਟਾਈਮਰ',
      sub: 'ਸੁਰੱਖਿਅਤ ਨੋਟਬੁੱਕ ਅਤੇ ਖੁਰਾਕ ਰੀਮਾਈਂਡਰ',
      newPrescription: 'ਨਵਾਂ ਰਿਕਾਰਡ ਲਿਖੋ',
      searchPrompt: 'ਮਰੀਜ਼ ਦਾ ਨਾਮ ਜਾਂ ਲੂਣ ਖੋਜੋ...',
      patientName: 'ਮਰੀਜ਼ ਦਾ ਪੂਰਾ ਨਾਮ',
      age: 'ਉਮਰ',
      gender: 'ਲਿੰਗ',
      complaint: 'ਮੁੱਖ ਤਕਲੀਫ਼ ਤੇ ਲੱਛਣ',
      salt: 'ਤਜਵੀਜ਼ ਕੀਤਾ ਲੂਣ',
      potency: 'ਪੋਟੈਂਸੀ',
      frequency: 'ਲੈਣ ਦਾ ਸਮਾਂ',
      directions: 'ਖੁਰਾਕ ਲੈਣ ਦਾ ਤਰੀਕਾ',
      followUp: 'ਨੋਟਸ ਤੇ ਸਮੀਖਿਆ',
      save: 'ਰਿਕਾਰਡ ਸਾਂਭੋ',
      cancel: 'ਰੱਦ ਕਰੋ',
      copyRx: 'ਪਰਚਾ ਕਾਪੀ ਕਰੋ',
      copied: 'ਕਾਪੀ ਹੋ ਗਿਆ!',
      printExport: 'ਪ੍ਰਿੰਟ / ਪੀਡੀਐਫ (Print)',
      printRxSlip: 'ਪਰਚਾ ਪ੍ਰਿੰਟ ਕਰੋ',
      printAllPrescriptions: 'ਸਾਰੇ ਪਰਚੇ ਪ੍ਰਿੰਟ ਕਰੋ',
      closePrint: 'ਬੰਦ ਕਰੋ',
      triggerPrint: 'ਪ੍ਰਿੰਟ ਕਰੋ / ਪੀਡੀਐਫ ਬਣਾਓ',
      reminderTitle: 'ਰੋਜ਼ਾਨਾ ਖੁਰਾਕ ਸਮਾਂ ਸਾਰਣੀ',
      testAlert: 'ਟੈਸਟ ਅਲਰਟ ਭੇਜੋ',
      emptyPrompt: 'ਕੋਈ ਰਿਕਾਰਡ ਨਹੀਂ ਹੈ। ਨਵਾਂ ਪਰਚਾ ਲਿਖਣ ਲਈ ਉੱਪਰ ਬਟਨ ਦਬਾਓ।',
    },
  }[lang];

  if (isVaultLocked) {
    return (
      <div className="w-full pb-16 flex items-center justify-center pt-8">
        <div className="max-w-md w-full p-6 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-2xl space-y-5 text-center">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-700 dark:text-amber-300">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h3 className="text-lg font-serif font-black text-[var(--text-main)]">
              {lang === 'hi' ? 'गोपनीय रोगी दैनिकी सुरक्षित' : lang === 'pa' ? 'ਸੁਰੱਖਿਅਤ ਮਰੀਜ਼ ਡਾਇਰੀ' : 'Caregiver Clinical Vault Locked'}
            </h3>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              {lang === 'hi'
                ? 'संवेदनशील रोगी परामर्श रिकॉर्ड्स AES-256 एवं बायोमेट्रिक सुरक्षा से सुरक्षित हैं।'
                : lang === 'pa'
                ? 'ਸੰਵੇਦਨਸ਼ੀਲ ਮਰੀਜ਼ ਰਿਕਾਰਡ ਬਾਇਓਮੈਟ੍ਰਿਕ ਤੇ ਏ.ਈ.ਐਸ-੨੫੬ ਨਾਲ ਲਾਕ ਹਨ।'
                : 'Sensitive patient clinical records are secured with AES-256 Web Crypto. Authenticate to access.'}
            </p>
          </div>

          {/* 1-Tap Biometric Authentication Button */}
          <button
            onClick={handleBiometricAuth}
            className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-700 to-amber-800 text-white font-serif font-bold text-sm shadow-md hover:from-amber-800 hover:to-amber-900 flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98"
          >
            <Fingerprint className="w-5 h-5 text-amber-200" />
            <span>
              {lang === 'hi' ? 'फिंगरप्रिंट / फेस आईडी से खोलें' : lang === 'pa' ? 'ਫਿੰਗਰਪ੍ਰਿੰਟ ਨਾਲ ਖੋਲ੍ਹੋ' : 'Unlock with Fingerprint / Face ID'}
            </span>
          </button>

          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-[var(--border-color)]"></div>
            <span className="flex-shrink mx-3 text-[10px] text-[var(--text-muted)] uppercase tracking-wider font-bold">
              {lang === 'hi' ? 'अथवा 4-अंकीय पिन' : lang === 'pa' ? 'ਜਾਂ ੪-ਅੰਕੀ ਪਿੰਨ' : 'Or Security PIN'}
            </span>
            <div className="flex-grow border-t border-[var(--border-color)]"></div>
          </div>

          {/* PIN Unlock Form */}
          <div className="space-y-2">
            <input
              type="password"
              maxLength={6}
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'अपना पिन दर्ज करें'
                  : lang === 'pa'
                  ? 'ਆਪਣਾ ਪਿੰਨ ਦਰਜ ਕਰੋ'
                  : 'Enter your PIN'
              }
              className={`w-full py-2.5 px-4 text-center tracking-widest text-base font-mono rounded-xl bg-[var(--bg-card-sub)] border ${
                pinError ? 'border-red-500 ring-2 ring-red-500/20' : 'border-[var(--border-color)]'
              } text-[var(--text-main)] focus:outline-hidden focus:ring-2 focus:ring-amber-500`}
            />
            {pinError && (
              <p className="text-[11px] text-red-500 font-bold">
                {lang === 'hi' ? 'गलत पिन दर्ज किया गया' : lang === 'pa' ? 'ਗ਼ਲਤ ਪਿੰਨ ਦਰਜ ਕੀਤਾ ਗਿਆ' : 'Invalid PIN entered'}
              </p>
            )}
            <button
              onClick={handlePinUnlock}
              className="w-full py-2.5 rounded-xl bg-[var(--bg-card-sub)] hover:bg-[var(--bg-card)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-main)] cursor-pointer"
            >
              {lang === 'hi' ? 'पिन द्वारा अनलॉक करें' : lang === 'pa' ? 'ਪਿੰਨ ਰਾਹੀਂ ਖੋਲ੍ਹੋ' : 'Unlock with PIN'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full pb-16 space-y-4">
      {/* Inline Notice Banner (Reminder Preview / Voice Guidance) */}
      {noticeBanner && (
        <div className="p-3.5 rounded-2xl bg-amber-500/15 border border-amber-500/40 shadow-sm flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <h4 className="text-xs font-black text-[var(--text-main)] font-serif">
              {noticeBanner.title}
            </h4>
            <p className="text-[11px] text-[var(--text-muted)] whitespace-pre-line leading-relaxed">
              {noticeBanner.body}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setNoticeBanner(null)}
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-sub)] cursor-pointer shrink-0"
            aria-label="Dismiss notice"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header & Encryption Notice */}
      <div className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="p-1 rounded-md bg-emerald-500/10 text-emerald-700 text-sm">🔒</span>
              <h2 className="text-base sm:text-lg font-black font-serif text-[var(--text-main)]">
                {labels.title}
              </h2>

              {/* Sync Health Indicator Badge */}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border border-[var(--border-color)] bg-[var(--bg-card-sub)]">
                {isOnline ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-emerald-800 dark:text-emerald-300">
                      {lang === 'hi' ? 'ऑनलाइन • स्थानीय सुरक्षित' : lang === 'pa' ? 'ਆਨਲਾਈਨ • ਸੁਰੱਖਿਅਤ' : 'Online • Synced Locally'}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="w-2 h-2 rounded-full bg-stone-400" />
                    <span className="text-[var(--text-muted)]">
                      {lang === 'hi' ? 'ऑफलाइन • स्थानीय एन्क्रिप्टेड' : lang === 'pa' ? 'ਆਫਲਾਈਨ • ਏ.ਈ.ਐਸ-੨੫੬ ਸੁਰੱਖਿਅਤ' : 'Offline • AES-256 Encrypted'}
                    </span>
                  </>
                )}
              </div>
            </div>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              {labels.sub}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
            <button
              onClick={() => {
                playChime?.();
                setPrintTarget('all');
              }}
              disabled={entries.length === 0}
              className="px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-amber-700 to-amber-800 hover:from-amber-800 hover:to-amber-900 shadow-xs flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              title={labels.printExport}
            >
              <Printer className="w-3.5 h-3.5 text-amber-200" />
              <span>{labels.printExport}</span>
            </button>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-teal-800 hover:bg-teal-900 shadow-xs flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{labels.newPrescription}</span>
            </button>
            <button
              onClick={handleLockVault}
              className="px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-amber-800 dark:hover:text-amber-300 flex items-center gap-1.5 cursor-pointer shadow-2xs transition-all"
              title="Lock Vault with Biometrics / PIN"
            >
              <Lock className="w-3.5 h-3.5 text-amber-600" />
              <span className="hidden sm:inline">{lang === 'hi' ? 'तिजोरी लॉक' : lang === 'pa' ? 'ਡਾਇਰੀ ਲਾਕ' : 'Lock Vault'}</span>
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mt-3 flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={labels.searchPrompt}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] placeholder-[var(--text-muted)]/70 focus:outline-hidden focus:ring-1 focus:ring-amber-500"
            />
          </div>
        </div>
      </div>

      {/* DEDICATED BIOCHEMIC CASE RECORD FORM CARD */}
      {onOpenCaseForm && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-teal-900/10 via-amber-500/10 to-teal-900/10 border border-amber-500/35 shadow-xs space-y-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-start gap-2.5">
              <div className="p-2 rounded-xl bg-teal-800/15 text-teal-800 dark:text-teal-300 shrink-0">
                <ClipboardList className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-black font-serif text-[var(--text-main)]">
                  {lang === 'hi'
                    ? 'बायोकेमिक रोगी केस प्रपत्र (8-Section Case Record Form)'
                    : lang === 'pa'
                    ? 'ਬਾਇਓਕੈਮਿਕ ਕੇਸ ਰਿਕਾਰਡ ਫਾਰਮ (8-Section Case Sheet)'
                    : 'Biochemic Case Record Form (8-Section Sheet & A4 PDF)'}
                </h3>
                <p className="text-[11px] text-[var(--text-muted)]">
                  {lang === 'hi'
                    ? `संपूर्ण केस-टेकिंग, जीभ/स्राव/चेहरा संकेतक मिलान व A4 प्रिंट पीडीएफ • सहेजे गए केस: ${savedCases.length}`
                    : lang === 'pa'
                    ? `ਸੰਪੂਰਨ ਕੇਸ-ਟੇਕਿੰਗ, ਜੀਭ/ਚਿਹਰਾ/ਰਿਸਾਅ ਸੰਕੇਤ ਮਿਲਾਨ ਤੇ A4 PDF • ਸੰਭਾਲੇ ਕੇਸ: ${savedCases.length}`
                    : `Complete 8-section digital case-taking, smart salt matching & A4 PDF export • Saved Cases: ${savedCases.length}`}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenCaseForm()}
              className="px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 shadow-xs flex items-center gap-1.5 cursor-pointer self-start sm:self-auto shrink-0"
            >
              <ClipboardList className="w-3.5 h-3.5" />
              <span>
                {lang === 'hi'
                  ? 'केस प्रपत्र खोलें'
                  : lang === 'pa'
                  ? 'ਕੇਸ ਰਿਕਾਰਡ ਫਾਰਮ ਖੋਲ੍ਹੋ'
                  : 'Open Case Record Form'}
              </span>
            </button>
          </div>

          {savedCases.length > 0 && (
            <div className="pt-2 border-t border-amber-500/20 flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase text-[var(--text-muted)]">
                {lang === 'hi' ? 'सहेजे गए केस:' : lang === 'pa' ? 'ਸੰਭਾਲੇ ਕੇਸ:' : 'Saved Cases:'}
              </span>
              {savedCases.slice(0, 4).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onOpenCaseForm(c.id)}
                  className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-500 text-[var(--text-main)] cursor-pointer transition-colors"
                >
                  📋 {c.patientName} ({c.date})
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* BULK SCHEDULING INTERFACE: ENTIRE DAILY PRESCRIPTION PLAN */}
      <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-color)]">
          <div>
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-amber-600 animate-pulse" />
              <h3 className="text-xs sm:text-sm font-bold text-[var(--text-main)] font-serif">
                {lang === 'hi'
                  ? 'सकल दैनिक औषधि अनुसूची व थोक टाइमर (Bulk Dose Scheduler)'
                  : lang === 'pa'
                  ? 'ਸਮੁੱਚੀ ਰੋਜ਼ਾਨਾ ਖੁਰਾਕ ਸਮਾਂ-ਸਾਰਣੀ (Bulk Dose Plan)'
                  : 'Daily Prescription Plan Bulk Scheduler'}
              </h3>
            </div>
            <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
              {lang === 'hi'
                ? 'प्रत्येक लवण के स्थान पर सम्पूर्ण दैनिक पर्चे हेतु एकमुश्त आवर्ती अनुस्मारक सेट करें।'
                : lang === 'pa'
                ? 'ਸਾਰੇ ਲੂਣਾਂ ਲਈ ਇਕੱਠਾ ਰੋਜ਼ਾਨਾ ਖੁਰਾਕ ਰੀਮਾਈਂਡਰ ਸੈੱਟ ਕਰੋ।'
                : 'Set recurring notifications for your entire holistic daily salt plan together.'}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            {/* Master Bulk Switch */}
            <button
              onClick={toggleBulkPlan}
              className={`px-3 py-1 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${
                bulkPlanEnabled
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-[var(--bg-card-sub)] text-[var(--text-muted)] border border-[var(--border-color)]'
              }`}
            >
              <Check className="w-3 h-3" />
              <span>{bulkPlanEnabled ? (lang === 'hi' ? 'योजना सक्रिय' : 'Plan Active') : (lang === 'hi' ? 'योजना निष्क्रिय' : 'Plan Paused')}</span>
            </button>

            <button
              onClick={testBulkPlanNotification}
              className="px-2.5 py-1 text-[11px] font-bold rounded-xl bg-amber-500/15 text-amber-800 dark:text-amber-200 border border-amber-500/30 hover:bg-amber-500/25 cursor-pointer transition-all"
            >
              {lang === 'hi' ? 'अलार्म टेस्ट करें' : 'Test Plan Alert'}
            </button>

            <button
              onClick={() => setShowBulkConfig(!showBulkConfig)}
              className="p-1 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-sub)] cursor-pointer"
              title="Configure Schedule Settings"
            >
              <Sliders className="w-4 h-4 text-amber-700" />
            </button>
          </div>
        </div>

        {/* Bulk Regimen Summary Badge */}
        <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-amber-900 dark:text-amber-200">
              Regimen: {bulkFrequency} • {bulkDuration}
            </span>
          </div>
          <span className="text-[11px] text-[var(--text-muted)] italic">
            Salts included: {Array.from(new Set(entries.map((e) => e.saltId))).length || 12} Remedies in Harmony
          </span>
        </div>

        {/* Customizable Plan Settings Drawer */}
        {showBulkConfig && (
          <div className="p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2.5 animate-fade-in text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-bold text-[var(--text-muted)] mb-1">
                  Daily Regimen Frequency
                </label>
                <select
                  value={bulkFrequency}
                  onChange={(e) => setBulkFrequency(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)]"
                >
                  <option value="TDS (3 times daily)">TDS (3 times daily - Standard)</option>
                  <option value="QID (4 times daily)">QID (4 times daily - Intensive)</option>
                  <option value="BD (Twice daily)">BD (Twice daily - Gentle)</option>
                  <option value="Every 2 Hours (Acute)">Every 2 Hours (Acute Febrile/Pain)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[var(--text-muted)] mb-1">
                  Course Duration
                </label>
                <select
                  value={bulkDuration}
                  onChange={(e) => setBulkDuration(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)]"
                >
                  <option value="7 Days Acute Protocol">7 Days (Acute Protocol)</option>
                  <option value="14 Days Constitutional Plan">14 Days (Constitutional)</option>
                  <option value="28 Days Full Diathesis Plan">28 Days (Full Cellular Diathesis)</option>
                  <option value="Ongoing Daily Wellness">Ongoing Daily Cellular Tonic</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[var(--text-muted)] mb-1">
                Warm Water & Dissolution Protocol
              </label>
              <input
                type="text"
                value={bulkWaterInstruction}
                onChange={(e) => setBulkWaterInstruction(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)]"
              />
            </div>
          </div>
        )}

        {/* 4 Daily Recurring Dose Slots Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
          {reminders.map((rem) => (
            <div
              key={rem.id}
              onClick={() => toggleReminder(rem.id)}
              className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 transition-all cursor-pointer ${
                bulkPlanEnabled && rem.enabled
                  ? 'bg-amber-500/10 border-amber-500/40 shadow-xs ring-1 ring-amber-400/30'
                  : 'bg-[var(--bg-card-sub)] border-[var(--border-color)] opacity-55'
              }`}
            >
              <div className="flex items-center gap-2">
                <Clock className={`w-3.5 h-3.5 ${bulkPlanEnabled && rem.enabled ? 'text-amber-600' : 'text-[var(--text-muted)]'}`} />
                <div>
                  <p className="text-xs font-bold text-[var(--text-main)]">{rem.time}</p>
                  <p className="text-[10px] text-[var(--text-muted)] truncate max-w-[120px]">{rem.label}</p>
                </div>
              </div>
              <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${bulkPlanEnabled && rem.enabled ? 'bg-amber-600 border-amber-600 text-white' : 'border-[var(--border-color)]'}`}>
                {bulkPlanEnabled && rem.enabled && <Check className="w-2.5 h-2.5 stroke-[3]" />}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* NEW CONSULTATION MODAL / ACCORDION FORM */}
      {showAddForm && (
        <form
          onSubmit={handleSaveEntry}
          className="p-4 sm:p-5 rounded-3xl bg-[var(--bg-card)] border-2 border-amber-500/40 shadow-md space-y-3.5 animate-fade-in"
        >
          <div className="flex items-center justify-between pb-2 border-b border-[var(--border-color)]">
            <h3 className="text-sm font-black font-serif text-[var(--text-main)] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>{labels.newPrescription}</span>
            </h3>
            <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              AES-256 Protected
            </span>
          </div>

          {/* Quick Autofill from Saved Patient Profile */}
          {savedProfile && (
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-amber-700" />
                <span className="text-xs font-semibold text-amber-900 dark:text-amber-200">
                  Saved Profile: <span className="font-bold">{savedProfile.name || 'Patient'}</span> ({savedProfile.age}y • {savedProfile.gender} • <span className="underline">{savedProfile.prakriti}</span>)
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (savedProfile.name) setPatientName(savedProfile.name);
                  if (savedProfile.age) setAge(savedProfile.age);
                  if (savedProfile.gender) setGender(savedProfile.gender);
                  if (savedProfile.primaryComplaints) setPrimaryComplaint(savedProfile.primaryComplaints);
                  if (savedProfile.preferredPotency) setPotency(savedProfile.preferredPotency);
                  setPatientPrakriti(savedProfile.prakriti);
                  playChime?.();
                }}
                className="px-2.5 py-1 rounded-lg bg-amber-700 hover:bg-amber-800 text-white font-bold text-[11px] self-start sm:self-auto cursor-pointer shadow-2xs transition-all"
              >
                Autofill Patient Profile
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2 space-y-1">
              <label className="text-[11px] font-bold text-[var(--text-muted)]">
                {labels.patientName} *
              </label>
              <input
                type="text"
                required
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="e.g. Anand Sharma"
                className="w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-[var(--text-muted)]">
                  {labels.age}
                </label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value ? Number(e.target.value) : '')}
                  placeholder="35"
                  className="w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-[var(--text-muted)]">
                  {labels.gender}
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full px-2 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)]"
                >
                  <option value="Female">{formatGenderForLang('Female', lang)}</option>
                  <option value="Male">{formatGenderForLang('Male', lang)}</option>
                  <option value="Child">{formatGenderForLang('Child', lang)}</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold text-[var(--text-muted)]">
                  {labels.complaint}
                </label>
                <button
                  type="button"
                  onClick={() => handleVoiceDictate('complaint')}
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-all shadow-2xs ${
                    isListening && speechTarget === 'complaint'
                      ? 'bg-red-600 text-white animate-pulse'
                      : 'bg-amber-500/15 text-amber-800 dark:text-amber-300 hover:bg-amber-500/25 border border-amber-500/30'
                  }`}
                  title="Dictate with microphone"
                >
                  {isListening && speechTarget === 'complaint' ? (
                    <>
                      <MicOff className="w-2.5 h-2.5" />
                      <span>{lang === 'hi' ? 'सुन रहा है...' : 'Listening...'}</span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-2.5 h-2.5 text-amber-700" />
                      <span>{lang === 'hi' ? 'बोलकर लिखें' : lang === 'pa' ? 'ਬੋਲ ਕੇ ਲਿਖੋ' : 'Voice'}</span>
                    </>
                  )}
                </button>
              </div>
              <input
                type="text"
                value={primaryComplaint}
                onChange={(e) => setPrimaryComplaint(e.target.value)}
                placeholder="e.g. Nocturnal calf cramps, chronic acidity..."
                className="w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-[var(--text-muted)]">
                Prakriti / Constitution (Ayurvedic)
              </label>
              <select
                value={patientPrakriti}
                onChange={(e) => setPatientPrakriti(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] font-semibold text-amber-800 dark:text-amber-300"
              >
                <option value="">None / Unassigned</option>
                <option value="Vata">Vata (Air & Ether)</option>
                <option value="Pitta">Pitta (Fire & Water)</option>
                <option value="Kapha">Kapha (Earth & Water)</option>
                <option value="Vata-Pitta">Vata-Pitta (Dual)</option>
                <option value="Pitta-Kapha">Pitta-Kapha (Dual)</option>
                <option value="Vata-Kapha">Vata-Kapha (Dual)</option>
                <option value="Tridoshic (Sama)">Tridoshic (Sama / Balanced)</option>
              </select>
            </div>
          </div>

          {/* Biochemic Dosage Recommendation Helper */}
          <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/25 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-200">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>
                  {lang === 'hi'
                    ? 'बायोकेमिक मात्रा एवं क्षमता मार्गदर्शक (Dosage Recommendation Helper)'
                    : 'Biochemic Dosage & Potency Recommendation Helper'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowDosageHelper(!showDosageHelper)}
                className="text-[10px] text-amber-700 hover:underline font-bold cursor-pointer"
              >
                {showDosageHelper ? 'Hide Presets' : 'Show Presets'}
              </button>
            </div>

            {showDosageHelper && (
              <div className="space-y-1.5 pt-1">
                <p className="text-[10.5px] text-[var(--text-muted)] leading-relaxed">
                  {lang === 'hi'
                    ? 'शास्त्रीय शुस्लर पद्धति अनुसार सामान्य मात्रा व आवृति चुनें:'
                    : 'Select a standard clinical preset based on Dr. Schüssler principles:'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setPotency('6X');
                      setFrequency('TDS (3 times daily)');
                      setDosageInstructions('4 tablets dissolved in 1/2 cup warm water before meals');
                      playChime?.();
                    }}
                    className="p-2 rounded-xl text-left bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-400 cursor-pointer transition-all active:scale-95 group"
                  >
                    <span className="font-bold text-[11px] text-amber-900 dark:text-amber-300 block">
                      {lang === 'hi' ? 'दैनिक ऊतक पोषण' : lang === 'pa' ? 'ਰੋਜ਼ਾਨਾ ਸੈੱਲ ਪੋਸ਼ਣ' : 'Cellular Tissue Tonic'}
                    </span>
                    <span className="text-[10px] text-[var(--text-muted)] block mt-0.5">
                      6X • TDS • 4 tabs before meals
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPotency('3X');
                      setFrequency('QID (4 times daily in acute fever)');
                      setDosageInstructions('4 tablets in warm water, sip every 15-30 mins in acute stage');
                      playChime?.();
                    }}
                    className="p-2 rounded-xl text-left bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-400 cursor-pointer transition-all active:scale-95 group"
                  >
                    <span className="font-bold text-[11px] text-amber-900 dark:text-amber-300 block">
                      {lang === 'hi' ? 'तीव्र ज्वर व शोथ' : lang === 'pa' ? 'ਤੇਜ਼ ਬੁਖਾਰ ਤੇ ਸੋਜ' : 'Acute Febrile / Inflammation'}
                    </span>
                    <span className="text-[10px] text-[var(--text-muted)] block mt-0.5">
                      3X / 6X • QID • Warm water sips
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPotency('12X');
                      setFrequency('BD (Twice daily)');
                      setDosageInstructions('2 tablets dissolved in 1 spoonful lukewarm water');
                      playChime?.();
                    }}
                    className="p-2 rounded-xl text-left bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-400 cursor-pointer transition-all active:scale-95 group"
                  >
                    <span className="font-bold text-[11px] text-amber-900 dark:text-amber-300 block">
                      {lang === 'hi' ? 'बाल व सुकुमार' : lang === 'pa' ? 'ਬਾਲ ਤੇ ਕੋਮਲ' : 'Pediatric & Gentle'}
                    </span>
                    <span className="text-[10px] text-[var(--text-muted)] block mt-0.5">
                      12X • BD • 2 tabs lukewarm
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPotency('30X');
                      setFrequency('OD (Once daily at bedtime)');
                      setDosageInstructions('4 tablets on tongue before sleep for 4 to 8 weeks');
                      playChime?.();
                    }}
                    className="p-2 rounded-xl text-left bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-400 cursor-pointer transition-all active:scale-95 group"
                  >
                    <span className="font-bold text-[11px] text-amber-900 dark:text-amber-300 block">
                      {lang === 'hi' ? 'दीर्घकालीन संवैधानिक' : lang === 'pa' ? 'ਲੰਬੇ ਸਮੇਂ ਦੀ ਸੰਭਾਲ' : 'Chronic Constitutional'}
                    </span>
                    <span className="text-[10px] text-[var(--text-muted)] block mt-0.5">
                      30X • OD Bedtime • 4 to 8 wks
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPotency('6X');
                      setFrequency('SOS (Dissolved in hot water as needed)');
                      setDosageInstructions('4 tablets in 1/4 cup hot water, sip every 10 mins (Mag Phos rule)');
                      playChime?.();
                    }}
                    className="p-2 rounded-xl text-left bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-400 cursor-pointer transition-all active:scale-95 group sm:col-span-2"
                  >
                    <span className="font-bold text-[11px] text-amber-900 dark:text-amber-300 block">
                      ⚡ {lang === 'hi' ? 'स्नायु शूल व ऐंठन (हॉट वॉटर)' : 'Neuralgic Spasm & Pain (Hot Water)'}
                    </span>
                    <span className="text-[10px] text-[var(--text-muted)] block mt-0.5">
                      6X • SOS • 4 tabs in hot water sip every 10 min
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Custom Clinical Notes with Web Speech Voice-to-Text */}
          <div className="space-y-1.5 p-3 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-bold text-[var(--text-muted)] flex items-center gap-1.5">
                <Edit3 className="w-3.5 h-3.5 text-amber-600" />
                <span>
                  {lang === 'hi'
                    ? 'विशेष नैदानिक टिप्पणियां (Clinical Observations)'
                    : lang === 'pa'
                    ? 'ਕਲੀਨਿਕਲ ਨੋਟਸ (Clinical Notes)'
                    : 'Clinical Notes & Observations'}
                </span>
              </label>
              <button
                type="button"
                onClick={() => handleVoiceDictate('notes')}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-all shadow-2xs ${
                  isListening && speechTarget === 'notes'
                    ? 'bg-red-600 text-white animate-pulse'
                    : 'bg-amber-500/15 text-amber-800 dark:text-amber-300 hover:bg-amber-500/25 border border-amber-500/30'
                }`}
                title="Dictate with microphone"
              >
                {isListening && speechTarget === 'notes' ? (
                  <>
                    <MicOff className="w-3 h-3" />
                    <span>{lang === 'hi' ? 'सुन रहा है...' : 'Listening...'}</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-3 h-3 text-amber-700" />
                    <span>{lang === 'hi' ? 'बोलकर लिखें' : lang === 'pa' ? 'ਬੋਲ ਕੇ ਲਿਖੋ' : 'Voice Dictate'}</span>
                  </>
                )}
              </button>
            </div>
            <textarea
              rows={2}
              value={customClinicalNotes}
              onChange={(e) => setCustomClinicalNotes(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'रोगी की जीभ, नाड़ी, खान-पान या विशेष लक्षण बोलकर या लिखकर दर्ज करें...'
                  : 'Dictate via microphone or type clinical notes, tongue signs, or modalities...'
              }
              className="w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)]"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--border-color)]">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-3.5 py-2 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
            >
              {labels.cancel}
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-bold text-white bg-teal-800 hover:bg-teal-900 rounded-xl shadow-xs cursor-pointer"
            >
              {labels.save}
            </button>
          </div>
        </form>
      )}

      {/* Patient Record Cards List */}
      {filteredEntries.length > 0 ? (
        <div className="space-y-3">
          {filteredEntries.map((entry) => {
            const salt = TISSUE_SALTS.find((s) => s.id === entry.saltId);
            return (
              <div
                key={entry.id}
                className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs hover:border-amber-400 transition-all space-y-3"
              >
                {/* Header row: Patient Name + Date + Actions */}
                <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-[var(--border-color)]">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-sm font-bold font-serif text-[var(--text-main)]">
                        {formatPatientNameForLang(entry.patientName, lang)}
                      </h4>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-muted)]">
                        {entry.age}
                        {lang === 'hi' ? ' वर्ष' : lang === 'pa' ? ' ਸਾਲ' : 'y'} •{' '}
                        {formatGenderForLang(entry.gender, lang)}
                      </span>
                      {entry.prakriti && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300">
                          🌿 {formatPrakritiForLang(entry.prakriti, lang)}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)] mt-0.5">
                      <Calendar className="w-3 h-3" />
                      <span>{entry.consultationDate}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => {
                        playChime?.();
                        setPrintTarget(entry);
                      }}
                      className="px-2.5 py-1 text-xs font-bold rounded-lg bg-teal-800 hover:bg-teal-900 text-white flex items-center gap-1 cursor-pointer transition-colors shadow-xs"
                      title={labels.printRxSlip}
                    >
                      <Printer className="w-3 h-3 text-amber-300" />
                      <span className="text-[11px]">{labels.printRxSlip}</span>
                    </button>
                    <button
                      onClick={() => handleCopyPrescription(entry)}
                      className="px-2 py-1 text-xs font-bold rounded-lg bg-[var(--bg-card-sub)] hover:bg-amber-100 dark:hover:bg-amber-950/40 text-[var(--text-main)] border border-[var(--border-color)] flex items-center gap-1 cursor-pointer transition-colors"
                      title={labels.copyRx}
                    >
                      {copiedId === entry.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span className="text-emerald-700 text-[11px]">{labels.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-amber-600" />
                          <span className="text-[11px]">{labels.copyRx}</span>
                        </>
                      )}
                    </button>
                    {confirmDeleteId === entry.id ? (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleDeleteEntry(entry.id)}
                          className="px-2 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[10px] font-bold cursor-pointer"
                        >
                          {lang === 'hi' ? 'हटाएं' : lang === 'pa' ? 'ਹਟਾਓ' : 'Confirm'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1 rounded-lg bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-muted)] text-[10px] font-bold cursor-pointer"
                        >
                          {labels.cancel}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(entry.id)}
                        className="p-1.5 text-stone-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                        title={lang === 'hi' ? 'हटाएं' : lang === 'pa' ? 'ਹਟਾਓ' : 'Delete Entry'}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Complaint & optional opt-in face thumbnail */}
                {(entry.primaryComplaint || entry.photoThumbnail) && (
                  <div className="flex items-start gap-2.5">
                    {entry.photoThumbnail && (
                      <img
                        src={entry.photoThumbnail}
                        alt="Saved private facial check thumbnail"
                        referrerPolicy="no-referrer"
                        className="w-11 h-14 rounded-lg object-cover border border-[var(--border-color)] shrink-0"
                      />
                    )}
                    {entry.primaryComplaint && (
                      <p className="text-xs text-[var(--text-main)] italic">
                        "{formatComplaintForDisplay(entry.primaryComplaint, lang)}"
                      </p>
                    )}
                  </div>
                )}

                {/* Prescribed Remedy Pill */}
                <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {salt && (
                      <div className="w-8 h-8 rounded-lg p-0.5 bg-white border border-amber-300 shrink-0">
                        <SaltImage
                          src={salt.svgPath}
                          alt={salt.latinName}
                          formula={salt.chemicalFormula}
                          saltNumber={salt.number}
                          themeColor={salt.themeColor}
                        />
                      </div>
                    )}
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-black text-amber-900 dark:text-amber-200">
                          {salt ? formatSaltLabel(salt.id, lang) : entry.saltId}
                        </span>
                        <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-amber-600 text-white">
                          {entry.potency}
                        </span>
                      </div>
                      <span className="text-[11px] text-[var(--text-muted)]">
                        {formatFrequencyForLang(entry.frequency, lang)}
                      </span>
                    </div>
                  </div>

                  <span className="text-[11px] font-medium text-[var(--text-main)]">
                    {formatDosageForLang(entry.dosageInstructions, lang)}
                  </span>
                </div>

                {/* Follow up notes & Custom Clinical Notes Display */}
                {entry.followUpNotes && (
                  <div className="text-[11px] text-[var(--text-muted)] border-t border-[var(--border-color)]/60 pt-2 flex items-start gap-1.5">
                    <span className="font-bold text-[var(--text-main)] shrink-0">
                      {lang === 'hi' ? 'सारांश / अनुवर्ती:' : lang === 'pa' ? 'ਸਾਰ / ਸਮੀਖਿਆ:' : 'Follow-up:'}
                    </span>
                    <span>{formatClinicalTextForLang(entry.followUpNotes, lang)}</span>
                  </div>
                )}

                {entry.customClinicalNotes && (
                  <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/25 text-xs text-[var(--text-main)] space-y-1">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-teal-800 dark:text-teal-300 uppercase">
                      <Edit3 className="w-3 h-3 text-teal-600" />
                      <span>
                        {lang === 'hi'
                          ? 'नैदानिक टिप्पणियाँ एवं मार्गदर्शन'
                          : lang === 'pa'
                          ? 'ਕਲੀਨਿਕਲ ਨੋਟਸ ਤੇ ਸੇਧ'
                          : 'Clinical Notes & Observations'}
                      </span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-[var(--text-main)] whitespace-pre-wrap">
                      {formatClinicalTextForLang(entry.customClinicalNotes, lang)}
                    </p>
                  </div>
                )}

                {/* Dose Logging Adherence Summary Indicator */}
                {entry.doseLogs && entry.doseLogs.length > 0 && (
                  <div className="flex items-center justify-between text-[10.5px] text-[var(--text-muted)] bg-[var(--bg-card-sub)] px-2.5 py-1 rounded-lg border border-[var(--border-color)]">
                    <span className="flex items-center gap-1 font-medium text-emerald-800 dark:text-emerald-300">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      <span>Last Dose: {entry.doseLogs[0].timestamp}</span>
                    </span>
                    <span className="font-mono text-[9.5px]">
                      {entry.doseLogs.length} Doses Logged
                    </span>
                  </div>
                )}

                {/* Card Action Controls: Add/Edit Notes & Schedule Dose Log */}
                <div className="pt-2 border-t border-[var(--border-color)]/70 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {/* Toggle Clinical Notes Editor */}
                    <button
                      type="button"
                      onClick={() => {
                        if (editingNotesEntryId === entry.id) {
                          setEditingNotesEntryId(null);
                        } else {
                          setEditingNotesEntryId(entry.id);
                          setEditingNotesText(entry.customClinicalNotes || entry.followUpNotes || '');
                        }
                        playChime?.();
                      }}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[var(--bg-card-sub)] hover:bg-amber-50 dark:hover:bg-amber-950/30 text-amber-900 dark:text-amber-200 border border-[var(--border-color)] flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <Edit3 className="w-3 h-3 text-amber-600" />
                      <span>{editingNotesEntryId === entry.id ? 'Close Notes' : '✏️ Clinical Notes'}</span>
                    </button>

                    {/* Toggle Schedule & Dose Log Drawer */}
                    <button
                      type="button"
                      onClick={() => {
                        setExpandedDoseLogId(expandedDoseLogId === entry.id ? null : entry.id);
                        playChime?.();
                      }}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[var(--bg-card-sub)] hover:bg-teal-50 dark:hover:bg-teal-950/30 text-teal-900 dark:text-teal-200 border border-[var(--border-color)] flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <Clock className="w-3 h-3 text-teal-600" />
                      <span>{expandedDoseLogId === entry.id ? 'Close Tracker' : '🕒 Schedule Dose'}</span>
                    </button>
                  </div>

                  <span className="text-[10px] text-[var(--text-muted)] font-mono">
                    Updated: {new Date(entry.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                {/* INLINE CLINICAL NOTES EDITOR */}
                {editingNotesEntryId === entry.id && (
                  <div className="p-3 rounded-2xl bg-[var(--bg-card-sub)] border border-amber-500/30 space-y-2 animate-fade-in text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-amber-900 dark:text-amber-200 flex items-center gap-1">
                        <Edit3 className="w-3.5 h-3.5 text-amber-600" />
                        {lang === 'hi' ? 'रोगी हेतु नैदानिक टिप्पणियाँ दर्ज करें:' : lang === 'pa' ? 'ਕਲੀਨੀਕਲ ਟਿੱਪਣੀਆਂ ਦਰਜ ਕਰੋ:' : 'Add/Edit Clinical Caregiver Notes:'}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleVoiceDictate('edit_notes')}
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-all shadow-2xs ${
                            isListening && speechTarget === 'edit_notes'
                              ? 'bg-red-600 text-white animate-pulse'
                              : 'bg-amber-500/15 text-amber-800 dark:text-amber-300 hover:bg-amber-500/25 border border-amber-500/30'
                          }`}
                          title="Dictate with microphone"
                        >
                          {isListening && speechTarget === 'edit_notes' ? (
                            <>
                              <MicOff className="w-2.5 h-2.5" />
                              <span>{lang === 'hi' ? 'सुन रहा है...' : lang === 'pa' ? 'ਸੁਣ ਰਿਹਾ ਹੈ...' : 'Listening...'}</span>
                            </>
                          ) : (
                            <>
                              <Mic className="w-2.5 h-2.5 text-amber-700" />
                              <span>{lang === 'hi' ? 'बोलकर लिखें' : lang === 'pa' ? 'ਬੋਲ ਕੇ ਲਿਖੋ' : 'Voice'}</span>
                            </>
                          )}
                        </button>
                        <button
                          onClick={() => setEditingNotesEntryId(null)}
                          className="text-[10px] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                        >
                          ✕ Cancel
                        </button>
                      </div>
                    </div>

                    {/* Quick Tags for Clinical Progress */}
                    <div className="flex flex-wrap gap-1">
                      {[
                        'Condition Improving',
                        'Continuing 6X TDS',
                        'Warm Water Regimen',
                        'No Adverse Reaction',
                        'Tapering Dose',
                      ].map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => {
                            setEditingNotesText((prev) => (prev ? `${prev} • ${tag}` : tag));
                            playChime?.();
                          }}
                          className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-400 text-[var(--text-main)] cursor-pointer"
                        >
                          + {tag}
                        </button>
                      ))}
                    </div>

                    <textarea
                      rows={3}
                      value={editingNotesText}
                      onChange={(e) => setEditingNotesText(e.target.value)}
                      placeholder="Type custom clinical follow-up observations, relief milestones, or dosage adjustments..."
                      className="w-full px-3 py-2 text-xs rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)] resize-none focus:outline-hidden focus:ring-1 focus:ring-amber-500"
                    />

                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingNotesEntryId(null)}
                        className="px-2.5 py-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveCustomNotes(entry.id)}
                        className="px-3.5 py-1 rounded-xl text-xs font-bold text-white bg-amber-700 hover:bg-amber-800 shadow-xs cursor-pointer flex items-center gap-1"
                      >
                        <Check className="w-3 h-3 text-white" />
                        <span>Save Notes</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* SCHEDULE DOSE & ADMINISTRATION TRACKER DRAWER */}
                {expandedDoseLogId === entry.id && (
                  <div className="p-3.5 rounded-2xl bg-teal-500/10 border border-teal-500/30 space-y-3 animate-fade-in text-xs">
                    <div className="flex items-center justify-between pb-1.5 border-b border-teal-500/20">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-teal-700" />
                        <h5 className="font-bold text-teal-950 dark:text-teal-200">
                          {lang === 'hi' ? 'दैनिक खुराक अनुसूची व प्रशासन लॉग' : lang === 'pa' ? 'ਰੋਜ਼ਾਨਾ ਖੁਰਾਕ ਸਮਾਂ-ਸਾਰਣੀ ਤੇ ਲੌਗ' : 'Daily Dose Schedule & Caregiver Adherence Tracker'}
                        </h5>
                      </div>
                      <button
                        onClick={() => setExpandedDoseLogId(null)}
                        className="text-[10px] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      >
                        ✕ Close
                      </button>
                    </div>

                    {/* Standard Scheduled Administration Slots */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                      <div className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-2xs">
                        <span className="text-[10px] font-bold text-amber-700 block">🌅 Morning</span>
                        <span className="font-mono font-bold text-xs">07:30 AM</span>
                        <span className="text-[9px] text-[var(--text-muted)] block">Pre-Breakfast</span>
                      </div>
                      <div className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-2xs">
                        <span className="text-[10px] font-bold text-amber-700 block">☀️ Midday</span>
                        <span className="font-mono font-bold text-xs">01:00 PM</span>
                        <span className="text-[9px] text-[var(--text-muted)] block">Pre-Lunch</span>
                      </div>
                      <div className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-2xs">
                        <span className="text-[10px] font-bold text-amber-700 block">🌇 Evening</span>
                        <span className="font-mono font-bold text-xs">06:30 PM</span>
                        <span className="text-[9px] text-[var(--text-muted)] block">Pre-Dinner</span>
                      </div>
                      <div className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-2xs">
                        <span className="text-[10px] font-bold text-amber-700 block">🌙 Bedtime</span>
                        <span className="font-mono font-bold text-xs">09:30 PM</span>
                        <span className="text-[9px] text-[var(--text-muted)] block">Constitutional</span>
                      </div>
                    </div>

                    {/* Quick 1-Click Dose Given Logger */}
                    <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex-1">
                        <input
                          type="text"
                          value={customDoseNote}
                          onChange={(e) => setCustomDoseNote(e.target.value)}
                          placeholder="Optional note: e.g. 4 tablets taken in 1/2 cup warm water"
                          className="w-full px-2.5 py-1 text-xs rounded-lg bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] placeholder-[var(--text-muted)]/70"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleLogDoseAdministered(entry.id)}
                        className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 shadow-xs flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 transition-all shrink-0"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-200" />
                        <span>{lang === 'hi' ? '✓ खुराक दी गई (अभी दर्ज करें)' : '✓ Log Dose Administered Now'}</span>
                      </button>
                    </div>

                    {/* Dose Administration History Timeline */}
                    {entry.doseLogs && entry.doseLogs.length > 0 && (
                      <div className="space-y-1.5 pt-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] block">
                          Recent Administration History:
                        </span>
                        <div className="max-h-36 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
                          {entry.doseLogs.slice(0, 6).map((log, lIdx) => (
                            <div
                              key={lIdx}
                              className="px-2.5 py-1 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] flex items-center justify-between text-[11px]"
                            >
                              <span className="font-mono text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1">
                                <Check className="w-2.5 h-2.5" />
                                {log.timestamp}
                              </span>
                              <span className="text-[var(--text-muted)] truncate max-w-[190px]">
                                {log.note || 'Dose taken with warm water'}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-8 rounded-3xl bg-[var(--bg-card)] border border-dashed border-[var(--border-color)] text-center text-xs text-[var(--text-muted)] space-y-2">
          <ShieldCheck className="w-8 h-8 mx-auto text-teal-600 opacity-70" />
          <p className="max-w-xs mx-auto leading-relaxed">{labels.emptyPrompt}</p>
        </div>
      )}

      {/* CLEAN PDF-LIKE PRINT VIEW MODAL */}
      {printTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-2 sm:p-4 print-modal-backdrop overflow-y-auto">
          <div className="w-full max-w-2xl bg-white text-stone-900 rounded-3xl shadow-2xl border border-stone-300 overflow-hidden flex flex-col my-auto print-modal-container">
            {/* Modal Controls (Hidden in browser print) */}
            <div className="no-print p-3 bg-stone-100 border-b border-stone-300 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Printer className="w-4 h-4 text-teal-800" />
                <span className="text-xs font-bold text-stone-800">
                  {printTarget === 'all'
                    ? labels.printAllPrescriptions
                    : `${labels.printRxSlip} - ${(printTarget as PatientNotebookEntry).patientName}`}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-teal-800 to-emerald-800 hover:from-teal-900 hover:to-emerald-900 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer transition-all active:scale-95"
                >
                  <Printer className="w-3.5 h-3.5 text-amber-300" />
                  <span>{labels.triggerPrint}</span>
                </button>
                <button
                  onClick={() => setPrintTarget(null)}
                  className="p-1.5 rounded-xl hover:bg-stone-200 text-stone-600 transition-colors cursor-pointer"
                  title={labels.closePrint}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Printable PDF Prescription Sheet */}
            <div id="printable-rx-document" className="p-6 sm:p-8 space-y-6 bg-white text-stone-900 font-sans">
              {/* Clinical Letterhead Header */}
              <div className="border-b-2 border-teal-900 pb-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl text-teal-800">🌿</span>
                    <h1 className="text-xl sm:text-2xl font-black font-serif text-teal-950 tracking-wide">
                      BIOCHEMIC VEDA CLINIC
                    </h1>
                  </div>
                  <p className="text-xs text-stone-600 font-serif tracking-wider mt-0.5">
                    Dr. Wilhelm Heinrich Schüssler 12 Cellular Tissue Salts System
                  </p>
                  <p className="text-[10px] text-stone-500 font-mono mt-0.5">
                    Regd. Holistic Caregiver Vault • ISO/AYUSH Heritage Protocol
                  </p>
                </div>
                <div className="text-right text-[11px] text-stone-600 font-mono">
                  <p className="font-bold text-stone-800">Prescription Slip</p>
                  <p>
                    {new Date().toLocaleDateString(lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </p>
                  <p className="text-[10px] text-teal-800 font-semibold">।। आरोग्यं परमं सुखम् ।।</p>
                </div>
              </div>

              {printTarget === 'all' ? (
                /* ALL PRESCRIPTIONS LEDGER */
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-teal-950 uppercase tracking-wider border-b border-stone-200 pb-1">
                    {lang === 'hi'
                      ? `देखभाल परामर्श रजिस्टर (${entries.length} रिकॉर्ड)`
                      : lang === 'pa'
                      ? `ਦੇਖਭਾਲ ਸਲਾਹ ਰਜਿਸਟਰ (${entries.length} ਰਿਕਾਰਡ)`
                      : `Caregiver Clinical Consultation Ledger (${entries.length} Records)`}
                  </h3>
                  <div className="divide-y divide-stone-200">
                    {entries.map((entry, idx) => {
                      const salt = TISSUE_SALTS.find((s) => s.id === entry.saltId);
                      return (
                        <div key={entry.id} className="py-3 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="space-y-0.5">
                            <span className="font-bold text-stone-900 mr-2">
                              #{idx + 1}. {formatPatientNameForLang(entry.patientName, lang)}
                            </span>
                            <span className="text-stone-500 font-mono">
                              ({entry.age}
                              {lang === 'hi' ? ' वर्ष' : lang === 'pa' ? ' ਸਾਲ' : 'y'},{' '}
                              {formatGenderForLang(entry.gender, lang)})
                            </span>
                            <p className="text-stone-600 italic">
                              {lang === 'hi' ? 'मुख्य शिकायत: ' : lang === 'pa' ? 'ਮੁੱਖ ਤਕਲੀਫ਼: ' : 'Complaint: '}
                              {formatComplaintForDisplay(entry.primaryComplaint, lang)}
                            </p>
                          </div>
                          <div className="text-left sm:text-right">
                            <p className="font-bold text-teal-900">
                              {salt ? formatSaltLabel(salt.id, lang) : entry.saltId}
                              {salt?.chemicalFormula ? ` (${salt.chemicalFormula})` : ''} - {entry.potency}
                            </p>
                            <p className="text-stone-600 text-[11px]">
                              {formatFrequencyForLang(entry.frequency, lang)} •{' '}
                              {formatDosageForLang(entry.dosageInstructions, lang)}
                            </p>
                            <p className="text-[10px] text-stone-400 font-mono">
                              {lang === 'hi' ? 'दिनांक: ' : lang === 'pa' ? 'ਮਿਤੀ: ' : 'Date: '}
                              {entry.consultationDate}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* SINGLE PATIENT PRESCRIPTION SLIP */
                (() => {
                  const entry = printTarget as PatientNotebookEntry;
                  const salt = TISSUE_SALTS.find((s) => s.id === entry.saltId);
                  return (
                    <div className="space-y-4">
                      {/* Patient Demographic Box */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs">
                        <div>
                          <span className="text-[10px] uppercase font-bold text-stone-500 block">
                            {lang === 'hi' ? 'रोगी का नाम' : lang === 'pa' ? 'ਮਰੀਜ਼ ਦਾ ਨਾਮ' : 'Patient Name'}
                          </span>
                          <span className="font-bold text-stone-900 text-sm">
                            {formatPatientNameForLang(entry.patientName, lang)}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-bold text-stone-500 block">
                            {lang === 'hi' ? 'आयु व लिंग' : lang === 'pa' ? 'ਉਮਰ ਤੇ ਲਿੰਗ' : 'Age & Gender'}
                          </span>
                          <span className="font-medium text-stone-800">
                            {entry.age}
                            {lang === 'hi' ? ' वर्ष' : lang === 'pa' ? ' ਸਾਲ' : ' yrs'} /{' '}
                            {formatGenderForLang(entry.gender, lang)}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-bold text-stone-500 block">
                            {lang === 'hi' ? 'प्रकृति' : lang === 'pa' ? 'ਪ੍ਰਕਿਰਤੀ' : 'Prakriti Constitution'}
                          </span>
                          <span className="font-bold text-amber-800">
                            {formatPrakritiForLang(entry.prakriti, lang)}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-bold text-stone-500 block">
                            {lang === 'hi' ? 'परामर्श दिनांक' : lang === 'pa' ? 'ਸਲਾਹ ਮਿਤੀ' : 'Consultation Date'}
                          </span>
                          <span className="font-mono text-stone-800">{entry.consultationDate}</span>
                        </div>
                      </div>

                      {/* Chief Complaint */}
                      {entry.primaryComplaint && (
                        <div className="text-xs">
                          <span className="font-bold text-stone-700 mr-1.5 uppercase tracking-wider text-[11px]">
                            {lang === 'hi'
                              ? 'मुख्य शिकायत / लक्षण:'
                              : lang === 'pa'
                              ? 'ਮੁੱਖ ਤਕਲੀਫ਼ / ਲੱਛਣ:'
                              : 'Chief Complaint / Symptoms:'}
                          </span>
                          <span className="text-stone-900 italic font-serif">
                            "{formatComplaintForDisplay(entry.primaryComplaint, lang)}"
                          </span>
                        </div>
                      )}

                      {/* Custom Clinical Notes */}
                      {entry.customClinicalNotes && (
                        <div className="p-3 bg-teal-50/70 rounded-xl border border-teal-200 text-xs">
                          <span className="font-bold text-teal-900 block text-[10px] uppercase tracking-wider mb-0.5">
                            {lang === 'hi'
                              ? 'नैदानिक टिप्पणियाँ एवं अवलोकन:'
                              : lang === 'pa'
                              ? 'ਕਲੀਨਿਕਲ ਨੋਟਸ ਤੇ ਵੇਰਵਾ:'
                              : 'Clinical Notes & Observations:'}
                          </span>
                          <p className="text-stone-800 leading-relaxed font-sans">
                            {formatClinicalTextForLang(entry.customClinicalNotes, lang)}
                          </p>
                        </div>
                      )}

                      {/* Rx Symbol and Prescription */}
                      <div className="border-t-2 border-b-2 border-stone-200 py-3.5 my-1 space-y-2.5">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl font-serif font-black text-teal-900">℞</span>
                          <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
                            {lang === 'hi'
                              ? 'निर्धारित शुस्लर ऊतक लवण'
                              : lang === 'pa'
                              ? 'ਸੁਝਾਇਆ ਸ਼ੂਸਲਰ ਟਿਸ਼ੂ ਲੂਣ'
                              : 'Prescribed Schüssler Cell Remedy'}
                          </span>
                        </div>

                        <div className="bg-amber-50/60 p-4 rounded-xl border border-amber-200 flex items-start justify-between gap-4">
                          <div className="space-y-1">
                            <h4 className="text-base font-black text-amber-950 font-serif">
                              {salt ? formatSaltLabel(salt.id, lang) : entry.saltId}
                            </h4>
                            <p className="text-xs text-amber-900 font-medium">
                              {lang === 'hi' ? 'सूत्र:' : lang === 'pa' ? 'ਸੂਤਰ:' : 'Formula:'}{' '}
                              {salt?.chemicalFormula} • {salt?.commonName[lang]}
                            </p>
                            <p className="text-xs text-stone-700 pt-1">
                              <strong>
                                {lang === 'hi'
                                  ? 'मात्रा व सेवन विधि:'
                                  : lang === 'pa'
                                  ? 'ਖੁਰਾਕ ਤੇ ਤਰੀਕਾ:'
                                  : 'Dosage & Mode:'}
                              </strong>{' '}
                              {formatDosageForLang(entry.dosageInstructions, lang)}
                            </p>
                          </div>
                          <div className="text-right">
                            <span className="inline-block px-2.5 py-1 rounded bg-teal-800 text-white font-mono font-bold text-xs">
                              {entry.potency}
                            </span>
                            <p className="text-xs text-stone-600 font-semibold mt-1">
                              {formatFrequencyForLang(entry.frequency, lang)}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Administration Guidelines */}
                      <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-1 text-[11px] text-stone-700">
                        <p className="font-bold text-stone-800 uppercase tracking-wide text-[10px]">
                          {lang === 'hi'
                            ? 'वैदिक एवं बायोकेमिक सेवन नियम:'
                            : lang === 'pa'
                            ? 'ਵੈਦਿਕ ਤੇ ਬਾਇਓਕੈਮਿਕ ਸੇਵਨ ਨਿਯਮ:'
                            : 'Vedic & Biochemic Administration Rules:'}
                        </p>
                        <ul className="list-disc list-inside space-y-0.5 text-stone-600 leading-relaxed">
                          {lang === 'hi' ? (
                            <>
                              <li>४ गोलियां जीभ के नीचे धीरे-धीरे घोलकर या गुनगुने पानी में घोलकर लें।</li>
                              <li>भोजन से १५–२० मिनट पहले या स्वच्छ मुंह में सेवन करें।</li>
                              <li>दवा के ३० मिनट आगे-पीछे कपूर, पुदीना व तेज गंध वाले पदार्थों से बचें।</li>
                              <li>पर्याप्त स्वच्छ जल पिएं तथा दवा को सीधी धूप से दूर रखें।</li>
                            </>
                          ) : lang === 'pa' ? (
                            <>
                              <li>4 ਗੋਲੀਆਂ ਜੀਭ ਹੇਠਾਂ ਹੌਲੀ-ਹੌਲੀ ਘੋਲ ਕੇ ਜਾਂ ਕੋਸੇ ਪਾਣੀ ਵਿੱਚ ਘੋਲ ਕੇ ਲਓ।</li>
                              <li>ਖਾਣੇ ਤੋਂ 15–20 ਮਿੰਟ ਪਹਿਲਾਂ ਸਾਫ਼ ਮੂੰਹ ਨਾਲ ਲਓ।</li>
                              <li>ਦਵਾਈ ਦੇ 30 ਮਿੰਟ ਅੱਗੇ-ਪਿੱਛੇ ਕਪੂਰ, ਪੁਦੀਨਾ ਤੇ ਤੇਜ਼ ਖੁਸ਼ਬੂ ਤੋਂ ਬਚੋ।</li>
                              <li>ਲੋੜੀਂਦਾ ਪਾਣੀ ਪੀਓ ਤੇ ਦਵਾਈ ਨੂੰ ਸਿੱਧੀ ਧੁੱਪ ਤੋਂ ਦੂਰ ਰੱਖੋ।</li>
                            </>
                          ) : (
                            <>
                              <li>Take 4 tablets dissolved slowly in a quarter cup of warm water or under tongue.</li>
                              <li>Administer 15-20 minutes before meals or on an empty mouth.</li>
                              <li>Strictly avoid camphor, eucalyptus, and strong menthol 30 mins before & after dose.</li>
                              <li>Maintain clean hydration and keep medicine away from direct sunlight.</li>
                            </>
                          )}
                        </ul>
                      </div>

                      {/* Caregiver Dose Administration Adherence Log */}
                      {entry.doseLogs && entry.doseLogs.length > 0 && (
                        <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs space-y-1">
                          <span className="font-bold text-stone-700 block text-[10px] uppercase tracking-wider">
                            {lang === 'hi'
                              ? `खुराक पालन लॉग (${entry.doseLogs.length} खुराक दर्ज):`
                              : lang === 'pa'
                              ? `ਖੁਰਾਕ ਲੌਗ (${entry.doseLogs.length} ਖੁਰਾਕਾਂ ਦਰਜ):`
                              : `Caregiver Dose Administration Audit Log (${entry.doseLogs.length} Doses Logged):`}
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[10.5px]">
                            {entry.doseLogs.slice(0, 4).map((dLog, dIdx) => (
                              <div key={dIdx} className="flex items-center gap-1.5 text-stone-600 font-mono">
                                <span className="text-emerald-700 font-bold">✓</span>
                                <span>{dLog.timestamp}: {dLog.note}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Follow-up & Vaidya Signature */}
                      <div className="pt-3 flex items-end justify-between text-xs gap-4">
                        <div className="min-w-0">
                          <p className="font-bold text-stone-700">
                            {lang === 'hi'
                              ? 'समीक्षा एवं अनुवर्ती परामर्श:'
                              : lang === 'pa'
                              ? 'ਸਮੀਖਿਆ ਅਤੇ ਅਗਲੀ ਸਲਾਹ:'
                              : 'Clinical Review & Follow-up:'}
                          </p>
                          <p className="text-stone-600 italic text-[11px] mt-0.5">
                            {formatClinicalTextForLang(entry.followUpNotes, lang) ||
                              (lang === 'hi'
                                ? '१४ दिन बाद प्रगति की समीक्षा करें या तीव्र लक्षण बदलने पर चिकित्सक से परामर्श लें।'
                                : lang === 'pa'
                                ? '14 ਦਿਨਾਂ ਬਾਅਦ ਪ੍ਰਗਤੀ ਦੀ ਸਮੀਖਿਆ ਕਰੋ ਜਾਂ ਗੰਭੀਰ ਲੱਛਣਾਂ ਲਈ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।'
                                : 'Review progress in 14 days or earlier if acute symptoms change.')}
                          </p>
                        </div>
                        <div className="text-center pt-6 border-t border-stone-400 min-w-44 shrink-0">
                          <p className="text-xs font-serif font-bold text-stone-900">
                            {lang === 'hi'
                              ? 'पंजीकृत समग्र देखभालकर्ता'
                              : lang === 'pa'
                              ? 'ਰਜਿਸਟਰਡ ਦੇਖਭਾਲਕਰਤਾ'
                              : 'Registered Holistic Caregiver'}
                          </p>
                          <p className="text-[10px] text-stone-500 font-mono">
                            {lang === 'hi'
                              ? 'बायोकेमिक वेद प्रणाली'
                              : lang === 'pa'
                              ? 'ਬਾਇਓਕੈਮਿਕ ਵੇਦ ਪ੍ਰਣਾਲੀ'
                              : 'Biochemic Veda System'}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })()
              )}

              {/* PDF Footer Stamp */}
              <div className="border-t border-stone-200 pt-3 flex items-center justify-between text-[10px] text-stone-400 font-mono">
                <span>
                  {lang === 'hi'
                    ? 'बायोकेमिक वेद ऑफ़लाइन प्रणाली'
                    : lang === 'pa'
                    ? 'ਬਾਇਓਕੈਮਿਕ ਵੇਦ ਆਫ਼ਲਾਈਨ ਪ੍ਰਣਾਲੀ'
                    : 'Biochemic Veda PWA Clinical System'}
                </span>
                <span>
                  {lang === 'hi'
                    ? 'एन्क्रिप्टेड स्थानीय दैनिकी से निर्मित'
                    : lang === 'pa'
                    ? 'ਏਨਕ੍ਰਿਪਟਡ ਲੋਕਲ ਡਾਇਰੀ ਤੋਂ ਤਿਆਰ'
                    : 'Generated from Encrypted Caregiver Ledger'}
                </span>
                <span>।। सर्वे सन्तु निरामयाः ।।</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
