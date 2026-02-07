'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  ChefHat
} from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { label: 'Nosotros', href: '/about' },
      { label: 'Nuestro Chef', href: '/chef' },
      { label: 'Trabaja con Nosotros', href: '/careers' },
      { label: 'Prensa', href: '/press' },
    ],
    menu: [
      { label: 'Ver Menú', href: '/menu' },
      { label: 'Entradas', href: '/menu?category=entradas' },
      { label: 'Pastas', href: '/menu?category=pastas' },
      { label: 'Pizzas', href: '/menu?category=pizzas' },
    ],
    services: [
      { label: 'Delivery', href: '/delivery' },
      { label: 'Reservas', href: '/reservations' },
      { label: 'Eventos Privados', href: '/events' },
      { label: 'Catering', href: '/catering' },
    ],
    legal: [
      { label: 'Términos y Condiciones', href: '/terms' },
      { label: 'Política de Privacidad', href: '/privacy' },
      { label: 'Política de Cookies', href: '/cookies' },
      { label: 'Política de Devolución', href: '/refund' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  ];

  return (
    <footer className="bg-olive-900 text-cream-200">

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">

          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-6 group">
              <div className="p-2 bg-gold-500 rounded-lg group-hover:bg-gold-600 transition-colors">
                <ChefHat className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-cream-200">
                  Oliva Garden
                </h3>
                <p className="text-sm text-cream-300">Cocina Italiana Auténtica</p>
              </div>
            </Link>

            <p className="text-cream-300 mb-6 leading-relaxed">
              Desde 1998, trayendo la auténtica tradición culinaria italiana al corazón de Ciudad Ojeda. Cada plato es una celebración de sabores mediterráneos con el toque cálido zuliano.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-cream-300">
                <MapPin className="w-5 h-5 text-gold-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-cream-200">Dirección</p>
                  <p className="text-sm">C.C. Oliva, Av. Intercomunal<br />Ciudad Ojeda, Estado Zulia</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-cream-300">
                <Phone className="w-5 h-5 text-gold-400 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-cream-200">Teléfono</p>
                  <a href="tel:+584121234567" className="text-sm hover:text-gold-400 transition-colors">
                    +58 412-123-4567
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-cream-300">
                <Mail className="w-5 h-5 text-gold-400 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-cream-200">Email</p>
                  <a href="mailto:info@olivagarden.com" className="text-sm hover:text-gold-400 transition-colors">
                    info@olivagarden.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-cream-300">
                <Clock className="w-5 h-5 text-gold-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-cream-200">Horario</p>
                  <p className="text-sm">Lun - Jue: 11:00 AM - 11:00 PM</p>
                  <p className="text-sm">Vie - Sáb: 11:00 AM - 12:00 AM</p>
                  <p className="text-sm">Domingo: 12:00 PM - 10:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-display text-lg font-bold text-cream-200 mb-4">
              Compañía
            </h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream-300 hover:text-gold-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-bold text-cream-200 mb-4">
              Menú
            </h4>
            <ul className="space-y-2">
              {footerLinks.menu.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream-300 hover:text-gold-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-bold text-cream-200 mb-4">
              Servicios
            </h4>
            <ul className="space-y-2 mb-6">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream-300 hover:text-gold-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social Links */}
            <div>
              <h4 className="font-display text-lg font-bold text-cream-200 mb-4">
                Síguenos
              </h4>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 bg-olive-800 hover:bg-gold-500 rounded-lg transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-olive-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-cream-300">
            <p>
              © {currentYear} Oliva Garden. Todos los derechos reservados.
            </p>
            <div className="flex gap-6">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="hover:text-gold-400 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
