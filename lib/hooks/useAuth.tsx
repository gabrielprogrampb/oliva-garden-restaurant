'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '../supabase/client';
import { authService, UserProfile } from '../supabase/auth';

interface AuthContextType {
    user: User | null;
    session: Session | null;
    profile: UserProfile | null;
    isLoading: boolean;
    signOut: () => Promise<void>;
    refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [session, setSession] = useState<Session | null>(null);
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const refreshProfile = useCallback(async () => {
        if (user) {
            const userProfile = await authService.getUserProfile(user.id);
            setProfile(userProfile);
        } else {
            setProfile(null);
        }
    }, [user]);

    useEffect(() => {
        const handleAuth = async () => {
            const session = await authService.getSession();
            setSession(session);
            setUser(session?.user ?? null);
            setIsLoading(false);
        };

        // Initial load
        handleAuth();

        // Listen for Supabase changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (_event, session: Session | null) => {
                setSession(session);
                setUser(session?.user ?? null);
                setIsLoading(false);
            }
        );

        // Listen for Mock changes
        const handleMockChange = () => {
            handleAuth();
        };

        if (typeof window !== 'undefined') {
            window.addEventListener('mockAuthStateChange', handleMockChange);
        }

        return () => {
            subscription.unsubscribe();
            if (typeof window !== 'undefined') {
                window.removeEventListener('mockAuthStateChange', handleMockChange);
            }
        };
    }, []);

    useEffect(() => {
        if (user) {
            refreshProfile();
        } else {
            setProfile(null);
        }
    }, [user, refreshProfile]);

    const signOut = async () => {
        await authService.signOut();
    };

    return (
        <AuthContext.Provider value={{ user, session, profile, isLoading, signOut, refreshProfile }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
