'use client';

import { useState, useEffect, Suspense } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import MenuFilters from '@/components/menu/MenuFilters';
import MenuGrid from '@/components/menu/MenuGrid';
import { MOCK_DISHES, CATEGORIES } from '@/lib/constants/menu';

function MenuContent() {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [searchQuery, setSearchQuery] = useState('');

  // Sincronizar con el parámetro de la URL (ej: /menu?category=pastas)
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      // Intentar encontrar la categoría ignorando mayúsculas/minúsculas
      const matchedCategory = CATEGORIES.find(
        (c) => c.toLowerCase() === categoryParam.toLowerCase()
      );
      if (matchedCategory) {
        setSelectedCategory(matchedCategory);
      }
    } else {
      setSelectedCategory('Todas');
    }
  }, [searchParams]);

  const filteredDishes = MOCK_DISHES.filter((dish) => {
    const matchesCategory = selectedCategory === 'Todas' || dish.category === selectedCategory;
    const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dish.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="container mx-auto px-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <span className="text-terracotta-500 dark:text-terracotta-400 uppercase tracking-[0.3em] text-xs font-bold mb-4 block">
          Experiencia Italiana
        </span>
        <h1 className="font-display text-5xl md:text-7xl font-bold text-olive-900 dark:text-cream-200 mb-6">
          Nuestro Menú
        </h1>
        <div className="w-24 h-1 bg-gold-500 mx-auto rounded-full mb-8" />
        <p className="text-olive-600 dark:text-cream-300 text-lg max-w-2xl mx-auto italic font-medium">
          &quot;Donde cada plato cuenta una historia de tradición y pasión por la cocina artesanal&quot;
        </p>
      </motion.div>

      {/* Filters */}
      <MenuFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* Results Info */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-olive-100 dark:border-olive-800">
        <p className="text-sm font-bold uppercase tracking-widest text-olive-500">
          Explorando: <span className="text-olive-900 dark:text-cream-200">{selectedCategory}</span>
        </p>
        <p className="text-xs font-medium text-olive-400">
          {filteredDishes.length} {filteredDishes.length === 1 ? 'resultado' : 'resultados'}
        </p>
      </div>

      {/* Menu Grid */}
      <MenuGrid dishes={filteredDishes} />

      {/* No Results */}
      {filteredDishes.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-20 bg-white/50 dark:bg-olive-800/20 rounded-3xl border-2 border-dashed border-olive-200 dark:border-olive-700"
        >
          <div className="text-6xl mb-6">🔍</div>
          <h3 className="font-display text-3xl font-bold text-olive-900 dark:text-cream-200 mb-4">
            Sin resultados para tu búsqueda
          </h3>
          <p className="text-olive-600 dark:text-cream-300 mb-8 max-w-md mx-auto">
            No pudimos encontrar nada que coincida con &quot;{searchQuery}&quot;.
            Intenta con términos más generales o explora nuestras categorías.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('Todas');
            }}
            className="px-8 py-4 bg-olive-500 text-white rounded-xl font-bold hover:bg-olive-600 transition-all shadow-olive"
          >
            Restablecer Filtros
          </button>
        </motion.div>
      )}
    </div>
  );
}

export default function MenuPage() {
  return (
    <main className="min-h-screen pt-32 pb-20 bg-cream-200 dark:bg-olive-900">
      <Suspense fallback={
        <div className="container mx-auto px-4 py-20 text-center text-olive-500 font-bold uppercase tracking-widest animate-pulse">
          Cargando Menú...
        </div>
      }>
        <MenuContent />
      </Suspense>
    </main>
  );
}
