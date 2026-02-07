'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ChefHat, Award, Star, Heart, Instagram, Twitter, Facebook } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function ChefPage() {
    return (
        <main className="min-h-screen pt-32 pb-20 bg-cream-100 dark:bg-olive-900 overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">

                    <div className="grid lg:grid-cols-2 gap-16 items-center">

                        {/* Image Section */}
                        <motion.div
                            initial={{ x: -100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 1 }}
                            className="relative"
                        >
                            <div className="relative z-10 rounded-[3rem] overflow-hidden border-[12px] border-white dark:border-olive-800 shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1583394293214-28dea15ee548?q=80&w=1974"
                                    alt="Executive Chef Marco Rossi"
                                    className="w-full h-[700px] object-cover"
                                />
                            </div>

                            {/* Floating Decorative Card */}
                            <motion.div
                                animate={{ y: [0, -20, 0] }}
                                transition={{ duration: 5, repeat: Infinity }}
                                className="absolute -bottom-10 -right-10 bg-gold-500 p-8 rounded-3xl shadow-2xl z-20 text-white max-w-xs"
                            >
                                <Award className="w-10 h-10 mb-4" />
                                <h4 className="text-xl font-bold mb-2">Estrella Michelin</h4>
                                <p className="text-sm opacity-90 leading-relaxed italic">
                                    {`"La cocina es técnica, pero sobre todo es el sentimiento de una herencia que se comparte."`}
                                </p>
                            </motion.div>

                            {/* Abstract decorations */}
                            <div className="absolute -top-10 -left-10 w-64 h-64 bg-olive-500/10 blur-3xl rounded-full" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-olive-200 dark:border-olive-800 rounded-full opacity-30 -z-0" />
                        </motion.div>

                        {/* Content Section */}
                        <motion.div
                            initial={{ x: 100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="space-y-8"
                        >
                            <div>
                                <span className="text-gold-600 dark:text-gold-400 font-bold uppercase tracking-[0.3em] text-sm mb-4 block">Maestro de Cocina</span>
                                <h1 className="font-display text-6xl md:text-7xl font-bold text-olive-900 dark:text-cream-200 leading-tight">
                                    Marco <br />
                                    <span className="text-terracotta-500 italic">Rossi</span>
                                </h1>
                            </div>

                            <div className="space-y-6 text-lg text-olive-700 dark:text-cream-300 leading-relaxed italic">
                                <p>
                                    Nacido en el pequeño pueblo de Pienza, en el corazón de la Toscana, Marco Rossi creció entre los viñedos y el aroma del pan recién horneado de su abuela Isabella.
                                </p>
                                <p className="font-medium not-italic text-olive-900 dark:text-cream-100">
                                    Tras graduarse con honores en la Academia Culinaria de Florencia y trabajar en los restaurantes más prestigiosos de Roma y Milán, Marco decidió traer el alma de Italia a tierras zulianas.
                                </p>
                                <p>
                                    {`"Mi misión es simple: que cada cliente en Ciudad Ojeda sienta el mismo amor que yo sentía cuando la nonna servía su pasta carbonara un domingo por la tarde."`}
                                </p>
                            </div>

                            {/* Stats/Badges */}
                            <div className="grid grid-cols-2 gap-6 py-8 border-y border-olive-100 dark:border-olive-800">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-olive-50 dark:bg-olive-800 rounded-2xl flex items-center justify-center text-olive-500">
                                        <Star className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-olive-900 dark:text-cream-200">Experiencia</p>
                                        <p className="text-xs text-olive-400">20+ Años</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-olive-50 dark:bg-olive-800 rounded-2xl flex items-center justify-center text-olive-500">
                                        <Heart className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-olive-900 dark:text-cream-200">Pasión</p>
                                        <p className="text-xs text-olive-400">Artesanal</p>
                                    </div>
                                </div>
                            </div>

                            {/* Social */}
                            <div className="space-y-4">
                                <p className="text-sm font-bold uppercase tracking-widest text-olive-400">Sigue su arte:</p>
                                <div className="flex gap-4">
                                    {[Instagram, Twitter, Facebook].map((Icon, idx) => (
                                        <motion.button
                                            key={idx}
                                            whileHover={{ y: -5, color: '#D4816E' }}
                                            className="p-3 bg-white dark:bg-olive-800 rounded-full shadow-lg text-olive-500 transition-colors"
                                        >
                                            <Icon className="w-5 h-5" />
                                        </motion.button>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-8">
                                <Button className="px-12 py-5 text-lg">Ver Especialidades del Chef</Button>
                            </div>
                        </motion.div>

                    </div>
                </div>
            </div>
        </main>
    );
}
