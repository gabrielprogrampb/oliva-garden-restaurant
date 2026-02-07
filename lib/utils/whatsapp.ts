import { CartItem } from '@/lib/hooks/useCart';

interface WhatsAppMessageParams {
  items: CartItem[];
  total: number;
  totalUsd: number;
  deliveryType?: 'delivery' | 'pickup';
  deliveryAddress?: string;
  customerName?: string;
  customerPhone?: string;
  notes?: string;
}

export function formatWhatsAppMessage(params: WhatsAppMessageParams): string {
  const {
    items,
    total,
    totalUsd,
    deliveryType,
    deliveryAddress,
    customerName,
    customerPhone,
    notes,
  } = params;

  let message = '🍝 *NUEVO PEDIDO - OLIVA GARDEN* 🍝\n\n';

  // Customer info
  if (customerName) {
    message += `👤 *Cliente:* ${customerName}\n`;
  }
  if (customerPhone) {
    message += `📱 *Teléfono:* ${customerPhone}\n`;
  }

  // Delivery type
  if (deliveryType) {
    message += `\n🛵 *Tipo de entrega:* ${
      deliveryType === 'delivery' ? 'Delivery' : 'Recoger en local'
    }\n`;
  }

  if (deliveryAddress) {
    message += `📍 *Dirección:* ${deliveryAddress}\n`;
  }

  // Items
  message += '\n📋 *PEDIDO:*\n';
  message += '━━━━━━━━━━━━━━━━━\n';

  items.forEach((item, index) => {
    message += `\n${index + 1}. *${item.name}*\n`;
    message += `   Cantidad: ${item.quantity}\n`;
    message += `   Precio: $${item.priceUsd.toFixed(2)} (Bs ${item.price.toLocaleString('es-VE')})\n`;
    
    if (item.notes) {
      message += `   📝 Nota: _${item.notes}_\n`;
    }
    
    const subtotal = item.quantity * item.price;
    const subtotalUsd = item.quantity * item.priceUsd;
    message += `   Subtotal: $${subtotalUsd.toFixed(2)} (Bs ${subtotal.toLocaleString('es-VE')})\n`;
  });

  // Total
  message += '\n━━━━━━━━━━━━━━━━━\n';
  message += `💰 *TOTAL:*\n`;
  message += `   USD: $${totalUsd.toFixed(2)}\n`;
  message += `   VES: Bs ${total.toLocaleString('es-VE', { minimumFractionDigits: 2 })}\n`;

  // Additional notes
  if (notes) {
    message += `\n📝 *Notas adicionales:*\n${notes}\n`;
  }

  message += '\n━━━━━━━━━━━━━━━━━\n';
  message += '✅ _Por favor, confirma este pedido para proceder con la preparación._\n';
  message += '\n🙏 ¡Gracias por preferirnos!';

  return message;
}

// Quick message templates
export const whatsappTemplates = {
  reservation: (name: string, people: number, date: string, time: string) => {
    return `🍽️ *RESERVA - OLIVA GARDEN*\n\n` +
           `👤 Nombre: ${name}\n` +
           `👥 Personas: ${people}\n` +
           `📅 Fecha: ${date}\n` +
           `🕐 Hora: ${time}\n\n` +
           `¿Pueden confirmar la disponibilidad?`;
  },

  menuInquiry: () => {
    return `👋 Hola! Me gustaría conocer más sobre su menú y las especialidades del día.`;
  },

  deliveryInquiry: (zone: string) => {
    return `🛵 Hola! Quisiera saber si tienen servicio de delivery en ${zone} ` +
           `y cuál es el costo del envío.`;
  },

  customOrder: (details: string) => {
    return `🍝 Hola! Tengo un pedido especial:\n\n${details}\n\n` +
           `¿Es posible prepararlo?`;
  },

  feedback: (rating: number, comment: string) => {
    const stars = '⭐'.repeat(rating);
    return `📝 *FEEDBACK - OLIVA GARDEN*\n\n` +
           `Calificación: ${stars} (${rating}/5)\n\n` +
           `Comentario: ${comment}\n\n` +
           `¡Gracias por su servicio!`;
  },
};

// Helper to create WhatsApp URL
export function createWhatsAppURL(phoneNumber: string, message: string): string {
  // Remove any non-numeric characters from phone number
  const cleanPhone = phoneNumber.replace(/\D/g, '');
  
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

// Helper to check if WhatsApp is available
export function isWhatsAppAvailable(): boolean {
  return typeof window !== 'undefined' && 
         /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}
