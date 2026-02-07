'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { useCart } from '@/lib/hooks/useCart';
import { formatWhatsAppMessage } from '@/lib/utils/whatsapp';

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const { items, total, totalUsd } = useCart();

  const phoneNumber = '584121234567'; // Número de WhatsApp del restaurante

  const sendOrderToWhatsApp = () => {
    const message = formatWhatsAppMessage({
      items,
      total,
      totalUsd,
    });

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const sendQuickMessage = (messageType: string) => {
    let message = '';

    switch (messageType) {
      case 'reservation':
        message = 'Hola! Me gustaría hacer una reserva en Oliva Garden. ¿Tienen disponibilidad?';
        break;
      case 'menu':
        message = 'Hola! Quisiera conocer más sobre su menú y especialidades del día.';
        break;
      case 'delivery':
        message = 'Hola! Quisiera saber sobre su servicio de delivery en Ciudad Ojeda.';
        break;
      case 'general':
        message = 'Hola! Tengo una consulta sobre Oliva Garden.';
        break;
    }

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    setIsOpen(false);
  };

  const quickActions = [
    { id: 'reservation', label: 'Reservar Mesa', emoji: '📅' },
    { id: 'menu', label: 'Consultar Menú', emoji: '🍝' },
    { id: 'delivery', label: 'Delivery', emoji: '🛵' },
    { id: 'general', label: 'Otra Consulta', emoji: '💬' },
  ];

  return (
    <>
      {/* Main WhatsApp Button */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 1, duration: 0.5, type: 'spring' }}
        className="fixed bottom-6 right-6 z-50"
      >
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="relative p-4 bg-green-500 text-white rounded-full shadow-2xl 
          hover:bg-green-600 transition-colors group"
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
              >
                <X className="w-7 h-7" />
              </motion.div>
            ) : (
              <motion.div
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
              >
                <MessageCircle className="w-7 h-7" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Pulse animation */}
          {!isOpen && (
            <>
              <motion.div
                className="absolute inset-0 bg-green-500 rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [0.7, 0, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div
                className="absolute inset-0 bg-green-500 rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [0.7, 0, 0.7] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              />
            </>
          )}

          {/* Badge for cart items */}
          {items.length > 0 && !isOpen && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 bg-terracotta-500 text-white 
              text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center 
              shadow-warm border-2 border-white"
            >
              {items.length}
            </motion.div>
          )}
        </motion.button>
      </motion.div>

      {/* Quick Actions Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 w-72"
          >
            <div className="glass rounded-2xl shadow-2xl overflow-hidden border 
            border-olive-200 dark:border-olive-700">

              {/* Header */}
              <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-full">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Oliva Garden</h3>
                    <p className="text-xs text-green-100">
                      Típicamente responde en minutos
                    </p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 space-y-3">

                {/* Send Current Cart */}
                {items.length > 0 && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={sendOrderToWhatsApp}
                    className="w-full p-4 bg-terracotta-500 text-white rounded-xl 
                    font-semibold hover:bg-terracotta-600 transition-colors 
                    shadow-warm text-left"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm mb-1">Enviar mi pedido</div>
                        <div className="text-xs text-terracotta-100">
                          {items.length} {items.length === 1 ? 'producto' : 'productos'}
                          - ${totalUsd.toFixed(2)}
                        </div>
                      </div>
                      <div className="text-2xl">🛍️</div>
                    </div>
                  </motion.button>
                )}

                {/* Quick Actions */}
                <div className="space-y-2">
                  <p className="text-xs text-olive-600 dark:text-cream-300 font-medium px-2">
                    O envía un mensaje rápido:
                  </p>

                  {quickActions.map((action, index) => (
                    <motion.button
                      key={action.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ x: 4 }}
                      onClick={() => sendQuickMessage(action.id)}
                      className="w-full p-3 bg-white dark:bg-olive-900 
                      hover:bg-olive-50 dark:hover:bg-olive-800 rounded-lg 
                      transition-colors text-left border border-olive-100 
                      dark:border-olive-800 group"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{action.emoji}</span>
                        <span className="text-sm font-medium text-olive-900 
                        dark:text-cream-200 group-hover:text-green-600 
                        dark:group-hover:text-green-400 transition-colors">
                          {action.label}
                        </span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="px-4 pb-4 pt-2 border-t border-olive-100 dark:border-olive-800">
                <p className="text-xs text-center text-olive-500 dark:text-olive-400">
                  Powered by WhatsApp Business
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
