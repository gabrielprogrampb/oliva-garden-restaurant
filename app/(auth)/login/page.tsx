'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, ArrowRight, Github } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authService } from '@/lib/supabase/auth';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { toast } from 'sonner';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            toast.error('Por favor ingresa un correo electrónico válido');
            return;
        }

        setIsLoading(true);

        try {
            await authService.signIn({ email, password });
            toast.success('¡Bienvenido de vuelta!');
            router.push('/');
        } catch (error: any) {
            toast.error(error.message || 'Error al iniciar sesión');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen pt-32 pb-20 bg-cream-100 dark:bg-olive-950 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-10"
                >
                    <h1 className="font-display text-4xl font-bold text-olive-900 dark:text-cream-50 mb-3">
                        Bienvenido
                    </h1>
                    <p className="text-olive-600 dark:text-cream-300 mb-6">
                        Ingresa tus credenciales para acceder a tu cuenta
                    </p>

                    {/* Demo Credentials Box */}
                    <div className="bg-gold-50 dark:bg-gold-900/20 border border-gold-200 dark:border-gold-800 rounded-xl p-4 text-left inline-block w-full">
                        <p className="text-xs font-bold text-gold-700 dark:text-gold-400 uppercase tracking-wider mb-2">Credenciales de Prueba (Modo Demo):</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                            <div>
                                <p className="text-olive-500 dark:text-cream-400 font-medium">Admin:</p>
                                <code className="text-olive-900 dark:text-gold-500">admin@olivagarden.com</code>
                            </div>
                            <div>
                                <p className="text-olive-500 dark:text-cream-400 font-medium">Usuario:</p>
                                <code className="text-olive-900 dark:text-gold-500">user@olivagarden.com</code>
                            </div>
                            <div className="sm:col-span-2 mt-1 pt-1 border-t border-gold-100 dark:border-gold-900">
                                <p className="text-olive-500 dark:text-cream-400 font-medium">Contraseña: <code className="text-olive-900 dark:text-gold-500">demo123</code></p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <Card className="p-8 shadow-2xl border-t-8 border-gold-500">
                    <form onSubmit={handleLogin} className="space-y-6">
                        <Input
                            label="Correo Electrónico"
                            type="email"
                            placeholder="tu@email.com"
                            icon={<Mail className="w-5 h-5" />}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <Input
                            label="Contraseña"
                            type="password"
                            placeholder="••••••••"
                            icon={<Lock className="w-5 h-5" />}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <div className="flex items-center justify-end">
                            <Link
                                href="/forgot-password"
                                className="text-sm font-bold text-gold-600 hover:text-gold-700 transition-colors"
                            >
                                ¿Olvidaste tu contraseña?
                            </Link>
                        </div>

                        <Button
                            type="submit"
                            className="w-full flex items-center justify-center gap-3 py-4"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Iniciando sesión...' : (
                                <>
                                    <LogIn className="w-5 h-5" />
                                    Iniciar Sesión
                                </>
                            )}
                        </Button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-olive-100 dark:border-olive-800">
                        <p className="text-center text-sm text-olive-500 dark:text-cream-400">
                            ¿No tienes una cuenta?{' '}
                            <Link
                                href="/register"
                                className="font-bold text-olive-900 dark:text-gold-500 hover:underline"
                            >
                                Regístrate aquí
                            </Link>
                        </p>
                    </div>
                </Card>
            </div>
        </main>
    );
}
