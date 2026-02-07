'use client';

import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';

export default function InstagramFeed() {
  // Mock Instagram posts
  const instagramPosts = [
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400',
    'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=400',
    'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400',
    'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?w=400',
    'https://images.unsplash.com/photo-1572441713132-c542fc4fe282?w=400',
    'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
  ];

  return (
    <section className="py-20 bg-olive-900 text-white overflow-hidden">
      <div className="container mx-auto px-4">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-4 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full">
            <Instagram className="w-6 h-6 text-pink-400" />
            <span className="font-semibold">@olivagarden_ojeda</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream-200 mb-4">
            Síguenos en Instagram
          </h2>
          <p className="text-cream-300 text-lg max-w-2xl mx-auto">
            Descubre nuestras últimas creaciones culinarias y momentos especiales
          </p>
        </motion.div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {instagramPosts.map((post, index) => (
            <motion.a
              key={index}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ scale: 1.05, zIndex: 10 }}
              className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
            >
              <div
                className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${post})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4">
                  <Instagram className="w-6 h-6 text-white" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <Instagram className="w-5 h-5" />
            Seguir en Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}
