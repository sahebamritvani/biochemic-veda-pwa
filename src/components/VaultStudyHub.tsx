import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  BriefcaseMedical,
  FlaskConical,
  LayoutGrid,
  Layers,
  ScanFace,
  Sparkles,
} from 'lucide-react';
import { AssistantCaseFormPrefill, Language, VaultTab } from '../types';
import { stopTts } from '../utils/speechTts';
import { VaultStudyChapter01 } from './VaultStudyChapter01';
import { VaultStudyChapter02 } from './VaultStudyChapter02';
import { VaultStudyChapter03 } from './VaultStudyChapter03';
import { VaultStudyChapter04 } from './VaultStudyChapter04';
import { VaultStudyChapter05 } from './VaultStudyChapter05';
import { StudyChapterSelection, VaultStudyChapter06 } from './VaultStudyChapter06';

interface VaultStudyHubProps {
  lang: Language;
  onNavigateVault: (tab: VaultTab, saltId?: string) => void;
  onFillCaseForm?: (prefill: AssistantCaseFormPrefill) => void;
  playChime?: () => void;
}

export const VaultStudyHub: React.FC<VaultStudyHubProps> = ({
  lang,
  onNavigateVault,
  onFillCaseForm,
  playChime,
}) => {
  const [activeChapter, setActiveChapter] = useState<StudyChapterSelection>(1);

  const labels = {
    en: {
      indexBtn: 'Course Index',
      indexTitle: 'Biochemic Veda Complete Course Index (Chapters 01–06)',
      indexSub:
        'Master the Biochemic System step by step—from cell mineral principles and potency science to all 12 Tissue Salts, BC 1–28, facial reading, and family first aid.',
      openLesson: 'Open Lesson',
      ch1: 'Ch 01: System',
      ch2: 'Ch 02: Potency',
      ch3: 'Ch 03: 12 Salts',
      ch4: 'Ch 04: BC 1–28',
      ch5: 'Ch 05: Face & Tongue',
      ch6: 'Ch 06: First Aid',
      chapters: [
        {
          id: 1 as StudyChapterSelection,
          num: '01',
          title: 'What is the Biochemic System of Medicine?',
          summary: 'Dr. Schüssler’s 1873 discovery, living cells, Law of Deficiency & Homeopathy comparison.',
          Icon: BookOpen,
        },
        {
          id: 2 as StudyChapterSelection,
          num: '02',
          title: 'Science of Potency (6X, 12X, 30X), Dosage Rules & Precautions',
          summary: '1:9 decimal scale, adult/child/infant tablet dosage, cap-to-tongue hygiene & 15-minute rule.',
          Icon: FlaskConical,
        },
        {
          id: 3 as StudyChapterSelection,
          num: '03',
          title: 'Complete Guide to All 12 Biochemic Tissue Salts',
          summary: 'Searchable color-coded directory with organ icons, symptoms, modalities & prescription links.',
          Icon: Sparkles,
        },
        {
          id: 4 as StudyChapterSelection,
          num: '04',
          title: 'Complete Guide to Bio-Combinations (BC 1–28)',
          summary: 'All 28 compound remedies with constituent salts, indications, caution & 1-click slip prefill.',
          Icon: Layers,
        },
        {
          id: 5 as StudyChapterSelection,
          num: '05',
          title: 'Science of Biochemic Face & Tongue Diagnosis',
          summary: 'Dr. Kurt Hickethier’s Antlitzanalyse facial map, tongue coating colors & live scanner access.',
          Icon: ScanFace,
        },
        {
          id: 6 as StudyChapterSelection,
          num: '06',
          title: 'Biochemic First Aid & Daily Wellness Guide',
          summary: 'Acute first aid, the 6-remedy family travel kit, seasonal routines & hospital emergencies.',
          Icon: BriefcaseMedical,
        },
      ],
    },
    hi: {
      indexBtn: 'पाठ्यक्रम सूची',
      indexTitle: 'बायोकेमिक वेद संपूर्ण अध्ययन पाठ्यक्रम (अध्याय ०१–०६)',
      indexSub:
        'कोशिकीय खनिज सिद्धांत व पोटेंसी विज्ञान से लेकर सभी १२ ऊतक लवण, बायो-कॉम्बिनेशन (BC 1–28), चेहरा निदान और पारिवारिक प्राथमिक चिकित्सा तक क्रमबद्ध अध्ययन।',
      openLesson: 'पाठ खोलें',
      ch1: 'अध्याय 01: परिचय',
      ch2: 'अध्याय 02: पोटेंसी',
      ch3: 'अध्याय 03: 12 लवण',
      ch4: 'अध्याय 04: बायो 1–28',
      ch5: 'अध्याय 05: चेहरा व जीभ',
      ch6: 'अध्याय 06: प्राथमिक चिकित्सा',
      chapters: [
        {
          id: 1 as StudyChapterSelection,
          num: '01',
          title: 'बायोकेमिक चिकित्सा पद्धति क्या है?',
          summary: 'डॉ. शूस्लर की १८७३ की खोज, जीवित कोशिकाएं, कमी का सिद्धांत तथा होम्योपैथी से तुलना।',
          Icon: BookOpen,
        },
        {
          id: 2 as StudyChapterSelection,
          num: '02',
          title: 'पोटेंसी का विज्ञान, दवा लेने के नियम और परहेज',
          summary: '१:९ दशमलव शक्ति, वयस्क/बच्चों/शिशुओं की खुराक, ढक्कन से जीभ तक विधि व १५ मिनट परहेज।',
          Icon: FlaskConical,
        },
        {
          id: 3 as StudyChapterSelection,
          num: '03',
          title: 'सभी 12 टिशू सॉल्ट्स का संपूर्ण परिचय',
          summary: 'रंग-संकेतित अंग चित्रों, मुख्य कार्य, लक्षण, परिस्थितियों व नुस्खा जोड़ने की सुविधा सहित।',
          Icon: Sparkles,
        },
        {
          id: 4 as StudyChapterSelection,
          num: '04',
          title: 'बायो-कॉम्बिनेशन (BC 1–28) संपूर्ण निर्देशिका',
          summary: 'सभी २८ संयुक्त योग, घटक ऊतक लवण, मानक खुराक, सावधानी व एक-स्पर्श नुस्खा पर्ची।',
          Icon: Layers,
        },
        {
          id: 5 as StudyChapterSelection,
          num: '05',
          title: 'बायोकेमिक चेहरा एवं जीभ निदान विज्ञान',
          summary: 'संवादात्मक चेहरा क्षेत्र मानचित्र, १२ लवणों के संकेत, जीभ की परत तालिका व सजीव निदान।',
          Icon: ScanFace,
        },
        {
          id: 6 as StudyChapterSelection,
          num: '06',
          title: 'दैनिक जीवन एवं आपातकालीन प्राथमिक चिकित्सा',
          summary: 'आकस्मिक सहायता, ६ आवश्यक औषधियों की किट, ऋतुचर्या व अस्पताल जाने की चेतावनी सीमा।',
          Icon: BriefcaseMedical,
        },
      ],
    },
    pa: {
      indexBtn: 'ਪਾਠਕ੍ਰਮ ਸੂਚੀ',
      indexTitle: 'ਬਾਇਓਕੈਮਿਕ ਵੇਦ ਸੰਪੂਰਨ ਅਧਿਐਨ ਪਾਠਕ੍ਰਮ (ਅਧਿਆਇ ੦੧–੦੬)',
      indexSub:
        'ਸੈੱਲ ਖਣਿਜ ਸਿਧਾਂਤ ਤੇ ਪੋਟੈਂਸੀ ਵਿਗਿਆਨ ਤੋਂ ਲੈ ਕੇ ਸਾਰੇ ੧੨ ਟਿਸ਼ੂ ਲੂਣ, ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ (BC 1–28), ਚਿਹਰਾ ਨਿਦਾਨ ਅਤੇ ਪਰਿਵਾਰਕ ਮੁੱਢਲੀ ਸਹਾਇਤਾ ਤੱਕ ਕ੍ਰਮਵਾਰ ਜਾਣਕਾਰੀ।',
      openLesson: 'ਪਾਠ ਖੋਲ੍ਹੋ',
      ch1: 'ਅਧਿਆਇ 01: ਜਾਣਕਾਰੀ',
      ch2: 'ਅਧਿਆਇ 02: ਪੋਟੈਂਸੀ',
      ch3: 'ਅਧਿਆਇ 03: 12 ਲੂਣ',
      ch4: 'ਅਧਿਆਇ 04: ਬਾਇਓ 1–28',
      ch5: 'ਅਧਿਆਇ 05: ਚਿਹਰਾ ਤੇ ਜੀਭ',
      ch6: 'ਅਧਿਆਇ 06: ਮੁੱਢਲੀ ਸਹਾਇਤਾ',
      chapters: [
        {
          id: 1 as StudyChapterSelection,
          num: '01',
          title: 'ਬਾਇਓਕੈਮਿਕ ਚਿਕਿਤਸਾ ਪ੍ਰਣਾਲੀ ਕੀ ਹੈ?',
          summary: 'ਡਾ. ਸ਼ੂਸਲਰ ਦੀ ੧੮੭੩ ਦੀ ਖੋਜ, ਜੀਵਤ ਸੈੱਲ, ਘਾਟ ਦੀ ਪੂਰਤੀ ਦਾ ਸਿਧਾਂਤ ਅਤੇ ਹੋਮਿਓਪੈਥੀ ਨਾਲ ਤੁਲਨਾ।',
          Icon: BookOpen,
        },
        {
          id: 2 as StudyChapterSelection,
          num: '02',
          title: 'ਪੋਟੈਂਸੀ ਦਾ ਵਿਗਿਆਨ, ਦਵਾਈ ਲੈਣ ਦੇ ਨਿਯਮ ਅਤੇ ਪਰਹੇਜ਼',
          summary: '੧:੯ ਦਸ਼ਮਲਵ ਤਾਕਤ, ਉਮਰ ਅਨੁਸਾਰ ਖੁਰਾਕ, ਢੱਕਣ ਤੋਂ ਜੀਭ ਤੱਕ ਵਿਧੀ ਅਤੇ ੧੫ ਮਿੰਟ ਪਰਹੇਜ਼।',
          Icon: FlaskConical,
        },
        {
          id: 3 as StudyChapterSelection,
          num: '03',
          title: 'ਸਾਰੇ 12 ਟਿਸ਼ੂ ਲੂਣਾਂ ਦੀ ਸੰਪੂਰਨ ਜਾਣਕਾਰੀ',
          summary: 'ਰੰਗ-ਸੰਕੇਤਕ ਤਸਵੀਰਾਂ, ਮੁੱਖ ਕੰਮ, ਲੱਛਣ, ਹਾਲਤਾਂ ਅਤੇ ਨੁਸਖ਼ਾ ਪਰਚੀ ਸੁਵਿਧਾ ਸਮੇਤ।',
          Icon: Sparkles,
        },
        {
          id: 4 as StudyChapterSelection,
          num: '04',
          title: 'ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ (BC 1–28) ਸੰਪੂਰਨ ਨਿਰਦੇਸ਼ਿਕਾ',
          summary: 'ਸਾਰੇ ੨੮ ਮਿਸ਼ਰਣ, ਸਹਾਇਕ ਟਿਸ਼ੂ ਲੂਣ, ਮਿਆਰੀ ਖੁਰਾਕ, ਸਾਵਧਾਨੀ ਅਤੇ ਤੁਰੰਤ ਨੁਸਖ਼ਾ ਪਰਚੀ।',
          Icon: Layers,
        },
        {
          id: 5 as StudyChapterSelection,
          num: '05',
          title: 'ਬਾਇਓਕੈਮਿਕ ਚਿਹਰਾ ਅਤੇ ਜੀਭ ਨਿਦਾਨ ਵਿਗਿਆਨ',
          summary: 'ਚਿਹਰਾ ਭਾਗ ਨਕਸ਼ਾ, ੧੨ ਲੂਣਾਂ ਦੇ ਸੰਕੇਤ, ਜੀਭ ਦੀ ਪਰਤ ਸਾਰਣੀ ਅਤੇ ਲਾਈਵ ਨਿਦਾਨ ਪਹੁੰਚ।',
          Icon: ScanFace,
        },
        {
          id: 6 as StudyChapterSelection,
          num: '06',
          title: 'ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਅਤੇ ਐਮਰਜੈਂਸੀ ਮੁੱਢਲੀ ਸਹਾਇਤਾ',
          summary: 'ਤੁਰੰਤ ਸਹਾਇਤਾ, ੬ ਜ਼ਰੂਰੀ ਦਵਾਈਆਂ ਦੀ ਕਿੱਟ, ਰੁੱਤ ਨਿਯਮ ਅਤੇ ਹਸਪਤਾਲ ਜਾਣ ਦੀ ਚੇਤਾਵਨੀ।',
          Icon: BriefcaseMedical,
        },
      ],
    },
  }[lang];

  const handleSelectChapter = (chapter: StudyChapterSelection) => {
    if (chapter === activeChapter) return;
    stopTts();
    playChime?.();
    setActiveChapter(chapter);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full space-y-4">
      {/* Chapter Switcher Navigation */}
      <nav
        aria-label="Study Chapters"
        className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 p-1.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]"
      >
        <button
          type="button"
          onClick={() => handleSelectChapter('index')}
          aria-pressed={activeChapter === 'index'}
          className={`min-h-[44px] px-2.5 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            activeChapter === 'index'
              ? 'bg-[var(--accent-primary)] text-white shadow-sm'
              : 'bg-[var(--bg-card-sub)] text-[var(--text-main)] hover:border-amber-500 border border-transparent'
          }`}
        >
          <LayoutGrid className="w-4 h-4 shrink-0" />
          <span className="truncate">{labels.indexBtn}</span>
        </button>

        {[
          { id: 1 as const, label: labels.ch1, Icon: BookOpen },
          { id: 2 as const, label: labels.ch2, Icon: FlaskConical },
          { id: 3 as const, label: labels.ch3, Icon: Sparkles },
          { id: 4 as const, label: labels.ch4, Icon: Layers },
          { id: 5 as const, label: labels.ch5, Icon: ScanFace },
          { id: 6 as const, label: labels.ch6, Icon: BriefcaseMedical },
        ].map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => handleSelectChapter(id)}
            aria-pressed={activeChapter === id}
            className={`min-h-[44px] px-2.5 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              activeChapter === id
                ? 'bg-[var(--accent-primary)] text-white shadow-sm'
                : 'bg-[var(--bg-card-sub)] text-[var(--text-main)] hover:border-amber-500 border border-transparent'
            }`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span className="truncate">{label}</span>
          </button>
        ))}
      </nav>

      {/* Course Index Grid */}
      {activeChapter === 'index' && (
        <div className="w-full pb-16 space-y-5">
          <header className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 sm:p-6 flex items-start gap-4">
            <img
              src="/images/biochemic-lotus-mortar-3d.png"
              alt={labels.indexTitle}
              className="w-14 h-14 rounded-2xl border border-amber-500/35 bg-transparent object-contain p-1 shrink-0"
            />
            <div className="space-y-1">
              <h1 className="text-lg sm:text-2xl font-black font-serif text-[var(--text-main)] leading-snug">
                {labels.indexTitle}
              </h1>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed max-w-2xl">
                {labels.indexSub}
              </p>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {labels.chapters.map((ch) => {
              const Icon = ch.Icon;
              return (
                <button
                  key={ch.num}
                  type="button"
                  onClick={() => handleSelectChapter(ch.id)}
                  className="p-5 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-500 text-left flex flex-col justify-between gap-3 cursor-pointer transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-lg bg-amber-500/15 border border-amber-500/35 text-[11px] font-extrabold text-amber-900 dark:text-amber-200">
                        {ch.num}
                      </span>
                      <Icon className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
                    </div>
                    <h2 className="text-base font-black font-serif text-[var(--text-main)] leading-snug">
                      {ch.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                      {ch.summary}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
                    <span>{labels.openLesson}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {activeChapter === 1 && (
        <VaultStudyChapter01
          lang={lang}
          onNavigateVault={onNavigateVault}
          onSelectChapter={handleSelectChapter}
          playChime={playChime}
        />
      )}

      {activeChapter === 2 && (
        <VaultStudyChapter02
          lang={lang}
          onSelectChapter={handleSelectChapter}
          onNavigateVault={onNavigateVault}
          playChime={playChime}
        />
      )}

      {activeChapter === 3 && (
        <VaultStudyChapter03
          lang={lang}
          onSelectChapter={handleSelectChapter}
          onNavigateVault={onNavigateVault}
          onFillCaseForm={onFillCaseForm}
          playChime={playChime}
        />
      )}

      {activeChapter === 4 && (
        <VaultStudyChapter04
          lang={lang}
          onSelectChapter={handleSelectChapter}
          onNavigateVault={onNavigateVault}
          onFillCaseForm={onFillCaseForm}
          playChime={playChime}
        />
      )}

      {activeChapter === 5 && (
        <VaultStudyChapter05
          lang={lang}
          onSelectChapter={handleSelectChapter}
          onNavigateVault={onNavigateVault}
          playChime={playChime}
        />
      )}

      {activeChapter === 6 && (
        <VaultStudyChapter06
          lang={lang}
          onSelectChapter={handleSelectChapter}
          onNavigateVault={onNavigateVault}
          playChime={playChime}
        />
      )}
    </div>
  );
};
