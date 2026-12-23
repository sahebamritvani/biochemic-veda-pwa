export type Language = 'en' | 'hi' | 'pa';

export type ThemeMode = 'white' | 'pothi' | 'clinic';

export type VaultTab =
  | 'pothi'
  | 'repertory'
  | 'biocombinations'
  | 'facial'
  | 'amritvani'
  | 'notebook'
  | 'caseform'
  | 'profile'
  | 'quiz'
  | 'glossary'
  | 'faq'
  | 'study'
  | 'info'
  | 'admin';

export type PrakritiType = 'Vata' | 'Pitta' | 'Kapha' | 'Vata-Pitta' | 'Pitta-Kapha' | 'Vata-Kapha' | 'Tridoshic (Sama)';

export interface PatientProfile {
  id: string;
  name: string;
  age: number;
  gender: string;
  prakriti: PrakritiType;
  prakritiScores: {
    vata: number;
    pitta: number;
    kapha: number;
  };
  primaryComplaints?: string;
  preferredPotency?: '3X' | '6X' | '12X' | '30X' | '200X';
  notes?: string;
  updatedAt: string;
}

export interface LocalizedString {
  en: string;
  hi: string;
  pa: string;
}

export interface VedicWisdom {
  id: string;
  sanskritMantra: string;
  principle: LocalizedString;
  author: LocalizedString;
  insight: LocalizedString;
  practicalTip: LocalizedString;
  relatedSaltId?: string;
}

export interface GlossaryTerm {
  id: string;
  term: LocalizedString;
  phonetic?: string;
  letter: string;
  category: 'pathology' | 'modalities' | 'anatomy' | 'ayurveda' | 'dosage';
  definition: LocalizedString;
  clinicalContext: LocalizedString;
  relevantSalts: string[];
}

export interface LocalizedStringArray {
  en: string[];
  hi: string[];
  pa: string[];
}

export interface TissueSalt {
  id: string;
  number: number;
  latinName: string;
  commonName: LocalizedString;
  chemicalFormula: string;
  chemicalPurity: LocalizedString;
  svgPath: string;
  themeColor: string;
  tagline: LocalizedString;
  psychologicalMindProfile: LocalizedString;
  physiologicalAffinity: LocalizedString;
  guidingSymptoms: LocalizedStringArray;
  modalities: {
    aggravation: LocalizedStringArray;
    amelioration: LocalizedStringArray;
  };
  constitutionalDosageGuide: {
    potency3X: LocalizedString;
    potency6X: LocalizedString;
    potency12X: LocalizedString;
    potency200X: LocalizedString;
  };
  ayurvedicDoshicAffinity: LocalizedString;
  tags?: string[];
}

export interface SymptomItem {
  id: string;
  region: string;
  label: LocalizedString;
  saltWeights: Record<string, number>; // saltId -> score 1 to 3
}

export interface RepertoryCategory {
  id: string;
  name: LocalizedString;
  iconName: string;
  symptoms: SymptomItem[];
}

export interface ClinicalCase {
  id: string;
  caseNumber: number;
  title: LocalizedString;
  patientAge: number;
  gender: LocalizedString;
  complexion: LocalizedString;
  chronicSensation: LocalizedString;
  dischargeType: LocalizedString;
  modalities: LocalizedString;
  correctSaltId: string;
  options: string[]; // salt IDs
  anatomicalExplanation: LocalizedString;
}

export interface DoseLogItem {
  timestamp: string;
  note?: string;
}

export interface PatientNotebookEntry {
  id: string;
  patientName: string;
  age: number;
  gender: string;
  primaryComplaint: string;
  saltId: string;
  potency: '3X' | '6X' | '12X' | '30X' | '200X';
  frequency: string;
  dosageInstructions: string;
  followUpNotes: string;
  consultationDate: string;
  updatedAt: string;
  prakriti?: string;
  doseLogs?: DoseLogItem[];
  customClinicalNotes?: string;
  photoThumbnail?: string;
}

export interface BioCombinationComponent {
  saltId: string;
  potency: string;
}

export interface BioCombination {
  number: number;
  code: string; // e.g. "BC-1"
  title: LocalizedString;
  category: 'general' | 'digestive' | 'respiratory' | 'nervous' | 'pediatric' | 'fevers' | 'skin_musculoskeletal';
  composition: BioCombinationComponent[];
  indications: LocalizedStringArray;
  dosage: LocalizedString;
  clinicalNote: LocalizedString;
}

export interface FacialSign {
  id: string;
  zone: 'forehead' | 'eyes' | 'cheeks' | 'nose' | 'lips_mouth' | 'complexion_skin';
  zoneLabel: LocalizedString;
  signName: LocalizedString;
  visualDescription: LocalizedString;
  saltDeficiencyId: string; // e.g. "calc-fluor"
  clinicalPathology: LocalizedString;
  restorationTip: LocalizedString;
  iconSymbol: string;
}

export interface AssistantClarifyingQuestion {
  id: string;
  question: string;
  options: string[];
}

export interface AssistantSaltRecommendation {
  saltId: string;
  role: 'primary' | 'supportive';
  reason: string;
}

export interface AssistantBioCombinationRec {
  code: string;
  reason: string;
}

