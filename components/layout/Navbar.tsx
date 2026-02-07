'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart,
  Menu,
  X,
  Phone,
  MapPin,
  ChefHat,
  User,
  Sun,
  Moon,
  ArrowRight
} from 'lucide-react';
import { useCart } from '@/lib/hooks/useCart';
import { useAuth } from '@/lib/hooks/useAuth';
import CartDrawer from '../cart/CartDrawer';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const { items } = useCart();
  const { user, profile, signOut } = useAuth();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const cartItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  };

  const navLinks = [
    { href: '/', label: 'Inicio' },
    { href: '/menu', label: 'Menú' },
    { href: '/reservations', label: 'Reservas' },
    { href: '/about', label: 'Nosotros' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
          ? 'glass shadow-olive py-3'
          : 'bg-black/20 backdrop-blur-sm py-6'
          }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <ChefHat className={`w-8 h-8 transition-colors ${isScrolled ? 'text-olive-500' : 'text-white'
                  }`} />
                <motion.div
                  className="absolute inset-0 bg-gold-500 rounded-full blur-md opacity-0 group-hover:opacity-50"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
              <div>
                <h1 className={`font-display text-2xl font-bold transition-colors ${isScrolled ? 'text-olive-500' : 'text-white'
                  }`}>
                  Oliva Garden
                </h1>
                <p className={`text-xs font-light transition-colors ${isScrolled ? 'text-olive-400' : 'text-cream-200'
                  }`}>
                  Cocina Italiana Auténtica
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={link.href}
                    className={`font-medium text-sm uppercase tracking-wider 
                    transition-all duration-300 relative group ${isScrolled
                        ? 'text-olive-700 hover:text-gold-500'
                        : 'text-white hover:text-gold-400'
                      }`}
                  >
                    {link.label}
                    <span className={`absolute bottom-0 left-0 w-0 h-0.5 
                    transition-all duration-300 group-hover:w-full ${isScrolled ? 'bg-gold-500' : 'bg-gold-400'
                      }`} />
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">

              {/* Theme Toggle */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleTheme}
                className={`hidden md:flex p-2 rounded-full transition-colors ${isScrolled
                  ? 'hover:bg-olive-100 dark:hover:bg-olive-800'
                  : 'hover:bg-white/10'
                  }`}
              >
                {isDark ? (
                  <Sun className={`w-5 h-5 ${isScrolled ? 'text-olive-500' : 'text-white'}`} />
                ) : (
                  <Moon className={`w-5 h-5 ${isScrolled ? 'text-olive-500' : 'text-white'}`} />
                )}
              </motion.button>

              {/* Phone */}
              <motion.a
                whileHover={{ scale: 1.05 }}
                href="tel:+584121234567"
                className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-full 
                transition-all duration-300 ${isScrolled
                    ? 'bg-olive-500 text-white hover:bg-olive-600'
                    : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
                  }`}
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm font-medium">+58 412-123-4567</span>
              </motion.a>

              {/* Cart */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsCartOpen(true)}
                className={`relative p-3 rounded-full transition-all duration-300 ${isScrolled
                  ? 'bg-terracotta-500 text-white hover:bg-terracotta-600 shadow-warm'
                  : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
                  }`}
              >
                <ShoppingCart className="w-5 h-5" />
                {cartItemsCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-gold-500 text-white 
                    text-xs font-bold w-5 h-5 rounded-full flex items-center 
                    justify-center shadow-gold"
                  >
                    {cartItemsCount}
                  </motion.span>
                )}
              </motion.button>

              {/* User Menu */}
              <div className="relative">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className={`hidden md:flex p-3 rounded-full transition-all duration-300 ${isScrolled
                    ? 'hover:bg-olive-100 dark:hover:bg-olive-800'
                    : 'hover:bg-white/10'
                    }`}
                >
                  <User className={`w-5 h-5 ${isScrolled ? 'text-olive-500' : 'text-white'}`} />
                </motion.button>

                <AnimatePresence>
                  {isUserMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-4 w-56 glass shadow-2xl rounded-2xl overflow-hidden py-2"
                    >
                      {user ? (
                        <>
                          <div className="px-4 py-3 border-b border-olive-100 dark:border-olive-800">
                            <p className="text-xs font-bold text-olive-400 uppercase tracking-widest">
                              {profile?.full_name || 'Usuario'}
                            </p>
                            <p className="text-xs text-olive-600 dark:text-cream-400 truncate">{user.email}</p>
                          </div>
                          <Link
                            href="/profile"
                            className="block px-4 py-3 text-sm font-medium text-olive-700 dark:text-cream-200 hover:bg-olive-50 dark:hover:bg-olive-800 transition-colors"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            Mi Perfil
                          </Link>
                          {/* If admin, show admin link */}
                          {user?.email === 'admin@olivagarden.com' && (
                            <Link
                              href="/admin"
                              className="block px-4 py-3 text-sm font-medium text-olive-700 dark:text-cream-200 hover:bg-olive-50 dark:hover:bg-olive-800 transition-colors"
                              onClick={() => setIsUserMenuOpen(false)}
                            >
                              Panel Admin
                            </Link>
                          )}
                          <button
                            onClick={() => {
                              signOut();
                              setIsUserMenuOpen(false);
                            }}
                            className="w-full text-left px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
                          >
                            Cerrar Sesión
                          </button>
                        </>
                      ) : (
                        <>
                          <Link
                            href="/login"
                            className="block px-4 py-3 text-sm font-bold text-olive-700 dark:text-cream-200 hover:bg-olive-50 dark:hover:bg-olive-800 transition-colors"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            Iniciar Sesión
                          </Link>
                          <Link
                            href="/register"
                            className="block px-4 py-3 text-sm font-bold text-gold-600 hover:bg-gold-50 dark:hover:bg-gold-900/10 transition-colors"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            Registrarse
                          </Link>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile Menu Toggle */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`lg:hidden p-2 rounded-md transition-colors ${isScrolled
                  ? 'hover:bg-olive-100 dark:hover:bg-olive-800'
                  : 'hover:bg-white/10'
                  }`}
              >
                {isMobileMenuOpen ? (
                  <X className={`w-6 h-6 ${isScrolled ? 'text-olive-500' : 'text-white'}`} />
                ) : (
                  <Menu className={`w-6 h-6 ${isScrolled ? 'text-olive-500' : 'text-white'}`} />
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />

            <motion.div
              className="absolute top-0 right-0 bottom-0 w-80 max-w-[85vw] 
              glass shadow-2xl overflow-y-auto"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-12">
                  <h2 className="font-display text-2xl text-olive-500 dark:text-gold-500">
                    Menú
                  </h2>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 hover:bg-olive-100 dark:hover:bg-olive-800 rounded-md"
                  >
                    <X className="w-6 h-6 text-olive-500" />
                  </button>
                </div>

                <nav className="space-y-6">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block text-lg font-medium text-olive-700 dark:text-cream-200 
                        hover:text-gold-500 dark:hover:text-gold-400 transition-colors"
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}

                  {/* User Actions in Mobile Menu */}
                  <div className="pt-6 border-t border-olive-100 dark:border-olive-800 space-y-4">
                    {user ? (
                      <>
                        <motion.div
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4 }}
                        >
                          <Link
                            href="/profile"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center gap-3 text-lg font-medium text-olive-700 dark:text-cream-200 hover:text-gold-500 transition-colors"
                          >
                            <User className="w-5 h-5 text-olive-500" />
                            Mi Perfil
                          </Link>
                        </motion.div>
                        {user?.email === 'admin@olivagarden.com' && (
                          <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 }}
                          >
                            <Link
                              href="/admin"
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="flex items-center gap-3 text-lg font-medium text-olive-700 dark:text-cream-200 hover:text-gold-500 transition-colors"
                            >
                              <ChefHat className="w-5 h-5 text-olive-500" />
                              Panel Admin
                            </Link>
                          </motion.div>
                        )}
                        <motion.div
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.6 }}
                        >
                          <button
                            onClick={() => {
                              signOut();
                              setIsMobileMenuOpen(false);
                            }}
                            className="flex items-center gap-3 text-lg font-bold text-red-500 hover:text-red-600 transition-colors"
                          >
                            <X className="w-5 h-5" />
                            Cerrar Sesión
                          </button>
                        </motion.div>
                      </>
                    ) : (
                      <>
                        <motion.div
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4 }}
                        >
                          <Link
                            href="/login"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center gap-3 text-lg font-bold text-olive-700 dark:text-cream-200 hover:text-gold-500 transition-colors"
                          >
                            <User className="w-5 h-5 text-olive-500" />
                            Iniciar Sesión
                          </Link>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 }}
                        >
                          <Link
                            href="/register"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center gap-3 text-lg font-bold text-gold-600 hover:text-gold-700 transition-colors"
                          >
                            <div className="w-5 h-5 bg-gold-500 rounded-full flex items-center justify-center">
                              <ArrowRight className="w-3 h-3 text-white" />
                            </div>
                            Registrarse
                          </Link>
                        </motion.div>
                      </>
                    )}
                  </div>
                </nav>

                <div className="mt-12 pt-8 border-t border-olive-200 dark:border-olive-700 space-y-4">
                  <a
                    href="tel:+584121234567"
                    className="flex items-center gap-3 text-olive-600 dark:text-cream-200 
                    hover:text-gold-500 transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                    <span>+58 412-123-4567</span>
                  </a>
                  <div className="flex items-start gap-3 text-olive-600 dark:text-cream-200">
                    <MapPin className="w-5 h-5 flex-shrink-0 mt-1" />
                    <span className="text-sm">
                      C.C. Oliva, Ciudad Ojeda<br />
                      Estado Zulia, Venezuela
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
