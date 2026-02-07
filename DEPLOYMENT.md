# 🚀 Guía Completa de Despliegue - Oliva Garden

Esta guía te llevará desde cero hasta tener tu sitio web completamente funcional en producción.

## 📋 Índice

1. [Preparación Inicial](#1-preparación-inicial)
2. [Configuración de Base de Datos (Supabase)](#2-configuración-de-base-de-datos)
3. [Configuración de Pagos (Stripe)](#3-configuración-de-pagos)
4. [Configuración de PayPal](#4-configuración-de-paypal)
5. [Configuración de WhatsApp Business](#5-configuración-de-whatsapp)
6. [Despliegue en Vercel](#6-despliegue-en-vercel)
7. [Configuración Post-Despliegue](#7-configuración-post-despliegue)
8. [Testing y Optimización](#8-testing-y-optimización)

---

## 1. Preparación Inicial

### 1.1 Clonar el Repositorio

```bash
git clone https://github.com/tu-usuario/oliva-garden-restaurant.git
cd oliva-garden-restaurant
```

### 1.2 Instalar Dependencias

```bash
npm install
```

### 1.3 Crear archivo .env.local

Crea un archivo `.env.local` en la raíz:

```env
# Completaremos estos valores en los siguientes pasos
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

NEXT_PUBLIC_PAYPAL_CLIENT_ID=
PAYPAL_CLIENT_SECRET=

NEXT_PUBLIC_WHATSAPP_NUMBER=584121234567
NEXT_PUBLIC_RESTAURANT_EMAIL=info@olivagarden.com
NEXT_PUBLIC_RESTAURANT_PHONE=+58 412-123-4567
```

---

## 2. Configuración de Base de Datos

### 2.1 Crear Proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com)
2. Click en "Start your project"
3. Crea una organización (puede ser tu nombre o el del restaurante)
4. Click en "New project"
5. Configura:
   - **Name**: oliva-garden
   - **Database Password**: (Guarda esto de forma segura)
   - **Region**: Escoge la más cercana a Venezuela (ej: South America)
   - **Pricing Plan**: Empieza con Free

### 2.2 Obtener Credenciales

1. En tu proyecto Supabase, ve a **Settings** > **API**
2. Copia estos valores a tu `.env.local`:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** → `SUPABASE_SERVICE_ROLE_KEY`

### 2.3 Ejecutar Migraciones

1. En Supabase, ve a **SQL Editor**
2. Click en "New query"
3. Copia todo el contenido de `supabase/migrations/001_initial_schema.sql`
4. Pega en el editor
5. Click en "Run" (botón verde)
6. Deberías ver "Success" ✅

### 2.4 Verificar Tablas

1. Ve a **Table Editor**
2. Deberías ver todas las tablas:
   - admin_users
   - categories
   - dishes
   - orders
   - customers
   - etc.

### 2.5 Crear Usuario Admin Inicial

En SQL Editor, ejecuta:

```sql
-- Primero, crea un usuario en Auth
-- Ve a Authentication > Users > Add user
-- Email: admin@olivagarden.com
-- Password: (tu password seguro)

-- Luego ejecuta esto (reemplaza el UUID con el ID del usuario creado)
INSERT INTO admin_users (user_id, full_name, role)
VALUES ('UUID_DEL_USUARIO', 'Admin Principal', 'super_admin');
```

### 2.6 Datos de Prueba (Opcional)

Si quieres datos de ejemplo:

```sql
-- Categorías
INSERT INTO categories (name, name_en, display_order) VALUES
('Entradas', 'Appetizers', 1),
('Pastas', 'Pastas', 2),
('Pizzas', 'Pizzas', 3),
('Carnes', 'Meats', 4),
('Postres', 'Desserts', 5);

-- Platos de ejemplo
INSERT INTO dishes (category_id, name, description, price, price_usd, is_available, is_popular)
SELECT 
  c.id,
  'Pizza Margherita',
  'Pizza clásica con salsa de tomate, mozzarella fresca y albahaca',
  250.00,
  6.85,
  true,
  true
FROM categories c WHERE c.name = 'Pizzas';
```

---

## 3. Configuración de Pagos (Stripe)

### 3.1 Crear Cuenta Stripe

1. Ve a [stripe.com](https://stripe.com)
2. Registra una cuenta
3. Activa tu cuenta (necesitarás info del negocio)

### 3.2 Obtener API Keys

1. En Dashboard, ve a **Developers** > **API keys**
2. Copia a tu `.env.local`:
   - **Publishable key** → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - **Secret key** → `STRIPE_SECRET_KEY`

### 3.3 Configurar Webhook (Después del Deploy)

**IMPORTANTE**: Esto se hace después de desplegar, necesitarás tu URL de producción.

1. Ve a **Developers** > **Webhooks**
2. Click "Add endpoint"
3. URL: `https://tudominio.com/api/payments/stripe`
4. Selecciona eventos:
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
   - `checkout.session.completed`
5. Copia el **Signing secret** → `STRIPE_WEBHOOK_SECRET`

### 3.4 Testing Local (Opcional)

Para testing local:

```bash
# Instala Stripe CLI
# Mac: brew install stripe/stripe-cli/stripe
# Windows: scoop install stripe

# Login
stripe login

# Forward webhooks
stripe listen --forward-to localhost:3000/api/payments/stripe
```

---

## 4. Configuración de PayPal

### 4.1 Crear Cuenta de Desarrollador

1. Ve a [developer.paypal.com](https://developer.paypal.com)
2. Inicia sesión con tu cuenta PayPal

### 4.2 Crear App

1. Ve a **Dashboard** > **My Apps & Credentials**
2. Click "Create App"
3. Nombre: "Oliva Garden"
4. Tipo: Merchant

### 4.3 Obtener Credenciales

En tu app:
- **Client ID** → `NEXT_PUBLIC_PAYPAL_CLIENT_ID`
- **Secret** → `PAYPAL_CLIENT_SECRET`

### 4.4 Configurar Return URLs

En la configuración de tu app:
- Return URL: `https://tudominio.com/checkout/success`
- Cancel URL: `https://tudominio.com/checkout/cancel`

---

## 5. Configuración de WhatsApp

### 5.1 WhatsApp Business

1. Descarga WhatsApp Business en tu teléfono
2. Registra el número del restaurante
3. Configura el perfil:
   - Logo del restaurante
   - Horarios
   - Ubicación
   - Catálogo (opcional)

### 5.2 Actualizar Variables

En `.env.local`:

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=584121234567
# Formato: Código país + número sin espacios ni guiones
```

### 5.3 Testing

Prueba el botón:

```bash
npm run dev
# Abre http://localhost:3000
# Click en el botón flotante de WhatsApp
```

---

## 6. Despliegue en Vercel

### 6.1 Preparar Repositorio

```bash
git add .
git commit -m "Initial commit - Oliva Garden"
git push origin main
```

### 6.2 Conectar a Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Importa tu repositorio
4. Framework Preset: **Next.js** (auto-detectado)

### 6.3 Configurar Variables de Entorno

En Vercel, antes de deploy:

1. Expande "Environment Variables"
2. Agrega todas las variables de `.env.local`
3. Marca cada una como disponible en: Production, Preview, Development

**Lista de variables a agregar**:
```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET
NEXT_PUBLIC_PAYPAL_CLIENT_ID
PAYPAL_CLIENT_SECRET
NEXT_PUBLIC_WHATSAPP_NUMBER
NEXT_PUBLIC_RESTAURANT_EMAIL
NEXT_PUBLIC_RESTAURANT_PHONE
```

### 6.4 Deploy

1. Click "Deploy"
2. Espera 2-3 minutos
3. ¡Tu sitio está vivo! 🎉

### 6.5 Configurar Dominio Personalizado

1. En tu proyecto Vercel, ve a **Settings** > **Domains**
2. Agrega tu dominio (ej: olivagarden.com)
3. Sigue las instrucciones para configurar DNS:

**En tu proveedor de dominio (GoDaddy, Namecheap, etc.)**:
```
Tipo: A
Host: @
Valor: 76.76.21.21

Tipo: CNAME
Host: www
Valor: cname.vercel-dns.com
```

4. Espera propagación (15min - 48hrs)

---

## 7. Configuración Post-Despliegue

### 7.1 Actualizar Stripe Webhook

Ahora que tienes tu dominio:

1. Stripe Dashboard > Webhooks
2. Edita tu webhook
3. URL: `https://tudominio.com/api/payments/stripe`
4. Guarda

### 7.2 Actualizar PayPal URLs

1. PayPal Developer Dashboard
2. Tu app > Settings
3. Return URL: `https://tudominio.com/checkout/success`
4. Cancel URL: `https://tudominio.com/checkout/cancel`

### 7.3 Configurar Google Analytics (Opcional)

```typescript
// En app/layout.tsx, agrega:
<Script 
  src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
  strategy="afterInteractive"
/>
```

### 7.4 Configurar Google Search Console

1. Ve a [search.google.com/search-console](https://search.google.com/search-console)
2. Agrega tu propiedad
3. Verifica con el método DNS o HTML

### 7.5 Crear Sitemap

Vercel genera automáticamente, pero puedes personalizar:

```typescript
// app/sitemap.ts
export default function sitemap() {
  return [
    {
      url: 'https://tudominio.com',
      lastModified: new Date(),
    },
    {
      url: 'https://tudominio.com/menu',
      lastModified: new Date(),
    },
    // ... más URLs
  ];
}
```

---

## 8. Testing y Optimización

### 8.1 Testing de Funcionalidades

**Checklist**:
- [ ] Home page carga correctamente
- [ ] Menú muestra platos
- [ ] Agregar al carrito funciona
- [ ] Checkout flow completo
- [ ] Pago Móvil muestra datos correctos
- [ ] WhatsApp envía mensaje
- [ ] Admin panel accesible
- [ ] Dashboard muestra datos
- [ ] Dark mode funciona
- [ ] Responsive en móvil

### 8.2 Performance

Usa estas herramientas:

1. **Lighthouse** (Chrome DevTools)
   - Objetivo: Score > 90 en Performance
   
2. **PageSpeed Insights**
   - URL: [pagespeed.web.dev](https://pagespeed.web.dev)
   
3. **GTmetrix**
   - URL: [gtmetrix.com](https://gtmetrix.com)

### 8.3 SEO

```typescript
// app/layout.tsx - Metadata
export const metadata = {
  title: 'Oliva Garden - Auténtica Cocina Italiana en Maracaibo',
  description: 'Restaurante italiano en Maracaibo, Zulia. Pastas, pizzas y platos tradicionales con delivery y reservas.',
  keywords: 'restaurante italiano, pizza, pasta, Maracaibo, Zulia, delivery',
  openGraph: {
    title: 'Oliva Garden Restaurant',
    description: 'Auténtica cocina italiana en el corazón de Maracaibo',
    images: ['/images/og-image.jpg'],
  },
};
```

### 8.4 Monitoreo

**Vercel Analytics** (Incluido):
- Ve a tu proyecto > Analytics
- Monitorea: Pageviews, Performance, Errores

**Sentry** (Opcional para error tracking):

```bash
npm install @sentry/nextjs
npx @sentry/wizard@latest -i nextjs
```

---

## 🎉 ¡Felicitaciones!

Tu sitio está completamente funcional. Ahora:

1. **Agrega contenido real**: Fotos profesionales, textos, precios
2. **Testing exhaustivo**: Prueba cada funcionalidad
3. **Marketing**: Comparte en redes sociales
4. **Recolecta feedback**: De usuarios reales
5. **Itera**: Mejora basándote en datos

---

## 📞 Soporte

Si encuentras problemas:

1. Revisa los logs en Vercel: Proyecto > Logs
2. Revisa Supabase logs: Proyecto > Logs
3. Stripe Dashboard para errores de pago
4. Contacta: dev@olivagarden.com

---

## 🔄 Actualizaciones Futuras

Para actualizar el sitio:

```bash
git pull origin main
# Haz tus cambios
git add .
git commit -m "Descripción de cambios"
git push origin main
# Vercel auto-deploya en segundos
```

---

**¡Éxito con tu restaurante! 🍝🇻🇪**
