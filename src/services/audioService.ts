// Audio Service for Hebrew pronunciation
// Uses Google Translate TTS + Web Speech API as fallback

export type AudioSpeed = 'slow' | 'normal' | 'fast';

export class AudioService {
    private static speechSynth = window.speechSynthesis;
    private static currentAudio: HTMLAudioElement | null = null;

    static stop(): void {
        if (this.currentAudio) {
            this.currentAudio.pause();
            this.currentAudio.currentTime = 0;
            this.currentAudio = null;
        }
        if (this.speechSynth) {
            this.speechSynth.cancel();
        }
    }

    // Speak a letter or word using Google Translate TTS (Native Hebrew)
    static speakHebrew(text: string, speed: AudioSpeed = 'slow'): void {
        this.stop();

        try {
            const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=he&client=tw-ob`;
            const audio = new Audio(url);

            // Adjust playback rate based on speed parameter
            if (speed === 'slow') audio.playbackRate = 0.7;
            else if (speed === 'normal') audio.playbackRate = 1.0;
            else if (speed === 'fast') audio.playbackRate = 1.3;

            this.currentAudio = audio;

            audio.play().catch(err => {
                console.error("Audio play failed, using fallback:", err);
                this.speakHebrewFallback(text, speed);
            });
        } catch (err) {
            console.error("Error creating audio, using fallback:", err);
            this.speakHebrewFallback(text, speed);
        }
    }

    private static speakHebrewFallback(text: string, speed: AudioSpeed): void {
        if (!this.speechSynth) return;
        this.speechSynth.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'he-IL';

        if (speed === 'slow') utterance.rate = 0.65;
        else if (speed === 'normal') utterance.rate = 0.85;
        else if (speed === 'fast') utterance.rate = 1.1;

        const voices = this.speechSynth.getVoices();
        const hebrewVoice = voices.find(v => v.lang.startsWith('he'));
        if (hebrewVoice) utterance.voice = hebrewVoice;

        this.speechSynth.speak(utterance);
    }

    // Speak English/Spanish letter name
    static speakLetterName(letterName: string, language: 'en' | 'es' = 'en', speed: AudioSpeed = 'normal'): void {
        if (!this.speechSynth) return;
        this.speechSynth.cancel();
        const utterance = new SpeechSynthesisUtterance(letterName);
        utterance.lang = language === 'es' ? 'es-ES' : 'en-US';

        if (speed === 'slow') utterance.rate = 0.6;
        else if (speed === 'normal') utterance.rate = 0.85;
        else if (speed === 'fast') utterance.rate = 1.1;

        this.speechSynth.speak(utterance);
    }

    // Speak transliteration (helpful for beginners)
    static speakTransliteration(text: string, language: 'en' | 'es' = 'en', speed: AudioSpeed = 'normal'): void {
        this.speakLetterName(text, language, speed);
    }

    static isSupported(): boolean {
        return 'speechSynthesis' in window || typeof Audio !== 'undefined';
    }
}
