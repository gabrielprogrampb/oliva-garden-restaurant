'use client';

import { motion } from 'framer-motion';
import { Award, Heart, Users } from 'lucide-react';

export default function ChefSection() {
  return (
    <section className="section-padding bg-white dark:bg-olive-800 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800)',
                  backgroundColor: '#3D4F3D'
                }}
              />
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold-500 rounded-full blur-3xl opacity-30" />
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-terracotta-500 rounded-full blur-3xl opacity-30" />
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-terracotta-500 dark:text-terracotta-400 uppercase tracking-widest text-sm font-medium mb-4 block">
              Nuestra Historia
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-olive-900 dark:text-cream-200 mb-6">
              Tradición Italiana en el Corazón de Ciudad Ojeda
            </h2>
            <div className="space-y-4 text-olive-700 dark:text-cream-300 text-lg leading-relaxed mb-8">
              <p>
                Desde 1998, Oliva Garden ha sido el hogar de la auténtica cocina italiana en el Zulia. Nuestro chef ejecutivo, Giuseppe Martino, trae consigo 25 años de experiencia culinaria directamente desde Nápoles.
              </p>
              <p>
                Cada plato es preparado con ingredientes importados de Italia y productos frescos locales, creando una fusión única que celebra lo mejor de ambos mundos.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              {[
                { icon: Award, number: '25+', label: 'Años de Experiencia' },
                { icon: Heart, number: '15K+', label: 'Clientes Satisfechos' },
                { icon: Users, number: '200+', label: 'Recetas Auténticas' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="inline-flex p-3 bg-terracotta-100 dark:bg-terracotta-900/30 rounded-full mb-3">
                    <stat.icon className="w-6 h-6 text-terracotta-600 dark:text-terracotta-400" />
                  </div>
                  <div className="text-3xl font-display font-bold text-olive-900 dark:text-gold-400 mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-olive-600 dark:text-cream-300">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Signature */}
            <div className="border-l-4 border-gold-500 pl-6 py-4 bg-gold-50 dark:bg-gold-900/20 rounded-r-lg">
              <p className="text-olive-700 dark:text-cream-300 italic mb-2">
                &quot;La cocina es amor hecho visible. Cada plato cuenta una historia.&quot;
              </p>
              <p className="font-semibold text-olive-900 dark:text-cream-200">
                — Chef Giuseppe Martino
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
