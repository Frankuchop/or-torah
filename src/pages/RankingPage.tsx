import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth, User } from '@/contexts/AuthContext';
import { Trophy, Medal, Star, Crown, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const DEMO_USERS: Partial<User>[] = [
    { id: 'demo1', name: 'Rabino Moshe Cohen', avatar: '📖', points: 4850, lettersLearned: 22, wordsStudied: 145, versesCompleted: 12 },
    { id: 'demo2', name: 'Sarah Levi', avatar: '✡️', points: 3920, lettersLearned: 22, wordsStudied: 98, versesCompleted: 8 },
    { id: 'demo3', name: 'David Mizrahi', avatar: '🕎', points: 2750, lettersLearned: 18, wordsStudied: 67, versesCompleted: 5 },
    { id: 'demo4', name: 'Miriam Goldstein', avatar: '⭐', points: 1890, lettersLearned: 15, wordsStudied: 43, versesCompleted: 3 },
    { id: 'demo5', name: 'Yosef Ben-David', avatar: '🔯', points: 980, lettersLearned: 10, wordsStudied: 22, versesCompleted: 1 },
];

export default function RankingPage() {
    const { t } = useLanguage();
    const { user } = useAuth();
    const [leaderboard, setLeaderboard] = useState<Partial<User>[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchLeaderboard = async () => {
            setIsLoading(true);
            try {
                const { data, error } = await supabase
                    .from('profiles')
                    .select('*')
                    .order('points', { ascending: false })
                    .limit(20);

                let board: Partial<User>[] = [];
                if (data && !error) {
                    board = data.map(d => ({
                        id: d.id,
                        name: d.name,
                        avatar: d.avatar,
                        points: d.points
                    }));
                }

                // Add mock users if the board is empty or only has the current user
                if (board.length <= 1) {
                    const existingIds = new Set(board.map(u => u.id));
                    const neededMocks = DEMO_USERS.filter(m => !existingIds.has(m.id));
                    board = [...board, ...neededMocks];
                }

                board.sort((a, b) => (b.points || 0) - (a.points || 0));
                setLeaderboard(board.slice(0, 20)); // Top 20
            } catch (err) {
                console.error("Error fetching leaderboard", err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchLeaderboard();
    }, [user]);

    const top3 = leaderboard.slice(0, 3);
    const rest = leaderboard.slice(3);

    const maxPoints = top3[0]?.points || 1;

    return (
        <div className="mx-auto max-w-2xl px-4 pt-8 pb-8 relative min-h-[80vh]">
            <header className="mb-10 text-center animate-fade-in-up">
                <div className="flex items-center justify-center gap-2 mb-2">
                    <Trophy className="h-6 w-6 text-gold drop-shadow-[0_0_8px_rgba(201,168,76,0.6)]" />
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-gold">
                        {t('ranking.title')}
                    </h1>
                </div>
                <p className="text-sm text-gold-light font-serif italic">{t('ranking.subtitle')}</p>
            </header>

            {isLoading ? (
                <div className="flex justify-center items-center h-64">
                    <Loader2 className="w-8 h-8 text-gold animate-spin" />
                </div>
            ) : (
                <>
                    {/* Podium */}
                    {top3.length > 0 && (
                        <div className="flex justify-center items-end gap-2 md:gap-4 h-64 mb-12 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                            {/* 2nd Place */}
                            {top3[1] && (
                                <div className="flex flex-col items-center w-28 translate-y-4 animate-badge-enter" style={{ animationDelay: '0.3s' }}>
                                    <div className="relative mb-2">
                                        <Medal className="h-8 w-8 text-slate-300 absolute -top-4 -right-2 drop-shadow-md z-10" />
                                        <div className="h-14 w-14 rounded-full bg-card border-4 border-slate-300 flex items-center justify-center text-3xl shadow-[0_0_15px_rgba(148,163,184,0.4)]">
                                            {top3[1].avatar}
                                        </div>
                                    </div>
                                    <div className="h-28 w-full rounded-t-xl bg-gradient-to-b from-slate-300/20 to-transparent border-t-2 border-slate-300 flex flex-col items-center pt-2">
                                        <span className="font-bold text-sm text-foreground truncate w-full text-center px-1">{top3[1].name}</span>
                                        <span className="text-xs text-slate-400 font-bold">{top3[1].points} pts</span>
                                    </div>
                                </div>
                            )}

                            {/* 1st Place */}
                            <div className="flex flex-col items-center w-32 z-10 animate-badge-enter" style={{ animationDelay: '0.4s' }}>
                                <div className="relative mb-3">
                                    <Crown className="h-10 w-10 text-gold absolute -top-6 -right-3 drop-shadow-[0_0_10px_rgba(201,168,76,0.8)] z-10" />
                                    <div className="h-20 w-20 rounded-full bg-card border-4 border-gold flex items-center justify-center text-4xl shadow-gold-lg relative">
                                        <div className="absolute inset-0 rounded-full bg-gold/10 animate-ping opacity-20"></div>
                                        {top3[0].avatar}
                                    </div>
                                </div>
                                <div className="h-36 w-full rounded-t-xl bg-gradient-to-b from-gold/30 to-transparent border-t-2 border-gold flex flex-col items-center pt-3 shadow-[0_-10px_20px_rgba(201,168,76,0.15)]">
                                    <span className="font-extrabold text-base text-gold truncate w-full text-center px-1">{top3[0].name}</span>
                                    <span className="text-sm text-gold-light font-bold flex items-center gap-1"><Star className="h-3 w-3 fill-gold" /> {top3[0].points} pts</span>
                                </div>
                            </div>

                            {/* 3rd Place */}
                            {top3[2] && (
                                <div className="flex flex-col items-center w-28 translate-y-8 animate-badge-enter" style={{ animationDelay: '0.5s' }}>
                                    <div className="relative mb-2">
                                        <Medal className="h-8 w-8 text-amber-700 absolute -top-4 -right-2 drop-shadow-md z-10" />
                                        <div className="h-14 w-14 rounded-full bg-card border-4 border-amber-700 flex items-center justify-center text-3xl shadow-[0_0_15px_rgba(180,83,9,0.4)]">
                                            {top3[2].avatar}
                                        </div>
                                    </div>
                                    <div className="h-24 w-full rounded-t-xl bg-gradient-to-b from-amber-700/20 to-transparent border-t-2 border-amber-700 flex flex-col items-center pt-2">
                                        <span className="font-bold text-sm text-foreground truncate w-full text-center px-1">{top3[2].name}</span>
                                        <span className="text-xs text-amber-600 font-bold">{top3[2].points} pts</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* List */}
                    <div className="space-y-3 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        {rest.map((rUser, idx) => {
                            const rank = idx + 4;
                            const isMe = rUser.id === user?.id;
                            const relativeWidth = Math.max(5, ((rUser.points || 0) / maxPoints) * 100);

                            return (
                                <div
                                    key={rUser.id || idx}
                                    className={`parchment-card p-3 flex items-center gap-4 transition-all hover:scale-[1.01] ${isMe ? 'border-gold bg-gold/5 shadow-gold' : ''}`}
                                >
                                    <div className="w-6 text-center font-bold text-muted-foreground">{rank}</div>
                                    <div className="h-10 w-10 shrink-0 rounded-full bg-background border border-border flex items-center justify-center text-xl">
                                        {rUser.avatar || '👤'}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-baseline mb-1">
                                            <span className={`font-semibold truncate flex items-center gap-2 ${isMe ? 'text-gold' : 'text-foreground'}`}>
                                                {rUser.name}
                                                {isMe && <span className="text-[10px] bg-gold text-navy px-1.5 py-0.5 rounded-sm uppercase tracking-wider">{t('ranking.you')}</span>}
                                                {rUser.id?.startsWith('demo') && <span className="text-[10px] bg-muted text-muted-foreground border border-border px-1.5 py-0.5 rounded-sm uppercase tracking-wider">{t('ranking.demo')}</span>}
                                            </span>
                                            <span className="text-sm font-bold text-primary shrink-0">{rUser.points || 0} <span className="text-xs font-normal text-muted-foreground">{t('ranking.points')}</span></span>
                                        </div>
                                        <div className="h-1.5 w-full bg-background rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full transition-all duration-1000 ${isMe ? 'bg-gold' : 'bg-primary/50'}`}
                                                style={{ width: `${relativeWidth}%` }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </>
            )}
        </div>
    );
}
