'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Cookie } from 'lucide-react';

export default function CookiesPage() {
    return (
        <main className="min-h-screen pt-32 pb-20 bg-cream-100 dark:bg-olive-900">
            <div className="container mx-auto px-4 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-olive-800 p-8 md:p-16 rounded-[2rem] shadow-xl"
                >
                    <div className="flex items-center gap-4 mb-8">
                        <Cookie className="w-10 h-10 text-gold-500" />
                        <h1 className="font-display text-4xl font-bold text-olive-900 dark:text-cream-200">Política de Cookies</h1>
                    </div>

                    <div className="prose dark:prose-invert max-w-none text-olive-700 dark:text-cream-300">
                        <p className="text-lg italic mb-8">Utilizamos cookies para que su visita sea tan fluida como nuestro aceite de oliva.</p>

                        <h3 className="text-xl font-bold text-olive-900 dark:text-cream-100 mt-8 mb-4">1. ¿Qué son las Cookies?</h3>
                        <p>Las cookies son pequeños archivos de texto que se almacenan en su dispositivo para recordar sus preferencias de navegación y productos en el carrito.</p>

                        <h3 className="text-xl font-bold text-olive-900 dark:text-cream-100 mt-8 mb-4">2. Tipos de Cookies</h3>
                        <p>Utilizamos cookies esenciales (para el carrito y sesión) y cookies de análisis (para entender cómo mejorar nuestro sitio).</p>

                        <h3 className="text-xl font-bold text-olive-900 dark:text-cream-100 mt-8 mb-4">3. Control de Cookies</h3>
                        <p>Usted puede desactivar las cookies en la configuración de su navegador en cualquier momento, aunque esto podría afectar la funcionalidad del carrito de compras.</p>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
