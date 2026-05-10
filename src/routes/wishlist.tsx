import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/Layout";
import { IMG } from "@/lib/images";
import { useFavorites } from "@/hooks/use-favorites";
import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { Heart, ShoppingBag } from "lucide-react";

export const Route = createFileRoute("/wishlist")({
  head: () => ({ meta: [{ title: "Favorites — EASTERN" }] }),
  component: Wishlist,
});

function Wishlist() {
  const { user, loading } = useAuth();
  const { favorites, toggle } = useFavorites();
  const cart = useCart();
  const nav = useNavigate();

  return (
    <Layout>
      <PageHeader eyebrow="Saved" title="Pieces to live with, one day." image={IMG.detail3} />
      <section className="mx-auto max-w-[1600px] px-6 py-24 lg:px-12">
        {loading ? null : !user ? (
          <div className="rounded-2xl border border-border p-16 text-center">
            <p className="text-[10px] uppercase tracking-[0.5em] text-accent">Sign in required</p>
            <h2 className="mt-4 font-display text-3xl">Save pieces to your favorites.</h2>
            <Link
              to="/login"
              className="mt-8 inline-block rounded-full bg-accent px-8 py-3 text-xs uppercase tracking-[0.3em] text-accent-foreground"
            >
              Sign in
            </Link>
          </div>
        ) : favorites.length === 0 ? (
          <div className="rounded-2xl border border-border p-16 text-center">
            <Heart size={32} className="mx-auto text-accent" />
            <h2 className="mt-6 font-display text-3xl">No favorites yet.</h2>
            <p className="mt-2 text-sm text-muted-foreground">Tap the heart on any piece to save it here.</p>
            <Link to="/collections" className="mt-8 inline-block text-xs uppercase tracking-[0.3em] text-accent hover:underline">
              Browse collections →
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {favorites.map((f) => (
              <div key={f.id} className="group">
                <Link to="/product/$id" params={{ id: f.product_id }} className="block">
                  <div className="img-zoom relative aspect-[4/5] overflow-hidden rounded-2xl bg-card">
                    <img src={f.product_image} alt={f.product_name} className="absolute inset-0 h-full w-full object-cover" />
                  </div>
                </Link>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-accent">{f.product_category}</p>
                    <h3 className="mt-1 font-display text-xl">{f.product_name}</h3>
                  </div>
                  <p className="text-sm tabular-nums text-muted-foreground">${formatPrice(Number(f.product_price))}</p>
                </div>
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => { cart.add(f.product_id); nav({ to: "/cart" }); }}
                    className="flex-1 rounded-full bg-accent px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-accent-foreground"
                  >
                    <ShoppingBag size={12} className="mr-2 inline" /> Add to cart
                  </button>
                  <button
                    onClick={() => toggle(f.product_id)}
                    aria-label="Remove"
                    className="rounded-full border border-border p-2 text-muted-foreground hover:border-destructive hover:text-destructive"
                  >
                    <Heart size={14} fill="currentColor" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
}
