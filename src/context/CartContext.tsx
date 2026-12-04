import React, {createContext, useCallback, useContext, useEffect, useMemo, useState} from 'react';
import {BurgerProduct, CartItem, CustomBurgerConfig} from '../types/burnt';
import {
  calculateCartTotals,
  calculateCustomBurgerPrice,
  formatCustomBurgerSummary,
} from '../utils/pricing';

const CART_STORAGE_KEY = 'burnt_cart_v1';

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  freeDeliveryThreshold: number;
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  openCheckout: () => void;
  closeCheckout: () => void;
  addSignatureBurger: (product: BurgerProduct, quantity?: number) => void;
  addCustomBurger: (config: CustomBurgerConfig) => void;
  updateItemQuantity: (itemId: string, delta: number) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function loadStoredCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.unitPrice === 'number' &&
        typeof item.quantity === 'number' &&
        item.quantity > 0,
    );
  } catch {
    return [];
  }
}

export function CartProvider({children}: {children: React.ReactNode}) {
  const [items, setItems] = useState<CartItem[]>(() => loadStoredCart());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [items]);

  const totals = useMemo(() => calculateCartTotals(items), [items]);

  const openCart = useCallback(() => {
    setIsCheckoutOpen(false);
    setIsCartOpen(true);
  }, []);

  const closeCart = useCallback(() => {
    setIsCartOpen(false);
  }, []);

  const openCheckout = useCallback(() => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  }, []);

  const closeCheckout = useCallback(() => {
    setIsCheckoutOpen(false);
  }, []);

  const addSignatureBurger = useCallback((product: BurgerProduct, quantity = 1) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.type === 'signature' && item.productId === product.id,
      );
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex ? {...item, quantity: item.quantity + quantity} : item,
        );
      }
      return [
        ...prev,
        {
          id: `sig-${product.id}`,
          type: 'signature',
          productId: product.id,
          name: product.name,
          unitPrice: product.price,
          quantity,
          details: [product.descriptor],
          mediaKey: product.mediaKey,
        },
      ];
    });
  }, []);

  const addCustomBurger = useCallback((config: CustomBurgerConfig) => {
    const unitPrice = calculateCustomBurgerPrice(config);
    const details = formatCustomBurgerSummary(config);
    const configKey = JSON.stringify(config);

    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.type === 'custom' && JSON.stringify(item.customConfig) === configKey,
      );
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex ? {...item, quantity: item.quantity + 1} : item,
        );
      }
      return [
        ...prev,
        {
          id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          type: 'custom',
          name: 'CUSTOM BURNT STACK',
          unitPrice,
          quantity: 1,
          details,
          customConfig: config,
        },
      ];
    });
  }, []);

  const updateItemQuantity = useCallback((itemId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === itemId ? {...item, quantity: item.quantity + delta} : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const removeItem = useCallback((itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const value: CartContextValue = {
    items,
    ...totals,
    isCartOpen,
    isCheckoutOpen,
    openCart,
    closeCart,
    openCheckout,
    closeCheckout,
    addSignatureBurger,
    addCustomBurger,
    updateItemQuantity,
    removeItem,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
