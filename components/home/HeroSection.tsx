'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ChevronDown, Play, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const { scrollY } = useScroll();

  // Parallax effects
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 1.1]);

  const smoothY = useSpring(y, { stiffness: 100, damping: 30 });

  // Carousel images (en producción, estas serían URLs reales de alta calidad)
  const heroImages = [
    'https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=1600&q=80', // Pasta
    'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=1600&q=80', // Pizza
    'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=1600&q=80', // Gourmet dish
    'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=1600&q=80', // Tiramisu
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth',
    });
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden bg-olive-900 flex flex-col"
    >
      {/* Background Video/Carousel */}
      <motion.div
        style={{ y: smoothY, scale }}
        className="absolute inset-0"
      >
        {/* Opción 1: Video de fondo (comentado, activar si tienes video) */}
        {/* <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/hero-background.mp4" type="video/mp4" />
        </video> */}

        {/* Opción 2: Carrusel de imágenes */}
        <div className="relative w-full h-full">
          {heroImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{
                opacity: currentSlide === index ? 1 : 0,
                scale: currentSlide === index ? 1 : 1.1,
              }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className="absolute inset-0"
            >
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: `url(${image})`,
                  // Fallback mientras se cargan las imágenes reales
                  backgroundColor: index % 2 === 0 ? '#3D4F3D' : '#D4816E',
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

        {/* Noise Texture */}
        <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 pt-32 pb-16 md:py-20"
      >
        <div className="max-w-5xl mx-auto">

          {/* Decorative element */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 flex justify-center"
          >
            <Sparkles className="w-12 h-12 text-gold-400 animate-pulse" />
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gold-400 text-sm md:text-base uppercase tracking-widest 
            font-medium mb-4"
          >
            Bienvenido a
          </motion.p>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold 
            text-white mb-6 leading-tight"
          >
            Oliva Garden
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-cream-200 text-base md:text-xl lg:text-2xl max-w-3xl mx-auto 
            mb-8 md:mb-12 font-light leading-relaxed px-4"
          >
            Auténtica cocina italiana en el corazón de Ciudad Ojeda.
            <br className="hidden md:block" />
            Donde la tradición mediterránea encuentra la calidez zuliana.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/menu">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-10 py-5 bg-terracotta-500 text-white 
                rounded-full font-semibold text-lg overflow-hidden shadow-warm-lg
                transition-all duration-300"
              >
                <span className="relative z-10">Ver Menú</span>
                <motion.div
                  className="absolute inset-0 bg-terracotta-600"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </Link>

            <Link href="/reservations">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group px-10 py-5 bg-transparent border-2 border-white 
                text-white rounded-full font-semibold text-lg backdrop-blur-sm
                hover:bg-white hover:text-olive-900 transition-all duration-300"
              >
                Reservar Mesa
              </motion.button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="mt-8 md:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto"
          >
            {[
              { number: '25+', label: 'Años de Experiencia' },
              { number: '200+', label: 'Recetas Auténticas' },
              { number: '15K+', label: 'Clientes Felices' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 + index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-display font-bold text-gold-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-xs md:text-sm text-cream-200 uppercase tracking-wide">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Carousel Indicators (In-flow) */}
          <div className="mt-8 md:mt-12 flex justify-center gap-2">
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${currentSlide === index
                  ? 'w-12 bg-gold-400'
                  : 'w-6 bg-white/40 hover:bg-white/60'
                  }`}
              />
            ))}
          </div>

          {/* Scroll Indicator (In-flow) */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 10, 0] }}
            transition={{
              opacity: { delay: 1.5 },
              y: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
            }}
            onClick={scrollToContent}
            className="mt-8 md:mt-12 mx-auto flex flex-col items-center gap-2 group cursor-pointer"
          >
            <span className="text-white text-sm uppercase tracking-wider opacity-80 
            group-hover:opacity-100 transition-opacity">
              Descubre Más
            </span>
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="p-3 rounded-full bg-white/10 backdrop-blur-sm
              group-hover:bg-white/20 transition-all duration-300"
            >
              <ChevronDown className="w-6 h-6 text-white" />
            </motion.div>
          </motion.button>
        </div>
      </motion.div>


      {/* Floating Decorative Elements */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-gold-400 rounded-full opacity-30"
          style={{
            top: `${Math.random() * 80 + 10}%`,
            left: `${Math.random() * 80 + 10}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </section>
  );
}
