'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CreditCard, ShoppingBag, CheckCircle2, Truck, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '@/lib/hooks/useCart';
import Button from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import DeliveryForm from '@/components/checkout/DeliveryForm';
import PaymentGateway from '@/components/checkout/PaymentGateway';

export default function CheckoutPage() {
    const { items, total, totalUsd, clearCart } = useCart();
    const [step, setStep] = useState(1); // 1: Delivery, 2: Payment, 3: Confirmation
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        email: '',
        address: '',
        notes: ''
    });

    const handleNextStep = () => {
        if (step === 1) {
            if (!formData.fullName || !formData.phone || !formData.address || !formData.email) {
                alert('Por favor completa todos los campos requeridos.');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                alert('Por favor ingresa un correo electrónico válido.');
                return;
            }

            // Phone validation
            const phoneDigits = formData.phone.replace(/\D/g, '');
            if (phoneDigits.length < 10) {
                alert('El número de teléfono debe tener al menos 10 dígitos.');
                return;
            }

            setStep(2);
        }
    };

    const handlePaymentSuccess = () => {
        setStep(3);
        clearCart();
    };

    if (items.length === 0 && step !== 3) {
        return (
            <main className="min-h-screen pt-32 pb-20 bg-cream-200 dark:bg-olive-900 flex items-center justify-center">
                <div className="text-center p-8">
                    <h1 className="text-2xl font-bold mb-4">No hay items para procesar</h1>
                    <Link href="/menu">
                        <Button>Volver al Menú</Button>
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen pt-32 pb-20 bg-cream-200 dark:bg-olive-900">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">

                    {/* Progress Tracker */}
                    <div className="mb-12 flex justify-center">
                        <div className="flex items-center gap-4">
                            {[1, 2, 3].map((s) => (
                                <React.Fragment key={s}>
                                    <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold transition-all duration-500 ${step >= s
                                        ? 'bg-olive-500 text-white shadow-olive'
                                        : 'bg-olive-100 text-olive-400'
                                        }`}>
                                        {step > s ? <CheckCircle2 className="w-6 h-6" /> : s}
                                    </div>
                                    {s < 3 && (
                                        <div className={`w-16 h-1 rounded-full transition-all duration-500 ${step > s ? 'bg-olive-500' : 'bg-olive-100'
                                            }`} />
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="grid lg:grid-cols-3 gap-12"
                            >
                                <div className="lg:col-span-2">
                                    <DeliveryForm data={formData} onDataChange={setFormData} />
                                    <div className="mt-8 flex justify-between">
                                        <Link href="/cart">
                                            <Button variant="outline" className="flex items-center gap-2">
                                                <ArrowLeft className="w-4 h-4" />
                                                Revisar Carrito
                                            </Button>
                                        </Link>
                                        <Button onClick={handleNextStep} className="px-12">
                                            Continuar al Pago
                                        </Button>
                                    </div>
                                </div>

                                {/* mini summary */}
                                <div>
                                    <Card className="p-6 sticky top-32">
                                        <h4 className="font-bold text-olive-900 dark:text-cream-200 font-display text-xl mb-6 pb-4 border-b border-olive-100">
                                            Resumen
                                        </h4>
                                        <div className="space-y-4 mb-8">
                                            {items.map(item => (
                                                <div key={item.id} className="flex justify-between text-sm">
                                                    <span className="text-olive-600 line-clamp-1 flex-1">{item.name} x{item.quantity}</span>
                                                    <span className="font-bold text-olive-900">${(item.priceUsd * item.quantity).toFixed(2)}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="pt-6 border-t border-olive-100 flex justify-between items-end">
                                            <span className="text-xs font-bold text-olive-400 uppercase tracking-widest">Total USD</span>
                                            <span className="text-2xl font-bold text-terracotta-500">${totalUsd.toFixed(2)}</span>
                                        </div>
                                    </Card>
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="max-w-2xl mx-auto"
                            >
                                <div className="mb-8 flex items-center gap-6">
                                    <button onClick={() => setStep(1)} className="p-2 hover:bg-olive-100 rounded-full transition-colors">
                                        <ArrowLeft className="w-6 h-6 text-olive-500" />
                                    </button>
                                    <h2 className="text-3xl font-display font-bold text-olive-900 dark:text-cream-200">Métodos de Pago</h2>
                                </div>

                                <PaymentGateway
                                    totalUsd={totalUsd}
                                    totalBs={total}
                                    onPaymentComplete={handlePaymentSuccess}
                                />
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="max-w-xl mx-auto text-center py-20"
                            >
                                <div className="w-24 h-24 bg-olive-100 dark:bg-olive-800 rounded-full flex items-center justify-center mx-auto mb-8 text-olive-500">
                                    <CheckCircle2 className="w-12 h-12" />
                                </div>
                                <h1 className="font-display text-5xl font-bold text-olive-900 dark:text-cream-200 mb-6">
                                    ¡Pedido Confirmado!
                                </h1>
                                <p className="text-olive-600 dark:text-cream-300 text-lg mb-10 leading-relaxed italic">
                                    Tu delicioso pedido está en camino a su destino. Te hemos enviado un correo con todos los detalles de tu compra.
                                </p>

                                <Card className="p-8 mb-10 bg-white shadow-xl text-left border-t-8 border-gold-500">
                                    <h4 className="font-bold text-olive-900 mb-6 flex items-center gap-2">
                                        <Truck className="w-5 h-5" />
                                        Entrega Estimada
                                    </h4>
                                    <p className="text-4xl font-display font-bold text-olive-900 mb-2">35 - 50 MIN</p>
                                    <p className="text-sm text-olive-400 font-medium">Llegando a: {formData.address}</p>
                                </Card>

                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <Link href="/menu">
                                        <Button variant="primary" className="px-10">Seguir Comprando</Button>
                                    </Link>
                                    <Link href="/">
                                        <Button variant="outline">Volver al Inicio</Button>
                                    </Link>
                                </div>

                                <div className="mt-12 flex justify-center gap-6 opacity-30">
                                    <ShieldCheck className="w-6 h-6" />
                                    <CreditCard className="w-6 h-6" />
                                    <ShoppingBag className="w-6 h-6" />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </main>
    );
}
