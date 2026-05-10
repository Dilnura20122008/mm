import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { Trash2, Minus, Plus } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Cart — EASTERN" }] }),
  component: Cart,
});

function Cart() {
  const { detailed, total, setQty, remove } = useCart();
  const nav = useNavigate();

  return (
    <Layout>
      <section className="mx-auto max-w-[1400px] px-6 pb-24 pt-32 lg:px-12">
        <h1 className="font-display text-5xl md:text-7xl">Your selection.</h1>

        {detailed.length === 0 ? (
          <div className="mt-16 rounded-2xl border border-border p-16 text-center">
            <p className="text-sm text-muted-foreground">Your cart is empty.</p>
            <Link to="/collections" className="mt-6 inline-block text-xs uppercase tracking-[0.3em] text-accent hover:underline">
              Browse collections →
            </Link>
          </div>
        ) : (
          <div className="mt-16 grid gap-12 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              {detailed.map((p) => (
                <div key={p.id} className="flex gap-6 border-b border-border pb-6">
                  <img src={p.img} className="h-32 w-32 rounded-2xl object-cover" alt={p.name} />
                  <div className="flex-1">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-accent">{p.category}</p>
                    <h3 className="mt-1 font-display text-2xl">{p.name}</h3>
                    <div className="mt-4 flex items-center gap-3">
                      <button onClick={() => setQty(p.id, p.qty - 1)} className="rounded-full border border-border p-1.5">
                        <Minus size={12} />
                      </button>
                      <span className="text-sm tabular-nums">{p.qty}</span>
                      <button onClick={() => setQty(p.id, p.qty + 1)} className="rounded-full border border-border p-1.5">
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="tabular-nums">${formatPrice(p.price * p.qty)}</p>
                    <button onClick={() => remove(p.id)} className="mt-4 text-muted-foreground hover:text-destructive">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <aside className="h-fit rounded-3xl bg-card p-8">
              <h3 className="font-display text-2xl">Summary</h3>
              <div className="mt-6 space-y-3 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="tabular-nums text-foreground">${formatPrice(total)}</span>
                </div>
                <div className="flex justify-between">
                  <span>White-glove delivery</span>
                  <span>Included</span>
                </div>
                <div className="flex justify-between border-t border-border pt-3 text-foreground">
                  <span>Total</span>
                  <span className="tabular-nums font-display text-xl">${formatPrice(total)}</span>
                </div>
              </div>
              <button
                onClick={() => nav({ to: "/checkout" })}
                className="mt-8 w-full rounded-full bg-accent py-4 text-xs uppercase tracking-[0.3em] text-accent-foreground transition hover:bg-foreground hover:text-background"
              >
                Proceed to Checkout
              </button>
              <Link to="/collections" className="mt-4 block text-center text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground">
                Continue browsing →
              </Link>
            </aside>
          </div>
        )}
      </section>
    </Layout>
  );
}
