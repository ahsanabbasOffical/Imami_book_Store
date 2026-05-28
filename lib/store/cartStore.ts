// lib/store/cartStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Book } from '@/lib/types/book';

interface CartItem extends Book {
  quantity: number;
  format: 'EBOOK' | 'AUDIOBOOK';
}

interface CartStore {
  items: CartItem[];
  addItem: (book: Book, format: 'EBOOK' | 'AUDIOBOOK') => void;
  removeItem: (bookId: string, format: 'EBOOK' | 'AUDIOBOOK') => void;
  updateQuantity: (bookId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (book, format) => {
        const existingItem = get().items.find(
          (item) => item.id === book.id && item.format === format
        );
        if (existingItem) {
          set({
            items: get().items.map((item) =>
              item.id === book.id && item.format === format
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });
        } else {
          set({ items: [...get().items, { ...book, quantity: 1, format }] });
        }
      },
      removeItem: (bookId, format) => {
        set({
          items: get().items.filter(
            (item) => !(item.id === bookId && item.format === format)
          ),
        });
      },
      updateQuantity: (bookId, quantity) => {
        set({
          items: get().items.map((item) =>
            item.id === bookId ? { ...item, quantity } : item
          ),
        });
      },
      clearCart: () => set({ items: [] }),
      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
      },
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);