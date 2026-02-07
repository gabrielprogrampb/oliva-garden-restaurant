'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '@/lib/hooks/useCart';
import CartItem from './CartItem';
import Button from '../ui/Button';

interface CartDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
    const { items, total, totalUsd, itemCount } = useCart();

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[150] overflow-hidden">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white dark:bg-olive-900 shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-olive-100 dark:border-olive-800 flex items-center justify-between bg-white dark:bg-olive-900 sticky top-0 z-10">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-olive-100 dark:bg-olive-800 rounded-xl">
                                    <ShoppingBag className="w-5 h-5 text-olive-500" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-display font-bold text-olive-900 dark:text-cream-200">
                                        Tu Carrito
                                    </h3>
                                    <p className="text-xs text-olive-400 font-medium">
                                        {itemCount} {itemCount === 1 ? 'item' : 'items'} seleccionados
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-olive-50 dark:hover:bg-olive-800 rounded-full transition-colors"
                                aria-label="Cerrar Carrito"
                            >
                                <X className="w-6 h-6 text-olive-500" />
                            </button>
                        </div>

                        {/* List */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-2">
                            <AnimatePresence mode="popLayout">
                                {items.length > 0 ? (
                                    items.map((item) => <CartItem key={item.id} item={item} />)
                                ) : (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="h-full flex flex-col items-center justify-center text-center py-20"
                                    >
                                        <div className="w-24 h-24 bg-olive-50 dark:bg-olive-800/50 rounded-full flex items-center justify-center mb-6">
                                            <ShoppingBag className="w-10 h-10 text-olive-200" />
                                        </div>
                                        <h4 className="text-xl font-bold text-olive-900 dark:text-cream-200 mb-2">
                                            Carrito Vacío
                                        </h4>
                                        <p className="text-olive-500 text-sm max-w-[200px] mb-8">
                                            Parece que aún no has añadido nada delicioso a tu carrito.
                                        </p>
                                        <Link href="/menu" onClick={onClose}>
                                            <Button variant="outline">
                                                Explorar Menú
                                            </Button>
                                        </Link>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Footer */}
                        {items.length > 0 && (
                            <div className="p-6 bg-olive-50 dark:bg-olive-800/50 border-t border-olive-100 dark:border-olive-800">
                                <div className="space-y-3 mb-6">
                                    <div className="flex justify-between items-center text-olive-600 dark:text-cream-300">
                                        <span className="text-sm">Subtotal (USD)</span>
                                        <span className="font-bold">${totalUsd.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-olive-600 dark:text-cream-300">Total aprox. (Bs)</span>
                                        <span className="text-lg font-bold text-terracotta-500">
                                            Bs. {total.toLocaleString('es-VE')}
                                        </span>
                                    </div>
                                    <p className="text-[10px] text-olive-400 italic">
                                        * Los precios en Bolívares son referenciales basados en la tasa del día.
                                    </p>
                                </div>

                                <div className="flex flex-col gap-3">
                                    <Link
                                        href="/checkout"
                                        className="w-full"
                                        onClick={() => onClose()}
                                    >
                                        <Button className="w-full flex items-center justify-center gap-2 py-6">
                                            Ir al Checkout
                                            <ArrowRight className="w-5 h-5" />
                                        </Button>
                                    </Link>
                                    <Link
                                        href="/cart"
                                        className="w-full text-center py-2 text-sm font-bold text-olive-500 hover:text-gold-600 transition-colors"
                                        onClick={() => onClose()}
                                    >
                                        Ver detalle completo
                                    </Link>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
