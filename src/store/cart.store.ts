import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, CartTotals } from '@/types/cart';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_COST,
} from '@/utils/currency';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotals: () => CartTotals;
}

const FALLBACK_BRAKE_IMAGE =
  'https://images.unsplash.com/photo-1600705722908-bab1e61c0b4d?auto=format&fit=crop&w=800&q=80';

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [
        {
          id: 'prod-brake-kit-stage3',
          productId: 'prod-brake-kit-stage3',
          name: 'Elite Series Carbon-Ceramic Front Brake Kit - Stage 3',
          slug: 'elite-series-carbon-ceramic-front-brake-kit-stage-3',
          brand: 'Brembo',
          sku: 'MAP-KBK-992TX',
          price: 149990,
          formattedPrice: '₹1,49,990',
          quantity: 1,
          image: FALLBACK_BRAKE_IMAGE,
          stockStatus: 'IN_STOCK',
        },
      ],
      isOpen: false,

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

      addItem: (item) => {
        const items = get().items;
        const existing = items.find((i) => i.id === item.id);
        const qtyToAdd = item.quantity || 1;

        if (existing) {
          set({
            items: items.map((i) =>
              i.id === item.id ? { ...i, quantity: i.quantity + qtyToAdd } : i
            ),
            isOpen: true,
          });
        } else {
          set({
            items: [...items, { ...item, quantity: qtyToAdd }],
            isOpen: true,
          });
        }
      },

      removeItem: (id) => {
        set({
          items: get().items.filter((item) => item.id !== id),
        });
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.id === id ? { ...item, quantity } : item
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      getTotals: () => {
        const items = get().items;
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
        const subtotal = items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        );
        const shipping =
          subtotal > FREE_SHIPPING_THRESHOLD || subtotal === 0
            ? 0
            : STANDARD_SHIPPING_COST;
        const tax = Math.round(subtotal * 0.18 * 100) / 100;
        const discount = 0;
        const total = subtotal + shipping + tax - discount;

        return {
          itemCount,
          subtotal,
          shipping,
          tax,
          discount,
          total,
        };
      },
    }),
    {
      name: 'old-spare-parts-cart',
      skipHydration: true,
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        let changed = false;
        const repaired = state.items.map((item) => {
          let next = item;
          if (item.image?.startsWith('/images/products/')) {
            changed = true;
            next = { ...next, image: FALLBACK_BRAKE_IMAGE };
          }
          // Migrate legacy USD sample prices to INR
          if (item.formattedPrice?.startsWith('$')) {
            changed = true;
            const inrPrice = Math.round(item.price * 80);
            next = {
              ...next,
              price: item.id === 'prod-brake-kit-stage3' || item.id === 'map-kbk-992tx' ? 149990 : inrPrice,
              formattedPrice: `₹${(item.id === 'prod-brake-kit-stage3' || item.id === 'map-kbk-992tx' ? 149990 : inrPrice).toLocaleString('en-IN')}`,
            };
          }
          return next;
        });
        if (changed) {
          state.items = repaired;
        }
      },
    }
  )
);
