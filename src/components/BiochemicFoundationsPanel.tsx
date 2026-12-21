import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FlaskConical,
  HelpCircle,
  History,
  Layers,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { Language } from '../types';
import {
  BIOCHEMIC_HISTORY,
  CAREY_SPECTRUM_GUIDE,
  CHEMICAL_GROUPS,
  NEW_ERA_COMBINATIONS,
  TRITURATION_AND_DOSING,
  VERIFIED_QUIZ_QUESTIONS,
  VERIFIED_SOURCE_AUDIT,
} from '../data/biochemicFoundationsData';
import { isTtsSupported, speakText, stopTts } from '../utils/speechTts';

interface BiochemicFoundationsPanelProps {
  lang: Language;
  onJumpToSalt: (id: string) => void;
  playChime?: () => void;
}

type SectionKey = 'history' | 'chemistry' | 'combos' | 'spectrum' | 'quiz' | 'audit';

const UI_COPY = {
  eyebrow: {
    en: 'Verified Historical & Foundational Library',
    hi: 'सत्यापित ऐतिहासिक एवं आधारभूत ज्ञानकोश',
    pa: 'ਤਸਦੀਕਸ਼ੁਦਾ ਇਤਿਹਾਸਕ ਅਤੇ ਬੁਨਿਆਦੀ ਗਿਆਨਕੋਸ਼',
  },
  title: {
    en: 'Origin, Science, Combinations A–S & Verified Quiz',
    hi: 'उत्पत्ति, विज्ञान, संयोजन A–S और सत्यापित प्रश्नोत्तरी',
    pa: 'ਉਤਪਤੀ, ਵਿਗਿਆਨ, ਕੰਬੀਨੇਸ਼ਨ A–S ਅਤੇ ਤਸਦੀਕਸ਼ੁਦਾ ਕੁਇਜ਼',
  },
  subtitle: {
    en: '100% offline, cross-verified from public-domain classics & private reference audits — zero raw PDFs exposed.',
    hi: '100% ऑफ़लाइन, पब्लिक-डोमेन क्लासिक्स एवं निजी संदर्भ जाँच से सत्यापित — कोई भी मूल PDF सार्वजनिक नहीं।',
    pa: '100% ਆਫ਼ਲਾਈਨ, ਪਬਲਿਕ-ਡੋਮੇਨ ਕਲਾਸਿਕਸ ਅਤੇ ਨਿੱਜੀ ਹਵਾਲਿਆਂ ਤੋਂ ਤਸਦੀਕਸ਼ੁਦਾ — ਕੋਈ ਵੀ ਮੂਲ PDF ਜਨਤਕ ਨਹੀਂ।',
  },
  listen: { en: 'Listen', hi: 'सुनें', pa: 'ਸੁਣੋ' },
  stop: { en: 'Stop', hi: 'रोकें', pa: 'ਰੋਕੋ' },
  secHistory: {
    en: 'Origin, Discovery & Timeline (1852–1897)',
    hi: 'उत्पत्ति, खोजकर्ता और समयरेखा (1852–1897)',
    pa: 'ਉਤਪਤੀ, ਖੋਜਕਰਤਾ ਅਤੇ ਸਮਾਂ-ਰੇਖਾ (1852–1897)',
  },
  secChemistry: {
    en: '5 Chemical Groups, Trituration (1X–12X) & Safety',
    hi: '5 रासायनिक समूह, ट्रिट्यूरेशन (1X–12X) और सुरक्षा',
    pa: '5 ਰਸਾਇਣਕ ਸਮੂਹ, ਟ੍ਰਿਟਿਊਰੇਸ਼ਨ (1X–12X) ਅਤੇ ਸੁਰੱਖਿਆ',
  },
  secCombos: {
    en: 'Classical Combinations A–S (Complementing BC 1–28)',
    hi: 'शास्त्रीय संयोजन A–S (BC 1–28 के पूरक)',
    pa: 'ਸ਼ਾਸਤਰੀ ਕੰਬੀਨੇਸ਼ਨ A–S (BC 1–28 ਦੇ ਪੂਰਕ)',
  },
  secSpectrum: {
    en: 'Zodiac Key Themes, Color Spectrum & Esoteric Notes',
    hi: 'राशि मूल वाक्य, रंग-स्पेक्ट्रम व पारंपरिक संदर्भ',
    pa: 'ਰਾਸ਼ੀ ਮੂਲ ਵਾਕ, ਰੰਗ-ਸਪੈਕਟ੍ਰਮ ਅਤੇ ਰਵਾਇਤੀ ਹਵਾਲੇ',
  },
  secQuiz: {
    en: 'Verified 20-Question Practice Quiz',
    hi: 'सत्यापित 20-प्रश्नीय अभ्यास प्रश्नोत्तरी',
    pa: 'ਤਸਦੀਕਸ਼ੁਦਾ 20-ਸਵਾਲਾਂ ਦੀ ਅਭਿਆਸ ਕੁਇਜ਼',
  },
  secAudit: {
    en: 'Private Reference Verification Audit (Zero Raw Files)',
    hi: 'निजी संदर्भ सत्यापन ऑडिट (कोई फ़ाइल सार्वजनिक नहीं)',
    pa: 'ਨਿੱਜੀ ਹਵਾਲਾ ਤਸਦੀਕ ਆਡਿਟ (ਕੋਈ ਫਾਈਲ ਜਨਤਕ ਨਹੀਂ)',
  },
  precursorsHeading: {
    en: 'Scientific Precursors',
    hi: 'वैज्ञानिक पूर्ववर्ती',
    pa: 'ਵਿਗਿਆਨਕ ਪੂਰਵਜ',
  },
  timelineHeading: {
    en: 'Historical Timeline',
    hi: 'ऐतिहासिक समयरेखा',
    pa: 'ਇਤਿਹਾਸਕ ਸਮਾਂ-ਰੇਖਾ',
  },
  classicalRulesHeading: {
    en: 'Classical Dosing, Alternation & External Use',
    hi: 'शास्त्रीय खुराक, अदल-बदल और बाह्य उपयोग',
    pa: 'ਸ਼ਾਸਤਰੀ ਖੁਰਾਕ, ਵਾਰੀ ਅਤੇ ਬਾਹਰੀ ਵਰਤੋਂ',
  },
  combosIntro: {
    en: 'Classical alphabetical combinations A–S (note: letter “O” is traditionally omitted). Tap any salt to open its Pothi folio.',
    hi: 'शास्त्रीय वर्णमाला संयोजन A–S (परंपरागत रूप से “O” अक्षर छोड़ा जाता है)। किसी भी लवण पर टैप कर उसका पोथी पत्र खोलें।',
    pa: 'ਸ਼ਾਸਤਰੀ ਵਰਣਮਾਲਾ ਕੰਬੀਨੇਸ਼ਨ A–S (ਰਵਾਇਤੀ ਤੌਰ ’ਤੇ “O” ਅੱਖਰ ਛੱਡਿਆ ਜਾਂਦਾ ਹੈ)। ਕਿਸੇ ਵੀ ਲੂਣ ’ਤੇ ਟੈਪ ਕਰਕੇ ਉਸਦਾ ਪੋਥੀ ਪੱਤਰ ਖੋਲ੍ਹੋ।',
  },
  spectrumDisclaimer: {
    en: 'Traditional symbolism from Carey & Perry (1932) and esoteric vitamin correspondences — strictly cultural/educational reference, NOT clinical diagnosis or lab replacement.',
    hi: 'कैरी एवं पेरी (1932) का पारंपरिक प्रतीकवाद व ज्योतिषीय विटामिन संदर्भ — केवल सांस्कृतिक/शैक्षिक जानकारी, नैदानिक जाँच या लैब रिपोर्ट का विकल्प नहीं।',
    pa: 'ਕੈਰੀ ਅਤੇ ਪੈਰੀ (1932) ਦਾ ਰਵਾਇਤੀ ਪ੍ਰਤੀਕਵਾਦ ਅਤੇ ਜੋਤਿਸ਼ ਵਿਟਾਮਿਨ ਹਵਾਲਾ — ਸਿਰਫ਼ ਸੱਭਿਆਚਾਰਕ/ਵਿਦਿਅਕ ਜਾਣਕਾਰੀ, ਨੈਦਾਨਿਕ ਜਾਂਚ ਜਾਂ ਲੈਬ ਰਿਪੋਰਟ ਦਾ ਬਦਲ ਨਹੀਂ।',
  },
  quizIntro: {
    en: 'Replaces a rejected corrupted booklet whose answer key cycled salts mechanically. Every question and answer below is cross-verified against Dr. Schüssler’s Materia Medica.',
    hi: 'दोषपूर्ण उत्तर-कुंजी वाली अस्वीकृत पुस्तिका के स्थान पर यह 100% सत्यापित त्रिभाषी प्रश्नोत्तरी जोड़ी गई है।',
    pa: 'ਗ਼ਲਤ ਉੱਤਰ-ਕੁੰਜੀ ਵਾਲੀ ਰੱਦ ਕਿਤਾਬਚੀ ਦੀ ਬਜਾਏ ਇਹ 100% ਤਸਦੀਕਸ਼ੁਦਾ ਤ੍ਰੈ-ਭਾਸ਼ੀ ਕੁਇਜ਼ ਸ਼ਾਮਲ ਕੀਤੀ ਗਈ ਹੈ।',
  },
  score: { en: 'Score', hi: 'स्कोर', pa: 'ਸਕੋਰ' },
  answered: { en: 'Answered', hi: 'उत्तर दिए', pa: 'ਜਵਾਬ ਦਿੱਤੇ' },
  resetQuiz: { en: 'Reset Quiz', hi: 'रीसेट करें', pa: 'ਰੀਸੈੱਟ ਕਰੋ' },
  auditIntro: {
    en: 'All private reference files were reviewed offline for authenticity, deduplicated, and removed from the public application bundle. Zero PDFs or raw charts are bundled or downloadable.',
    hi: 'सभी निजी संदर्भ फ़ाइलों की प्रामाणिकता ऑफ़लाइन जाँची गई, दोहराव हटाया गया और सार्वजनिक बंडल से हटा दिया गया। कोई भी PDF या मूल चार्ट शामिल या डाउनलोड योग्य नहीं है।',
    pa: 'ਸਾਰੀਆਂ ਨਿੱਜੀ ਹਵਾਲਾ ਫਾਈਲਾਂ ਦੀ ਪ੍ਰਮਾਣਿਕਤਾ ਆਫ਼ਲਾਈਨ ਜਾਂਚੀ ਗਈ, ਦੁਹਰਾਓ ਹਟਾਇਆ ਗਿਆ ਅਤੇ ਜਨਤਕ ਬੰਡਲ ਵਿੱਚੋਂ ਹਟਾ ਦਿੱਤਾ ਗਿਆ। ਕੋਈ ਵੀ PDF ਜਾਂ ਮੂਲ ਚਾਰਟ ਸ਼ਾਮਲ ਨਹੀਂ ਹੈ।',
  },
  extractedLabel: { en: 'Integrated', hi: 'शामिल', pa: 'ਸ਼ਾਮਲ' },
  excludedLabel: { en: 'Excluded / Corrected', hi: 'हटाया / सुधारा', pa: 'ਹਟਾਇਆ / ਸੁਧਾਰਿਆ' },
};

