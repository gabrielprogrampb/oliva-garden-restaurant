'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Star, Users, Award, ChefHat, MapPin } from 'lucide-react';
import Image from 'next/image';

const stats = [
    { label: 'Años de Tradición', value: '25+', icon: Star },
    { label: 'Recetas Originales', value: '150+', icon: Award },
    { label: 'Clientes Felices', value: '10k+', icon: Users },
    { label: 'Chefs Expertos', value: '12', icon: ChefHat },
];

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-cream-200 dark:bg-olive-900 overflow-hidden">
            {/* Hero Section */}
            <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
                <motion.div
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.5 }}
                    className="absolute inset-0 z-0"
                >
                    <div
                        className="w-full h-full bg-fixed"
                        style={{
                            backgroundImage: 'url("https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070")',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                        }}
                    />
                    <div className="absolute inset-0 bg-olive-900/60 backdrop-blur-[2px]" />
                </motion.div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.span
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-gold-400 uppercase tracking-[0.4em] text-sm font-bold mb-6 block"
                    >
                        Nuestra Historia
                    </motion.span>
                    <motion.h1
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.7 }}
                        className="font-display text-6xl md:text-8xl font-bold text-white mb-8"
                    >
                        Passione per la <br />
                        <span className="text-gold-500 italic">Cucina Italiana</span>
                    </motion.h1>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 1, duration: 1 }}
                        className="w-32 h-1 bg-gold-500 mx-auto rounded-full"
                    />
                </div>
            </section>

            {/* Story Section */}
            <section className="py-24 relative">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ x: -50, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white dark:border-olive-800">
                                <img
                                    src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974"
                                    alt="Nuestra cocina"
                                    className="w-full h-[600px] object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-terracotta-500/10 blur-3xl rounded-full" />
                            <div className="absolute -top-10 -left-10 w-48 h-48 bg-gold-400/10 blur-3xl rounded-full" />

                            {/* Floating Badge */}
                            <motion.div
                                animate={{ y: [0, -20, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className="absolute top-10 -right-8 p-6 bg-white dark:bg-olive-800 rounded-3xl shadow-2xl z-20 hidden md:block"
                            >
                                <p className="text-olive-900 dark:text-cream-200 font-bold text-lg mb-1">Desde 1998</p>
                                <p className="text-xs text-olive-500 uppercase tracking-widest font-bold">Tradición Familiar</p>
                            </motion.div>
                        </motion.div>

                        <motion.div
                            initial={{ x: 50, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            className="space-y-8"
                        >
                            <div className="inline-flex items-center gap-3 px-4 py-2 bg-olive-100 dark:bg-olive-800 rounded-full">
                                <Heart className="w-4 h-4 text-terracotta-500" />
                                <span className="text-xs font-bold uppercase tracking-widest text-olive-600 dark:text-cream-300">Nuestra Raíz</span>
                            </div>

                            <h2 className="font-display text-5xl font-bold text-olive-900 dark:text-cream-200 leading-tight">
                                De Italia al corazón de <span className="text-gold-600 italic">Ciudad Ojeda</span>
                            </h2>

                            <div className="space-y-6 text-olive-700 dark:text-cream-300 text-lg leading-relaxed italic">
                                <p>
                                    Todo comenzó con una maleta llena de sueños y una carpeta con las recetas secretas de la Nonna Isabella. Cuando la familia Rossi llegó a Ciudad Ojeda en los años 90, trajeron consigo algo más que esperanza: trajeron el alma de la Toscana.
                                </p>
                                <p className="font-medium not-italic">
                                    En Oliva Garden, creemos que la comida es el lenguaje del amor. No solo servimos platos; compartimos nuestra herencia. Nuestras pastas son amasadas a mano cada mañana, y el aroma de nuestra leña ardiendo es la bienvenida que cada cliente merece.
                                </p>
                                <p>
                                    Cada ingrediente es seleccionado con rigor: el aceite de oliva extra virgen, los tomates San Marzano y el queso Parmigiano-Reggiano cruzan el océano para encontrarse con la frescura de los productos locales del Zulia.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-8 pt-8">
                                {stats.slice(0, 2).map((stat, i) => (
                                    <div key={i}>
                                        <div className="text-4xl font-display font-bold text-terracotta-500 mb-1">{stat.value}</div>
                                        <div className="text-xs font-bold uppercase tracking-widest text-olive-400">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-24 bg-olive-900 text-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none" style={{ backgroundImage: 'url("/images/noise.png")' }} />

                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-20">
                        <h2 className="font-display text-5xl font-bold mb-6">Nuestros Pilares</h2>
                        <div className="w-20 h-1 bg-gold-500 mx-auto rounded-full" />
                    </div>

                    <div className="grid md:grid-cols-3 gap-12">
                        {[
                            {
                                title: 'Autenticidad',
                                desc: 'Respetamos las técnicas milenarias y los sabores originales de cada región de Italia.',
                                icon: MapPin
                            },
                            {
                                title: 'Calidad',
                                desc: 'Solo lo mejor entra en nuestra cocina. Sin compromisos, sin atajos.',
                                icon: Award
                            },
                            {
                                title: 'Comunidad',
                                desc: 'Oliva Garden es más que un restaurante; es un punto de encuentro para la familia de la Costa Oriental.',
                                icon: Users
                            },
                        ].map((pilar, i) => (
                            <motion.div
                                key={i}
                                initial={{ y: 30, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                className="text-center group"
                            >
                                <div className="w-16 h-16 bg-olive-800 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:bg-gold-500 transition-colors duration-500">
                                    <pilar.icon className="w-8 h-8 text-gold-400 group-hover:text-white transition-colors" />
                                </div>
                                <h3 className="font-display text-2xl font-bold mb-4">{pilar.title}</h3>
                                <p className="text-olive-300 leading-relaxed font-medium italic">
                                    &quot;{pilar.desc}&quot;
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team CTA */}
            <section className="py-24">
                <div className="container mx-auto px-4 text-center">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        className="max-w-4xl mx-auto p-12 bg-white dark:bg-olive-800 rounded-[3rem] shadow-2xl relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gold-400/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />

                        <h2 className="font-display text-4xl md:text-5xl font-bold text-olive-900 dark:text-cream-200 mb-8">
                            ¿Listo para vivir la <br />
                            <span className="text-terracotta-500">Experiencia Oliva?</span>
                        </h2>
                        <div className="flex flex-wrap items-center justify-center gap-6">
                            <a href="/menu" className="px-10 py-5 bg-olive-500 text-white rounded-full font-bold hover:bg-olive-600 transition-all shadow-olive">
                                Explorar el Menú
                            </a>
                            <a href="/reservations" className="px-10 py-5 border-2 border-olive-500 text-olive-500 rounded-full font-bold hover:bg-olive-50 dark:hover:bg-olive-700 transition-all">
                                Reservar una Mesa
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
