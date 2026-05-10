import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { PRODUCTS, IMG } from "@/lib/images";
import { motion } from "framer-motion";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";
import { ShoppingBag } from "lucide-react";

export const Route = createFileRoute("/looks")({
  head: () => ({
    meta: [
      { title: "Shop the Look — Curated Room Sets — EASTERN" },
      { name: "description", content: "Curated dining, living and office room sets — order the entire look in one click." },
      { property: "og:title", content: "Shop the Look — EASTERN" },
      { property: "og:description", content: "Complete room sets, professionally styled." },
    ],
  }),
  component: LooksPage,
});

type Slot = { productId: string; qty: number; role: string };
type Look = {
  id: string;
  title: string;
  subtitle: string;
  hero: string;
  blurb: string;
  slots: Slot[];
};

const find = (id: string) => PRODUCTS.find((p) => p.id === id)!;

const LOOKS: Look[] = [
  {
    id: "dining-six",
    title: "The Six-Seat Dining",
    subtitle: "Dining Room",
    hero: IMG.dining1,
    blurb: "One sculptural oak table, six velvet dune chairs. The everyday banquet.",
    slots: [
      { productId: "p3", qty: 1, role: "Dining Table" },
      { productId: "p2", qty: 6, role: "Dining Chair" },
    ],
  },
  {
    id: "living-noir",
    title: "Noir Living Room",
    subtitle: "Living Room",
    hero: IMG.living1,
    blurb: "A sectional anchor, a lounge sofa, a sculptural table. Built for long evenings.",
    slots: [
      { productId: "p8", qty: 1, role: "Sectional" },
      { productId: "p1", qty: 1, role: "Lounge Sofa" },
      { productId: "p3", qty: 1, role: "Coffee Table" },
      { productId: "p2", qty: 2, role: "Accent Chair" },
    ],
  },
  {
    id: "office-walnut",
    title: "Walnut Atelier Office",
    subtitle: "Home Office",
    hero: IMG.office1,
    blurb: "Executive walnut desk, a velvet chair, a side table for the espresso.",
    slots: [
      { productId: "p6", qty: 1, role: "Desk" },
      { productId: "p2", qty: 1, role: "Chair" },
      { productId: "p3", qty: 1, role: "Side Table" },
    ],
  },
];

function LookCard({ look }: { look: Look }) {
  const { add } = useCart();
  const items = look.slots.map((s) => ({ ...s, product: find(s.productId) }));
  const total = items.reduce((sum, it) => sum + it.product.price * it.qty, 0);

  const addAll = () => {
    items.forEach((it) => {
      for (let i = 0; i < it.qty; i++) add(it.product.id);
    });
    toast.success(`${look.title} added to cart.`);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
      className="overflow-hidden rounded-3xl border border-border bg-card"
    >
      <div className="grid lg:grid-cols-2">
        <div className="img-zoom relative aspect-[4/3] overflow-hidden lg:aspect-auto">
          <img src={look.hero} alt={look.title} className="h-full w-full object-cover" />
        </div>
        <div className="flex flex-col justify-between p-8 lg:p-12">
          <div>
            <p className="text-[10px] uppercase tracking-[0.5em] text-accent">{look.subtitle}</p>
            <h2 className="mt-3 font-display text-4xl leading-tight md:text-5xl">{look.title}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{look.blurb}</p>
            <ul className="mt-8 divide-y divide-border border-y border-border">
              {items.map((it) => (
                <li key={it.productId} className="flex items-center gap-4 py-4">
                  <Link to="/product/$id" params={{ id: it.productId }} className="img-zoom block h-16 w-16 overflow-hidden rounded-lg">
                    <img src={it.product.img} alt={it.product.name} className="h-full w-full object-cover" />
                  </Link>
                  <div className="flex-1">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{it.role}</p>
                    <Link to="/product/$id" params={{ id: it.productId }} className="font-display text-lg hover:text-accent">
                      {it.product.name}
                    </Link>
                  </div>
                  <div className="text-right text-sm">
                    <p className="text-muted-foreground">×{it.qty}</p>
                    <p className="tabular-nums">${formatPrice(it.product.price * it.qty)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Set total</p>
              <p className="font-display text-3xl tabular-nums">${formatPrice(total)}</p>
            </div>
            <button
              onClick={addAll}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-xs uppercase tracking-[0.3em] text-accent-foreground transition hover:bg-foreground hover:text-background"
            >
              <ShoppingBag size={14} /> Shop the look
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function LooksPage() {
  return (
    <Layout>
      <section className="mx-auto max-w-[1600px] px-6 pb-24 pt-32 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <p className="text-[10px] uppercase tracking-[0.5em] text-accent">Shop the Look</p>
          <h1 className="mt-4 font-display text-5xl leading-tight md:text-7xl">Curated room sets, ready to order.</h1>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Each look is composed by our atelier — a complete room in one click, from the table to the last chair.
          </p>
        </motion.div>

        <div className="mt-16 space-y-12">
          {LOOKS.map((l) => (
            <LookCard key={l.id} look={l} />
          ))}
        </div>
      </section>
    </Layout>
  );
}
