'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    Filter,
    Eye,
    CheckCircle2,
    Clock,
    Truck,
    AlertTriangle,
    ChevronDown,
    ExternalLink,
    MessageCircle
} from 'lucide-react';
import { Card } from '../ui/Card';

const mockOrders = [
    {
        id: '#3847',
        customer: 'María González',
        email: 'maria@example.com',
        phone: '+58 412 1234567',
        total: 85000,
        totalUsd: 2350.50,
        status: 'delivered',
        method: 'pago-movil',
        date: '07/02/2026 14:30',
        address: 'Av. Universidad, Edif Plaza, Apto 5'
    },
    {
        id: '#3846',
        customer: 'Carlos Pérez',
        email: 'carlos@example.com',
        phone: '+58 424 7654321',
        total: 125000,
        totalUsd: 3450.00,
        status: 'preparing',
        method: 'stripe',
        date: '07/02/2026 15:15',
        address: 'Calle 72 con Av 10, Casa 12-A'
    },
    {
        id: '#3845',
        customer: 'Ana Rodríguez',
        email: 'ana@example.com',
        phone: '+58 416 9876543',
        total: 67500,
        totalUsd: 1850.00,
        status: 'pending',
        method: 'transferencia',
        date: '07/02/2026 16:00',
        address: 'San Jacinto, Sector 4, Bloque 2'
    },
];

export default function OrdersTable() {
    const [selectedOrder, setSelectedOrder] = useState<string | null>(null);

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'delivered': return 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400';
            case 'preparing': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400';
            case 'pending': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'delivered': return CheckCircle2;
            case 'preparing': return Clock;
            case 'pending': return AlertTriangle;
            default: return Clock;
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-display font-bold text-olive-900 dark:text-cream-50">Gestión de Pedidos</h1>
                <p className="text-olive-500 dark:text-cream-300 font-medium mt-1">Monitorea y actualiza el estado de tus ventas en tiempo real.</p>
            </div>

            <div className="bg-white dark:bg-olive-900 rounded-3xl overflow-hidden shadow-xl border border-olive-100 dark:border-olive-800">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-olive-50 dark:bg-olive-900/50">
                                <th className="px-6 py-5 font-bold text-xs uppercase tracking-widest text-olive-500">Orden</th>
                                <th className="px-6 py-5 font-bold text-xs uppercase tracking-widest text-olive-500">Cliente</th>
                                <th className="px-6 py-5 font-bold text-xs uppercase tracking-widest text-olive-500">Fecha</th>
                                <th className="px-6 py-5 font-bold text-xs uppercase tracking-widest text-olive-500">Total</th>
                                <th className="px-6 py-5 font-bold text-xs uppercase tracking-widest text-olive-500">Estado</th>
                                <th className="px-6 py-5 font-bold text-xs uppercase tracking-widest text-olive-500 text-right">Detalles</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-olive-100 dark:divide-olive-800">
                            {mockOrders.map((order) => {
                                const StatusIcon = getStatusIcon(order.status);
                                return (
                                    <React.Fragment key={order.id}>
                                        <tr className={`hover:bg-olive-50/50 dark:hover:bg-olive-800/20 transition-all cursor-pointer ${selectedOrder === order.id ? 'bg-olive-50 dark:bg-olive-800/30' : ''}`} onClick={() => setSelectedOrder(selectedOrder === order.id ? null : order.id)}>
                                            <td className="px-6 py-4">
                                                <span className="font-bold text-olive-900 dark:text-cream-200">{order.id}</span>
                                                <div className="flex gap-1 mt-1">
                                                    <span className="text-[10px] px-1.5 py-0.5 rounded font-bold uppercase bg-olive-100 dark:bg-olive-800 text-olive-500">
                                                        {order.method}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="font-bold text-olive-900 dark:text-cream-200">{order.customer}</p>
                                                <p className="text-xs text-olive-400">{order.phone}</p>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-olive-600 dark:text-cream-400">
                                                {order.date}
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="font-bold text-olive-900 dark:text-cream-100">Bs. {order.total.toLocaleString('es-VE')}</p>
                                                <p className="text-xs text-olive-400">${order.totalUsd.toFixed(2)}</p>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold ${getStatusStyle(order.status)}`}>
                                                    <StatusIcon className="w-3.5 h-3.5" />
                                                    {order.status === 'delivered' ? 'Entregado' : order.status === 'preparing' ? 'Preparando' : 'Pendiente'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <ChevronDown className={`w-5 h-5 text-olive-300 transition-transform ${selectedOrder === order.id ? 'rotate-180' : ''}`} />
                                            </td>
                                        </tr>

                                        {/* Expanded Details */}
                                        <AnimatePresence>
                                            {selectedOrder === order.id && (
                                                <tr>
                                                    <td colSpan={6} className="px-6 py-0 border-none">
                                                        <motion.div
                                                            initial={{ height: 0, opacity: 0 }}
                                                            animate={{ height: 'auto', opacity: 1 }}
                                                            exit={{ height: 0, opacity: 0 }}
                                                            className="overflow-hidden"
                                                        >
                                                            <div className="py-6 grid md:grid-cols-3 gap-8 border-t border-olive-50 dark:border-olive-800">
                                                                <div>
                                                                    <h4 className="text-[10px] uppercase tracking-widest font-bold text-olive-400 mb-2">Información de Envío</h4>
                                                                    <p className="text-sm font-bold text-olive-900 dark:text-cream-200 mb-1">{order.customer}</p>
                                                                    <p className="text-sm text-olive-600 dark:text-cream-400 mb-4">{order.address}</p>
                                                                    <button className="flex items-center gap-2 text-xs font-bold text-gold-600 hover:text-gold-700 transition-colors">
                                                                        <ExternalLink className="w-3 h-3" /> Ver en Mapa
                                                                    </button>
                                                                </div>
                                                                <div>
                                                                    <h4 className="text-[10px] uppercase tracking-widest font-bold text-olive-400 mb-2">Contacto</h4>
                                                                    <p className="text-sm text-olive-900 dark:text-cream-200 mb-4">{order.email}</p>
                                                                    <div className="flex gap-2">
                                                                        <button className="flex items-center gap-2 px-3 py-2 bg-green-500 text-white rounded-lg text-xs font-bold hover:bg-green-600 transition-colors">
                                                                            <MessageCircle className="w-4 h-4" /> WhatsApp
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                                <div className="text-right">
                                                                    <h4 className="text-[10px] uppercase tracking-widest font-bold text-olive-400 mb-4">Cambiar Estado</h4>
                                                                    <div className="flex flex-wrap justify-end gap-2">
                                                                        {[
                                                                            { id: 'pending', label: 'Pendiente' },
                                                                            { id: 'preparing', label: 'Preparando' },
                                                                            { id: 'delivered', label: 'Entregado' }
                                                                        ].map(s => (
                                                                            <button
                                                                                key={s.id}
                                                                                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all ${order.status === s.id
                                                                                    ? 'bg-olive-900 dark:bg-olive-700 text-white'
                                                                                    : 'bg-olive-100 dark:bg-olive-800 text-olive-600 dark:text-olive-400 hover:bg-olive-200 dark:hover:bg-olive-700'
                                                                                    }`}
                                                                            >
                                                                                {s.label}
                                                                            </button>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </motion.div>
                                                    </td>
                                                </tr>
                                            )}
                                        </AnimatePresence>
                                    </React.Fragment>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
