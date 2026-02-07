# 🍝 Oliva Garden Restaurant - Full Stack Website

Un sitio web completo y profesional para un restaurante italiano con funcionalidades de e-commerce, sistema de pagos multi-moneda (incluyendo Pago Móvil venezolano), dashboard administrativo y mucho más.

## ✨ Características Principales

### 🎨 Diseño & UX
- **Diseño elegante**: Fusión de estética italiana con calidez venezolana
- **Animaciones premium**: Parallax cinematográfico, fade-up, slide-in con Framer Motion
- **Responsive**: Totalmente adaptable a móviles, tablets y desktop
- **Dark Mode**: Modo oscuro/claro automático
- **Selector de idioma**: Español e Inglés

### 🛒 E-commerce
- **Menú dinámico**: Grid con filtros por categoría
- **Carrito flotante**: Con estado persistente (Zustand)
- **Sistema de favoritos**: Marca tus platos preferidos
- **Badges especiales**: Nuevo, Popular, Picante

### 💳 Pagos Multi-moneda
- **Stripe**: Tarjetas de crédito/débito internacionales
- **PayPal**: Pago rápido con cuenta PayPal
- **Pago Móvil**: Sistema personalizado para Venezuela
  - Formulario con datos del restaurante
  - Copia rápida de información
  - Upload de comprobante
  - Validación de referencia
- **WhatsApp**: Envío de pedido completo por WhatsApp

### 📊 Panel Administrativo
- **Dashboard con analíticas**: Ventas, pedidos, clientes
- **Gráficos visuales**: Recharts con métricas en tiempo real
- **Gestión de menú**: CRUD completo de platos
- **Gestión de pedidos**: Estados, notificaciones
- **Control de tasa de cambio**: Actualización manual o automática

### 🌟 Funcionalidades Extras
- **Sistema de reservas**: Formulario elegante con confirmación
- **Feed de Instagram**: Galería en tiempo real (API)
- **Newsletter**: Integración con servicios de email marketing
- **Google Maps**: Ubicación del restaurante
- **WhatsApp flotante**: Botón con menú de acciones rápidas
- **Sistema de fidelización**: Puntos por compra

## 🚀 Stack Tecnológico

- **Framework**: Next.js 14 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS + CSS personalizado
- **Animaciones**: Framer Motion
- **Estado global**: Zustand
- **Base de datos**: Supabase (PostgreSQL)
- **Pagos**: Stripe + PayPal
- **Formularios**: React Hook Form + Zod
- **Gráficos**: Recharts
- **Iconos**: Lucide React

## 📦 Instalación

### Prerrequisitos

- Node.js 18+ 
- npm o yarn
- Cuenta de Supabase
- Cuenta de Stripe (opcional)
- Cuenta de PayPal (opcional)

### 1. Clonar e instalar dependencias

```bash
npm install
# o
yarn install
```

### 2. Configurar variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=tu_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=tu_stripe_public_key
STRIPE_SECRET_KEY=tu_stripe_secret_key
STRIPE_WEBHOOK_SECRET=tu_webhook_secret

# PayPal
NEXT_PUBLIC_PAYPAL_CLIENT_ID=tu_paypal_client_id
PAYPAL_CLIENT_SECRET=tu_paypal_secret

# WhatsApp
NEXT_PUBLIC_WHATSAPP_NUMBER=584121234567

# Restaurant Info
NEXT_PUBLIC_RESTAURANT_EMAIL=info@olivagarden.com
NEXT_PUBLIC_RESTAURANT_PHONE=+58 412-123-4567

# Exchange Rate API (opcional)
EXCHANGE_RATE_API_KEY=tu_api_key
```

### 3. Configurar Base de Datos

#### Opción A: Supabase (Recomendado)

1. Crea un proyecto en [Supabase](https://supabase.com)
2. Ve a SQL Editor
3. Ejecuta el script de migración: `supabase/migrations/001_initial_schema.sql`
4. (Opcional) Ejecuta el script de seed: `supabase/seed.sql`

#### Opción B: Firebase

Si prefieres Firebase, necesitarás:
1. Crear proyecto en Firebase Console
2. Habilitar Firestore
3. Adaptar los modelos de datos

### 4. Ejecutar en desarrollo

```bash
npm run dev
# o
yarn dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🏗️ Estructura del Proyecto

