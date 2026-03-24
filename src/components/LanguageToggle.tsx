import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

export function LanguageToggle() {
    const { language, setLanguage } = useLanguage();

    return (
        <div className="flex items-center gap-2 bg-muted/50 rounded-full p-1 border">
            <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-full text-sm font-serif transition-all ${language === 'en'
                        ? 'bg-primary text-primary-foreground font-semibold shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
            >
                🇺🇸 EN
            </button>
            <button
                onClick={() => setLanguage('es')}
                className={`px-3 py-1 rounded-full text-sm font-serif transition-all ${language === 'es'
                        ? 'bg-primary text-primary-foreground font-semibold shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
            >
                🇪🇸 ES
            </button>
        </div>
    );
}
