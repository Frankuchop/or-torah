import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStudy } from '@/context/StudyContext';
import { BOOKS } from '@/data/hebrew';
import { BookOpen, Sparkles, ChevronDown } from 'lucide-react';
import { useGenesisChapter, useGenesisVerse } from '@/hooks/useGenesisChapter';
import { useLanguage } from '@/contexts/LanguageContext';

export const GENESIS_CHAPTER_VERSES = [
  31, 25, 24, 26, 32, 22, 24, 22, 29, 32, // 1-10
  32, 20, 18, 24, 21, 16, 27, 33, 38, 18, // 11-20
  34, 24, 20, 67, 34, 35, 46, 22, 35, 43, // 21-30
  55, 32, 20, 31, 29, 43, 36, 30, 23, 23, // 31-40
  57, 38, 34, 34, 28, 34, 31, 22, 33, 26  // 41-50
];

const Index = () => {
  const navigate = useNavigate();
  const { setStudySelection, getVerseProgress } = useStudy();
  const { t, language } = useLanguage();

  const [selectedBook, setSelectedBook] = useState(0); // 0 = Genesis
  const [selectedChapter, setSelectedChapter] = useState(1);
  const [showAllVerses, setShowAllVerses] = useState(false);

  // Daily verse uses 1:1 for now
  const { verse: dailyVerse, loading: dailyLoading } = useGenesisVerse(1, 1);

  // Load chapter
  const { verses, loading: chapterLoading, error } = useGenesisChapter(selectedChapter);

  const handleStudyVerse = (chapter: number, verseNum: number) => {
    setStudySelection(chapter, verseNum);
    navigate('/study');
  };

  const verseCount = GENESIS_CHAPTER_VERSES[selectedChapter - 1] || 1;
  const displayedVerses = showAllVerses ? Array.from({ length: verseCount }) : Array.from({ length: Math.min(3, verseCount) });

  return (
    <div className="mx-auto max-w-2xl px-4 pt-8 pb-8">
      {/* Header */}
      <header className="mb-10 text-center animate-fade-in-up">
        <h1 className="font-hebrew text-5xl font-bold text-foreground tracking-wide mb-1" dir="rtl">
          אוֹר תּוֹרָה
        </h1>
        <p className="text-lg text-muted-foreground italic tracking-widest">Or Torah — {t('app.tagline')}</p>
        <div className="golden-divider mt-4 mx-auto max-w-xs" />
      </header>

      {/* Daily Verse */}
      <section className="mb-10 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div className="parchment-card p-6">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary tracking-wide uppercase">{t('home.dailyVerse')}</span>
          </div>
          {dailyLoading || !dailyVerse ? (
            <div className="animate-pulse space-y-3">
              <div className="h-8 bg-gold/20 rounded w-3/4 ml-auto"></div>
              <div className="h-4 bg-muted rounded w-1/2"></div>
            </div>
          ) : (
            <>
              <p className="font-hebrew text-2xl leading-relaxed text-foreground mb-3" dir="rtl">
                {dailyVerse.hebrew}
              </p>
              <p className="text-muted-foreground italic text-sm mb-1">
                {language === 'es' ? (dailyVerse.spanish || `${dailyVerse.english} ${t('study.englishTranslation')}`) : dailyVerse.english}
              </p>
              <p className="text-xs text-primary font-medium">Bereishit 1:1</p>
              <button
                onClick={() => handleStudyVerse(1, 1)}
                className="mt-4 w-full rounded-xl bg-secondary py-3 px-6 text-secondary-foreground font-semibold text-sm tracking-wide transition-all duration-300 hover:shadow-gold active:scale-[0.98]"
              >
                {t('home.studyVerse')}
              </button>
            </>
          )}
        </div>
      </section>

      {/* Verse Selector */}
      <section className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          {t('home.chooseVerse')}
        </h2>

        {/* Book selector */}
        <div className="mb-4">
          <label className="text-sm text-muted-foreground mb-1.5 block">{t('home.book')}</label>
          <div className="parchment-card p-3">
            <div className="flex flex-wrap gap-2">
              {BOOKS.map((book, i) => (
                <span
                  key={book.name}
                  onClick={() => i === 0 && setSelectedBook(i)}
                  className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-all ${i === selectedBook
                    ? 'border-primary bg-primary/10 text-foreground shadow-gold cursor-default'
                    : 'border-border text-muted-foreground opacity-50 cursor-not-allowed'
                    }`}
                >
                  <span className="font-hebrew mr-1.5" dir="rtl">{book.hebrew}</span>
                  <span className="text-xs">({language === 'es' ? (book as any).spanish || book.english : book.english})</span>
                </span>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-2 italic">{t('home.comingSoon')}</p>
          </div>
        </div>

        {/* Chapter Selector */}
        <div className="mb-6">
          <label className="text-sm text-muted-foreground mb-1.5 block">{t('study.chapter')}</label>
          <div className="relative">
            <select
              value={selectedChapter}
              onChange={(e) => {
                setSelectedChapter(Number(e.target.value));
                setShowAllVerses(false);
              }}
              className="w-full appearance-none bg-background/50 border border-border rounded-xl px-4 py-3 text-foreground font-medium focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              {GENESIS_CHAPTER_VERSES.map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {t('study.chapter')} {i + 1} ({GENESIS_CHAPTER_VERSES[i]} verses)
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        {/* Available Verses Container */}
        <div className="space-y-3">
          {error ? (
            <div className="p-4 text-center text-destructive bg-destructive/10 rounded-xl">{error}</div>
          ) : chapterLoading ? (
            // Skeletons
            <>
              {[1, 2, 3].map(sk => (
                <div key={sk} className="parchment-card w-full p-4 animate-pulse">
                  <div className="h-4 bg-muted w-24 mb-3 rounded"></div>
                  <div className="h-6 bg-gold/20 w-3/4 ml-auto mb-2 rounded"></div>
                  <div className="h-3 bg-muted w-full rounded"></div>
                </div>
              ))}
            </>
          ) : (
            <>
              {displayedVerses.map((_, idx) => {
                const verseNum = idx + 1;
                const ref = `Bereishit ${selectedChapter}:${verseNum}`;
                const progress = getVerseProgress(ref);
                const apiVerse = verses[idx];

                return (
                  <button
                    key={verseNum}
                    onClick={() => handleStudyVerse(selectedChapter, verseNum)}
                    className="parchment-card w-full p-4 text-left transition-all duration-300 hover:shadow-gold active:scale-[0.99]"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-sm font-semibold text-primary">{ref}</span>
                      {progress > 0 && (
                        <span className="gematria-badge-sm text-xs">
                          {Math.round(progress * 100)}%
                        </span>
                      )}
                    </div>
                    {apiVerse ? (
                      <>
                        <p className="font-hebrew text-lg leading-relaxed text-foreground mb-1.5 line-clamp-1" dir="rtl">
                          {apiVerse.hebrew}
                        </p>
                        <p className="text-xs text-muted-foreground italic line-clamp-1 truncate block">
                          {language === 'es' ? (apiVerse.spanish || `${apiVerse.english} ${t('study.englishTranslation')}`) : apiVerse.english}
                        </p>
                      </>
                    ) : (
                      <div className="animate-pulse flex gap-2 w-full justify-end my-2">
                        <div className="h-4 bg-muted rounded w-12"></div>
                        <div className="h-4 bg-muted rounded w-16"></div>
                        <div className="h-4 bg-muted rounded w-8"></div>
                      </div>
                    )}
                    {progress > 0 && (
                      <div className="mt-2 h-1 w-full rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full rounded-full bg-primary transition-all duration-500"
                          style={{ width: `${progress * 100}%` }}
                        />
                      </div>
                    )}
                  </button>
                );
              })}

              {!showAllVerses && verseCount > 3 && (
                <button
                  onClick={() => setShowAllVerses(true)}
                  className="w-full py-2 text-sm text-primary font-medium hover:underline flex justify-center items-center gap-1"
                >
                  {language === 'es' ? `Ver los ${verseCount} versículos` : `View all ${verseCount} verses`} <ChevronDown className="w-4 h-4" />
                </button>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default Index;