export interface AssistantResponsePayload {
  stage: 'clarify' | 'recommend';
  reply: string;
  clarifyingQuestions?: AssistantClarifyingQuestion[];
  primarySalts?: AssistantSaltRecommendation[];
  supportiveSalts?: AssistantSaltRecommendation[];
  bioCombinations?: AssistantBioCombinationRec[];
  potencyGuidance?: string;
  pediatricSafety?: string;
  lifestyleTip?: string;
  medicalConsultNote?: string;
}

export interface AssistantMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  engine?: 'ai' | 'offline';
  payload?: AssistantResponsePayload;
}

export interface AssistantNotebookPrefill {
  saltId: string;
  complaint: string;
  notes: string;
  potency?: '3X' | '6X' | '12X' | '30X' | '200X';
  timestamp: number;
}

export interface AssistantCaseFormPrefill {
  chiefComplaint: string;
  modalitiesText?: string;
  onsetAndCourse?: string;
  tongueCoating?: string[];
  dischargeAppearance?: string[];
  ameliorations?: string[];
  aggravations?: string[];
  potencyBioCombNotes: string;
  dietRegimenAdvice: string;
  ageGroupHint?: 'infant' | 'child' | 'adult' | 'senior';
  timestamp: number;
}

export type FacialZoneKey =
  | 'forehead'
  | 'eyes'
  | 'cheeks'
  | 'nose'
  | 'lips_mouth'
  | 'complexion_skin';

export type FaceSignChipId =
  | 'forehead_lines'
  | 'glassy_forehead'
  | 'eye_redness'
  | 'eye_shadows'
  | 'eye_puffiness'
  | 'cheek_flush'
  | 'cheek_pallor'
  | 'oily_tzone'
  | 'dry_cracked_lips'
  | 'mouth_corners'
  | 'yellow_tint'
  | 'acne_blemishes'
  | 'dull_sallow';

export interface FacialZoneMetrics {
  zone: FacialZoneKey;
  avgLuminance: number; // 0-255
  rednessIndex: number; // relative erythema
  yellowIndex: number; // relative yellow/bilious undertone
  shineRatio: number; // 0-1 specular highlights
  textureVariance: number; // normalized variance
  shadowContrast: number; // contrast vs cheek baseline
}

export interface FaceLightingQuality {
  status: 'good' | 'dark' | 'bright' | 'backlit';
  avgLuminance: number;
  message: LocalizedString;
}

export interface FaceZoneDiagnosisRow {
  zone: FacialZoneKey;
  label: LocalizedString;
  metricSummary: LocalizedString;
  observedCue: LocalizedString;
  matchedSaltId: string;
  matchedSignId?: string;
  confidence: 'strong' | 'moderate' | 'mild';
  tissueNote: LocalizedString;
}

export interface FaceDiagnosisSaltMatch {
  saltId: string;
  role: 'primary' | 'supportive';
  score: number;
  reason: LocalizedString;
  matchedZones: FacialZoneKey[];
}

export interface FaceDiagnosisBCMatch {
  code: string;
  reason: LocalizedString;
}

export interface FaceDiagnosisReport {
  engine: 'offline' | 'ai';
  analyzedAt: string;
  lighting: FaceLightingQuality;
  summary: LocalizedString;
  detectedChipIds: FaceSignChipId[];
  topSalts: FaceDiagnosisSaltMatch[];
  bioCombinations: FaceDiagnosisBCMatch[];
  zoneRows: FaceZoneDiagnosisRow[];
  potencyGuidance: LocalizedString;
  dietLifestyleTips: LocalizedStringArray;
  pediatricSafety: LocalizedString;
  medicalDisclaimer: LocalizedString;
  zoneMetrics?: FacialZoneMetrics[];
}

export interface CaseComplaintRow {
  id: string;
  locationTissue: string;
  sensationCharacter: string;
  duration: string;
  modalities: string;
  concomitants: string;
}

export interface BiochemicCaseRecord {
  id: string;
  createdAt: string;
  updatedAt: string;
  // 1. Patient Demographics
  date: string;
  caseRegNo: string;
  patientName: string;
  age: string;
  sex: string;
  maritalStatus: string;
  occupation: string;
  addressPhone: string;
  // 2. Chief Complaints Table
  complaints: CaseComplaintRow[];
  // 3. History
  onsetAndCourse: string;
  pastHistory: string;
  currentMedications: string;
  familyHistory: string;
  // 4. Biochemic Constitutional & Tissue Indicators
  tongueCoating: string[];
  tongueMoisture: string[];
  dischargeType: string[];
  dischargeAppearance: string[];
  facialComplexion: string[];
  skinTexture: string[];
  thermalReaction: string[];
  aggravations: string[];
  ameliorations: string[];
  // 5. Physical Generals
  appetiteCravings: string;
  aversions: string;
  thirstType: string;
  thirstNotes: string;
  stoolUrine: string;
  sleepDreams: string;
  menstrualObstetric: string;
  // 6. Mental & Nervous State
  temperaments: string[];
  mentalNotes: string;
  // 7. Clinical Examination & Vitals
  bp: string;
  pulse: string;
  temp: string;
  weight: string;
  systemicExam: string;
  // 8. Biochemic Analysis & Regimen Summary
  potencyBioCombNotes: string;
  dietRegimenAdvice: string;
}



