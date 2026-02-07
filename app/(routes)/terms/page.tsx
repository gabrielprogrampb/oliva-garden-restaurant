'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

export default function TermsPage() {
    return (
        <main className="min-h-screen pt-32 pb-20 bg-cream-100 dark:bg-olive-900">
            <div className="container mx-auto px-4 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-olive-800 p-8 md:p-16 rounded-[2rem] shadow-xl"
                >
                    <div className="flex items-center gap-4 mb-8">
                        <ShieldCheck className="w-10 h-10 text-gold-500" />
                        <h1 className="font-display text-4xl font-bold text-olive-900 dark:text-cream-200">Términos y Condiciones</h1>
                    </div>

                    <div className="prose dark:prose-invert max-w-none text-olive-700 dark:text-cream-300">
                        <p className="text-lg italic mb-8">Última actualización: 06 de febrero de 2026</p>

                        <h3 className="text-xl font-bold text-olive-900 dark:text-cream-100 mt-8 mb-4">1. General</h3>
                        <p>Al acceder y realizar un pedido en Oliva Garden Restaurante, usted confirma que acepta los términos de servicio contenidos en los Términos y Condiciones descritos a continuación.</p>

                        <h3 className="text-xl font-bold text-olive-900 dark:text-cream-100 mt-8 mb-4">2. Pedidos y Pagos</h3>
                        <p>Todos los precios están expresados en USD y serán convertidos a Bolívares (VES) según la tasa oficial mostrada en nuestro sitio al momento de la transacción. Aceptamos diversas formas de pago incluyendo Stripe, Pago Móvil y transacciones vía WhatsApp.</p>

                        <h3 className="text-xl font-bold text-olive-900 dark:text-cream-100 mt-8 mb-4">3. Reservas</h3>
                        <p>Las reservas están sujetas a disponibilidad y se recomienda realizarlas con al menos 24 horas de antelación para eventos especiales o fines de semana.</p>

                        <h3 className="text-xl font-bold text-olive-900 dark:text-cream-100 mt-8 mb-4">4. Propiedad Intelectual</h3>
                        <p>Todo el contenido de este sitio web es propiedad de Oliva Garden Restaurante y está protegido por las leyes de derechos de autor internacionales.</p>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
