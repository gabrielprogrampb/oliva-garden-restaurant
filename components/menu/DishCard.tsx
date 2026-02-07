'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Star, Flame, Heart } from 'lucide-react';
import { Dish } from '@/lib/constants/menu';
import { useCart } from '@/lib/hooks/useCart';

interface DishCardProps {
    dish: Dish;
    onViewDetails: (dish: Dish) => void;
    isFavorite: boolean;
    onToggleFavorite: (id: string) => void;
}

export default function DishCard({ dish, onViewDetails, isFavorite, onToggleFavorite }: DishCardProps) {
    const { addItem } = useCart();

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="group relative"
        >
            <div className="bg-white dark:bg-olive-900/50 rounded-2xl border border-olive-100 dark:border-olive-800 shadow-olive overflow-hidden h-full flex flex-col group-hover:shadow-2xl transition-all duration-500">

                {/* Image Container */}
                <div
                    className="relative h-64 overflow-hidden cursor-pointer"
                    onClick={() => onViewDetails(dish)}
                >
                    <div
                        className="w-full h-full bg-olive-200 transition-transform duration-700 group-hover:scale-110"
                        style={{
                            backgroundImage: `url(${dish.image})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                        }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                        {dish.isNew && (
                            <span className="px-3 py-1 bg-terracotta-500 text-white text-[10px] font-bold rounded-full shadow-warm uppercase tracking-wider">
                                Nuevo
                            </span>
                        )}
                        {dish.isPopular && (
                            <span className="px-3 py-1 bg-gold-500 text-white text-[10px] font-bold rounded-full shadow-gold uppercase tracking-wider flex items-center gap-1">
                                <Star className="w-3 h-3 fill-current" />
                                Popular
                            </span>
                        )}
                    </div>

                    {/* Favorite Toggle */}
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onToggleFavorite(dish.id);
                        }}
                        className="absolute top-4 right-4 p-2 bg-white/90 dark:bg-olive-900/90 rounded-full shadow-lg backdrop-blur-sm z-10 hover:scale-110 transition-transform"
                    >
                        <Heart
                            className={`w-5 h-5 ${isFavorite ? 'text-red-500 fill-red-500' : 'text-olive-500'}`}
                        />
                    </button>

                    {!dish.isAvailable && (
                        <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px] flex items-center justify-center">
                            <span className="text-white text-sm font-bold uppercase tracking-widest border-2 border-white/30 px-4 py-2 rounded-lg">
                                Agotado
                            </span>
                        </div>
                    )}

                    {/* Quick Info */}
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                        <div className="text-white">
                            <div className="text-2xl font-bold">${dish.priceUsd.toFixed(2)}</div>
                            <div className="text-xs opacity-80">Bs. {dish.price.toLocaleString('es-VE')}</div>
                        </div>
                        {dish.isSpicy && (
                            <div className="p-2 bg-red-500/20 backdrop-blur-sm rounded-lg border border-red-500/30">
                                <Flame className="w-4 h-4 text-red-500" />
                            </div>
                        )}
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                    <div className="mb-4">
                        <h3
                            className="font-display text-xl font-bold text-olive-900 dark:text-cream-200 mb-1 leading-tight group-hover:text-gold-600 transition-colors cursor-pointer"
                            onClick={() => onViewDetails(dish)}
                        >
                            {dish.name}
                        </h3>
                        <span className="text-[10px] uppercase tracking-widest text-olive-400 font-bold">
                            {dish.category}
                        </span>
                    </div>

                    <p className="text-olive-600 dark:text-cream-400 text-sm mb-6 line-clamp-2 italic">
                        {dish.description}
                    </p>

                    <div className="mt-auto pt-4 flex gap-3">
                        <button
                            onClick={() => onViewDetails(dish)}
                            className="flex-1 py-3 bg-olive-50 dark:bg-olive-800 text-olive-700 dark:text-cream-200 text-sm font-bold rounded-xl hover:bg-olive-100 dark:hover:bg-olive-700 transition-colors"
                        >
                            Detalles
                        </button>
                        <button
                            onClick={() => addItem({ ...dish, quantity: 1 })}
                            disabled={!dish.isAvailable}
                            className="p-3 bg-terracotta-500 text-white rounded-xl hover:bg-terracotta-600 shadow-warm disabled:opacity-50 disabled:grayscale transition-all"
                        >
                            <Plus className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
