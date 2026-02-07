'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/lib/hooks/useAuth';
import { User, Mail, Phone, CreditCard, ShoppingBag, Clock, MapPin, LogOut } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useRouter } from 'next/navigation';
import { authService } from '@/lib/supabase/auth';

export default function ProfilePage() {
    const { user, profile, isLoading, signOut } = useAuth();
    const router = useRouter();
    const [orders, setOrders] = React.useState<any[]>([]);
    const [activeTab, setActiveTab] = React.useState<'data' | 'orders' | 'history' | 'address'>('data');
    const [isFetchingOrders, setIsFetchingOrders] = React.useState(false);
    const [addresses, setAddresses] = React.useState([
        { id: '1', title: 'Hogar', address: 'C.C. Oliva, Local 14, Ciudad Ojeda', isDefault: true },
        { id: '2', title: 'Trabajo', address: 'Av. Intercomunal, Edif. Platinum, Ciudad Ojeda', isDefault: false }
    ]);

    React.useEffect(() => {
        if (!isLoading && !user) {
            router.push('/login');
        }
    }, [user, isLoading, router]);

    React.useEffect(() => {
        const fetchOrders = async () => {
            if (user && profile) {
                setIsFetchingOrders(true);
                try {
                    const data = await authService.getCustomerOrders(profile.id);
                    setOrders(data || []);
                } catch (error) {
                    console.error('Error fetching orders:', error);
                } finally {
                    setIsFetchingOrders(false);
                }
            }
        };

        if ((activeTab === 'orders' || activeTab === 'history') && orders.length === 0) {
            fetchOrders();
        }
    }, [user, profile, activeTab, orders.length]);

    if (isLoading || !user) {
        return (
            <div className="min-h-screen pt-32 flex items-center justify-center bg-cream-100 dark:bg-olive-950">
                <div className="spinner w-8 h-8 border-4 border-gold-500 border-t-transparent rounded-full" />
            </div>
        );
    }

    return (
        <main className="min-h-screen pt-32 pb-20 bg-cream-100 dark:bg-olive-950">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">

                    <div className="flex flex-col md:flex-row gap-10 items-start">

                        {/* Sidebar */}
                        <aside className="w-full md:w-80 space-y-6">
                            <Card className="p-8 text-center bg-white dark:bg-olive-900 shadow-xl relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-2 bg-gold-500" />
                                <div className="w-24 h-24 bg-olive-100 dark:bg-olive-800 rounded-full flex items-center justify-center mx-auto mb-6 text-olive-500 border-4 border-white dark:border-olive-900 shadow-lg">
                                    <User className="w-12 h-12" />
                                </div>
                                <h2 className="text-2xl font-display font-bold text-olive-900 dark:text-cream-200 mb-1">
                                    {profile?.full_name || 'Usuario'}
                                </h2>
                                <p className="text-sm text-olive-500 dark:text-cream-400 mb-6">{user.email}</p>

                                <Button
                                    variant="outline"
                                    className="w-full flex items-center justify-center gap-2 border-red-100 text-red-500 hover:bg-red-50"
                                    onClick={() => signOut()}
                                >
                                    <LogOut className="w-4 h-4" />
                                    Cerrar Sesión
                                </Button>
                            </Card>

                            <nav className="space-y-2">
                                {[
                                    { id: 'data', icon: User, label: 'Mis Datos' },
                                    { id: 'orders', icon: ShoppingBag, label: 'Mis Pedidos' },
                                    { id: 'history', icon: Clock, label: 'Historial' },
                                    { id: 'address', icon: MapPin, label: 'Direcciones' },
                                ].map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => setActiveTab(item.id as any)}
                                        className={`w-full flex items-center gap-3 p-4 rounded-xl font-bold transition-all ${activeTab === item.id
                                            ? 'bg-olive-500 text-white shadow-olive'
                                            : 'bg-white dark:bg-olive-900 text-olive-600 dark:text-cream-400 hover:bg-olive-50 dark:hover:bg-olive-800'
                                            }`}
                                    >
                                        <item.icon className="w-5 h-5" />
                                        {item.label}
                                    </button>
                                ))}
                            </nav>
                        </aside>

                        {/* Main Content */}
                        <div className="flex-1 space-y-8">
                            <AnimatePresence mode="wait">
                                {activeTab === 'data' && (
                                    <motion.div
                                        key="data"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                    >
                                        <h1 className="text-3xl font-display font-bold text-olive-900 dark:text-cream-200 mb-8">
                                            Mis Datos Personales
                                        </h1>

                                        <Card className="p-8 bg-white dark:bg-olive-900">
                                            <div className="grid md:grid-cols-2 gap-10">
                                                <div className="space-y-1">
                                                    <p className="text-xs font-bold text-olive-400 uppercase tracking-widest mb-1">Nombre Completo</p>
                                                    <div className="flex items-center gap-3 text-olive-900 dark:text-cream-100 font-bold">
                                                        <User className="w-5 h-5 text-gold-500" />
                                                        {profile?.full_name}
                                                    </div>
                                                </div>

                                                <div className="space-y-1">
                                                    <p className="text-xs font-bold text-olive-400 uppercase tracking-widest mb-1">Documento (Cédula)</p>
                                                    <div className="flex items-center gap-3 text-olive-900 dark:text-cream-100 font-bold">
                                                        <CreditCard className="w-5 h-5 text-gold-500" />
                                                        {profile?.cedula || 'No especificado'}
                                                    </div>
                                                </div>

                                                <div className="space-y-1">
                                                    <p className="text-xs font-bold text-olive-400 uppercase tracking-widest mb-1">Teléfono</p>
                                                    <div className="flex items-center gap-3 text-olive-900 dark:text-cream-100 font-bold">
                                                        <Phone className="w-5 h-5 text-gold-500" />
                                                        {profile?.phone || 'No especificado'}
                                                    </div>
                                                </div>

                                                <div className="space-y-1">
                                                    <p className="text-xs font-bold text-olive-400 uppercase tracking-widest mb-1">Correo Electrónico</p>
                                                    <div className="flex items-center gap-3 text-olive-900 dark:text-cream-100 font-bold">
                                                        <Mail className="w-5 h-5 text-gold-500" />
                                                        {user.email}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="mt-10 pt-10 border-t border-olive-100 dark:border-olive-800">
                                                <Button variant="outline" className="px-10">
                                                    Editar Información
                                                </Button>
                                            </div>
                                        </Card>
                                    </motion.div>
                                )}

                                {activeTab === 'orders' && (
                                    <motion.div
                                        key="orders"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                    >
                                        <h1 className="text-3xl font-display font-bold text-olive-900 dark:text-cream-200 mb-8">
                                            Mis Pedidos Activos
                                        </h1>

                                        {isFetchingOrders ? (
                                            <div className="py-20 flex justify-center">
                                                <div className="spinner w-8 h-8 border-4 border-gold-500 border-t-transparent rounded-full" />
                                            </div>
                                        ) : orders.filter(o => o.status !== 'Delivered').length > 0 ? (
                                            <div className="space-y-6">
                                                {orders.filter(o => o.status !== 'Delivered').map((order) => (
                                                    <OrderCard key={order.id} order={order} />
                                                ))}
                                            </div>
                                        ) : (
                                            <Card className="p-12 text-center text-olive-400 italic bg-white dark:bg-olive-900">
                                                No tienes pedidos activos en este momento.
                                            </Card>
                                        )}
                                    </motion.div>
                                )}

                                {activeTab === 'history' && (
                                    <motion.div
                                        key="history"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                    >
                                        <div className="flex items-center justify-between mb-8">
                                            <h1 className="text-3xl font-display font-bold text-olive-900 dark:text-cream-200">
                                                Historial Completo
                                            </h1>
                                            <div className="px-4 py-2 bg-gold-100 dark:bg-gold-900/30 text-gold-700 dark:text-gold-400 rounded-lg text-sm font-bold">
                                                {orders.length} pedidos realizados
                                            </div>
                                        </div>

                                        {isFetchingOrders ? (
                                            <div className="py-20 flex justify-center">
                                                <div className="spinner w-8 h-8 border-4 border-gold-500 border-t-transparent rounded-full" />
                                            </div>
                                        ) : orders.length > 0 ? (
                                            <div className="space-y-6">
                                                {orders.map((order) => (
                                                    <OrderCard key={order.id} order={order} />
                                                ))}
                                            </div>
                                        ) : (
                                            <Card className="p-12 text-center text-olive-400 italic bg-white dark:bg-olive-900">
                                                Tu historial está vacío por ahora.
                                            </Card>
                                        )}
                                    </motion.div>
                                )}

                                {activeTab === 'address' && (
                                    <motion.div
                                        key="address"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                    >
                                        <div className="flex items-center justify-between mb-8">
                                            <h1 className="text-3xl font-display font-bold text-olive-900 dark:text-cream-200">
                                                Mis Direcciones
                                            </h1>
                                            <Button className="flex items-center gap-2">
                                                <Plus className="w-4 h-4" />
                                                Nueva Dirección
                                            </Button>
                                        </div>

                                        <div className="grid sm:grid-cols-2 gap-6">
                                            {addresses.map((addr) => (
                                                <Card key={addr.id} className="p-6 relative group transition-all hover:border-gold-500 bg-white dark:bg-olive-900">
                                                    {addr.isDefault && (
                                                        <span className="absolute top-4 right-4 text-[10px] font-bold bg-gold-400 text-white px-2 py-1 rounded uppercase tracking-widest">
                                                            Principal
                                                        </span>
                                                    )}
                                                    <div className="flex items-center gap-3 mb-4">
                                                        <div className="p-2 bg-olive-100 dark:bg-olive-800 rounded-lg text-olive-500">
                                                            <MapPin className="w-5 h-5" />
                                                        </div>
                                                        <h3 className="font-bold text-olive-900 dark:text-cream-200">{addr.title}</h3>
                                                    </div>
                                                    <p className="text-sm text-olive-600 dark:text-cream-400 mb-6 leading-relaxed">
                                                        {addr.address}
                                                    </p>
                                                    <div className="flex gap-4">
                                                        <button className="text-sm font-bold text-gold-600 hover:text-gold-700">Editar</button>
                                                        <button
                                                            className="text-sm font-bold text-red-400 hover:text-red-500"
                                                            onClick={() => setAddresses(prev => prev.filter(a => a.id !== addr.id))}
                                                        >
                                                            Eliminar
                                                        </button>
                                                    </div>
                                                </Card>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                    </div>

                </div>
            </div>
        </main>
    );
}

function OrderCard({ order }: { order: any }) {
    return (
        <Card className="p-6 transition-all hover:shadow-lg bg-white dark:bg-olive-900 border border-transparent hover:border-olive-200 dark:hover:border-olive-800">
            <div className="flex flex-col md:flex-row justify-between gap-6">
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-olive-100 dark:bg-olive-800 rounded-lg text-olive-500">
                            <ShoppingBag className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-olive-900 dark:text-cream-200">Pedido #{order.id.slice(0, 8)}</p>
                            <p className="text-xs text-olive-500">{new Date(order.created_at).toLocaleDateString()}</p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {order.order_items?.map((item: any, idx: number) => (
                            <span key={idx} className="text-xs bg-cream-100 dark:bg-olive-800 px-2 py-1 rounded text-olive-600 dark:text-cream-400 border border-olive-100 dark:border-olive-800">
                                {item.quantity}x {item.dish?.name}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="text-right flex flex-col justify-between items-end">
                    <div>
                        <p className="text-xl font-bold text-olive-900 dark:text-cream-200">${order.total_usd.toFixed(2)}</p>
                        <p className="text-xs text-gold-600 font-bold">Bs. {order.total_ves.toLocaleString()}</p>
                    </div>
                    <div className={`mt-2 px-3 py-1 rounded-full text-xs font-bold ${order.status === 'Delivered'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400'
                        : 'bg-gold-100 text-gold-700 dark:bg-gold-900/40 dark:text-gold-400'
                        }`}>
                        {order.status === 'Delivered' ? 'Entregado' : 'Procesando'}
                    </div>
                </div>
            </div>
        </Card>
    );
}

function Plus({ className }: { className?: string }) {
    return <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
}
