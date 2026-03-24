import { useState, useEffect } from 'react';

export interface SefariaVerse {
    hebrew: string;
    english: string;
    spanish?: string; // Sefaria might not have Spanish natively, but we keep the interface matching
}

export interface ChapterData {
    verses: SefariaVerse[];
    loading: boolean;
    error: string | null;
}

export function cleanSefariaText(text: string): string {
    if (!text) return '';
    return text
        .replace(/<[^>]*>/g, '')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&nbsp;/g, ' ')
        .trim();
}

// Map to cache Sefaria API results to prevent redundant calls
const chapterCache = new Map<string, SefariaVerse[]>();

export function useGenesisChapter(chapter: number): ChapterData {
    const [verses, setVerses] = useState<SefariaVerse[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!chapter || chapter < 1 || chapter > 50) return;

        const cacheKey = `genesis-${chapter}`;
        if (chapterCache.has(cacheKey)) {
            setVerses(chapterCache.get(cacheKey)!);
            return;
        }

        setLoading(true);
        setError(null);

        // Fetch Genesis texts using Sefaria's free API
        fetch(`https://www.sefaria.org/api/texts/Genesis.${chapter}?context=0&pad=0`)
            .then(r => r.json())
            .then(data => {
                const heArray = Array.isArray(data.he) ? data.he : [];
                const enArray = Array.isArray(data.text) ? data.text : [];

                const result: SefariaVerse[] = heArray.map((he: string, i: number) => ({
                    hebrew: cleanSefariaText(he),
                    english: cleanSefariaText(enArray[i] || ''),
                }));

                chapterCache.set(cacheKey, result);
                setVerses(result);
                setLoading(false);
            })
            .catch(err => {
                setError('Error loading chapter. Please check your connection.');
                setLoading(false);
            });
    }, [chapter]);

    return { verses, loading, error };
}

// Hook to load a specific verse
export function useGenesisVerse(chapter: number, verse: number) {
    const { verses, loading, error } = useGenesisChapter(chapter);
    return {
        verse: verses[verse - 1] || null,
        loading,
        error
    };
}
