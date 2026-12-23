import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  BriefcaseMedical,
  CheckCircle2,
  Circle,
  ClipboardCheck,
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
import { VaultStudyAcademyQuiz } from './VaultStudyAcademyQuiz';

type AcademyView = StudyChapterSelection | 'quiz';

const COMPLETED_STORAGE_KEY = 'biochemic_veda_completed_chapters_v1';
const QUIZ_BEST_STORAGE_KEY = 'biochemic_veda_academy_quiz_best_v1';

interface QuizBestScore {
  score: number;
  total: number;
  pct: number;
}

interface VaultStudyHubProps {
  lang: Language;
  onNavigateVault: (tab: VaultTab, saltId?: string) => void;
  onFillCaseForm?: (prefill: AssistantCaseFormPrefill) => void;
  playChime?: () => void;
}

const ChapterSvgIcon: React.FC<{ chapter: 1 | 2 | 3 | 4 | 5 | 6 }> = ({ chapter }) => {
  switch (chapter) {
    case 1:
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
          <circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="9" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="24" cy="24" r="3.2" fill="currentColor" />
          <ellipse cx="24" cy="24" rx="17" ry="7" transform="rotate(30 24 24)" fill="none" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.65" />
          <ellipse cx="24" cy="24" rx="17" ry="7" transform="rotate(-30 24 24)" fill="none" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.65" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
          <path d="M18 8h12M20 8v9l-7 15a5 5 0 0 0 4.5 7h13a5 5 0 0 0 4.5-7l-7-15V8" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M15.5 29h17" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2 2" />
          <circle cx="21" cy="34" r="1.6" fill="currentColor" />
          <circle cx="27" cy="33" r="1.3" fill="currentColor" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
          <circle cx="24" cy="24" r="16" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="24" cy="24" r="5.5" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.6" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <circle
              key={deg}
              cx={24 + Math.cos((deg * Math.PI) / 180) * 12.5}
              cy={24 + Math.sin((deg * Math.PI) / 180) * 12.5}
              r="1.7"
              fill="currentColor"
            />
          ))}
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
          <rect x="9" y="10" width="30" height="28" rx="6" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9 20h30M9 29h30M19 10v28M29 10v28" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.55" />
          <circle cx="14" cy="15" r="1.7" fill="currentColor" />
          <circle cx="24" cy="24.5" r="1.7" fill="currentColor" />
          <circle cx="34" cy="33.5" r="1.7" fill="currentColor" />
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
          <path d="M24 8c-8.5 0-13.5 6.5-13.5 15.5C10.5 32.5 16.5 40 24 40s13.5-7.5 13.5-16.5C37.5 14.5 32.5 8 24 8Z" fill="currentColor" fillOpacity="0.09" stroke="currentColor" strokeWidth="1.8" />
          <path d="M16.5 21.5c1.5-1.2 3.5-1.2 5 0M26.5 21.5c1.5-1.2 3.5-1.2 5 0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M24 22v5.5M20 32.5c2.5 1.8 5.5 1.8 8 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 6:
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
          <rect x="8" y="15" width="32" height="23" rx="5" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.8" />
          <path d="M18 15v-3.5A2.5 2.5 0 0 1 20.5 9h7a2.5 2.5 0 0 1 2.5 2.5V15" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M24 21v11M18.5 26.5h11" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
  }
};

