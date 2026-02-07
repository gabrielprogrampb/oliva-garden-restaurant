'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, ChevronDown } from 'lucide-react';
import Button from '../ui/Button';

const languages = [
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
];

export default function LanguageSelector() {
    const [isOpen, setIsOpen] = useState(false);
    const [currentLang, setCurrentLang] = useState(languages[0]);

    return (
        <div className="relative">
            <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-olive-100 dark:hover:bg-olive-800 transition-colors"
            >
                <Globe className="w-4 h-4 text-olive-500 dark:text-gold-500" />
                <span className="text-xs font-bold uppercase tracking-widest text-olive-700 dark:text-cream-200">
                    {currentLang.code}
                </span>
                <ChevronDown className={`w-3 h-3 text-olive-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </Button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
                        <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            className="absolute right-0 mt-2 w-48 z-50 bg-white dark:bg-olive-900 rounded-xl shadow-2xl border border-olive-100 dark:border-olive-800 overflow-hidden"
                        >
                            <div className="p-2">
                                {languages.map((lang) => (
                                    <button
                                        key={lang.code}
                                        onClick={() => {
                                            setCurrentLang(lang);
                                            setIsOpen(false);
                                            // Aquí iría la lógica real de cambio de idioma
                                        }}
                                        className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm transition-all duration-200 group ${currentLang.code === lang.code
                                                ? 'bg-olive-500 text-white'
                                                : 'hover:bg-olive-50 dark:hover:bg-olive-800 text-olive-700 dark:text-cream-200'
                                            }`}
                                    >
                                        <span className="flex items-center gap-3">
                                            <span className="text-lg">{lang.flag}</span>
                                            <span className="font-medium">{lang.name}</span>
                                        </span>
                                        {currentLang.code === lang.code && (
                                            <motion.div
                                                layoutId="active-lang"
                                                className="w-1.5 h-1.5 rounded-full bg-gold-400"
                                            />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
