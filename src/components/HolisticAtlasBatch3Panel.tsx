import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Scale,
  Clock,
  Sparkles,
  Smartphone,
  AlertTriangle,
  Sun,
  Wind,
  Heart,
  Layers,
} from 'lucide-react';
import { Language } from '../types';
import { TISSUE_SALTS } from '../data/saltsData';
import {
  YIN_YANG_MASTER_PRINCIPLE,
  YIN_YANG_DEFICIENCY_GUIDE,
  YIN_YANG_FIXED_PAIRS,
  JEEVAN_GHADI_DISCLAIMER,
  JEEVAN_GHADI_24H_CLOCK,
  MORNING_POWER_7_STEPS,
  FOOD_WISDOM_PRINCIPLE,
  EMOTION_TRANSFORM_MAP,
  SIX_HEALING_SOUNDS,
  INNER_SMILE_5_STEPS,
  SEVEN_GOLDEN_HABITS,
  SIX_DAILY_MICRO_ACTIONS,
  SADHAK_SUTRA_QUICK,
  EXTRA_KABIR_DOHAS_4,
  MIND_MEMORY_FORMULA,
  AGE_GROUP_SALTS_GUIDE,
  SEASONS_SALTS_GUIDE,
  MODERN_LIFESTYLE_PATTERNS,
  DIGITAL_REELS_ADDICTION_REPERTORY,
  EXTENDED_CRAVINGS_BATCH3,
  FUNCTIONAL_5_SALT_GROUPS,
  BIOPLASMA_NOTE,
  HOT_8_MAG_PHOS_NOTE,
  GOLDEN_MEMORY_LINE,
} from '../data/holisticAtlasBatch3Data';

interface HolisticAtlasBatch3PanelProps {
  lang: Language;
  onJumpToSalt: (saltId: string) => void;
  playChime?: () => void;
}

type Batch3Key = '' | 'yinyang' | 'jeevan' | 'sadhak' | 'lifestyle';

