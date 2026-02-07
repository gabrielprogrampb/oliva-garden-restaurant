'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ChefHat, Users, Heart, Star, Send } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

export default function CareersPage() {
    return (
        <main className="min-h-screen pt-32 pb-20 bg-cream-100 dark:bg-olive-900">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">

                    <div className="text-center mb-16">
                        <h1 className="font-display text-5xl md:text-6xl font-bold text-olive-900 dark:text-cream-200 mb-6">
                            Únete a Nuestra <span className="text-gold-600">Familia</span>
                        </h1>
                        <p className="text-olive-600 dark:text-cream-300 text-lg max-w-2xl mx-auto italic">
                            Buscamos personas apasionadas por la cocina y el servicio excepcional para formar parte del equipo de Oliva Garden.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-12 mb-20">
                        {[
                            { icon: ChefHat, title: 'Cocina', desc: 'Chefs, cocineros y ayudantes con amor por la tradición italiana.' },
                            { icon: Users, title: 'Servicio', desc: 'Meseros y anfitriones dedicados a crear experiencias memorables.' },
                            { icon: Heart, title: 'Cultura', desc: 'Un ambiente de trabajo cálido, profesional y lleno de aprendizaje.' },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="p-8 text-center h-full hover:shadow-2xl transition-all">
                                    <div className="w-16 h-16 bg-olive-50 dark:bg-olive-800 rounded-2xl flex items-center justify-center mx-auto mb-6 text-olive-500">
                                        <item.icon className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-olive-900 dark:text-cream-200 mb-4">{item.title}</h3>
                                    <p className="text-olive-600 dark:text-cream-400 leading-relaxed italic">{`"${item.desc}"`}</p>
                                </Card>
                            </motion.div>
                        ))}
                    </div>

                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-4xl font-display font-bold text-olive-900 dark:text-cream-200 mb-6">Envía tu CV</h2>
                            <p className="text-olive-600 dark:text-cream-400 mb-8 leading-relaxed">
                                Si crees que tienes lo necesario para brillar en Oliva Garden, completa el siguiente formulario. Nos pondremos en contacto contigo cuando surjan vacantes que coincidan con tu perfil.
                            </p>

                            <div className="space-y-4 mb-8">
                                <div className="flex items-center gap-3 text-olive-700 dark:text-gold-500 font-bold">
                                    <Star className="w-5 h-5" />
                                    <span>Entrenamiento continuo</span>
                                </div>
                                <div className="flex items-center gap-3 text-olive-700 dark:text-gold-500 font-bold">
                                    <Star className="w-5 h-5" />
                                    <span>Excelente ambiente laboral</span>
                                </div>
                                <div className="flex items-center gap-3 text-olive-700 dark:text-gold-500 font-bold">
                                    <Star className="w-5 h-5" />
                                    <span>Beneficios competitivos</span>
                                </div>
                            </div>
                        </div>

                        <Card className="p-8 md:p-10 shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gold-400/5 blur-3xl rounded-full" />

                            <form className="space-y-6">
                                <Input label="Nombre Completo" placeholder="Ej: Juan Pérez" required />
                                <Input label="Correo Electrónico" type="email" placeholder="tu@email.com" required />
                                <Input label="Teléfono" type="tel" placeholder="+58 412 1234567" required />

                                <div className="space-y-2">
                                    <label className="block text-sm font-medium text-olive-700 dark:text-cream-300">Área de Interés</label>
                                    <select className="w-full px-4 py-3 bg-white dark:bg-olive-800/50 border-2 border-olive-200 dark:border-olive-700 rounded-lg text-olive-900 dark:text-cream-200 focus:outline-none focus:border-gold-500 transition-colors">
                                        <option>Cocina / Chef</option>
                                        <option>Servicio / Mesero</option>
                                        <option>Administración</option>
                                        <option>Limpieza / Mantenimiento</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-sm font-medium text-olive-700 dark:text-cream-300 font-bold">Enlace a tu CV (Google Drive/LinkedIn)</label>
                                    <Input placeholder="https://..." required />
                                </div>

                                <Button className="w-full flex items-center justify-center gap-3 py-6">
                                    Enviar Postulación
                                    <Send className="w-5 h-5" />
                                </Button>
                            </form>
                        </Card>
                    </div>

                </div>
            </div>
        </main>
    );
}
