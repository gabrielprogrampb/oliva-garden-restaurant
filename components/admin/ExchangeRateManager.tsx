'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCcw, Save, TrendingUp, History, Info, AlertCircle } from 'lucide-react';
import { Card } from '../ui/Card';
import Button from '../ui/Button';

export default function ExchangeRateManager() {
    const [rate, setRate] = useState(36.50);
    const [isUpdating, setIsUpdating] = useState(false);

    const handleUpdate = () => {
        setIsUpdating(true);
        setTimeout(() => {
            setIsUpdating(false);
            // Logic would go here
        }, 1500);
    };

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <div className="text-center">
                <h1 className="text-3xl font-display font-bold text-olive-900 dark:text-cream-200">Convertidor de Divisas</h1>
                <p className="text-olive-500 mt-1">Ajusta la tasa de cambio oficial para todo el ecosistema del restaurante.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">

                {/* Main Control */}
                <Card className="p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gold-400/5 blur-3xl rounded-full" />

                    <div className="w-16 h-16 bg-terracotta-100 dark:bg-terracotta-900/30 rounded-2xl flex items-center justify-center mb-6">
                        <TrendingUp className="w-8 h-8 text-terracotta-500" />
                    </div>

                    <h3 className="text-sm font-bold uppercase tracking-widest text-olive-400 mb-2">Tasa Actual</h3>
                    <div className="flex items-end gap-2 mb-8">
                        <input
                            type="number"
                            value={rate}
                            step="0.01"
                            onChange={(e) => setRate(parseFloat(e.target.value))}
                            className="text-6xl font-display font-bold text-olive-900 dark:text-cream-200 bg-transparent text-center w-48 border-b-4 border-olive-100 focus:border-gold-500 transition-colors focus:outline-none"
                        />
                        <span className="text-2xl font-bold text-olive-400 dark:text-olive-300 mb-2">Bs/$</span>
                    </div>

                    <div className="space-y-4 w-full">
                        <Button
                            onClick={handleUpdate}
                            className="w-full flex items-center justify-center gap-3 py-6 shadow-xl"
                            isLoading={isUpdating}
                        >
                            <Save className="w-5 h-5" />
                            Guardar Tasa Nueva
                        </Button>
                        <p className="text-[10px] text-olive-400 font-medium flex items-center justify-center gap-2">
                            <Info className="w-3 h-3" />
                            Esta acción actualizará los precios en bolívares de todo el menú.
                        </p>
                    </div>
                </Card>

                {/* Info & History */}
                <div className="space-y-6">
                    <Card className="p-6 bg-olive-900 text-white border-none">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-olive-800 rounded-xl">
                                <AlertCircle className="w-6 h-6 text-gold-400" />
                            </div>
                            <div>
                                <h4 className="font-bold mb-1">Estrategia de Precios</h4>
                                <p className="text-xs text-olive-300 leading-relaxed italic">
                                    {`"Recomendamos actualizar la tasa diariamente a las 9:00 AM siguiendo las directrices del BCV o el mercado paralelo para mantener la rentabilidad."`}
                                </p>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6">
                        <h4 className="font-bold text-olive-900 dark:text-cream-200 mb-6 flex items-center gap-2">
                            <History className="w-5 h-5 text-olive-400" />
                            Historial Reciente
                        </h4>
                        <div className="space-y-4">
                            {[
                                { date: 'Hoy, 09:00 AM', rate: 36.50, user: 'Admin' },
                                { date: 'Ayer, 10:15 AM', rate: 36.42, user: 'Admin' },
                                { date: '05 Feb, 09:30 AM', rate: 36.20, user: 'Soporte' },
                            ].map((item, i) => (
                                <div key={i} className="flex justify-between items-center py-2 border-b border-olive-50 dark:border-olive-800 last:border-0 opacity-80 hover:opacity-100 transition-opacity">
                                    <div>
                                        <p className="text-sm font-bold text-olive-700 dark:text-cream-300">{item.rate} Bs/$</p>
                                        <p className="text-[10px] text-olive-400">{item.date}</p>
                                    </div>
                                    <span className="text-[10px] bg-olive-50 dark:bg-olive-800 px-2 py-1 rounded font-bold uppercase text-olive-500 dark:text-olive-400">{item.user}</span>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>

            </div>
        </div>
    );
}
