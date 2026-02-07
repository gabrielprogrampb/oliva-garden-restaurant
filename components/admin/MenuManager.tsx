'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus,
    Search,
    Filter,
    Edit3,
    Trash2,
    Eye,
    MoreVertical,
    Star,
    CheckCircle,
    XCircle,
    Image as ImageIcon
} from 'lucide-react';
import { MOCK_DISHES, CATEGORIES } from '@/lib/constants/menu';
import Button from '../ui/Button';
import { Card } from '../ui/Card';
import Modal from '../ui/Modal';

export default function MenuManager() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Todas');
    const [dishes, setDishes] = useState(MOCK_DISHES);

    // CRUD State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingDish, setEditingDish] = useState<any>(null);
    const [newDish, setNewDish] = useState({
        name: '',
        description: '',
        category: 'Entradas',
        price: 0,
        priceUsd: 0,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80',
        isAvailable: true,
        isPopular: false
    });

    const filteredDishes = dishes.filter(dish => {
        const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'Todas' || dish.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const handleDelete = (id: string) => {
        if (confirm('¿Estás seguro de que deseas eliminar este plato?')) {
            setDishes(prev => prev.filter(d => d.id !== id));
        }
    };

    const handleSave = () => {
        if (editingDish) {
            setDishes(prev => prev.map(d => d.id === editingDish.id ? { ...editingDish } : d));
        } else {
            const id = Math.random().toString(36).substr(2, 9);
            setDishes(prev => [...prev, { ...newDish, id }]);
        }
        setIsModalOpen(false);
        setEditingDish(null);
    };

    const openEdit = (dish: any) => {
        setEditingDish({ ...dish });
        setIsModalOpen(true);
    };

    const openAdd = () => {
        setEditingDish(null);
        setNewDish({
            name: '',
            description: '',
            category: 'Entradas',
            price: 0,
            priceUsd: 0,
            image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80',
            isAvailable: true,
            isPopular: false
        });
        setIsModalOpen(true);
    };

    const toggleAvailability = (id: string) => {
        setDishes(prev => prev.map(d => d.id === id ? { ...d, isAvailable: !d.isAvailable } : d));
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-display font-bold text-olive-900 dark:text-cream-200">Gestión de Menú</h1>
                    <p className="text-olive-500 mt-1">Administra tus platos, precios y disponibilidad.</p>
                </div>
                <Button onClick={openAdd} className="flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    Añadir Nuevo Plato
                </Button>
            </div>

            {/* Filters */}
            <Card className="p-4">
                <div className="flex flex-col md:flex-row gap-4 items-center">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-olive-400" />
                        <input
                            type="text"
                            placeholder="Buscar por nombre..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-olive-50 dark:bg-olive-900 border border-olive-200 dark:border-olive-800 rounded-xl text-sm focus:outline-none focus:border-gold-500"
                        />
                    </div>
                    <div className="flex items-center gap-4 w-full md:w-auto">
                        <div className="flex items-center gap-2">
                            <Filter className="w-4 h-4 text-olive-400" />
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="bg-transparent font-bold text-sm text-olive-700 dark:text-cream-200 focus:outline-none"
                            >
                                {CATEGORIES.map(c => <option key={c} value={c} className="bg-white dark:bg-olive-900">{c}</option>)}
                            </select>
                        </div>
                    </div>
                </div>
            </Card>

            {/* Table */}
            <div className="bg-white dark:bg-olive-900 rounded-3xl overflow-hidden shadow-xl shadow-olive-500/5 transition-all">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-olive-500 text-white">
                                <th className="px-6 py-4 font-bold text-xs uppercase tracking-widest">Plato</th>
                                <th className="px-6 py-4 font-bold text-xs uppercase tracking-widest">Categoría</th>
                                <th className="px-6 py-4 font-bold text-xs uppercase tracking-widest">Precio (USD/Bs)</th>
                                <th className="px-6 py-4 font-bold text-xs uppercase tracking-widest">Estado</th>
                                <th className="px-6 py-4 font-bold text-xs uppercase tracking-widest text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-olive-100 dark:divide-olive-800">
                            <AnimatePresence mode="popLayout">
                                {filteredDishes.map((dish) => (
                                    <motion.tr
                                        key={dish.id}
                                        layout
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="hover:bg-olive-50/50 dark:hover:bg-olive-800/20 transition-colors group"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-lg overflow-hidden bg-olive-100 shrink-0">
                                                    <img src={dish.image} alt={dish.name} className="w-full h-full object-cover" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-olive-900 dark:text-cream-200 flex items-center gap-2">
                                                        {dish.name}
                                                        {dish.isPopular && <Star className="w-3 h-3 text-gold-500 fill-gold-500" />}
                                                    </p>
                                                    <p className="text-[10px] uppercase tracking-widest text-olive-400 font-medium">#{dish.id.slice(0, 6)}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-olive-600 dark:text-cream-400 font-medium">
                                            {dish.category}
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="font-bold text-olive-900 dark:text-cream-100">${dish.priceUsd.toFixed(2)}</p>
                                            <p className="text-xs text-olive-400">Bs. {dish.price.toLocaleString('es-VE')}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => toggleAvailability(dish.id)}
                                                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${dish.isAvailable
                                                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                                    : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                                    }`}
                                            >
                                                {dish.isAvailable ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                                                {dish.isAvailable ? 'Disponible' : 'Agotado'}
                                            </button>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => openEdit(dish)}
                                                    className="p-2 text-olive-400 hover:text-gold-500 hover:bg-gold-50 dark:hover:bg-gold-900/10 rounded-lg transition-all"
                                                >
                                                    <Edit3 className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(dish.id)}
                                                    className="p-2 text-olive-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-all"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                                <button className="p-2 text-olive-400 hover:text-olive-900 dark:hover:text-cream-200 hover:bg-olive-50 dark:hover:bg-olive-800 rounded-lg transition-all md:hidden">
                                                    <MoreVertical className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
                {filteredDishes.length === 0 && (
                    <div className="py-20 text-center text-olive-400 italic">
                        No se encontraron platos con los criterios seleccionados.
                    </div>
                )}
            </div>

            {/* Add/Edit Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingDish ? 'Editar Plato' : 'Añadir Nuevo Plato'}
                size="lg"
            >
                <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-olive-700 dark:text-cream-200">Nombre del Plato</label>
                            <input
                                type="text"
                                value={editingDish ? editingDish.name : newDish.name}
                                onChange={(e) => editingDish ? setEditingDish({ ...editingDish, name: e.target.value }) : setNewDish({ ...newDish, name: e.target.value })}
                                className="w-full px-4 py-3 bg-olive-50 dark:bg-olive-800 border border-olive-200 dark:border-olive-700 rounded-xl focus:outline-none focus:border-gold-500 dark:text-cream-100"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-olive-700 dark:text-cream-200">Categoría</label>
                            <select
                                value={editingDish ? editingDish.category : newDish.category}
                                onChange={(e) => editingDish ? setEditingDish({ ...editingDish, category: e.target.value }) : setNewDish({ ...newDish, category: e.target.value })}
                                className="w-full px-4 py-3 bg-olive-50 dark:bg-olive-800 border border-olive-200 dark:border-olive-700 rounded-xl focus:outline-none focus:border-gold-500 dark:text-cream-100 font-bold"
                            >
                                {CATEGORIES.filter(c => c !== 'Todas').map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-olive-700 dark:text-cream-200">Precio (USD)</label>
                            <input
                                type="number"
                                step="0.01"
                                value={editingDish ? editingDish.priceUsd : newDish.priceUsd}
                                onChange={(e) => {
                                    const val = parseFloat(e.target.value);
                                    if (editingDish) {
                                        setEditingDish({ ...editingDish, priceUsd: val, price: val * 36.5 });
                                    } else {
                                        setNewDish({ ...newDish, priceUsd: val, price: val * 36.5 });
                                    }
                                }}
                                className="w-full px-4 py-3 bg-olive-50 dark:bg-olive-800 border border-olive-200 dark:border-olive-700 rounded-xl focus:outline-none focus:border-gold-500 dark:text-cream-100"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-olive-700 dark:text-cream-200">Precio (Bs)</label>
                            <input
                                type="text"
                                disabled
                                value={`Bs. ${(editingDish ? editingDish.price : newDish.price).toLocaleString('es-VE')}`}
                                className="w-full px-4 py-3 bg-olive-100 dark:bg-olive-900 border border-olive-200 dark:border-olive-800 rounded-xl text-olive-500 font-bold"
                            />
                        </div>
                        <div className="md:col-span-2 space-y-2">
                            <label className="text-sm font-bold text-olive-700 dark:text-cream-200">Descripción</label>
                            <textarea
                                rows={3}
                                value={editingDish ? editingDish.description : newDish.description}
                                onChange={(e) => editingDish ? setEditingDish({ ...editingDish, description: e.target.value }) : setNewDish({ ...newDish, description: e.target.value })}
                                className="w-full px-4 py-3 bg-olive-50 dark:bg-olive-800 border border-olive-200 dark:border-olive-700 rounded-xl focus:outline-none focus:border-gold-500 dark:text-cream-100 resize-none"
                                placeholder="Describe los ingredientes y el sabor del plato..."
                            />
                        </div>

                        {/* Image Selection */}
                        <div className="md:col-span-2 space-y-4 pt-4 border-t border-olive-100 dark:border-olive-800">
                            <div className="flex items-center gap-2 mb-2">
                                <ImageIcon className="w-5 h-5 text-gold-500" />
                                <h3 className="text-sm font-bold text-olive-900 dark:text-cream-50 uppercase tracking-widest">Imagen del Plato</h3>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6 items-start">
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-olive-400 uppercase tracking-wider">URL de la Imagen</label>
                                        <input
                                            type="text"
                                            value={editingDish ? editingDish.image : newDish.image}
                                            onChange={(e) => editingDish ? setEditingDish({ ...editingDish, image: e.target.value }) : setNewDish({ ...newDish, image: e.target.value })}
                                            className="w-full px-4 py-2 bg-olive-50 dark:bg-olive-800 border border-olive-200 dark:border-olive-700 rounded-lg text-sm focus:outline-none focus:border-gold-500"
                                            placeholder="https://ejemplo.com/imagen.jpg"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-olive-400 uppercase tracking-wider">Subir Imagen</label>
                                        <div className="relative group cursor-pointer">
                                            <input
                                                type="file"
                                                accept="image/*"
                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0];
                                                    if (file) {
                                                        const reader = new FileReader();
                                                        reader.onload = (event) => {
                                                            const result = event.target?.result as string;
                                                            if (editingDish) setEditingDish({ ...editingDish, image: result });
                                                            else setNewDish({ ...newDish, image: result });
                                                        };
                                                        reader.readAsDataURL(file);
                                                    }
                                                }}
                                            />
                                            <div className="w-full py-8 border-2 border-dashed border-olive-200 dark:border-olive-700 rounded-xl flex flex-col items-center justify-center gap-2 group-hover:border-gold-500 transition-colors">
                                                <Plus className="w-6 h-6 text-olive-400 group-hover:text-gold-500" />
                                                <span className="text-xs text-olive-500 font-medium">Seleccionar archivo local</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-olive-400 uppercase tracking-wider">Vista Previa</label>
                                    <div className="aspect-video w-full rounded-xl overflow-hidden bg-olive-100 dark:bg-olive-800 border border-olive-200 dark:border-olive-700 shadow-inner">
                                        <img
                                            src={editingDish ? editingDish.image : newDish.image}
                                            alt="Preview"
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x225?text=Imagen+No+Válida';
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-6 border-t border-olive-100 dark:border-olive-800">
                        <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
                        <Button onClick={handleSave}>Guardar Cambios</Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
