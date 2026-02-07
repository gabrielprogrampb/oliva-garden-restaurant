'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface LoadingSpinnerProps {
    size?: 'sm' | 'md' | 'lg';
    color?: 'olive' | 'gold' | 'terracotta';
}

export default function LoadingSpinner({ size = 'md', color = 'olive' }: LoadingSpinnerProps) {
    const sizes = {
        sm: 'w-6 h-6 border-2',
        md: 'w-12 h-12 border-4',
        lg: 'w-20 h-20 border-8',
    };

    const colors = {
        olive: 'border-olive-500 border-t-cream-200',
        gold: 'border-gold-500 border-t-white',
        terracotta: 'border-terracotta-500 border-t-white',
    };

    return (
        <div className="flex items-center justify-center p-4">
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className={`${sizes[size]} ${colors[color]} rounded-full border-solid`}
            />
        </div>
    );
}
