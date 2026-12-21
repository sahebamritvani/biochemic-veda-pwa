import React, { useState, useMemo } from 'react';
import {
  Search,
  BookA,
  Sparkles,
  Filter,
  Volume2,
  ChevronRight,
  Bookmark,
  Check,
  Stethoscope,
  Info,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { Language, GlossaryTerm, VaultTab } from '../types';
import { GLOSSARY_TERMS } from '../data/glossaryData';
import { TISSUE_SALTS } from '../data/saltsData';

interface VaultGlossaryProps {
  lang: Language;
  onNavigateVault: (tab: VaultTab, saltId?: string) => void;
  playChime?: () => void;
}

export const VaultGlossary: React.FC<VaultGlossaryProps> = ({
  lang,
  onNavigateVault,
  playChime,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [bookmarkedTermIds, setBookmarkedTermIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('biochem_glossary_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const availableLetters = useMemo(() => {
    const letters = new Set<string>();
    GLOSSARY_TERMS.forEach((t) => letters.add(t.letter.toUpperCase()));
    return ['ALL', ...Array.from(letters).sort()];
  }, []);

  const toggleBookmark = (id: string) => {
    const updated = bookmarkedTermIds.includes(id)
      ? bookmarkedTermIds.filter((t) => t !== id)
      : [...bookmarkedTermIds, id];
    setBookmarkedTermIds(updated);
    try {
      localStorage.setItem('biochem_glossary_bookmarks', JSON.stringify(updated));
    } catch {
      // ignore
    }
    playChime?.();
  };

  const handleSpeakTerm = (text: string) => {
    playChime?.();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const categories = [
    { id: 'all', label: { en: 'All Categories', hi: 'सभी श्रेणियां', pa: 'ਸਾਰੀਆਂ ਸ਼੍ਰੇਣੀਆਂ' } },
    { id: 'pathology', label: { en: 'Pathology & Diseases', hi: 'विकृति व रोग', pa: 'ਰੋਗ ਤੇ ਲੱਛਣ' } },
    { id: 'modalities', label: { en: 'Modalities (< / >)', hi: 'रूपांतरण व समय', pa: 'ਹਾਲਾਤ ਤੇ ਸਮਾਂ' } },
    { id: 'anatomy', label: { en: 'Anatomy & Cells', hi: 'शारीरिक रचना व ऊतक', pa: 'ਸਰੀਰਕ ਰਚਨਾ' } },
    { id: 'dosage', label: { en: 'Potency & Dosage', hi: 'पोटेंसी व खुराक', pa: 'ਖੁਰਾਕ ਤੇ ਪੋਟੈਂਸੀ' } },
  ];

  const filteredTerms = useMemo(() => {
    return GLOSSARY_TERMS.filter((term) => {
      // Letter filter
      if (selectedLetter !== 'ALL' && term.letter.toUpperCase() !== selectedLetter) {
        return false;
      }
      // Category filter
      if (selectedCategory !== 'all' && term.category !== selectedCategory) {
        return false;
      }
      // Search Query
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      const salts = term.relevantSalts.map((sId) => {
        const s = TISSUE_SALTS.find((salt) => salt.id === sId);
        return s ? s.latinName.toLowerCase() : '';
      });

      return (
        term.term.en.toLowerCase().includes(q) ||
        term.term.hi.toLowerCase().includes(q) ||
        term.term.pa.toLowerCase().includes(q) ||
        term.definition[lang].toLowerCase().includes(q) ||
        term.clinicalContext[lang].toLowerCase().includes(q) ||
        (term.phonetic && term.phonetic.toLowerCase().includes(q)) ||
        salts.some((s) => s.includes(q))
      );
    });
  }, [selectedLetter, selectedCategory, searchQuery, lang]);

  const labels = {
    en: {
      title: 'Biochemic Medical Glossary',
      sub: 'Alphabetical Patient Guide to 12 Tissue Salts Terminology',
      searchPrompt: 'Search term (e.g., Aggravation, Catarrh, Anemia)...',
      allLetters: 'ALL',
      phoneticLabel: 'Pronunciation:',
      definitionTitle: 'Patient-Friendly Definition:',
      clinicalValue: 'Why It Matters in Biochemic Care:',
      relatedSalts: 'Harmonizing Cell Salts:',
      viewInPothi: 'View Salt',
      noTermsFound: 'No medical terms found matching your search. Try resetting the filters.',
      resetFilters: 'Reset Filters',
      bookmark: 'Bookmark',
      bookmarked: 'Bookmarked',
    },
    hi: {
      title: 'द्वादश लवण शब्दावली कोष',
      sub: 'बायोकेमिक चिकित्सा एवं कोशिकीय विज्ञान की सरल शब्दावली',
      searchPrompt: 'शब्दावली खोजें (जैसे Aggravation, Catarrh, Anemia)...',
      allLetters: 'सभी',
      phoneticLabel: 'उच्चारण:',
      definitionTitle: 'सरल व्याख्या:',
      clinicalValue: 'बायोकेमिक चिकित्सा में महत्व:',
      relatedSalts: 'संबद्ध धातु लवण:',
      viewInPothi: 'लवण देखें',
      noTermsFound: 'कोई शब्दावली नहीं मिली। कृपया फ़िल्टर बदल कर देखें।',
      resetFilters: 'फ़िल्टर हटाएं',
      bookmark: 'सुरक्षित करें',
      bookmarked: 'सुरक्षित है',
    },
    pa: {
      title: 'ਬਾਇਓਕੈਮਿਕ ਸ਼ਬਦਾਵਲੀ ਕੋਸ਼',
      sub: 'ਬਾਰਾਂ ਜੈਵਿਕ ਲੂਣਾਂ ਦੀ ਡਾਕਟਰੀ ਸ਼ਬਦਾਵਲੀ ਦੀ ਸਰਲ ਗਾਈਡ',
      searchPrompt: 'ਸ਼ਬਦ ਖੋਜੋ (ਜਿਵੇਂ Aggravation, Catarrh, Anemia)...',
      allLetters: 'ਸਾਰੇ',
      phoneticLabel: 'ਉਚਾਰਨ:',
      definitionTitle: 'ਸਰਲ ਅਰਥ:',
      clinicalValue: 'ਇਲਾਜ ਵਿੱਚ ਮਹੱਤਵ:',
      relatedSalts: 'ਸੰਬੰਧਿਤ ਲੂਣ:',
      viewInPothi: 'ਵੇਖੋ',
      noTermsFound: 'ਕੋਈ ਸ਼ਬਦ ਨਹੀਂ ਮਿਲਿਆ।',
      resetFilters: 'ਫ਼ਿਲਟਰ ਹਟਾਓ',
      bookmark: 'ਸਾਂਭੋ',
      bookmarked: 'ਸਾਂਭਿਆ ਹੋਇਆ',
    },
  }[lang];

  return (
    <div className="w-full pb-16 space-y-4">
      {/* Header Banner */}
      <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-600 to-amber-700 text-white flex items-center justify-center shadow-xs">
              <BookA className="w-5 h-5 text-amber-100" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black font-serif text-[var(--text-main)]">
                {labels.title}
              </h2>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                {labels.sub}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300">
              {filteredTerms.length} / {GLOSSARY_TERMS.length} {lang === 'hi' ? 'शब्द' : lang === 'pa' ? 'ਸ਼ਬਦ' : 'Terms'}
            </span>
          </div>
        </div>

        {/* Global Search Box */}
        <div className="mt-3 relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={labels.searchPrompt}
            className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] placeholder-[var(--text-muted)]/70 focus:outline-hidden focus:ring-1 focus:ring-amber-500 transition-all"
          />
        </div>

        {/* Alphabet Navigation Strip */}
        <div className="mt-3 flex items-center gap-1 overflow-x-auto pb-1 pt-0.5 custom-scrollbar">
          {availableLetters.map((letter) => (
            <button
              key={letter}
              onClick={() => {
                setSelectedLetter(letter);
                playChime?.();
              }}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg shrink-0 transition-all cursor-pointer ${
                selectedLetter === letter
                  ? 'bg-amber-600 text-white shadow-xs scale-105'
                  : 'bg-[var(--bg-card-sub)] text-[var(--text-muted)] hover:text-[var(--text-main)] border border-[var(--border-color)]'
              }`}
            >
              {letter === 'ALL' ? labels.allLetters : letter}
            </button>
          ))}
        </div>

        {/* Category Filter Pills */}
        <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                playChime?.();
              }}
              className={`px-2.5 py-1 text-[11px] font-semibold rounded-full shrink-0 transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-teal-800 text-white shadow-xs'
                  : 'bg-[var(--bg-card-sub)] text-[var(--text-muted)] hover:text-[var(--text-main)] border border-[var(--border-color)]'
              }`}
            >
              {cat.label[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Terms Grid / List */}
      {filteredTerms.length > 0 ? (
        <div className="space-y-3.5">
          {filteredTerms.map((item) => {
            const isBookmarked = bookmarkedTermIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="p-4 sm:p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs hover:border-amber-400 transition-all space-y-3 relative overflow-hidden"
              >
                {/* Top Term Header */}
                <div className="flex items-start justify-between gap-3 pb-2.5 border-b border-[var(--border-color)]">
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-amber-500/15 text-amber-800 dark:text-amber-200 font-bold text-xs flex items-center justify-center font-serif">
                        {item.letter}
                      </span>
                      <h3 className="text-sm sm:text-base font-black font-serif text-[var(--text-main)]">
                        {item.term[lang]}
                      </h3>
                      {lang !== 'en' && (
                        <span className="text-xs text-[var(--text-muted)] font-mono">
                          ({item.term.en})
                        </span>
                      )}
                    </div>

                    {item.phonetic && (
                      <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)] font-mono pl-8">
                        <span>{labels.phoneticLabel}</span>
                        <span className="text-amber-700 dark:text-amber-300 font-semibold italic">
                          /{item.phonetic}/
                        </span>
                        <button
                          onClick={() => handleSpeakTerm(item.term.en)}
                          className="p-1 hover:text-amber-600 transition-colors cursor-pointer"
                          title="Listen Pronunciation"
                        >
                          <Volume2 className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Bookmark Button */}
                  <button
                    onClick={() => toggleBookmark(item.id)}
                    className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                      isBookmarked
                        ? 'bg-amber-500 text-white border-amber-600 shadow-xs'
                        : 'bg-[var(--bg-card-sub)] border-[var(--border-color)] text-[var(--text-muted)] hover:text-amber-600'
                    }`}
                    title={isBookmarked ? labels.bookmarked : labels.bookmark}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Simplified Patient Definition */}
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider font-serif">
                    <Info className="w-3 h-3 text-teal-600" />
                    <span>{labels.definitionTitle}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-main)] leading-relaxed pl-4 border-l-2 border-teal-700">
                    {item.definition[lang]}
                  </p>
                </div>

                {/* Clinical Significance in Biochemic Therapy */}
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-[var(--text-main)] leading-relaxed space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-amber-900 dark:text-amber-200">
                    <Stethoscope className="w-3.5 h-3.5 text-amber-600" />
                    <span>{labels.clinicalValue}</span>
                  </div>
                  <p className="text-xs text-[var(--text-main)]">
                    {item.clinicalContext[lang]}
                  </p>
                </div>

                {/* Harmonizing Cell Salts Chips */}
                {item.relevantSalts.length > 0 && (
                  <div className="pt-1 flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-bold text-[var(--text-muted)] mr-1">
                      {labels.relatedSalts}
                    </span>
                    {item.relevantSalts.map((saltId) => {
                      const salt = TISSUE_SALTS.find((s) => s.id === saltId);
                      if (!salt) return null;
                      return (
                        <button
                          key={saltId}
                          onClick={() => {
                            playChime?.();
                            onNavigateVault('pothi', salt.id);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 text-[11px] font-bold text-[var(--text-main)] transition-all cursor-pointer shadow-2xs hover:scale-105"
                          title={`Open ${salt.latinName} in 12 Salts Pothi`}
                        >
                          <span className="text-amber-600 font-mono">#{salt.number}</span>
                          <span>{salt.latinName}</span>
                          <span className="text-[10px] text-[var(--text-muted)]">({salt.chemicalFormula})</span>
                          <ChevronRight className="w-2.5 h-2.5 text-amber-600" />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-10 rounded-3xl bg-[var(--bg-card)] border border-dashed border-[var(--border-color)] text-center space-y-3">
          <BookA className="w-10 h-10 mx-auto text-amber-600 opacity-60 animate-pulse" />
          <p className="text-xs text-[var(--text-muted)] max-w-sm mx-auto">
            {labels.noTermsFound}
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedLetter('ALL');
              setSelectedCategory('all');
            }}
            className="px-3 py-1.5 text-xs font-bold rounded-xl bg-amber-600 text-white cursor-pointer hover:bg-amber-700 shadow-xs"
          >
            {labels.resetFilters}
          </button>
        </div>
      )}
    </div>
  );
};
