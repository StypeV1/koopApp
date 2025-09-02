import React, { createContext, useContext, useMemo, useState } from 'react';
import { Product } from '../domain/models';

type CartItem = { product: Product; qty: number };
type CartCtx = {
  items: Record<string, CartItem>;
  add: (p: Product) => void;
  inc: (id: string) => void;
  dec: (id: string) => void;
  remove: (id: string) => void;
  totalCount: number;
  totalPrice: number;
};

const Ctx = createContext<CartCtx | null>(null);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<Record<string, CartItem>>({});

  const add = (p: Product) =>
    setItems(prev => ({ ...prev, [p.id]: { product: p, qty: (prev[p.id]?.qty || 0) + 1 } }));

  const inc = (id: string) =>
    setItems(prev => ({ ...prev, [id]: { ...prev[id], qty: (prev[id]?.qty || 0) + 1 } }));

  const dec = (id: string) =>
    setItems(prev => {
      const row = prev[id];
      if (!row) return prev;
      const q = row.qty - 1;
      if (q <= 0) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: { ...row, qty: q } };
    });

  const remove = (id: string) =>
    setItems(prev => {
      const { [id]: _, ...rest } = prev;
      return rest;
    });

  const totalCount = useMemo(() => Object.values(items).reduce((a, it) => a + it.qty, 0), [items]);
  const totalPrice = useMemo(
    () => Object.values(items).reduce((a, it) => a + it.qty * it.product.price, 0),
    [items]
  );

  const value: CartCtx = { items, add, inc, dec, remove, totalCount, totalPrice };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useCart = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useCart must be used in CartProvider');
  return ctx;
};
