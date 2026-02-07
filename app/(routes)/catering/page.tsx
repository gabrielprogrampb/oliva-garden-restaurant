'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ChefHat, Utensils, Star, Heart, Phone } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function CateringPage() {
    return (
        <main className="min-h-screen pt-32 pb-20 bg-cream-100 dark:bg-olive-900">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">

                    <div className="text-center mb-16">
                        <h1 className="font-display text-5xl md:text-6xl font-bold text-olive-900 dark:text-cream-200 mb-6">Servicio de Catering</h1>
                        <p className="text-olive-600 dark:text-cream-300 text-lg max-w-2xl mx-auto italic">
                            Llevamos la elegancia y el sabor de Oliva Garden a tu evento privado, oficina o residencia.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
                        <motion.div
                            initial={{ x: -100, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="relative z-10 rounded-[3rem] overflow-hidden border-[8px] border-white dark:border-olive-800 shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1530101128233-8a58bf53a153?q=80&w=2070"
                                    alt="Professional Catering"
                                    className="w-full h-[600px] object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-gold-400/10 blur-3xl rounded-full" />
                        </motion.div>

                        <div className="space-y-8">
                            <h2 className="text-4xl font-display font-bold text-olive-900 dark:text-cream-200">El Banquete <span className="text-gold-600">Perfecto</span></h2>
                            <p className="text-lg text-olive-700 dark:text-cream-300 leading-relaxed italic">
                                {`"Nuestro servicio de catering no se trata solo de comida; se trata de crear una atmósfera de hospitalidad italiana donde tú solo tengas que preocuparte por disfrutar."`}
                            </p>

                            <div className="space-y-6">
                                {[
                                    { title: 'Menús a medida', desc: 'Desde bandejas de antipastos hasta estaciones de pasta en vivo.' },
                                    { title: 'Personal profesional', desc: 'Meseros, bartenders y coordinadores a tu disposición.' },
                                    { title: 'Montaje completo', desc: 'Nos encargamos de la mantelería, vajilla y presentación.' },
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="w-10 h-10 rounded-full bg-olive-500 text-white flex items-center justify-center flex-shrink-0">
                                            <Star className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-olive-900 dark:text-cream-100">{item.title}</h4>
                                            <p className="text-sm text-olive-500">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="pt-8">
                                <Button className="px-12 py-5 text-lg">Hacer una Consulta</Button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </main>
    );
}
