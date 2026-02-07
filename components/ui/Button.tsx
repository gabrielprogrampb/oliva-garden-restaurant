'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold';
    size?: 'sm' | 'md' | 'lg' | 'icon';
    isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {
        const variants = {
            primary: 'bg-olive-500 text-cream-50 hover:bg-olive-600 shadow-olive',
            secondary: 'bg-terracotta-500 text-white hover:bg-terracotta-600 shadow-warm',
            outline: 'border-2 border-olive-500 text-olive-500 hover:bg-olive-50',
            ghost: 'bg-transparent text-olive-700 hover:bg-olive-100',
            gold: 'bg-gold-500 text-white hover:bg-gold-600 shadow-gold',
        };

        const sizes = {
            sm: 'px-4 py-2 text-sm',
            md: 'px-8 py-4 font-semibold',
            lg: 'px-10 py-5 text-lg font-bold',
            icon: 'p-3 rounded-full',
        };

        return (
            <motion.button
                ref={ref as any}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                disabled={disabled || isLoading}
                className={cn(
                    'relative inline-flex items-center justify-center rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none overflow-hidden group',
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...(props as HTMLMotionProps<'button'>)}
            >
                {isLoading ? (
                    <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Cargando...
                    </span>
                ) : (
                    children
                )}

                {/* Shine effect */}
                <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
            </motion.button>
        );
    }
);

Button.displayName = 'Button';

export default Button;
