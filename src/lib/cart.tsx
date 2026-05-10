import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { PRODUCTS } from "./images";

export type CartItem = { id: string; qty: number };
type Product = (typeof PRODUCTS)[number];

type CartCtx = {
  items: CartItem[];
  add: (id: string) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  detailed: (Product & { qty: number })[];
  total: number;
  count: number;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "eastern-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setHydrated(true);
  }, []);
  useEffect(() => {
    if (hydrated) localStorage.setItem(KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const add = (id: string) =>
    setItems((prev) => {
      const ex = prev.find((i) => i.id === id);
      return ex ? prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)) : [...prev, { id, qty: 1 }];
    });
  const remove = (id: string) => setItems((prev) => prev.filter((i) => i.id !== id));
  const setQty = (id: string, qty: number) =>
    setItems((prev) => (qty <= 0 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, qty } : i))));
  const clear = () => setItems([]);

  const detailed = items
    .map((i) => {
      const p = PRODUCTS.find((p) => p.id === i.id);
      return p ? { ...p, qty: i.qty } : null;
    })
    .filter(Boolean) as (Product & { qty: number })[];
  const total = detailed.reduce((s, p) => s + p.price * p.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);

  return <Ctx.Provider value={{ items, add, remove, setQty, clear, detailed, total, count }}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("CartProvider missing");
  return c;
}
