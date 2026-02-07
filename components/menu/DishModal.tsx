'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Heart, Flame, AlertTriangle } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';

interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  priceUsd: number;
  category: string;
  image: string;
  isAvailable: boolean;
  isNew?: boolean;
  isPopular?: boolean;
  isSpicy?: boolean;
  ingredients?: string[];
  allergens?: string[];
  calories?: number;
  preparationTime?: number;
}

interface DishModalProps {
  dish: Dish | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (dish: Dish, quantity: number, notes?: string) => void;
}

export default function DishModal({ dish, isOpen, onClose, onAddToCart }: DishModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  if (!dish) return null;

  const handleAddToCart = () => {
    onAddToCart(dish, quantity, notes);
    setQuantity(1);
    setNotes('');
    onClose();
  };

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => Math.max(1, prev - 1));

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="w-full max-w-4xl max-h-[90vh] bg-white dark:bg-olive-900 
              rounded-2xl shadow-2xl overflow-hidden pointer-events-auto"
            >
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 p-2 bg-white/90 dark:bg-olive-800/90 
                backdrop-blur-sm rounded-full hover:bg-white dark:hover:bg-olive-800 
                transition-colors shadow-lg"
              >
                <X className="w-6 h-6 text-olive-900 dark:text-cream-200" />
              </button>

              <div className="grid md:grid-cols-2 max-h-[90vh] overflow-y-auto">
                
                {/* Image Section */}
                <div className="relative h-64 md:h-auto">
                  <div 
                    className="w-full h-full bg-gradient-to-br from-olive-400 to-terracotta-400"
                    style={{
                      backgroundImage: `url(${dish.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {dish.isNew && (
                      <span className="px-3 py-1 bg-terracotta-500 text-white text-xs 
                      font-bold rounded-full shadow-warm">
                        NUEVO
                      </span>
                    )}
                    {dish.isPopular && (
                      <span className="px-3 py-1 bg-gold-500 text-white text-xs 
                      font-bold rounded-full shadow-gold">
                        POPULAR
                      </span>
                    )}
                  </div>

                  {/* Additional Info */}
                  <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                    {dish.calories && (
                      <div className="px-3 py-1.5 bg-white/90 dark:bg-olive-900/90 
                      backdrop-blur-sm rounded-lg text-xs font-medium">
                        🔥 {dish.calories} cal
                      </div>
                    )}
                    {dish.preparationTime && (
                      <div className="px-3 py-1.5 bg-white/90 dark:bg-olive-900/90 
                      backdrop-blur-sm rounded-lg text-xs font-medium">
                        ⏱️ {dish.preparationTime} min
                      </div>
                    )}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8 flex flex-col">
                  
                  {/* Title */}
                  <div className="mb-6">
                    <div className="flex items-start justify-between mb-2">
                      <h2 className="font-display text-3xl font-bold text-olive-900 
                      dark:text-cream-200">
                        {dish.name}
                      </h2>
                      {dish.isSpicy && (
                        <Flame className="w-6 h-6 text-red-500 flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-sm text-olive-500 dark:text-olive-400 uppercase 
                    tracking-wide">
                      {dish.category}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-olive-700 dark:text-cream-300 mb-6 leading-relaxed">
                    {dish.description}
                  </p>

                  {/* Ingredients */}
                  {dish.ingredients && dish.ingredients.length > 0 && (
                    <div className="mb-6">
                      <h3 className="font-semibold text-olive-900 dark:text-cream-200 mb-2">
                        Ingredientes:
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {dish.ingredients.map((ingredient, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-olive-50 dark:bg-olive-800 
                            text-olive-700 dark:text-cream-200 text-sm rounded-full"
                          >
                            {ingredient}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Allergens Warning */}
                  {dish.allergens && dish.allergens.length > 0 && (
                    <div className="mb-6 p-3 bg-yellow-50 dark:bg-yellow-900/20 
                    border border-yellow-200 dark:border-yellow-800 rounded-lg">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 
                        flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-yellow-900 dark:text-yellow-200 mb-1">
                            Alérgenos:
                          </h4>
                          <p className="text-sm text-yellow-800 dark:text-yellow-300">
                            {dish.allergens.join(', ')}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Special Notes */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-olive-700 
                    dark:text-cream-200 mb-2">
                      Notas especiales (opcional):
                    </label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ej: Sin cebolla, poco picante..."
                      className="w-full px-4 py-3 bg-white dark:bg-olive-800 
                      border-2 border-olive-200 dark:border-olive-700 rounded-lg 
                      focus:outline-none focus:border-gold-500 transition-colors 
                      resize-none"
                      rows={3}
                    />
                  </div>

                  {/* Quantity & Price */}
                  <div className="mt-auto">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <div className="text-3xl font-bold text-terracotta-500">
                          ${(dish.priceUsd * quantity).toFixed(2)}
                        </div>
                        <div className="text-sm text-olive-600 dark:text-olive-400">
                          Bs {(dish.price * quantity).toLocaleString('es-VE')}
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={decrementQuantity}
                          className="p-2 bg-olive-100 dark:bg-olive-800 rounded-lg 
                          hover:bg-olive-200 dark:hover:bg-olive-700 transition-colors"
                        >
                          <Minus className="w-5 h-5 text-olive-700 dark:text-cream-200" />
                        </button>
                        <span className="text-2xl font-bold text-olive-900 dark:text-cream-200 
                        min-w-[3rem] text-center">
                          {quantity}
                        </span>
                        <button
                          onClick={incrementQuantity}
                          className="p-2 bg-olive-100 dark:bg-olive-800 rounded-lg 
                          hover:bg-olive-200 dark:hover:bg-olive-700 transition-colors"
                        >
                          <Plus className="w-5 h-5 text-olive-700 dark:text-cream-200" />
                        </button>
                      </div>
                    </div>

                    {/* Add to Cart Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleAddToCart}
                      disabled={!dish.isAvailable}
                      className={`w-full py-4 rounded-xl font-semibold text-lg 
                      transition-all duration-300 flex items-center justify-center gap-2 ${
                        dish.isAvailable
                          ? 'bg-terracotta-500 text-white hover:bg-terracotta-600 shadow-warm'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      <Plus className="w-5 h-5" />
                      {dish.isAvailable ? 'Agregar al Carrito' : 'No Disponible'}
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
