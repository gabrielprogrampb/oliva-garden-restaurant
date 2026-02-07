import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/shared/WhatsAppButton';
import { Toaster } from 'sonner';
import { AuthProvider } from '@/lib/hooks/useAuth';

export const metadata: Metadata = {
  title: 'Oliva Garden - Auténtica Cocina Italiana en Ciudad Ojeda',
  description: 'Restaurante italiano en Ciudad Ojeda, Zulia. Disfruta de nuestras pastas artesanales, pizzas al horno de leña y platos tradicionales italianos. Delivery y reservas disponibles.',
  keywords: 'restaurante italiano, pizza, pasta, Ciudad Ojeda, CC Oliva, Zulia, Venezuela, delivery, comida italiana, cocina mediterránea',
  authors: [{ name: 'Oliva Garden' }],
  openGraph: {
    title: 'Oliva Garden - Restaurante Italiano en Ciudad Ojeda',
    description: 'Auténtica cocina italiana en el corazón de Ciudad Ojeda',
    url: 'https://olivagarden.com',
    siteName: 'Oliva Garden',
    locale: 'es_VE',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="antialiased">
        <AuthProvider>
          <Navbar />
          {children}
          <Footer />
          <WhatsAppButton />
          <Toaster position="top-right" richColors />
        </AuthProvider>
      </body>
    </html>
  );
}
