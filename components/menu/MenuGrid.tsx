'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DishCard from './DishCard';
import DishModal from './DishModal';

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

interface MenuGridProps {
  dishes: Dish[];
}

export default function MenuGrid({ dishes }: MenuGridProps) {
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const toggleFavorite = (dishId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(dishId)) {
        newFavorites.delete(dishId);
      } else {
        newFavorites.add(dishId);
      }
      return newFavorites;
    });
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {dishes.map((dish) => (
            <DishCard
              key={dish.id}
              dish={dish}
              onViewDetails={setSelectedDish}
              isFavorite={favorites.has(dish.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </AnimatePresence>
      </div>

      <DishModal
        dish={selectedDish}
        isOpen={selectedDish !== null}
        onClose={() => setSelectedDish(null)}
        onAddToCart={() => { }} // Lógica manejada por el hook de carrito
      />
    </>
  );
}
