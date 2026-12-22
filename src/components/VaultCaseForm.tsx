import React, { useState, useEffect, useMemo } from 'react';
import {
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2,
  Printer,
  FilePlus2,
  Save,
  Check,
  UserCheck,
  AlertTriangle,
  Sparkles,
  FolderOpen,
  BookOpen,
  ShieldCheck,
} from 'lucide-react';
import {
  AssistantCaseFormPrefill,
  BiochemicCaseRecord,
  CaseComplaintRow,
  Language,
  PatientNotebookEntry,
  VaultTab,
} from '../types';
import {
  TONGUE_COATING_OPTIONS,
  TONGUE_MOISTURE_OPTIONS,
  DISCHARGE_TYPE_OPTIONS,
  DISCHARGE_APPEARANCE_OPTIONS,
  FACIAL_COMPLEXION_OPTIONS,
  SKIN_TEXTURE_OPTIONS,
  THERMAL_REACTION_OPTIONS,
  AGGRAVATION_OPTIONS,
  AMELIORATION_OPTIONS,
  TEMPERAMENT_OPTIONS,
  CASE_FORM_SAFETY_DISCLAIMER,
  analyzeCaseIndicators,
  CaseIndicatorOption,
} from '../data/caseFormOptions';
import { getMergedTissueSalts } from '../utils/adminOverrides';
import {
  loadSecureCaseRecords,
  saveSecureCaseRecords,
  loadSecureNotebook,
  saveSecureNotebook,
} from '../utils/crypto';
import {
  formatDosageForLang,
  formatFrequencyForLang,
  formatGenderForLang,
  formatPatientNameForLang,
  normalizeGenderKey,
  resolvePatientDemographics,
} from '../utils/caseRecordFormatting';
import { CaseFormA4PrintSheet } from './CaseFormA4PrintSheet';

interface FamilyMemberStored {
  id: string;
  name: string;
  ageGroup?: string;
  ageYears?: number;
  gender?: string;
  notes?: string;
}

interface VaultCaseFormProps {
  lang: Language;
  onNavigateVault?: (tab: VaultTab, preselectedSaltId?: string) => void;
  playChime?: () => void;
  initialCaseId?: string | null;
  assistantCasePrefill?: AssistantCaseFormPrefill | null;
}

