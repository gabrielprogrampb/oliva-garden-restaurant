'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    BarChart3,
    UtensilsCrossed,
    ClipboardList,
    ArrowLeft,
    LogOut,
    Settings,
    Bell,
    Search,
    RefreshCcw
} from 'lucide-react';
import Link from 'next/link';
import AdminDashboard from '@/components/admin/AdminDashboard';
import MenuManager from '@/components/admin/MenuManager';
import OrdersTable from '@/components/admin/OrdersTable';
import ExchangeRateManager from '@/components/admin/ExchangeRateManager';
import AdminSettings from '@/components/admin/AdminSettings';

import { useAuth } from '@/lib/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

type AdminTab = 'dashboard' | 'menu' | 'orders' | 'exchange' | 'settings';

export default function AdminPage() {
    const { user, profile, isLoading, signOut: authSignOut } = useAuth();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    useEffect(() => {
        if (!isLoading && (!user || user.email !== 'admin@olivagarden.com')) {
            router.push('/login');
        }
    }, [user, isLoading, router]);

    if (isLoading || !user) {
        return <div className="min-h-screen bg-cream-100 dark:bg-olive-950 flex items-center justify-center">
            <RefreshCcw className="w-10 h-10 text-gold-500 animate-spin" />
        </div>;
    }

    const sidebarItems = [
        { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
        { id: 'menu', label: 'Gestión de Menú', icon: UtensilsCrossed },
        { id: 'orders', label: 'Pedidos', icon: ClipboardList },
        { id: 'exchange', label: 'Tasa de Cambio', icon: RefreshCcw },
        { id: 'settings', label: 'Configuración', icon: Settings },
    ];

    return (
        <div className="min-h-screen bg-cream-100 dark:bg-olive-950 flex flex-col md:flex-row">

            {/* Mobile Admin Header (Only visible on mobile) */}
            <div className="md:hidden bg-white dark:bg-olive-900 border-b border-olive-200 dark:border-olive-800 p-4 flex items-center justify-between sticky top-0 z-30">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gold-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">O</div>
                    <span className="font-display font-bold text-olive-900 dark:text-cream-50 text-sm">Admin Panel</span>
                </div>
                <button
                    onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                    className="p-2 bg-olive-50 dark:bg-olive-800 rounded-lg text-olive-600"
                >
                    <BarChart3 className="w-5 h-5" />
                </button>
            </div>

            {/* Sidebar Overlay for Mobile */}
            <AnimatePresence>
                {!isSidebarCollapsed && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsSidebarCollapsed(true)}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <motion.aside
                initial={false}
                animate={{
                    width: isSidebarCollapsed ? (typeof window !== 'undefined' && window.innerWidth < 768 ? 0 : 80) : 280,
                    x: isSidebarCollapsed && typeof window !== 'undefined' && window.innerWidth < 768 ? -280 : 0
                }}
                className={`bg-white dark:bg-olive-900 border-r border-olive-200 dark:border-olive-800 flex flex-col fixed md:sticky top-0 h-screen z-50 transition-all duration-300 ${isSidebarCollapsed && typeof window !== 'undefined' && window.innerWidth < 768 ? 'invisible' : 'visible'
                    }`}
            >
                {/* Sidebar Header */}
                <div className="p-6 flex items-center justify-between border-b border-olive-100 dark:border-olive-800">
                    {!isSidebarCollapsed && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex items-center gap-2"
                        >
                            <div className="w-8 h-8 bg-gold-500 rounded-lg flex items-center justify-center text-white font-bold">O</div>
                            <span className="font-display font-bold text-olive-900 dark:text-cream-50">Admin Panel</span>
                        </motion.div>
                    )}
                    <button
                        onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                        className="p-2 hover:bg-olive-50 dark:hover:bg-olive-800 rounded-lg text-olive-500"
                    >
                        <RefreshCcw className={`w-5 h-5 transition-transform duration-500 ${isSidebarCollapsed ? 'rotate-180' : ''}`} />
                    </button>
                </div>

                {/* Nav Items */}
                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    {sidebarItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id as AdminTab)}
                            className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all duration-300 relative group ${activeTab === item.id
                                ? 'bg-olive-500 text-white shadow-lg shadow-olive-500/20'
                                : 'text-olive-600 dark:text-cream-300 hover:bg-olive-50 dark:hover:bg-olive-800'
                                }`}
                        >
                            <item.icon className="w-5 h-5 shrink-0" />
                            {!isSidebarCollapsed && (
                                <span className="font-bold text-sm">{item.label}</span>
                            )}
                            {activeTab === item.id && (
                                <motion.div
                                    layoutId="active-nav-bg"
                                    className="absolute inset-0 bg-olive-500 rounded-xl -z-10"
                                />
                            )}
                        </button>
                    ))}
                </nav>

                {/* Sidebar Footer */}
                <div className="p-4 border-t border-olive-100 dark:border-olive-800">
                    <button
                        onClick={() => {
                            authSignOut();
                            router.push('/');
                        }}
                        className="w-full flex items-center gap-4 p-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-colors"
                    >
                        <LogOut className="w-5 h-5 shrink-0" />
                        {!isSidebarCollapsed && <span className="font-bold text-sm">Cerrar Sesión</span>}
                    </button>
                </div>
            </motion.aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden">

                {/* Topbar */}
                <header className="h-20 bg-white dark:bg-olive-900 border-b border-olive-200 dark:border-olive-800 flex items-center justify-between px-4 md:px-8 sticky top-0 z-10">
                    <div className="flex items-center gap-4 max-w-md w-full mr-4">
                        <div className="relative w-full hidden sm:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-olive-400" />
                            <input
                                type="text"
                                placeholder="Buscar..."
                                className="w-full pl-10 pr-4 py-2 bg-olive-50 dark:bg-olive-950 border border-olive-200 dark:border-olive-800 rounded-lg text-sm text-olive-900 dark:text-cream-200 focus:outline-none focus:border-gold-500 transition-colors"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-3 md:gap-6">
                        <button className="relative p-2 text-olive-500 hover:bg-olive-50 dark:hover:bg-olive-800 rounded-full transition-colors">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-olive-900" />
                        </button>

                        <div className="flex items-center gap-2 md:gap-3 md:pl-6 md:border-l border-olive-200 dark:border-olive-800">
                            <div className="text-right hidden lg:block">
                                <p className="text-xs font-bold text-olive-900 dark:text-cream-200 leading-tight">
                                    {profile?.full_name || 'Admin'}
                                </p>
                                <p className="text-[10px] text-olive-400 uppercase tracking-widest font-bold">Gerente</p>
                            </div>
                            <div className="w-8 h-8 md:w-10 md:h-10 bg-olive-200 rounded-full overflow-hidden border-2 border-white dark:border-olive-800 shrink-0">
                                <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.full_name || 'Admin')}&background=3D4F3D&color=fff`} alt="User" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Viewport */}
                <div className="flex-1 overflow-y-auto p-8 bg-cream-50 dark:bg-olive-950">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                        >
                            {activeTab === 'dashboard' && <AdminDashboard />}
                            {activeTab === 'menu' && <MenuManager />}
                            {activeTab === 'orders' && <OrdersTable />}
                            {activeTab === 'exchange' && <ExchangeRateManager />}
                            {activeTab === 'settings' && <AdminSettings />}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
}