export const VaultStudyHub: React.FC<VaultStudyHubProps> = ({
  lang,
  onNavigateVault,
  onFillCaseForm,
  playChime,
}) => {
  const [activeView, setActiveView] = useState<AcademyView>('index');

  const [completedChapters, setCompletedChapters] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem(COMPLETED_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter((n): n is number => typeof n === 'number' && n >= 1 && n <= 6);
      }
    } catch {
      // ignore localStorage read errors
    }
    return [];
  });

  const [quizBest, setQuizBest] = useState<QuizBestScore | null>(() => {
    try {
      const raw = localStorage.getItem(QUIZ_BEST_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as QuizBestScore;
      if (
        typeof parsed?.score === 'number' &&
        typeof parsed?.total === 'number' &&
        typeof parsed?.pct === 'number'
      ) {
        return parsed;
      }
    } catch {
      // ignore localStorage read errors
    }
    return null;
  });

  useEffect(() => {
    try {
      localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(completedChapters));
    } catch {
      // ignore localStorage write errors
    }
  }, [completedChapters]);

  const handleToggleCompleted = (chapterNum: number) => {
    setCompletedChapters((prev) => {
      const exists = prev.includes(chapterNum);
      return exists ? prev.filter((n) => n !== chapterNum) : [...prev, chapterNum].sort((a, b) => a - b);
    });
    playChime?.();
  };

  const handleSaveBestResult = (score: number, total: number) => {
    const pct = Math.round((score / total) * 100);
    setQuizBest((prev) => {
      const next: QuizBestScore = !prev || score >= prev.score ? { score, total, pct } : prev;
      try {
        localStorage.setItem(QUIZ_BEST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore localStorage write errors
      }
      return next;
    });
  };

  const completedCount = completedChapters.length;
  const progressPercent = Math.round((completedCount / 6) * 100);

  const labels = {
    en: {
      indexBtn: 'Dashboard',
      quizNavBtn: 'Quiz (50)',
      dashboardTitle: 'Biochemic Veda Academy — Course Dashboard',
      dashboardSub:
        'Master the Biochemic System step by step across 6 structured chapters and test your knowledge with our 50-question Self-Assessment.',
      progressLabel: `${completedCount} of 6 Chapters Completed`,
      markCompletedBtn: 'Mark as Completed',
      completedBtn: 'Completed',
      openLesson: 'Open Lesson',
      chapterPrefix: 'Chapter',
      ch1: 'Ch 01: System',
      ch2: 'Ch 02: Potency',
      ch3: 'Ch 03: 12 Salts',
      ch4: 'Ch 04: BC 1–28',
      ch5: 'Ch 05: Face & Tongue',
      ch6: 'Ch 06: First Aid',
      quizCardTitle: 'Take Knowledge Quiz (50 Questions)',
      quizCardEyebrow: 'Self-Assessment · Chapters 01–06',
      quizCardSub:
        'Test your practical command across Schüssler principles, potency dosing, all 12 Tissue Salts, BC 1–28, facial/tongue diagnosis, and first aid. Score 70% or above to unlock your downloadable Biochemic Veda Learner Badge.',
      quizBestText: quizBest
        ? `Best Score: ${quizBest.score} / ${quizBest.total} (${quizBest.pct}%)`
        : 'Pass Threshold: 70% (35 / 50 Questions)',
      startQuizBtn: 'Start Knowledge Quiz',
      chapters: [
        {
          id: 1 as const,
          num: '01',
          title: 'What is the Biochemic System of Medicine?',
          summary: 'Dr. Schüssler’s 1873 discovery, living cells, Law of Deficiency & Homeopathy comparison.',
        },
        {
          id: 2 as const,
          num: '02',
          title: 'Science of Potency (6X, 12X, 30X), Dosage & Precautions',
          summary: '1:9 decimal scale, adult/child/infant tablet dosage, cap-to-tongue hygiene & 15-minute rule.',
        },
        {
          id: 3 as const,
          num: '03',
          title: 'Complete Guide to All 12 Tissue Salts',
          summary: 'Searchable color-coded directory with organ icons, symptoms, modalities & prescription links.',
        },
        {
          id: 4 as const,
          num: '04',
          title: 'Complete Directory of Bio-Combinations (BC 1–28)',
          summary: 'All 28 compound remedies with constituent salts, indications, caution & 1-click slip prefill.',
        },
        {
          id: 5 as const,
          num: '05',
          title: 'Science of Biochemic Face & Tongue Diagnosis',
          summary: 'Dr. Kurt Hickethier’s Antlitzanalyse facial map, tongue coating colors & live scanner access.',
        },
        {
          id: 6 as const,
          num: '06',
          title: 'Biochemic First Aid & Daily Wellness Guide',
          summary: 'Acute first aid, the 6-remedy family travel kit, seasonal routines & hospital emergencies.',
        },
      ],
    },
    hi: {
      indexBtn: 'अध्ययन केंद्र',
      quizNavBtn: 'ज्ञान परीक्षा (50)',
      dashboardTitle: 'बायोकेमिक वेद अध्ययन केंद्र',
      dashboardSub:
        '६ सुव्यवस्थित अध्यायों के माध्यम से बायोकेमिक चिकित्सा को क्रमबद्ध सीखें और ५० प्रश्नों की ज्ञान परीक्षा द्वारा अपना मूल्यांकन करें।',
      progressLabel: `६ में से ${completedCount} अध्याय पूर्ण`,
      markCompletedBtn: 'पूर्ण चिह्नित करें',
      completedBtn: 'पूर्ण',
      openLesson: 'पाठ खोलें',
      chapterPrefix: 'अध्याय',
      ch1: 'अध्याय 01: परिचय',
      ch2: 'अध्याय 02: पोटेंसी',
      ch3: 'अध्याय 03: 12 लवण',
      ch4: 'अध्याय 04: बायो 1–28',
      ch5: 'अध्याय 05: चेहरा व जीभ',
      ch6: 'अध्याय 06: प्राथमिक चिकित्सा',
      quizCardTitle: 'ज्ञान परीक्षा दें (५० प्रश्न)',
      quizCardEyebrow: 'स्व-मूल्यांकन परीक्षा · अध्याय ०१–०६',
      quizCardSub:
        'शूस्लर सिद्धांत, पोटेंसी खुराक, सभी १२ ऊतक लवण, बायो-कॉम्बिनेशन (BC 1–28), चेहरा-जीभ निदान और प्राथमिक चिकित्सा पर ५० व्यावहारिक प्रश्न हल करें। ७०% या अधिक अंक लाने पर डाउनलोड योग्य शिक्षार्थी सम्मान पदक प्राप्त करें।',
      quizBestText: quizBest
        ? `सर्वश्रेष्ठ स्कोर: ${quizBest.score} / ${quizBest.total} (${quizBest.pct}%)`
        : 'उत्तीर्ण मानक: ७०% (३५ / ५० प्रश्न)',
      startQuizBtn: 'ज्ञान परीक्षा आरंभ करें',
      chapters: [
        {
          id: 1 as const,
          num: '01',
          title: 'बायोकेमिक चिकित्सा पद्धति क्या है?',
          summary: 'डॉ. शूस्लर की १८७३ की खोज, जीवित कोशिकाएं, कमी का सिद्धांत तथा होम्योपैथी से तुलना।',
        },
        {
          id: 2 as const,
          num: '02',
          title: 'पोटेंसी का विज्ञान (6X, 12X, 30X), खुराक और सावधानियां',
          summary: '१:९ दशमलव शक्ति, वयस्क/बच्चों/शिशुओं की खुराक, ढक्कन से जीभ तक विधि व १५ मिनट परहेज।',
        },
        {
          id: 3 as const,
          num: '03',
          title: 'सभी १२ ऊतक लवणों का संपूर्ण परिचय',
          summary: 'रंग-संकेतित अंग चित्रों, मुख्य कार्य, लक्षण, परिस्थितियों व नुस्खा जोड़ने की सुविधा सहित।',
        },
        {
          id: 4 as const,
          num: '04',
          title: 'बायो-कॉम्बिनेशन (BC 1–28) संपूर्ण निर्देशिका',
          summary: 'सभी २८ संयुक्त योग, घटक ऊतक लवण, मानक खुराक, सावधानी व एक-स्पर्श नुस्खा पर्ची।',
        },
        {
          id: 5 as const,
          num: '05',
          title: 'बायोकेमिक चेहरा एवं जीभ निदान विज्ञान',
          summary: 'संवादात्मक चेहरा क्षेत्र मानचित्र, १२ लवणों के संकेत, जीभ की परत तालिका व सजीव निदान।',
        },
        {
          id: 6 as const,
          num: '06',
          title: 'दैनिक जीवन एवं आपातकालीन प्राथमिक चिकित्सा',
          summary: 'आकस्मिक सहायता, ६ आवश्यक औषधियों की किट, ऋतुचर्या व अस्पताल जाने की चेतावनी सीमा।',
        },
      ],
    },
    pa: {
      indexBtn: 'ਅਧਿਐਨ ਕੇਂਦਰ',
      quizNavBtn: 'ਗਿਆਨ ਪ੍ਰੀਖਿਆ (50)',
      dashboardTitle: 'ਬਾਇਓਕੈਮਿਕ ਵੇਦ ਅਧਿਐਨ ਕੇਂਦਰ',
      dashboardSub:
        '੬ ਸੁਚੱਜੇ ਅਧਿਆਵਾਂ ਰਾਹੀਂ ਬਾਇਓਕੈਮਿਕ ਚਿਕਿਤਸਾ ਨੂੰ ਕ੍ਰਮਵਾਰ ਸਿੱਖੋ ਅਤੇ ੫੦ ਸਵਾਲਾਂ ਦੀ ਗਿਆਨ ਪ੍ਰੀਖਿਆ ਨਾਲ ਆਪਣਾ ਮੁਲਾਂਕਣ ਕਰੋ।',
      progressLabel: `੬ ਵਿੱਚੋਂ ${completedCount} ਅਧਿਆਇ ਪੂਰੇ`,
      markCompletedBtn: 'ਪੂਰਾ ਚਿੰਨ੍ਹਿਤ ਕਰੋ',
      completedBtn: 'ਪੂਰਾ',
      openLesson: 'ਪਾਠ ਖੋਲ੍ਹੋ',
      chapterPrefix: 'ਅਧਿਆਇ',
      ch1: 'ਅਧਿਆਇ 01: ਜਾਣਕਾਰੀ',
      ch2: 'ਅਧਿਆਇ 02: ਪੋਟੈਂਸੀ',
      ch3: 'ਅਧਿਆਇ 03: 12 ਲੂਣ',
      ch4: 'ਅਧਿਆਇ 04: ਬਾਇਓ 1–28',
      ch5: 'ਅਧਿਆਇ 05: ਚਿਹਰਾ ਤੇ ਜੀਭ',
      ch6: 'ਅਧਿਆਇ 06: ਮੁੱਢਲੀ ਸਹਾਇਤਾ',
      quizCardTitle: 'ਗਿਆਨ ਪ੍ਰੀਖਿਆ ਦਿਓ (੫੦ ਸਵਾਲ)',
      quizCardEyebrow: 'ਸਵੈ-ਮੁਲਾਂਕਣ ਪ੍ਰੀਖਿਆ · ਅਧਿਆਇ ੦੧–੦੬',
      quizCardSub:
        'ਸ਼ੂਸਲਰ ਸਿਧਾਂਤ, ਪੋਟੈਂਸੀ ਖੁਰਾਕ, ਸਾਰੇ ੧੨ ਟਿਸ਼ੂ ਲੂਣ, ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ (BC 1–28), ਚਿਹਰਾ-ਜੀਭ ਨਿਦਾਨ ਅਤੇ ਮੁੱਢਲੀ ਸਹਾਇਤਾ ਤੇ ੫੦ ਵਿਹਾਰਕ ਸਵਾਲ ਹੱਲ ਕਰੋ। ੭੦% ਜਾਂ ਵੱਧ ਅੰਕ ਲੈ ਕੇ ਡਾਊਨਲੋਡ ਯੋਗ ਸਿੱਖਿਆਰਥੀ ਸਨਮਾਨ ਚਿੰਨ੍ਹ ਪ੍ਰਾਪਤ ਕਰੋ।',
      quizBestText: quizBest
        ? `ਵਧੀਆ ਸਕੋਰ: ${quizBest.score} / ${quizBest.total} (${quizBest.pct}%)`
        : 'ਪਾਸ ਮਾਪਦੰਡ: ੭੦% (੩੫ / ੫੦ ਸਵਾਲ)',
      startQuizBtn: 'ਗਿਆਨ ਪ੍ਰੀਖਿਆ ਸ਼ੁਰੂ ਕਰੋ',
      chapters: [
        {
          id: 1 as const,
          num: '01',
          title: 'ਬਾਇਓਕੈਮਿਕ ਚਿਕਿਤਸਾ ਪ੍ਰਣਾਲੀ ਕੀ ਹੈ?',
          summary: 'ਡਾ. ਸ਼ੂਸਲਰ ਦੀ ੧੮੭੩ ਦੀ ਖੋਜ, ਜੀਵਤ ਸੈੱਲ, ਘਾਟ ਦੀ ਪੂਰਤੀ ਦਾ ਸਿਧਾਂਤ ਅਤੇ ਹੋਮਿਓਪੈਥੀ ਨਾਲ ਤੁਲਨਾ।',
        },
        {
          id: 2 as const,
          num: '02',
          title: 'ਪੋਟੈਂਸੀ ਦਾ ਵਿਗਿਆਨ (6X, 12X, 30X), ਖੁਰਾਕ ਅਤੇ ਸਾਵਧਾਨੀਆਂ',
          summary: '੧:੯ ਦਸ਼ਮਲਵ ਤਾਕਤ, ਉਮਰ ਅਨੁਸਾਰ ਖੁਰਾਕ, ਢੱਕਣ ਤੋਂ ਜੀਭ ਤੱਕ ਵਿਧੀ ਅਤੇ ੧੫ ਮਿੰਟ ਪਰਹੇਜ਼।',
        },
        {
          id: 3 as const,
          num: '03',
          title: 'ਸਾਰੇ ੧੨ ਟਿਸ਼ੂ ਲੂਣਾਂ ਦੀ ਸੰਪੂਰਨ ਜਾਣਕਾਰੀ',
          summary: 'ਰੰਗ-ਸੰਕੇਤਕ ਤਸਵੀਰਾਂ, ਮੁੱਖ ਕੰਮ, ਲੱਛਣ, ਹਾਲਤਾਂ ਅਤੇ ਨੁਸਖ਼ਾ ਪਰਚੀ ਸੁਵਿਧਾ ਸਮੇਤ।',
        },
        {
          id: 4 as const,
          num: '04',
          title: 'ਬਾਇਓ-ਕੰਬੀਨੇਸ਼ਨ (BC 1–28) ਸੰਪੂਰਨ ਨਿਰਦੇਸ਼ਿਕਾ',
          summary: 'ਸਾਰੇ ੨੮ ਮਿਸ਼ਰਣ, ਸਹਾਇਕ ਟਿਸ਼ੂ ਲੂਣ, ਮਿਆਰੀ ਖੁਰਾਕ, ਸਾਵਧਾਨੀ ਅਤੇ ਤੁਰੰਤ ਨੁਸਖ਼ਾ ਪਰਚੀ।',
        },
        {
          id: 5 as const,
          num: '05',
          title: 'ਬਾਇਓਕੈਮਿਕ ਚਿਹਰਾ ਅਤੇ ਜੀਭ ਨਿਦਾਨ ਵਿਗਿਆਨ',
          summary: 'ਚਿਹਰਾ ਭਾਗ ਨਕਸ਼ਾ, ੧੨ ਲੂਣਾਂ ਦੇ ਸੰਕੇਤ, ਜੀਭ ਦੀ ਪਰਤ ਸਾਰਣੀ ਅਤੇ ਲਾਈਵ ਨਿਦਾਨ ਪਹੁੰਚ।',
        },
        {
          id: 6 as const,
          num: '06',
          title: 'ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਅਤੇ ਐਮਰਜੈਂਸੀ ਮੁੱਢਲੀ ਸਹਾਇਤਾ',
          summary: 'ਤੁਰੰਤ ਸਹਾਇਤਾ, ੬ ਜ਼ਰੂਰੀ ਦਵਾਈਆਂ ਦੀ ਕਿੱਟ, ਰੁੱਤ ਨਿਯਮ ਅਤੇ ਹਸਪਤਾਲ ਜਾਣ ਦੀ ਚੇਤਾਵਨੀ।',
        },
      ],
    },
  }[lang];

  const handleSelectView = (view: AcademyView) => {
    if (view === activeView) return;
    stopTts();
    playChime?.();
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectChapter = (chapter: StudyChapterSelection) => {
    handleSelectView(chapter);
  };

  const activeNumericChapter = typeof activeView === 'number' ? activeView : null;
  const isCurrentChapterDone =
    activeNumericChapter !== null && completedChapters.includes(activeNumericChapter);

  return (
    <div className="w-full space-y-4">
      {/* Unified Academy Navigation Strip */}
      <nav
        aria-label="Academy Navigation"
        className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 p-1.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]"
      >
        <button
          type="button"
          onClick={() => handleSelectView('index')}
          aria-pressed={activeView === 'index'}
          className={`min-h-[44px] px-2.5 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            activeView === 'index'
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
        ].map(({ id, label, Icon }) => {
          const isDone = completedChapters.includes(id);
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleSelectView(id)}
              aria-pressed={activeView === id}
              className={`min-h-[44px] px-2.5 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                activeView === id
                  ? 'bg-[var(--accent-primary)] text-white shadow-sm'
                  : 'bg-[var(--bg-card-sub)] text-[var(--text-main)] hover:border-amber-500 border border-transparent'
              }`}
            >
              {isDone ? (
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-500" />
              ) : (
                <Icon className="w-3.5 h-3.5 shrink-0" />
              )}
              <span className="truncate">{label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => handleSelectView('quiz')}
          aria-pressed={activeView === 'quiz'}
          className={`min-h-[44px] px-2.5 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            activeView === 'quiz'
              ? 'bg-[var(--accent-primary)] text-white shadow-sm'
              : 'bg-[var(--bg-card-sub)] text-[var(--text-main)] hover:border-amber-500 border border-transparent'
          }`}
        >
          <ClipboardCheck className="w-4 h-4 shrink-0" />
          <span className="truncate">{labels.quizNavBtn}</span>
        </button>
      </nav>

      {/* Course Dashboard View */}
      {activeView === 'index' && (
        <div className="w-full pb-16 space-y-6">
          {/* Top Emblem & Course Progress Header */}
          <header className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 sm:p-7 space-y-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-16 h-16 rounded-2xl border border-amber-500/40 bg-[var(--bg-card-sub)] p-1.5 flex items-center justify-center shrink-0">
                <img
                  src="/images/biochemic-lotus-mortar-3d.png"
                  alt={labels.dashboardTitle}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="space-y-1 flex-1">
                <h1 className="text-lg sm:text-2xl font-black font-serif text-[var(--text-main)] leading-snug">
                  {labels.dashboardTitle}
                </h1>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed max-w-2xl">
                  {labels.dashboardSub}
                </p>
              </div>
            </div>

            {/* Progress Bar ("X of 6 Chapters Completed") */}
            <div className="p-4 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2.5">
              <div className="flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-[var(--text-main)]">
                <span>{labels.progressLabel}</span>
                <span className="tabular-nums text-amber-800 dark:text-amber-300">
                  {progressPercent}%
                </span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                className="w-full h-3 rounded-full bg-[var(--bg-card)] border border-[var(--border-color)] overflow-hidden"
              >
                <div
                  className="h-full bg-[var(--accent-primary)] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </header>

          {/* 6 Numbered Chapter Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {labels.chapters.map((ch) => {
              const isDone = completedChapters.includes(ch.id);
              return (
                <article
                  key={ch.num}
                  className={`p-5 rounded-3xl bg-[var(--bg-card)] border flex flex-col justify-between gap-4 transition-colors ${
                    isDone
                      ? 'border-emerald-600/50'
                      : 'border-[var(--border-color)] hover:border-amber-500/70'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="text-amber-700 dark:text-amber-400">
                      <ChapterSvgIcon chapter={ch.id} />
                    </div>
                    <div className="space-y-1.5 flex-1">
                      <p className="text-xs font-bold text-[var(--text-muted)] tabular-nums">
                        {labels.chapterPrefix} {ch.num}
                      </p>
                      <h2 className="text-base sm:text-lg font-black font-serif text-[var(--text-main)] leading-snug">
                        {ch.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                        {ch.summary}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-color)] flex flex-wrap items-center justify-between gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleToggleCompleted(ch.id)}
                      aria-pressed={isDone}
                      className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors ${
                        isDone
                          ? 'bg-emerald-500/12 border-emerald-600/55 text-emerald-900 dark:text-emerald-200'
                          : 'bg-[var(--bg-card-sub)] border-[var(--border-color)] text-[var(--text-main)] hover:border-amber-500'
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                      )}
                      <span>{isDone ? labels.completedBtn : labels.markCompletedBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectView(ch.id)}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--accent-primary)] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                    >
                      <span>{labels.openLesson}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Interactive Knowledge Quiz Card (Below Chapter 06) */}
          <section className="rounded-3xl bg-[var(--bg-card)] border-2 border-amber-500/50 p-6 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className="flex items-start gap-4 flex-1">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-700 dark:text-amber-300 shrink-0">
                <Award className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-amber-800 dark:text-amber-300">
                  {labels.quizCardEyebrow}
                </p>
                <h2 className="text-lg sm:text-xl font-black font-serif text-[var(--text-main)] leading-snug">
                  {labels.quizCardTitle}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed max-w-2xl">
                  {labels.quizCardSub}
                </p>
                <p className="text-xs font-bold text-[var(--text-main)] tabular-nums pt-0.5">
                  {labels.quizBestText}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleSelectView('quiz')}
              className="min-h-[48px] px-6 py-2.5 rounded-2xl bg-[var(--accent-primary)] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              <ClipboardCheck className="w-4 h-4 shrink-0" />
              <span>{labels.startQuizBtn}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </section>
        </div>
      )}

      {/* Quick In-Chapter Completion Strip when viewing Chapters 01–06 */}
      {activeNumericChapter !== null && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]">
          <span className="text-xs sm:text-sm font-bold text-[var(--text-main)] tabular-nums">
            {labels.chapterPrefix} 0{activeNumericChapter} · {labels.progressLabel}
          </span>
          <button
            type="button"
            onClick={() => handleToggleCompleted(activeNumericChapter)}
            aria-pressed={isCurrentChapterDone}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors ${
              isCurrentChapterDone
                ? 'bg-emerald-500/12 border-emerald-600/55 text-emerald-900 dark:text-emerald-200'
                : 'bg-[var(--bg-card-sub)] border-[var(--border-color)] text-[var(--text-main)] hover:border-amber-500'
            }`}
          >
            {isCurrentChapterDone ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <Circle className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
            )}
            <span>{isCurrentChapterDone ? labels.completedBtn : labels.markCompletedBtn}</span>
          </button>
        </div>
      )}

      {activeView === 1 && (
        <VaultStudyChapter01
          lang={lang}
          onNavigateVault={onNavigateVault}
          onSelectChapter={handleSelectChapter}
          playChime={playChime}
        />
      )}

      {activeView === 2 && (
        <VaultStudyChapter02
          lang={lang}
          onSelectChapter={handleSelectChapter}
          onNavigateVault={onNavigateVault}
          playChime={playChime}
        />
      )}

      {activeView === 3 && (
        <VaultStudyChapter03
          lang={lang}
          onSelectChapter={handleSelectChapter}
          onNavigateVault={onNavigateVault}
          onFillCaseForm={onFillCaseForm}
          playChime={playChime}
        />
      )}

      {activeView === 4 && (
        <VaultStudyChapter04
          lang={lang}
          onSelectChapter={handleSelectChapter}
          onNavigateVault={onNavigateVault}
          onFillCaseForm={onFillCaseForm}
          playChime={playChime}
        />
      )}

      {activeView === 5 && (
        <VaultStudyChapter05
          lang={lang}
          onSelectChapter={handleSelectChapter}
          onNavigateVault={onNavigateVault}
          playChime={playChime}
        />
      )}

      {activeView === 6 && (
        <VaultStudyChapter06
          lang={lang}
          onSelectChapter={handleSelectChapter}
          onNavigateVault={onNavigateVault}
          playChime={playChime}
        />
      )}

      {activeView === 'quiz' && (
        <VaultStudyAcademyQuiz
          lang={lang}
          onBackToDashboard={() => handleSelectView('index')}
          onOpenChapter={(ch) => handleSelectView(ch)}
          onSaveBestResult={handleSaveBestResult}
          playChime={playChime}
        />
      )}
    </div>
  );
};
