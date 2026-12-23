import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Download,
  RotateCcw,
  Share2,
  XCircle,
} from 'lucide-react';
import { Language } from '../types';
import { ACADEMY_QUIZ_QUESTIONS } from '../data/academyQuizData';
import { StudyChapterSelection } from './VaultStudyChapter06';
import { fireCanvasConfetti } from '../utils/confetti';

interface VaultStudyAcademyQuizProps {
  lang: Language;
  onBackToDashboard: () => void;
  onOpenChapter: (chapter: StudyChapterSelection) => void;
  onSaveBestResult: (score: number, total: number) => void;
  playChime?: () => void;
}

const OPTION_KEYS = ['A', 'B', 'C', 'D'] as const;

export const VaultStudyAcademyQuiz: React.FC<VaultStudyAcademyQuizProps> = ({
  lang,
  onBackToDashboard,
  onOpenChapter,
  onSaveBestResult,
  playChime,
}) => {
  const totalQuestions = ACADEMY_QUIZ_QUESTIONS.length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [learnerName, setLearnerName] = useState('');
  const [shareMessage, setShareMessage] = useState<string | null>(null);
  const [isGeneratingBadge, setIsGeneratingBadge] = useState(false);

  const labels = {
    en: {
      backDashboard: 'Back to Course Dashboard',
      quizTitle: 'Knowledge Quiz',
      quizSubtitle: '50-Question Comprehensive Self-Assessment · Chapters 01–06',
      questionWord: 'Question',
      ofWord: 'of',
      answeredLabel: 'Answered',
      scoreLiveLabel: 'Current Score',
      chapterTag: 'Chapter',
      correctTitle: 'Correct Answer',
      wrongTitle: 'Incorrect Selection',
      prevBtn: 'Previous',
      nextBtn: 'Next Question',
      finishBtn: 'Finish & View Score',
      summaryTitle: 'Knowledge Assessment Complete',
      passedMsg: 'Congratulations! You scored 70% or higher and earned the Biochemic Veda Learner Badge.',
      belowPassMsg: 'You scored below 70%. Review the recommended chapters below and try again to unlock your Learner Badge.',
      totalScoreLabel: 'Final Score',
      accuracyLabel: 'Accuracy',
      passThresholdLabel: 'Pass Mark: 70% (35/50)',
      chapterBreakdownTitle: 'Chapter-by-Chapter Performance',
      openChapterBtn: 'Review Chapter',
      badgeCardEyebrow: 'Official Self-Assessment Recognition',
      badgeTitle: 'Biochemic Veda Learner Badge',
      badgePresentedTo: 'Awarded to Dedicated Learner',
      badgeDefaultLearner: 'Biochemic Veda Scholar',
      badgeDescription:
        'Successfully completed the 50-question comprehensive self-assessment across Chapters 01–06 with 70% or higher accuracy.',
      nameInputLabel: 'Learner Name for Badge (Optional)',
      nameInputPlaceholder: 'Enter your name...',
      downloadBadgeBtn: 'Download Badge',
      shareBadgeBtn: 'Share Badge',
      copiedFeedback: 'Achievement summary copied to clipboard.',
      sharedFeedback: 'Badge shared cleanly.',
      retakeBtn: 'Retake 50-Question Quiz',
      jumpUnanswered: 'Go to Next Unanswered',
    },
    hi: {
      backDashboard: 'अध्ययन केंद्र पर लौटें',
      quizTitle: 'ज्ञान परीक्षा',
      quizSubtitle: '५० प्रश्नों का संपूर्ण स्व-मूल्यांकन · अध्याय ०१–०६',
      questionWord: 'प्रश्न',
      ofWord: 'में से',
      answeredLabel: 'उत्तरित',
      scoreLiveLabel: 'वर्तमान अंक',
      chapterTag: 'अध्याय',
      correctTitle: 'सही उत्तर',
      wrongTitle: 'गलत विकल्प',
      prevBtn: 'पिछला प्रश्न',
      nextBtn: 'अगला प्रश्न',
      finishBtn: 'परीक्षा पूर्ण करें व परिणाम देखें',
      summaryTitle: 'ज्ञान परीक्षा परिणाम',
      passedMsg: 'बधाई हो! आपने ७०% या अधिक अंक प्राप्त कर "बायोकेमिक वेद शिक्षार्थी सम्मान पदक" अर्जित किया है।',
      belowPassMsg: 'आपका स्कोर ७०% से कम है। कृपया संबंधित अध्यायों को पुनः पढ़ें और सम्मान पदक हेतु दोबारा प्रयास करें।',
      totalScoreLabel: 'कुल अंक',
      accuracyLabel: 'सटीकता',
      passThresholdLabel: 'उत्तीर्ण मानक: ७०% (३५/५०)',
      chapterBreakdownTitle: 'अध्याय-वार प्रदर्शन विवरण',
      openChapterBtn: 'अध्याय देखें',
      badgeCardEyebrow: 'स्व-मूल्यांकन सम्मान प्रमाण',
      badgeTitle: 'बायोकेमिक वेद शिक्षार्थी सम्मान पदक',
      badgePresentedTo: 'समर्पित शिक्षार्थी को समर्पित',
      badgeDefaultLearner: 'बायोकेमिक वेद साधक',
      badgeDescription:
        'अध्याय ०१–०६ के ५० प्रश्नों की संपूर्ण ज्ञान परीक्षा को ७०% या उससे अधिक सटीकता के साथ सफलतापूर्वक उत्तीर्ण किया।',
      nameInputLabel: 'पदक पर नाम लिखें (वैकल्पिक)',
      nameInputPlaceholder: 'अपना नाम दर्ज करें...',
      downloadBadgeBtn: 'पदक डाउनलोड करें',
      shareBadgeBtn: 'पदक साझा करें',
      copiedFeedback: 'उपलब्धि संदेश क्लिपबोर्ड पर सहेजा गया।',
      sharedFeedback: 'सम्मान पदक सफलतापूर्वक साझा किया गया।',
      retakeBtn: '५० प्रश्नों की परीक्षा पुनः दें',
      jumpUnanswered: 'अगले अनुत्तरित प्रश्न पर जाएं',
    },
    pa: {
      backDashboard: 'ਅਧਿਐਨ ਕੇਂਦਰ ਤੇ ਵਾਪਸ ਜਾਓ',
      quizTitle: 'ਗਿਆਨ ਪ੍ਰੀਖਿਆ',
      quizSubtitle: '੫੦ ਸਵਾਲਾਂ ਦਾ ਸੰਪੂਰਨ ਸਵੈ-ਮੁਲਾਂਕਣ · ਅਧਿਆਇ ੦੧–੦੬',
      questionWord: 'ਸਵਾਲ',
      ofWord: 'ਵਿੱਚੋਂ',
      answeredLabel: 'ਜਵਾਬ ਦਿੱਤੇ',
      scoreLiveLabel: 'ਮੌਜੂਦਾ ਅੰਕ',
      chapterTag: 'ਅਧਿਆਇ',
      correctTitle: 'ਸਹੀ ਜਵਾਬ',
      wrongTitle: 'ਗਲਤ ਚੋਣ',
      prevBtn: 'ਪਿਛਲਾ ਸਵਾਲ',
      nextBtn: 'ਅਗਲਾ ਸਵਾਲ',
      finishBtn: 'ਪ੍ਰੀਖਿਆ ਪੂਰੀ ਕਰੋ ਤੇ ਨਤੀਜਾ ਦੇਖੋ',
      summaryTitle: 'ਗਿਆਨ ਪ੍ਰੀਖਿਆ ਨਤੀਜਾ',
      passedMsg: 'ਵਧਾਈਆਂ! ਤੁਸੀਂ ੭੦% ਜਾਂ ਵੱਧ ਅੰਕ ਪ੍ਰਾਪਤ ਕਰਕੇ "ਬਾਇਓਕੈਮਿਕ ਵੇਦ ਸਿੱਖਿਆਰਥੀ ਸਨਮਾਨ ਚਿੰਨ੍ਹ" ਹਾਸਲ ਕੀਤਾ ਹੈ।',
      belowPassMsg: 'ਤੁਹਾਡਾ ਸਕੋਰ ੭੦% ਤੋਂ ਘੱਟ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਹੇਠਾਂ ਦਿੱਤੇ ਅਧਿਆਇ ਦੁਬਾਰਾ ਪੜ੍ਹੋ ਅਤੇ ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
      totalScoreLabel: 'ਕੁੱਲ ਅੰਕ',
      accuracyLabel: 'ਸ਼ੁੱਧਤਾ',
      passThresholdLabel: 'ਪਾਸ ਮਾਪਦੰਡ: ੭੦% (੩੫/੫੦)',
      chapterBreakdownTitle: 'ਅਧਿਆਇ ਅਨੁਸਾਰ ਪ੍ਰਦਰਸ਼ਨ ਵੇਰਵਾ',
      openChapterBtn: 'ਅਧਿਆਇ ਖੋਲ੍ਹੋ',
      badgeCardEyebrow: 'ਸਵੈ-ਮੁਲਾਂਕਣ ਸਨਮਾਨ ਪ੍ਰਮਾਣ',
      badgeTitle: 'ਬਾਇਓਕੈਮਿਕ ਵੇਦ ਸਿੱਖਿਆਰਥੀ ਸਨਮਾਨ ਚਿੰਨ੍ਹ',
      badgePresentedTo: 'ਸਮਰਪਿਤ ਸਿੱਖਿਆਰਥੀ ਨੂੰ ਭੇਟ',
      badgeDefaultLearner: 'ਬਾਇਓਕੈਮਿਕ ਵੇਦ ਸਾਧਕ',
      badgeDescription:
        'ਅਧਿਆਇ ੦੧–੦੬ ਦੇ ੫੦ ਸਵਾਲਾਂ ਦੀ ਸੰਪੂਰਨ ਗਿਆਨ ਪ੍ਰੀਖਿਆ ਨੂੰ ੭੦% ਜਾਂ ਇਸ ਤੋਂ ਵੱਧ ਸ਼ੁੱਧਤਾ ਨਾਲ ਸਫਲਤਾਪੂਰਵਕ ਪੂਰਾ ਕੀਤਾ।',
      nameInputLabel: 'ਸਨਮਾਨ ਚਿੰਨ੍ਹ ਉੱਤੇ ਨਾਮ (ਵਿਕਲਪਿਕ)',
      nameInputPlaceholder: 'ਆਪਣਾ ਨਾਮ ਲਿਖੋ...',
      downloadBadgeBtn: 'ਸਨਮਾਨ ਚਿੰਨ੍ਹ ਡਾਊਨਲੋਡ ਕਰੋ',
      shareBadgeBtn: 'ਸਨਮਾਨ ਚਿੰਨ੍ਹ ਸਾਂਝਾ ਕਰੋ',
      copiedFeedback: 'ਪ੍ਰਾਪਤੀ ਵੇਰਵਾ ਕਲਿੱਪਬੋਰਡ ਤੇ ਕਾਪੀ ਹੋ ਗਿਆ।',
      sharedFeedback: 'ਸਨਮਾਨ ਚਿੰਨ੍ਹ ਸਫਲਤਾਪੂਰਵਕ ਸਾਂਝਾ ਕੀਤਾ ਗਿਆ।',
      retakeBtn: '੫੦ ਸਵਾਲਾਂ ਦੀ ਪ੍ਰੀਖਿਆ ਦੁਬਾਰਾ ਦਿਓ',
      jumpUnanswered: 'ਅਗਲੇ ਬਿਨਾਂ ਜਵਾਬ ਵਾਲੇ ਸਵਾਲ ਤੇ ਜਾਓ',
    },
  }[lang];

  const currentQuestion = ACADEMY_QUIZ_QUESTIONS[currentIndex];
  const selectedOption = answers[currentQuestion.id];
  const hasAnsweredCurrent = typeof selectedOption === 'number';
  const answeredCount = Object.keys(answers).length;

  const correctCount = useMemo(() => {
    return ACADEMY_QUIZ_QUESTIONS.reduce((acc, q) => {
      return answers[q.id] === q.correctIndex ? acc + 1 : acc;
    }, 0);
  }, [answers]);

  const percentage = Math.round((correctCount / totalQuestions) * 100);
  const passedBadge = percentage >= 70;

  const chapterBreakdown = useMemo(() => {
    return ([1, 2, 3, 4, 5, 6] as const).map((ch) => {
      const qs = ACADEMY_QUIZ_QUESTIONS.filter((q) => q.chapter === ch);
      const right = qs.filter((q) => answers[q.id] === q.correctIndex).length;
      return {
        chapter: ch,
        total: qs.length,
        correct: right,
        pct: Math.round((right / qs.length) * 100),
      };
    });
  }, [answers]);

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnsweredCurrent) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));
    if (optionIndex === currentQuestion.correctIndex) {
      playChime?.();
    }
  };

  const handleCompleteQuiz = () => {
    setIsCompleted(true);
    onSaveBestResult(correctCount, totalQuestions);
    if (percentage >= 70) {
      fireCanvasConfetti(0.5, 0.45);
      playChime?.();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextOrFinish = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
      playChime?.();
      return;
    }
    handleCompleteQuiz();
  };

  const handleJumpNextUnanswered = () => {
    const nextIdx = ACADEMY_QUIZ_QUESTIONS.findIndex((q, idx) => idx > currentIndex && typeof answers[q.id] !== 'number');
    if (nextIdx !== -1) {
      setCurrentIndex(nextIdx);
      return;
    }
    const firstIdx = ACADEMY_QUIZ_QUESTIONS.findIndex((q) => typeof answers[q.id] !== 'number');
    if (firstIdx !== -1) {
      setCurrentIndex(firstIdx);
    }
  };

  const handleRetakeQuiz = () => {
    setAnswers({});
    setCurrentIndex(0);
    setIsCompleted(false);
    setShareMessage(null);
    playChime?.();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderBadgeCanvasBlob = async (): Promise<Blob | null> => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // Warm parchment background
    const grad = ctx.createLinearGradient(0, 0, 1200, 800);
    grad.addColorStop(0, '#FDF8EB');
    grad.addColorStop(0.5, '#F4ECD8');
    grad.addColorStop(1, '#EFE2C3');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1200, 800);

    // Sacred double border
    ctx.strokeStyle = '#B8860B';
    ctx.lineWidth = 8;
    ctx.strokeRect(28, 28, 1144, 744);
    ctx.strokeStyle = '#8B5E00';
    ctx.lineWidth = 2;
    ctx.strokeRect(46, 46, 1108, 708);

    // Subtle lotus emblem load
    await new Promise<void>((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        ctx.save();
        ctx.beginPath();
        ctx.arc(600, 140, 56, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#D97706';
        ctx.stroke();
        ctx.drawImage(img, 554, 94, 92, 92);
        ctx.restore();
        resolve();
      };
      img.onerror = () => {
        // Offline vector fallback seal
        ctx.save();
        ctx.beginPath();
        ctx.arc(600, 140, 54, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFBEB';
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#B45309';
        ctx.stroke();
        ctx.fillStyle = '#92400E';
        ctx.font = 'bold 36px serif';
        ctx.textAlign = 'center';
        ctx.fillText('BV', 600, 152);
        ctx.restore();
        resolve();
      };
      img.src = '/images/biochemic-lotus-mortar-3d.png';
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = '#78350F';
    ctx.font = 'bold 24px serif';
    ctx.fillText(labels.badgeCardEyebrow, 600, 238);

    ctx.fillStyle = '#2C1E11';
    ctx.font = 'bold 44px serif';
    ctx.fillText(labels.badgeTitle, 600, 304);

    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(320, 330);
    ctx.lineTo(880, 330);
    ctx.stroke();

    ctx.fillStyle = '#5D4037';
    ctx.font = '24px sans-serif';
    ctx.fillText(labels.badgePresentedTo, 600, 384);

    const displayName = learnerName.trim() || labels.badgeDefaultLearner;
    ctx.fillStyle = '#7C2D12';
    ctx.font = 'bold 46px serif';
    ctx.fillText(displayName, 600, 446);

    ctx.fillStyle = '#3E2723';
    ctx.font = '22px sans-serif';
    const desc = labels.badgeDescription;
    const words = desc.split(' ');
    let line1 = '';
    let line2 = '';
    for (const w of words) {
      if ((line1 + ' ' + w).length < 68) {
        line1 = line1 ? `${line1} ${w}` : w;
      } else {
        line2 = line2 ? `${line2} ${w}` : w;
      }
    }
    ctx.fillText(line1, 600, 514);
    if (line2) {
      ctx.fillText(line2, 600, 548);
    }

    // Score strip
    ctx.fillStyle = '#FFFDF7';
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 2;
    ctx.fillRect(280, 594, 640, 82);
    ctx.strokeRect(280, 594, 640, 82);

    ctx.fillStyle = '#065F46';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText(
      `${labels.totalScoreLabel}: ${correctCount} / ${totalQuestions}   ·   ${percentage}%`,
      600,
      646
    );

    const dateText = new Date().toLocaleDateString(
      lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US'
    );
    ctx.fillStyle = '#5D4037';
    ctx.font = '20px sans-serif';
    ctx.fillText(dateText, 600, 726);

    return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), 'image/png'));
  };

  const handleDownloadBadge = async () => {
    setIsGeneratingBadge(true);
    try {
      const blob = await renderBadgeCanvasBlob();
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'biochemic-veda-learner-badge.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      playChime?.();
    } finally {
      setIsGeneratingBadge(false);
    }
  };

  const handleShareBadge = async () => {
    setIsGeneratingBadge(true);
    setShareMessage(null);
    try {
      const displayName = learnerName.trim() || labels.badgeDefaultLearner;
      const shareText = `${labels.badgeTitle} — ${displayName} (${correctCount}/${totalQuestions} · ${percentage}%)`;
      const blob = await renderBadgeCanvasBlob();

      if (typeof navigator !== 'undefined' && navigator.share) {
        if (blob && navigator.canShare) {
          const file = new File([blob], 'biochemic-veda-learner-badge.png', {
            type: 'image/png',
          });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: labels.badgeTitle,
              text: shareText,
              files: [file],
            });
            setShareMessage(labels.sharedFeedback);
            playChime?.();
            return;
          }
        }
        await navigator.share({
          title: labels.badgeTitle,
          text: shareText,
        });
        setShareMessage(labels.sharedFeedback);
        playChime?.();
        return;
      }

      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
        setShareMessage(labels.copiedFeedback);
        playChime?.();
      }
    } catch {
      // User dismissed share sheet
    } finally {
      setIsGeneratingBadge(false);
    }
  };

  const formatChapterNum = (ch: number) => `0${ch}`;

  if (isCompleted) {
    return (
      <div className="w-full pb-16 space-y-6">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToDashboard}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-500 text-xs sm:text-sm font-bold text-[var(--text-main)] inline-flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>{labels.backDashboard}</span>
          </button>

          <button
            type="button"
            onClick={handleRetakeQuiz}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 text-xs sm:text-sm font-bold text-[var(--text-main)] inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            <span>{labels.retakeBtn}</span>
          </button>
        </div>

        {/* Result Summary Card */}
        <section className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <h2 className="text-xl sm:text-2xl font-black font-serif text-[var(--text-main)]">
                {labels.summaryTitle}
              </h2>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-2xl">
                {passedBadge ? labels.passedMsg : labels.belowPassMsg}
              </p>
            </div>

            <div className="shrink-0 flex items-center gap-4 px-5 py-3.5 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] tabular-nums">
              <div>
                <p className="text-xs text-[var(--text-muted)] font-semibold">
                  {labels.totalScoreLabel}
                </p>
                <p className="text-2xl font-black text-[var(--text-main)]">
                  {correctCount} / {totalQuestions}
                </p>
              </div>
              <div className="h-9 w-px bg-[var(--border-color)]" />
              <div>
                <p className="text-xs text-[var(--text-muted)] font-semibold">
                  {labels.accuracyLabel}
                </p>
                <p
                  className={`text-2xl font-black ${
                    passedBadge
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-amber-700 dark:text-amber-400'
                  }`}
                >
                  {percentage}%
                </p>
              </div>
            </div>
          </div>

          {/* Learner Badge Section (>= 70%) */}
          {passedBadge && (
            <div className="rounded-3xl border-2 border-amber-500/60 bg-amber-500/8 p-5 sm:p-7 space-y-5">
              <div className="flex flex-col md:flex-row items-center gap-5">
                <div className="w-20 h-20 rounded-2xl border border-amber-500/40 bg-[var(--bg-card)] p-2 flex items-center justify-center shrink-0">
                  <img
                    src="/images/biochemic-lotus-mortar-3d.png"
                    alt={labels.badgeTitle}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="text-center md:text-left space-y-1.5 flex-1">
                  <p className="text-xs font-bold text-amber-800 dark:text-amber-300">
                    {labels.badgeCardEyebrow}
                  </p>
                  <h3 className="text-lg sm:text-2xl font-black font-serif text-[var(--text-main)] flex items-center justify-center md:justify-start gap-2">
                    <Award className="w-6 h-6 text-amber-600 shrink-0" />
                    <span>{labels.badgeTitle}</span>
                  </h3>
                  <p className="text-sm font-bold text-[var(--text-main)]">
                    {learnerName.trim() || labels.badgeDefaultLearner}
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {labels.badgeDescription}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-amber-500/25 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="flex-1 max-w-sm space-y-1">
                  <label
                    htmlFor="badge-learner-name"
                    className="block text-xs font-bold text-[var(--text-main)]"
                  >
                    {labels.nameInputLabel}
                  </label>
                  <input
                    id="badge-learner-name"
                    type="text"
                    value={learnerName}
                    onChange={(e) => setLearnerName(e.target.value)}
                    placeholder={labels.nameInputPlaceholder}
                    maxLength={48}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-sm text-[var(--text-main)] focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    disabled={isGeneratingBadge}
                    onClick={handleDownloadBadge}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--accent-primary)] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap disabled:opacity-60"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>{labels.downloadBadgeBtn}</span>
                  </button>

                  <button
                    type="button"
                    disabled={isGeneratingBadge}
                    onClick={handleShareBadge}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--bg-card)] border border-amber-500/50 text-xs sm:text-sm font-bold text-[var(--text-main)] inline-flex items-center gap-2 cursor-pointer whitespace-nowrap disabled:opacity-60"
                  >
                    <Share2 className="w-4 h-4 shrink-0" />
                    <span>{labels.shareBadgeBtn}</span>
                  </button>
                </div>
              </div>

              {shareMessage && (
                <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{shareMessage}</span>
                </p>
              )}
            </div>
          )}

          {/* Chapter-Wise Performance Breakdown */}
          <div className="space-y-3">
            <h3 className="text-sm sm:text-base font-black text-[var(--text-main)]">
              {labels.chapterBreakdownTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {chapterBreakdown.map((item) => (
                <div
                  key={item.chapter}
                  className="p-4 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex items-center justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    <p className="text-xs text-[var(--text-muted)] font-semibold">
                      {labels.chapterTag} {formatChapterNum(item.chapter)}
                    </p>
                    <p className="text-sm font-black text-[var(--text-main)] tabular-nums">
                      {item.correct} / {item.total} · {item.pct}%
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenChapter(item.chapter)}
                    className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-500 text-xs font-bold text-[var(--text-main)] cursor-pointer whitespace-nowrap"
                  >
                    {labels.openChapterBtn}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  const optionsList = currentQuestion.options[lang];
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  return (
    <div className="w-full pb-16 space-y-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToDashboard}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-amber-500 text-xs sm:text-sm font-bold text-[var(--text-main)] inline-flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>{labels.backDashboard}</span>
        </button>

        <div className="flex items-center gap-4 text-xs sm:text-sm font-semibold text-[var(--text-muted)] tabular-nums">
          <span>
            {labels.answeredLabel}: {answeredCount} / {totalQuestions}
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-[var(--text-main)] font-bold">
            {labels.scoreLiveLabel}: {correctCount}
          </span>
        </div>
      </div>

      {/* Main Question Card */}
      <section className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-5 sm:p-7 space-y-5">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)] font-semibold">
            <span>
              {labels.quizTitle} · {labels.chapterTag} {formatChapterNum(currentQuestion.chapter)}
            </span>
            <span className="tabular-nums text-[var(--text-main)] font-bold">
              {labels.questionWord} {currentIndex + 1} {labels.ofWord} {totalQuestions}
            </span>
          </div>

          <div
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            className="w-full h-2.5 rounded-full bg-[var(--bg-card-sub)] overflow-hidden"
          >
            <div
              className="h-full bg-[var(--accent-primary)] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <p className="text-xs text-[var(--text-muted)]">{labels.quizSubtitle}</p>
        </div>

        <h2 className="text-base sm:text-xl font-black font-serif text-[var(--text-main)] leading-snug">
          {currentQuestion.question[lang]}
        </h2>

        {/* Answer Options */}
        <div className="grid grid-cols-1 gap-3">
          {optionsList.map((optionText, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrectOption = currentQuestion.correctIndex === idx;

            let cardClasses =
              'bg-[var(--bg-card-sub)] border-[var(--border-color)] hover:border-amber-500 text-[var(--text-main)]';
            if (hasAnsweredCurrent) {
              if (isCorrectOption) {
                cardClasses =
                  'bg-emerald-500/12 border-emerald-600/60 text-emerald-950 dark:text-emerald-200';
              } else if (isSelected) {
                cardClasses =
                  'bg-rose-500/12 border-rose-600/60 text-rose-950 dark:text-rose-200';
              } else {
                cardClasses =
                  'bg-[var(--bg-card-sub)] border-[var(--border-color)] text-[var(--text-muted)] opacity-75';
              }
            }

            return (
              <button
                key={OPTION_KEYS[idx]}
                type="button"
                disabled={hasAnsweredCurrent}
                onClick={() => handleSelectOption(idx)}
                className={`w-full min-h-[52px] px-4 py-3 rounded-2xl border text-left flex items-center justify-between gap-3 transition-colors ${
                  hasAnsweredCurrent ? 'cursor-default' : 'cursor-pointer'
                } ${cardClasses}`}
              >
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-xs font-black flex items-center justify-center shrink-0 tabular-nums">
                    {OPTION_KEYS[idx]}
                  </span>
                  <span className="text-sm sm:text-base font-semibold leading-snug">
                    {optionText}
                  </span>
                </div>

                {hasAnsweredCurrent && isCorrectOption && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                )}
                {hasAnsweredCurrent && isSelected && !isCorrectOption && (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Explanation */}
        {hasAnsweredCurrent && (
          <div
            className={`p-4 sm:p-5 rounded-2xl border space-y-1.5 ${
              selectedOption === currentQuestion.correctIndex
                ? 'bg-emerald-500/10 border-emerald-600/40'
                : 'bg-amber-500/10 border-amber-600/40'
            }`}
          >
            <p className="text-xs sm:text-sm font-black flex items-center gap-2 text-[var(--text-main)]">
              {selectedOption === currentQuestion.correctIndex ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{labels.correctTitle}</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{labels.wrongTitle}</span>
                </>
              )}
            </p>
            <p className="text-xs sm:text-sm text-[var(--text-main)] leading-relaxed">
              {currentQuestion.explanation[lang]}
            </p>
          </div>
        )}

        {/* Navigation Footer */}
        <div className="pt-3 border-t border-[var(--border-color)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs sm:text-sm font-bold text-[var(--text-main)] inline-flex items-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>{labels.prevBtn}</span>
            </button>

            {answeredCount < totalQuestions && !hasAnsweredCurrent && (
              <button
                type="button"
                onClick={handleJumpNextUnanswered}
                className="min-h-[44px] px-3 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
              >
                {labels.jumpUnanswered}
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {answeredCount === totalQuestions && currentIndex < totalQuestions - 1 && (
              <button
                type="button"
                onClick={handleCompleteQuiz}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap"
              >
                {labels.finishBtn}
              </button>
            )}

            <button
              type="button"
              onClick={handleNextOrFinish}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-[var(--accent-primary)] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>
                {currentIndex === totalQuestions - 1 ? labels.finishBtn : labels.nextBtn}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
