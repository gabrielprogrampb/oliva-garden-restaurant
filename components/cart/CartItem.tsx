'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { CartItem as CartItemType, useCart } from '@/lib/hooks/useCart';

interface CartItemProps {
    item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
    const { updateQuantity, removeItem } = useCart();

    return (
        <motion.div
            layout
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex gap-4 py-4 border-b border-olive-100 dark:border-olive-800 group"
        >
            <div className="w-20 h-20 rounded-xl overflow-hidden bg-olive-100 dark:bg-olive-800 shrink-0">
                <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform group-hover:scale-110"
                />
            </div>

            <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-olive-900 dark:text-cream-200 truncate pr-2">
                        {item.name}
                    </h4>
                    <button
                        onClick={() => removeItem(item.id)}
                        className="p-1 text-olive-400 hover:text-red-500 transition-colors"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>

                <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2 bg-olive-50 dark:bg-olive-800 rounded-lg p-1">
                        <button
                            onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="p-1 hover:bg-white dark:hover:bg-olive-700 rounded-md transition-colors"
                        >
                            <Minus className="w-3 h-3 text-olive-600" />
                        </button>
                        <span className="text-xs font-bold w-6 text-center text-olive-900 dark:text-cream-200">
                            {item.quantity}
                        </span>
                        <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 hover:bg-white dark:hover:bg-olive-700 rounded-md transition-colors"
                        >
                            <Plus className="w-3 h-3 text-olive-600" />
                        </button>
                    </div>

                    <div className="text-right">
                        <div className="text-sm font-bold text-terracotta-500">
                            ${(item.priceUsd * item.quantity).toFixed(2)}
                        </div>
                        <div className="text-[10px] text-olive-400">
                            Bs. {(item.price * item.quantity).toLocaleString('es-VE')}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
