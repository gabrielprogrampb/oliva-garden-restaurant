'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Truck, MapPin, Clock, Phone, ShieldCheck } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function DeliveryPage() {
    return (
        <main className="min-h-screen pt-32 pb-20 bg-cream-100 dark:bg-olive-900">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">

                    <div className="text-center mb-16">
                        <h1 className="font-display text-5xl font-bold text-olive-900 dark:text-cream-200 mb-6">Servicio de Delivery</h1>
                        <p className="text-olive-600 dark:text-cream-300 text-lg max-w-2xl mx-auto italic">
                            Disfruta de la mejor cocina italiana sin salir de casa. Llevamos el sabor de Oliva Garden hasta tu puerta.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12 mb-20 items-center">
                        <motion.div
                            initial={{ x: -50, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            viewport={{ once: true }}
                        >
                            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white dark:border-olive-800">
                                <img
                                    src="https://images.unsplash.com/photo-1526367790999-0150786486a9?q=80&w=2070"
                                    alt="Delivery Service"
                                    className="w-full h-[500px] object-cover transition-transform duration-700 hover:scale-105"
                                />
                            </div>
                        </motion.div>

                        <div className="space-y-8">
                            <div className="flex gap-6">
                                <div className="w-14 h-14 bg-olive-500 rounded-2xl flex items-center justify-center text-white flex-shrink-0 shadow-lg">
                                    <Clock className="w-7 h-7" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-olive-900 dark:text-cream-200 mb-2">Horario de Entrega</h3>
                                    <p className="text-olive-600 dark:text-cream-400">Todos los días de 11:30 AM a 10:00 PM.</p>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <div className="w-14 h-14 bg-terracotta-500 rounded-2xl flex items-center justify-center text-white flex-shrink-0 shadow-lg">
                                    <MapPin className="w-7 h-7" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-olive-900 dark:text-cream-200 mb-2">Zonas de Cobertura</h3>
                                    <p className="text-olive-600 dark:text-cream-400 leading-relaxed">
                                        Cubrimos toda la zona central de Ciudad Ojeda: Av. Intercomunal, Casco Central, Barrio Libertad y sectores aledaños al C.C. Oliva.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <div className="w-14 h-14 bg-gold-500 rounded-2xl flex items-center justify-center text-white flex-shrink-0 shadow-lg">
                                    <ShieldCheck className="w-7 h-7" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-olive-900 dark:text-cream-200 mb-2">Seguridad y Calidad</h3>
                                    <p className="text-olive-600 dark:text-cream-400 leading-relaxed">
                                        Empaques térmicos especiales para que tu comida llegue a la temperatura ideal. Protocolos de higiene estrictos en cada entrega.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Card className="p-12 bg-olive-900 text-white relative overflow-hidden border-none text-center">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gold-400/10 blur-3xl rounded-full" />
                        <h2 className="text-3xl font-display font-bold mb-6">Pide Ahora Vía WhatsApp</h2>
                        <p className="text-olive-200 mb-10 max-w-xl mx-auto italic font-medium">
                            {`"Si prefieres una atención personalizada o tienes requerimientos especiales, nuestro equipo está listo para atenderte."`}
                        </p>
                        <div className="flex flex-wrap justify-center gap-6">
                            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-olive-900 px-10 py-5">
                                <Phone className="w-5 h-5 mr-3" />
                                Llamar Directo
                            </Button>
                            <a href="/menu" className="px-10 py-5 bg-terracotta-500 text-white rounded-full font-bold hover:bg-terracotta-600 transition-all shadow-xl">
                                Ordenar Online
                            </a>
                        </div>
                    </Card>

                </div>
            </div>
        </main>
    );
}
