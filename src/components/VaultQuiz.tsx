import React, { useState } from 'react';
import {
  Trophy,
  CheckCircle,
  XCircle,
  Sparkles,
  ArrowRight,
  RotateCcw,
  Zap,
  Info,
  User,
  HeartPulse,
  Flame,
  Award,
} from 'lucide-react';
import { Language, ClinicalCase, TissueSalt } from '../types';
import { CLINICAL_CASES } from '../data/quizData';
import { TISSUE_SALTS } from '../data/saltsData';
import { fireCanvasConfetti } from '../utils/confetti';

interface VaultQuizProps {
  lang: Language;
  playChime?: () => void;
}

export const VaultQuiz: React.FC<VaultQuizProps> = ({ lang, playChime }) => {
  const [currentCaseIndex, setCurrentCaseIndex] = useState(0);
  const [selectedSaltId, setSelectedSaltId] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);

  const activeCase: ClinicalCase = CLINICAL_CASES[currentCaseIndex];

  const handleSelectOption = (saltId: string) => {
    if (hasAnswered) return;

    setSelectedSaltId(saltId);
    setHasAnswered(true);
    setTotalAnswered((prev) => prev + 1);

    const isCorrect = saltId === activeCase.correctSaltId;

    if (isCorrect) {
      setScore((prev) => prev + 1);
      setStreak((prev) => prev + 1);
      // Trigger canvas confetti burst on correct answer!
      fireCanvasConfetti(0.5, 0.6);
      playChime?.();
    } else {
      setStreak(0);
    }
  };

  const handleNextCase = () => {
    setSelectedSaltId(null);
    setHasAnswered(false);
    setCurrentCaseIndex((prev) => (prev + 1) % CLINICAL_CASES.length);
    playChime?.();
  };

  const handleResetQuiz = () => {
    setSelectedSaltId(null);
    setHasAnswered(false);
    setCurrentCaseIndex(0);
    setScore(0);
    setStreak(0);
    setTotalAnswered(0);
    playChime?.();
  };

  // Calculate clinical rank badge
  const getRankBadge = () => {
    if (score >= 6) {
      return {
        title: lang === 'hi' ? 'जैव-चिकित्सा वेदाचार्य' : lang === 'pa' ? 'ਜੈਵਿਕ ਵੇਦਾਚਾਰੀਆ' : 'Master of Biochemic Veda',
        color: 'from-amber-600 to-yellow-600',
        icon: '👑',
      };
    }
    if (score >= 3) {
      return {
        title: lang === 'hi' ? 'लवण विशारद' : lang === 'pa' ? 'ਲੂਣ ਵਿਸ਼ਾਰਦ' : 'Tissue Salt Scholar',
        color: 'from-teal-600 to-emerald-600',
        icon: '📜',
      };
    }
    return {
      title: lang === 'hi' ? 'वैद्य शिक्षार्थी' : lang === 'pa' ? 'ਵੈਦ ਸਿੱਖਿਆਰਥੀ' : 'Vaidya Apprentice',
      color: 'from-stone-600 to-stone-700',
      icon: '🌱',
    };
  };

  const rank = getRankBadge();

  const labels = {
    en: {
      title: 'Gamified Clinical Assessment Clinic',
      sub: 'प्रज्ञा जैव-चिकित्सा प्रश्नोत्तरी ✦ Diagnostic Case Simulator',
      dossier: 'Patient Case Dossier',
      ageGender: 'Demographics',
      complexion: 'Complexion & Habitus',
      chronicSensation: 'Chronic Sensation & Pathology',
      discharge: 'Discharge & Secretions',
      modalities: 'Aggravation & Relief Factors',
      chooseSolution: 'Select the Remedial Tissue Salt:',
      correctNotice: 'Excellent Clinical Diagnosis! Cellular Balance Restored.',
      incorrectNotice: 'Differential Diagnosis Required — See Pathology Analysis Below.',
      anatomicalInsight: 'Anatomical & Cellular Mechanism:',
      nextCase: 'Next Clinical Case',
      restart: 'Reset Clinic',
      scoreLabel: 'Clinical Accuracy',
      streakLabel: 'Current Streak',
    },
    hi: {
      title: 'प्रज्ञा जैव-चिकित्सा प्रश्नोत्तरी',
      sub: 'रोग-निदान नैदानिक सिमुलेटर ✦ वास्तविक रोगी अध्ययन',
      dossier: 'रोगी विवरण व रोग इतिहास',
      ageGender: 'आयु व लिंग',
      complexion: 'शारीरिक गठन व प्रकृति',
      chronicSensation: 'रोग का मुख्य दर्द व अनुभव',
      discharge: 'शारीरिक स्राव व रंग',
      modalities: 'रोग घटना-बढ़ना (घटन-वर्धन)',
      chooseSolution: 'सही ऊतक लवण का चयन करें:',
      correctNotice: 'उत्कृष्ट निदान! कोशिकीय संतुलन स्थापित हुआ।',
      incorrectNotice: 'समीक्षा आवश्यक — नीचे दी गई शारीरिक व्याख्या देखें।',
      anatomicalInsight: 'शारीरिक व कोशिकीय व्याख्या:',
      nextCase: 'अगला रोगी प्रकरण',
      restart: 'पुनः आरंभ करें',
      scoreLabel: 'निदान स्कोर',
      streakLabel: 'सटीकता क्रम',
    },
    pa: {
      title: 'ਪ੍ਰਗਿਆ ਜੈਵਿਕ ਚਿਕਿਤਸਾ ਕਵਿਜ਼',
      sub: 'ਕਲੀਨਿਕਲ ਕੇਸ ਸਿਮੂਲੇਟਰ ✦ ਨਿਦਾਨ ਅਭਿਆਸ',
      dossier: 'ਮਰੀਜ਼ ਦਾ ਵੇਰਵਾ ਤੇ ਹਿਸਟਰੀ',
      ageGender: 'ਉਮਰ ਤੇ ਲਿੰਗ',
      complexion: 'ਸਰੀਰਕ ਦਿੱਖ ਤੇ ਬਣਤਰ',
      chronicSensation: 'ਮੁੱਖ ਦਰਦ ਤੇ ਤਕਲੀਫ਼',
      discharge: 'ਸਰੀਰਕ ਰੇਸ਼ਾ ਤੇ ਰੰਗ',
      modalities: 'ਵਧਣ-ਘਟਣ ਦੇ ਕਾਰਨ',
      chooseSolution: 'ਸਹੀ ਜੈਵਿਕ ਲੂਣ ਚੁਣੋ:',
      correctNotice: 'ਬਹੁਤ ਵਧੀਆ! ਸੈੱਲਾਂ ਦੀ ਸਿਹਤ ਬਹਾਲ ਹੋਈ।',
      incorrectNotice: 'ਦੁਬਾਰਾ ਪਰਖੋ — ਹੇਠਾਂ ਦਿੱਤੀ ਵਿਆਖਿਆ ਪੜ੍ਹੋ।',
      anatomicalInsight: 'ਸਰੀਰਕ ਤੇ ਸੈਲੂਲਰ ਵਿਆਖਿਆ:',
      nextCase: 'ਅਗਲਾ ਕੇਸ',
      restart: 'ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ',
      scoreLabel: 'ਸਕੋਰ',
      streakLabel: 'ਲਗਾਤਾਰ ਸਹੀ',
    },
  }[lang];

  return (
    <div className="w-full pb-16 space-y-4">
      {/* Quiz Dashboard Top Header */}
      <div className="p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1 rounded-md bg-amber-500/10 text-amber-700 text-sm">🏆</span>
              <h2 className="text-base sm:text-lg font-black font-serif text-[var(--text-main)]">
                {labels.title}
              </h2>
            </div>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              {labels.sub}
            </p>
          </div>

          {/* Clinical Rank and Streak Badges */}
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <div className={`px-2.5 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${rank.color} shadow-xs flex items-center gap-1`}>
              <span>{rank.icon}</span>
              <span className="text-[11px]">{rank.title}</span>
            </div>

            <div className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30 flex items-center gap-1">
              <Zap className="w-3 h-3 text-amber-600 fill-amber-600" />
              <span>{streak} Streak</span>
            </div>

            <div className="px-2.5 py-1 rounded-full text-xs font-bold bg-[var(--bg-card-sub)] text-[var(--text-main)] border border-[var(--border-color)]">
              {score} / {totalAnswered}
            </div>
          </div>
        </div>
      </div>

      {/* Case Dossier Presentation Card */}
      <div className="p-4 sm:p-5 rounded-3xl bg-[var(--bg-card)] border-2 border-amber-500/30 shadow-md space-y-4">
        {/* Case Number Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[var(--border-color)]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            <h3 className="text-sm font-black font-serif text-[var(--text-main)]">
              {activeCase.title[lang]}
            </h3>
          </div>
          <span className="text-xs font-mono font-bold text-amber-700 dark:text-amber-400">
            Case #{activeCase.caseNumber} / {CLINICAL_CASES.length}
          </span>
        </div>

        {/* Patient Profile Dossier Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {/* Age & Demographics */}
          <div className="p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex items-start gap-2.5">
            <User className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] uppercase font-bold text-[var(--text-muted)]">
                {labels.ageGender}
              </span>
              <p className="font-semibold text-[var(--text-main)] mt-0.5">
                {activeCase.patientAge} Years • {activeCase.gender[lang]}
              </p>
            </div>
          </div>

          {/* Complexion & Constitution */}
          <div className="p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] uppercase font-bold text-[var(--text-muted)]">
                {labels.complexion}
              </span>
              <p className="text-[var(--text-main)] mt-0.5 leading-relaxed">
                {activeCase.complexion[lang]}
              </p>
            </div>
          </div>

          {/* Chronic Sensation & Pain */}
          <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/20 sm:col-span-2 flex items-start gap-2.5">
            <HeartPulse className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] uppercase font-bold text-red-700 dark:text-red-400">
                {labels.chronicSensation}
              </span>
              <p className="font-bold text-[var(--text-main)] mt-0.5 leading-relaxed">
                {activeCase.chronicSensation[lang]}
              </p>
            </div>
          </div>

          {/* Discharge Color */}
          <div className="p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]">
            <span className="text-[10px] uppercase font-bold text-[var(--text-muted)]">
              {labels.discharge}
            </span>
            <p className="text-[var(--text-main)] mt-0.5 leading-relaxed">
              {activeCase.dischargeType[lang]}
            </p>
          </div>

          {/* Modalities */}
          <div className="p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)]">
            <span className="text-[10px] uppercase font-bold text-[var(--text-muted)]">
              {labels.modalities}
            </span>
            <p className="text-[var(--text-main)] mt-0.5 leading-relaxed">
              {activeCase.modalities[lang]}
            </p>
          </div>
        </div>

        {/* Remedial Selection Grid */}
        <div className="pt-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-3">
            {labels.chooseSolution}
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {activeCase.options.map((saltId) => {
              const salt = TISSUE_SALTS.find((s) => s.id === saltId);
              if (!salt) return null;

              const isSelected = selectedSaltId === saltId;
              const isCorrect = saltId === activeCase.correctSaltId;

              let buttonStyle = 'bg-[var(--bg-card-sub)] border-[var(--border-color)] hover:border-amber-400';
              if (hasAnswered) {
                if (isCorrect) {
                  buttonStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-900 dark:text-emerald-200 ring-2 ring-emerald-400';
                } else if (isSelected) {
                  buttonStyle = 'bg-rose-500/20 border-rose-500 text-rose-900 dark:text-rose-200 ring-2 ring-rose-400';
                } else {
                  buttonStyle = 'opacity-50 border-[var(--border-color)]';
                }
              }

              return (
                <button
                  key={saltId}
                  onClick={() => handleSelectOption(saltId)}
                  disabled={hasAnswered}
                  className={`p-3 rounded-2xl border text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${buttonStyle}`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl p-1 bg-white border border-amber-300/40 shrink-0">
                      <img
                        src={salt.svgPath}
                        alt={salt.latinName}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono font-bold text-amber-700">
                          #{salt.number}
                        </span>
                        <span className="text-[10px] font-mono font-bold px-1 rounded bg-[var(--bg-card)] border border-[var(--border-color)]">
                          {salt.chemicalFormula}
                        </span>
                      </div>
                      <h5 className="text-xs font-bold text-[var(--text-main)]">
                        {salt.latinName}
                      </h5>
                      <span className="text-[11px] text-[var(--text-muted)]">
                        {salt.commonName[lang]}
                      </span>
                    </div>
                  </div>

                  {hasAnswered && (
                    <div>
                      {isCorrect ? (
                        <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                      ) : isSelected ? (
                        <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                      ) : null}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Anatomical Explanation & Feedback Loop Reveal */}
        {hasAnswered && (
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-3 animate-fade-in">
            <div className="flex items-center gap-2">
              {selectedSaltId === activeCase.correctSaltId ? (
                <>
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                  <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                    {labels.correctNotice}
                  </span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-rose-600" />
                  <span className="text-xs font-bold text-rose-800 dark:text-rose-300">
                    {labels.incorrectNotice}
                  </span>
                </>
              )}
            </div>

            <div className="p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300 mb-1">
                <Info className="w-3.5 h-3.5" />
                <span>{labels.anatomicalInsight}</span>
              </div>
              <p className="text-xs text-[var(--text-main)] leading-relaxed">
                {activeCase.anatomicalExplanation[lang]}
              </p>
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                onClick={handleResetQuiz}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{labels.restart}</span>
              </button>

              <button
                onClick={handleNextCase}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-600 hover:bg-amber-700 text-white shadow-md flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <span>{labels.nextCase}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
