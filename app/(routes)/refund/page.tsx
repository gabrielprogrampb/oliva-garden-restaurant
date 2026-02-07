'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCcw } from 'lucide-react';

export default function RefundPage() {
    return (
        <main className="min-h-screen pt-32 pb-20 bg-cream-100 dark:bg-olive-900">
            <div className="container mx-auto px-4 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-olive-800 p-8 md:p-16 rounded-[2rem] shadow-xl"
                >
                    <div className="flex items-center gap-4 mb-8">
                        <RefreshCcw className="w-10 h-10 text-gold-500" />
                        <h1 className="font-display text-4xl font-bold text-olive-900 dark:text-cream-200">Políticas de Devolución</h1>
                    </div>

                    <div className="prose dark:prose-invert max-w-none text-olive-700 dark:text-cream-300">
                        <p className="text-lg italic mb-8">Garantizamos su satisfacción en cada bocado.</p>

                        <h3 className="text-xl font-bold text-olive-900 dark:text-cream-100 mt-8 mb-4">1. Cancelaciones</h3>
                        <p>Las cancelaciones de pedidos de delivery deben realizarse dentro de los primeros 5 minutos después de haber sido confirmados.</p>

                        <h3 className="text-xl font-bold text-olive-900 dark:text-cream-100 mt-8 mb-4">2. Reembolsos</h3>
                        <p>Si su pedido llega en mal estado o incompleto, procesaremos un reembolso total o parcial según corresponda mediante el mismo método de pago utilizado.</p>

                        <h3 className="text-xl font-bold text-olive-900 dark:text-cream-100 mt-8 mb-4">3. Reservas</h3>
                        <p>Los depósitos para reservas de eventos especiales son reembolsables hasta 72 horas antes de la fecha pautada.</p>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
