import { useState, useEffect } from 'react';

const SEFARIA_API = 'https://www.sefaria.org/api/texts/';

export interface SefariaVerse {
    hebrew: string;
    english: string;
    ref: string;
    spanish?: string;
}

export function useSefariaVerse(book: string, chapter: number, verse: number) {
    const [data, setData] = useState<SefariaVerse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!chapter || !verse) return;

        setLoading(true);
        const ref = `${book}%20${chapter}.${verse}`;

        fetch(`${SEFARIA_API}${ref}?context=0`)
            .then(r => r.json())
            .then(data => {
                setData({
                    hebrew: Array.isArray(data.he) ? data.he.join(' ') : data.he,
                    english: Array.isArray(data.text) ? data.text.join(' ') : data.text,
                    ref: data.ref
                });
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, [book, chapter, verse]);

    return { data, loading, error };
}

// Hook to load a complete chapter
export function useSefariaChapter(book: string, chapter: number) {
    const [verses, setVerses] = useState<SefariaVerse[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!chapter) return;
        setLoading(true);

        const ref = `${book}%20${chapter}`;
        fetch(`${SEFARIA_API}${ref}?context=0`)
            .then(r => r.json())
            .then(data => {
                const heArray = Array.isArray(data.he) ? data.he : [data.he];
                const enArray = Array.isArray(data.text) ? data.text : [data.text];

                const result = heArray.map((he: string, i: number) => ({
                    hebrew: he,
                    english: enArray[i] || '',
                    ref: `${book} ${chapter}:${i + 1}`
                }));

                setVerses(result);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [book, chapter]);

    return { verses, loading };
}