```
oliva-garden-restaurant/
├── app/                          # Next.js App Router
│   ├── (routes)/                 # Rutas públicas
│   │   ├── page.tsx             # Home
│   │   ├── menu/                # Menú
│   │   ├── cart/                # Carrito
│   │   ├── checkout/            # Checkout
│   │   └── reservations/        # Reservas
│   ├── admin/                    # Panel admin
│   ├── api/                      # API Routes
│   └── layout.tsx               # Layout principal
├── components/                   # Componentes React
│   ├── layout/                  # Navbar, Footer
│   ├── home/                    # Hero, Featured
│   ├── menu/                    # MenuGrid, Filters
│   ├── checkout/                # Payment Gateway
│   ├── admin/                   # Dashboard, Analytics
│   ├── ui/                      # Componentes base
│   └── shared/                  # WhatsApp, Theme
├── lib/                         # Lógica de negocio
│   ├── hooks/                   # Custom hooks
│   ├── utils/                   # Utilidades
│   ├── supabase/                # Cliente Supabase
│   └── stripe/                  # Cliente Stripe
├── public/                      # Archivos estáticos
│   ├── images/                  # Imágenes
│   └── videos/                  # Videos
└── supabase/                    # Configuración DB
    ├── migrations/              # Migraciones SQL
    └── seed.sql                # Datos de prueba
```

## 🎨 Personalización

### Colores

Edita `tailwind.config.ts` para cambiar la paleta:

```typescript
colors: {
  olive: { ... },      // Verde oliva
  terracotta: { ... }, // Terracota
  cream: { ... },      // Crema
  gold: { ... },       // Dorado
}
```

### Tipografías

En `app/globals.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=TU_FUENTE');
```

### Contenido

- **Menú**: Edita en `lib/constants/menu.ts` o desde el admin
- **Imágenes**: Coloca en `public/images/`
- **Textos**: Busca y reemplaza "Oliva Garden" en el proyecto

## 🚀 Despliegue

### Vercel (Recomendado)

1. Conecta tu repositorio en [Vercel](https://vercel.com)
2. Configura las variables de entorno
3. Deploy automático en cada push

```bash
npm i -g vercel
vercel
```

### Netlify

```bash
npm run build
netlify deploy --prod
```

### VPS (Digital Ocean, AWS, etc.)

```bash
npm run build
npm start
```

Considera usar PM2 para producción:

```bash
pm2 start npm --name "oliva-garden" -- start
```

## 📱 Configuración Adicional

### 1. Stripe Webhooks

En el dashboard de Stripe:
1. Ve a Developers > Webhooks
2. Agrega endpoint: `https://tudominio.com/api/payments/stripe`
3. Selecciona eventos: `payment_intent.succeeded`, `payment_intent.payment_failed`

### 2. WhatsApp Business

1. Obtén tu número de WhatsApp Business
2. Actualiza `NEXT_PUBLIC_WHATSAPP_NUMBER` en `.env.local`

### 3. Google Maps

Para el mapa del restaurante:

```typescript
// En el componente de ubicación
<iframe
  src="https://www.google.com/maps/embed?pb=!1m18!..."
  ...
/>
```

## 🔒 Seguridad

- **Variables sensibles**: Nunca commitees `.env.local`
- **API Keys**: Usa variables de entorno
- **RLS**: Configura Row Level Security en Supabase
- **Admin Auth**: Implementa autenticación robusta
- **Rate Limiting**: Añade en production (Vercel tiene built-in)

## 🐛 Troubleshooting

### Error: Supabase connection failed
```bash
# Verifica las variables de entorno
echo $NEXT_PUBLIC_SUPABASE_URL
```

### Error: Stripe webhook signature invalid
- Verifica que `STRIPE_WEBHOOK_SECRET` sea correcto
- Usa ngrok para testing local: `ngrok http 3000`

### Error: Imágenes no cargan
- Verifica que las imágenes estén en `public/images/`
- Usa rutas absolutas: `/images/dish.jpg`

## 📈 Roadmap

- [ ] PWA (Progressive Web App)
- [ ] Notificaciones Push
- [ ] Chat en vivo
- [ ] Programa de referidos
- [ ] App móvil nativa (React Native)
- [ ] Integración con delivery partners
- [ ] Sistema de reviews y ratings
- [ ] Menú QR para mesas

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea tu feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la branch (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.


## 🙏 Agradecimientos

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Supabase](https://supabase.com/)
- [Stripe](https://stripe.com/)

---

Hecho con ❤️ para Oliva Garden
