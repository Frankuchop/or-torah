import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStudy } from '@/context/StudyContext';
import { HEBREW_LETTERS } from '@/data/hebrewLetters';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Check, Volume2, Snail, Rabbit, Play } from 'lucide-react';
import { AudioService, AudioSpeed } from '@/services/audioService';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { useGenesisVerse } from '@/hooks/useGenesisChapter';
import { useProgress } from '@/hooks/useProgress';

// Caracteres de nikud a ignorar (solo letras del alefato)
const NIKUD = /[\u0591-\u05C7\u05F3\u05F4\u200E\u200F]/g;

export function stripNikud(text: string): string {
  return text.replace(NIKUD, '');
}

export function getHebrewLetters(word: string): string[] {
  return stripNikud(word).split('').filter(char =>
    char >= '\u05D0' && char <= '\u05EA'
  );
}

export function calculateGematria(word: string): number {
  return getHebrewLetters(word).reduce((sum, l) => {
    const info = HEBREW_LETTERS[l];
    return sum + (info ? info.gematria : 0);
  }, 0);
}

const VerseStudy = () => {
  const navigate = useNavigate();
  const { state, markWordStudied, isWordStudied, getVerseProgress } = useStudy();
  const { t, language } = useLanguage();
  const { addPoints } = useAuth();
  const { markWordLearned } = useProgress();

  const currentChapter = state.currentChapter || 1;
  const currentVerse = state.currentVerse || 1;
  const { verse: apiVerse, loading } = useGenesisVerse(currentChapter, currentVerse);

  const [selectedWordIndex, setSelectedWordIndex] = useState<number | null>(null);
  const [currentLetterIndex, setCurrentLetterIndex] = useState(0);
  const [seenLetters, setSeenLetters] = useState<Set<number>>(new Set());
  const [wordCompleted, setWordCompleted] = useState(false);
  const [buildUpMode, setBuildUpMode] = useState(false);
  const [buildUpCount, setBuildUpCount] = useState(0);
  const [audioSpeed, setAudioSpeed] = useState<AudioSpeed>('slow');

  // Convert raw API text into words
  const rawWords = apiVerse ? apiVerse.hebrew.split(' ').filter(w => w.trim().length > 0) : [];
  const wordsObjects = rawWords.map(w => ({
    hebrew: w,
    letters: getHebrewLetters(w),
    transliteration: '—', // We don't have transliteration for every word dynamically
    english: '—',
    spanish: '—'
  }));

  const selectedWord = selectedWordIndex !== null ? wordsObjects[selectedWordIndex] : null;

  const verseRef = `Bereishit ${currentChapter}:${currentVerse}`;
  const progress = getVerseProgress(verseRef);

  const handleWordClick = useCallback((index: number) => {
    setSelectedWordIndex(index);
    setCurrentLetterIndex(0);
    setSeenLetters(new Set([0]));
    setWordCompleted(false);
    setBuildUpMode(false);
    setBuildUpCount(0);
  }, []);

  const handleNextLetter = useCallback(() => {
    if (!selectedWord) return;
    const next = currentLetterIndex + 1;
    if (next >= selectedWord.letters.length) {
      // All letters seen — start build-up animation
      setBuildUpMode(true);
      setBuildUpCount(0);
    } else {
      setCurrentLetterIndex(next);
      if (!seenLetters.has(next)) {
        setSeenLetters(prev => new Set([...prev, next]));
        addPoints(5); // +5 for new letter in this session
      }
    }
  }, [currentLetterIndex, selectedWord, seenLetters, addPoints]);

  const handlePrevLetter = useCallback(() => {
    if (currentLetterIndex > 0) {
      setCurrentLetterIndex(currentLetterIndex - 1);
    }
  }, [currentLetterIndex]);

  // Build-up animation
  useEffect(() => {
    if (!buildUpMode || !selectedWord) return;
    if (buildUpCount < selectedWord.letters.length) {
      const timer = setTimeout(() => setBuildUpCount(c => c + 1), 180);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setWordCompleted(true);
        if (selectedWordIndex !== null) {
          const wasStudied = isWordStudied(verseRef, selectedWordIndex);
          if (!wasStudied) {
            markWordStudied(verseRef, selectedWordIndex);
            addPoints(15);

            // Check if verse is complete
            const totalWords = wordsObjects.length;
            let studiedCount = 0;
            for (let i = 0; i < totalWords; i++) {
              if (i === selectedWordIndex || isWordStudied(verseRef, i)) studiedCount++;
            }
            if (studiedCount === totalWords && !wasStudied) {
              addPoints(50);
            }
          }
        }
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [buildUpMode, buildUpCount, selectedWord, selectedWordIndex, verseRef, markWordStudied, isWordStudied, addPoints, wordsObjects.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!selectedWord) return;
      if (e.key === 'ArrowRight') handlePrevLetter(); // RTL: right = prev
      if (e.key === 'ArrowLeft') handleNextLetter();  // RTL: left = next
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedWord, handleNextLetter, handlePrevLetter]);

  const currentLetter = selectedWord ? selectedWord.letters[currentLetterIndex] : null;
  const letterInfo = currentLetter ? HEBREW_LETTERS[currentLetter] : null;

  return (
    <div className="mx-auto max-w-2xl px-4 pt-4 pb-8">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => navigate('/')} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ChevronLeft className="h-4 w-4" />
          {t('nav.home')}
        </button>
        <span className="text-sm font-semibold text-primary">{verseRef}</span>
      </div>

      {loading || !apiVerse ? (
        <div className="flex justify-center items-center h-48 animate-pulse text-gold">Loading verse...</div>
      ) : (
        <>
          {/* Full Verse Display */}
          <section className="parchment-card p-6 mb-6 animate-fade-in-up">
            <p
              className="font-hebrew text-4xl md:text-5xl font-bold leading-relaxed text-center"
              dir="rtl"
              style={{ textShadow: '0 0 30px rgba(201,168,76,0.3)', color: '#0d1b2a' }}
            >
              {apiVerse.hebrew}
            </p>
            <p className="text-center text-md text-foreground/80 italic mt-4 font-serif">
              {/* If we have Spanish manually patched we display it, otherwise Sefaria returns English */}
              {language === 'es' ? (apiVerse.spanish || `${apiVerse.english} ${t('study.englishTranslation')}`) : apiVerse.english}
            </p>
          </section>

          {/* Word Chips */}
          <section className="mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">{t('study.tapWord')}</h3>
            <div className="flex flex-wrap gap-2 justify-center" dir="rtl">
              {wordsObjects.map((wordObj, i) => {
                const studied = isWordStudied(verseRef, i);
                const active = selectedWordIndex === i;
                return (
                  <button
                    key={i}
                    onClick={() => handleWordClick(i)}
                    className={`word-chip ${studied ? 'studied' : ''} ${active ? 'active' : ''}`}
                    aria-label={`Study word: ${wordObj.hebrew}`}
                  >
                    {wordObj.hebrew}
                    {studied && <Check className="inline ml-1 h-3 w-3 text-primary" />}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Letter Breakdown Panel */}
          {selectedWord && !buildUpMode && !wordCompleted && (
            <section className="parchment-card p-6 mb-6 animate-fade-in-up" key={`${selectedWordIndex}-letter`}>
              <div className="text-center mb-5">
                <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">
                  {t('study.letterOf')} {currentLetterIndex + 1} {t('letter.of')} {selectedWord.letters.length}
                </p>
                <div className="flex justify-center gap-2 mb-6" dir="rtl">
                  {selectedWord.letters.map((l, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setCurrentLetterIndex(i);
                        setSeenLetters(prev => new Set([...prev, i]));
                      }}
                      className={`h-3 w-3 rounded-full transition-all ${i === currentLetterIndex
                        ? 'bg-gold scale-125 shadow-[0_0_10px_rgba(201,168,76,0.8)]'
                        : seenLetters.has(i)
                          ? 'bg-gold/40'
                          : 'bg-muted/50'
                        }`}
                      aria-label={`Go to letter ${i + 1}`}
                    />
                  ))}
                </div>

                {/* The Letter */}
                <div className="letter-card active mx-auto max-w-xs animate-golden-pulse relative" key={currentLetterIndex}>
                  <button
                    onClick={() => AudioService.speakHebrew(currentLetter, audioSpeed)}
                    className="absolute top-2 right-2 p-2 rounded-full bg-gold/10 hover:bg-gold/20 transition-colors"
                    title={t('audio.playHebrew')}
                  >
                    <Volume2 className="w-5 h-5 text-gold" />
                  </button>
                  <span className="font-hebrew text-6xl md:text-7xl font-bold text-foreground block mb-3 mt-4">
                    {currentLetter}
                  </span>
                  {letterInfo && (
                    <>
                      <div className="flex items-center justify-center gap-2">
                        <p className="text-xl font-semibold text-foreground">{letterInfo.name}</p>
                        <button
                          onClick={() => AudioService.speakLetterName(letterInfo.name, language, audioSpeed)}
                          className="p-1 rounded hover:bg-gold/10 transition-colors"
                          title={t('audio.playName')}
                        >
                          <Volume2 className="w-3 h-3 text-gold/70" />
                        </button>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1 mb-4">
                        {letterInfo.transliteration !== '–' && letterInfo.transliteration !== '' ? `"${letterInfo.transliteration}"` : '(silent)'}
                      </p>

                      {/* Audio Speed Controls */}
                      <div className="flex justify-center gap-1 mt-2 border-t border-border/50 pt-3 flex-wrap">
                        <button
                          onClick={() => setAudioSpeed('slow')}
                          className={`flex items-center gap-1 px-2 py-1 text-xs rounded-full transition-colors ${audioSpeed === 'slow' ? 'bg-gold/20 text-gold font-bold border border-gold/30' : 'text-muted-foreground hover:text-foreground'}`}
                          title={t('audio.slow')}
                        >
                          <Snail className="w-3 h-3" /> {t('audio.slow')}
                        </button>
                        <button
                          onClick={() => setAudioSpeed('normal')}
                          className={`flex items-center gap-1 px-2 py-1 text-xs rounded-full transition-colors ${audioSpeed === 'normal' ? 'bg-gold/20 text-gold font-bold border border-gold/30' : 'text-muted-foreground hover:text-foreground'}`}
                          title={t('audio.normal')}
                        >
                          <Play className="w-3 h-3 fill-current" /> {t('audio.normal')}
                        </button>
                        <button
                          onClick={() => setAudioSpeed('fast')}
                          className={`flex items-center gap-1 px-2 py-1 text-xs rounded-full transition-colors ${audioSpeed === 'fast' ? 'bg-gold/20 text-gold font-bold border border-gold/30' : 'text-muted-foreground hover:text-foreground'}`}
                          title={t('audio.fast')}
                        >
                          <Rabbit className="w-3 h-3" /> {t('audio.fast')}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {letterInfo && (
                <div className="space-y-3 mt-6">
                  {/* Sound */}
                  <div className="flex items-center gap-3 rounded-xl bg-background/40 backdrop-blur border border-border/50 p-4">
                    <span className="text-xs font-bold text-gold uppercase tracking-[0.2em] min-w-[100px] flex items-center gap-1"><Volume2 className="h-3 w-3" /> {t('letter.sound')}</span>
                    <span className="text-sm font-medium text-foreground">{language === 'es' ? letterInfo.soundEs : letterInfo.sound}</span>
                  </div>
                  <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
                  {/* Gematria */}
                  <div className="flex items-center gap-3 rounded-xl bg-background/40 backdrop-blur border border-border/50 p-4">
                    <span className="text-xs font-bold text-gold uppercase tracking-[0.2em] min-w-[100px] flex items-center gap-1"><span className="font-serif">#</span> {t('letter.value')}</span>
                    <span className="gematria-badge-lg animate-count-up-glow shadow-[0_0_15px_rgba(201,168,76,0.3)]">{letterInfo.gematria}</span>
                  </div>
                  <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
                  {/* Pictograph */}
                  <div className="flex items-center gap-3 rounded-xl bg-background/40 backdrop-blur border border-border/50 p-4">
                    <span className="text-xs font-bold text-gold uppercase tracking-[0.2em] min-w-[100px] flex items-center gap-1"><span className="text-lg leading-none">✦</span> {t('letter.meaning')}</span>
                    <span className="text-sm font-medium text-foreground">{language === 'es' ? letterInfo.pictographEs : letterInfo.pictograph}</span>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex items-center justify-between mt-8">
                <button
                  onClick={handlePrevLetter}
                  disabled={currentLetterIndex === 0}
                  className="flex items-center gap-1 rounded-xl border-2 border-gold/50 text-navy bg-transparent px-4 py-2.5 text-sm font-semibold disabled:opacity-30 disabled:border-muted transition-all hover:bg-gold/10 hover:border-gold"
                >
                  <ArrowLeft className="h-4 w-4" /> {t('letter.prev')}
                </button>
                <button
                  onClick={handleNextLetter}
                  className="flex items-center gap-1 rounded-xl bg-gradient-gold px-6 py-2.5 text-sm font-bold text-navy transition-all hover:scale-[1.02] shadow-[0_4px_15px_rgba(201,168,76,0.3)]"
                >
                  {currentLetterIndex === selectedWord.letters.length - 1 ? t('word.next') : t('letter.next')}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </section>
          )}

          {/* Build-Up Animation */}
          {selectedWord && buildUpMode && !wordCompleted && (
            <section className="parchment-card p-8 mb-6 text-center animate-fade-in-up">
              <p className="text-xs text-muted-foreground mb-3 uppercase tracking-wider">Building the word...</p>
              <div className="flex justify-center gap-2" dir="rtl">
                {selectedWord.letters.map((letter, i) => (
                  <span
                    key={i}
                    className={`font-hebrew text-4xl md:text-5xl font-bold transition-all duration-300 ${i < buildUpCount
                      ? 'text-foreground opacity-100 animate-letter-appear'
                      : 'text-transparent'
                      }`}
                    style={{ animationDelay: `${i * 150}ms` }}
                  >
                    {letter}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Word Analysis Panel */}
          {selectedWord && wordCompleted && (
            <section className="parchment-card p-6 mb-6 animate-fade-in-up border-primary/30" key={`${selectedWordIndex}-analysis`}>
              <div className="text-center mb-5 relative">
                <button
                  onClick={() => {
                    AudioService.speakHebrew(selectedWord.hebrew, audioSpeed);
                  }}
                  className="absolute top-0 right-0 p-2 rounded-full bg-gold/10 hover:bg-gold/20"
                  title={t('audio.playHebrew')}
                >
                  <Volume2 className="w-5 h-5 text-gold" />
                </button>
                <div className="inline-block animate-word-glow rounded-2xl px-6 py-3 mb-3">
                  <span className="font-hebrew text-4xl md:text-5xl font-bold text-foreground" dir="rtl">
                    {selectedWord.hebrew}
                  </span>
                </div>
                <p className="text-lg font-semibold text-foreground">{selectedWord.transliteration}</p>
                <p className="text-muted-foreground italic">
                  {language === 'es' && selectedWord.spanish !== '—' ? selectedWord.spanish : selectedWord.english === '—' ? '' : selectedWord.english}
                </p>
              </div>

              <div className="golden-divider my-4" />

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="rounded-xl bg-background/50 p-3 text-center">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{t('word.gematria')}</p>
                  <span className="gematria-badge-lg animate-count-up-glow">{calculateGematria(selectedWord.hebrew)}</span>
                </div>
                <div className="rounded-xl bg-background/50 p-3 text-center flex flex-col items-center justify-center">
                  <button
                    onClick={() => {
                      markWordLearned({
                        hebrew: selectedWord.hebrew,
                        transliteration: selectedWord.transliteration || '',
                        english: selectedWord.english || '',
                        spanish: selectedWord.spanish || '',
                        verseRef: verseRef
                      });
                      // Optionally show a toast here
                      setSelectedWordIndex(null);
                      setWordCompleted(false);
                      setBuildUpMode(false);
                    }}
                    className="w-full flex items-center justify-center gap-1 rounded-xl bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 py-2.5 text-xs font-semibold transition"
                  >
                    <Check className="h-4 w-4" />
                    ✓ Marcar como aprendida
                  </button>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedWordIndex(null);
                  setWordCompleted(false);
                  setBuildUpMode(false);
                }}
                className="w-full rounded-xl bg-secondary py-3 text-secondary-foreground font-semibold text-sm transition-all hover:shadow-gold"
              >
                {t('word.next')}
              </button>
            </section>
          )}

          {/* Progress Bar */}
          <section className="parchment-card p-4 animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">{t('study.verseProgress')}</span>
              <span className="text-sm font-bold text-primary">{Math.round(progress * 100)}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all duration-700 ease-out"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
            <div className="flex flex-wrap gap-1.5 mt-3 justify-center" dir="rtl">
              {wordsObjects.map((wordObj, i) => {
                const studied = isWordStudied(verseRef, i);
                return (
                  <span
                    key={i}
                    className={`text-xs font-hebrew px-2 py-0.5 rounded-md transition-all ${studied
                      ? 'bg-primary/15 text-foreground border border-primary/30 shadow-gold'
                      : 'bg-muted/50 text-muted-foreground border border-transparent'
                      }`}
                  >
                    {wordObj.hebrew}
                  </span>
                );
              })}
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default VerseStudy;
