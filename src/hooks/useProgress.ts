import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';

export interface LearnedWord {
    id: string;
    wordHebrew: string;
    wordTransliteration: string;
    wordEnglish: string;
    wordSpanish: string;
    verseRef: string;
    timesReviewed: number;
    lastReviewed: string;
    nextReview: string;
    easeFactor: number;
    intervalDays: number;
}

export function useProgress() {
    const { user } = useAuth();

    const markWordLearned = async (word: {
        hebrew: string;
        transliteration: string;
        english: string;
        spanish: string;
        verseRef: string;
    }) => {
        if (!user) return;

        // Verificar si ya existe
        const { data: existing } = await supabase
            .from('learned_words')
            .select('id')
            .eq('user_id', user.id)
            .eq('word_hebrew', word.hebrew)
            .single();

        if (!existing) {
            await supabase.from('learned_words').insert({
                user_id: user.id,
                word_hebrew: word.hebrew,
                word_transliteration: word.transliteration,
                word_english: word.english,
                word_spanish: word.spanish,
                verse_ref: word.verseRef,
            });

            // Actualizar contador en profiles
            await supabase.rpc('increment_words_studied', { user_id: user.id });
        }
    };

    const getLearnedWords = async (): Promise<LearnedWord[]> => {
        if (!user) return [];
        const { data } = await supabase
            .from('learned_words')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false });

        return (data || []).map(w => ({
            id: w.id,
            wordHebrew: w.word_hebrew,
            wordTransliteration: w.word_transliteration,
            wordEnglish: w.word_english,
            wordSpanish: w.word_spanish,
            verseRef: w.verse_ref,
            timesReviewed: w.times_reviewed,
            lastReviewed: w.last_reviewed,
            nextReview: w.next_review,
            easeFactor: w.ease_factor,
            intervalDays: w.interval_days,
        }));
    };

    const getWordsForReview = async (): Promise<LearnedWord[]> => {
        if (!user) return [];
        const now = new Date().toISOString();
        const { data } = await supabase
            .from('learned_words')
            .select('*')
            .eq('user_id', user.id)
            .lte('next_review', now)
            .order('next_review', { ascending: true })
            .limit(20);

        return (data || []).map(w => ({
            id: w.id,
            wordHebrew: w.word_hebrew,
            wordTransliteration: w.word_transliteration,
            wordEnglish: w.word_english,
            wordSpanish: w.word_spanish,
            verseRef: w.verse_ref,
            timesReviewed: w.times_reviewed,
            lastReviewed: w.last_reviewed,
            nextReview: w.next_review,
            easeFactor: w.ease_factor,
            intervalDays: w.interval_days,
        }));
    };

    const updateWordReview = async (wordId: string, quality: 0 | 1 | 2 | 3 | 4 | 5) => {
        if (!user) return;

        const { data: word } = await supabase
            .from('learned_words')
            .select('ease_factor, interval_days, times_reviewed')
            .eq('id', wordId)
            .single();

        if (!word) return;

        let { ease_factor, interval_days, times_reviewed } = word;

        // SM-2 algorithm
        if (quality >= 3) {
            if (times_reviewed === 1) interval_days = 1;
            else if (times_reviewed === 2) interval_days = 6;
            else interval_days = Math.round(interval_days * ease_factor);

            ease_factor = ease_factor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
            if (ease_factor < 1.3) ease_factor = 1.3;
        } else {
            interval_days = 1;
        }

        const nextReview = new Date();
        nextReview.setDate(nextReview.getDate() + interval_days);

        await supabase.from('learned_words').update({
            ease_factor,
            interval_days,
            times_reviewed: times_reviewed + 1,
            last_reviewed: new Date().toISOString(),
            next_review: nextReview.toISOString(),
        }).eq('id', wordId);
    };

    return { markWordLearned, getLearnedWords, getWordsForReview, updateWordReview };
}
