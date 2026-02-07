'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CreditCard,
  Smartphone,
  DollarSign,
  Building2,
  Upload,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle
} from 'lucide-react';
import { useExchangeRate } from '@/lib/hooks/useExchangeRate';
import Button from '../ui/Button';
import PagoMovilForm from './PagoMovilForm';
import StripeForm from './StripeForm';

interface PaymentGatewayProps {
  totalUsd: number;
  totalBs: number;
  onPaymentComplete: (paymentData: any) => void;
}

type PaymentMethod = 'stripe' | 'paypal' | 'pago-movil' | 'whatsapp' | 'crypto';

export default function PaymentGateway({
  totalUsd,
  totalBs,
  onPaymentComplete
}: PaymentGatewayProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
  const { rate, loading: rateLoading, updateRate } = useExchangeRate();

  const paymentMethods = [
    {
      id: 'stripe' as PaymentMethod,
      name: 'Tarjeta de Crédito',
      description: 'Visa, Mastercard vía Stripe',
      icon: CreditCard,
      color: 'bg-blue-500',
      available: true,
      currencies: ['USD'],
    },
    {
      id: 'crypto' as PaymentMethod,
      name: 'Criptomonedas',
      description: 'USDT / USDC (Red BEP20)',
      icon: DollarSign,
      color: 'bg-gold-500',
      available: true,
      currencies: ['USDT', 'USDC'],
      featured: true,
    },
    {
      id: 'pago-movil' as PaymentMethod,
      name: 'Pago Móvil / Transferencia',
      description: 'Bolívares (VES)',
      icon: Smartphone,
      color: 'bg-terracotta-500',
      available: true,
      currencies: ['VES'],
    },
    {
      id: 'whatsapp' as PaymentMethod,
      name: 'WhatsApp Business',
      description: 'Efectivo o Coordinación Directa',
      icon: MessageCircle,
      color: 'bg-green-500',
      available: true,
      currencies: ['USD', 'VES'],
    },
  ];

  return (
    <div className="space-y-8">

      {/* Exchange Rate Display */}
      <div className="glass rounded-xl p-6 border border-olive-200 dark:border-olive-700">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-olive-900 dark:text-cream-200 mb-1">
              Tasa de Cambio Actual
            </h3>
            <p className="text-sm text-olive-600 dark:text-cream-300">
              Actualizada automáticamente
            </p>
          </div>
          <div className="text-right">
            {rateLoading ? (
              <Loader2 className="w-6 h-6 animate-spin text-olive-500" />
            ) : (
              <>
                <div className="text-3xl font-bold text-terracotta-500">
                  {rate.toFixed(2)} Bs
                </div>
                <div className="text-sm text-olive-600 dark:text-cream-300">
                  por cada dólar
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Total Amount */}
      <div className="glass rounded-xl p-6 border border-olive-200 dark:border-olive-700">
        <h3 className="text-lg font-semibold text-olive-900 dark:text-cream-200 mb-4">
          Total a Pagar
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-olive-50 dark:bg-olive-900 rounded-lg">
            <div className="text-sm text-olive-600 dark:text-cream-300 mb-1">
              En Dólares
            </div>
            <div className="text-3xl font-bold text-olive-900 dark:text-gold-400">
              ${totalUsd.toFixed(2)}
            </div>
          </div>
          <div className="text-center p-4 bg-terracotta-50 dark:bg-terracotta-900/20 rounded-lg">
            <div className="text-sm text-terracotta-600 dark:text-terracotta-300 mb-1">
              En Bolívares
            </div>
            <div className="text-3xl font-bold text-terracotta-600 dark:text-terracotta-400">
              Bs {totalBs.toLocaleString('es-VE', { minimumFractionDigits: 2 })}
            </div>
          </div>
        </div>
      </div>

      {/* Payment Method Selection */}
      <div>
        <h3 className="text-xl font-display font-bold text-olive-900 dark:text-cream-200 mb-6">
          Selecciona tu Método de Pago
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {paymentMethods.map((method) => (
            <motion.button
              key={method.id}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedMethod(method.id)}
              className={`relative p-6 rounded-xl border-2 text-left transition-all duration-300 ${selectedMethod === method.id
                ? 'border-gold-500 bg-gold-50 dark:bg-gold-900/20 shadow-gold'
                : 'border-olive-200 dark:border-olive-700 bg-white dark:bg-olive-900 hover:border-olive-300 dark:hover:border-olive-600'
                }`}
            >
              {/* Featured Badge */}
              {method.featured && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-3 -right-3 px-3 py-1 bg-terracotta-500 
                  text-white text-xs font-bold rounded-full shadow-warm"
                >
                  POPULAR EN VENEZUELA
                </motion.div>
              )}

              <div className="flex items-start gap-4">
                <div className={`p-3 ${method.color} rounded-lg`}>
                  <method.icon className="w-6 h-6 text-white" />
                </div>

                <div className="flex-1">
                  <h4 className="font-semibold text-olive-900 dark:text-cream-200 mb-1">
                    {method.name}
                  </h4>
                  <p className="text-sm text-olive-600 dark:text-cream-300 mb-2">
                    {method.description}
                  </p>
                  <div className="flex gap-2">
                    {method.currencies.map((currency) => (
                      <span
                        key={currency}
                        className="px-2 py-1 bg-olive-100 dark:bg-olive-800 
                        text-olive-700 dark:text-cream-200 text-xs rounded"
                      >
                        {currency}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedMethod === method.id && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    <CheckCircle2 className="w-6 h-6 text-gold-500" />
                  </motion.div>
                )}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Payment Form */}
      <AnimatePresence mode="wait">
        {selectedMethod && (
          <motion.div
            key={selectedMethod}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="glass rounded-xl p-8 border border-olive-200 dark:border-olive-700"
          >
            {selectedMethod === 'stripe' && (
              <StripeForm
                amount={totalUsd}
                onSuccess={onPaymentComplete}
              />
            )}

            {selectedMethod === 'crypto' && (
              <CryptoForm
                amountUsd={totalUsd}
                onSuccess={onPaymentComplete}
              />
            )}

            {selectedMethod === 'paypal' && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-blue-600 dark:text-blue-400">
                  <DollarSign className="w-6 h-6" />
                  <h4 className="font-semibold text-lg">Pago con PayPal</h4>
                </div>
                <p className="text-olive-600 dark:text-cream-300">
                  Serás redirigido a PayPal para completar tu pago de forma segura.
                </p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-blue-600 text-white font-semibold 
                  rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Continuar con PayPal
                </motion.button>
              </div>
            )}

            {selectedMethod === 'pago-movil' && (
              <PagoMovilForm
                amountBs={totalBs}
                exchangeRate={rate}
                onSuccess={onPaymentComplete}
              />
            )}

            {selectedMethod === 'whatsapp' && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-green-600 dark:text-green-400">
                  <MessageCircle className="w-6 h-6" />
                  <h4 className="font-semibold text-lg">Comunicación vía WhatsApp</h4>
                </div>
                <p className="text-olive-600 dark:text-cream-300">
                  Ideal para coordinar pagos en efectivo, transferencias directas o
                  requerimientos especiales de entrega.
                </p>
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 
                dark:border-green-800 rounded-lg p-4">
                  <p className="text-sm text-green-800 dark:text-green-200">
                    💡 <strong>Ventaja:</strong> Puedes pagar en efectivo, transferencia
                    o coordinar el método que prefieras directamente con nosotros.
                  </p>
                </div>
                <motion.a
                  href={`https://wa.me/584121234567?text=${encodeURIComponent(
                    `Hola! Quiero confirmar mi pedido:\n\nTotal: $${totalUsd} (Bs ${totalBs.toLocaleString('es-VE')})\n\n¿Cuál es el siguiente paso?`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="block w-full py-4 bg-green-500 text-white font-semibold 
                  text-center rounded-lg hover:bg-green-600 transition-colors"
                >
                  Enviar Pedido por WhatsApp
                </motion.a>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Security Notice */}
      <div className="flex items-start gap-3 p-4 bg-olive-50 dark:bg-olive-900/30 
      rounded-lg border border-olive-200 dark:border-olive-700">
        <AlertCircle className="w-5 h-5 text-olive-600 dark:text-olive-400 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-olive-700 dark:text-cream-300">
          <strong>Pago Seguro:</strong> Todas las transacciones son procesadas de forma
          segura. Nunca compartimos tu información financiera.
        </div>
      </div>
    </div>
  );
}

function CryptoForm({ amountUsd, onSuccess }: { amountUsd: number, onSuccess: (data: any) => void }) {
  const [selectedAsset, setSelectedAsset] = useState<'USDT' | 'USDC'>('USDT');
  const [isCopied, setIsCopied] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);

  const assets = {
    USDT: {
      name: 'USDT (Tether)',
      network: 'BEP20 (BNB Smart Chain)',
      address: '0x1234567890abcdef1234567890abcdef12345678', // Placeholder
      qr: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=0x1234567890abcdef1234567890abcdef12345678'
    },
    USDC: {
      name: 'USDC (USD Coin)',
      network: 'BEP20 (BNB Smart Chain)',
      address: '0x1234567890abcdef1234567890abcdef12345678', // Placeholder same wallet for BEP20
      qr: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=0x1234567890abcdef1234567890abcdef12345678'
    }
  };

  const copyAddress = () => {
    navigator.clipboard.writeText(assets[selectedAsset].address);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleConfirm = () => {
    setIsConfirming(true);
    // Simulate verification
    setTimeout(() => {
      onSuccess({
        method: 'crypto',
        asset: selectedAsset,
        amount: amountUsd,
        status: 'pending_verification'
      });
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        {(['USDT', 'USDC'] as const).map(asset => (
          <button
            key={asset}
            onClick={() => setSelectedAsset(asset)}
            className={`flex-1 py-3 rounded-lg font-bold transition-all ${selectedAsset === asset
              ? 'bg-gold-500 text-white shadow-gold'
              : 'bg-olive-50 dark:bg-olive-800 text-olive-600'
              }`}
          >
            {asset}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-olive-950 p-6 rounded-2xl border border-olive-100 dark:border-olive-800 text-center space-y-4">
        <div className="w-48 h-48 mx-auto bg-white p-2 rounded-xl border border-olive-100">
          <img src={assets[selectedAsset].qr} alt="QR Code" className="w-full h-full" />
        </div>

        <div className="space-y-1">
          <p className="text-xs font-bold text-olive-400 uppercase tracking-widest">Enviar a Red:</p>
          <p className="text-sm font-bold text-gold-600">{assets[selectedAsset].network}</p>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold text-olive-400 uppercase tracking-widest">Dirección de Billetera:</p>
          <div className="flex items-center gap-2 bg-olive-50 dark:bg-olive-800 p-3 rounded-lg group">
            <code className="flex-1 text-[10px] break-all text-olive-900 dark:text-cream-100 font-mono">
              {assets[selectedAsset].address}
            </code>
            <button
              onClick={copyAddress}
              className="p-2 hover:bg-white dark:hover:bg-olive-700 rounded-md transition-colors"
            >
              <Building2 className={`w-4 h-4 ${isCopied ? 'text-green-500' : 'text-olive-400'}`} />
            </button>
          </div>
          {isCopied && <p className="text-[10px] text-green-500 font-bold">¡Copiado al portapapeles!</p>}
        </div>
      </div>

      <div className="bg-gold-50 dark:bg-gold-900/20 p-4 rounded-xl border border-gold-200 dark:border-gold-800 flex gap-3">
        <AlertCircle className="w-5 h-5 text-gold-600 shrink-0" />
        <p className="text-xs text-gold-700 dark:text-gold-400 leading-relaxed">
          <strong>Importante:</strong> Envía exactamente <strong>${amountUsd.toFixed(2)}</strong>.
          Asegúrate de usar la red <strong>{assets[selectedAsset].network}</strong> o los fondos podrían perderse.
        </p>
      </div>

      <Button
        className="w-full py-4 text-lg"
        onClick={handleConfirm}
        disabled={isConfirming}
      >
        {isConfirming ? 'Verificando transacción...' : 'Ya realicé el pago'}
      </Button>
    </div>
  );
}