export const HolisticAtlasBatch3Panel: React.FC<HolisticAtlasBatch3PanelProps> = ({
  lang,
  onJumpToSalt,
  playChime,
}) => {
  const [openKey, setOpenKey] = useState<Batch3Key>('');

  const toggle = (key: Batch3Key) => {
    setOpenKey((prev) => (prev === key ? '' : key));
    playChime?.();
  };

  const saltShortName = (id: string) => {
    const found = TISSUE_SALTS.find((s) => s.id === id);
    return found ? found.latinName : id;
  };

  const labels = {
    en: {
      heading: 'Deep Holistic Atlas (Yin-Yang, Jeevan Ghadi & Modern Life)',
      sub: 'Fixed energetic pairing, 24-hour routine, Satguru Kabir inspiration & digital-age wellness',
      yinyang: 'Yin–Yang Tissue Salt Pairing Atlas (6 Fixed Pairs)',
      jeevan: '24-Hour Jeevan Ghadi, 6 Healing Sounds & 7 Golden Habits',
      sadhak: 'Sadhak Sutra, Naam-Sumiran Cues & Satguru Kabir Dohas',
      lifestyle: 'Age Groups, Seasons, Digital/Reels Repertory & Extended Cravings',
      yinLabel: 'YIN',
      yangLabel: 'YANG',
      morningTitle: 'Power of Morning (7 Steps)',
      foodTitle: 'Food Wisdom',
      emotionTitle: 'Transform Emotions (Pause → Understand → Transform)',
      soundsTitle: 'Six Healing Sounds (Taoist Traditional Practice)',
      innerSmileTitle: 'Inner Smile (5 Steps)',
      habitsTitle: '7 Golden Habits (Start with one today)',
      microTitle: '6 Tiny Daily Micro-Actions',
      naamTitle: 'Special Cues for Naam-Sumiran Seekers',
      otherSadhakTitle: 'Additional Mind States & Salts',
      dohasTitle: 'Satguru Kabir Saheb — 4 Precious Dohas',
      agesTitle: 'Age Group Tissue Salts Guide',
      seasonsTitle: 'Seasons & Tissue Salts',
      modernTitle: 'Modern Lifestyle Patterns',
      digitalTitle: 'Digital / Reels / Mobile Addiction Repertory',
      cravingsTitle: 'Extended Food Cravings (with Anemia Flag)',
      groupsTitle: '5 Functional Tissue Salt Groups',
      cravingNote: 'Cravings alone never determine a salt — always evaluate totality & medical labs.',
    },
    hi: {
      heading: 'गहन समग्र एटलस (यिन-यांग, जीवन-घड़ी एवं आधुनिक जीवन)',
      sub: 'स्थिर पूरक जोड़ियाँ, २४ घंटे दिनचर्या, सतगुरु कबीर प्रेरणा व डिजिटल-युग स्वास्थ्य',
      yinyang: 'यिन-यांग टिश्यू सॉल्ट पेयरिंग एटलस (६ स्थिर जोड़ियाँ)',
      jeevan: '२४ घंटे की जीवन-घड़ी, ६ उपचारक ध्वनियां व ७ स्वर्णिम आदतें',
      sadhak: 'साधक सूत्र, नाम-सुमिरन संकेत व सतगुरु कबीर दोहे',
      lifestyle: 'आयु वर्ग, ऋतुएं, डिजिटल/रील्स रिपर्टरी व अतिरिक्त भोजन इच्छाएं',
      yinLabel: 'यिन (स्थिर ऊर्जा)',
      yangLabel: 'यांग (सक्रिय ऊर्जा)',
      morningTitle: 'सुबह की शक्ति (७ चरण)',
      foodTitle: 'भोजन का ज्ञान',
      emotionTitle: 'भावना बदलो, दिशा बदलो (रुकें → समझें → बदलें)',
      soundsTitle: 'छह उपचारक ध्वनियां (पारंपरिक ताओ अभ्यास)',
      innerSmileTitle: 'आंतरिक मुस्कान (५ चरण)',
      habitsTitle: '७ स्वर्णिम आदतें (आज केवल एक शुरू करें)',
      microTitle: 'आज हम क्या करें? (६ छोटे कदम)',
      naamTitle: 'नाम-सुमिरन करने वाले साधकों हेतु विशेष संकेत',
      otherSadhakTitle: 'अन्य मानसिक अवस्थाएं व लवण',
      dohasTitle: 'सतगुरु कबीर साहेब के ४ अमूल्य दोहे',
      agesTitle: 'आयु वर्ग एवं टिश्यू सॉल्ट्स',
      seasonsTitle: 'ऋतुएं एवं टिश्यू सॉल्ट्स',
      modernTitle: 'आधुनिक जीवनशैली पैटर्न',
      digitalTitle: 'डिजिटल / रील्स / मोबाइल लत रिपर्टरी',
      cravingsTitle: 'अतिरिक्त भोजन इच्छाएं (एनीमिया चेतावनी सहित)',
      groupsTitle: '५ कार्यात्मक टिश्यू सॉल्ट समूह',
      cravingNote: 'केवल इच्छा से लवण न चुनें — संपूर्ण लक्षण व डॉक्टरी जांच देखें।',
    },
    pa: {
      heading: 'ਡੂੰਘਾ ਸਮੁੱਚਾ ਐਟਲਸ (ਯਿਨ-ਯਾਂਗ, ਜੀਵਨ-ਘੜੀ ਤੇ ਆਧੁਨਿਕ ਜੀਵਨ)',
      sub: 'ਪੱਕੀਆਂ ਪੂਰਕ ਜੋੜੀਆਂ, 24 ਘੰਟੇ ਦਿਨਚਰਿਆ, ਸਤਗੁਰੂ ਕਬੀਰ ਪ੍ਰੇਰਨਾ ਤੇ ਡਿਜੀਟਲ ਸਿਹਤ',
      yinyang: 'ਯਿਨ-ਯਾਂਗ ਟਿਸ਼ੂ ਸਾਲਟ ਪੇਅਰਿੰਗ ਐਟਲਸ (6 ਪੱਕੀਆਂ ਜੋੜੀਆਂ)',
      jeevan: '24 ਘੰਟੇ ਦੀ ਜੀਵਨ-ਘੜੀ, 6 ਧੁਨੀਆਂ ਤੇ 7 ਸੁਨਹਿਰੀ ਆਦਤਾਂ',
      sadhak: 'ਸਾਧਕ ਸੂਤਰ, ਨਾਮ-ਸੁਮਿਰਨ ਸੰਕੇਤ ਤੇ ਸਤਗੁਰੂ ਕਬੀਰ ਦੋਹੇ',
      lifestyle: 'ਉਮਰ ਵਰਗ, ਰੁੱਤਾਂ, ਡਿਜੀਟਲ/ਰੀਲਜ਼ ਰਿਪਰਟਰੀ ਤੇ ਵਾਧੂ ਖੁਰਾਕ ਇੱਛਾਵਾਂ',
      yinLabel: 'ਯਿਨ (ਸਥਿਰ ਊਰਜਾ)',
      yangLabel: 'ਯਾਂਗ (ਸਰਗਰਮ ਊਰਜਾ)',
      morningTitle: 'ਸਵੇਰ ਦੀ ਸ਼ਕਤੀ (7 ਪੜਾਅ)',
      foodTitle: 'ਭੋਜਨ ਦਾ ਗਿਆਨ',
      emotionTitle: 'ਭਾਵਨਾ ਬਦਲੋ, ਦਿਸ਼ਾ ਬਦਲੋ',
      soundsTitle: 'ਛੇ ਉਪਚਾਰਕ ਧੁਨੀਆਂ (ਪਰੰਪਰਾਗਤ ਅਭਿਆਸ)',
      innerSmileTitle: 'ਅੰਦਰੂਨੀ ਮੁਸਕਰਾਹਟ (੫ ਪੜਾਅ)',
      habitsTitle: '7 ਸੁਨਹਿਰੀ ਆਦਤਾਂ (ਅੱਜ ਸਿਰਫ਼ ਇੱਕ ਸ਼ੁਰੂ ਕਰੋ)',
      microTitle: '6 ਛੋਟੇ ਰੋਜ਼ਾਨਾ ਕਦਮ',
      naamTitle: 'ਨਾਮ-ਸੁਮਿਰਨ ਸਾਧਕਾਂ ਲਈ ਵਿਸ਼ੇਸ਼ ਸੰਕੇਤ',
      otherSadhakTitle: 'ਹੋਰ ਮਾਨਸਿਕ ਅਵਸਥਾਵਾਂ ਤੇ ਲੂਣ',
      dohasTitle: 'ਸਤਗੁਰੂ ਕਬੀਰ ਸਾਹੇਬ ਦੇ 4 ਅਮੁੱਲ ਦੋਹੇ',
      agesTitle: 'ਉਮਰ ਵਰਗ ਤੇ ਟਿਸ਼ੂ ਸਾਲਟਸ',
      seasonsTitle: 'ਰੁੱਤਾਂ ਤੇ ਟਿਸ਼ੂ ਸਾਲਟਸ',
      modernTitle: 'ਆਧੁਨਿਕ ਜੀਵਨਸ਼ੈਲੀ ਪੈਟਰਨ',
      digitalTitle: 'ਡਿਜੀਟਲ / ਰੀਲਜ਼ / ਮੋਬਾਈਲ ਆਦਤ ਰਿਪਰਟਰੀ',
      cravingsTitle: 'ਵਾਧੂ ਖੁਰਾਕ ਇੱਛਾਵਾਂ (ਅਨੀਮੀਆ ਚੇਤਾਵਨੀ ਸਮੇਤ)',
      groupsTitle: '5 ਕਾਰਜਸ਼ੀਲ ਟਿਸ਼ੂ ਸਾਲਟ ਸਮੂਹ',
      cravingNote: 'ਸਿਰਫ਼ ਇੱਛਾ ਨਾਲ ਲੂਣ ਨਾ ਚੁਣੋ — ਪੂਰੇ ਲੱਛਣ ਤੇ ਡਾਕਟਰੀ ਜਾਂਚ ਦੇਖੋ।',
    },
  }[lang];

  return (
    <div className="space-y-2.5 pt-2">
      <div className="px-1">
        <h5 className="text-xs font-bold font-serif text-[var(--text-main)]">{labels.heading}</h5>
        <p className="text-[10.5px] text-[var(--text-muted)]">{labels.sub}</p>
      </div>

      {/* 1. Yin-Yang Tissue Salt Pairing Atlas */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden">
        <button
          type="button"
          onClick={() => toggle('yinyang')}
          className="w-full min-h-[46px] px-3.5 py-2 flex items-center justify-between gap-2 text-xs font-bold text-[var(--text-main)] cursor-pointer text-left"
        >
          <span className="flex items-center gap-2 min-w-0">
            <Scale className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span className="truncate">{labels.yinyang}</span>
          </span>
          {openKey === 'yinyang' ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
        </button>

        {openKey === 'yinyang' && (
          <div className="p-3 pt-1 space-y-2.5 text-[11px]">
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-[10.5px] text-[var(--text-main)]">
              {YIN_YANG_MASTER_PRINCIPLE[lang]}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {YIN_YANG_FIXED_PAIRS.map((pair) => (
                <div
                  key={pair.id}
                  className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[var(--text-main)]">{pair.theme[lang]}</span>
                    <span className="text-[9.5px] font-semibold px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-800 dark:text-emerald-300">
                      {pair.axis[lang]}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                    <div className="p-1.5 rounded-lg bg-sky-500/10 border border-sky-500/20 space-y-0.5">
                      <div className="font-bold text-sky-800 dark:text-sky-300">{labels.yinLabel}</div>
                      <button
                        type="button"
                        onClick={() => onJumpToSalt(pair.yinSaltId)}
                        className="font-bold text-[var(--text-main)] hover:underline cursor-pointer text-left"
                      >
                        {saltShortName(pair.yinSaltId)}
                      </button>
                      <div className="text-[var(--text-muted)] leading-snug">{pair.yinRole[lang]}</div>
                    </div>
                    <div className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 space-y-0.5">
                      <div className="font-bold text-amber-800 dark:text-amber-300">{labels.yangLabel}</div>
                      <button
                        type="button"
                        onClick={() => onJumpToSalt(pair.yangSaltId)}
                        className="font-bold text-[var(--text-main)] hover:underline cursor-pointer text-left"
                      >
                        {saltShortName(pair.yangSaltId)}
                      </button>
                      <div className="text-[var(--text-muted)] leading-snug">{pair.yangRole[lang]}</div>
                    </div>
                  </div>
                  <p className="text-[10.5px] text-[var(--text-muted)]">{pair.balanceInsight[lang]}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10.5px]">
              <div className="p-2 rounded-xl bg-sky-500/10 border border-sky-500/20 text-[var(--text-main)]">
                {YIN_YANG_DEFICIENCY_GUIDE.yin[lang]}
              </div>
              <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[var(--text-main)]">
                {YIN_YANG_DEFICIENCY_GUIDE.yang[lang]}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2. 24-Hour Jeevan Ghadi */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden">
        <button
          type="button"
          onClick={() => toggle('jeevan')}
          className="w-full min-h-[46px] px-3.5 py-2 flex items-center justify-between gap-2 text-xs font-bold text-[var(--text-main)] cursor-pointer text-left"
        >
          <span className="flex items-center gap-2 min-w-0">
            <Clock className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
            <span className="truncate">{labels.jeevan}</span>
          </span>
          {openKey === 'jeevan' ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
        </button>

        {openKey === 'jeevan' && (
          <div className="p-3 pt-1 space-y-3 text-[11px]">
            <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/25 text-[10.5px] font-medium text-rose-900 dark:text-rose-200 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{JEEVAN_GHADI_DISCLAIMER[lang]}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {JEEVAN_GHADI_24H_CLOCK.map((slot) => (
                <div
                  key={slot.id}
                  className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] flex items-start justify-between gap-2"
                >
                  <div className="space-y-0.5">
                    <div className="font-bold text-[var(--text-main)]">
                      {slot.organ[lang]}{' '}
                      <span className="text-[10px] font-normal text-[var(--text-muted)]">({slot.timeRange})</span>
                    </div>
                    <div className="text-[10.5px] text-[var(--text-muted)]">{slot.focus[lang]}</div>
                  </div>
                  <div className="flex flex-wrap justify-end gap-1 shrink-0">
                    {slot.linkedSaltIds.map((id) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onJumpToSalt(id)}
                        className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-900 dark:text-amber-300 text-[9.5px] font-bold cursor-pointer hover:underline"
                      >
                        {saltShortName(id)}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1">
                <div className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
                  <Sun className="w-3.5 h-3.5 text-amber-600" />
                  <span>{labels.morningTitle}</span>
                </div>
                <ul className="space-y-0.5 text-[10.5px] text-[var(--text-muted)]">
                  {MORNING_POWER_7_STEPS.map((st, idx) => (
                    <li key={idx}>{st[lang]}</li>
                  ))}
                </ul>
              </div>
              <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1.5">
                <div className="font-bold text-[var(--text-main)]">{labels.foodTitle}</div>
                <p className="text-[10.5px] font-serif italic text-emerald-800 dark:text-emerald-300">
                  {FOOD_WISDOM_PRINCIPLE.proverb[lang]}
                </p>
                <p className="text-[10.5px] text-[var(--text-muted)]">{FOOD_WISDOM_PRINCIPLE.morningLine[lang]}</p>
                <p className="text-[10.5px] font-semibold text-[var(--text-main)]">{FOOD_WISDOM_PRINCIPLE.question[lang]}</p>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1.5">
              <div className="font-bold text-[var(--text-main)]">{labels.emotionTitle}</div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[10px]">
                {EMOTION_TRANSFORM_MAP.map((row, idx) => (
                  <div key={idx} className="p-1.5 rounded-lg bg-[var(--bg-card-sub)] border border-[var(--border-color)]">
                    <span className="text-rose-700 dark:text-rose-300 font-semibold">{row.from[lang]}</span>
                    <span className="mx-1 text-[var(--text-muted)]">→</span>
                    <span className="text-emerald-700 dark:text-emerald-300 font-bold">{row.to[lang]}</span>
                    <div className="text-[9.5px] text-[var(--text-muted)]">{row.element[lang]}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1.5">
              <div className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
                <Wind className="w-3.5 h-3.5 text-teal-600" />
                <span>{labels.soundsTitle}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-[10px]">
                {SIX_HEALING_SOUNDS.map((hs) => (
                  <div key={hs.id} className="p-2 rounded-lg bg-[var(--bg-card-sub)] border border-[var(--border-color)]">
                    <div className="flex items-center justify-between font-bold text-[var(--text-main)]">
                      <span>{hs.element[lang]}</span>
                      <span className="px-1.5 py-0.5 rounded bg-teal-500/15 text-teal-800 dark:text-teal-300">
                        {hs.sound}
                      </span>
                    </div>
                    <div className="text-[var(--text-muted)]">{hs.organs[lang]}</div>
                    <div className="text-[var(--text-main)]">{hs.quality[lang]}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1">
                <div className="font-bold text-[var(--text-main)]">{labels.innerSmileTitle}</div>
                <ul className="space-y-0.5 text-[10.5px] text-[var(--text-muted)]">
                  {INNER_SMILE_5_STEPS.map((st, idx) => (
                    <li key={idx}>{st[lang]}</li>
                  ))}
                </ul>
              </div>
              <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1">
                <div className="font-bold text-[var(--text-main)]">{labels.habitsTitle}</div>
                <ul className="space-y-0.5 text-[10.5px] text-[var(--text-muted)]">
                  {SEVEN_GOLDEN_HABITS.map((hb, idx) => (
                    <li key={idx}>{hb[lang]}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <div className="font-bold text-emerald-900 dark:text-emerald-200 text-[10.5px] mb-1">
                {labels.microTitle}
              </div>
              <div className="flex flex-wrap gap-1">
                {SIX_DAILY_MICRO_ACTIONS.map((a, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-[10px] text-[var(--text-main)]"
                  >
                    {a[lang]}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 3. Sadhak Sutra, Spiritual Signs & Satguru Kabir Dohas */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden">
        <button
          type="button"
          onClick={() => toggle('sadhak')}
          className="w-full min-h-[46px] px-3.5 py-2 flex items-center justify-between gap-2 text-xs font-bold text-[var(--text-main)] cursor-pointer text-left"
        >
          <span className="flex items-center gap-2 min-w-0">
            <Sparkles className="w-4 h-4 text-purple-700 dark:text-purple-400 shrink-0" />
            <span className="truncate">{labels.sadhak}</span>
          </span>
          {openKey === 'sadhak' ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
        </button>

        {openKey === 'sadhak' && (
          <div className="p-3 pt-1 space-y-2.5 text-[11px]">
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 font-serif text-center text-[11px] font-semibold text-amber-900 dark:text-amber-200">
              {MIND_MEMORY_FORMULA[lang]}
            </div>

            <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1.5">
              <div className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-rose-600" />
                <span>{labels.naamTitle}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {SADHAK_SUTRA_QUICK.filter((r) => r.isNaamSumiranKey).map((row, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-between gap-2"
                  >
                    <span className="text-[10.5px] text-[var(--text-main)]">{row.state[lang]}</span>
                    <button
                      type="button"
                      onClick={() => onJumpToSalt(row.saltId)}
                      className="shrink-0 px-2 py-0.5 rounded bg-[var(--bg-card)] text-purple-800 dark:text-purple-300 font-bold text-[10px] cursor-pointer hover:underline"
                    >
                      {saltShortName(row.saltId)}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1.5">
              <div className="font-bold text-[var(--text-main)]">{labels.otherSadhakTitle}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[10.5px]">
                {SADHAK_SUTRA_QUICK.filter((r) => !r.isNaamSumiranKey).map((row, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-2 py-0.5 border-b border-[var(--border-color)] last:border-0">
                    <span className="text-[var(--text-muted)]">{row.state[lang]}</span>
                    <button
                      type="button"
                      onClick={() => onJumpToSalt(row.saltId)}
                      className="font-bold text-amber-800 dark:text-amber-300 hover:underline cursor-pointer shrink-0"
                    >
                      {saltShortName(row.saltId)}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="font-bold text-[var(--text-main)]">{labels.dohasTitle}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {EXTRA_KABIR_DOHAS_4.map((d, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-amber-500/25 space-y-1">
                    <p className="font-serif italic text-[11px] text-[var(--text-main)] leading-relaxed">
                      “{d.verse[lang]}”
                    </p>
                    <p className="text-[10px] text-[var(--text-muted)]">{d.meaning[lang]}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 4. Age Groups, Seasons, Modern Lifestyle, Digital/Reels & Extended Cravings */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card-sub)] overflow-hidden">
        <button
          type="button"
          onClick={() => toggle('lifestyle')}
          className="w-full min-h-[46px] px-3.5 py-2 flex items-center justify-between gap-2 text-xs font-bold text-[var(--text-main)] cursor-pointer text-left"
        >
          <span className="flex items-center gap-2 min-w-0">
            <Smartphone className="w-4 h-4 text-sky-700 dark:text-sky-400 shrink-0" />
            <span className="truncate">{labels.lifestyle}</span>
          </span>
          {openKey === 'lifestyle' ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
        </button>

        {openKey === 'lifestyle' && (
          <div className="p-3 pt-1 space-y-3 text-[11px]">
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/25 text-[10.5px] font-serif text-amber-900 dark:text-amber-200">
              {GOLDEN_MEMORY_LINE[lang]}
            </div>

            {/* Age Groups */}
            <div className="space-y-1.5">
              <div className="font-bold text-[var(--text-main)]">{labels.agesTitle}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
                {AGE_GROUP_SALTS_GUIDE.map((ag) => (
                  <div key={ag.id} className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1">
                    <div className="font-bold text-[var(--text-main)]">{ag.ageLabel[lang]}</div>
                    <div className="flex flex-wrap gap-1">
                      {ag.saltIds.map((id) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => onJumpToSalt(id)}
                          className="px-1.5 py-0.5 rounded bg-teal-500/15 text-teal-800 dark:text-teal-300 text-[9.5px] font-bold cursor-pointer"
                        >
                          {saltShortName(id)}
                        </button>
                      ))}
                    </div>
                    <p className="text-[10px] text-[var(--text-muted)]">{ag.guidance[lang]}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Seasons */}
            <div className="space-y-1.5">
              <div className="font-bold text-[var(--text-main)]">{labels.seasonsTitle}</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                {SEASONS_SALTS_GUIDE.map((sg) => (
                  <div key={sg.id} className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1">
                    <div className="font-bold text-[var(--text-main)]">{sg.season[lang]}</div>
                    <div className="flex flex-wrap gap-1">
                      {sg.saltIds.map((id) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => onJumpToSalt(id)}
                          className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-900 dark:text-amber-300 text-[9.5px] font-bold cursor-pointer"
                        >
                          {saltShortName(id)}
                        </button>
                      ))}
                    </div>
                    <p className="text-[10px] text-[var(--text-muted)]">{sg.focus[lang]}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Modern Lifestyle */}
            <div className="space-y-1.5">
              <div className="font-bold text-[var(--text-main)]">{labels.modernTitle}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {MODERN_LIFESTYLE_PATTERNS.map((ml) => (
                  <div key={ml.id} className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-0.5">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-bold text-[var(--text-main)] text-[10.5px]">{ml.pattern[lang]}</span>
                      <div className="flex flex-wrap gap-1 shrink-0">
                        {ml.saltIds.map((id) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => onJumpToSalt(id)}
                            className="px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-800 dark:text-sky-300 text-[9.5px] font-bold cursor-pointer"
                          >
                            {saltShortName(id)}
                          </button>
                        ))}
                      </div>
                    </div>
                    <p className="text-[10px] text-[var(--text-muted)]">{ml.tip[lang]}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Digital / Reels Addiction Repertory */}
            <div className="space-y-1.5">
              <div className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5 text-sky-600" />
                <span>{labels.digitalTitle}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {DIGITAL_REELS_ADDICTION_REPERTORY.map((dr) => (
                  <div key={dr.id} className="p-2 rounded-xl bg-sky-500/5 border border-sky-500/20 space-y-0.5">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-bold text-[var(--text-main)] text-[10.5px]">{dr.pattern[lang]}</span>
                      <div className="flex flex-wrap gap-1 shrink-0">
                        {dr.saltIds.map((id) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => onJumpToSalt(id)}
                            className="px-1.5 py-0.5 rounded bg-[var(--bg-card)] text-sky-800 dark:text-sky-300 text-[9.5px] font-bold cursor-pointer"
                          >
                            {saltShortName(id)}
                          </button>
                        ))}
                      </div>
                    </div>
                    <p className="text-[10px] text-[var(--text-muted)]">{dr.tip[lang]}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Extended Cravings with Mandatory Anemia Warning */}
            <div className="space-y-1.5">
              <div className="font-bold text-[var(--text-main)]">{labels.cravingsTitle}</div>
              <p className="text-[10px] text-[var(--text-muted)]">{labels.cravingNote}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {EXTENDED_CRAVINGS_BATCH3.map((ec) => (
                  <div
                    key={ec.id}
                    className={`p-2 rounded-xl border space-y-0.5 ${
                      ec.safetyFlag
                        ? 'bg-rose-500/10 border-rose-500/30'
                        : 'bg-[var(--bg-card)] border-[var(--border-color)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[var(--text-main)] text-[10.5px]">{ec.craving[lang]}</span>
                      <div className="flex flex-wrap gap-1">
                        {ec.saltIds.map((id) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => onJumpToSalt(id)}
                            className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-900 dark:text-amber-300 text-[9.5px] font-bold cursor-pointer"
                          >
                            {saltShortName(id)}
                          </button>
                        ))}
                      </div>
                    </div>
                    <p className="text-[10px] text-[var(--text-muted)]">{ec.meaning[lang]}</p>
                    {ec.safetyFlag && (
                      <p className="text-[10px] font-bold text-rose-700 dark:text-rose-300">
                        ⚠ {ec.safetyFlag[lang]}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 5 Functional Salt Groups */}
            <div className="space-y-1.5">
              <div className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-emerald-600" />
                <span>{labels.groupsTitle}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
                {FUNCTIONAL_5_SALT_GROUPS.map((fg) => (
                  <div key={fg.id} className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-1">
                    <div className="font-bold text-[var(--text-main)] text-[10.5px]">{fg.title[lang]}</div>
                    <div className="flex flex-wrap gap-1">
                      {fg.saltIds.map((id) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => onJumpToSalt(id)}
                          className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 text-[9.5px] font-bold cursor-pointer"
                        >
                          {saltShortName(id)}
                        </button>
                      ))}
                    </div>
                    <p className="text-[10px] text-[var(--text-muted)]">{fg.role[lang]}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bioplasma & Hot 8 Method */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10.5px]">
              <div className="p-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)]">
                {BIOPLASMA_NOTE[lang]}
              </div>
              <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-900 dark:text-rose-200">
                {HOT_8_MAG_PHOS_NOTE[lang]}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
