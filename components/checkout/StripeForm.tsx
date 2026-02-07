'use client';

import { useState } from 'react';
import {
    PaymentElement,
    useStripe,
    useElements,
} from '@stripe/react-stripe-js';
import { motion } from 'framer-motion';
import { Loader2, Lock, ShieldCheck } from 'lucide-react';

interface StripeFormProps {
    amount: number;
    onSuccess: (paymentData: any) => void;
}

export default function StripeForm({ amount, onSuccess }: StripeFormProps) {
    const stripe = useStripe();
    const elements = useElements();
    const [isProcessing, setIsProcessing] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        if (!stripe || !elements) {
            return;
        }

        setIsProcessing(true);
        setErrorMessage(null);

        // En un flujo real, aquí llamarías a stripe.confirmPayment
        // Para esta demostración, simulamos un procesamiento exitoso
        try {
            await new Promise((resolve) => setTimeout(resolve, 2000));

            onSuccess({
                method: 'stripe',
                amount,
                status: 'succeeded',
                timestamp: new Date().toISOString(),
            });
        } catch (error: any) {
            setErrorMessage(error.message || 'Ocurrió un error al procesar el pago.');
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-lg text-olive-900 dark:text-cream-200">
                    Tarjeta de Crédito o Débito
                </h4>
                <div className="flex gap-2">
                    <ShieldCheck className="w-5 h-5 text-green-500" />
                    <Lock className="w-5 h-5 text-olive-400" />
                </div>
            </div>

            <div className="p-4 bg-olive-50 dark:bg-olive-800/50 rounded-lg border border-olive-100 dark:border-olive-700">
                <PaymentElement />
            </div>

            {errorMessage && (
                <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md text-red-600 dark:text-red-400 text-sm">
                    {errorMessage}
                </div>
            )}

            <motion.button
                type="submit"
                disabled={!stripe || isProcessing}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full py-4 bg-olive-600 text-white font-semibold rounded-lg hover:bg-olive-700 transition-colors shadow-olive disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
                {isProcessing ? (
                    <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Procesando Pago...
                    </>
                ) : (
                    `Pagar $${amount.toFixed(2)}`
                )}
            </motion.button>

            <p className="text-xs text-center text-olive-500 dark:text-olive-400">
                Tus datos están protegidos por encriptación de extremo a extremo.
            </p>
        </form>
    );
}
