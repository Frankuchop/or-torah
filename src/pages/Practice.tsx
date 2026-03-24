import { useState, useMemo, useCallback } from 'react';
import { useStudy } from '@/context/StudyContext';
import { HEBREW_LETTERS } from '@/data/hebrewLetters';
import { GENESIS as VERSES } from '@/data/genesis';
import { Check, X, RotateCcw, Brain } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';

type Mode = 'letter' | 'translation';

const allLetterKeys = Object.keys(HEBREW_LETTERS).filter(l => !['ך', 'ם', 'ן', 'ף', 'ץ'].includes(l));

const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const Practice = () => {
  const { updateLetterScore } = useStudy();
  const { t, language } = useLanguage();
  const { addPoints } = useAuth();
  const [mode, setMode] = useState<Mode>('letter');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState({ correct: 0, wrong: 0 });

  // Generate letter recognition questions
  const letterQuestions = useMemo(() => {
    return shuffle(allLetterKeys).slice(0, 10).map(letter => {
      const info = HEBREW_LETTERS[letter];
      const wrongNames = shuffle(allLetterKeys.filter(l => l !== letter))
        .slice(0, 3)
        .map(l => HEBREW_LETTERS[l].name);
      const options = shuffle([info.name, ...wrongNames]);
      return { letter, correctAnswer: info.name, options };
    });
  }, []);

  // Generate translation questions
  const translationQuestions = useMemo(() => {
    const allWords = VERSES.flatMap(v => v.words.filter(w => w.english !== '(direct object marker)' && w.english !== 'and (marker)'));
    return shuffle(allWords).slice(0, 10).map(word => {
      const translation = language === 'es' ? word.spanish : word.english;
      const wrongTranslations = shuffle(allWords.filter(w => w.hebrew !== word.hebrew))
        .slice(0, 3)
        .map(w => language === 'es' ? w.spanish : w.english);
      const options = shuffle([translation, ...wrongTranslations]);
      return { hebrew: word.hebrew, correctAnswer: translation, options, transliteration: word.transliteration };
    });
  }, [language]);

  const questions = mode === 'letter' ? letterQuestions : translationQuestions;
  const currentQ = questions[questionIndex];
  const isFinished = questionIndex >= questions.length;

  const handleAnswer = useCallback((answer: string) => {
    if (selected) return;
    setSelected(answer);
    const correct = answer === currentQ.correctAnswer;
    setIsCorrect(correct);
    if (correct) {
      setScore(s => ({ ...s, correct: s.correct + 1 }));
      addPoints(10); // +10 points for correct answer
    } else {
      setScore(s => ({ ...s, wrong: s.wrong + 1 }));
    }

    if (mode === 'letter') {
      updateLetterScore((currentQ as any).letter, correct);
    }

    setTimeout(() => {
      setQuestionIndex(i => i + 1);
      setSelected(null);
      setIsCorrect(null);
    }, 1200);
  }, [selected, currentQ, mode, updateLetterScore]);

  const restart = () => {
    setQuestionIndex(0);
    setSelected(null);
    setIsCorrect(null);
    setScore({ correct: 0, wrong: 0 });
  };

  return (
    <div className="mx-auto max-w-2xl px-4 pt-8 pb-8">
      <header className="mb-8 text-center animate-fade-in-up">
        <div className="flex items-center justify-center gap-2 mb-1">
          <Brain className="h-5 w-5 text-primary" />
          <h1 className="text-2xl font-bold">{t('nav.practice')}</h1>
        </div>
        <p className="text-sm text-muted-foreground">{t('practice.subtitle')}</p>
      </header>

      {/* Mode Tabs */}
      <div className="flex gap-2 mb-6 justify-center">
        {([['letter', t('practice.modeLetter')], ['translation', t('practice.modeWord')]] as const).map(([m, label]) => (
          <button
            key={m}
            onClick={() => { setMode(m); restart(); }}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${mode === m
              ? 'bg-secondary text-secondary-foreground shadow-gold'
              : 'bg-card text-muted-foreground border border-border hover:border-primary'
              }`}
          >
            {label}
          </button>
        ))}
      </div>

      {!isFinished && currentQ ? (
        <div className="animate-fade-in-up" key={questionIndex}>
          {/* Progress */}
          <div className="flex items-center justify-between text-sm mb-4">
            <span className="text-muted-foreground">{t('practice.question')} {questionIndex + 1} / {questions.length}</span>
            <div className="flex gap-3">
              <span className="text-primary flex items-center gap-1"><Check className="h-3.5 w-3.5" />{score.correct}</span>
              <span className="text-destructive flex items-center gap-1"><X className="h-3.5 w-3.5" />{score.wrong}</span>
            </div>
          </div>
          <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden mb-6">
            <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${((questionIndex) / questions.length) * 100}%` }} />
          </div>

          {/* Question */}
          <div className="parchment-card p-6 text-center mb-6">
            {mode === 'letter' ? (
              <>
                <p className="text-sm text-muted-foreground mb-2">{t('practice.askLetter')}</p>
                <span className="font-hebrew text-7xl font-bold text-foreground animate-golden-pulse inline-block">
                  {(currentQ as any).letter}
                </span>
              </>
            ) : (
              <>
                <p className="text-sm text-muted-foreground mb-2">{t('word.translation')}?</p>
                <span className="font-hebrew text-4xl font-bold text-foreground inline-block mb-1" dir="rtl">
                  {(currentQ as any).hebrew}
                </span>
                <p className="text-sm text-muted-foreground italic">{(currentQ as any).transliteration}</p>
              </>
            )}
          </div>

          {/* Options */}
          <div className="grid grid-cols-2 gap-3">
            {currentQ.options.map((option, i) => {
              const isThis = selected === option;
              const isRight = option === currentQ.correctAnswer;
              let className = 'parchment-card p-4 text-center text-sm font-medium transition-all cursor-pointer hover:border-primary';
              if (selected) {
                if (isRight) className += ' border-green-500 bg-green-500/10 animate-success-pulse';
                else if (isThis && !isCorrect) className += ' border-red-400 bg-red-400/10 animate-gentle-shake';
                else className += ' opacity-50';
              }
              return (
                <button key={i} onClick={() => handleAnswer(option)} className={className} disabled={!!selected}>
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* Results */
        <div className="parchment-card p-8 text-center animate-fade-in-up">
          <h2 className="text-2xl font-bold mb-2">{t('practice.complete')}</h2>
          <div className="flex justify-center gap-6 my-6">
            <div className="text-center">
              <span className="gematria-badge-lg">{score.correct}</span>
              <p className="text-sm text-muted-foreground mt-1">{t('practice.correct')}</p>
            </div>
            <div className="text-center">
              <span className="text-3xl font-bold text-foreground">{questions.length > 0 ? Math.round((score.correct / questions.length) * 100) : 0}%</span>
              <p className="text-sm text-muted-foreground mt-1">{t('practice.accuracy')}</p>
            </div>
          </div>
          <button onClick={restart} className="flex items-center gap-2 mx-auto rounded-xl bg-secondary px-6 py-3 text-secondary-foreground font-semibold text-sm transition-all hover:shadow-gold">
            <RotateCcw className="h-4 w-4" /> {t('nav.practice')} {t('practice.again')}
          </button>
        </div>
      )}
    </div>
  );
};

export default Practice;
