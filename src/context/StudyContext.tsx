import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { GENESIS as VERSES } from '@/data/genesis';

const extractLetters = (hebrewWord: string) => {
  return Array.from(hebrewWord.replace(/[\u0591-\u05C7\u05F3\u05F4\u200E\u200F]/g, '').replace(/[^\u05D0-\u05EA]/g, ''));
};

interface StudyState {
  currentChapter: number;
  currentVerse: number;
  studiedWords: Record<string, number[]>;
  letterScores: Record<string, number>;
  streak: number;
  lastStudyDate: string | null;
  studyDates: string[];
}

interface StudyContextType {
  state: StudyState;
  setStudySelection: (chapter: number, verse: number) => void;
  markWordStudied: (verseRef: string, wordIndex: number) => void;
  isWordStudied: (verseRef: string, wordIndex: number) => boolean;
  getVerseProgress: (verseRef: string) => number;
  updateLetterScore: (letter: string, correct: boolean) => void;
  getLetterScore: (letter: string) => number;
  getTotalWordsStudied: () => number;
  getTotalLettersEncountered: () => number;
  getVersesCompleted: () => number;
}

const STORAGE_KEY = 'or-torah-progress';

const defaultState: StudyState = {
  currentChapter: 1,
  currentVerse: 1,
  studiedWords: {},
  letterScores: {},
  streak: 0,
  lastStudyDate: null,
  studyDates: [],
};

const loadState = (): StudyState => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Update streak
      const today = new Date().toISOString().split('T')[0];
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      if (parsed.lastStudyDate && parsed.lastStudyDate !== today && parsed.lastStudyDate !== yesterday) {
        parsed.streak = 0;
      }
      return { ...defaultState, ...parsed };
    }
  } catch { }
  return defaultState;
};

const StudyContext = createContext<StudyContextType | null>(null);

export const StudyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<StudyState>(loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const setStudySelection = useCallback((chapter: number, verse: number) => {
    setState(s => ({ ...s, currentChapter: chapter, currentVerse: verse }));
  }, []);

  const markWordStudied = useCallback((verseRef: string, wordIndex: number) => {
    setState(s => {
      const existing = s.studiedWords[verseRef] || [];
      if (existing.includes(wordIndex)) return s;
      const today = new Date().toISOString().split('T')[0];
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      const newStreak = !s.lastStudyDate || s.lastStudyDate === today
        ? Math.max(s.streak, 1)
        : s.lastStudyDate === yesterday
          ? s.streak + 1
          : 1;
      const newDates = s.studyDates.includes(today) ? s.studyDates : [...s.studyDates, today];
      return {
        ...s,
        studiedWords: { ...s.studiedWords, [verseRef]: [...existing, wordIndex] },
        streak: newStreak,
        lastStudyDate: today,
        studyDates: newDates,
      };
    });
  }, []);

  const isWordStudied = useCallback((verseRef: string, wordIndex: number) => {
    return (state.studiedWords[verseRef] || []).includes(wordIndex);
  }, [state.studiedWords]);

  const getVerseProgress = useCallback((verseRef: string) => {
    const verse = VERSES.find(v => `${v.chapter}:${v.verse}` === verseRef);
    if (!verse) return 0;
    const studied = (state.studiedWords[verseRef] || []).length;
    return studied / verse.words.length;
  }, [state.studiedWords]);

  const updateLetterScore = useCallback((letter: string, correct: boolean) => {
    setState(s => {
      const current = s.letterScores[letter] || 0;
      const newScore = correct ? Math.min(current + 1, 5) : Math.max(current - 1, 0);
      return { ...s, letterScores: { ...s.letterScores, [letter]: newScore } };
    });
  }, []);

  const getLetterScore = useCallback((letter: string) => {
    return state.letterScores[letter] || 0;
  }, [state.letterScores]);

  const getTotalWordsStudied = useCallback(() => {
    return Object.values(state.studiedWords as Record<string, number[]>).reduce((sum, words) => sum + words.length, 0);
  }, [state.studiedWords]);

  const getTotalLettersEncountered = useCallback(() => {
    const letters = new Set<string>();
    Object.entries(state.studiedWords as Record<string, number[]>).forEach(([ref, indices]) => {
      const verse = VERSES.find(v => `${v.chapter}:${v.verse}` === ref);
      if (verse) {
        indices.forEach((i: number) => {
          if (verse.words[i]) extractLetters(verse.words[i].hebrew).forEach((l: string) => letters.add(l));
        });
      }
    });
    return letters.size;
  }, [state.studiedWords]);

  const getVersesCompleted = useCallback(() => {
    return Object.entries(state.studiedWords as Record<string, number[]>).filter(([ref, indices]) => {
      const verse = VERSES.find(v => `${v.chapter}:${v.verse}` === ref);
      return verse && indices.length >= verse.words.length;
    }).length;
  }, [state.studiedWords]);

  return (
    <StudyContext.Provider value={{
      state, setStudySelection, markWordStudied, isWordStudied,
      getVerseProgress, updateLetterScore, getLetterScore,
      getTotalWordsStudied, getTotalLettersEncountered, getVersesCompleted,
    }}>
      {children}
    </StudyContext.Provider>
  );
};

export const useStudy = () => {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used within StudyProvider');
  return ctx;
};
