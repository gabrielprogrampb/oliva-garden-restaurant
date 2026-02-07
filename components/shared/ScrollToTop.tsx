'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import Button from '../ui/Button';

export default function ScrollToTop() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.pageYOffset > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, scale: 0, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0, y: 20 }}
                    className="fixed bottom-24 right-6 z-40"
                >
                    <Button
                        variant="gold"
                        size="icon"
                        onClick={scrollToTop}
                        className="w-12 h-12 shadow-2xl hover:shadow-gold-lg"
                        aria-label="Scroll to top"
                    >
                        <ArrowUp className="w-6 h-6 text-white" />
                    </Button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
