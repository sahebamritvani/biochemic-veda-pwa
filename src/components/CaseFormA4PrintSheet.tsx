import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Printer, X, FileText, FilePlus2 } from 'lucide-react';
import { BiochemicCaseRecord, Language } from '../types';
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
  formatClinicalTextForLang,
  formatGenderForLang,
  formatPatientNameForLang,
  formatSaltLabel,
  formatThirstTypeForLang,
} from '../utils/caseRecordFormatting';

interface CaseFormA4PrintSheetProps {
  mode: 'filled' | 'blank';
  record: BiochemicCaseRecord;
  lang: Language;
  onClose: () => void;
  onSwitchMode: (mode: 'filled' | 'blank') => void;
}

export const CaseFormA4PrintSheet: React.FC<CaseFormA4PrintSheetProps> = ({
  mode,
  record,
  lang,
  onClose,
  onSwitchMode,
}) => {
  const isBlank = mode === 'blank';
  const tissueSalts = getMergedTissueSalts();
  const matchedSalts = isBlank ? [] : analyzeCaseIndicators(record);

  useEffect(() => {
    document.body.classList.add('case-form-printing');
    return () => {
      document.body.classList.remove('case-form-printing');
    };
  }, []);

  const labels = {
    en: {
      sheetTitle: 'BIOCHEMIC VEDA — BIOCHEMIC CASE RECORD FORM',
      sheetSub: 'Dr. W. H. Schüssler 12 Cellular Tissue Salts Documentation Sheet',
      sacredLine: 'Satyanaam · Satguru · Saheb Bandagi',
      filledBadge: 'Filled Case Record (A4)',
      blankBadge: 'Blank Printable Form (A4)',
      printBtn: 'Print / Save A4 PDF',
      switchBlank: 'Switch to Blank Form',
      switchFilled: 'Switch to Filled Form',
      close: 'Close',
      sec1: '1. Patient Demographics',
      date: 'Date',
      caseNo: 'Case / Reg. No.',
      name: 'Patient Full Name',
      ageSex: 'Age / Sex',
      marital: 'Marital Status',
      occupation: 'Occupation',
      addressPhone: 'Address & Phone',
      sec2: '2. Chief Complaints Table',
      colLoc: 'Location & Affected Tissue',
      colSens: 'Sensation / Character',
      colDur: 'Duration',
      colMod: 'Modalities (< Aggr. / > Amel.)',
      colConc: 'Concomitants',
      sec3: '3. History of Present Illness, Past History & Family History',
      onset: 'Onset & Course',
      past: 'Past Illnesses / Surgeries / Trauma',
      meds: 'Previous / Current Medications',
      family: 'Family Chronic Tendencies',
      sec4: '4. Biochemic Constitutional & Tissue Indicators',
      tongueCoat: 'Tongue Color & Coating',
      tongueMoist: 'Tongue Moisture',
      discType: 'Discharge Type',
      discApp: 'Discharge Appearance',
      faceComp: 'Facial Complexion',
      skinTex: 'Skin Texture',
      thermal: 'Thermal Reaction',
      aggr: 'Aggravation (<)',
      amel: 'Amelioration (>)',
      sec5: '5. Physical Generals',
      appetite: 'Appetite & Cravings',
      aversions: 'Aversions',
      thirst: 'Thirst',
      stoolUrine: 'Stool & Urine',
      sleepDreams: 'Sleep & Dreams',
      menstrual: 'Menstrual / Obstetric History',
      sec6: '6. Mental & Nervous State',
      temperament: 'Temperament',
      mentalNotes: 'Brain-fag / Exhaustion Notes',
      sec7: '7. Clinical Examination & Vitals',
      bp: 'BP (mmHg)',
      pulse: 'Pulse (/min)',
      temp: 'Temp (°F)',
      weight: 'Weight (kg)',
      systemic: 'Systemic Examination',
      sec8: '8. Biochemic Analysis & Regimen Summary',
      matchedSalts: 'Suggested Tissue Salt Indicators (from Sec. 4 & 6)',
      potencyNotes: 'Potency / Bio-Combination Regimen Notes',
      dietAdvice: 'Diet & Lifestyle Regimen Advice',
      signature: 'Practitioner / Caregiver Signature',
      footerDate: 'Document Generated Date & Stamp',
    },
    hi: {
      sheetTitle: 'बायोकेमिक वेद — बायोकेमिक रोगी केस प्रपत्र',
      sheetSub: 'डॉ. शुस्लर १२ ऊतक लवण प्रलेखन पत्रक (A4)',
      sacredLine: 'सत्यनाम · सतगुरु · साहेब बंदगी',
      filledBadge: 'भरा हुआ केस प्रपत्र (A4)',
      blankBadge: 'खाली प्रिंट करने योग्य फॉर्म (A4)',
      printBtn: 'प्रिंट / A4 PDF सेव करें',
      switchBlank: 'खाली फॉर्म देखें',
      switchFilled: 'भरा हुआ फॉर्म देखें',
      close: 'बंद करें',
      sec1: '१. रोगी का परिचय',
      date: 'दिनांक',
      caseNo: 'केस / पंजीकरण सं.',
      name: 'रोगी का पूरा नाम',
      ageSex: 'आयु / लिंग',
      marital: 'वैवाहिक स्थिति',
      occupation: 'व्यवसाय',
      addressPhone: 'पता और फ़ोन नं.',
      sec2: '२. मुख्य शिकायतें',
      colLoc: 'स्थान व प्रभावित ऊतक',
      colSens: 'अनुभूति / लक्षण प्रकृति',
      colDur: 'अवधि',
      colMod: 'वृद्धि (<) व राहत (>)',
      colConc: 'सहवर्ती लक्षण',
      sec3: '३. रोग का इतिहास, पूर्व व पारिवारिक इतिहास',
      onset: 'रोग आरंभ व प्रगति',
      past: 'पूर्व रोग / सर्जरी / चोट',
      meds: 'पूर्व / वर्तमान औषधियां',
      family: 'पारिवारिक दीर्घकालिक प्रवृत्तियां',
      sec4: '४. बायोकेमिक संवैधानिक एवं ऊतक संकेतक',
      tongueCoat: 'जीभ का रंग व परत',
      tongueMoist: 'जीभ की नमी',
      discType: 'स्राव का प्रकार',
      discApp: 'स्राव का स्वरूप',
      faceComp: 'मुखाकृति व रंगत',
      skinTex: 'त्वचा की बनावट',
      thermal: 'तापीय प्रतिक्रिया',
      aggr: 'रोग वृद्धि (<)',
      amel: 'रोग राहत (>)',
      sec5: '५. शारीरिक सामान्य लक्षण',
      appetite: 'भूख व विशेष इच्छाएं',
      aversions: 'अरुचि / नापसंद',
      thirst: 'प्यास',
      stoolUrine: 'मल व मूत्र',
      sleepDreams: 'नींद व स्वप्न',
      menstrual: 'मासिक धर्म / प्रसूति इतिहास',
      sec6: '६. मानसिक एवं स्नायु स्थिति',
      temperament: 'स्वभाव',
      mentalNotes: 'मानसिक थकान टिप्पणी',
      sec7: '७. क्लिनिकल परीक्षण एवं वाइटल्स',
      bp: 'रक्तचाप (mmHg)',
      pulse: 'नाड़ी (/min)',
      temp: 'तापमान (°F)',
      weight: 'वजन (kg)',
      systemic: 'प्रणालीगत परीक्षण',
      sec8: '८. बायोकेमिक विश्लेषण एवं उपचार सारांश',
      matchedSalts: 'संभावित ऊतक लवण संकेतक (खंड ४ व ६ से)',
      potencyNotes: 'पोटेंसी / बायो-कॉम्बिनेशन टिप्पणी',
      dietAdvice: 'आहार एवं जीवनशैली परामर्श',
      signature: 'चिकित्सक / देखभालकर्ता हस्ताक्षर',
      footerDate: 'दिनांक व मुहर',
    },
    pa: {
      sheetTitle: 'ਬਾਇਓਕੈਮਿਕ ਵੇਦ — ਬਾਇਓਕੈਮਿਕ ਕੇਸ ਰਿਕਾਰਡ ਫਾਰਮ',
      sheetSub: 'ਡਾ. ਸ਼ੂਸਲਰ ੧੨ ਟਿਸ਼ੂ ਲੂਣ ਦਸਤਾਵੇਜ਼ ਪੱਤਰ (A4)',
      sacredLine: 'ਸਤਯਨਾਮ · ਸਤਗੁਰੂ · ਸਾਹੇਬ ਬੰਦਗੀ',
      filledBadge: 'ਭਰਿਆ ਕੇਸ ਰਿਕਾਰਡ (A4)',
      blankBadge: 'ਖਾਲੀ ਪ੍ਰਿੰਟ ਫਾਰਮ (A4)',
      printBtn: 'ਪ੍ਰਿੰਟ / A4 PDF ਸੇਵ ਕਰੋ',
      switchBlank: 'ਖਾਲੀ ਫਾਰਮ ਦੇਖੋ',
      switchFilled: 'ਭਰਿਆ ਫਾਰਮ ਦੇਖੋ',
      close: 'ਬੰਦ ਕਰੋ',
      sec1: '੧. ਮਰੀਜ਼ ਦੀ ਜਾਣਕਾਰੀ',
      date: 'ਮਿਤੀ',
      caseNo: 'ਕੇਸ / ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਨੰ.',
      name: 'ਮਰੀਜ਼ ਦਾ ਪੂਰਾ ਨਾਮ',
      ageSex: 'ਉਮਰ / ਲਿੰਗ',
      marital: 'ਵਿਆਹੁਤਾ ਸਥਿਤੀ',
      occupation: 'ਕਿੱਤਾ',
      addressPhone: 'ਪਤਾ ਅਤੇ ਫ਼ੋਨ ਨੰ.',
      sec2: '੨. ਮੁੱਖ ਤਕਲੀਫ਼ਾਂ ਦੀ ਸਾਰਣੀ',
      colLoc: 'ਥਾਂ ਤੇ ਪ੍ਰਭਾਵਿਤ ਟਿਸ਼ੂ',
      colSens: 'ਅਹਿਸਾਸ / ਲੱਛਣ',
      colDur: 'ਸਮਾਂ ਮਿਆਦ',
      colMod: 'ਵਾਧਾ (<) ਤੇ ਰਾਹਤ (>)',
      colConc: 'ਨਾਲ ਦੇ ਲੱਛਣ',
      sec3: '੩. ਮੌਜੂਦਾ, ਪਿਛਲਾ ਅਤੇ ਪਰਿਵਾਰਕ ਇਤਿਹਾਸ',
      onset: 'ਸ਼ੁਰੂਆਤ ਤੇ ਪ੍ਰਕਿਰਿਆ',
      past: 'ਪੁਰਾਣੀਆਂ ਬਿਮਾਰੀਆਂ / ਸਰਜਰੀ / ਸੱਟ',
      meds: 'ਪੁਰਾਣੀਆਂ / ਮੌਜੂਦਾ ਦਵਾਈਆਂ',
      family: 'ਪਰਿਵਾਰਕ ਪੁਰਾਣੀਆਂ ਪ੍ਰਵਿਰਤੀਆਂ',
      sec4: '੪. ਬਾਇਓਕੈਮਿਕ ਸੰਵਿਧਾਨਕ ਅਤੇ ਟਿਸ਼ੂ ਸੰਕੇਤ',
      tongueCoat: 'ਜੀਭ ਦਾ ਰੰਗ ਤੇ ਤਹਿ',
      tongueMoist: 'ਜੀਭ ਦੀ ਨਮੀ',
      discType: 'ਰਿਸਾਅ ਦੀ ਕਿਸਮ',
      discApp: 'ਰਿਸਾਅ ਦਾ ਸਰੂਪ',
      faceComp: 'ਚਿਹਰੇ ਦਾ ਰੰਗ',
      skinTex: 'ਚਮੜੀ ਦੀ ਬਣਤਰ',
      thermal: 'ਤਾਪਮਾਨ ਪ੍ਰਤੀਕਿਰਿਆ',
      aggr: 'ਵਾਧਾ (<)',
      amel: 'ਰਾਹਤ (>)',
      sec5: '੫. ਸਰੀਰਕ ਆਮ ਲੱਛਣ',
      appetite: 'ਭੁੱਖ ਤੇ ਖਾਣ ਦੀ ਇੱਛਾ',
      aversions: 'ਨਾਪਸੰਦ',
      thirst: 'ਪਿਆਸ',
      stoolUrine: 'ਮਲ ਅਤੇ ਪਿਸ਼ਾਬ',
      sleepDreams: 'ਨੀਂਦ ਤੇ ਸੁਪਨੇ',
      menstrual: 'ਮਾਹਵਾਰੀ / ਪ੍ਰਸੂਤੀ ਇਤਿਹਾਸ',
      sec6: '੬. ਮਾਨਸਿਕ ਅਤੇ ਨਸਾਂ ਦੀ ਸਥਿਤੀ',
      temperament: 'ਸੁਭਾਅ',
      mentalNotes: 'ਦਿਮਾਗੀ ਥਕਾਵਟ ਨੋਟਸ',
      sec7: '੭. ਕਲੀਨਿਕਲ ਜਾਂਚ ਅਤੇ ਵਾਈਟਲਜ਼',
      bp: 'ਬੀ.ਪੀ. (mmHg)',
      pulse: 'ਨਬਜ਼ (/min)',
      temp: 'ਤਾਪਮਾਨ (°F)',
      weight: 'ਭਾਰ (kg)',
      systemic: 'ਸਿਸਟਮਿਕ ਜਾਂਚ',
      sec8: '੮. ਬਾਇਓਕੈਮਿਕ ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਸਲਾਹ',
      matchedSalts: 'ਸੁਝਾਏ ਟਿਸ਼ੂ ਲੂਣ (ਭਾਗ ੪ ਤੇ ੬ ਤੋਂ)',
      potencyNotes: 'ਪੋਟੈਂਸੀ / ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ ਨੋਟਸ',
      dietAdvice: 'ਖੁਰਾਕ ਤੇ ਜੀਵਨਸ਼ੈਲੀ ਸਲਾਹ',
      signature: 'ਪ੍ਰੈਕਟੀਸ਼ਨਰ / ਦੇਖਭਾਲਕਰਤਾ ਦੇ ਦਸਤਖਤ',
      footerDate: 'ਮਿਤੀ ਤੇ ਮੋਹਰ',
    },
  }[lang];

  const renderCheckList = (options: CaseIndicatorOption[], selected: string[]) => (
    <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] leading-snug text-stone-800">
      {options.map((opt) => {
        const checked = !isBlank && selected.includes(opt.id);
        return (
          <span key={opt.id} className="inline-flex items-center gap-1">
            <span className="font-mono text-[11px]">{checked ? '☑' : '☐'}</span>
            <span className={checked ? 'font-bold text-black underline' : ''}>{opt.label[lang]}</span>
          </span>
        );
      })}
    </div>
  );

  const complaintRows = isBlank
    ? Array.from({ length: 4 }, (_, i) => ({
        id: `blank_${i}`,
        locationTissue: '',
        sensationCharacter: '',
        duration: '',
        modalities: '',
        concomitants: '',
      }))
    : Array.isArray(record.complaints) && record.complaints.length > 0
    ? record.complaints
    : [
        {
          id: 'empty_1',
          locationTissue: '—',
          sensationCharacter: '—',
          duration: '—',
          modalities: '—',
          concomitants: '—',
        },
      ];

  const blankLine = (text?: string) => (isBlank || !text?.trim() ? '\u00A0' : text);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div className="a4-print-portal fixed inset-0 z-[130] bg-black/75 backdrop-blur-xs flex flex-col items-center overflow-y-auto p-3 sm:p-6">
      {/* Top Action Bar (hidden during print) */}
      <div className="no-print sticky top-0 z-10 w-full max-w-[210mm] mb-3 p-2.5 rounded-2xl bg-white border border-stone-300 shadow-lg flex flex-wrap items-center justify-between gap-2 text-stone-900">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300">
            {isBlank ? labels.blankBadge : labels.filledBadge}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onSwitchMode(isBlank ? 'filled' : 'blank')}
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-stone-100 hover:bg-stone-200 border border-stone-300 flex items-center gap-1.5 cursor-pointer"
          >
            {isBlank ? <FileText className="w-3.5 h-3.5" /> : <FilePlus2 className="w-3.5 h-3.5" />}
            <span>{isBlank ? labels.switchFilled : labels.switchBlank}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-1.5 rounded-xl text-xs font-bold bg-teal-800 hover:bg-teal-900 text-white flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{labels.printBtn}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-stone-200 hover:bg-stone-300 text-stone-800 flex items-center gap-1 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>{labels.close}</span>
          </button>
        </div>
      </div>

      {/* Printable A4 Sheet */}
      <div className="a4-sheet w-full max-w-[210mm] bg-white text-stone-900 p-5 sm:p-7 rounded-lg shadow-2xl border border-stone-300 space-y-3 text-[11px] leading-snug">
        {/* Sheet Header */}
        <div className="border-b-2 border-teal-900 pb-2.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/images/biochemic-lotus-mortar-3d.png"
              alt="Biochemic Veda"
              className="w-14 h-14 object-contain shrink-0"
            />
            <div className="min-w-0">
              <p className="text-[9px] font-bold tracking-wider text-amber-800 uppercase">
                {labels.sacredLine}
              </p>
              <h1 className="text-base sm:text-lg font-serif font-black text-teal-950 tracking-wide">
                {labels.sheetTitle}
              </h1>
              <p className="text-[10px] text-stone-600">{labels.sheetSub}</p>
            </div>
          </div>
          <div className="text-right text-[10px] font-mono space-y-0.5 shrink-0 min-w-36">
            <div>
              <span className="font-bold">{labels.date}: </span>
              <span className="inline-block min-w-20 border-b border-stone-400">
                {blankLine(record.date)}
              </span>
            </div>
            <div>
              <span className="font-bold">{labels.caseNo}: </span>
              <span className="inline-block min-w-20 border-b border-stone-400">
                {blankLine(record.caseRegNo)}
              </span>
            </div>
          </div>
        </div>

        {/* Section 1: Demographics */}
        <div className="a4-avoid-break border border-stone-300 rounded p-2 space-y-1.5">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-teal-950 border-b border-stone-200 pb-0.5">
            {labels.sec1}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10.5px]">
            <div className="col-span-2">
              <span className="font-bold text-stone-600">{labels.name}: </span>
              <span className="inline-block w-full border-b border-dotted border-stone-500 min-h-4 font-semibold">
                {isBlank ? '\u00A0' : record.patientName?.trim() ? formatPatientNameForLang(record.patientName, lang) : '\u00A0'}
              </span>
            </div>
            <div>
              <span className="font-bold text-stone-600">{labels.ageSex}: </span>
              <span className="inline-block w-full border-b border-dotted border-stone-500 min-h-4">
                {isBlank
                  ? '\u00A0'
                  : `${record.age?.trim() || '—'} / ${record.sex?.trim() ? formatGenderForLang(record.sex, lang) : '—'}`}
              </span>
            </div>
            <div>
              <span className="font-bold text-stone-600">{labels.marital}: </span>
              <span className="inline-block w-full border-b border-dotted border-stone-500 min-h-4">
                {blankLine(record.maritalStatus)}
              </span>
            </div>
            <div>
              <span className="font-bold text-stone-600">{labels.occupation}: </span>
              <span className="inline-block w-full border-b border-dotted border-stone-500 min-h-4">
                {blankLine(record.occupation)}
              </span>
            </div>
            <div className="col-span-1 sm:col-span-3">
              <span className="font-bold text-stone-600">{labels.addressPhone}: </span>
              <span className="inline-block w-full border-b border-dotted border-stone-500 min-h-4">
                {blankLine(record.addressPhone)}
              </span>
            </div>
          </div>
        </div>

        {/* Section 2: Chief Complaints Table */}
        <div className="a4-avoid-break border border-stone-300 rounded p-2 space-y-1.5">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-teal-950 border-b border-stone-200 pb-0.5">
            {labels.sec2}
          </h2>
          <table className="w-full border-collapse text-[10px]">
            <thead>
              <tr className="bg-stone-100 text-stone-800">
                <th className="border border-stone-300 px-1.5 py-1 text-left w-[20%]">{labels.colLoc}</th>
                <th className="border border-stone-300 px-1.5 py-1 text-left w-[24%]">{labels.colSens}</th>
                <th className="border border-stone-300 px-1.5 py-1 text-left w-[12%]">{labels.colDur}</th>
                <th className="border border-stone-300 px-1.5 py-1 text-left w-[24%]">{labels.colMod}</th>
                <th className="border border-stone-300 px-1.5 py-1 text-left w-[20%]">{labels.colConc}</th>
              </tr>
            </thead>
            <tbody>
              {complaintRows.map((row) => (
                <tr key={row.id}>
                  <td className="border border-stone-300 px-1.5 py-1.5 min-h-6 align-top">
                    {isBlank ? '\u00A0' : row.locationTissue || '—'}
                  </td>
                  <td className="border border-stone-300 px-1.5 py-1.5 align-top">
                    {isBlank ? '\u00A0' : row.sensationCharacter || '—'}
                  </td>
                  <td className="border border-stone-300 px-1.5 py-1.5 align-top">
                    {isBlank ? '\u00A0' : row.duration || '—'}
                  </td>
                  <td className="border border-stone-300 px-1.5 py-1.5 align-top">
                    {isBlank ? '\u00A0' : row.modalities || '—'}
                  </td>
                  <td className="border border-stone-300 px-1.5 py-1.5 align-top">
                    {isBlank ? '\u00A0' : row.concomitants || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Section 3: History */}
        <div className="a4-avoid-break border border-stone-300 rounded p-2 space-y-1">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-teal-950 border-b border-stone-200 pb-0.5">
            {labels.sec3}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-[10px]">
            <div>
              <span className="font-bold text-stone-700">{labels.onset}: </span>
              <p className="border-b border-dotted border-stone-400 min-h-5">
                {blankLine(record.onsetAndCourse)}
              </p>
            </div>
            <div>
              <span className="font-bold text-stone-700">{labels.past}: </span>
              <p className="border-b border-dotted border-stone-400 min-h-5">
                {blankLine(record.pastHistory)}
              </p>
            </div>
            <div>
              <span className="font-bold text-stone-700">{labels.meds}: </span>
              <p className="border-b border-dotted border-stone-400 min-h-5">
                {blankLine(record.currentMedications)}
              </p>
            </div>
            <div>
              <span className="font-bold text-stone-700">{labels.family}: </span>
              <p className="border-b border-dotted border-stone-400 min-h-5">
                {blankLine(record.familyHistory)}
              </p>
            </div>
          </div>
        </div>

        {/* Section 4: Biochemic Constitutional & Tissue Indicators */}
        <div className="a4-avoid-break border border-stone-300 rounded p-2 space-y-1.5">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-teal-950 border-b border-stone-200 pb-0.5">
            {labels.sec4}
          </h2>
          <div className="space-y-1 text-[10px]">
            <div>
              <span className="font-bold text-stone-700">{labels.tongueCoat}: </span>
              {renderCheckList(TONGUE_COATING_OPTIONS, record.tongueCoating)}
            </div>
            <div>
              <span className="font-bold text-stone-700">{labels.tongueMoist}: </span>
              {renderCheckList(TONGUE_MOISTURE_OPTIONS, record.tongueMoisture)}
            </div>
            <div>
              <span className="font-bold text-stone-700">{labels.discType}: </span>
              {renderCheckList(DISCHARGE_TYPE_OPTIONS, record.dischargeType)}
            </div>
            <div>
              <span className="font-bold text-stone-700">{labels.discApp}: </span>
              {renderCheckList(DISCHARGE_APPEARANCE_OPTIONS, record.dischargeAppearance)}
            </div>
            <div>
              <span className="font-bold text-stone-700">{labels.faceComp}: </span>
              {renderCheckList(FACIAL_COMPLEXION_OPTIONS, record.facialComplexion)}
            </div>
            <div>
              <span className="font-bold text-stone-700">{labels.skinTex}: </span>
              {renderCheckList(SKIN_TEXTURE_OPTIONS, record.skinTexture)}
            </div>
            <div>
              <span className="font-bold text-stone-700">{labels.thermal}: </span>
              {renderCheckList(THERMAL_REACTION_OPTIONS, record.thermalReaction)}
            </div>
            <div>
              <span className="font-bold text-stone-700">{labels.aggr}: </span>
              {renderCheckList(AGGRAVATION_OPTIONS, record.aggravations)}
            </div>
            <div>
              <span className="font-bold text-stone-700">{labels.amel}: </span>
              {renderCheckList(AMELIORATION_OPTIONS, record.ameliorations)}
            </div>
          </div>
        </div>

        {/* Section 5 & 6 */}
        <div className="a4-avoid-break grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div className="border border-stone-300 rounded p-2 space-y-1 text-[10px]">
            <h2 className="text-[11px] font-bold uppercase tracking-wider text-teal-950 border-b border-stone-200 pb-0.5">
              {labels.sec5}
            </h2>
            <div>
              <span className="font-bold text-stone-700">{labels.appetite}: </span>
              <span className="border-b border-dotted border-stone-400 inline-block w-full min-h-4">
                {blankLine(record.appetiteCravings)}
              </span>
            </div>
            <div>
              <span className="font-bold text-stone-700">{labels.aversions}: </span>
              <span className="border-b border-dotted border-stone-400 inline-block w-full min-h-4">
                {blankLine(record.aversions)}
              </span>
            </div>
            <div>
              <span className="font-bold text-stone-700">{labels.thirst}: </span>
              <span className="border-b border-dotted border-stone-400 inline-block w-full min-h-4">
                {isBlank
                  ? lang === 'hi'
                    ? '☐ प्यास रहित   ☐ अत्यधिक ठंडा   ☐ गुनगुना'
                    : lang === 'pa'
                    ? '☐ ਬਿਨਾਂ ਪਿਆਸ   ☐ ਬਹੁਤ ਠੰਢਾ   ☐ ਕੋਸਾ'
                    : '☐ Thirstless   ☐ Excessive Cold   ☐ Warm'
                  : [formatThirstTypeForLang(record.thirstType, lang), record.thirstNotes]
                      .filter(Boolean)
                      .join(' — ') || '—'}
              </span>
            </div>
            <div>
              <span className="font-bold text-stone-700">{labels.stoolUrine}: </span>
              <span className="border-b border-dotted border-stone-400 inline-block w-full min-h-4">
                {blankLine(record.stoolUrine)}
              </span>
            </div>
            <div>
              <span className="font-bold text-stone-700">{labels.sleepDreams}: </span>
              <span className="border-b border-dotted border-stone-400 inline-block w-full min-h-4">
                {blankLine(record.sleepDreams)}
              </span>
            </div>
            <div>
              <span className="font-bold text-stone-700">{labels.menstrual}: </span>
              <span className="border-b border-dotted border-stone-400 inline-block w-full min-h-4">
                {blankLine(record.menstrualObstetric)}
              </span>
            </div>
          </div>

          <div className="border border-stone-300 rounded p-2 space-y-1.5 text-[10px]">
            <h2 className="text-[11px] font-bold uppercase tracking-wider text-teal-950 border-b border-stone-200 pb-0.5">
              {labels.sec6}
            </h2>
            <div>
              <span className="font-bold text-stone-700 block mb-0.5">{labels.temperament}:</span>
              {renderCheckList(TEMPERAMENT_OPTIONS, record.temperaments)}
            </div>
            <div>
              <span className="font-bold text-stone-700">{labels.mentalNotes}: </span>
              <p className="border-b border-dotted border-stone-400 min-h-12 mt-0.5">
                {blankLine(record.mentalNotes)}
              </p>
            </div>
          </div>
        </div>

        {/* Section 7: Clinical Exam & Vitals */}
        <div className="a4-avoid-break border border-stone-300 rounded p-2 space-y-1.5 text-[10px]">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-teal-950 border-b border-stone-200 pb-0.5">
            {labels.sec7}
          </h2>
          <div className="grid grid-cols-4 gap-2">
            <div className="border border-stone-300 rounded px-2 py-1">
              <span className="font-bold text-stone-600 block text-[9px]">{labels.bp}</span>
              <span className="font-mono font-semibold">{isBlank ? '\u00A0' : record.bp || '—'}</span>
            </div>
            <div className="border border-stone-300 rounded px-2 py-1">
              <span className="font-bold text-stone-600 block text-[9px]">{labels.pulse}</span>
              <span className="font-mono font-semibold">{isBlank ? '\u00A0' : record.pulse || '—'}</span>
            </div>
            <div className="border border-stone-300 rounded px-2 py-1">
              <span className="font-bold text-stone-600 block text-[9px]">{labels.temp}</span>
              <span className="font-mono font-semibold">{isBlank ? '\u00A0' : record.temp || '—'}</span>
            </div>
            <div className="border border-stone-300 rounded px-2 py-1">
              <span className="font-bold text-stone-600 block text-[9px]">{labels.weight}</span>
              <span className="font-mono font-semibold">{isBlank ? '\u00A0' : record.weight || '—'}</span>
            </div>
          </div>
          <div>
            <span className="font-bold text-stone-700">{labels.systemic}: </span>
            <p className="border-b border-dotted border-stone-400 min-h-6">
              {blankLine(record.systemicExam)}
            </p>
          </div>
        </div>

        {/* Section 8: Biochemic Analysis & Regimen Summary */}
        <div className="a4-avoid-break border border-stone-300 rounded p-2 space-y-1.5 text-[10px]">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-teal-950 border-b border-stone-200 pb-0.5">
            {labels.sec8}
          </h2>
          <div>
            <span className="font-bold text-stone-700">{labels.matchedSalts}: </span>
            {isBlank ? (
              <p className="border-b border-dotted border-stone-400 min-h-5">{'\u00A0'}</p>
            ) : matchedSalts.length > 0 ? (
              <div className="flex flex-wrap gap-1.5 mt-0.5">
                {matchedSalts.slice(0, 6).map((m) => {
                  const s = tissueSalts.find((salt) => salt.id === m.saltId);
                  if (!s) return null;
                  return (
                    <span
                      key={m.saltId}
                      className="px-1.5 py-0.5 rounded border border-teal-800/40 bg-teal-50 font-semibold text-teal-950"
                    >
                      #{s.number} {formatSaltLabel(s.id, lang)} ({m.score})
                    </span>
                  );
                })}
              </div>
            ) : (
              <span>—</span>
            )}
          </div>
          <div>
            <span className="font-bold text-stone-700">{labels.potencyNotes}: </span>
            <p className="border-b border-dotted border-stone-400 min-h-8">
              {blankLine(formatClinicalTextForLang(record.potencyBioCombNotes, lang))}
            </p>
          </div>
          <div>
            <span className="font-bold text-stone-700">{labels.dietAdvice}: </span>
            <p className="border-b border-dotted border-stone-400 min-h-8">
              {blankLine(formatClinicalTextForLang(record.dietRegimenAdvice, lang))}
            </p>
          </div>
        </div>

        {/* Medical Safety Disclaimer */}
        <div className="a4-avoid-break p-2 rounded border border-amber-700/50 bg-amber-50/70 text-[9px] text-stone-800 leading-relaxed">
          {CASE_FORM_SAFETY_DISCLAIMER[lang]}
        </div>

        {/* Signature Row */}
        <div className="a4-avoid-break pt-5 flex items-end justify-between text-[10px] text-stone-700">
          <div className="border-t border-stone-500 pt-1 min-w-44 text-center">
            {labels.footerDate}
          </div>
          <div className="border-t border-stone-500 pt-1 min-w-48 text-center font-semibold">
            {labels.signature}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
