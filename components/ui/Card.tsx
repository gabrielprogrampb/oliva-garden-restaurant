'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface CardProps extends HTMLMotionProps<'div'> {
    hoverEffect?: boolean;
}

export function Card({ className, children, hoverEffect = true, ...props }: CardProps) {
    return (
        <motion.div
            whileHover={hoverEffect ? { y: -8, boxShadow: '0 20px 40px -20px rgba(61, 79, 61, 0.4)' } : undefined}
            transition={{ duration: 0.3 }}
            className={cn(
                'bg-white dark:bg-olive-900 rounded-xl border border-olive-100 dark:border-olive-800 shadow-olive overflow-hidden',
                className
            )}
            {...props}
        >
            {children}
        </motion.div>
    );
}

export function CardHeader({ className, children }: { className?: string; children: React.ReactNode }) {
    return <div className={cn('p-6 border-b border-olive-100 dark:border-olive-800', className)}>{children}</div>;
}

export function CardContent({ className, children }: { className?: string; children: React.ReactNode }) {
    return <div className={cn('p-6', className)}>{children}</div>;
}

export function CardFooter({ className, children }: { className?: string; children: React.ReactNode }) {
    return <div className={cn('p-6 bg-olive-50/50 dark:bg-olive-800/50 border-t border-olive-100 dark:border-olive-800', className)}>{children}</div>;
}