function createEmptyComplaintRow(): CaseComplaintRow {
  return {
    id: `cmp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    locationTissue: '',
    sensationCharacter: '',
    duration: '',
    modalities: '',
    concomitants: '',
  };
}

function createFreshCaseRecord(): BiochemicCaseRecord {
  const now = new Date();
  const isoDate = now.toISOString().slice(0, 10);
  const shortCode = `BV-${now.getFullYear().toString().slice(-2)}${String(
    now.getMonth() + 1
  ).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(
    now.getHours()
  ).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}`;

  return {
    id: `case_${Date.now()}`,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    date: isoDate,
    caseRegNo: shortCode,
    patientName: '',
    age: '',
    sex: '',
    maritalStatus: '',
    occupation: '',
    addressPhone: '',
    complaints: [createEmptyComplaintRow()],
    onsetAndCourse: '',
    pastHistory: '',
    currentMedications: '',
    familyHistory: '',
    tongueCoating: [],
    tongueMoisture: [],
    dischargeType: [],
    dischargeAppearance: [],
    facialComplexion: [],
    skinTexture: [],
    thermalReaction: [],
    aggravations: [],
    ameliorations: [],
    appetiteCravings: '',
    aversions: '',
    thirstType: '',
    thirstNotes: '',
    stoolUrine: '',
    sleepDreams: '',
    menstrualObstetric: '',
    temperaments: [],
    mentalNotes: '',
    bp: '',
    pulse: '',
    temp: '',
    weight: '',
    systemicExam: '',
    potencyBioCombNotes: '',
    dietRegimenAdvice: '',
  };
}

export const VaultCaseForm: React.FC<VaultCaseFormProps> = ({
  lang,
  onNavigateVault,
  playChime,
  initialCaseId,
  assistantCasePrefill,
}) => {
  const [record, setRecord] = useState<BiochemicCaseRecord>(() => createFreshCaseRecord());
  const [savedRecords, setSavedRecords] = useState<BiochemicCaseRecord[]>([]);
  const [openSections, setOpenSections] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: false,
    4: false,
    5: false,
    6: false,
    7: false,
    8: true,
  });
  const [showSavedDrawer, setShowSavedDrawer] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [saveToast, setSaveToast] = useState<string | null>(null);
  const [journalLogged, setJournalLogged] = useState(false);
  const [printPreviewMode, setPrintPreviewMode] = useState<'filled' | 'blank' | null>(null);

  const tissueSalts = useMemo(() => getMergedTissueSalts(), []);
  const analyzedSalts = useMemo(() => analyzeCaseIndicators(record), [record]);

  // Load family profiles & primary profile for 1-tap autofill
  const familyProfiles = useMemo<FamilyMemberStored[]>(() => {
    const list: FamilyMemberStored[] = [];
    try {
      const famRaw = localStorage.getItem('biochemic_family_profiles_v1');
      if (famRaw) {
        const parsed = JSON.parse(famRaw);
        if (Array.isArray(parsed)) {
          parsed.forEach((m) => {
            if (m && m.name) list.push(m);
          });
        }
      }
      const primaryRaw = localStorage.getItem('biochem_patient_profile');
      if (primaryRaw) {
        const p = JSON.parse(primaryRaw);
        if (p?.name && !list.some((m) => m.name === p.name)) {
          list.unshift({
            id: 'primary_profile',
            name: p.name,
            ageYears: p.age,
            gender: p.gender,
            notes: p.primaryComplaints || p.notes,
          });
        }
      }
    } catch {
      // ignore storage errors
    }
    return list;
  }, []);

  // Load encrypted saved case records
  useEffect(() => {
    let active = true;
    loadSecureCaseRecords().then((loaded) => {
      if (!active || !Array.isArray(loaded)) return;
      setSavedRecords(loaded);
      if (initialCaseId) {
        const found = loaded.find((item) => item.id === initialCaseId);
        if (found) {
          setRecord(found);
        }
      }
    });
    return () => {
      active = false;
    };
  }, [initialCaseId]);

  // Apply one-click auto-fill from Veda Assistant v2.0
  const lastAppliedPrefillTsRef = React.useRef<number | null>(null);
  useEffect(() => {
    if (!assistantCasePrefill || assistantCasePrefill.timestamp === lastAppliedPrefillTsRef.current) {
      return;
    }
    lastAppliedPrefillTsRef.current = assistantCasePrefill.timestamp;
    const demo = resolvePatientDemographics(lang);
    const hasCustomProfileName =
      typeof window !== 'undefined' &&
      Boolean(
        (() => {
          try {
            const p = JSON.parse(localStorage.getItem('biochem_patient_profile') || '{}');
            return p?.name?.trim();
          } catch {
            return '';
          }
        })()
      );
    const hasCustomProfileAge =
      typeof window !== 'undefined' &&
      Boolean(
        (() => {
          try {
            const p = JSON.parse(localStorage.getItem('biochem_patient_profile') || '{}');
            return p?.age !== undefined && p?.age !== null && String(p.age).trim() !== '';
          } catch {
            return '';
          }
        })()
      );

    setRecord((prev) => {
      const fresh = createFreshCaseRecord();
      const firstRow = createEmptyComplaintRow();
      firstRow.locationTissue = assistantCasePrefill.chiefComplaint;
      firstRow.modalities = assistantCasePrefill.modalitiesText || '';

      return {
        ...fresh,
        patientName: prev.patientName.trim() || (hasCustomProfileName ? demo.patientName : ''),
        age: prev.age.trim() || (hasCustomProfileAge ? String(demo.age) : ''),
        sex: prev.sex.trim() || (demo.gender ? formatGenderForLang(demo.gender, lang) : ''),
        complaints: [firstRow],
        onsetAndCourse: assistantCasePrefill.onsetAndCourse || '',
        tongueCoating: assistantCasePrefill.tongueCoating || [],
        dischargeAppearance: assistantCasePrefill.dischargeAppearance || [],
        ameliorations: assistantCasePrefill.ameliorations || [],
        aggravations: assistantCasePrefill.aggravations || [],
        potencyBioCombNotes: assistantCasePrefill.potencyBioCombNotes,
        dietRegimenAdvice: assistantCasePrefill.dietRegimenAdvice,
        updatedAt: new Date().toISOString(),
      };
    });
    setOpenSections({ 1: true, 2: true, 3: false, 4: true, 5: false, 6: false, 7: false, 8: true });
    showStatus(
      lang === 'hi'
        ? '✓ वेद सहायक के निष्कर्ष से केस प्रपत्र भर दिया गया!'
        : lang === 'pa'
        ? '✓ ਵੇਦ ਸਹਾਇਕ ਦੀ ਰਿਪੋਰਟ ਨਾਲ ਕੇਸ ਫਾਰਮ ਭਰ ਦਿੱਤਾ ਗਿਆ!'
        : '✓ Case Record Form auto-filled from Veda Assistant!'
    );
    playChime?.();
  }, [assistantCasePrefill, lang, playChime]);

  const showStatus = (msg: string) => {
    setSaveToast(msg);
    setTimeout(() => setSaveToast(null), 3000);
  };

  const toggleSection = (num: number) => {
    setOpenSections((prev) => ({ ...prev, [num]: !prev[num] }));
    playChime?.();
  };

  const expandAll = (expand: boolean) => {
    const next: Record<number, boolean> = {};
    for (let i = 1; i <= 8; i++) next[i] = expand;
    setOpenSections(next);
    playChime?.();
  };

  const goToStepSection = (target: number) => {
    setOpenSections((prev) => ({ ...prev, [target]: true }));
    playChime?.();
  };

  const applyFamilyAutoFill = (member: FamilyMemberStored) => {
    setRecord((prev) => ({
      ...prev,
      patientName: member.name || prev.patientName,
      age:
        member.ageYears !== undefined && member.ageYears !== null
          ? String(member.ageYears)
          : prev.age,
      sex:
        member.gender || member.ageGroup
          ? formatGenderForLang(member.gender || member.ageGroup, lang)
          : prev.sex,
      pastHistory:
        member.notes && !prev.pastHistory
          ? member.notes
          : prev.pastHistory,
      updatedAt: new Date().toISOString(),
    }));
    playChime?.();
    showStatus(
      lang === 'hi'
        ? `✓ ${member.name} का विवरण भरा गया`
        : lang === 'pa'
        ? `✓ ${member.name} ਦੀ ਜਾਣਕਾਰੀ ਭਰੀ ਗਈ`
        : `✓ Auto-filled details for ${member.name}`
    );
  };

  const toggleMultiOption = (
    field:
      | 'tongueCoating'
      | 'tongueMoisture'
      | 'dischargeType'
      | 'dischargeAppearance'
      | 'facialComplexion'
      | 'skinTexture'
      | 'thermalReaction'
      | 'aggravations'
      | 'ameliorations'
      | 'temperaments',
    optionId: string
  ) => {
    setRecord((prev) => {
      const current = prev[field];
      const next = current.includes(optionId)
        ? current.filter((item) => item !== optionId)
        : [...current, optionId];
      return { ...prev, [field]: next, updatedAt: new Date().toISOString() };
    });
  };

  const updateComplaintRow = (
    rowId: string,
    key: keyof Omit<CaseComplaintRow, 'id'>,
    value: string
  ) => {
    setRecord((prev) => ({
      ...prev,
      complaints: prev.complaints.map((r) =>
        r.id === rowId ? { ...r, [key]: value } : r
      ),
      updatedAt: new Date().toISOString(),
    }));
  };

  const addComplaintRow = () => {
    setRecord((prev) => ({
      ...prev,
      complaints: [...prev.complaints, createEmptyComplaintRow()],
    }));
    playChime?.();
  };

  const removeComplaintRow = (rowId: string) => {
    setRecord((prev) => {
      const remaining = prev.complaints.filter((r) => r.id !== rowId);
      return {
        ...prev,
        complaints: remaining.length > 0 ? remaining : [createEmptyComplaintRow()],
      };
    });
    playChime?.();
  };

  const handleSaveCaseRecord = async () => {
    const nowIso = new Date().toISOString();
    const recordToSave: BiochemicCaseRecord = {
      ...record,
      patientName:
        record.patientName.trim() || formatPatientNameForLang('Unnamed Case Record', lang),
      sex: record.sex ? formatGenderForLang(record.sex, lang) : '',
      updatedAt: nowIso,
    };

    const existingIdx = savedRecords.findIndex((r) => r.id === recordToSave.id);
    const updatedList =
      existingIdx >= 0
        ? savedRecords.map((r) => (r.id === recordToSave.id ? recordToSave : r))
        : [recordToSave, ...savedRecords];

    setRecord(recordToSave);
    setSavedRecords(updatedList);
    await saveSecureCaseRecords(updatedList);
    playChime?.();
    showStatus(
      lang === 'hi'
        ? '✓ एन्क्रिप्टेड जर्नल में केस सुरक्षित किया गया!'
        : lang === 'pa'
        ? '✓ ਸੁਰੱਖਿਅਤ ਡਾਇਰੀ ਵਿੱਚ ਕੇਸ ਸਾਂਭਿਆ ਗਿਆ!'
        : '✓ Case record saved to encrypted local storage!'
    );
  };

  const handleLogToJournal = async () => {
    const topSaltId = analyzedSalts[0]?.saltId || 'calc-phos';
    const topSalt = tissueSalts.find((s) => s.id === topSaltId);
    const defaultEvaluation =
      lang === 'hi'
        ? 'बायोकेमिक केस मूल्यांकन'
        : lang === 'pa'
        ? 'ਬਾਇਓਕੈਮਿਕ ਕੇਸ ਮੁਲਾਂਕਣ'
        : 'Biochemic Case Evaluation';
    const complaintSummary =
      record.complaints
        .map((c) => [c.locationTissue, c.sensationCharacter].filter(Boolean).join(': '))
        .filter(Boolean)
        .join(' | ') || defaultEvaluation;

    const caseFallbackName = formatPatientNameForLang('Case Record Patient', lang);
    const { patientName, age, gender, prakriti } = resolvePatientDemographics(
      lang,
      {
        patientName: record.patientName,
        age: record.age,
        gender: record.sex,
      },
      caseFallbackName
    );

    const regPrefix =
      lang === 'hi' ? 'केस पंजीकरण' : lang === 'pa' ? 'ਕੇਸ ਰਜਿਸਟ੍ਰੇਸ਼ਨ' : 'Case Reg';
    const datePrefix =
      lang === 'hi' ? 'दिनांक' : lang === 'pa' ? 'ਮਿਤੀ' : 'Date';
    const bpPrefix = lang === 'hi' ? 'रक्तचाप' : lang === 'pa' ? 'ਬੀ.ਪੀ.' : 'BP';
    const pulsePrefix = lang === 'hi' ? 'नाड़ी' : lang === 'pa' ? 'ਨਬਜ਼' : 'Pulse';
    const tempPrefix = lang === 'hi' ? 'तापमान' : lang === 'pa' ? 'ਤਾਪਮਾਨ' : 'Temp';
    const mentalPrefix =
      lang === 'hi' ? 'मानसिक स्थिति' : lang === 'pa' ? 'ਮਾਨਸਿਕ ਸਥਿਤੀ' : 'Mental';

    const newEntry: PatientNotebookEntry = {
      id: `case_rx_${Date.now()}`,
      patientName,
      age,
      gender,
      primaryComplaint: `[${record.caseRegNo}] ${complaintSummary}`,
      saltId: topSalt?.id || 'calc-phos',
      potency: '6X',
      frequency: formatFrequencyForLang('TDS (3 times daily)', lang),
      dosageInstructions:
        record.potencyBioCombNotes.trim() ||
        formatDosageForLang(
          '4 tablets dissolved in warm water before meals (per Case Record)',
          lang
        ),
      followUpNotes:
        record.dietRegimenAdvice.trim() ||
        `${regPrefix}: ${record.caseRegNo} | ${datePrefix}: ${record.date}`,
      consultationDate: new Date().toLocaleDateString(
        lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US',
        { year: 'numeric', month: 'short', day: 'numeric' }
      ),
      updatedAt: new Date().toISOString(),
      prakriti,
      customClinicalNotes: [
        record.bp ? `${bpPrefix}: ${record.bp}` : '',
        record.pulse ? `${pulsePrefix}: ${record.pulse}` : '',
        record.temp ? `${tempPrefix}: ${record.temp}` : '',
        record.mentalNotes ? `${mentalPrefix}: ${record.mentalNotes}` : '',
      ]
        .filter(Boolean)
        .join(' • '),
    };

    const existing = (await loadSecureNotebook()) || [];
    await saveSecureNotebook([newEntry, ...(Array.isArray(existing) ? existing : [])]);
    setJournalLogged(true);
    playChime?.();
    setTimeout(() => setJournalLogged(false), 3500);
  };

  const handleLoadSavedRecord = (item: BiochemicCaseRecord) => {
    setRecord(item);
    setShowSavedDrawer(false);
    playChime?.();
    showStatus(
      lang === 'hi'
        ? `✓ ${item.patientName} का केस खोला गया`
        : lang === 'pa'
        ? `✓ ${item.patientName} ਦਾ ਕੇਸ ਖੋਲ੍ਹਿਆ ਗਿਆ`
        : `✓ Loaded case record for ${item.patientName}`
    );
  };

  const handleDeleteSavedRecord = async (id: string) => {
    const updated = savedRecords.filter((r) => r.id !== id);
    setSavedRecords(updated);
    setConfirmDeleteId(null);
    await saveSecureCaseRecords(updated);
    if (record.id === id) {
      setRecord(createFreshCaseRecord());
    }
    playChime?.();
  };

  const handleStartFresh = () => {
    setRecord(createFreshCaseRecord());
    setOpenSections({ 1: true, 2: true, 3: false, 4: false, 5: false, 6: false, 7: false, 8: true });
    playChime?.();
    showStatus(
      lang === 'hi'
        ? '✓ नया खाली केस प्रपत्र तैयार है'
        : lang === 'pa'
        ? '✓ ਨਵਾਂ ਖਾਲੀ ਕੇਸ ਫਾਰਮ ਤਿਆਰ ਹੈ'
        : '✓ Started fresh case record form'
    );
  };

  const handleExportPdf = (mode: 'filled' | 'blank') => {
    setPrintPreviewMode(mode);
    playChime?.();
    setTimeout(() => {
      try {
        window.print();
      } catch {
        // print dialog remains accessible inside CaseFormA4PrintSheet modal
      }
    }, 180);
  };

  const t = {
    en: {
      title: 'Biochemic Case Record Form',
      subtitle: '8-Section Holistic Schüssler Case-Taking & A4 PDF Sheet',
      exportFilled: 'Export Filled Case Sheet (A4 PDF)',
      exportBlank: 'Download Blank Printable Form (A4 PDF)',
      saveBtn: 'Save Case Record',
      freshBtn: 'Start Fresh Form',
      savedBtn: 'Saved Cases',
      logJournalBtn: 'Log Summary to Journal',
      logJournalDone: '✓ Logged to Journal!',
      expandAll: 'Expand All 8',
      collapseAll: 'Collapse All',
      autofillTitle: '1-Tap Auto-Fill from Family Profiles:',
      noRecords: 'No saved case records yet. Fill out the form and tap "Save Case Record".',
      confirmDel: 'Confirm',
      cancel: 'Cancel',
      prevSec: 'Previous Section',
      nextSec: 'Next Section',
      sec1: '1. Patient Demographics',
      sec2: '2. Chief Complaints Table',
      sec3: '3. History of Present Illness, Past & Family History',
      sec4: '4. Biochemic Constitutional & Tissue Indicators',
      sec5: '5. Physical Generals',
      sec6: '6. Mental & Nervous State',
      sec7: '7. Clinical Examination & Vitals',
      sec8: '8. Biochemic Analysis & Regimen Summary',
      // Section 1 fields
      date: 'Date',
      caseNo: 'Case / Reg. No.',
      patientName: 'Patient Full Name',
      age: 'Age',
      sex: 'Sex',
      sexOptions: ['Male', 'Female', 'Other', 'Child'],
      maritalStatus: 'Marital Status',
      occupation: 'Occupation',
      addressPhone: 'Address & Phone',
      // Section 2 fields
      addRow: '+ Add Complaint Row',
      locTissue: 'Location & Affected Tissue',
      sensation: 'Sensation / Character',
      duration: 'Duration',
      modalities: 'Modalities (< Aggr. / > Amel.)',
      concomitants: 'Concomitants',
      // Section 3 fields
      onset: 'Onset & Course',
      pastHist: 'Past Illnesses / Surgeries / Trauma',
      meds: 'Previous / Current Medications',
      familyHist: 'Family Chronic Tendencies',
      // Section 4 sub-headings
      tongueCoat: 'Tongue Examination — Color & Coating',
      tongueMoist: 'Tongue Moisture',
      discType: 'Discharges & Excretions — Type',
      discApp: 'Discharges — Appearance',
      faceComp: 'Facial Diagnosis & Complexion',
      skinTex: 'Skin Texture & Signs',
      thermal: 'Thermal Reaction',
      aggr: 'Aggravation (< Worse By)',
      amel: 'Amelioration (> Better By)',
      // Section 5 fields
      appetite: 'Appetite & Cravings',
      aversions: 'Aversions',
      thirst: 'Thirst Pattern',
      thirstOpts: ['Normal', 'Thirstless', 'Excessive Cold', 'Excessive Warm'],
      thirstNotes: 'Thirst Details',
      stoolUrine: 'Stool & Urine',
      sleepDreams: 'Sleep & Dreams',
      menstrual: 'Menstrual / Obstetric History',
      // Section 6 fields
      temperament: 'Temperament Indicators',
      mentalNotes: 'Brain-fag / Nervous Exhaustion Notes',
      // Section 7 fields
      bp: 'BP (mmHg)',
      pulse: 'Pulse (/min)',
      temp: 'Temp (°F)',
      weight: 'Weight (kg)',
      systemic: 'Systemic Examination',
      // Section 8 fields
      analysisHead: 'Auto-Highlighted Tissue Salt Indicators (from Section 4 & 6)',
      analysisEmpty: 'Check any tongue, discharge, facial, thermal, modality, or temperament boxes in Sections 4 & 6 to auto-highlight matching Schüssler Tissue Salts.',
      matchesLabel: 'indicators matched',
      potencyNotes: 'Potency / Bio-Combination Regimen Notes',
      dietNotes: 'Diet & Regimen Advice',
    },
    hi: {
      title: 'बायोकेमिक रोगी केस प्रपत्र',
      subtitle: '८-चरणीय संपूर्ण शुस्लर केस-टेकिंग एवं A4 प्रिंट शीट',
      exportFilled: 'भरा केस प्रपत्र डाउनलोड (A4 PDF)',
      exportBlank: 'खाली प्रिंट फॉर्म डाउनलोड (A4 PDF)',
      saveBtn: 'केस सुरक्षित करें',
      freshBtn: 'नया प्रपत्र शुरू करें',
      savedBtn: 'सहेजे गए केस',
      logJournalBtn: 'दैनिकी (Journal) में दर्ज करें',
      logJournalDone: '✓ दैनिकी में दर्ज हुआ!',
      expandAll: 'सभी ८ खोलें',
      collapseAll: 'सभी बंद करें',
      autofillTitle: 'परिवार प्रोफ़ाइल से १-टैप ऑटो-फ़िल:',
      noRecords: 'अभी कोई केस प्रपत्र सुरक्षित नहीं है। नीचे प्रपत्र भरकर "केस सुरक्षित करें" दबाएं।',
      confirmDel: 'हटाएं',
      cancel: 'रद्द',
      prevSec: 'पिछला खंड',
      nextSec: 'अगला खंड',
      sec1: '१. रोगी का परिचय',
      sec2: '२. मुख्य शिकायतें तालिका',
      sec3: '३. रोग का इतिहास, पूर्व व पारिवारिक इतिहास',
      sec4: '४. बायोकेमिक संवैधानिक एवं ऊतक संकेतक',
      sec5: '५. शारीरिक सामान्य लक्षण',
      sec6: '६. मानसिक एवं स्नायु स्थिति',
      sec7: '७. क्लिनिकल परीक्षण एवं वाइटल्स',
      sec8: '८. बायोकेमिक विश्लेषण एवं उपचार सारांश',
      date: 'दिनांक',
      caseNo: 'केस / पंजीकरण नं.',
      patientName: 'रोगी का पूरा नाम',
      age: 'आयु',
      sex: 'लिंग',
      sexOptions: ['पुरुष', 'महिला', 'अन्य', 'बालक'],
      maritalStatus: 'वैवाहिक स्थिति',
      occupation: 'व्यवसाय',
      addressPhone: 'पता और फ़ोन नं.',
      addRow: '+ नई शिकायत पंक्ति जोड़ें',
      locTissue: 'स्थान व प्रभावित ऊतक',
      sensation: 'अनुभूति / लक्षण प्रकृति',
      duration: 'अवधि',
      modalities: 'वृद्धि (<) व राहत (>)',
      concomitants: 'सहवर्ती लक्षण',
      onset: 'रोग आरंभ व प्रगति',
      pastHist: 'पूर्व रोग / सर्जरी / चोट',
      meds: 'पूर्व / वर्तमान औषधियां',
      familyHist: 'पारिवारिक दीर्घकालिक प्रवृत्तियां',
      tongueCoat: 'जीभ परीक्षण — रंग व परत',
      tongueMoist: 'जीभ की नमी',
      discType: 'स्राव का प्रकार',
      discApp: 'स्राव का स्वरूप व रंग',
      faceComp: 'मुखाकृति व रंगत',
      skinTex: 'त्वचा की बनावट व चिह्न',
      thermal: 'तापीय प्रतिक्रिया',
      aggr: 'रोग वृद्धि (<)',
      amel: 'रोग राहत (>)',
      appetite: 'भूख व विशेष इच्छाएं',
      aversions: 'अरुचि / नापसंद',
      thirst: 'प्यास का स्वरूप',
      thirstOpts: ['सामान्य', 'प्यास रहित', 'अत्यधिक ठंडा पानी', 'गुनगुना / गर्म पानी'],
      thirstNotes: 'प्यास विवरण',
      stoolUrine: 'मल व मूत्र विवरण',
      sleepDreams: 'नींद व स्वप्न',
      menstrual: 'मासिक धर्म / प्रसूति इतिहास',
      temperament: 'मानसिक स्वभाव',
      mentalNotes: 'मानसिक थकान टिप्पणी',
      bp: 'रक्तचाप (mmHg)',
      pulse: 'नाड़ी (/min)',
      temp: 'तापमान (°F)',
      weight: 'वजन (kg)',
      systemic: 'प्रणालीगत परीक्षण',
      analysisHead: 'स्वतः-पहचाने गए ऊतक लवण संकेतक (खंड ४ व ६ के आधार पर)',
      analysisEmpty: 'खंड ४ और ६ में जीभ, स्राव, चेहरा, तापमान, या मानसिक संकेतक चुनते ही यहाँ उपयुक्त शूस्लर ऊतक लवण स्वतः उभर आएंगे।',
      matchesLabel: 'संकेतक मेल खाते हैं',
      potencyNotes: 'पोटेंसी / बायो-कॉम्बिनेशन टिप्पणी',
      dietNotes: 'आहार एवं जीवनशैली परामर्श',
    },
    pa: {
      title: 'ਬਾਇਓਕੈਮਿਕ ਕੇਸ ਰਿਕਾਰਡ ਫਾਰਮ',
      subtitle: '੮-ਭਾਗਾਂ ਵਾਲਾ ਸੰਪੂਰਨ ਸ਼ੂਸਲਰ ਕੇਸ ਫਾਰਮ ਅਤੇ A4 PDF',
      exportFilled: 'ਭਰਿਆ ਕੇਸ ਫਾਰਮ ਡਾਊਨਲੋਡ (A4 PDF)',
      exportBlank: 'ਖਾਲੀ ਪ੍ਰਿੰਟ ਫਾਰਮ ਡਾਊਨਲੋਡ (A4 PDF)',
      saveBtn: 'ਕੇਸ ਸੁਰੱਖਿਅਤ ਕਰੋ',
      freshBtn: 'ਨਵਾਂ ਫਾਰਮ ਸ਼ੁਰੂ ਕਰੋ',
      savedBtn: 'ਸੰਭਾਲੇ ਕੇਸ',
      logJournalBtn: 'ਡਾਇਰੀ ਵਿੱਚ ਦਰਜ ਕਰੋ',
      logJournalDone: '✓ ਡਾਇਰੀ ਵਿੱਚ ਦਰਜ ਹੋ ਗਿਆ!',
      expandAll: 'ਸਾਰੇ ੮ ਖੋਲ੍ਹੋ',
      collapseAll: 'ਸਾਰੇ ਬੰਦ ਕਰੋ',
      autofillTitle: 'ਪਰਿਵਾਰ ਪ੍ਰੋਫਾਈਲ ਤੋਂ ੧-ਟੈਪ ਆਟੋ-ਭਰੋ:',
      noRecords: 'ਅਜੇ ਕੋਈ ਕੇਸ ਰਿਕਾਰਡ ਸੰਭਾਲਿਆ ਨਹੀਂ ਗਿਆ। ਫਾਰਮ ਭਰ ਕੇ ਸੁਰੱਖਿਅਤ ਕਰੋ।',
      confirmDel: 'ਹਟਾਓ',
      cancel: 'ਰੱਦ ਕਰੋ',
      prevSec: 'ਪਿਛਲਾ ਭਾਗ',
      nextSec: 'ਅਗਲਾ ਭਾਗ',
      sec1: '੧. ਮਰੀਜ਼ ਦੀ ਜਾਣਕਾਰੀ',
      sec2: '੨. ਮੁੱਖ ਤਕਲੀਫ਼ਾਂ ਦੀ ਸਾਰਣੀ',
      sec3: '੩. ਮੌਜੂਦਾ, ਪਿਛਲਾ ਅਤੇ ਪਰਿਵਾਰਕ ਇਤਿਹਾਸ',
      sec4: '੪. ਬਾਇਓਕੈਮਿਕ ਸੰਵਿਧਾਨਕ ਅਤੇ ਟਿਸ਼ੂ ਸੰਕੇਤ',
      sec5: '੫. ਸਰੀਰਕ ਆਮ ਲੱਛਣ',
      sec6: '੬. ਮਾਨਸਿਕ ਅਤੇ ਨਸਾਂ ਦੀ ਸਥਿਤੀ',
      sec7: '੭. ਕਲੀਨਿਕਲ ਜਾਂਚ ਅਤੇ ਵਾਈਟਲਜ਼',
      sec8: '੮. ਬਾਇਓਕੈਮਿਕ ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਸਲਾਹ',
      date: 'ਮਿਤੀ',
      caseNo: 'ਕੇਸ / ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਨੰ.',
      patientName: 'ਮਰੀਜ਼ ਦਾ ਪੂਰਾ ਨਾਮ',
      age: 'ਉਮਰ',
      sex: 'ਲਿੰਗ',
      sexOptions: ['ਪੁਰਸ਼', 'ਔਰਤ', 'ਹੋਰ', 'ਬੱਚਾ'],
      maritalStatus: 'ਵਿਆਹੁਤਾ ਸਥਿਤੀ',
      occupation: 'ਕਿੱਤਾ',
      addressPhone: 'ਪਤਾ ਅਤੇ ਫ਼ੋਨ ਨੰ.',
      addRow: '+ ਨਵੀਂ ਤਕਲੀਫ਼ ਲਾਈਨ ਜੋੜੋ',
      locTissue: 'ਥਾਂ ਤੇ ਪ੍ਰਭਾਵਿਤ ਟਿਸ਼ੂ',
      sensation: 'ਅਹਿਸਾਸ / ਲੱਛਣ',
      duration: 'ਸਮਾਂ ਮਿਆਦ',
      modalities: 'ਵਾਧਾ (<) ਤੇ ਰਾਹਤ (>)',
      concomitants: 'ਨਾਲ ਦੇ ਲੱਛਣ',
      onset: 'ਸ਼ੁਰੂਆਤ ਤੇ ਪ੍ਰਕਿਰਿਆ',
      pastHist: 'ਪੁਰਾਣੀਆਂ ਬਿਮਾਰੀਆਂ / ਸਰਜਰੀ / ਸੱਟ',
      meds: 'ਪੁਰਾਣੀਆਂ / ਮੌਜੂਦਾ ਦਵਾਈਆਂ',
      familyHist: 'ਪਰਿਵਾਰਕ ਪੁਰਾਣੀਆਂ ਪ੍ਰਵਿਰਤੀਆਂ',
      tongueCoat: 'ਜੀਭ ਦੀ ਜਾਂਚ — ਰੰਗ ਤੇ ਤਹਿ',
      tongueMoist: 'ਜੀਭ ਦੀ ਨਮੀ',
      discType: 'ਰਿਸਾਅ ਦੀ ਕਿਸਮ',
      discApp: 'ਰਿਸਾਅ ਦਾ ਸਰੂਪ ਤੇ ਰੰਗ',
      faceComp: 'ਚਿਹਰੇ ਦਾ ਰੰਗ ਤੇ ਰੂਪ',
      skinTex: 'ਚਮੜੀ ਦੀ ਬਣਤਰ ਤੇ ਨਿਸ਼ਾਨ',
      thermal: 'ਤਾਪਮਾਨ ਪ੍ਰਤੀਕਿਰਿਆ',
      aggr: 'ਵਾਧਾ (<)',
      amel: 'ਰਾਹਤ (>)',
      appetite: 'ਭੁੱਖ ਤੇ ਖਾਣ ਦੀਆਂ ਇੱਛਾਵਾਂ',
      aversions: 'ਨਾਪਸੰਦ / ਪਰਹੇਜ਼',
      thirst: 'ਪਿਆਸ',
      thirstOpts: ['ਆਮ', 'ਬਿਨਾਂ ਪਿਆਸ', 'ਬਹੁਤ ਠੰਢਾ ਪਾਣੀ', 'ਕੋਸਾ / ਗਰਮ ਪਾਣੀ'],
      thirstNotes: 'ਪਿਆਸ ਵੇਰਵਾ',
      stoolUrine: 'ਮਲ ਅਤੇ ਪਿਸ਼ਾਬ',
      sleepDreams: 'ਨੀਂਦ ਤੇ ਸੁਪਨੇ',
      menstrual: 'ਮਾਹਵਾਰੀ / ਪ੍ਰਸੂਤੀ ਇਤਿਹਾਸ',
      temperament: 'ਮਾਨਸਿਕ ਸੁਭਾਅ',
      mentalNotes: 'ਦਿਮਾਗੀ ਥਕਾਵਟ ਨੋਟਸ',
      bp: 'ਬੀ.ਪੀ. (mmHg)',
      pulse: 'ਨਬਜ਼ (/min)',
      temp: 'ਤਾਪਮਾਨ (°F)',
      weight: 'ਭਾਰ (kg)',
      systemic: 'ਸਿਸਟਮਿਕ ਜਾਂਚ',
      analysisHead: 'ਆਪਣੇ-ਆਪ ਚੁਣੇ ਟਿਸ਼ੂ ਲੂਣ ਸੰਕੇਤ (ਭਾਗ ੪ ਤੇ ੬ ਤੋਂ)',
      analysisEmpty: 'ਭਾਗ ੪ ਅਤੇ ੬ ਵਿੱਚ ਜੀਭ, ਰਿਸਾਅ, ਚਿਹਰਾ, ਤਾਪਮਾਨ ਜਾਂ ਮਾਨਸਿਕ ਸੰਕੇਤ ਚੁਣਨ ਤੇ ਇੱਥੇ ਢੁਕਵੇਂ ਟਿਸ਼ੂ ਲੂਣ ਆਪਣੇ-ਆਪ ਦਿਖਾਈ ਦੇਣਗੇ।',
      matchesLabel: 'ਸੰਕੇਤ ਮੇਲ ਖਾਂਦੇ ਹਨ',
      potencyNotes: 'ਪੋਟੈਂਸੀ / ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ਨੋਟਸ',
      dietNotes: 'ਖੁਰਾਕ ਤੇ ਜੀਵਨਸ਼ੈਲੀ ਸਲਾਹ',
    },
  }[lang];

  const sectionCompletion = useMemo(() => {
    const s1 = Boolean(record.patientName.trim() || record.age.trim() || record.addressPhone.trim());
    const s2 = record.complaints.some((c) => c.locationTissue.trim() || c.sensationCharacter.trim());
    const s3 = Boolean(
      record.onsetAndCourse.trim() ||
        record.pastHistory.trim() ||
        record.currentMedications.trim() ||
        record.familyHistory.trim()
    );
    const s4 =
      record.tongueCoating.length +
        record.tongueMoisture.length +
        record.dischargeType.length +
        record.dischargeAppearance.length +
        record.facialComplexion.length +
        record.skinTexture.length +
        record.thermalReaction.length +
        record.aggravations.length +
        record.ameliorations.length >
      0;
    const s5 = Boolean(
      record.appetiteCravings.trim() ||
        record.thirstType.trim() ||
        record.stoolUrine.trim() ||
        record.sleepDreams.trim()
    );
    const s6 = record.temperaments.length > 0 || Boolean(record.mentalNotes.trim());
    const s7 = Boolean(
      record.bp.trim() || record.pulse.trim() || record.temp.trim() || record.weight.trim() || record.systemicExam.trim()
    );
    const s8 = Boolean(
      analyzedSalts.length > 0 || record.potencyBioCombNotes.trim() || record.dietRegimenAdvice.trim()
    );
    return { 1: s1, 2: s2, 3: s3, 4: s4, 5: s5, 6: s6, 7: s7, 8: s8 } as Record<number, boolean>;
  }, [record, analyzedSalts]);

  const renderCheckboxGroup = (
    title: string,
    field:
      | 'tongueCoating'
      | 'tongueMoisture'
      | 'dischargeType'
      | 'dischargeAppearance'
      | 'facialComplexion'
      | 'skinTexture'
      | 'thermalReaction'
      | 'aggravations'
      | 'ameliorations'
      | 'temperaments',
    options: CaseIndicatorOption[]
  ) => {
    const selected = record[field];
    return (
      <div className="p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2">
        <p className="text-xs font-bold text-[var(--text-main)]">{title}</p>
        <div className="flex flex-wrap gap-1.5">
          {options.map((opt) => {
            const active = selected.includes(opt.id);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => toggleMultiOption(field, opt.id)}
                className={`min-h-[36px] px-2.5 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5 border cursor-pointer transition-all text-left ${
                  active
                    ? 'bg-teal-800 text-white border-teal-700 shadow-xs font-bold'
                    : 'bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-500'
                }`}
              >
                <span
                  className={`w-3.5 h-3.5 rounded flex items-center justify-center border text-[10px] shrink-0 ${
                    active ? 'bg-amber-400 border-amber-300 text-teal-950 font-black' : 'border-[var(--text-muted)]'
                  }`}
                >
                  {active ? '✓' : ''}
                </span>
                <span>{opt.label[lang]}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const renderSectionHeader = (num: number, title: string) => {
    const isOpen = openSections[num];
    const done = sectionCompletion[num];
    return (
      <button
        type="button"
        onClick={() => toggleSection(num)}
        className="w-full p-3.5 sm:p-4 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[var(--bg-card-sub)]/60 transition-colors"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
              done
                ? 'bg-emerald-600 text-white'
                : 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30'
            }`}
          >
            {done ? '✓' : num}
          </span>
          <h3 className="text-sm sm:text-base font-bold font-serif text-[var(--text-main)] truncate">
            {title}
          </h3>
        </div>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
        )}
      </button>
    );
  };

  const renderStepFooter = (num: number) => (
    <div className="pt-3 mt-2 border-t border-[var(--border-color)] flex items-center justify-between gap-2">
      {num > 1 ? (
        <button
          type="button"
          onClick={() => goToStepSection(num - 1)}
          className="px-3 py-1.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-semibold flex items-center gap-1 cursor-pointer hover:border-amber-500"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>{t.prevSec}</span>
        </button>
      ) : (
        <span />
      )}
      {num < 8 && (
        <button
          type="button"
          onClick={() => goToStepSection(num + 1)}
          className="px-3 py-1.5 rounded-xl bg-amber-600/15 border border-amber-500/40 text-amber-900 dark:text-amber-200 text-xs font-bold flex items-center gap-1 cursor-pointer hover:bg-amber-600/25"
        >
          <span>{t.nextSec}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );

  return (
    <div className="w-full pb-16 space-y-4">
      {/* Status Toast */}
      {saveToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[110] px-4 py-2 rounded-2xl bg-teal-900 text-white text-xs font-bold shadow-2xl border border-amber-300">
          {saveToast}
        </div>
      )}

      {/* Header & Top Action Bar */}
      <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <img
              src="/images/biochemic-lotus-mortar-3d.png"
              alt="Biochemic Veda"
              className="w-12 h-12 rounded-full border border-amber-500/45 bg-transparent object-contain shrink-0 drop-shadow-xs"
            />
            <div>
              <h2 className="text-base sm:text-lg font-black font-serif text-[var(--text-main)]">
                {t.title}
              </h2>
              <p className="text-xs text-[var(--text-muted)]">{t.subtitle}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowSavedDrawer((v) => !v)}
              className="px-3 py-1.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <FolderOpen className="w-3.5 h-3.5 text-amber-600" />
              <span>
                {t.savedBtn} ({savedRecords.length})
              </span>
            </button>
            <button
              type="button"
              onClick={handleStartFresh}
              className="px-3 py-1.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-teal-500 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <FilePlus2 className="w-3.5 h-3.5 text-teal-600" />
              <span>{t.freshBtn}</span>
            </button>
          </div>
        </div>

        {/* Top Dual A4 PDF Export Buttons + Save */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-[var(--border-color)]">
          <button
            type="button"
            onClick={handleSaveCaseRecord}
            className="min-h-[42px] px-3 py-2 rounded-xl bg-teal-800 hover:bg-teal-900 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
          >
            <Save className="w-4 h-4 text-amber-300" />
            <span>{t.saveBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => handleExportPdf('filled')}
            className="min-h-[42px] px-3 py-2 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>{t.exportFilled}</span>
          </button>
          <button
            type="button"
            onClick={() => handleExportPdf('blank')}
            className="min-h-[42px] px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-amber-500/40 hover:border-amber-600 text-[var(--text-main)] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4 text-amber-700" />
            <span>{t.exportBlank}</span>
          </button>
        </div>

        {/* Expand/Collapse Controls + Saved Drawer */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => goToStepSection(n)}
                className={`w-7 h-7 rounded-lg text-[11px] font-bold border cursor-pointer shrink-0 transition-colors ${
                  sectionCompletion[n]
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : openSections[n]
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-[var(--bg-card-sub)] text-[var(--text-muted)] border-[var(--border-color)]'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => expandAll(true)}
              className="text-[11px] font-bold text-amber-700 dark:text-amber-300 hover:underline cursor-pointer"
            >
              {t.expandAll}
            </button>
            <span className="text-[var(--text-muted)]">·</span>
            <button
              type="button"
              onClick={() => expandAll(false)}
              className="text-[11px] font-bold text-[var(--text-muted)] hover:underline cursor-pointer"
            >
              {t.collapseAll}
            </button>
          </div>
        </div>

        {showSavedDrawer && (
          <div className="mt-2 p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{t.savedBtn} (AES-256 Encrypted)</span>
              </span>
            </div>
            {savedRecords.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">{t.noRecords}</p>
            ) : (
              <div className="space-y-1.5 max-h-60 overflow-y-auto">
                {savedRecords.map((item) => (
                  <div
                    key={item.id}
                    className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] flex items-center justify-between gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => handleLoadSavedRecord(item)}
                      className="text-left flex-1 min-w-0 cursor-pointer"
                    >
                      <p className="text-xs font-bold text-[var(--text-main)] truncate">
                        {formatPatientNameForLang(item.patientName, lang)}{' '}
                        <span className="font-mono text-[10px] text-amber-700 dark:text-amber-300">
                          ({item.caseRegNo})
                        </span>
                      </p>
                      <p className="text-[10px] text-[var(--text-muted)]">
                        {item.date} · {item.complaints?.[0]?.locationTissue || '—'}
                      </p>
                    </button>

                    {confirmDeleteId === item.id ? (
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleDeleteSavedRecord(item.id)}
                          className="px-2 py-1 rounded-lg bg-rose-600 text-white text-[10px] font-bold cursor-pointer"
                        >
                          {t.confirmDel}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1 rounded-lg bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[10px] font-bold cursor-pointer"
                        >
                          {t.cancel}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(item.id)}
                        className="p-1.5 text-[var(--text-muted)] hover:text-rose-600 cursor-pointer shrink-0"
                        aria-label="Delete case record"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Prominent Medical Safety Disclaimer (Top) */}
      <div className="p-3 rounded-2xl bg-amber-500/12 border border-amber-600/40 flex items-start gap-2.5 text-xs text-[var(--text-main)]">
        <AlertTriangle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed font-medium">{CASE_FORM_SAFETY_DISCLAIMER[lang]}</p>
      </div>

      {/* 1-Tap Auto-Fill from Family Profiles */}
      {familyProfiles.length > 0 && (
        <div className="p-3 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-teal-800 dark:text-teal-300 flex items-center gap-1.5">
            <UserCheck className="w-4 h-4" />
            <span>{t.autofillTitle}</span>
          </span>
          {familyProfiles.map((member) => (
            <button
              key={member.id}
              type="button"
              onClick={() => applyFamilyAutoFill(member)}
              className="px-2.5 py-1 rounded-full bg-teal-800/10 hover:bg-teal-800 hover:text-white border border-teal-700/30 text-xs font-semibold text-teal-900 dark:text-teal-200 transition-colors cursor-pointer"
            >
              ⚡ {member.name} {member.ageYears ? `(${member.ageYears}y)` : ''}
            </button>
          ))}
        </div>
      )}

      {/* SECTION 1: Patient Demographics */}
      <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs overflow-hidden">
        {renderSectionHeader(1, t.sec1)}
        {openSections[1] && (
          <div className="p-4 pt-1 border-t border-[var(--border-color)] space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                  {t.date}
                </label>
                <input
                  type="date"
                  value={record.date}
                  onChange={(e) => setRecord({ ...record, date: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                  {t.caseNo}
                </label>
                <input
                  type="text"
                  value={record.caseRegNo}
                  onChange={(e) => setRecord({ ...record, caseRegNo: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-mono"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                  {t.patientName}
                </label>
                <input
                  type="text"
                  value={record.patientName}
                  onChange={(e) => setRecord({ ...record, patientName: e.target.value })}
                  placeholder={t.patientName}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                  {t.age}
                </label>
                <input
                  type="text"
                  value={record.age}
                  onChange={(e) => setRecord({ ...record, age: e.target.value })}
                  placeholder="e.g. 38 yrs"
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                  {t.sex}
                </label>
                <select
                  value={record.sex ? formatGenderForLang(record.sex, lang) : ''}
                  onChange={(e) => setRecord({ ...record, sex: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
                >
                  <option value="">—</option>
                  {t.sexOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                  {record.sex &&
                    !t.sexOptions.includes(formatGenderForLang(record.sex, lang)) && (
                      <option value={formatGenderForLang(record.sex, lang)}>
                        {formatGenderForLang(record.sex, lang)}
                      </option>
                    )}
                </select>
              </div>
              <div>
                <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                  {t.maritalStatus}
                </label>
                <input
                  type="text"
                  value={record.maritalStatus}
                  onChange={(e) => setRecord({ ...record, maritalStatus: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                  {t.occupation}
                </label>
                <input
                  type="text"
                  value={record.occupation}
                  onChange={(e) => setRecord({ ...record, occupation: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                {t.addressPhone}
              </label>
              <input
                type="text"
                value={record.addressPhone}
                onChange={(e) => setRecord({ ...record, addressPhone: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
              />
            </div>

            {renderStepFooter(1)}
          </div>
        )}
      </section>

      {/* SECTION 2: Chief Complaints Table */}
      <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs overflow-hidden">
        {renderSectionHeader(2, t.sec2)}
        {openSections[2] && (
          <div className="p-4 pt-2 border-t border-[var(--border-color)] space-y-3">
            {record.complaints.map((row, idx) => (
              <div
                key={row.id}
                className="p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-800 dark:text-amber-300 font-mono">
                    #{idx + 1}
                  </span>
                  {record.complaints.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeComplaintRow(row.id)}
                      className="p-1 rounded-lg text-[var(--text-muted)] hover:text-rose-600 cursor-pointer"
                      aria-label="Remove complaint row"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={row.locationTissue}
                    onChange={(e) => updateComplaintRow(row.id, 'locationTissue', e.target.value)}
                    placeholder={t.locTissue}
                    className="px-2.5 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-xs"
                  />
                  <input
                    type="text"
                    value={row.sensationCharacter}
                    onChange={(e) =>
                      updateComplaintRow(row.id, 'sensationCharacter', e.target.value)
                    }
                    placeholder={t.sensation}
                    className="px-2.5 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-xs"
                  />
                  <input
                    type="text"
                    value={row.duration}
                    onChange={(e) => updateComplaintRow(row.id, 'duration', e.target.value)}
                    placeholder={t.duration}
                    className="px-2.5 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-xs"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={row.modalities}
                    onChange={(e) => updateComplaintRow(row.id, 'modalities', e.target.value)}
                    placeholder={t.modalities}
                    className="px-2.5 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-xs"
                  />
                  <input
                    type="text"
                    value={row.concomitants}
                    onChange={(e) => updateComplaintRow(row.id, 'concomitants', e.target.value)}
                    placeholder={t.concomitants}
                    className="px-2.5 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-xs"
                  />
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addComplaintRow}
              className="px-3 py-2 rounded-xl bg-amber-500/15 border border-amber-500/35 text-xs font-bold text-amber-900 dark:text-amber-200 flex items-center gap-1.5 cursor-pointer hover:bg-amber-500/25"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{t.addRow}</span>
            </button>

            {renderStepFooter(2)}
          </div>
        )}
      </section>

      {/* SECTION 3: History */}
      <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs overflow-hidden">
        {renderSectionHeader(3, t.sec3)}
        {openSections[3] && (
          <div className="p-4 pt-2 border-t border-[var(--border-color)] space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                  {t.onset}
                </label>
                <textarea
                  rows={2}
                  value={record.onsetAndCourse}
                  onChange={(e) => setRecord({ ...record, onsetAndCourse: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                  {t.pastHist}
                </label>
                <textarea
                  rows={2}
                  value={record.pastHistory}
                  onChange={(e) => setRecord({ ...record, pastHistory: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                  {t.meds}
                </label>
                <textarea
                  rows={2}
                  value={record.currentMedications}
                  onChange={(e) => setRecord({ ...record, currentMedications: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                  {t.familyHist}
                </label>
                <textarea
                  rows={2}
                  value={record.familyHistory}
                  onChange={(e) => setRecord({ ...record, familyHistory: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
                />
              </div>
            </div>
            {renderStepFooter(3)}
          </div>
        )}
      </section>

      {/* SECTION 4: Biochemic Constitutional & Tissue Indicators */}
      <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs overflow-hidden">
        {renderSectionHeader(4, t.sec4)}
        {openSections[4] && (
          <div className="p-4 pt-2 border-t border-[var(--border-color)] space-y-2.5">
            {renderCheckboxGroup(t.tongueCoat, 'tongueCoating', TONGUE_COATING_OPTIONS)}
            {renderCheckboxGroup(t.tongueMoist, 'tongueMoisture', TONGUE_MOISTURE_OPTIONS)}
            {renderCheckboxGroup(t.discType, 'dischargeType', DISCHARGE_TYPE_OPTIONS)}
            {renderCheckboxGroup(t.discApp, 'dischargeAppearance', DISCHARGE_APPEARANCE_OPTIONS)}
            {renderCheckboxGroup(t.faceComp, 'facialComplexion', FACIAL_COMPLEXION_OPTIONS)}
            {renderCheckboxGroup(t.skinTex, 'skinTexture', SKIN_TEXTURE_OPTIONS)}
            {renderCheckboxGroup(t.thermal, 'thermalReaction', THERMAL_REACTION_OPTIONS)}
            {renderCheckboxGroup(t.aggr, 'aggravations', AGGRAVATION_OPTIONS)}
            {renderCheckboxGroup(t.amel, 'ameliorations', AMELIORATION_OPTIONS)}
            {renderStepFooter(4)}
          </div>
        )}
      </section>

      {/* SECTION 5: Physical Generals */}
      <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs overflow-hidden">
        {renderSectionHeader(5, t.sec5)}
        {openSections[5] && (
          <div className="p-4 pt-2 border-t border-[var(--border-color)] space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                  {t.appetite}
                </label>
                <input
                  type="text"
                  value={record.appetiteCravings}
                  onChange={(e) => setRecord({ ...record, appetiteCravings: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                  {t.aversions}
                </label>
                <input
                  type="text"
                  value={record.aversions}
                  onChange={(e) => setRecord({ ...record, aversions: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                  {t.thirst}
                </label>
                <select
                  value={record.thirstType}
                  onChange={(e) => setRecord({ ...record, thirstType: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
                >
                  <option value="">—</option>
                  {t.thirstOpts.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                  {t.thirstNotes}
                </label>
                <input
                  type="text"
                  value={record.thirstNotes}
                  onChange={(e) => setRecord({ ...record, thirstNotes: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                  {t.stoolUrine}
                </label>
                <input
                  type="text"
                  value={record.stoolUrine}
                  onChange={(e) => setRecord({ ...record, stoolUrine: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                  {t.sleepDreams}
                </label>
                <input
                  type="text"
                  value={record.sleepDreams}
                  onChange={(e) => setRecord({ ...record, sleepDreams: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
                />
              </div>
            </div>
            <div>
              <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                {t.menstrual}
              </label>
              <input
                type="text"
                value={record.menstrualObstetric}
                onChange={(e) => setRecord({ ...record, menstrualObstetric: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
              />
            </div>
            {renderStepFooter(5)}
          </div>
        )}
      </section>

      {/* SECTION 6: Mental & Nervous State */}
      <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs overflow-hidden">
        {renderSectionHeader(6, t.sec6)}
        {openSections[6] && (
          <div className="p-4 pt-2 border-t border-[var(--border-color)] space-y-3">
            {renderCheckboxGroup(t.temperament, 'temperaments', TEMPERAMENT_OPTIONS)}
            <div>
              <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                {t.mentalNotes}
              </label>
              <textarea
                rows={3}
                value={record.mentalNotes}
                onChange={(e) => setRecord({ ...record, mentalNotes: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
              />
            </div>
            {renderStepFooter(6)}
          </div>
        )}
      </section>

      {/* SECTION 7: Clinical Examination & Vitals */}
      <section className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs overflow-hidden">
        {renderSectionHeader(7, t.sec7)}
        {openSections[7] && (
          <div className="p-4 pt-2 border-t border-[var(--border-color)] space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                  {t.bp}
                </label>
                <input
                  type="text"
                  value={record.bp}
                  onChange={(e) => setRecord({ ...record, bp: e.target.value })}
                  placeholder="120/80"
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-mono"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                  {t.pulse}
                </label>
                <input
                  type="text"
                  value={record.pulse}
                  onChange={(e) => setRecord({ ...record, pulse: e.target.value })}
                  placeholder="72"
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-mono"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                  {t.temp}
                </label>
                <input
                  type="text"
                  value={record.temp}
                  onChange={(e) => setRecord({ ...record, temp: e.target.value })}
                  placeholder="98.6"
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-mono"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                  {t.weight}
                </label>
                <input
                  type="text"
                  value={record.weight}
                  onChange={(e) => setRecord({ ...record, weight: e.target.value })}
                  placeholder="64"
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-mono"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                {t.systemic}
              </label>
              <textarea
                rows={3}
                value={record.systemicExam}
                onChange={(e) => setRecord({ ...record, systemicExam: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
              />
            </div>

            {renderStepFooter(7)}
          </div>
        )}
      </section>

      {/* SECTION 8: Biochemic Analysis & Regimen Summary */}
      <section className="rounded-2xl bg-[var(--bg-card)] border-2 border-amber-500/35 shadow-sm overflow-hidden">
        {renderSectionHeader(8, t.sec8)}
        {openSections[8] && (
          <div className="p-4 pt-2 border-t border-[var(--border-color)] space-y-3">
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2">
              <h4 className="text-xs font-bold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>{t.analysisHead}</span>
              </h4>
              {analyzedSalts.length === 0 ? (
                <p className="text-xs text-[var(--text-muted)]">{t.analysisEmpty}</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {analyzedSalts.slice(0, 6).map((match) => {
                    const salt = tissueSalts.find((s) => s.id === match.saltId);
                    if (!salt) return null;
                    return (
                      <div
                        key={match.saltId}
                        className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-black font-serif text-[var(--text-main)]">
                            #{salt.number} {salt.latinName} ({salt.chemicalFormula})
                          </span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-600 text-white shrink-0">
                            {match.score} {t.matchesLabel}
                          </span>
                        </div>
                        <p className="text-[11px] text-amber-800 dark:text-amber-300 font-medium">
                          {salt.commonName[lang]}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {match.matchedIndicators.map((ind) => (
                            <span
                              key={ind.id}
                              className="px-1.5 py-0.5 rounded bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[10px] text-[var(--text-muted)]"
                            >
                              ✓ {ind.label[lang]}
                            </span>
                          ))}
                        </div>
                        {onNavigateVault && (
                          <button
                            type="button"
                            onClick={() => onNavigateVault('pothi', salt.id)}
                            className="text-[10.5px] font-bold text-teal-800 dark:text-teal-300 hover:underline inline-flex items-center gap-1 cursor-pointer"
                          >
                            <BookOpen className="w-3 h-3" />
                            <span>
                              {lang === 'hi'
                                ? 'पोथी में देखें'
                                : lang === 'pa'
                                ? 'ਪੋਥੀ ਵਿੱਚ ਦੇਖੋ'
                                : 'Open in Pothi'}
                            </span>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div>
              <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                {t.potencyNotes}
              </label>
              <textarea
                rows={3}
                value={record.potencyBioCombNotes}
                onChange={(e) => setRecord({ ...record, potencyBioCombNotes: e.target.value })}
                placeholder="e.g. Kali Mur 6X + Ferr Phos 6X TDS, or BC-6..."
                className="w-full p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-[var(--text-muted)] block mb-1">
                {t.dietNotes}
              </label>
              <textarea
                rows={3}
                value={record.dietRegimenAdvice}
                onChange={(e) => setRecord({ ...record, dietRegimenAdvice: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs"
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-color)]">
              <button
                type="button"
                onClick={handleLogToJournal}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                  journalLogged
                    ? 'bg-emerald-700 text-white'
                    : 'bg-teal-800/15 hover:bg-teal-800 hover:text-white text-teal-900 dark:text-teal-200 border border-teal-700/35'
                }`}
              >
                {journalLogged ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
                <span>{journalLogged ? t.logJournalDone : t.logJournalBtn}</span>
              </button>
              {renderStepFooter(8)}
            </div>
          </div>
        )}
      </section>

      {/* Bottom Save & A4 PDF Export Bar + Safety Disclaimer */}
      <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button
            type="button"
            onClick={handleSaveCaseRecord}
            className="min-h-[44px] px-3 py-2 rounded-xl bg-teal-800 hover:bg-teal-900 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
          >
            <Save className="w-4 h-4 text-amber-300" />
            <span>{t.saveBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => handleExportPdf('filled')}
            className="min-h-[44px] px-3 py-2 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>{t.exportFilled}</span>
          </button>
          <button
            type="button"
            onClick={() => handleExportPdf('blank')}
            className="min-h-[44px] px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-amber-500/40 hover:border-amber-600 text-[var(--text-main)] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4 text-amber-700" />
            <span>{t.exportBlank}</span>
          </button>
        </div>

        <div className="p-3 rounded-xl bg-amber-500/12 border border-amber-600/40 flex items-start gap-2.5 text-[11px] text-[var(--text-main)]">
          <AlertTriangle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">{CASE_FORM_SAFETY_DISCLAIMER[lang]}</p>
        </div>
      </div>

      {/* A4 Printable PDF Sheet Modal */}
      {printPreviewMode && (
        <CaseFormA4PrintSheet
          mode={printPreviewMode}
          record={record}
          lang={lang}
          onClose={() => setPrintPreviewMode(null)}
          onSwitchMode={(nextMode) => setPrintPreviewMode(nextMode)}
        />
      )}
    </div>
  );
};
