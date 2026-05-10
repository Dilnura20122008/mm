import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { PRODUCTS, type ColorVariant } from "@/lib/images";
import { motion } from "framer-motion";
import { Heart, Shield, Truck, Sparkles, Check } from "lucide-react";
import { formatPrice } from "@/lib/format";
import { useState } from "react";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const p = PRODUCTS.find((x) => x.id === params.id);
    if (!p) throw notFound();
    return { p };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.p.name ?? "Piece"} — EASTERN Furniture` },
      { name: "description", content: `${loaderData?.p.name} — handcrafted ${loaderData?.p.category.toLowerCase()} by EASTERN.` },
      { property: "og:title", content: loaderData?.p.name },
      { property: "og:image", content: loaderData?.p.img },
    ],
  }),
  notFoundComponent: () => <Layout><div className="p-20 text-center"><h1 className="font-display text-4xl">Piece not found</h1></div></Layout>,
  errorComponent: ({ error }) => <Layout><div className="p-20 text-center">{error.message}</div></Layout>,
  component: ProductPage,
});

function ProductPage() {
  const { p } = Route.useLoaderData();
  const [colorIdx, setColorIdx] = useState(0);
  const activeColor = p.colors[colorIdx];
  return (
    <Layout>
      <section className="mx-auto max-w-[1600px] px-6 pb-24 pt-32 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="space-y-4">
            <motion.div
              key={activeColor.img}
              initial={{ opacity: 0.4, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="img-zoom relative aspect-square overflow-hidden rounded-3xl"
            >
              <img src={activeColor.img} className="h-full w-full object-cover" alt={`${p.name} in ${activeColor.name}`} />
            </motion.div>
            <div className="grid grid-cols-2 gap-4">
              {p.colors.filter((_c: ColorVariant, i: number) => i !== colorIdx).slice(0, 2).map((c: ColorVariant) => (
                <button
                  key={c.name}
                  onClick={() => setColorIdx(p.colors.findIndex((x: ColorVariant) => x.name === c.name))}
                  className="img-zoom relative aspect-square overflow-hidden rounded-2xl"
                >
                  <img src={c.img} className="h-full w-full object-cover" alt={c.name} />
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-[10px] uppercase tracking-[0.5em] text-accent">{p.category}</p>
            <h1 className="mt-4 font-display text-5xl leading-tight md:text-6xl">{p.name}</h1>
            <p className="mt-6 text-3xl tabular-nums text-foreground">${formatPrice(p.price)}</p>
            <p className="mt-8 leading-relaxed text-muted-foreground">
              Composed in our Brianza atelier from solid European walnut and hand-stitched Tuscan leather.
              The {p.name} is a study in restraint — every joint mortised, every curve pencilled then planed by hand.
            </p>

            <div className="mt-10 space-y-5">
              <div>
                <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Color — <span className="text-foreground">{activeColor.name}</span>
                </p>
                <div className="flex gap-4">
                  {p.colors.map((c: ColorVariant, i: number) => (
                    <button
                      key={c.name}
                      onClick={() => setColorIdx(i)}
                      aria-label={c.name}
                      className={`relative h-12 w-12 rounded-full border-2 transition ${i === colorIdx ? "border-accent scale-110" : "border-border hover:border-accent"}`}
                      style={{ background: c.hex }}
                    >
                      {i === colorIdx && (
                        <Check size={16} className="absolute inset-0 m-auto text-white drop-shadow" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-10 flex gap-3">
              <button className="flex-1 rounded-full bg-accent py-4 text-xs uppercase tracking-[0.3em] text-accent-foreground transition hover:bg-foreground hover:text-background">
                Add to Cart
              </button>
              <button aria-label="Wishlist" className="rounded-full border border-border p-4 transition hover:border-accent hover:text-accent">
                <Heart size={16} />
              </button>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-8 text-xs">
              {[[Shield, "Lifetime guarantee"], [Truck, "White-glove delivery"], [Sparkles, "Made to order"]].map(([I, t], i) => {
                const Icon = I as any;
                return (
                  <div key={i} className="text-center">
                    <Icon size={18} className="mx-auto text-accent" />
                    <p className="mt-2 uppercase tracking-[0.2em] text-muted-foreground">{t as string}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 pb-24 lg:px-12">
        <h2 className="mb-10 font-display text-4xl">You may also love</h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.filter((x) => x.id !== p.id).slice(0, 4).map((p) => (
            <Link key={p.id} to="/product/$id" params={{ id: p.id }} className="img-zoom group block">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl"><img src={p.img} alt={p.name} className="h-full w-full object-cover" /></div>
              <h3 className="mt-3 font-display text-lg">{p.name}</h3>
              <p className="text-sm text-muted-foreground">${formatPrice(p.price)}</p>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
}
