'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Music, Wine, GlassWater, Mail } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function EventsPage() {
    return (
        <main className="min-h-screen pt-32 pb-20 bg-cream-100 dark:bg-olive-900">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">

                    <div className="text-center mb-16">
                        <h1 className="font-display text-5xl md:text-6xl font-bold text-olive-900 dark:text-cream-200 mb-6">Celebraciones Inolvidables</h1>
                        <p className="text-olive-600 dark:text-cream-300 text-lg max-w-2xl mx-auto italic">
                            Desde cenas románticas hasta eventos corporativos, creamos el ambiente perfecto para tus momentos más especiales.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 mb-20">
                        <div className="relative group overflow-hidden rounded-[2.5rem] shadow-2xl h-[400px]">
                            <img
                                src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2098"
                                alt="Eventos Privados"
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-10 text-white">
                                <h3 className="text-3xl font-display font-bold mb-2">Salón Privado</h3>
                                <p className="text-cream-200 opacity-80 italic">Espacio exclusivo hasta para 40 personas.</p>
                            </div>
                        </div>

                        <div className="relative group overflow-hidden rounded-[2.5rem] shadow-2xl h-[400px]">
                            <img
                                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069"
                                alt="Catering"
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-10 text-white">
                                <h3 className="text-3xl font-display font-bold mb-2">Servicio de Catering</h3>
                                <p className="text-cream-200 opacity-80 italic">Llevamos el banquete de Oliva Garden a tu locación.</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-4 gap-8 mb-20 text-center">
                        {[
                            { icon: Users, title: 'Banquetes', desc: 'Menús personalizados para bodas y bautizos.' },
                            { icon: Music, title: 'Ambiente', desc: 'Música en vivo y decoración temática disponible.' },
                            { icon: Wine, title: 'Degustación', desc: 'Cavas exclusivas y sommeliers expertos.' },
                            { icon: Calendar, title: 'Reserva', desc: 'Asesoría completa en la planificación.' },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className="p-8 bg-white dark:bg-olive-800 rounded-3xl shadow-xl h-full border border-olive-50 dark:border-olive-700">
                                    <div className="w-12 h-12 bg-gold-100 dark:bg-gold-900/30 rounded-xl flex items-center justify-center mx-auto mb-6 text-gold-600">
                                        <item.icon className="w-6 h-6" />
                                    </div>
                                    <h4 className="font-bold text-olive-900 dark:text-cream-200 mb-3">{item.title}</h4>
                                    <p className="text-sm text-olive-500 italic leading-relaxed">{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <Card className="p-8 md:p-16 border-2 border-dashed border-olive-200 dark:border-olive-800 bg-transparent text-center">
                        <div className="max-w-2xl mx-auto">
                            <GlassWater className="w-16 h-16 text-terracotta-500 mx-auto mb-8" />
                            <h2 className="text-4xl font-display font-bold text-olive-900 dark:text-cream-200 mb-6">Contáctanos para tu Evento</h2>
                            <p className="text-olive-600 dark:text-cream-400 text-lg mb-10 leading-relaxed italic">
                                {`"Permítenos ayudarte a crear un evento que tus invitados recordarán por años. Cuéntanos tu idea y nosotros la haremos realidad con el toque italiano."`}
                            </p>
                            <Button className="px-12 py-5 text-lg flex items-center gap-3 mx-auto">
                                <Mail className="w-5 h-5" />
                                Solicitar Cotización
                            </Button>
                        </div>
                    </Card>

                </div>
            </div>
        </main>
    );
}
