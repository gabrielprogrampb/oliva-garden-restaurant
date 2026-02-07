'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  User,
  CreditCard,
  Calendar,
  Hash,
  Upload,
  CheckCircle2,
  Loader2,
  Copy,
  Check
} from 'lucide-react';

interface PagoMovilFormProps {
  amountBs: number;
  exchangeRate: number;
  onSuccess: (data: any) => void;
}

interface Bank {
  id: string;
  name: string;
  code: string;
}

export default function PagoMovilForm({
  amountBs,
  exchangeRate,
  onSuccess
}: PagoMovilFormProps) {
  const [formData, setFormData] = useState({
    bank: '',
    phone: '',
    cedula: '',
    referenceNumber: '',
    date: '',
    screenshot: null as File | null,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  // Datos del restaurante para Pago Móvil
  const restaurantPagoMovilData = {
    bank: 'Banco de Venezuela',
    bankCode: '0102',
    phone: '0412-123-4567',
    cedula: 'J-12345678-9',
    accountHolder: 'Restaurant Oliva Garden C.A.',
  };

  // Bancos venezolanos principales
  const venezuelanBanks: Bank[] = [
    { id: 'banesco', name: 'Banesco', code: '0134' },
    { id: 'venezuela', name: 'Banco de Venezuela', code: '0102' },
    { id: 'mercantil', name: 'Mercantil', code: '0105' },
    { id: 'provincial', name: 'BBVA Provincial', code: '0108' },
    { id: 'bod', name: 'BOD', code: '0116' },
    { id: 'bancaribe', name: 'Bancaribe', code: '0114' },
    { id: 'exterior', name: 'Banco Exterior', code: '0115' },
    { id: 'banplus', name: 'Banplus', code: '0174' },
    { id: 'tesoro', name: 'Banco del Tesoro', code: '0163' },
    { id: 'bicentenario', name: 'Bicentenario', code: '0175' },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, screenshot: file }));
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simular validación y envío
    try {
      // En producción, aquí se enviaría la información al backend
      await new Promise(resolve => setTimeout(resolve, 2000));

      const paymentData = {
        method: 'pago-movil',
        amount: amountBs,
        currency: 'VES',
        exchangeRate,
        ...formData,
        timestamp: new Date().toISOString(),
      };

      onSuccess(paymentData);
    } catch (error) {
      console.error('Error processing payment:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid =
    formData.bank &&
    formData.phone &&
    formData.cedula &&
    formData.referenceNumber &&
    formData.date;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* Header */}
      <div className="flex items-center gap-3 text-terracotta-600 dark:text-terracotta-400">
        <Building2 className="w-6 h-6" />
        <h4 className="font-semibold text-lg">Pago Móvil Venezolano</h4>
      </div>

      {/* Instructions */}
      <div className="bg-terracotta-50 dark:bg-terracotta-900/20 border border-terracotta-200 
      dark:border-terracotta-800 rounded-lg p-6 space-y-4">
        <h5 className="font-semibold text-terracotta-900 dark:text-terracotta-200 mb-3">
          📱 Instrucciones para Pago Móvil:
        </h5>
        <ol className="space-y-2 text-sm text-terracotta-800 dark:text-terracotta-200">
          <li className="flex gap-2">
            <span className="font-bold">1.</span>
            <span>Abre la aplicación de tu banco y selecciona &quot;Pago Móvil&quot;</span>
          </li>
          <li className="flex gap-2">
            <span className="font-bold">2.</span>
            <span>Ingresa los datos que aparecen abajo</span>
          </li>
          <li className="flex gap-2">
            <span className="font-bold">3.</span>
            <span>Confirma el pago y guarda el comprobante</span>
          </li>
          <li className="flex gap-2">
            <span className="font-bold">4.</span>
            <span>Completa este formulario con tus datos y el número de referencia</span>
          </li>
        </ol>
      </div>

      {/* Restaurant Payment Info */}
      <div className="bg-white dark:bg-olive-900 border-2 border-terracotta-300 
      dark:border-terracotta-700 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between mb-4">
          <h5 className="font-display text-xl font-bold text-olive-900 dark:text-cream-200">
            Datos para transferir:
          </h5>
          <button
            type="button"
            onClick={() => {
              const allData = `Oliva Garden - Datos de Pago:\nBanco: ${restaurantPagoMovilData.bank}\nTeléfono: ${restaurantPagoMovilData.phone}\nCédula: ${restaurantPagoMovilData.cedula}\nMonto: Bs ${amountBs.toLocaleString('es-VE')}`;
              copyToClipboard(allData, 'all');
            }}
            className="flex items-center gap-2 px-3 py-1.5 bg-gold-100 dark:bg-gold-900/30 text-gold-700 dark:text-gold-400 rounded-lg text-xs font-bold hover:bg-gold-200 transition-colors"
          >
            {copied === 'all' ? (
              <>
                <Check className="w-3.5 h-3.5" />
                ¡Copiado!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copiar Todo
              </>
            )}
          </button>
        </div>

        <div className="grid gap-4">
          {/* Bank */}
          <div className="flex items-center justify-between p-3 bg-olive-50 
          dark:bg-olive-800 rounded-lg">
            <div>
              <div className="text-xs text-olive-600 dark:text-olive-400 mb-1">Banco</div>
              <div className="font-semibold text-olive-900 dark:text-cream-200">
                {restaurantPagoMovilData.bank} ({restaurantPagoMovilData.bankCode})
              </div>
            </div>
            <button
              type="button"
              onClick={() => copyToClipboard(restaurantPagoMovilData.bankCode, 'bank')}
              className="p-2 hover:bg-olive-100 dark:hover:bg-olive-700 rounded-md 
              transition-colors"
            >
              {copied === 'bank' ? (
                <Check className="w-4 h-4 text-green-500" />
              ) : (
                <Copy className="w-4 h-4 text-olive-500" />
              )}
            </button>
          </div>

          {/* Phone */}
          <div className="flex items-center justify-between p-3 bg-olive-50 
          dark:bg-olive-800 rounded-lg">
            <div>
              <div className="text-xs text-olive-600 dark:text-olive-400 mb-1">Teléfono</div>
              <div className="font-semibold text-olive-900 dark:text-cream-200 text-lg">
                {restaurantPagoMovilData.phone}
              </div>
            </div>
            <button
              type="button"
              onClick={() => copyToClipboard(restaurantPagoMovilData.phone.replace(/-/g, ''), 'phone')}
              className="p-2 hover:bg-olive-100 dark:hover:bg-olive-700 rounded-md 
              transition-colors"
            >
              {copied === 'phone' ? (
                <Check className="w-4 h-4 text-green-500" />
              ) : (
                <Copy className="w-4 h-4 text-olive-500" />
              )}
            </button>
          </div>

          {/* Cedula */}
          <div className="flex items-center justify-between p-3 bg-olive-50 
          dark:bg-olive-800 rounded-lg">
            <div>
              <div className="text-xs text-olive-600 dark:text-olive-400 mb-1">
                Cédula/RIF
              </div>
              <div className="font-semibold text-olive-900 dark:text-cream-200">
                {restaurantPagoMovilData.cedula}
              </div>
            </div>
            <button
              type="button"
              onClick={() => copyToClipboard(restaurantPagoMovilData.cedula, 'cedula')}
              className="p-2 hover:bg-olive-100 dark:hover:bg-olive-700 rounded-md 
              transition-colors"
            >
              {copied === 'cedula' ? (
                <Check className="w-4 h-4 text-green-500" />
              ) : (
                <Copy className="w-4 h-4 text-olive-500" />
              )}
            </button>
          </div>

          {/* Amount */}
          <div className="flex items-center justify-between p-4 bg-terracotta-500 
          rounded-lg text-white">
            <div>
              <div className="text-xs text-cream-200 mb-1">Monto a transferir</div>
              <div className="font-bold text-2xl">
                Bs {amountBs.toLocaleString('es-VE', { minimumFractionDigits: 2 })}
              </div>
            </div>
            <button
              type="button"
              onClick={() => copyToClipboard(amountBs.toFixed(2), 'amount')}
              className="p-2 hover:bg-terracotta-600 rounded-md transition-colors"
            >
              {copied === 'amount' ? (
                <Check className="w-4 h-4" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* User Payment Data Form */}
      <div className="space-y-4">
        <h5 className="font-semibold text-olive-900 dark:text-cream-200">
          Tus datos de pago:
        </h5>

        {/* Bank Selection */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-olive-700 
          dark:text-cream-200 mb-2">
            <Building2 className="w-4 h-4" />
            Tu Banco
          </label>
          <select
            value={formData.bank}
            onChange={(e) => handleInputChange('bank', e.target.value)}
            className="input-custom"
            required
          >
            <option value="">Selecciona tu banco</option>
            {venezuelanBanks.map(bank => (
              <option key={bank.id} value={bank.id}>
                {bank.name} ({bank.code})
              </option>
            ))}
          </select>
        </div>

        {/* Phone */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-olive-700 
          dark:text-cream-200 mb-2">
            <User className="w-4 h-4" />
            Tu Teléfono
          </label>
          <input
            type="tel"
            placeholder="0412-123-4567"
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            className="input-custom"
            required
          />
        </div>

        {/* Cedula */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-olive-700 
          dark:text-cream-200 mb-2">
            <CreditCard className="w-4 h-4" />
            Tu Cédula
          </label>
          <input
            type="text"
            placeholder="V-12345678"
            value={formData.cedula}
            onChange={(e) => handleInputChange('cedula', e.target.value)}
            className="input-custom"
            required
          />
        </div>

        {/* Reference Number */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-olive-700 
          dark:text-cream-200 mb-2">
            <Hash className="w-4 h-4" />
            Número de Referencia
          </label>
          <input
            type="text"
            placeholder="123456789"
            value={formData.referenceNumber}
            onChange={(e) => handleInputChange('referenceNumber', e.target.value)}
            className="input-custom"
            required
          />
          <p className="text-xs text-olive-500 dark:text-olive-400 mt-1">
            El número que aparece en tu comprobante
          </p>
        </div>

        {/* Date */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-olive-700 
          dark:text-cream-200 mb-2">
            <Calendar className="w-4 h-4" />
            Fecha del Pago
          </label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => handleInputChange('date', e.target.value)}
            className="input-custom"
            max={new Date().toISOString().split('T')[0]}
            required
          />
        </div>

        {/* Screenshot Upload (Optional) */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-olive-700 
          dark:text-cream-200 mb-2">
            <Upload className="w-4 h-4" />
            Captura del Comprobante (Opcional)
          </label>
          <div className="relative">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
              id="screenshot-upload"
            />
            <label
              htmlFor="screenshot-upload"
              className="flex items-center justify-center gap-2 p-4 border-2 
              border-dashed border-olive-300 dark:border-olive-700 rounded-lg 
              hover:border-terracotta-400 dark:hover:border-terracotta-600 
              cursor-pointer transition-colors bg-white dark:bg-olive-900"
            >
              {formData.screenshot ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-olive-700 dark:text-cream-200">
                    {formData.screenshot.name}
                  </span>
                </>
              ) : (
                <>
                  <Upload className="w-5 h-5 text-olive-500" />
                  <span className="text-sm text-olive-600 dark:text-cream-300">
                    Haz clic para subir la captura
                  </span>
                </>
              )}
            </label>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <motion.button
        type="submit"
        disabled={!isFormValid || isSubmitting}
        whileHover={isFormValid ? { scale: 1.02 } : {}}
        whileTap={isFormValid ? { scale: 0.98 } : {}}
        className={`w-full py-4 rounded-lg font-semibold text-lg transition-all 
        duration-300 flex items-center justify-center gap-2 ${isFormValid && !isSubmitting
            ? 'bg-terracotta-500 text-white hover:bg-terracotta-600 shadow-warm'
            : 'bg-gray-300 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
          }`}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Procesando...
          </>
        ) : (
          <>
            <CheckCircle2 className="w-5 h-5" />
            Confirmar Pago Móvil
          </>
        )}
      </motion.button>

      {/* Help Text */}
      <p className="text-xs text-center text-olive-600 dark:text-cream-300">
        Tu pago será verificado y recibirás una confirmación por WhatsApp en los
        próximos minutos.
      </p>
    </form>
  );
}
