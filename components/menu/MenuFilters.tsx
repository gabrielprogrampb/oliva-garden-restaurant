'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES } from '@/lib/constants/menu';
import Input from '../ui/Input';

interface MenuFiltersProps {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    selectedCategory: string;
    setSelectedCategory: (category: string) => void;
}

export default function MenuFilters({
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
}: MenuFiltersProps) {
    return (
        <div className="space-y-8 mb-12">
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
                <div className="relative group">
                    <Input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="¿Qué te gustaría comer hoy? (ej: Pasta, Pizza, Tiramisú...)"
                        className="text-lg py-6 pl-14 pr-12 shadow-olive focus:shadow-gold-sm transition-all duration-500"
                        icon={<Search className="w-6 h-6" />}
                    />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery('')}
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-olive-100 dark:hover:bg-olive-800 rounded-full transition-colors"
                        >
                            <X className="w-5 h-5 text-olive-400" />
                        </button>
                    )}
                </div>
            </div>

            {/* Categories */}
            <div className="flex flex-col items-center gap-4">
                <div className="flex items-center gap-2 text-olive-500 mb-2">
                    <SlidersHorizontal className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">Filtrar por categoría</span>
                </div>

                <div className="flex flex-wrap justify-center gap-2 md:gap-4">
                    {CATEGORIES.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`relative px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 group ${selectedCategory === category
                                    ? 'text-white'
                                    : 'text-olive-600 dark:text-cream-400 hover:text-olive-900 dark:hover:text-cream-100'
                                }`}
                        >
                            {selectedCategory === category && (
                                <motion.div
                                    layoutId="active-category-bg"
                                    className="absolute inset-0 bg-olive-500 dark:bg-olive-800 rounded-xl shadow-olive"
                                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            <span className="relative z-10">{category}</span>

                            {selectedCategory !== category && (
                                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gold-500 group-hover:w-4 transition-all duration-300" />
                            )}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
