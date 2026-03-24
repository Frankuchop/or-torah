import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export interface User {
    id: string;
    name: string;
    email?: string;
    avatar: string;
    points: number;
    lettersLearned: number;
    wordsStudied: number;
    versesCompleted: number;
    streak: number;
    lastStudyDate: string;
}

interface AuthContextType {
    user: User | null;
    isGuest: boolean;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<{ success: boolean, error?: string }>;
    register: (name: string, email: string, password: string) => Promise<{ success: boolean, error?: string }>;
    logout: () => void;
    continueAsGuest: () => void;
    updateProgress: (updates: Partial<User>) => Promise<void>;
    addPoints: (points: number) => Promise<void>;
}

const AVATARS = ['📖', '✡️', '🕎', '⭐', '🌟', '📜', '🔯', '🕍'];

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isGuest, setIsGuest] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check active session
        supabase.auth.getSession().then(({ data: { session } }) => {
            if (session?.user) {
                fetchProfile(session.user.id);
            } else {
                const savedGuest = localStorage.getItem('ortorah-guest');
                if (savedGuest) {
                    setIsGuest(true);
                }
                setIsLoading(false);
            }
        });

        const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
            if (event === 'SIGNED_IN' && session?.user) {
                setIsGuest(false);
                localStorage.removeItem('ortorah-guest');
                await fetchProfile(session.user.id);
            } else if (event === 'SIGNED_OUT') {
                setUser(null);
                setIsGuest(false);
                setIsLoading(false);
            }
        });

        return () => {
            authListener.subscription.unsubscribe();
        };
    }, []);

    const fetchProfile = async (userId: string) => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', userId)
                .single();

            if (error && error.code !== 'PGRST116') {
                console.error('Error fetching profile:', error);
            }

            if (data) {
                setUser({
                    id: data.id,
                    name: data.name,
                    avatar: data.avatar || '👤',
                    points: data.points || 0,
                    lettersLearned: data.letters_learned || 0,
                    wordsStudied: data.words_studied || 0,
                    versesCompleted: data.verses_completed || 0,
                    streak: data.streak || 1,
                    lastStudyDate: data.last_study_date || new Date().toISOString()
                });
            }
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const login = async (email: string, password: string) => {
        try {
            const { error } = await supabase.auth.signInWithPassword({ email, password });
            if (error) {
                return { success: false, error: error.message };
            }
            return { success: true };
        } catch (err: any) {
            return { success: false, error: err.message };
        }
    };

    const register = async (name: string, email: string, password: string) => {
        try {
            const { data, error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        name,
                        avatar: AVATARS[Math.floor(Math.random() * AVATARS.length)]
                    }
                }
            });

            if (error) {
                return { success: false, error: error.message };
            }
            return { success: true };
        } catch (err: any) {
            return { success: false, error: err.message };
        }
    };

    const logout = async () => {
        await supabase.auth.signOut();
        setUser(null);
        setIsGuest(false);
        localStorage.removeItem('ortorah-guest');
    };

    const continueAsGuest = () => {
        setIsGuest(true);
        localStorage.setItem('ortorah-guest', 'true');
    };

    const updateProgress = async (updates: Partial<User>) => {
        if (!user) return;
        const nextUser = { ...user, ...updates };
        setUser(nextUser);

        // Only persist if not guest
        if (!isGuest && user.id) {
            const dbParams: any = {};
            if (updates.points !== undefined) dbParams.points = updates.points;
            if (updates.lettersLearned !== undefined) dbParams.letters_learned = updates.lettersLearned;
            if (updates.wordsStudied !== undefined) dbParams.words_studied = updates.wordsStudied;
            if (updates.versesCompleted !== undefined) dbParams.verses_completed = updates.versesCompleted;
            if (updates.streak !== undefined) dbParams.streak = updates.streak;
            if (updates.lastStudyDate !== undefined) dbParams.last_study_date = updates.lastStudyDate;

            if (Object.keys(dbParams).length > 0) {
                await supabase.from('profiles').update(dbParams).eq('id', user.id);
            }
        }
    };

    const addPoints = async (points: number) => {
        if (!user) return;
        await updateProgress({ points: user.points + points });
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isGuest,
                isLoading,
                login,
                register,
                logout,
                continueAsGuest,
                updateProgress,
                addPoints
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
}