export const BiochemicFoundationsPanel: React.FC<BiochemicFoundationsPanelProps> = ({
  lang,
  onJumpToSalt,
  playChime,
}) => {
  const [openSection, setOpenSection] = useState<SectionKey | null>('history');
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});

  const toggleSection = (key: SectionKey) => {
    playChime?.();
    setOpenSection((prev) => (prev === key ? null : key));
  };

  const handleSpeak = (id: string, text: string) => {
    if (!isTtsSupported()) return;
    if (speakingId === id) {
      stopTts();
      setSpeakingId(null);
      return;
    }
    setSpeakingId(id);
    speakText(text, lang, {
      onEnd: () => setSpeakingId(null),
      onError: () => setSpeakingId(null),
    });
  };

  const answeredCount = Object.keys(quizAnswers).length;
  const correctCount = VERIFIED_QUIZ_QUESTIONS.reduce(
    (sum, q) => sum + (quizAnswers[q.id] === q.correctOptionId ? 1 : 0),
    0,
  );

  const renderHeader = (
    key: SectionKey,
    icon: React.ReactNode,
    title: string,
    badgeText?: string,
  ) => {
    const isOpen = openSection === key;
    return (
      <button
        type="button"
        onClick={() => toggleSection(key)}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors rounded-xl"
        style={{
          backgroundColor: isOpen ? 'var(--bg-card-sub)' : 'transparent',
          color: 'var(--text-main)',
        }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="shrink-0 w-9 h-9 rounded-lg flex items-center justify-center"
            style={{
              backgroundColor: 'rgba(197, 137, 46, 0.14)',
              color: '#b47b21',
            }}
          >
            {icon}
          </span>
          <div className="min-w-0">
            <div className="font-semibold text-sm sm:text-base leading-snug">{title}</div>
            {badgeText && (
              <div className="text-[11px] font-medium mt-0.5" style={{ color: 'var(--text-muted)' }}>
                {badgeText}
              </div>
            )}
          </div>
        </div>
        <span className="shrink-0" style={{ color: 'var(--text-muted)' }}>
          {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </span>
      </button>
    );
  };

  return (
    <section
      className="mt-8 rounded-2xl border p-4 sm:p-6 shadow-sm"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-color)',
        color: 'var(--text-main)',
      }}
    >
      <div className="mb-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <div
            className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider mb-1.5"
            style={{ color: '#b47b21' }}
          >
            <BookOpen size={13} />
            {UI_COPY.eyebrow[lang]}
          </div>
          <h2 className="text-lg sm:text-2xl font-bold leading-tight">{UI_COPY.title[lang]}</h2>
          <p className="text-xs sm:text-sm mt-1 max-w-3xl" style={{ color: 'var(--text-muted)' }}>
            {UI_COPY.subtitle[lang]}
          </p>
        </div>
        {isTtsSupported() && (
          <button
            type="button"
            onClick={() =>
              handleSpeak(
                'history_summary',
                `${BIOCHEMIC_HISTORY.heading[lang]}. ${BIOCHEMIC_HISTORY.definition[lang]} ${BIOCHEMIC_HISTORY.founder.bio[lang]}`,
              )
            }
            className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors"
            style={{
              backgroundColor: 'var(--bg-card-sub)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-main)',
            }}
          >
            {speakingId === 'history_summary' ? <VolumeX size={14} /> : <Volume2 size={14} />}
            {speakingId === 'history_summary' ? UI_COPY.stop[lang] : UI_COPY.listen[lang]}
          </button>
        )}
      </div>

      <div className="space-y-2.5">
        {/* 1. History & Timeline */}
        <div
          className="rounded-xl border overflow-hidden"
          style={{ borderColor: 'var(--border-color)' }}
        >
          {renderHeader('history', <History size={18} />, UI_COPY.secHistory[lang], 'Dr. W. H. Schüssler · 1821–1898')}
          {openSection === 'history' && (
            <div className="px-4 pb-5 pt-2 space-y-4">
              <p className="text-sm leading-relaxed">{BIOCHEMIC_HISTORY.definition[lang]}</p>

              <div
                className="rounded-xl border p-3.5"
                style={{ backgroundColor: 'var(--bg-card-sub)', borderColor: 'var(--border-color)' }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-bold text-sm sm:text-base">{BIOCHEMIC_HISTORY.founder.name}</h3>
                  <span className="text-xs font-medium" style={{ color: '#b47b21' }}>
                    {BIOCHEMIC_HISTORY.founder.dates}
                  </span>
                </div>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {BIOCHEMIC_HISTORY.founder.birthPlace[lang]}
                </p>
                <p className="text-xs sm:text-sm mt-2 leading-relaxed">
                  {BIOCHEMIC_HISTORY.founder.bio[lang]}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>
                  {UI_COPY.precursorsHeading[lang]}
                </h4>
                <div className="grid gap-2.5 sm:grid-cols-3">
                  {BIOCHEMIC_HISTORY.precursors.map((p) => (
                    <div
                      key={p.name}
                      className="rounded-lg border p-3"
                      style={{ backgroundColor: 'var(--bg-card-sub)', borderColor: 'var(--border-color)' }}
                    >
                      <div className="font-semibold text-xs sm:text-sm">{p.name}</div>
                      <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        {p.note[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>
                  {UI_COPY.timelineHeading[lang]}
                </h4>
                <ol className="space-y-2 border-l-2 pl-4 ml-1" style={{ borderColor: 'rgba(197, 137, 46, 0.45)' }}>
                  {BIOCHEMIC_HISTORY.timeline.map((item) => (
                    <li key={item.year} className="relative text-xs sm:text-sm">
                      <span
                        className="absolute -left-[22px] top-1.5 w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: '#c5892e' }}
                      />
                      <span className="font-bold mr-2" style={{ color: '#b47b21' }}>
                        {item.year}
                      </span>
                      <span className="font-semibold">{item.title[lang]}</span>
                      <span style={{ color: 'var(--text-muted)' }}> — {item.detail[lang]}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>

        {/* 2. Chemical Groups, Trituration & Safety */}
        <div
          className="rounded-xl border overflow-hidden"
          style={{ borderColor: 'var(--border-color)' }}
        >
          {renderHeader(
            'chemistry',
            <FlaskConical size={18} />,
            UI_COPY.secChemistry[lang],
            lang === 'hi'
              ? '५ + २ + ३ + १ + १ = १२ लवण · मानक 6X'
              : lang === 'pa'
              ? '5 + 2 + 3 + 1 + 1 = 12 ਲੂਣ · 6X ਮਿਆਰੀ'
              : '5 + 2 + 3 + 1 + 1 = 12 Salts · 6X Standard'
          )}
          {openSection === 'chemistry' && (
            <div className="px-4 pb-5 pt-2 space-y-4">
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {CHEMICAL_GROUPS.map((g) => (
                  <div
                    key={g.id}
                    className="rounded-xl border p-3.5"
                    style={{ backgroundColor: 'var(--bg-card-sub)', borderColor: 'var(--border-color)' }}
                  >
                    <div className="font-bold text-sm">{g.name[lang]}</div>
                    <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {g.role[lang]}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {g.salts.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => onJumpToSalt(s.id)}
                          className="text-[11px] font-medium px-2 py-1 rounded-md border hover:opacity-85 transition-opacity"
                          style={{
                            backgroundColor: 'var(--bg-card)',
                            borderColor: 'var(--border-color)',
                            color: 'var(--text-main)',
                          }}
                        >
                          {s.label} <span style={{ color: 'var(--text-muted)' }}>({s.formula})</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {TRITURATION_AND_DOSING.potencies.map((pt) => (
                  <div
                    key={pt.potency}
                    className="rounded-lg border p-3"
                    style={{ backgroundColor: 'var(--bg-card-sub)', borderColor: 'var(--border-color)' }}
                  >
                    <div className="flex items-baseline justify-between">
                      <span className="font-bold text-sm" style={{ color: '#b47b21' }}>
                        {pt.potency}
                      </span>
                      <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                        {pt.dilution}
                      </span>
                    </div>
                    <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {pt.usage[lang]}
                    </p>
                  </div>
                ))}
              </div>

              <div
                className="rounded-xl border p-3.5"
                style={{ backgroundColor: 'var(--bg-card-sub)', borderColor: 'var(--border-color)' }}
              >
                <h4 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>
                  {UI_COPY.classicalRulesHeading[lang]}
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm list-disc pl-5">
                  {TRITURATION_AND_DOSING.classicalRules.map((rule, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {rule[lang]}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-2.5 md:grid-cols-3">
                {TRITURATION_AND_DOSING.safetyWarnings.map((w, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border p-3.5"
                    style={{
                      backgroundColor: 'rgba(185, 28, 28, 0.06)',
                      borderColor: 'rgba(185, 28, 28, 0.28)',
                    }}
                  >
                    <div className="flex items-start gap-2">
                      <AlertTriangle size={16} className="shrink-0 mt-0.5 text-red-700 dark:text-red-400" />
                      <div>
                        <div className="font-bold text-xs text-red-800 dark:text-red-300">
                          {w.title[lang]}
                        </div>
                        <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--text-main)' }}>
                          {w.detail[lang]}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 3. Classical Combinations A–S */}
        <div
          className="rounded-xl border overflow-hidden"
          style={{ borderColor: 'var(--border-color)' }}
        >
          {renderHeader(
            'combos',
            <Layers size={18} />,
            UI_COPY.secCombos[lang],
            lang === 'hi'
              ? '१८ वर्णमाला योग (A–S)'
              : lang === 'pa'
              ? '18 ਵਰਣਮਾਲਾ ਕੰਬੀਨੇਸ਼ਨ (A–S)'
              : '18 Alphabetical Remedies (A–S)'
          )}
          {openSection === 'combos' && (
            <div className="px-4 pb-5 pt-2 space-y-3">
              <p className="text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
                {UI_COPY.combosIntro[lang]}
              </p>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {NEW_ERA_COMBINATIONS.map((combo) => (
                  <div
                    key={combo.code}
                    className="rounded-xl border p-3.5 flex flex-col justify-between gap-2"
                    style={{ backgroundColor: 'var(--bg-card-sub)', borderColor: 'var(--border-color)' }}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-sm" style={{ color: '#b47b21' }}>
                          {lang === 'hi' ? `संयोजन ${combo.code}` : lang === 'pa' ? `ਕੰਬੀਨੇਸ਼ਨ ${combo.code}` : `Combination ${combo.code}`}
                        </span>
                        {combo.seasonal && (
                          <span
                            className="text-[10px] font-semibold px-1.5 py-0.5 rounded border"
                            style={{ borderColor: 'rgba(197, 137, 46, 0.45)', color: '#b47b21' }}
                          >
                            {combo.seasonal[lang]}
                          </span>
                        )}
                      </div>
                      <p className="text-xs mt-1.5 leading-relaxed">{combo.focus[lang]}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {combo.saltIds.map((sid, idx) => (
                        <button
                          key={sid}
                          type="button"
                          onClick={() => onJumpToSalt(sid)}
                          className="text-[11px] font-medium px-2 py-0.5 rounded border hover:opacity-80 transition-opacity"
                          style={{
                            backgroundColor: 'var(--bg-card)',
                            borderColor: 'var(--border-color)',
                            color: 'var(--text-main)',
                          }}
                        >
                          {combo.saltLabels[idx]}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 4. Carey-Perry Color Spectrum & Key Themes */}
        <div
          className="rounded-xl border overflow-hidden"
          style={{ borderColor: 'var(--border-color)' }}
        >
          {renderHeader(
            'spectrum',
            <Sparkles size={18} />,
            UI_COPY.secSpectrum[lang],
            lang === 'hi'
              ? 'कैरी व पेरी (1932) · शैक्षिक संदर्भ'
              : lang === 'pa'
              ? 'ਕੈਰੀ ਅਤੇ ਪੈਰੀ (1932) · ਸਿੱਖਿਆਤਮਕ'
              : 'Carey & Perry (1932) · Non-Diagnostic'
          )}
          {openSection === 'spectrum' && (
            <div className="px-4 pb-5 pt-2 space-y-3">
              <div
                className="rounded-lg border p-3 text-xs leading-relaxed"
                style={{
                  backgroundColor: 'rgba(180, 123, 33, 0.08)',
                  borderColor: 'rgba(180, 123, 33, 0.3)',
                }}
              >
                {UI_COPY.spectrumDisclaimer[lang]}
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {CAREY_SPECTRUM_GUIDE.map((entry) => (
                  <div
                    key={entry.sign}
                    className="rounded-xl border p-3.5 space-y-1.5"
                    style={{ backgroundColor: 'var(--bg-card-sub)', borderColor: 'var(--border-color)' }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/10"
                          style={{ backgroundColor: entry.colorHex }}
                          aria-hidden="true"
                        />
                        <span className="font-bold text-sm">{entry.signLocalized[lang]}</span>
                      </div>
                      <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        {entry.dates}
                      </span>
                    </div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {entry.planet[lang]} · {entry.element[lang]} · “{entry.keyTheme[lang]}”
                    </div>
                    <div className="text-xs">
                      <span className="font-medium">{entry.colorName[lang]}</span>
                      {entry.wavelength && (
                        <span style={{ color: 'var(--text-muted)' }}>
                          {' '}({entry.wavelength} · {entry.frequency})
                        </span>
                      )}
                    </div>
                    <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      {entry.esotericVitamin}
                    </div>
                    <div className="pt-1 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onJumpToSalt(entry.saltId)}
                        className="text-[11px] font-semibold px-2 py-1 rounded border hover:opacity-80"
                        style={{
                          backgroundColor: 'var(--bg-card)',
                          borderColor: 'var(--border-color)',
                          color: '#b47b21',
                        }}
                      >
                        {entry.saltLabel} →
                      </button>
                    </div>
                    {entry.correctionNote && (
                      <p className="text-[11px] pt-1 text-emerald-700 dark:text-emerald-400 leading-snug">
                        {entry.correctionNote[lang]}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 5. Verified Practice Quiz */}
        <div
          className="rounded-xl border overflow-hidden"
          style={{ borderColor: 'var(--border-color)' }}
        >
          {renderHeader(
            'quiz',
            <HelpCircle size={18} />,
            UI_COPY.secQuiz[lang],
            `${UI_COPY.score[lang]}: ${correctCount}/${VERIFIED_QUIZ_QUESTIONS.length}`,
          )}
          {openSection === 'quiz' && (
            <div className="px-4 pb-5 pt-2 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs sm:text-sm max-w-2xl" style={{ color: 'var(--text-muted)' }}>
                  {UI_COPY.quizIntro[lang]}
                </p>
                <div className="flex items-center gap-2">
                  <span
                    className="text-xs font-bold px-2.5 py-1 rounded-lg border"
                    style={{
                      backgroundColor: 'var(--bg-card-sub)',
                      borderColor: 'var(--border-color)',
                    }}
                  >
                    {UI_COPY.answered[lang]}: {answeredCount}/{VERIFIED_QUIZ_QUESTIONS.length} · {UI_COPY.score[lang]}: {correctCount}
                  </span>
                  {answeredCount > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        playChime?.();
                        setQuizAnswers({});
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg border"
                      style={{
                        backgroundColor: 'var(--bg-card-sub)',
                        borderColor: 'var(--border-color)',
                      }}
                    >
                      <RotateCcw size={12} />
                      {UI_COPY.resetQuiz[lang]}
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                {VERIFIED_QUIZ_QUESTIONS.map((q, qIdx) => {
                  const selected = quizAnswers[q.id];
                  const isCorrect = selected === q.correctOptionId;
                  return (
                    <div
                      key={q.id}
                      className="rounded-xl border p-3.5 space-y-2.5"
                      style={{ backgroundColor: 'var(--bg-card-sub)', borderColor: 'var(--border-color)' }}
                    >
                      <div className="text-xs sm:text-sm font-semibold leading-snug">
                        <span className="mr-1.5" style={{ color: '#b47b21' }}>
                          Q{qIdx + 1}.
                        </span>
                        {q.question[lang]}
                      </div>
                      <div className="grid gap-1.5 sm:grid-cols-2">
                        {q.options.map((opt) => {
                          const chosen = selected === opt.id;
                          const showRight = Boolean(selected) && opt.id === q.correctOptionId;
                          const showWrong = chosen && !isCorrect;
                          let bg = 'var(--bg-card)';
                          let border = 'var(--border-color)';
                          if (showRight) {
                            bg = 'rgba(22, 163, 74, 0.12)';
                            border = 'rgba(22, 163, 74, 0.55)';
                          } else if (showWrong) {
                            bg = 'rgba(220, 38, 38, 0.12)';
                            border = 'rgba(220, 38, 38, 0.55)';
                          }
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              disabled={Boolean(selected)}
                              onClick={() => {
                                playChime?.();
                                setQuizAnswers((prev) => ({ ...prev, [q.id]: opt.id }));
                              }}
                              className="text-left text-xs px-3 py-2 rounded-lg border flex items-center justify-between gap-2 transition-colors disabled:cursor-default"
                              style={{ backgroundColor: bg, borderColor: border, color: 'var(--text-main)' }}
                            >
                              <span>
                                <strong className="uppercase mr-1.5">{opt.id})</strong>
                                {opt.label[lang]}
                              </span>
                              {showRight && <CheckCircle2 size={14} className="shrink-0 text-emerald-600" />}
                              {showWrong && <XCircle size={14} className="shrink-0 text-red-600" />}
                            </button>
                          );
                        })}
                      </div>
                      {selected && (
                        <div className="text-xs leading-relaxed pt-1 flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={
                              isCorrect
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-red-700 dark:text-red-400'
                            }
                          >
                            {q.explanation[lang]}
                          </span>
                          {q.saltId && (
                            <button
                              type="button"
                              onClick={() => onJumpToSalt(q.saltId!)}
                              className="text-[11px] font-semibold underline"
                              style={{ color: '#b47b21' }}
                            >
                              {q.saltId.replace('-', '. ')} →
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* 6. Private Source Verification Audit */}
        <div
          className="rounded-xl border overflow-hidden"
          style={{ borderColor: 'var(--border-color)' }}
        >
          {renderHeader(
            'audit',
            <ShieldCheck size={18} />,
            UI_COPY.secAudit[lang],
            lang === 'hi'
              ? '६ स्रोत सत्यापित · ० मूल फाइलें सार्वजनिक'
              : lang === 'pa'
              ? '6 ਸਰੋਤ ਪ੍ਰਮਾਣਿਤ · 0 ਫਾਈਲਾਂ ਜਨਤਕ'
              : '6 Sources Audited · 0 Raw Files Exposed'
          )}
          {openSection === 'audit' && (
            <div className="px-4 pb-5 pt-2 space-y-3">
              <p className="text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
                {UI_COPY.auditIntro[lang]}
              </p>
              <div className="space-y-2.5">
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
                      style={{ backgroundColor: 'var(--bg-card-sub)', borderColor: 'var(--border-color)' }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="font-semibold text-xs sm:text-sm">{src.sourceLabel[lang]}</div>
                        <span
                          className="text-[11px] font-bold px-2 py-0.5 rounded border"
                          style={{
                            color: statusStyle.color,
                            borderColor: statusStyle.borderColor,
                            backgroundColor: statusStyle.bg,
                          }}
                        >
                          {src.statusLabel[lang]}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed">
                        <strong>{UI_COPY.extractedLabel[lang]}:</strong> {src.extracted[lang]}
                      </p>
                      <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        <strong>{UI_COPY.excludedLabel[lang]}:</strong> {src.excluded[lang]}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
