'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, UserPlus, Phone, CreditCard, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authService } from '@/lib/supabase/auth';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { toast } from 'sonner';

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        cedula: '',
        password: '',
        confirmPassword: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            toast.error('Por favor ingresa un correo electrónico válido');
            return;
        }

        // Phone validation (only numbers and some symbols)
        const phoneDigits = formData.phone.replace(/\D/g, '');
        if (phoneDigits.length < 10) {
            toast.error('El número de teléfono debe tener al menos 10 dígitos');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            toast.error('Las contraseñas no coinciden');
            return;
        }

        setIsLoading(true);

        try {
            await authService.signUp({
                email: formData.email,
                password: formData.password,
                fullName: `${formData.firstName} ${formData.lastName}`,
                firstName: formData.firstName,
                lastName: formData.lastName,
                phone: formData.phone,
                cedula: formData.cedula
            });
            toast.success('¡Registro exitoso! Por favor verifica tu correo.');
            router.push('/login');
        } catch (error: any) {
            toast.error(error.message || 'Error al registrarse');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen pt-32 pb-20 bg-cream-100 dark:bg-olive-950 flex items-center justify-center p-4">
            <div className="w-full max-w-2xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-10"
                >
                    <h1 className="font-display text-4xl font-bold text-olive-900 dark:text-cream-50 mb-3">
                        Crea tu Cuenta
                    </h1>
                    <p className="text-olive-600 dark:text-cream-300">
                        Únete a la familia Oliva Garden y disfruta de beneficios exclusivos
                    </p>
                </motion.div>

                <Card className="p-8 shadow-2xl border-t-8 border- gold-500">
                    <form onSubmit={handleRegister} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <Input
                                label="Nombre"
                                name="firstName"
                                placeholder="Juan"
                                icon={<User className="w-5 h-5" />}
                                value={formData.firstName}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                label="Apellido"
                                name="lastName"
                                placeholder="Pérez"
                                icon={<User className="w-5 h-5" />}
                                value={formData.lastName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <Input
                                label="Cédula"
                                name="cedula"
                                placeholder="V-12345678"
                                icon={<CreditCard className="w-5 h-5" />}
                                value={formData.cedula}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                label="Teléfono"
                                name="phone"
                                placeholder="+58 412 1234567"
                                icon={<Phone className="w-5 h-5" />}
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <Input
                            label="Correo Electrónico"
                            name="email"
                            type="email"
                            placeholder="tu@email.com"
                            icon={<Mail className="w-5 h-5" />}
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <div className="grid md:grid-cols-2 gap-6">
                            <Input
                                label="Contraseña"
                                name="password"
                                type="password"
                                placeholder="••••••••"
                                icon={<Lock className="w-5 h-5" />}
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                label="Confirmar Contraseña"
                                name="confirmPassword"
                                type="password"
                                placeholder="••••••••"
                                icon={<Lock className="w-5 h-5" />}
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <Button
                            type="submit"
                            className="w-full flex items-center justify-center gap-3 py-4"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Registrando...' : (
                                <>
                                    <UserPlus className="w-5 h-5" />
                                    Crear Cuenta
                                </>
                            )}
                        </Button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-olive-100 dark:border-olive-800">
                        <p className="text-center text-sm text-olive-500 dark:text-cream-400">
                            ¿Ya tienes una cuenta?{' '}
                            <Link
                                href="/login"
                                className="font-bold text-olive-900 dark:text-gold-500 hover:underline"
                            >
                                Inicia sesión aquí
                            </Link>
                        </p>
                    </div>
                </Card>
            </div>
        </main>
    );
}
