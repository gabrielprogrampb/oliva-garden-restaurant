'use client';

import { motion } from 'framer-motion';
import { ChevronRight, Star } from 'lucide-react';
import Link from 'next/link';
import { MOCK_DISHES } from '@/lib/constants/menu';
import { useCart } from '@/lib/hooks/useCart';

export default function FeaturedDishes() {
  const { addItem } = useCart();
  const featuredDishes = MOCK_DISHES.filter(dish => dish.isPopular).slice(0, 4);

  return (
    <section className="section-padding bg-cream-200 dark:bg-olive-900">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Star className="w-6 h-6 text-gold-500 fill-gold-500" />
            <span className="text-gold-600 dark:text-gold-400 uppercase tracking-widest text-sm font-medium">
              Lo Más Popular
            </span>
            <Star className="w-6 h-6 text-gold-500 fill-gold-500" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-olive-900 dark:text-cream-200 mb-4">
            Nuestras Especialidades
          </h2>
          <p className="text-olive-600 dark:text-cream-300 text-lg max-w-2xl mx-auto">
            Los platos favoritos de nuestros clientes, preparados con ingredientes frescos y recetas tradicionales italianas
          </p>
        </motion.div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {featuredDishes.map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="card-elegant overflow-hidden h-full flex flex-col">
                
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url(${dish.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-gold-500 text-white text-xs font-bold rounded-full shadow-gold flex items-center gap-1">
                      <Star className="w-3 h-3" fill="currentColor" />
                      POPULAR
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-display text-xl font-bold text-olive-900 dark:text-cream-200 mb-2">
                    {dish.name}
                  </h3>
                  <p className="text-sm text-olive-600 dark:text-cream-300 mb-4 flex-1">
                    {dish.description}
                  </p>
                  
                  {/* Price & CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-olive-100 dark:border-olive-800">
                    <div>
                      <div className="text-xl font-bold text-terracotta-500">
                        ${dish.priceUsd.toFixed(2)}
                      </div>
                      <div className="text-xs text-olive-500 dark:text-olive-400">
                        Bs {dish.price.toLocaleString('es-VE')}
                      </div>
                    </div>
                    <button
                      onClick={() => addItem({
                        id: dish.id,
                        name: dish.name,
                        price: dish.price,
                        priceUsd: dish.priceUsd,
                        image: dish.image,
                        quantity: 1,
                      })}
                      className="px-4 py-2 bg-terracotta-500 text-white rounded-lg hover:bg-terracotta-600 transition-colors text-sm font-semibold"
                    >
                      Agregar
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Link href="/menu">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-olive-500 text-cream-200 rounded-full font-semibold text-lg hover:bg-olive-600 transition-all duration-300 shadow-olive hover:shadow-olive-lg"
            >
              Ver Menú Completo
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
