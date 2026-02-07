'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Newspaper, FileDown, ExternalLink, Camera } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function PressPage() {
    const news = [
        {
            date: '15 Ene, 2026',
            source: 'Gastronomía Zuliana',
            title: 'Oliva Garden: El rincón de Italia que conquistó la Costa Oriental',
            desc: 'Un recorrido por la historia y los sabores que hacen de este restaurante un ícono local.',
            link: '#'
        },
        {
            date: '02 Feb, 2026',
            source: 'Business News Vzla',
            title: 'Innovación y Tradición: La clave del éxito de Oliva Garden',
            desc: 'Cómo la familia Rossi logró fusionar la cultura italiana con el mercado venezolano.',
            link: '#'
        }
    ];

    return (
        <main className="min-h-screen pt-32 pb-20 bg-cream-100 dark:bg-olive-900">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">

                    <div className="text-center mb-16">
                        <h1 className="font-display text-5xl font-bold text-olive-900 dark:text-cream-200 mb-6">Prensa y Media</h1>
                        <p className="text-olive-600 dark:text-cream-300 text-lg italic">Noticias, recursos y el kit de medios de Oliva Garden.</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 mb-20">
                        <Card className="p-8 border-t-8 border-gold-500">
                            <Camera className="w-10 h-10 text-gold-500 mb-6" />
                            <h3 className="text-2xl font-bold text-olive-900 dark:text-cream-200 mb-4">Kit de Medios</h3>
                            <p className="text-olive-600 dark:text-cream-400 mb-8 leading-relaxed">
                                Descarga nuestro logo en alta resolución, fotografías oficiales de nuestra cocina y la biografía completa del Chef Marco Rossi.
                            </p>
                            <Button className="w-full flex items-center justify-center gap-2">
                                <FileDown className="w-5 h-5" />
                                Descargar Kit (.zip)
                            </Button>
                        </Card>

                        <Card className="p-8 border-t-8 border-terracotta-500">
                            <Newspaper className="w-10 h-10 text-terracotta-500 mb-6" />
                            <h3 className="text-2xl font-bold text-olive-900 dark:text-cream-200 mb-4">Contacto de Prensa</h3>
                            <p className="text-olive-600 dark:text-cream-400 mb-8 leading-relaxed">
                                Para entrevistas, sesiones de fotos o solicitudes especiales para medios de comunicación.
                            </p>
                            <p className="font-bold text-olive-900 dark:text-cream-100 mb-1">Cesar Polanco</p>
                            <p className="text-sm text-olive-500 italic">Relaciones Públicas</p>
                        </Card>
                    </div>

                    <h2 className="text-3xl font-display font-bold text-olive-900 dark:text-cream-200 mb-8">Últimas Noticias</h2>
                    <div className="space-y-6">
                        {news.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                            >
                                <Card className="p-6 md:p-8 hover:border-gold-500 transition-colors">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                                        <div>
                                            <span className="text-xs font-bold text-gold-600 uppercase tracking-widest">{item.source}</span>
                                            <h4 className="text-xl font-bold text-olive-900 dark:text-cream-200 mt-1">{item.title}</h4>
                                        </div>
                                        <span className="text-sm text-olive-400 font-medium">{item.date}</span>
                                    </div>
                                    <p className="text-olive-600 dark:text-cream-400 mb-6 italic">{item.desc}</p>
                                    <a href={item.link} className="inline-flex items-center gap-2 text-sm font-bold text-terracotta-500 hover:text-terracotta-600 transition-colors">
                                        Leer artículo <ExternalLink className="w-4 h-4" />
                                    </a>
                                </Card>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>
        </main>
    );
}
