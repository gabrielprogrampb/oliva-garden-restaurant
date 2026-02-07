'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Save,
    Smartphone,
    Globe,
    MapPin,
    Clock,
    CreditCard,
    Bell,
    ShieldCheck,
    Instagram,
    Facebook,
    Twitter,
    ToggleLeft as Toggle,
    ToggleRight as ToggleActive,
    Info
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

export default function AdminSettings() {
    const [activeTab, setActiveTab] = useState('general');
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => setIsSaving(false), 1500);
    };

    const sections = [
        { id: 'general', label: 'General', icon: Info },
        { id: 'contact', label: 'Contacto y Redes', icon: Smartphone },
        { id: 'payments', label: 'Pagos y Moneda', icon: CreditCard },
        { id: 'notifications', label: 'Notificaciones', icon: Bell },
    ];

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-display font-bold text-olive-900 dark:text-cream-50">Configuración</h1>
                    <p className="text-olive-500 dark:text-cream-300 font-medium">Administra los parámetros globales de Oliva Garden</p>
                </div>
                <Button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex items-center gap-2 px-8"
                >
                    {isSaving ? 'Guardando...' : (
                        <>
                            <Save className="w-5 h-5" />
                            Guardar Cambios
                        </>
                    )}
                </Button>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Navigation */}
                <div className="lg:w-64 space-y-2">
                    {sections.map(section => (
                        <button
                            key={section.id}
                            onClick={() => setActiveTab(section.id)}
                            className={`w-full flex items-center gap-3 p-4 rounded-xl font-bold transition-all text-sm ${activeTab === section.id
                                ? 'bg-olive-500 text-white shadow-lg'
                                : 'bg-white dark:bg-olive-900 text-olive-600 dark:text-cream-400 hover:bg-olive-50 dark:hover:bg-olive-800'
                                }`}
                        >
                            <section.icon className="w-5 h-5" />
                            {section.label}
                        </button>
                    ))}
                </div>

                {/* Form area */}
                <div className="flex-1">
                    <Card className="p-8">
                        {activeTab === 'general' && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                                <h3 className="text-xl font-bold text-olive-900 dark:text-cream-200 mb-6 flex items-center gap-2">
                                    <Globe className="w-6 h-6 text-gold-500" />
                                    Información del Restaurante
                                </h3>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <Input label="Nombre del Establecimiento" defaultValue="Oliva Garden Restaurante" />
                                    <Input label="Eslogan" defaultValue="Cocina Italiana Auténtica" />
                                    <div className="md:col-span-2">
                                        <Input label="Dirección Física" defaultValue="C.C. Oliva, Ciudad Ojeda, Zulia" icon={<MapPin className="w-4 h-4" />} />
                                    </div>
                                </div>
                                <div className="pt-6 border-t border-olive-100 dark:border-olive-800">
                                    <h4 className="font-bold text-olive-800 dark:text-cream-200 mb-4 flex items-center gap-2">
                                        <Clock className="w-5 h-5 text-terracotta-500" />
                                        Horario de Atención
                                    </h4>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        <Input label="Lunes - Viernes" defaultValue="11:30 AM - 10:00 PM" />
                                        <Input label="Sábados" defaultValue="11:30 AM - 11:30 PM" />
                                        <Input label="Domingos" defaultValue="12:00 PM - 09:00 PM" />
                                        <div className="space-y-1">
                                            <label className="text-xs font-bold text-olive-500 uppercase">Estado Actual</label>
                                            <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg border border-green-100 dark:border-green-800">
                                                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                                <span className="text-sm font-bold">Abierto</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'contact' && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                                <div>
                                    <h3 className="text-xl font-bold text-olive-900 dark:text-cream-200 mb-6 flex items-center gap-2">
                                        <Smartphone className="w-6 h-6 text-green-500" />
                                        WhatsApp y Soporte
                                    </h3>
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <Input label="Número de WhatsApp Business" defaultValue="+58 412 123 4567" />
                                        <Input label="Mensaje Predefinido" defaultValue="¡Hola! Me gustaría hacer un pedido de..." />
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-olive-100 dark:border-olive-800">
                                    <h3 className="text-xl font-bold text-olive-900 dark:text-cream-200 mb-6 flex items-center gap-2">
                                        <Globe className="w-6 h-6 text-blue-500" />
                                        Redes Sociales
                                    </h3>
                                    <div className="grid md:grid-cols-3 gap-6">
                                        <Input label="Instagram" defaultValue="@oliva.garden.it" icon={<Instagram className="w-4 h-4" />} />
                                        <Input label="Facebook" defaultValue="/OlivaGardenVzla" icon={<Facebook className="w-4 h-4" />} />
                                        <Input label="Twitter / X" defaultValue="@OlivaGarden" icon={<Twitter className="w-4 h-4" />} />
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'payments' && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                                <h3 className="text-xl font-bold text-olive-900 dark:text-cream-200 mb-6 flex items-center gap-2">
                                    <CreditCard className="w-6 h-6 text-terracotta-500" />
                                    Pasarelas de Pago
                                </h3>

                                <div className="space-y-4">
                                    {[
                                        { name: 'Stripe (Credit Card)', status: true, desc: 'Acepta Visa, MC y AMEX mundialmente' },
                                        { name: 'PayPal', status: true, desc: 'Pagos en USD vía billetera digital' },
                                        { name: 'Pago Móvil (Venezuela)', status: true, desc: 'Transferencias bancarias instantáneas locales' },
                                        { name: 'WhatsApp Business', status: true, desc: 'Confirmación y coordinación directa por chat' },
                                        { name: 'Bitcoin / Crypto', status: true, desc: 'Pagos en USDT/USDC vía Red BEP20' },
                                    ].map((p, i) => (
                                        <div key={i} className="flex items-center justify-between p-4 bg-olive-50 dark:bg-olive-800/40 rounded-2xl border border-olive-100 dark:border-olive-700">
                                            <div>
                                                <p className="font-bold text-olive-900 dark:text-cream-100">{p.name}</p>
                                                <p className="text-xs text-olive-500 dark:text-olive-400">{p.desc}</p>
                                            </div>
                                            <button className={`p-2 rounded-lg transition-colors ${p.status ? 'text-green-500' : 'text-olive-300 dark:text-olive-600'}`}>
                                                {p.status ? <ToggleActive className="w-10 h-10" /> : <Toggle className="w-10 h-10" />}
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-6 border-t border-olive-100 dark:border-olive-800">
                                    <h4 className="font-bold text-olive-800 dark:text-cream-200 mb-4 flex items-center gap-2">
                                        <ShieldCheck className="w-5 h-5 text-gold-500" />
                                        Seguridad y Moneda
                                    </h4>
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-1">
                                            <label className="text-xs font-bold text-olive-500 uppercase">Moneda Base</label>
                                            <select className="w-full px-4 py-3 bg-white dark:bg-olive-800 border-2 border-olive-200 dark:border-olive-700 rounded-lg text-sm font-bold text-olive-900 dark:text-cream-200 focus:outline-none focus:border-gold-500 transition-colors">
                                                <option>USD - Dólares Estadounidenses</option>
                                                <option>VES - Bolívares Digitales</option>
                                                <option>EUR - Euros</option>
                                            </select>
                                        </div>
                                        <Input label="Comisión por Delivery (Base)" defaultValue="$2.50" />
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'notifications' && (
                            <div className="py-12 text-center text-olive-400 italic">
                                Cargando configuración de servicios de mensajería (Twilio/OneSignal)...
                            </div>
                        )}
                    </Card>
                </div>
            </div>
        </div>
    );
}
