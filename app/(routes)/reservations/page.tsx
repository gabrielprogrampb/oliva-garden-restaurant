'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, Utensils, Send, CheckCircle2 } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Card, CardContent } from '@/components/ui/Card';

export default function ReservationsPage() {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <main className="min-h-screen pt-32 pb-20 bg-cream-200 dark:bg-olive-900 flex items-center justify-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center p-8 max-w-lg"
                >
                    <div className="w-20 h-20 bg-olive-100 dark:bg-olive-800 rounded-full flex items-center justify-center mx-auto mb-6 text-olive-500">
                        <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h1 className="font-display text-4xl font-bold text-olive-900 dark:text-cream-200 mb-4">
                        ¡Reservación Recibida!
                    </h1>
                    <p className="text-olive-600 dark:text-cream-400 mb-8">
                        Gracias por elegir Oliva Garden. Hemos recibido tu solicitud de reserva y nos pondremos en contacto contigo pronto para confirmarla.
                    </p>
                    <Button onClick={() => setIsSubmitted(false)}>Hacer otra reserva</Button>
                </motion.div>
            </main>
        );
    }

    return (
        <main className="min-h-screen pt-32 pb-20 bg-cream-200 dark:bg-olive-900">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-16"
                    >
                        <span className="text-gold-600 dark:text-gold-400 uppercase tracking-[0.3em] text-xs font-bold mb-4 block">
                            Reserva tu Mesa
                        </span>
                        <h1 className="font-display text-5xl md:text-6xl font-bold text-olive-900 dark:text-cream-200 mb-6">
                            Una Experiencia Memorable
                        </h1>
                        <p className="text-olive-600 dark:text-cream-300 text-lg max-w-xl mx-auto">
                            Asegura tu lugar en nuestro jardín de sabores. Ya sea una cena romántica o una reunión familiar, estamos listos para recibirte.
                        </p>
                    </motion.div>

                    <div className="grid lg:grid-cols-5 gap-12">
                        {/* Info Section */}
                        <div className="lg:col-span-2 space-y-8">
                            <div className="p-8 bg-olive-500 text-white rounded-3xl shadow-olive">
                                <h3 className="font-display text-2xl font-bold mb-6">Información Útil</h3>
                                <ul className="space-y-6">
                                    <li className="flex gap-4">
                                        <Clock className="w-6 h-6 text-gold-400 shrink-0" />
                                        <div>
                                            <p className="font-bold">Horarios</p>
                                            <p className="text-sm opacity-80">Mar - Dom: 12:00 PM - 10:00 PM</p>
                                        </div>
                                    </li>
                                    <li className="flex gap-4">
                                        <Utensils className="w-6 h-6 text-gold-400 shrink-0" />
                                        <div>
                                            <p className="font-bold">Código de Vestimenta</p>
                                            <p className="text-sm opacity-80">Casual Elegante</p>
                                        </div>
                                    </li>
                                    <li className="flex gap-4">
                                        <Users className="w-6 h-6 text-gold-400 shrink-0" />
                                        <div>
                                            <p className="font-bold">Grupos Grandes</p>
                                            <p className="text-sm opacity-80">Para más de 8 personas, por favor contáctanos por WhatsApp.</p>
                                        </div>
                                    </li>
                                </ul>
                            </div>

                            <Card className="p-8">
                                <h4 className="font-bold text-olive-900 dark:text-cream-200 mb-4">Ubicación</h4>
                                <p className="text-sm text-olive-600 dark:text-cream-400 leading-relaxed mb-4">
                                    C.C. Oliva, Av. Intercomunal.<br />
                                    Ciudad Ojeda, Edo. Zulia.
                                </p>
                                <div className="aspect-video rounded-xl overflow-hidden shadow-inner border border-olive-100 dark:border-olive-800">
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15707.25001994725!2d-71.32100080160524!3d10.195876561644067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e89d10eca697aef%3A0x9b445117f75af0ca!2sRestaurant%20Oliva%20Garden!5e0!3m2!1ses-419!2sve!4v1770466509637!5m2!1ses-419!2sve"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    ></iframe>
                                </div>
                            </Card>
                        </div>

                        {/* Form Section */}
                        <div className="lg:col-span-3">
                            <Card className="p-8 md:p-10 shadow-2xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-400/10 blur-3xl rounded-full -mr-16 -mt-16" />

                                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <Input
                                            label="Nombre Completo"
                                            placeholder="Tu nombre..."
                                            required
                                        />
                                        <Input
                                            label="Correo Electrónico"
                                            type="email"
                                            placeholder="tu@email.com"
                                            required
                                        />
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        <Input
                                            label="Teléfono"
                                            placeholder="+58 412 1234567"
                                            required
                                        />
                                        <div className="space-y-2">
                                            <label className="block text-sm font-medium text-olive-700 dark:text-cream-300">
                                                Número de Personas
                                            </label>
                                            <div className="relative">
                                                <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-olive-400" />
                                                <select className="w-full pl-12 pr-4 py-3 bg-white dark:bg-olive-800/50 border-2 border-olive-200 dark:border-olive-700 rounded-lg focus:outline-none focus:border-gold-500 appearance-none">
                                                    {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                                                        <option key={n} value={n}>{n} {n === 1 ? 'Persona' : 'Personas'}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        <Input
                                            label="Fecha"
                                            type="date"
                                            required
                                            icon={<Calendar className="w-5 h-5" />}
                                        />
                                        <Input
                                            label="Hora"
                                            type="time"
                                            required
                                            icon={<Clock className="w-5 h-5" />}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium text-olive-700 dark:text-cream-300">
                                            Ocasión Especial / Notas
                                        </label>
                                        <textarea
                                            rows={4}
                                            className="w-full px-4 py-3 bg-white dark:bg-olive-800/50 border-2 border-olive-200 dark:border-olive-700 rounded-lg focus:outline-none focus:border-gold-500 transition-colors resize-none text-olive-900 dark:text-cream-200"
                                            placeholder="Ej: Cumpleaños, aniversario, intolerancias alimentarias..."
                                        />
                                    </div>

                                    <Button type="submit" className="w-full flex items-center justify-center gap-3">
                                        <Send className="w-5 h-5" />
                                        Confirmar Reservación
                                    </Button>

                                    <p className="text-[10px] text-center text-olive-400 italic">
                                        * Tu reservación estará sujeta a disponibilidad. Nos contactaremos en menos de 2 horas.
                                    </p>
                                </form>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
