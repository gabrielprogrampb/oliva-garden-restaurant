# 🚀 Instalación Rápida - Oliva Garden

## ⚡ Setup en 5 Minutos

### 1. Extraer el Proyecto

```bash
# Extrae el archivo comprimido
tar -xzf oliva-garden-restaurant.tar.gz
cd oliva-garden-restaurant
```

### 2. Instalar Dependencias

```bash
npm install
```

### 3. Configurar Variables de Entorno

```bash
# Copia el archivo de ejemplo
cp .env.example .env.local

# Edita .env.local con tus credenciales
# (Por ahora, déjalo como está para probar con mock data)
```

### 4. Iniciar el Servidor de Desarrollo

```bash
npm run dev
```

### 5. Abrir en el Navegador

Abre [http://localhost:3000](http://localhost:3000)

¡Listo! El sitio está funcionando con datos de prueba (mock data).

---

## 📱 Verificar Responsive

El sitio está optimizado para todos los dispositivos:

- **Desktop**: 1920x1080, 1440x900, 1366x768
- **Laptop**: 1280x800, 1024x768
- **Tablet**: iPad (768x1024), iPad Pro (1024x1366)
- **Mobile**: iPhone (375x667), Samsung Galaxy (360x640)

### Probar en tu móvil:

1. Encuentra tu IP local:
   ```bash
   # Mac/Linux
   ifconfig | grep "inet "
   
   # Windows
   ipconfig
   ```

2. Abre en tu móvil:
   ```
   http://TU_IP_LOCAL:3000
   # Ejemplo: http://192.168.1.10:3000
   ```

---

## 🗄️ Configurar Base de Datos (Opcional)

Si quieres conectar a Supabase:

### Paso 1: Crear Proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com)
2. Crea una cuenta gratis
3. Click en "New project"
4. Nombre: `oliva-garden`
5. Espera 2 minutos mientras se crea

### Paso 2: Ejecutar Migraciones

1. En Supabase, ve a **SQL Editor**
2. Abre el archivo: `supabase/migrations/001_initial_schema.sql`
3. Copia todo el contenido
4. Pégalo en SQL Editor
5. Click "Run"
6. ✅ Verás "Success"

### Paso 3: Configurar Variables

1. En Supabase, ve a **Settings > API**
2. Copia estos valores a tu `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
   SUPABASE_SERVICE_ROLE_KEY=eyJ...
   ```

3. Reinicia el servidor:
   ```bash
   # Ctrl+C para detener
   npm run dev
   ```

---

## 💳 Configurar Pagos (Opcional)

### Stripe (Tarjetas Internacionales)

1. Crea cuenta en [stripe.com](https://stripe.com)
2. Ve a **Developers > API keys**
3. Copia las keys de test a `.env.local`:
   ```env
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_SECRET_KEY=sk_test_...
   ```

### PayPal

1. Crea cuenta en [developer.paypal.com](https://developer.paypal.com)
2. Crea una App
3. Copia las credenciales:
   ```env
   NEXT_PUBLIC_PAYPAL_CLIENT_ID=...
   PAYPAL_CLIENT_SECRET=...
   ```

---

## 📞 Configurar WhatsApp

Edita en `.env.local`:

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=584121234567
```

Formato: Código país + número (sin espacios ni guiones)

---

## 🎨 Personalizar

### Cambiar Colores

Edita `tailwind.config.ts`:

```typescript
colors: {
  olive: {
    500: '#TU_COLOR',
  },
  // ...
}
```

### Cambiar Textos

Busca y reemplaza en todo el proyecto:
- "Oliva Garden" → "Tu Restaurante"
- "Maracaibo" → "Tu Ciudad"
- etc.

### Cambiar Imágenes

1. Coloca tus imágenes en `public/images/`
2. Actualiza las rutas en los componentes

---

## 🚀 Desplegar a Producción

### Opción 1: Vercel (Recomendado - GRATIS)

1. Push a GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin TU_REPO_URL
   git push -u origin main
   ```

2. Ve a [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Conecta tu repo de GitHub
5. Agrega las variables de entorno
6. Click "Deploy"
7. ¡Listo en 2 minutos!

### Opción 2: Netlify

Similar a Vercel, totalmente gratis para proyectos pequeños.

---

## 🐛 Problemas Comunes

### Error: "Module not found"

```bash
rm -rf node_modules .next
npm install
npm run dev
```

### Error: "Port 3000 already in use"

```bash
# Cambiar puerto
npm run dev -- -p 3001
```

### Las imágenes no cargan

Las imágenes de Unsplash son placeholders. En producción:
1. Usa fotos reales de tu restaurante
2. Súbelas a `public/images/`
3. O usa un servicio como Cloudinary

---

## ✅ Checklist de Funcionalidades

Verifica que todo funciona:

- [ ] Página principal carga correctamente
- [ ] Menú muestra los platos
- [ ] Agregar al carrito funciona
- [ ] Carrito flotante aparece
- [ ] Filtros de categoría funcionan
- [ ] Búsqueda de platos funciona
- [ ] Modal de detalles abre
- [ ] Dark mode toggle funciona
- [ ] Botón de WhatsApp flota
- [ ] Click en WhatsApp abre conversación
- [ ] Responsive en móvil se ve bien
- [ ] Footer tiene todos los links
- [ ] Navegación sticky funciona

---

## 📚 Documentación Completa

Para más detalles, consulta:

- **README.md** - Documentación general
- **DEPLOYMENT.md** - Guía de despliegue paso a paso
- **FEATURES.md** - Todas las características
- **QUICKSTART.md** - Comandos útiles

---

## 💬 Soporte

¿Problemas? Revisa:

1. Logs del navegador (F12 > Console)
2. Terminal donde corre `npm run dev`
3. Documentación de Next.js: [nextjs.org/docs](https://nextjs.org/docs)

---

## 🎉 ¡Felicitaciones!

Tu sitio de restaurante está listo. Ahora:

1. ✅ Personaliza los textos y colores
2. ✅ Agrega fotos reales de tus platos
3. ✅ Configura Supabase para datos reales
4. ✅ Activa los pagos (Stripe, PayPal)
5. ✅ Deploy a Vercel
6. ✅ ¡Empieza a recibir pedidos!

**Tiempo total de setup: 5-10 minutos** ⚡

¡Éxito con tu restaurante! 🍝
