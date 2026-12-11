"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  addLine,
  type Cart,
  type CartLine,
  countItems,
  emptyCart,
  parseCart,
  removeLine,
  setGiftNote,
  setQuantity,
} from "../lib/cart";

const STORAGE_KEY = "blagom.cart.v1";

type CartContextValue = {
  cart: Cart;
  count: number;
  ready: boolean;
  add: (line: CartLine) => void;
  update: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  setNote: (note: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart>(emptyCart);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- читаємо localStorage лише після гідратації
    setCart(parseCart(window.localStorage.getItem(STORAGE_KEY)));
    setReady(true);
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setCart(parseCart(e.newValue));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const commit = useCallback((next: (c: Cart) => Cart) => {
    setCart((prev) => {
      const value = next(prev);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
      return value;
    });
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      ready,
      count: countItems(cart),
      add: (line) => commit((c) => addLine(c, line)),
      update: (key, q) => commit((c) => setQuantity(c, key, q)),
      remove: (key) => commit((c) => removeLine(c, key)),
      setNote: (note) => commit((c) => setGiftNote(c, note)),
      clear: () => commit(() => emptyCart),
    }),
    [cart, ready, commit],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart має використовуватись усередині <CartProvider>");
  return ctx;
}
