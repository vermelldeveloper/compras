import { create } from 'zustand';
import type { CartItem } from '@/lib/types';

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  updateVariant: (productId: string, variantId: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>((set) => ({
  items: [],
  
  addItem: (item) =>
    set((state) => {
      const existingIndex = state.items.findIndex(
        (i) => i.productId === item.productId
      );

      if (existingIndex >= 0) {
        // Update quantity and variant
        const newItems = [...state.items];
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + item.quantity,
          variantId: item.variantId // Update to latest variant
        };
        return { items: newItems };
      } else {
        // Add new item
        return { items: [...state.items, item] };
      }
    }),

  removeItem: (productId) =>
    set((state) => ({
      items: state.items.filter((item) => item.productId !== productId)
    })),

  updateQuantity: (productId, quantity) =>
    set((state) => {
      if (quantity <= 0) {
        return { items: state.items.filter((item) => item.productId !== productId) };
      }

      const newItems = state.items.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      );
      return { items: newItems };
    }),

  updateVariant: (productId, variantId) =>
    set((state) => {
      const newItems = state.items.map((item) =>
        item.productId === productId ? { ...item, variantId } : item
      );
      return { items: newItems };
    }),

  clearCart: () => set({ items: [] })
}));

