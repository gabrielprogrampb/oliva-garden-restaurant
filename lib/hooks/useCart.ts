import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  priceUsd: number;
  image: string;
  quantity: number;
  notes?: string;
}

interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  updateNotes: (id: string, notes: string) => void;
  clearCart: () => void;
  total: number;
  totalUsd: number;
  itemCount: number;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (item) => set((state) => {
        const existingItem = state.items.find(i => i.id === item.id);
        
        if (existingItem) {
          return {
            items: state.items.map(i =>
              i.id === item.id
                ? { ...i, quantity: i.quantity + item.quantity }
                : i
            ),
          };
        }
        
        return { items: [...state.items, item] };
      }),

      removeItem: (id) => set((state) => ({
        items: state.items.filter(item => item.id !== id),
      })),

      updateQuantity: (id, quantity) => set((state) => ({
        items: state.items.map(item =>
          item.id === id ? { ...item, quantity } : item
        ),
      })),

      updateNotes: (id, notes) => set((state) => ({
        items: state.items.map(item =>
          item.id === id ? { ...item, notes } : item
        ),
      })),

      clearCart: () => set({ items: [] }),

      get total() {
        return get().items.reduce(
          (sum, item) => sum + (item.price * item.quantity),
          0
        );
      },

      get totalUsd() {
        return get().items.reduce(
          (sum, item) => sum + (item.priceUsd * item.quantity),
          0
        );
      },

      get itemCount() {
        return get().items.reduce(
          (sum, item) => sum + item.quantity,
          0
        );
      },
    }),
    {
      name: 'oliva-garden-cart',
    }
  )
);
