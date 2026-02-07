'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  DollarSign,
  ShoppingBag,
  Users,
  Calendar,
  ChevronRight,
  Package,
  CreditCard,
  Smartphone,
  AlertCircle,
  MessageCircle
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

interface DashboardStats {
  totalRevenue: number;
  totalRevenueUsd: number;
  totalOrders: number;
  averageOrder: number;
  newCustomers: number;
  conversionRate: number;
}

export default function AdminDashboard() {
  const [dateRange, setDateRange] = useState('7days');

  // Mock data - en producción viene del backend
  const stats: DashboardStats = {
    totalRevenue: 2847650.50,
    totalRevenueUsd: 7842.35,
    totalOrders: 342,
    averageOrder: 8328.80,
    newCustomers: 127,
    conversionRate: 68.5,
  };

  // Sales data para gráfico de área
  const salesData = [
    { date: '01/02', ventas: 450000, pedidos: 45 },
    { date: '02/02', ventas: 520000, pedidos: 52 },
    { date: '03/02', ventas: 380000, pedidos: 38 },
    { date: '04/02', ventas: 610000, pedidos: 61 },
    { date: '05/02', ventas: 490000, pedidos: 49 },
    { date: '06/02', ventas: 720000, pedidos: 72 },
    { date: '07/02', ventas: 677650, pedidos: 68 },
  ];

  // Payment methods distribution
  const paymentMethodsData = [
    { name: 'Pago Móvil', value: 45, color: '#D4816E' },
    { name: 'Stripe', value: 25, color: '#3D4F3D' },
    { name: 'WhatsApp Business', value: 15, color: '#25D366' },
    { name: 'Efectivo', value: 10, color: '#FBBC05' },
    { name: 'PayPal', value: 5, color: '#0070BA' },
  ];

  // Top selling dishes
  const topDishes = [
    { name: 'Pizza Margherita', sales: 89, revenue: 742500 },
    { name: 'Pasta Carbonara', sales: 76, revenue: 684000 },
    { name: 'Risotto ai Funghi', sales: 64, revenue: 640000 },
    { name: 'Osso Buco', sales: 52, revenue: 728000 },
    { name: 'Tiramisu', sales: 45, revenue: 337500 },
  ];

  // Recent orders
  const recentOrders = [
    { id: '#3847', customer: 'María González', total: 85000, status: 'delivered', method: 'pago-movil' },
    { id: '#3846', customer: 'Carlos Pérez', total: 125000, status: 'preparing', method: 'whatsapp' },
    { id: '#3845', customer: 'Ana Rodríguez', total: 67500, status: 'pending', method: 'cash' },
    { id: '#3844', customer: 'Luis Martínez', total: 95000, status: 'delivered', method: 'paypal' },
  ];

  const statCards = [
    {
      title: 'Ingresos Totales',
      value: `Bs ${stats.totalRevenue.toLocaleString('es-VE', { minimumFractionDigits: 2 })}`,
      subValue: `$${stats.totalRevenueUsd.toFixed(2)}`,
      change: '+12.5%',
      icon: DollarSign,
      color: 'bg-green-500',
      trend: 'up',
    },
    {
      title: 'Pedidos',
      value: stats.totalOrders.toString(),
      subValue: `Promedio: Bs ${stats.averageOrder.toLocaleString('es-VE')}`,
      change: '+8.2%',
      icon: ShoppingBag,
      color: 'bg-blue-500',
      trend: 'up',
    },
    {
      title: 'Nuevos Clientes',
      value: stats.newCustomers.toString(),
      subValue: 'Esta semana',
      change: '+23.1%',
      icon: Users,
      color: 'bg-purple-500',
      trend: 'up',
    },
    {
      title: 'Tasa de Conversión',
      value: `${stats.conversionRate}%`,
      subValue: 'Carrito a compra',
      change: '+5.4%',
      icon: TrendingUp,
      color: 'bg-orange-500',
      trend: 'up',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'preparing': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'delivered': return 'Entregado';
      case 'preparing': return 'Preparando';
      case 'pending': return 'Pendiente';
      default: return status;
    }
  };

  const getPaymentIcon = (method: string) => {
    switch (method) {
      case 'pago-movil': return Smartphone;
      case 'stripe': return CreditCard;
      case 'paypal': return DollarSign;
      case 'whatsapp': return MessageCircle;
      case 'cash': return DollarSign;
      default: return Package;
    }
  };

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold text-olive-900 dark:text-cream-50">
            Dashboard
          </h1>
          <p className="text-olive-600 dark:text-cream-300 mt-2 font-medium">
            Resumen de actividad y ventas
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 bg-white dark:bg-olive-900 border-2 border-olive-200 
            dark:border-olive-700 rounded-lg focus:outline-none focus:border-gold-500 
            text-olive-900 dark:text-cream-200 transition-colors"
          >
            <option value="today">Hoy</option>
            <option value="7days">Últimos 7 días</option>
            <option value="30days">Últimos 30 días</option>
            <option value="90days">Últimos 90 días</option>
          </select>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card-elegant p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 ${stat.color} rounded-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <span className={`text-sm font-semibold ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-sm text-olive-600 dark:text-cream-300 mb-1">
              {stat.title}
            </h3>
            <div className="text-2xl font-bold text-olive-900 dark:text-cream-200">
              {stat.value}
            </div>
            <p className="text-xs text-olive-500 dark:text-olive-400 mt-1">
              {stat.subValue}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Sales Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="card-elegant p-6"
        >
          <h3 className="font-display text-xl font-bold text-olive-900 dark:text-cream-200 mb-6">
            Ventas Diarias
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="colorVentas" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3D4F3D" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#3D4F3D" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-olive-100 dark:text-olive-800" />
              <XAxis dataKey="date" stroke="currentColor" className="text-olive-400 dark:text-olive-500" />
              <YAxis stroke="currentColor" className="text-olive-400 dark:text-olive-500" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--cream-200)',
                  color: 'var(--foreground-rgb)',
                  border: '1px solid #3D4F3D',
                  borderRadius: '12px',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                }}
                itemStyle={{ color: '#3D4F3D' }}
              />
              <Area
                type="monotone"
                dataKey="ventas"
                stroke="#3D4F3D"
                fillOpacity={1}
                fill="url(#colorVentas)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Payment Methods Distribution */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="card-elegant p-6"
        >
          <h3 className="font-display text-xl font-bold text-olive-900 dark:text-cream-200 mb-6">
            Métodos de Pago
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={paymentMethodsData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {paymentMethodsData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {paymentMethodsData.map((method) => (
              <div key={method.name} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: method.color }}
                />
                <span className="text-sm text-olive-600 dark:text-cream-300">
                  {method.name}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Top Dishes and Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Top Selling Dishes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-elegant p-6"
        >
          <h3 className="font-display text-xl font-bold text-olive-900 dark:text-cream-200 mb-6">
            Platos Más Vendidos
          </h3>
          <div className="space-y-4">
            {topDishes.map((dish, index) => (
              <div
                key={dish.name}
                className="flex items-center gap-4 p-3 bg-olive-50 dark:bg-olive-900/30 
                rounded-lg hover:bg-olive-100 dark:hover:bg-olive-900/50 transition-colors"
              >
                <div className="flex-shrink-0 w-8 h-8 bg-terracotta-500 text-white 
                rounded-full flex items-center justify-center font-bold">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-olive-900 dark:text-cream-200">
                    {dish.name}
                  </div>
                  <div className="text-sm text-olive-600 dark:text-cream-300">
                    {dish.sales} ventas
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-terracotta-600 dark:text-terracotta-400">
                    Bs {dish.revenue.toLocaleString('es-VE')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card-elegant p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display text-xl font-bold text-olive-900 dark:text-cream-200">
              Pedidos Recientes
            </h3>
            <button className="text-sm text-terracotta-500 hover:text-terracotta-600 
            font-medium flex items-center gap-1">
              Ver todos
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3">
            {recentOrders.map((order) => {
              const PaymentIcon = getPaymentIcon(order.method);
              return (
                <div
                  key={order.id}
                  className="flex items-center gap-3 p-4 bg-olive-50 dark:bg-olive-900/30 
                  rounded-lg hover:bg-olive-100 dark:hover:bg-olive-900/50 transition-colors"
                >
                  <div className="flex-shrink-0 p-2 bg-white dark:bg-olive-800 rounded-lg">
                    <PaymentIcon className="w-5 h-5 text-olive-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-olive-900 dark:text-cream-200">
                        {order.id}
                      </span>
                      <span className={`px-2 py-0.5 text-xs font-medium rounded-full 
                      ${getStatusColor(order.status)}`}>
                        {getStatusLabel(order.status)}
                      </span>
                    </div>
                    <div className="text-sm text-olive-600 dark:text-cream-300 truncate">
                      {order.customer}
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="font-bold text-olive-900 dark:text-cream-200">
                      Bs {order.total.toLocaleString('es-VE')}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Alert Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start gap-3 p-4 bg-gold-50 dark:bg-gold-950/40 
        border border-gold-200 dark:border-gold-800/50 rounded-xl"
      >
        <AlertCircle className="w-5 h-5 text-gold-600 dark:text-gold-400 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <h4 className="font-bold text-gold-950 dark:text-gold-200 mb-1">
            Tasa de cambio actualizada
          </h4>
          <p className="text-sm text-gold-800 dark:text-gold-300 font-medium">
            La tasa de cambio actual es de Bs 36.50 por dólar. Última actualización: hace 2 horas.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
