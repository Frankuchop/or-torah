import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Sparkles, Mail, Lock, User as UserIcon, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function LoginPage() {
    const { login, register, continueAsGuest } = useAuth();
    const { t, language } = useLanguage();
    const [isLoginTab, setIsLoginTab] = useState(true);
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [emailSent, setEmailSent] = useState(false);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccessMsg('');

        if (!email.includes('@') || !email.includes('.')) {
            setError(t('login.invalidEmail'));
            return;
        }

        if (password.length < 6) {
            setError(t('login.passwordTooShort'));
            return;
        }

        setIsSubmitting(true);
        try {
            if (isLoginTab) {
                const { success, error: authError } = await login(email, password);
                if (!success) {
                    if (authError?.toLowerCase().includes('rate limit')) {
                        setError(t('login.rateLimit'));
                    } else {
                        setError(authError === 'Invalid login credentials' ? t('login.wrongCredentials') : authError || t('login.wrongCredentials'));
                    }
                }
            } else {
                if (name.trim().length < 2) {
                    setError(t('login.nameTooShort'));
                    setIsSubmitting(false);
                    return;
                }
                const { success, error: authError } = await register(name, email, password);
                if (!success) {
                    if (authError?.toLowerCase().includes('rate limit')) {
                        setError(t('login.rateLimit'));
                    } else {
                        setError(authError?.includes('already registered') ? t('login.emailExists') : authError || t('login.emailExists'));
                    }
                } else {
                    confetti({
                        particleCount: 150,
                        spread: 70,
                        origin: { y: 0.6 },
                        colors: ['#C9A84C', '#F0C040', '#0D1B2A']
                    });
                    setSuccessMsg(language === 'es'
                        ? `¡Revisa tu correo! Enviamos un enlace de confirmación a: ${email}`
                        : `Check your inbox! We sent a confirmation link to: ${email}`);
                    setEmailSent(true);
                }
            }
        } catch (err) {
            setError('An unexpected error occurred.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-navy flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* Background Star Pattern (subtle) */}
            <div className="absolute inset-0 opacity-5 pointer-events-none"
                style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"60\" height=\"60\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"%23C9A84C\" stroke-width=\"1\"><polygon points=\"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2\"/></svg>')", backgroundSize: '120px' }}
            />

            <div className="w-full max-w-md animate-fade-in-up z-10">
                <div className="text-center mb-10">
                    <div className="inline-block relative">
                        <h1 className="font-hebrew text-7xl font-bold text-transparent bg-clip-text bg-gradient-gold drop-shadow-[0_0_15px_rgba(201,168,76,0.3)] animate-golden-pulse" dir="rtl">
                            אוֹר תּוֹרָה
                        </h1>
                        <Sparkles className="absolute -top-4 -right-6 text-gold h-6 w-6 animate-pulse" />
                    </div>
                    <p className="text-xl text-gold-light mt-4 font-serif italic tracking-wider">
                        {t('login.title')}
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                        {t('login.subtitle')}
                    </p>
                </div>

                <div className="parchment-card p-8">
                    {/* Tabs */}
                    <div className="flex mb-6 border-b border-border">
                        <button
                            className={`flex-1 pb-3 text-sm font-semibold transition-all ${isLoginTab ? 'text-primary border-b-2 border-primary' : 'text-muted-foreground hover:text-foreground'}`}
                            onClick={() => { setIsLoginTab(true); setError(''); setSuccessMsg(''); }}
                        >
                            {t('login.signin')}
                        </button>
                        <button
                            className={`flex-1 pb-3 text-sm font-semibold transition-all ${!isLoginTab ? 'text-primary border-b-2 border-primary' : 'text-muted-foreground hover:text-foreground'}`}
                            onClick={() => { setIsLoginTab(false); setError(''); setSuccessMsg(''); }}
                        >
                            {t('login.signup')}
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {!isLoginTab && (
                            <div className="relative">
                                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder={t('login.name')}
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full bg-background/50 border border-border rounded-xl py-3 pl-10 pr-4 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                    required={!isLoginTab}
                                />
                            </div>
                        )}

                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <input
                                type="email"
                                placeholder={t('login.email')}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-background/50 border border-border rounded-xl py-3 pl-10 pr-4 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                required
                            />
                        </div>

                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <input
                                type="password"
                                placeholder={t('login.password')}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-background/50 border border-border rounded-xl py-3 pl-10 pr-4 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                required
                            />
                        </div>

                        {error && (
                            <p className="text-destructive text-sm font-medium animate-gentle-shake text-center">
                                {error}
                            </p>
                        )}

                        {successMsg && (
                            <div className="rounded-lg bg-green-500/10 border border-green-500/30 p-3 text-center animate-fade-in-up">
                                <p className="text-sm font-medium text-green-600 dark:text-green-400">
                                    {successMsg}
                                </p>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isSubmitting || emailSent}
                            className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-gold py-3 px-6 font-bold tracking-wide transition-all hover:scale-[1.02] shadow-[0_4px_15px_rgba(201,168,76,0.3)] disabled:opacity-70 disabled:hover:scale-100"
                        >
                            {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : (isLoginTab ? t('login.signin') : t('login.signup'))}
                        </button>

                        {/* Note removed because Supabase needs email confirmation! */}
                    </form>

                    <div className="mt-6 text-center">
                        <div className="flex items-center justify-center gap-4 mb-6">
                            <div className="h-px bg-border flex-1" />
                            <span className="text-xs text-muted-foreground uppercase tracking-wider">{t('login.or')}</span>
                            <div className="h-px bg-border flex-1" />
                        </div>

                        <button
                            onClick={continueAsGuest}
                            className="w-full rounded-xl border-2 border-gold/40 bg-transparent text-gold py-3 px-6 font-semibold tracking-wide transition-all hover:bg-gold/10"
                        >
                            {t('login.guest')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
