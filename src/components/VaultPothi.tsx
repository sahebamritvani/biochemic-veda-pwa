import React, { useState, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Bookmark,
  Search,
  Sparkles,
  Layers,
  HeartHandshake,
  Activity,
  Flame,
  ArrowUpRight,
  Tag,
  Check,
  Zap,
  Scale,
  ArrowLeftRight,
  Plus,
  X,
  Compass,
} from 'lucide-react';
import { Language, TissueSalt, VaultTab, PatientNotebookEntry } from '../types';
import { getMergedTissueSalts } from '../utils/adminOverrides';
import { loadSecureNotebook, saveSecureNotebook } from '../utils/crypto';
import {
  formatDosageForLang,
  formatFrequencyForLang,
  formatSaltLabel,
  resolvePatientDemographics,
} from '../utils/caseRecordFormatting';
import { DosageBarChart } from './DosageBarChart';
import { DailyVedicWisdomCard } from './DailyVedicWisdomCard';
import { DailyAmritvaniHomeCard } from './DailyAmritvaniHomeCard';
import { SaltImage } from './SaltImage';
import { HolisticSaltSections } from './HolisticSaltSections';
import { EmergencySafetyBanner } from './EmergencySafetyBanner';
import { BiochemicFoundationsPanel } from './BiochemicFoundationsPanel';
import { VaultReferenceLibrary } from './VaultReferenceLibrary';

interface VaultPothiProps {
  lang: Language;
  onNavigateVault: (tab: VaultTab, preselectedSaltId?: string) => void;
  playChime?: () => void;
}

const SALT_TAGS: Record<string, string[]> = {
  'calc-fluor': ['Varicose Veins', 'Bone Spurs', 'Elasticity', 'Fissures', 'Teeth'],
  'calc-phos': ['Teething', 'Bone Growth', 'Anemia', 'Growing Pains', 'Debility'],
  'calc-sulph': ['Suppuration', 'Boils', 'Acne', 'Skin Eruptions', 'Coughs'],
  'ferr-phos': ['Fever', 'Inflammation', 'Headache', 'Anemia', 'Congestion'],
  'kali-mur': ['White Coating', 'Tonsillitis', 'Catarrh', 'Fibrin', 'Earache'],
  'kali-phos': ['Anxiety', 'Insomnia', 'Nerve Tonic', 'Burnout', 'Depression'],
  'kali-sulph': ['Dandruff', 'Psoriasis', 'Skin Peeling', 'Wandering Pains'],
  'mag-phos': ['Cramps', 'Neuralgia', 'Colic', 'Dysmenorrhea', 'Spasms'],
  'nat-mur': ['Headache', 'Fluid Balance', 'Grief', 'Dehydration', 'Thirst'],
  'nat-phos': ['Acidity', 'Heartburn', 'Uric Acid', 'Indigestion', 'Gout'],
  'nat-sulph': ['Liver Stasis', 'Asthma', 'Damp Weather', 'Head Injury', 'Jaundice'],
  'silicea': ['Abscess', 'Splinters', 'Brittle Nails', 'Foot Sweat', 'Boils'],
};

const TAG_LABELS: Record<string, { hi: string; pa: string }> = {
  'Varicose Veins': { hi: 'उभरी हुई नसें', pa: 'ਫੁੱਲੀਆਂ ਨਾੜਾਂ' },
  'Bone Spurs': { hi: 'हड्डी बढ़ना', pa: 'ਹੱਡੀ ਦਾ ਵਾਧਾ' },
  Elasticity: { hi: 'लचीलापन', pa: 'ਲਚਕ' },
  Fissures: { hi: 'दरारें व कटाव', pa: 'ਤਰੇੜਾਂ' },
  Teeth: { hi: 'दाँत सुरक्षा', pa: 'ਦੰਦਾਂ ਦੀ ਸੰਭਾਲ' },
  Teething: { hi: 'दाँत निकलना', pa: 'ਦੰਦ ਨਿਕਲਣੇ' },
  'Bone Growth': { hi: 'अस्थि विकास', pa: 'ਹੱਡੀਆਂ ਦਾ ਵਿਕਾਸ' },
  Anemia: { hi: 'रक्त की कमी', pa: 'ਖ਼ੂਨ ਦੀ ਕਮੀ' },
  'Growing Pains': { hi: 'बढ़ती उम्र के दर्द', pa: 'ਵਧਦੀ ਉਮਰ ਦੇ ਦਰਦ' },
  Debility: { hi: 'शारीरिक दुर्बलता', pa: 'ਕਮਜ਼ੋਰੀ' },
  Suppuration: { hi: 'पीब व मवाद', pa: 'ਪੀਕ ਬਣਨਾ' },
  Boils: { hi: 'फोड़े-फुंसी', pa: 'ਫੋੜੇ-ਫਿਨਸੀਆਂ' },
  Acne: { hi: 'मुँहासे', pa: 'ਮੁਹਾਸੇ' },
  'Skin Eruptions': { hi: 'त्वचा के दाने', pa: 'ਚਮੜੀ ਦੇ ਦਾਣੇ' },
  Coughs: { hi: 'खांसी', pa: 'ਖੰਘ' },
  Fever: { hi: 'बुखार', pa: 'ਬੁਖਾਰ' },
  Inflammation: { hi: 'सूजन व लालिमा', pa: 'ਸੋਜ ਤੇ ਲਾਲੀ' },
  Headache: { hi: 'सिरदर्द', pa: 'ਸਿਰਦਰਦ' },
  Congestion: { hi: 'रक्त संकुलन', pa: 'ਭਾਰੀਪਣ ਤੇ ਜਕੜਨ' },
  'White Coating': { hi: 'सफेद परत', pa: 'ਚਿੱਟੀ ਪਰਤ' },
  Tonsillitis: { hi: 'गले के टॉन्सिल', pa: 'ਗਲੇ ਦੀ ਸੋਜ' },
  Catarrh: { hi: 'गाढ़ा कफ', pa: 'ਗਾੜ੍ਹਾ ਰੇਸ਼ਾ' },
  Fibrin: { hi: 'तंतु संचय', pa: 'ਰੇਸ਼ੇ ਦਾ ਜੰਮਣਾ' },
  Earache: { hi: 'कान दर्द', pa: 'ਕੰਨ ਦਰਦ' },
  Anxiety: { hi: 'चिंता व बेचैनी', pa: 'ਚਿੰਤਾ ਤੇ ਬੇਚੈਨੀ' },
  Insomnia: { hi: 'अनिद्रा', pa: 'ਨੀਂਦ ਨਾ ਆਉਣਾ' },
  'Nerve Tonic': { hi: 'स्नायु शक्ति', pa: 'ਨਸਾਂ ਦੀ ਤਾਕਤ' },
  Burnout: { hi: 'मानसिक थकान', pa: 'ਮਾਨਸਿਕ ਥਕਾਵਟ' },
  Depression: { hi: 'उदासीनता', pa: 'ਉਦਾਸੀ' },
  Dandruff: { hi: 'रूसी', pa: 'ਸਿਕਰੀ' },
  Psoriasis: { hi: 'सूखी त्वचा छिलना', pa: 'ਚੰਬਲ ਤੇ ਸੁੱਕੀ ਚਮੜੀ' },
  'Skin Peeling': { hi: 'त्वचा की पपड़ी', pa: 'ਚਮੜੀ ਛਿੱਲਣੀ' },
  'Wandering Pains': { hi: 'घूमने वाला दर्द', pa: 'ਬਦਲਦਾ ਦਰਦ' },
  Cramps: { hi: 'ऐंठन', pa: 'ਕੜਵੱਲ' },
  Neuralgia: { hi: 'नसों का दर्द', pa: 'ਨਸਾਂ ਦਾ ਦਰਦ' },
  Colic: { hi: 'पेट मरोड़', pa: 'ਪੇਟ ਮਰੋੜ' },
  Dysmenorrhea: { hi: 'मासिक धर्म दर्द', pa: 'ਮਾਹਵਾਰੀ ਦਾ ਦਰਦ' },
  Spasms: { hi: 'मांसपेशी खिंचाव', pa: 'ਮਾਸਪੇਸ਼ੀ ਖਿੱਚ' },
  'Fluid Balance': { hi: 'जल संतुलन', pa: 'ਪਾਣੀ ਦਾ ਸੰਤੁਲਨ' },
  Grief: { hi: 'शोक व दु:ख', pa: 'ਦੁੱਖ ਤੇ ਸੋਗ' },
  Dehydration: { hi: 'जल की कमी', pa: 'ਪਾਣੀ ਦੀ ਕਮੀ' },
  Thirst: { hi: 'अधिक प्यास', pa: 'ਵੱਧ ਪਿਆਸ' },
  Acidity: { hi: 'अम्लता', pa: 'ਤੇਜ਼ਾਬੀਪਣ' },
  Heartburn: { hi: 'सीने में जलन', pa: 'ਛਾਤੀ ਵਿੱਚ ਜਲਣ' },
  'Uric Acid': { hi: 'अम्लीय कण', pa: 'ਯੂਰਿਕ ਅਮਲ' },
  Indigestion: { hi: 'अपच', pa: 'ਬਦਹਜ਼ਮੀ' },
  Gout: { hi: 'जोड़ों की सूजन', pa: 'ਜੋੜਾਂ ਦਾ ਦਰਦ' },
  'Liver Stasis': { hi: 'यकृत सुस्ती', pa: 'ਜਿਗਰ ਦੀ ਸੁਸਤੀ' },
  Asthma: { hi: 'श्वास कष्ट', pa: 'ਸਾਹ ਦੀ ਤਕਲੀਫ਼' },
  'Damp Weather': { hi: 'नमी वाला मौसम', pa: 'ਸਿੱਲ੍ਹਾ ਮੌਸਮ' },
  'Head Injury': { hi: 'सिर की पुरानी चोट', pa: 'ਸਿਰ ਦੀ ਪੁਰਾਣੀ ਸੱਟ' },
  Jaundice: { hi: 'पीलिया', pa: 'ਪੀਲੀਆ' },
  Abscess: { hi: 'फोड़ा', pa: 'ਫੋੜਾ' },
  Splinters: { hi: 'काँटा या बाहरी कण', pa: 'ਕੰਡਾ ਜਾਂ ਕਣ' },
  'Brittle Nails': { hi: 'भंगुर नाखून', pa: 'ਕਮਜ਼ੋਰ ਨਹੁੰ' },
  'Foot Sweat': { hi: 'पैरों का पसीना', pa: 'ਪੈਰਾਂ ਦਾ ਪਸੀਨਾ' },
  'Tissue Salt': { hi: 'ऊतक लवण', pa: 'ਟਿਸ਼ੂ ਲੂਣ' },
  'Mineral Remedy': { hi: 'खनिज औषधि', pa: 'ਖਣਿਜ ਉਪਾਅ' },
};

