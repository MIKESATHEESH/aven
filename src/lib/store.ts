import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  size: string;
  color: string;
  colorName: string;
  image: string;
  quantity: number;
}

export interface DiscountCode {
  code: string;
  type: 'percent' | 'fixed';
  value: number;
  minOrder?: number;
}

// Demo discount codes
const DISCOUNT_CODES: DiscountCode[] = [
  { code: 'AVEN10', type: 'percent', value: 10 },
  { code: 'AVEN20', type: 'percent', value: 20, minOrder: 8000 },
  { code: 'FIRST500', type: 'fixed', value: 500 },
  { code: 'LAUNCH15', type: 'percent', value: 15 },
];

interface StoreState {
  cart: CartItem[];
  cartOpen: boolean;
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  setCartOpen: (open: boolean) => void;
  cartTotal: () => number;
  cartCount: () => number;

  // Discount
  appliedDiscount: DiscountCode | null;
  discountError: string;
  applyDiscount: (code: string) => void;
  removeDiscount: () => void;
  finalTotal: () => number;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  // Recently viewed
  recentlyViewed: string[];
  addRecentlyViewed: (productId: string) => void;

  // Search
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;

  // Loading
  loading: boolean;
  setLoading: (v: boolean) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      cartOpen: false,

      addToCart: (item) => {
        const cart = get().cart;
        const idx = cart.findIndex(
          (c) => c.productId === item.productId && c.size === item.size && c.color === item.color
        );
        if (idx >= 0) {
          const updated = [...cart];
          updated[idx].quantity += item.quantity;
          set({ cart: updated, cartOpen: true });
        } else {
          set({ cart: [...cart, item], cartOpen: true });
        }
      },

      removeFromCart: (id) =>
        set((s) => ({ cart: s.cart.filter((c) => c.id !== id) })),

      updateQuantity: (id, quantity) => {
        if (quantity < 1) return get().removeFromCart(id);
        set((s) => ({ cart: s.cart.map((c) => (c.id === id ? { ...c, quantity } : c)) }));
      },

      clearCart: () => set({ cart: [], appliedDiscount: null, discountError: '' }),
      setCartOpen: (open) => set({ cartOpen: open }),
      cartTotal: () => get().cart.reduce((sum, i) => sum + i.price * i.quantity, 0),
      cartCount: () => get().cart.reduce((sum, i) => sum + i.quantity, 0),

      // Discount
      appliedDiscount: null,
      discountError: '',
      applyDiscount: (code) => {
        const found = DISCOUNT_CODES.find((d) => d.code === code.toUpperCase().trim());
        if (!found) { set({ discountError: 'Invalid discount code.', appliedDiscount: null }); return; }
        const total = get().cartTotal();
        if (found.minOrder && total < found.minOrder) {
          set({ discountError: `Minimum order ₹${found.minOrder.toLocaleString()} required.`, appliedDiscount: null });
          return;
        }
        set({ appliedDiscount: found, discountError: '' });
      },
      removeDiscount: () => set({ appliedDiscount: null, discountError: '' }),
      finalTotal: () => {
        const total = get().cartTotal();
        const d = get().appliedDiscount;
        if (!d) return total;
        if (d.type === 'percent') return Math.round(total * (1 - d.value / 100));
        return Math.max(0, total - d.value);
      },

      // Wishlist
      wishlist: [],
      toggleWishlist: (productId) => {
        const { wishlist } = get();
        set({ wishlist: wishlist.includes(productId) ? wishlist.filter((id) => id !== productId) : [...wishlist, productId] });
      },
      isWishlisted: (productId) => get().wishlist.includes(productId),

      // Recently viewed
      recentlyViewed: [],
      addRecentlyViewed: (productId) => {
        const rv = get().recentlyViewed.filter((id) => id !== productId);
        set({ recentlyViewed: [productId, ...rv].slice(0, 8) });
      },

      searchOpen: false,
      setSearchOpen: (open) => set({ searchOpen: open }),

      loading: true,
      setLoading: (v) => set({ loading: v }),
    }),
    {
      name: 'aven-store',
      partialize: (s) => ({ cart: s.cart, wishlist: s.wishlist, recentlyViewed: s.recentlyViewed }),
    }
  )
);
