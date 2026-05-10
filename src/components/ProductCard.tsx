import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, ShoppingBag } from "lucide-react";
import { PRODUCTS } from "@/lib/images";
import { useFavorites } from "@/hooks/use-favorites";
import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { toast } from "sonner";

export function ProductCard({ p }: { p: typeof PRODUCTS[number] }) {
  const { user } = useAuth();
  const { isFavorited, toggle } = useFavorites();
  const cart = useCart();
  const fav = user ? isFavorited(p.id) : false;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
      className="group"
    >
      <Link to="/product/$id" params={{ id: p.id }} className="block">
        <div className="img-zoom relative aspect-[4/5] overflow-hidden rounded-2xl bg-card">
          <img src={p.img} alt={p.name} className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700 group-hover:opacity-0" />
          <img src={p.alt} alt="" className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
          <button
            aria-label="Favorite"
            onClick={(e) => {
              e.preventDefault();
              if (!user) return toast.error("Sign in to save favorites.");
              toggle(p.id);
            }}
            className={`absolute right-4 top-4 rounded-full glass p-2.5 transition-all duration-500 group-hover:opacity-100 ${
              fav ? "text-accent opacity-100" : "text-foreground opacity-0"
            }`}
          >
            <Heart size={14} fill={fav ? "currentColor" : "none"} />
          </button>
          <button
            aria-label="Add to cart"
            onClick={(e) => { e.preventDefault(); cart.add(p.id); toast.success(`${p.name} added to cart`); }}
            className="absolute left-4 top-4 rounded-full glass p-2.5 text-foreground opacity-0 transition-all duration-500 group-hover:opacity-100"
          >
            <ShoppingBag size={14} />
          </button>
          <div className="absolute inset-x-4 bottom-4 translate-y-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <div className="glass rounded-xl px-4 py-3 text-center text-xs uppercase tracking-[0.3em] text-foreground">
              View Piece →
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-accent">{p.category}</p>
            <h3 className="mt-1 font-display text-xl text-foreground">{p.name}</h3>
          </div>
          <p className="text-sm tabular-nums text-muted-foreground">${formatPrice(p.price)}</p>
        </div>
      </Link>
    </motion.div>
  );
}
