import { useState, useEffect } from 'react';
import { MOCK_DISHES, type Dish } from '@/lib/constants/menu';
import { getDishes } from '@/lib/supabase/client';

export function useMenu() {
  const [dishes, setDishes] = useState<Dish[]>(MOCK_DISHES);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDishes();
  }, []);

  const fetchDishes = async () => {
    setLoading(true);
    setError(null);

    try {
      // Try to fetch from Supabase
      const data = await getDishes();
      
      if (data && data.length > 0) {
        setDishes(data as Dish[]);
      } else {
        // Fallback to mock data if no data in database
        setDishes(MOCK_DISHES);
      }
    } catch (err) {
      console.error('Error fetching menu:', err);
      setError('Error al cargar el menú');
      // Use mock data on error
      setDishes(MOCK_DISHES);
    } finally {
      setLoading(false);
    }
  };

  const refreshMenu = () => {
    fetchDishes();
  };

  return {
    dishes,
    loading,
    error,
    refreshMenu,
  };
}
