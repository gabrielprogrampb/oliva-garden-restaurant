'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';

export default function PrivacyPage() {
    return (
        <main className="min-h-screen pt-32 pb-20 bg-cream-100 dark:bg-olive-900">
            <div className="container mx-auto px-4 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-olive-800 p-8 md:p-16 rounded-[2rem] shadow-xl"
                >
                    <div className="flex items-center gap-4 mb-8">
                        <Lock className="w-10 h-10 text-gold-500" />
                        <h1 className="font-display text-4xl font-bold text-olive-900 dark:text-cream-200">Política de Privacidad</h1>
                    </div>

                    <div className="prose dark:prose-invert max-w-none text-olive-700 dark:text-cream-300">
                        <p className="text-lg italic mb-8">Tratamos tus datos con el mismo cuidado que nuestros ingredientes.</p>

                        <h3 className="text-xl font-bold text-olive-900 dark:text-cream-100 mt-8 mb-4">1. Recolección de Datos</h3>
                        <p>Recopilamos información necesaria para procesar sus pedidos y reservas, como nombre, teléfono, dirección y correo electrónico.</p>

                        <h3 className="text-xl font-bold text-olive-900 dark:text-cream-100 mt-8 mb-4">2. Uso de la Información</h3>
                        <p>Sus datos solo se utilizan para mejorar su experiencia, confirmar sus pedidos y enviarle promociones exclusivas (solo si usted lo autoriza).</p>

                        <h3 className="text-xl font-bold text-olive-900 dark:text-cream-100 mt-8 mb-4">3. Seguridad</h3>
                        <p>Implementamos medidas de seguridad de grado industrial para proteger sus datos personales y financieros durante todo el proceso de navegación y pago.</p>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
