import { useState, useEffect } from 'react';

interface ExchangeRateHook {
  rate: number;
  loading: boolean;
  error: string | null;
  updateRate: (newRate: number) => void;
  refreshRate: () => Promise<void>;
}

export function useExchangeRate(): ExchangeRateHook {
  const [rate, setRate] = useState<number>(36.50); // Tasa por defecto
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Función para obtener la tasa desde el backend
  const fetchExchangeRate = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/exchange-rate');
      
      if (!response.ok) {
        throw new Error('Error al obtener la tasa de cambio');
      }
      
      const data = await response.json();
      setRate(data.rate);
      
      // Guardar en localStorage para cache
      localStorage.setItem('oliva-garden-exchange-rate', JSON.stringify({
        rate: data.rate,
        timestamp: Date.now(),
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
      console.error('Error fetching exchange rate:', err);
      
      // Intentar cargar desde localStorage si hay error
      const cached = localStorage.getItem('oliva-garden-exchange-rate');
      if (cached) {
        const { rate: cachedRate } = JSON.parse(cached);
        setRate(cachedRate);
      }
    } finally {
      setLoading(false);
    }
  };

  // Actualizar manualmente la tasa (para el admin)
  const updateRate = (newRate: number) => {
    setRate(newRate);
    localStorage.setItem('oliva-garden-exchange-rate', JSON.stringify({
      rate: newRate,
      timestamp: Date.now(),
    }));
  };

  // Cargar tasa al montar el componente
  useEffect(() => {
    // Primero intentar cargar desde cache
    const cached = localStorage.getItem('oliva-garden-exchange-rate');
    
    if (cached) {
      const { rate: cachedRate, timestamp } = JSON.parse(cached);
      const hoursSinceUpdate = (Date.now() - timestamp) / (1000 * 60 * 60);
      
      // Si el cache tiene menos de 2 horas, usar ese valor
      if (hoursSinceUpdate < 2) {
        setRate(cachedRate);
        return;
      }
    }
    
    // Si no hay cache o está desactualizado, fetch desde API
    fetchExchangeRate();
  }, []);

  // Actualizar automáticamente cada hora
  useEffect(() => {
    const interval = setInterval(() => {
      fetchExchangeRate();
    }, 60 * 60 * 1000); // 1 hora

    return () => clearInterval(interval);
  }, []);

  return {
    rate,
    loading,
    error,
    updateRate,
    refreshRate: fetchExchangeRate,
  };
}
