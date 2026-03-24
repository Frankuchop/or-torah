import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStudy } from '@/context/StudyContext';
import { GENESIS as VERSES } from '@/data/genesis';
import { HEBREW_LETTERS } from '@/data/hebrewLetters';
import { Flame, BookOpen, Type, Hash, Trophy, ArrowRight, Brain, History } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useProgress, LearnedWord } from '@/hooks/useProgress';

const allLetterCount = Object.keys(HEBREW_LETTERS).filter(l => !['ך', 'ם', 'ן', 'ף', 'ץ'].includes(l)).length;

const Progress = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { state, getTotalWordsStudied, getTotalLettersEncountered, getVersesCompleted, getVerseProgress, setStudySelection } = useStudy();
  const { getLearnedWords, getWordsForReview } = useProgress();

  const [learnedWords, setLearnedWords] = useState<LearnedWord[]>([]);
  const [reviewCount, setReviewCount] = useState(0);

  useEffect(() => {
    async function fetchProgressData() {
      const words = await getLearnedWords();
      const forReview = await getWordsForReview();
      setLearnedWords(words);
      setReviewCount(forReview.length);
    }
    fetchProgressData();
  }, [getLearnedWords, getWordsForReview]);

  const totalWords = getTotalWordsStudied();
  const totalLetters = getTotalLettersEncountered();
  const versesCompleted = getVersesCompleted();

  const stats = [
    { label: t('progress.lettersKnown'), value: totalLetters, total: allLetterCount, icon: Type, color: 'text-primary' },
    { label: t('progress.wordsStudied'), value: totalWords, icon: Hash, color: 'text-primary' },
    { label: t('progress.versesCompleted'), value: versesCompleted, total: VERSES.length, icon: BookOpen, color: 'text-primary' },
    { label: t('progress.streak'), value: state.streak, icon: Flame, color: 'text-primary' },
  ];

  // Find first incomplete verse to continue
  const continueIndex = VERSES.findIndex(v => {
    const p = getVerseProgress(`${v.chapter}:${v.verse}`);
    return p > 0 && p < 1;
  });

  return (
    <div className="mx-auto max-w-2xl px-4 pt-8 pb-8">
      <header className="mb-8 text-center animate-fade-in-up">
        <div className="flex items-center justify-center gap-2 mb-1">
          <Trophy className="h-5 w-5 text-primary" />
          <h1 className="text-2xl font-bold">{t('progress.title')}</h1>
        </div>
        <p className="text-sm text-muted-foreground">{t('app.tagline')}</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 mb-8 animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
        {stats.map((stat, i) => (
          <div key={stat.label} className="parchment-card p-4 text-center">
            <stat.icon className={`h-5 w-5 mx-auto mb-2 ${stat.color}`} />
            <p className="text-2xl font-bold text-foreground">
              {stat.value}
              {stat.total !== undefined && <span className="text-sm text-muted-foreground font-normal"> / {stat.total}</span>}
            </p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Continue Button */}
      {continueIndex >= 0 && (
        <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <button
            onClick={() => { setStudySelection(continueIndex + 1, 1); navigate('/study'); }}
            className="w-full parchment-card p-4 flex items-center justify-between transition-all hover:shadow-gold"
          >
            <div className="text-left">
              <p className="text-sm font-semibold text-foreground">{t('progress.continue')}</p>
              <p className="text-xs text-muted-foreground">Bereishit {continueIndex + 1}:1</p>
            </div>
            <ArrowRight className="h-5 w-5 text-primary" />
          </button>
        </div>
      )}

      {/* Review Section */}
      <section className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.12s' }}>
        <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          My Words
        </h2>
        <div className="parchment-card p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-semibold">{learnedWords.length} words learned</p>
              <p className="text-xs text-muted-foreground">{reviewCount} pending for review today</p>
            </div>
            {reviewCount > 0 && (
              <button
                onClick={() => navigate('/review')}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg text-sm font-bold shadow-md transition-all active:scale-95 flex items-center gap-2"
              >
                <History className="h-4 w-4" /> Review Now
              </button>
            )}
          </div>

          {learnedWords.length > 0 ? (
            <div className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
              {learnedWords.slice(0, 10).map((word, i) => (
                <div key={i} className="flex justify-between items-center bg-background/50 p-2 rounded-lg border border-border/50">
                  <div className="flex gap-3 items-center">
                    <span className="font-hebrew text-lg font-bold text-foreground" dir="rtl">{word.wordHebrew}</span>
                    <span className="text-sm text-muted-foreground">{word.wordEnglish || word.wordSpanish}</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground/70 uppercase">Bereishit {word.verseRef?.split(' ')[1]}</span>
                </div>
              ))}
              {learnedWords.length > 10 && (
                <p className="text-xs text-center text-muted-foreground mt-2 italic">+ {learnedWords.length - 10} more</p>
              )}
            </div>
          ) : (
            <p className="text-sm text-center text-muted-foreground py-4 italic">Study verses to learn new words!</p>
          )}
        </div>
      </section>

      {/* Study Calendar (simple) */}
      <section className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
        <h2 className="text-lg font-semibold mb-3">{t('progress.activity')}</h2>
        {state.studyDates.length > 0 ? (
          <div className="parchment-card p-4">
            <div className="flex flex-wrap gap-1.5">
              {state.studyDates.slice(-30).map(date => (
                <div key={date} className="h-6 w-6 rounded-md bg-primary/30 border border-primary/20" title={date} />
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-2">{state.studyDates.length} {t('progress.daysStudy')}</p>
          </div>
        ) : (
          <div className="parchment-card p-6 text-center">
            <p className="text-muted-foreground text-sm">Start studying to see your activity here!</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Progress;
