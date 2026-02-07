'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ArrowLeft, Trash2, ArrowRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '@/lib/hooks/useCart';
import Button from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';

export default function CartPage() {
    const { items, total, totalUsd, removeItem, updateQuantity, clearCart } = useCart();

    if (items.length === 0) {
        return (
            <main className="min-h-screen pt-32 pb-20 bg-cream-200 dark:bg-olive-900 flex items-center justify-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center p-8 max-w-lg"
                >
                    <div className="w-24 h-24 bg-olive-100 dark:bg-olive-800 rounded-full flex items-center justify-center mx-auto mb-8 text-olive-200">
                        <ShoppingBag className="w-12 h-12" />
                    </div>
                    <h1 className="font-display text-4xl font-bold text-olive-900 dark:text-cream-200 mb-4">
                        Tu carrito está vacío
                    </h1>
                    <p className="text-olive-600 dark:text-cream-400 mb-10 text-lg">
                        Parece que aún no has elegido nada de nuestra cocina. ¡Te prometemos que vale la pena probar!
                    </p>
                    <Link href="/menu">
                        <Button className="px-10 py-5">Explorar el Menú</Button>
                    </Link>
                </motion.div>
            </main>
        );
    }

    return (
        <main className="min-h-screen pt-32 pb-20 bg-cream-200 dark:bg-olive-900">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">

                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                        <div>
                            <Link href="/menu" className="inline-flex items-center gap-2 text-olive-500 hover:text-gold-600 transition-colors mb-4 group font-bold text-sm uppercase tracking-widest">
                                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                                Volver al Menú
                            </Link>
                            <h1 className="font-display text-5xl font-bold text-olive-900 dark:text-cream-200">
                                Tu Carrito <span className="text-gold-600">({items.length})</span>
                            </h1>
                        </div>
                        <button
                            onClick={clearCart}
                            className="text-sm font-bold text-red-500 hover:text-red-600 transition-colors uppercase tracking-widest flex items-center gap-2"
                        >
                            <Trash2 className="w-4 h-4" />
                            Vaciar Carrito
                        </button>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-12">

                        {/* Items List */}
                        <div className="lg:col-span-2 space-y-6">
                            <AnimatePresence mode="popLayout">
                                {items.map((item) => (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="group"
                                    >
                                        <Card className="p-6 md:p-8 hover:shadow-2xl transition-all duration-500 overflow-visible relative">
                                            <div className="flex flex-col sm:flex-row gap-8 items-start sm:items-center">
                                                {/* Image */}
                                                <div className="w-32 h-32 md:w-40 md:h-40 bg-olive-100 rounded-3xl overflow-hidden shrink-0 shadow-lg relative">
                                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                                    <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
                                                </div>

                                                {/* Info */}
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex justify-between items-start mb-2">
                                                        <h3 className="font-display text-2xl font-bold text-olive-900 dark:text-cream-200 group-hover:text-gold-600 transition-colors">
                                                            {item.name}
                                                        </h3>
                                                        <button
                                                            onClick={() => removeItem(item.id)}
                                                            className="p-2 text-olive-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-full transition-all"
                                                        >
                                                            <Trash2 className="w-5 h-5" />
                                                        </button>
                                                    </div>

                                                    <p className="text-olive-500 dark:text-olive-400 text-sm mb-6 line-clamp-2 italic">
                                                        {item.notes || 'Sin especificaciones adicionales'}
                                                    </p>

                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-4 bg-olive-50 dark:bg-olive-800/50 p-2 rounded-2xl">
                                                            <button
                                                                onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                                                className="w-10 h-10 flex items-center justify-center bg-white dark:bg-olive-700 text-olive-600 dark:text-cream-200 rounded-xl hover:shadow-md transition-all active:scale-95"
                                                            >
                                                                -
                                                            </button>
                                                            <span className="text-lg font-bold min-w-[2rem] text-center text-olive-900 dark:text-cream-100">
                                                                {item.quantity}
                                                            </span>
                                                            <button
                                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                                className="w-10 h-10 flex items-center justify-center bg-white dark:bg-olive-700 text-olive-600 dark:text-cream-200 rounded-xl hover:shadow-md transition-all active:scale-95"
                                                            >
                                                                +
                                                            </button>
                                                        </div>

                                                        <div className="text-right">
                                                            <div className="text-2xl font-bold text-terracotta-500">
                                                                ${(item.priceUsd * item.quantity).toFixed(2)}
                                                            </div>
                                                            <div className="text-sm font-medium text-olive-400">
                                                                Bs. {(item.price * item.quantity).toLocaleString('es-VE')}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                        {/* Summary */}
                        <div className="lg:col-span-1">
                            <div className="sticky top-32 space-y-6">
                                <Card className="p-8 shadow-2xl relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-gold-400/5 blur-3xl rounded-full" />

                                    <h3 className="font-display text-2xl font-bold text-olive-900 dark:text-cream-200 mb-8 pb-4 border-b border-olive-100 dark:border-olive-800">
                                        Resumen del Pedido
                                    </h3>

                                    <div className="space-y-4 mb-8">
                                        <div className="flex justify-between text-olive-600 dark:text-cream-400">
                                            <span>Subtotal (USD)</span>
                                            <span className="font-bold">${totalUsd.toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between text-olive-600 dark:text-cream-400">
                                            <span>Envío (Delivery)</span>
                                            <span className="text-terracotta-500 font-bold italic">Calculado en checkout</span>
                                        </div>
                                    </div>

                                    <div className="pt-6 border-t border-olive-100 dark:border-olive-800 space-y-1 mb-8">
                                        <div className="flex justify-between items-end">
                                            <span className="text-olive-900 dark:text-cream-200 font-bold uppercase tracking-widest text-xs">Total del Pedido</span>
                                            <span className="text-4xl font-display font-bold text-terracotta-500">
                                                ${totalUsd.toFixed(2)}
                                            </span>
                                        </div>
                                        <div className="text-right text-olive-500 font-medium">
                                            Bs. {total.toLocaleString('es-VE')}
                                        </div>
                                    </div>

                                    <Link href="/checkout">
                                        <Button variant="primary" className="w-full py-6 flex items-center justify-center gap-3 text-lg">
                                            Proceder al Pago
                                            <ArrowRight className="w-5 h-5" />
                                        </Button>
                                    </Link>

                                    <div className="mt-8 pt-8 border-t border-olive-50 dark:border-olive-800/50 flex items-center justify-center gap-3 text-olive-400">
                                        <ShieldCheck className="w-5 h-5" />
                                        <span className="text-[10px] uppercase tracking-widest font-bold">Pago Seguro Garantizado</span>
                                    </div>
                                </Card>

                                {/* Promotional Card */}
                                <div className="p-8 bg-gold-500 rounded-3xl text-white shadow-gold relative overflow-hidden group cursor-pointer">
                                    <div className="relative z-10">
                                        <h4 className="font-bold text-lg mb-2">🎁 ¿Es un regalo?</h4>
                                        <p className="text-sm opacity-90 mb-4 font-medium italic">Agrega una dedicatoria especial en el siguiente paso.</p>
                                    </div>
                                    <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/20 blur-xl rounded-full group-hover:scale-150 transition-transform duration-700" />
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </main>
    );
}