function getLocalizedTag(tag: string, lang: Language): string {
  if (lang === 'en') return tag;
  return TAG_LABELS[tag]?.[lang] || tag;
}

export const VaultPothi: React.FC<VaultPothiProps> = ({
  lang,
  onNavigateVault,
  playChime,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'book' | 'catalog' | 'compare' | 'reference'>('book');
  const [compareSaltIds, setCompareSaltIds] = useState<string[]>(['calc-fluor', 'silicea']);
  const [flipDirection, setFlipDirection] = useState<'none' | 'next' | 'prev'>('none');
  const [isFlipping, setIsFlipping] = useState(false);

  const [quickAddedId, setQuickAddedId] = useState<string | null>(null);
  const tissueSalts = useMemo(() => getMergedTissueSalts(), []);

  const [bookmarkedSalts, setBookmarkedSalts] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('biochem_bookmarked_salts');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const currentSalt: TissueSalt = tissueSalts[currentIdx] || tissueSalts[0];
  const currentTags = SALT_TAGS[currentSalt.id] || ['Tissue Salt', 'Mineral Remedy'];

  // Enhanced Filter: number (1-12, #1-12), common name in en/hi/pa, latin name, symptoms, formula, tags
  const filteredSalts = tissueSalts.filter((s) => {
    if (selectedTag) {
      const tags = SALT_TAGS[s.id] || [];
      if (!tags.includes(selectedTag)) return false;
    }
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    const tags = SALT_TAGS[s.id] || [];
    const numStr = s.number.toString();
    const matchesNumber =
      numStr === q ||
      ('#' + numStr) === q ||
      ('salt ' + numStr) === q ||
      ('no ' + numStr) === q ||
      ('number ' + numStr) === q ||
      ('लवण ' + numStr) === q ||
      ('ਲੂਣ ' + numStr) === q;

    return (
      matchesNumber ||
      s.latinName.toLowerCase().includes(q) ||
      s.chemicalFormula.toLowerCase().includes(q) ||
      s.commonName.en.toLowerCase().includes(q) ||
      s.commonName.hi.toLowerCase().includes(q) ||
      s.commonName.pa.toLowerCase().includes(q) ||
      s.tagline[lang].toLowerCase().includes(q) ||
      s.physiologicalAffinity[lang].toLowerCase().includes(q) ||
      s.ayurvedicDoshicAffinity[lang].toLowerCase().includes(q) ||
      tags.some(
        (t) =>
          t.toLowerCase().includes(q) ||
          getLocalizedTag(t, 'hi').toLowerCase().includes(q) ||
          getLocalizedTag(t, 'pa').toLowerCase().includes(q)
      ) ||
      s.guidingSymptoms[lang].some((sym) => sym.toLowerCase().includes(q))
    );
  });

  const handleQuickAddPrescription = async (salt: TissueSalt) => {
    try {
      const {
        patientName,
        age: patientAge,
        gender: patientGender,
        preferredPotency,
        prakriti: patientPrakriti,
      } = resolvePatientDemographics(lang);

      const validPotencies: PatientNotebookEntry['potency'][] = ['3X', '6X', '12X', '30X', '200X'];
      const patientPotency: PatientNotebookEntry['potency'] = validPotencies.includes(
        preferredPotency as PatientNotebookEntry['potency']
      )
        ? (preferredPotency as PatientNotebookEntry['potency'])
        : '6X';
      const fallbackComplaint =
        lang === 'hi'
          ? 'ऊतक खनिज संतुलन'
          : lang === 'pa'
          ? 'ਟਿਸ਼ੂ ਖਣਿਜ ਸੰਤੁਲਨ'
          : 'Tissue mineral equilibrium';
      const followUpNote =
        lang === 'hi'
          ? `पोथी पत्र #${salt.number} से जोड़ा गया: ${formatSaltLabel(salt.id, 'hi')}`
          : lang === 'pa'
          ? `ਪੋਥੀ ਪੱਤਰ #${salt.number} ਤੋਂ ਜੋੜਿਆ ਗਿਆ: ${formatSaltLabel(salt.id, 'pa')}`
          : `Quick Added from Pothi Folio #${salt.number} (${salt.latinName})`;

      const newEntry: PatientNotebookEntry = {
        id: 'case_' + Date.now(),
        patientName,
        age: patientAge,
        gender: patientGender,
        primaryComplaint: salt.guidingSymptoms[lang][0] || fallbackComplaint,
        saltId: salt.id,
        potency: patientPotency,
        frequency: formatFrequencyForLang('TDS (3 times daily)', lang),
        dosageInstructions: formatDosageForLang(
          '4 tablets dissolved in lukewarm water before meals',
          lang
        ),
        followUpNotes: followUpNote,
        consultationDate: new Date().toLocaleDateString(lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
        updatedAt: new Date().toISOString(),
        prakriti: patientPrakriti,
      };

      const existing = (await loadSecureNotebook()) || [];
      const updated = [newEntry, ...existing];
      await saveSecureNotebook(updated);

      setQuickAddedId(salt.id);
      playChime?.();
      setTimeout(() => setQuickAddedId(null), 3000);
    } catch {
      // fallback
    }
  };

  const toggleBookmark = (id: string) => {
    const updated = bookmarkedSalts.includes(id)
      ? bookmarkedSalts.filter((item) => item !== id)
      : [...bookmarkedSalts, id];
    setBookmarkedSalts(updated);
    try {
      localStorage.setItem('biochem_bookmarked_salts', JSON.stringify(updated));
    } catch {
      // ignore
    }
    playChime?.();
  };

  const handleTagClick = (tag: string) => {
    if (selectedTag === tag) {
      setSelectedTag(null);
    } else {
      setSelectedTag(tag);
      setViewMode('catalog');
    }
    playChime?.();
  };

  const handleNextPage = () => {
    if (isFlipping) return;
    setIsFlipping(true);
    setFlipDirection('next');
    playChime?.();
    setTimeout(() => {
      setCurrentIdx((prev) => (prev + 1) % tissueSalts.length);
      setFlipDirection('none');
      setIsFlipping(false);
    }, 380);
  };

  const handlePrevPage = () => {
    if (isFlipping) return;
    setIsFlipping(true);
    setFlipDirection('prev');
    playChime?.();
    setTimeout(() => {
      setCurrentIdx((prev) => (prev - 1 + tissueSalts.length) % tissueSalts.length);
      setFlipDirection('none');
      setIsFlipping(false);
    }, 380);
  };

  const jumpToSalt = (index: number) => {
    if (index === currentIdx) return;
    setFlipDirection(index > currentIdx ? 'next' : 'prev');
    setIsFlipping(true);
    playChime?.();
    setTimeout(() => {
      setCurrentIdx(index);
      setFlipDirection('none');
      setIsFlipping(false);
    }, 300);
  };

  const jumpToSaltById = (id: string) => {
    const idx = tissueSalts.findIndex((s) => s.id === id);
    if (idx !== -1) {
      jumpToSalt(idx);
    }
  };

  const labels = {
    en: {
      vaultTitle: 'The 12 Tissue Remedies Digital Pothi',
      vaultSub: '12 Tissue Salts Library ✦ Pure Mineral Matrix Architecture',
      searchPlaceholder: 'Search salt, formula, symptom, or tag...',
      bookMode: '3D Pothi Folio',
      catalogMode: 'Complete List',
      saltFolio: 'Folio Leaf',
      psychMind: 'Psychological & Mind Profile',
      physioAffinity: 'Physiological Affinity & Tissues',
      guidingSymptoms: 'Keynote Guiding Symptoms',
      modalities: 'Modalities & Thermal Response',
      aggravation: 'Aggravation (<)',
      amelioration: 'Amelioration (>)',
      dosages: 'Constitutional Dosage Protocol',
      ayurAffinity: 'Ayurvedic Doshic Resonance',
      bookmarkSalt: 'Bookmark Salt',
      bookmarked: 'Bookmarked',
      prescribeInNotes: 'Log Patient Dose in Notebook',
      repertorizeSalt: 'Analyze in Repertory',
      shareRemedy: 'Share Remedy',
      shared: 'Shared / Copied!',
      activeTagFilter: 'Filtered by Tag:',
      clearFilter: 'Clear Filter',
      quickAdd: '⚡ Quick Add to Rx Book',
      quickAdded: '✓ Added to Rx Book!',
      viewInNotebook: 'Open Rx Notebook',
      compareMode: 'Compare Salts',
      referenceMode: 'Reference Library',
      compareTitle: 'Side-by-Side 12 Tissue Salts Comparison Matrix',
      selectPrompt: 'Select 2 or more salts to compare indications, modalities & potencies:',
      quickPairs: 'Quick Comparisons:',
    },
    hi: {
      vaultTitle: 'द्वादश लवण ग्रन्थालय',
      vaultSub: 'प्राचीन पोथी ✦ शुद्ध जैविक खनिज संहिता',
      searchPlaceholder: 'नाम, सूत्र, लक्षण या टैग खोजें...',
      bookMode: '३डी पोथी पन्ना',
      catalogMode: 'सम्पूर्ण सूची',
      saltFolio: 'पोथी पत्र',
      psychMind: 'मानसिक व मनोवैज्ञानिक लक्षण',
      physioAffinity: 'शारीरिक प्रभाव क्षेत्र व धातुएं',
      guidingSymptoms: 'प्रमुख मार्गदर्शक लक्षण',
      modalities: 'रोग घटना-बढ़ना (घटन-वर्धन)',
      aggravation: 'रोग में वृद्धि (<)',
      amelioration: 'रोग में शांति (>)',
      dosages: 'संवैधानिक मात्रा व शक्ति विधान',
      ayurAffinity: 'आयुर्वेदिक त्रिदोष संबंध',
      bookmarkSalt: 'पोथी चिन्ह लगाएं',
      bookmarked: 'चिन्हित',
      prescribeInNotes: 'दैनिकी में पर्चा दर्ज करें',
      repertorizeSalt: 'लक्षण संकेतक में देखें',
      shareRemedy: 'साझा करें',
      shared: 'साझा हो गया!',
      activeTagFilter: 'टैग फ़िल्टर:',
      clearFilter: 'फ़िल्टर हटाएं',
      quickAdd: '⚡ त्वरित पर्चे में जोड़ें',
      quickAdded: '✓ पर्चे में दर्ज हुआ!',
      viewInNotebook: 'दैनिकी में देखें',
      compareMode: 'लवण तुलना',
      referenceMode: 'संदर्भ ग्रन्थालय',
      compareTitle: 'द्वादश लवण तुलनात्मक तालिका',
      selectPrompt: 'प्रमुख लक्षणों, घटन-वर्धन व दोषों की तुलना हेतु २ या अधिक लवण चुनें:',
      quickPairs: 'त्वरित तुलना युग्म:',
    },
    pa: {
      vaultTitle: 'ਬਾਰਾਂ ਲੂਣ ਗ੍ਰੰਥਾਲਿਆ',
      vaultSub: 'ਪੁਰਾਤਨ ਪੋਥੀ ✦ ਸ਼ੁੱਧ ਜੈਵਿਕ ਖਣਿਜ ਸੰਹਿਤਾ',
      searchPlaceholder: 'ਨਾਮ, ਸੂਤਰ, ਲੱਛਣ ਜਾਂ ਟੈਗ ਖੋਜੋ...',
      bookMode: '੩ਡੀ ਪੋਥੀ ਪੰਨਾ',
      catalogMode: 'ਸੂਚੀ ਦ੍ਰਿਸ਼',
      saltFolio: 'ਪੋਥੀ ਪੱਤਰਾ',
      psychMind: 'ਮਾਨਸਿਕ ਤੇ ਸੁਭਾਵਿਕ ਲੱਛਣ',
      physioAffinity: 'ਸਰੀਰਕ ਪ੍ਰਭਾਵ ਖੇਤਰ ਤੇ ਅੰਗ',
      guidingSymptoms: 'ਮੁੱਖ ਮਾਰਗਦਰਸ਼ਕ ਲੱਛਣ',
      modalities: 'ਰੋਗ ਵਧਣ-ਘਟਣ ਦੇ ਨਿਯਮ',
      aggravation: 'ਰੋਗ ਚ ਵਾਧਾ (<)',
      amelioration: 'ਰੋਗ ਚ ਰਾਹਤ (>)',
      dosages: 'ਖੁਰਾਕ ਤੇ ਸ਼ਕਤੀ ਨਿਰਧਾਰਨ',
      ayurAffinity: 'ਆਯੁਰਵੈਦਿਕ ਦੋਸ਼ ਸੰਤੁਲਨ',
      bookmarkSalt: 'ਚਿੰਨ੍ਹ ਲਗਾਓ',
      bookmarked: 'ਚਿੰਨ੍ਹਤ ਹੈ',
      prescribeInNotes: 'ਡਾਇਰੀ ਚ ਦਰਜ ਕਰੋ',
      repertorizeSalt: 'ਸੰਕੇਤਕ ਚ ਦੇਖੋ',
      shareRemedy: 'ਸਾਂਝਾ ਕਰੋ',
      shared: 'ਸਾਂਝਾ ਹੋ ਗਿਆ!',
      activeTagFilter: 'ਟੈਗ ਫਿਲਟਰ:',
      clearFilter: 'ਹਟਾਓ',
      quickAdd: '⚡ ਤੁਰੰਤ ਪਰਚੇ ਚ ਸ਼ਾਮਲ ਕਰੋ',
      quickAdded: '✓ ਪਰਚੇ ਚ ਦਰਜ ਹੋ ਗਿਆ!',
      viewInNotebook: 'ਡਾਇਰੀ ਚ ਦੇਖੋ',
      compareMode: 'ਲੂਣ ਤੁਲਨਾ',
      referenceMode: 'ਹਵਾਲਾ ਲਾਇਬ੍ਰੇਰੀ',
      compareTitle: 'ਲੂਣਾਂ ਦੀ ਤੁਲਨਾਤਮਕ ਸਾਰਣੀ',
      selectPrompt: 'ਲੱਛਣਾਂ ਦੀ ਤੁਲਨਾ ਲਈ ੨ ਜਾਂ ਵੱਧ ਲੂਣ ਚੁਣੋ:',
      quickPairs: 'ਤੁਰੰਤ ਤੁਲਨਾ ਜੋੜੇ:',
    },
  }[lang];

  return (
    <div className="w-full pb-20 space-y-4">
      {/* Chamber Top: Both Daily Vedic Amrit Vichar & Daily Amritvani Cards (12:00 AM Datewise Rotation) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        <DailyVedicWisdomCard
          lang={lang}
          onNavigateSalt={jumpToSaltById}
          playChime={playChime}
        />
        <DailyAmritvaniHomeCard
          lang={lang}
          onOpenFullAmritvani={() => onNavigateVault('amritvani')}
          playChime={playChime}
        />
      </div>

      {/* Top Banner and Vault Headline */}
      <div className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <div className="flex items-center gap-2.5">
              <img
                src="/images/biochemic-lotus-mortar-3d.png"
                alt="Biochemic Veda"
                className="w-12 h-12 rounded-full border border-amber-500/45 bg-transparent object-contain shrink-0 drop-shadow-xs"
              />
              <h2 className="text-base sm:text-lg font-black font-serif text-[var(--text-main)]">
                {labels.vaultTitle}
              </h2>
            </div>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              {labels.vaultSub}
            </p>
          </div>

          {/* Mode Switcher: 3D Pothi vs Catalog List vs Compare */}
          <div className="flex items-center gap-1.5 self-start sm:self-auto flex-wrap">
            <button
              onClick={() => {
                setViewMode('book');
                playChime?.();
              }}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'book'
                  ? 'bg-gradient-to-r from-amber-700 to-amber-800 text-white shadow-xs'
                  : 'bg-[var(--bg-card-sub)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{labels.bookMode}</span>
            </button>
            <button
              onClick={() => {
                setViewMode('catalog');
                playChime?.();
              }}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'catalog'
                  ? 'bg-gradient-to-r from-amber-700 to-amber-800 text-white shadow-xs'
                  : 'bg-[var(--bg-card-sub)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{labels.catalogMode}</span>
            </button>
            <button
              onClick={() => {
                setViewMode('compare');
                playChime?.();
              }}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'compare'
                  ? 'bg-gradient-to-r from-amber-700 to-amber-800 text-white shadow-xs'
                  : 'bg-[var(--bg-card-sub)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
              <span>{labels.compareMode}</span>
            </button>
            <button
              onClick={() => {
                setViewMode('reference');
                playChime?.();
              }}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'reference'
                  ? 'bg-gradient-to-r from-amber-700 to-amber-800 text-white shadow-xs'
                  : 'bg-[var(--bg-card-sub)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{labels.referenceMode}</span>
            </button>
          </div>
        </div>

        {/* Global Search Bar with Autocomplete Dropdown */}
        <div className="mt-3 relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (e.target.value.trim() && viewMode === 'book') {
                setViewMode('catalog');
              }
            }}
            placeholder={labels.searchPlaceholder}
            className="w-full min-h-[40px] pl-9 pr-9 py-2 text-xs sm:text-sm rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] placeholder-[var(--text-muted)]/75 text-ellipsis focus:outline-hidden focus:ring-1 focus:ring-amber-500"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>

        {/* Active Tag Filter Indicator */}
        {selectedTag && (
          <div className="mt-2.5 flex items-center gap-2 p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs">
            <span className="font-semibold text-amber-900 dark:text-amber-200">
              {labels.activeTagFilter}{' '}
              <span className="underline font-bold">{getLocalizedTag(selectedTag, lang)}</span>
            </span>
            <button
              onClick={() => setSelectedTag(null)}
              className="ml-auto px-2 py-0.5 rounded-md bg-amber-600 text-white font-bold text-[10px] hover:bg-amber-700 cursor-pointer"
            >
              {labels.clearFilter}
            </button>
          </div>
        )}
      </div>

      {/* VIEW MODE 1: 3D DIGITAL POTHI FOLIO VIEW */}
      {viewMode === 'book' && (
        <div className="space-y-3">
          {/* Folio Quick Navigation Ribbon: 12 Salt Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 custom-scrollbar px-0.5">
            {tissueSalts.map((salt, idx) => {
              const isSelected = idx === currentIdx;
              const isMarked = bookmarkedSalts.includes(salt.id);
              return (
                <button
                  key={salt.id}
                  onClick={() => jumpToSalt(idx)}
                  className={`shrink-0 px-2.5 py-1 rounded-xl text-xs font-bold transition-all border flex items-center gap-1 cursor-pointer ${
                    isSelected
                      ? 'bg-amber-600 text-white border-amber-600 shadow-md scale-102 ring-1 ring-amber-300'
                      : 'bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-color)] hover:border-amber-400'
                  }`}
                >
                  <span>#{salt.number}</span>
                  <span className="truncate max-w-[90px]">
                    {lang === 'hi'
                      ? salt.number === 1 ? 'कैल्क फ्लोर'
                      : salt.number === 2 ? 'कैल्क फॉस'
                      : salt.number === 3 ? 'कैल्क सल्फ'
                      : salt.number === 4 ? 'फेरम फॉस'
                      : salt.number === 5 ? 'काली म्यूर'
                      : salt.number === 6 ? 'काली फॉस'
                      : salt.number === 7 ? 'काली सल्फ'
                      : salt.number === 8 ? 'मैग्नेशिया'
                      : salt.number === 9 ? 'नैट्रम मूर'
                      : salt.number === 10 ? 'नैट्रम फॉस'
                      : salt.number === 11 ? 'नैट्रम सल्फ'
                      : 'सिलीशिया'
                      : lang === 'pa'
                      ? salt.number === 1 ? 'ਕੈਲਕ ਫ਼ਲੋਰ'
                      : salt.number === 2 ? 'ਕੈਲਕ ਫ਼ਾਸ'
                      : salt.number === 3 ? 'ਕੈਲਕ ਸਲਫ਼'
                      : salt.number === 4 ? 'ਫ਼ੇਰਮ ਫ਼ਾਸ'
                      : salt.number === 5 ? 'ਕਾਲੀ ਮਿਊਰ'
                      : salt.number === 6 ? 'ਕਾਲੀ ਫ਼ਾਸ'
                      : salt.number === 7 ? 'ਕਾਲੀ ਸਲਫ਼'
                      : salt.number === 8 ? 'ਮੈਗਨੇਸ਼ੀਆ'
                      : salt.number === 9 ? 'ਨੈਟ੍ਰਮ ਮੂਰ'
                      : salt.number === 10 ? 'ਨੈਟ੍ਰਮ ਫ਼ਾਸ'
                      : salt.number === 11 ? 'ਨੈਟ੍ਰਮ ਸਲਫ਼'
                      : 'ਸਿਲੀਸ਼ੀਆ'
                      : salt.latinName.split(' ')[0]}
                  </span>
                  {isMarked && <span className="text-amber-300 text-[10px]">★</span>}
                </button>
              );
            })}
          </div>

          {/* Interactive 3D Pothi Book Stage (Zero External Dependencies) */}
          <div className="perspective-container relative w-full">
            <div
              className={`pothi-leaf rounded-3xl border-2 border-amber-600/30 bg-[var(--bg-card)] shadow-lg overflow-hidden transition-transform duration-500 ${
                flipDirection === 'next'
                  ? '-rotate-y-12 translate-x-2'
                  : flipDirection === 'prev'
                  ? 'rotate-y-12 -translate-x-2'
                  : 'rotate-y-0 translate-x-0'
              }`}
            >
              {/* Sacred Pothi Top Header Bar with Bookmark, Share & Folio count */}
              <div className="px-4 py-2.5 bg-gradient-to-r from-amber-700/15 via-amber-600/10 to-amber-700/15 border-b border-amber-600/25 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                  <span className="text-xs font-bold text-amber-800 dark:text-amber-300 font-serif">
                    {labels.saltFolio} #{currentSalt.number} / 12
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleBookmark(currentSalt.id)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                      bookmarkedSalts.includes(currentSalt.id)
                        ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                        : 'bg-[var(--bg-card-sub)] text-[var(--text-muted)] border-[var(--border-color)]'
                    }`}
                  >
                    <Bookmark className="w-3 h-3" />
                    <span>
                      {bookmarkedSalts.includes(currentSalt.id)
                        ? labels.bookmarked
                        : labels.bookmarkSalt}
                    </span>
                  </button>
                </div>
              </div>

              {/* Folio Main Content Grid: Left Graphic Card + Right Clinical Breakdown */}
              <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5">
                {/* Left Column (SVG Crystal Schema & Chemical Identity) */}
                <div className="md:col-span-5 flex flex-col items-center text-center">
                  <div className="w-full max-w-[260px] aspect-square rounded-2xl overflow-hidden p-2 bg-gradient-to-b from-white/90 to-amber-50/50 border-2 border-amber-400/40 shadow-sm relative group">
                    <SaltImage
                      src={currentSalt.svgPath}
                      alt={currentSalt.latinName}
                      formula={currentSalt.chemicalFormula}
                      saltNumber={currentSalt.number}
                      themeColor={currentSalt.themeColor}
                      className="w-full h-full object-contain drop-shadow-md transition-transform duration-500 group-hover:scale-105"
                      loading="eager"
                      lang={lang}
                    />
                  </div>

                  <div className="mt-3 space-y-1">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-amber-500/15 text-amber-800 dark:text-amber-200 border border-amber-500/30">
                      {lang === 'hi' ? 'सूत्र:' : lang === 'pa' ? 'ਫਾਰਮੂਲਾ:' : 'Formula:'} {currentSalt.chemicalFormula}
                    </span>
                    <h3 className="text-lg font-black font-serif text-[var(--text-main)]">
                      {currentSalt.latinName}
                    </h3>
                    <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                      {currentSalt.commonName[lang]}
                    </p>
                    <p className="text-xs text-[var(--text-muted)] italic max-w-xs mt-1">
                      "{currentSalt.tagline[lang]}"
                    </p>
                  </div>

                  {/* Clickable Condition Tags */}
                  <div className="w-full mt-3 flex flex-wrap gap-1.5 justify-center">
                    {currentTags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => handleTagClick(tag)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-500/10 hover:bg-amber-500/20 text-amber-900 dark:text-amber-200 border border-amber-500/30 transition-all cursor-pointer"
                      >
                        <Tag className="w-2.5 h-2.5 text-amber-600" />
                        <span>{getLocalizedTag(tag, lang)}</span>
                      </button>
                    ))}
                  </div>

                  {/* Ayurvedic Doshic Affinity Card */}
                  <div className="w-full mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-left">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300 mb-1">
                      <Sparkles className="w-3 h-3 text-amber-600" />
                      <span>{labels.ayurAffinity}</span>
                    </div>
                    <p className="text-xs text-[var(--text-main)] leading-relaxed">
                      {currentSalt.ayurvedicDoshicAffinity[lang]}
                    </p>
                  </div>

                  {/* Quick Action Navigation Buttons */}
                  <div className="w-full mt-3 flex flex-col gap-2">
                    {/* Quick Add Directly to Prescription */}
                    <button
                      onClick={() => handleQuickAddPrescription(currentSalt)}
                      className={`w-full py-2 px-3 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 ${
                        quickAddedId === currentSalt.id
                          ? 'bg-emerald-700 text-white ring-2 ring-emerald-400'
                          : 'bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white'
                      }`}
                    >
                      {quickAddedId === currentSalt.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-white stroke-[2.5]" />
                          <span>{labels.quickAdded}</span>
                        </>
                      ) : (
                        <>
                          <Zap className="w-3.5 h-3.5 text-amber-200 fill-amber-200" />
                          <span>{labels.quickAdd}</span>
                        </>
                      )}
                    </button>

                    {quickAddedId === currentSalt.id && (
                      <button
                        onClick={() => {
                          playChime?.();
                          onNavigateVault('notebook');
                        }}
                        className="text-[11px] text-teal-800 dark:text-teal-300 font-bold hover:underline text-center cursor-pointer py-0.5"
                      >
                        → {labels.viewInNotebook}
                      </button>
                    )}

                    <button
                      onClick={() => onNavigateVault('notebook', currentSalt.id)}
                      className="w-full py-2 px-3 rounded-xl text-xs font-bold bg-teal-800 hover:bg-teal-900 text-white shadow-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <HeartHandshake className="w-3.5 h-3.5" />
                      <span>{labels.prescribeInNotes}</span>
                    </button>
                    <button
                      onClick={() => onNavigateVault('repertory', currentSalt.id)}
                      className="w-full py-2 px-3 rounded-xl text-xs font-bold bg-[var(--bg-card-sub)] hover:bg-amber-100 dark:hover:bg-amber-950/40 text-[var(--text-main)] border border-[var(--border-color)] flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                      <span>{labels.repertorizeSalt}</span>
                    </button>
                  </div>
                </div>

                {/* Right Column: Full Responsive Matrix Mapping */}
                <div className="md:col-span-7 space-y-4">
                  {/* Chemical Purity */}
                  <div className="p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                      {lang === 'hi' ? 'खनिज शुद्धता व संरचना' : lang === 'pa' ? 'ਖਣਿਜ ਸ਼ੁੱਧਤਾ ਤੇ ਰਚਨਾ' : 'Chemical Purity & Lattice'}
                    </h4>
                    <p className="text-xs text-[var(--text-main)] leading-relaxed">
                      {currentSalt.chemicalPurity[lang]}
                    </p>
                  </div>

                  {/* Psychological / Mind Profile */}
                  <div className="p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300 mb-1">
                      <span className="text-sm">🧠</span>
                      <h4>{labels.psychMind}</h4>
                    </div>
                    <p className="text-xs text-[var(--text-main)] leading-relaxed">
                      {currentSalt.psychologicalMindProfile[lang]}
                    </p>
                  </div>

                  {/* Physiological Affinity */}
                  <div className="p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-teal-800 dark:text-emerald-400 mb-1">
                      <Activity className="w-3.5 h-3.5" />
                      <h4>{labels.physioAffinity}</h4>
                    </div>
                    <p className="text-xs text-[var(--text-main)] leading-relaxed">
                      {currentSalt.physiologicalAffinity[lang]}
                    </p>
                  </div>

                  {/* Keynote Guiding Symptoms */}
                  <div className="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/20">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-200 mb-2">
                      <Flame className="w-3.5 h-3.5 text-amber-600" />
                      <h4>{labels.guidingSymptoms}</h4>
                    </div>
                    <ul className="space-y-1.5 text-xs text-[var(--text-main)]">
                      {currentSalt.guidingSymptoms[lang].map((symptom, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-amber-600 font-bold mt-0.5">•</span>
                          <span className="leading-relaxed">{symptom}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Modalities: Aggravation & Amelioration */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20">
                      <h5 className="text-xs font-bold text-red-800 dark:text-red-300 mb-1.5">
                        {labels.aggravation}
                      </h5>
                      <ul className="space-y-1 text-xs text-[var(--text-main)]">
                        {currentSalt.modalities.aggravation[lang].map((agg, idx) => (
                          <li key={idx} className="leading-relaxed">
                            - {agg}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                      <h5 className="text-xs font-bold text-emerald-800 dark:text-emerald-300 mb-1.5">
                        {labels.amelioration}
                      </h5>
                      <ul className="space-y-1 text-xs text-[var(--text-main)]">
                        {currentSalt.modalities.amelioration[lang].map((amel, idx) => (
                          <li key={idx} className="leading-relaxed">
                            + {amel}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Constitutional Dosage Guides (3X, 6X, 12X, 200X) */}
                  <div className="p-3.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]">
                    <h4 className="text-xs font-bold text-[var(--text-main)] mb-2 flex items-center gap-1.5">
                      <span className="text-sm">⚖️</span>
                      <span>{labels.dosages}</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div className="p-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)]">
                        <span className="font-bold text-amber-700 dark:text-amber-400">
                          {lang === 'hi' ? '३एक्स शक्ति: ' : lang === 'pa' ? '੩ਐਕਸ ਸ਼ਕਤੀ: ' : '3X Potency: '}
                        </span>
                        <span className="text-[var(--text-main)]">
                          {currentSalt.constitutionalDosageGuide.potency3X[lang]}
                        </span>
                      </div>
                      <div className="p-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)]">
                        <span className="font-bold text-amber-700 dark:text-amber-400">
                          {lang === 'hi' ? '६एक्स मानक: ' : lang === 'pa' ? '੬ਐਕਸ ਮਿਆਰੀ: ' : '6X Potency (Standard): '}
                        </span>
                        <span className="text-[var(--text-main)]">
                          {currentSalt.constitutionalDosageGuide.potency6X[lang]}
                        </span>
                      </div>
                      <div className="p-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)]">
                        <span className="font-bold text-amber-700 dark:text-amber-400">
                          {lang === 'hi' ? '१२एक्स शक्ति: ' : lang === 'pa' ? '੧੨ਐਕਸ ਸ਼ਕਤੀ: ' : '12X Potency: '}
                        </span>
                        <span className="text-[var(--text-main)]">
                          {currentSalt.constitutionalDosageGuide.potency12X[lang]}
                        </span>
                      </div>
                      <div className="p-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)]">
                        <span className="font-bold text-amber-700 dark:text-amber-400">
                          {lang === 'hi' ? '२००एक्स संवैधानिक: ' : lang === 'pa' ? '੨੦੦ਐਕਸ ਸੰਵਿਧਾਨਕ: ' : '200X Potency (Constitutional): '}
                        </span>
                        <span className="text-[var(--text-main)]">
                          {currentSalt.constitutionalDosageGuide.potency200X[lang]}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Visual Age-Group Dosage Ranges Bar Chart */}
                  <DosageBarChart lang={lang} />

                  {/* Expandable 10-Domain Holistic Encyclopedia + DOB Calculator + 12 First-Aid Cards */}
                  <HolisticSaltSections
                    saltId={currentSalt.id}
                    lang={lang}
                    onJumpToSalt={jumpToSaltById}
                    playChime={playChime}
                  />

                  <EmergencySafetyBanner lang={lang} compact className="mt-3" />
                </div>
              </div>

              {/* Bottom Book Controls: Previous Leaf & Next Leaf */}
              <div className="px-4 py-3 bg-[var(--bg-card-sub)] border-t border-[var(--border-color)] flex items-center justify-between">
                <button
                  onClick={handlePrevPage}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[var(--bg-card)] text-[var(--text-main)] border border-[var(--border-color)] hover:border-amber-500 shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all"
                >
                  <ChevronLeft className="w-4 h-4 text-amber-600" />
                  <span>
                    {lang === 'hi' ? 'पिछला लवण' : lang === 'pa' ? 'ਪਿਛਲਾ ਲੂਣ' : 'Previous Salt'}
                  </span>
                </button>

                <div className="text-xs font-bold text-[var(--text-muted)] font-serif">
                  {currentIdx + 1} / 12
                </div>

                <button
                  onClick={handleNextPage}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[var(--bg-card)] text-[var(--text-main)] border border-[var(--border-color)] hover:border-amber-500 shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all"
                >
                  <span>
                    {lang === 'hi' ? 'अगला लवण' : lang === 'pa' ? 'ਅਗਲਾ ਲੂਣ' : 'Next Salt'}
                  </span>
                  <ChevronRight className="w-4 h-4 text-amber-600" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW MODE 2: COMPLETE CATALOG LIST VIEW */}
      {viewMode === 'catalog' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1 text-xs text-[var(--text-muted)] font-semibold">
            <span>
              {lang === 'hi'
                ? `१२ में से ${filteredSalts.length} ऊतक लवण प्रदर्शित`
                : lang === 'pa'
                ? `੧੨ ਵਿੱਚੋਂ ${filteredSalts.length} ਟਿਸ਼ੂ ਲੂਣ ਦਿਖਾਏ ਜਾ ਰਹੇ ਹਨ`
                : `Showing ${filteredSalts.length} of 12 Tissue Salts`}
            </span>
            {(searchQuery || selectedTag) && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedTag(null);
                }}
                className="text-amber-700 hover:underline cursor-pointer"
              >
                {lang === 'hi' ? 'खोज और फ़िल्टर हटाएं' : lang === 'pa' ? 'ਖੋਜ ਅਤੇ ਫਿਲਟਰ ਹਟਾਓ' : 'Clear Search & Filters'}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {filteredSalts.map((salt) => {
              const isBookmarked = bookmarkedSalts.includes(salt.id);
              const tags = SALT_TAGS[salt.id] || [];
              return (
                <div
                  key={salt.id}
                  className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs hover:border-amber-500 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-12 h-12 rounded-xl p-1 bg-amber-500/10 border border-amber-500/20 shrink-0">
                          <SaltImage
                            src={salt.svgPath}
                            alt={salt.latinName}
                            formula={salt.chemicalFormula}
                            saltNumber={salt.number}
                            themeColor={salt.themeColor}
                            className="w-full h-full object-contain"
                            lang={lang}
                          />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11px] font-mono font-bold text-amber-700 dark:text-amber-400">
                              #{salt.number}
                            </span>
                            <span className="text-[10px] font-mono bg-[var(--bg-card-sub)] px-1.5 py-0.2 rounded border border-[var(--border-color)]">
                              {salt.chemicalFormula}
                            </span>
                          </div>
                          <h3 className="text-sm font-bold font-serif text-[var(--text-main)]">
                            {salt.latinName}
                          </h3>
                          <p className="text-xs text-[var(--text-muted)] font-medium">
                            {salt.commonName[lang]}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => toggleBookmark(salt.id)}
                        className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                          isBookmarked
                            ? 'text-amber-500 bg-amber-50'
                            : 'text-[var(--text-muted)] hover:text-amber-500'
                        }`}
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-[var(--text-muted)] italic mt-2.5 line-clamp-2">
                      "{salt.tagline[lang]}"
                    </p>

                    {/* Clickable Tags in Catalog View */}
                    <div className="mt-2.5 flex flex-wrap gap-1">
                      {tags.map((tag) => (
                        <button
                          key={tag}
                          onClick={() => handleTagClick(tag)}
                          className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-800 dark:text-amber-300 text-[10px] font-bold hover:bg-amber-500/20 cursor-pointer"
                        >
                          {getLocalizedTag(tag, lang)}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-[var(--border-color)] flex items-center justify-between gap-2">
                    <button
                      onClick={() => handleQuickAddPrescription(salt)}
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-all flex items-center gap-1 cursor-pointer shadow-2xs active:scale-95 ${
                        quickAddedId === salt.id
                          ? 'bg-emerald-700 text-white'
                          : 'bg-amber-500/15 text-amber-800 dark:text-amber-200 hover:bg-amber-500/25 border border-amber-500/30'
                      }`}
                    >
                      {quickAddedId === salt.id ? (
                        <>
                          <Check className="w-3 h-3 text-white" />
                          <span>{labels.quickAdded}</span>
                        </>
                      ) : (
                        <>
                          <Zap className="w-3 h-3 text-amber-600 fill-amber-600" />
                          <span>{labels.quickAdd}</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => {
                        setCurrentIdx(tissueSalts.findIndex((s) => s.id === salt.id));
                        setViewMode('book');
                        playChime?.();
                      }}
                      className="px-2.5 py-1 text-xs font-bold text-amber-800 dark:text-amber-300 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>{lang === 'hi' ? 'पोथी खोलें' : lang === 'pa' ? 'ਪੋਥੀ ਖੋਲ੍ਹੋ' : 'Open Pothi'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. Side-by-Side Compare Salts Matrix Mode */}
      {viewMode === 'compare' && (
        <div className="space-y-4">
          {/* Compare Controls Card */}
          <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-1 rounded-md bg-amber-500/10 text-amber-700 text-sm">⚖️</span>
                <h3 className="text-sm sm:text-base font-black font-serif text-[var(--text-main)]">
                  {labels.compareTitle}
                </h3>
              </div>
              <span className="text-[11px] font-mono font-bold text-amber-700 dark:text-amber-400">
                {compareSaltIds.length} {lang === 'hi' ? 'लवण चयनित' : lang === 'pa' ? 'ਲੂਣ ਚੁਣੇ' : 'Salts Selected'}
              </span>
            </div>

            {/* Quick Pairs */}
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase font-bold text-[var(--text-muted)] tracking-wider">
                {labels.quickPairs}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  {
                    label: lang === 'hi' ? 'Calc Fluor बनाम Silicea (लचीलापन व ऊतक)' : lang === 'pa' ? 'Calc Fluor ਅਤੇ Silicea (ਲਚਕਤਾ ਤੇ ਸੈੱਲ)' : 'Calc Fluor vs Silicea (Elasticity & Connective Fiber)',
                    ids: ['calc-fluor', 'silicea'],
                  },
                  {
                    label: lang === 'hi' ? 'Ferrum Phos बनाम Kali Mur (सूजन चरण १ व २)' : lang === 'pa' ? 'Ferrum Phos ਅਤੇ Kali Mur (ਸੋਜ ਪੜਾਅ ੧ ਤੇ ੨)' : 'Ferrum Phos vs Kali Mur (1st & 2nd Stage Inflammation)',
                    ids: ['ferr-phos', 'kali-mur'],
                  },
                  {
                    label: lang === 'hi' ? 'Kali Phos बनाम Mag Phos (स्नायु व ऐंठन)' : lang === 'pa' ? 'Kali Phos ਅਤੇ Mag Phos (ਨਸਾਂ ਤੇ ਕੜਵੱਲ)' : 'Kali Phos vs Mag Phos (Nerves & Spasms)',
                    ids: ['kali-phos', 'mag-phos'],
                  },
                  {
                    label: lang === 'hi' ? 'Nat Phos बनाम Nat Sulph (अम्लता व यकृत)' : lang === 'pa' ? 'Nat Phos ਅਤੇ Nat Sulph (ਤੇਜ਼ਾਬ ਤੇ ਜਿਗਰ)' : 'Nat Phos vs Nat Sulph (Acidity vs Liver Flush)',
                    ids: ['nat-phos', 'nat-sulph'],
                  },
                  {
                    label: lang === 'hi' ? 'Calc Phos बनाम Calc Fluor (अस्थि रचना)' : lang === 'pa' ? 'Calc Phos ਅਤੇ Calc Fluor (ਹੱਡੀਆਂ ਦੀ ਮਜ਼ਬੂਤੀ)' : 'Calc Phos vs Calc Fluor (Bone Structure)',
                    ids: ['calc-phos', 'calc-fluor'],
                  },
                ].map((preset, pIdx) => (
                  <button
                    key={pIdx}
                    onClick={() => {
                      setCompareSaltIds(preset.ids);
                      playChime?.();
                    }}
                    className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-amber-800 dark:hover:text-amber-300 hover:border-amber-400 transition-all cursor-pointer"
                  >
                    ✦ {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Salt Selector Pills */}
            <div className="space-y-1.5 pt-1 border-t border-[var(--border-color)]">
              <p className="text-[10.5px] text-[var(--text-muted)]">
                {labels.selectPrompt}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {tissueSalts.map((salt) => {
                  const isSelected = compareSaltIds.includes(salt.id);
                  return (
                    <button
                      key={salt.id}
                      onClick={() => {
                        if (isSelected) {
                          if (compareSaltIds.length > 1) {
                            setCompareSaltIds(compareSaltIds.filter((id) => id !== salt.id));
                          }
                        } else {
                          setCompareSaltIds([...compareSaltIds, salt.id]);
                        }
                        playChime?.();
                      }}
                      className={`px-2.5 py-1 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs ${
                        isSelected
                          ? 'bg-amber-700 text-white shadow-xs'
                          : 'bg-[var(--bg-card-sub)] text-[var(--text-muted)] hover:text-[var(--text-main)] border border-[var(--border-color)]'
                      }`}
                    >
                      <span className="text-[10px] opacity-80">#{salt.number}</span>
                      <span>{salt.latinName}</span>
                      {isSelected ? <Check className="w-3 h-3 ml-0.5" /> : <Plus className="w-3 h-3 ml-0.5 opacity-50" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Side-by-Side Comparison Columns Container (Horizontal Scroll on Mobile) */}
          <div className="overflow-x-auto pb-4 scrollbar-none">
            <div className="flex gap-3 min-w-max">
              {compareSaltIds.map((saltId) => {
                const salt = tissueSalts.find((s) => s.id === saltId);
                if (!salt) return null;

                return (
                  <div
                    key={salt.id}
                    className="w-72 sm:w-80 p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs flex flex-col justify-between space-y-3 relative shrink-0"
                  >
                    {/* Salt Header */}
                    <div className="space-y-1 border-b border-[var(--border-color)] pb-2.5">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/15 text-amber-800 dark:text-amber-300">
                          {lang === 'hi' ? `पत्र #${salt.number}` : lang === 'pa' ? `ਪੱਤਰਾ #${salt.number}` : `Folio #${salt.number}`} • {salt.chemicalFormula}
                        </span>
                        <button
                          onClick={() => {
                            if (compareSaltIds.length > 1) {
                              setCompareSaltIds(compareSaltIds.filter((id) => id !== salt.id));
                              playChime?.();
                            }
                          }}
                          className="p-1 rounded-full text-[var(--text-muted)] hover:text-red-500 cursor-pointer"
                          title="Remove from comparison"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <h4 className="text-sm font-bold font-serif text-[var(--text-main)]">
                        {salt.latinName}
                      </h4>
                      <p className="text-[11px] text-amber-700 dark:text-amber-400 font-serif">
                        {salt.commonName[lang]}
                      </p>
                    </div>

                    {/* Physiological Affinity */}
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold text-[var(--text-muted)] tracking-wider">
                        {labels.physioAffinity}
                      </span>
                      <p className="text-xs text-[var(--text-main)] leading-relaxed">
                        {salt.physiologicalAffinity[lang]}
                      </p>
                    </div>

                    {/* Keynote Guiding Symptoms */}
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold text-[var(--text-muted)] tracking-wider">
                        {labels.guidingSymptoms}
                      </span>
                      <ul className="space-y-1 text-xs text-[var(--text-main)]">
                        {salt.guidingSymptoms[lang].slice(0, 3).map((sym, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-1.5">
                            <span className="text-amber-600 shrink-0 mt-0.5">▪</span>
                            <span>{sym}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Modalities Comparison */}
                    <div className="p-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-1.5 text-xs">
                      <span className="text-[10px] uppercase font-bold text-[var(--text-muted)] tracking-wider block">
                        {labels.modalities}
                      </span>
                      <div className="space-y-1">
                        <div className="text-[11px] text-red-600 dark:text-red-400 flex items-start gap-1">
                          <span className="font-bold shrink-0">{labels.aggravation}:</span>
                          <span>{salt.modalities.aggravation[lang][0]}</span>
                        </div>
                        <div className="text-[11px] text-emerald-600 dark:text-emerald-400 flex items-start gap-1">
                          <span className="font-bold shrink-0">{labels.amelioration}:</span>
                          <span>{salt.modalities.amelioration[lang][0]}</span>
                        </div>
                      </div>
                    </div>

                    {/* Ayurvedic Doshic Affinity */}
                    <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs">
                      <span className="text-[10px] uppercase font-bold text-amber-800 dark:text-amber-300 block">
                        {labels.ayurAffinity}
                      </span>
                      <p className="text-[11px] text-[var(--text-main)] mt-0.5">
                        {salt.ayurvedicDoshicAffinity[lang]}
                      </p>
                    </div>

                    {/* Standard Constitutional Potencies */}
                    <div className="space-y-1 text-xs">
                      <span className="text-[10px] uppercase font-bold text-[var(--text-muted)] tracking-wider">
                        {labels.dosages}
                      </span>
                      <p className="text-[11px] font-mono text-[var(--text-muted)]">
                        6X: {salt.constitutionalDosageGuide.potency6X[lang]}
                      </p>
                    </div>

                    {/* Action Bar */}
                    <div className="pt-2 border-t border-[var(--border-color)] flex items-center justify-between gap-2">
                      <button
                        onClick={() => handleQuickAddPrescription(salt)}
                        className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-all flex items-center gap-1 cursor-pointer shadow-2xs active:scale-95 ${
                          quickAddedId === salt.id
                            ? 'bg-emerald-700 text-white'
                            : 'bg-amber-500/15 text-amber-800 dark:text-amber-200 hover:bg-amber-500/25 border border-amber-500/30'
                        }`}
                      >
                        {quickAddedId === salt.id ? (
                          <>
                            <Check className="w-3 h-3 text-white" />
                            <span>{labels.quickAdded}</span>
                          </>
                        ) : (
                          <>
                            <Zap className="w-3 h-3 text-amber-600 fill-amber-600" />
                            <span>{labels.quickAdd}</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => {
                          setCurrentIdx(tissueSalts.findIndex((s) => s.id === salt.id));
                          setViewMode('book');
                          playChime?.();
                        }}
                        className="px-2 py-1 text-xs font-bold text-amber-800 dark:text-amber-300 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <span>{lang === 'hi' ? 'पोथी खोलें' : lang === 'pa' ? 'ਪੋਥੀ ਖੋਲ੍ਹੋ' : 'Open Folio'}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 4: Illustrated Interactive Reference Library (Pregnancy, Cravings, 24h Body Clock) */}
      {viewMode === 'reference' && (
        <VaultReferenceLibrary
          lang={lang}
          onNavigateVault={onNavigateVault}
          playChime={playChime}
        />
      )}

      <BiochemicFoundationsPanel
        lang={lang}
        onJumpToSalt={(id) => {
          const idx = tissueSalts.findIndex((s) => s.id === id);
          if (idx >= 0) {
            setCurrentIdx(idx);
            setViewMode('book');
            playChime?.();
          }
        }}
        playChime={playChime}
      />
    </div>
  );
};
