import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, Play, Star } from "lucide-react";
import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { IMG, COLLECTIONS, PRODUCTS } from "@/lib/images";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EASTERN Furniture — Heirloom Luxury for Modern Interiors" },
      { name: "description", content: "Discover EASTERN — bespoke luxury furniture, premium sofas, kitchens, offices and interior design crafted for connoisseurs." },
      { property: "og:title", content: "EASTERN Furniture — Heirloom Luxury" },
      { property: "og:description", content: "Bespoke luxury furniture & interior design crafted for connoisseurs." },
      { property: "og:image", content: IMG.hero1 },
    ],
  }),
  component: Home,
});

const SLIDES = [
  { img: IMG.hero1, eyebrow: "Spring Collection 2026", title: "Quiet luxury, sculpted by hand." },
  { img: IMG.hero2, eyebrow: "Atelier Series", title: "Heirloom pieces, designed to outlast trends." },
  { img: IMG.hero3, eyebrow: "Bespoke Interiors", title: "Spaces composed like a private symphony." },
  { img: IMG.hero4, eyebrow: "Master Craftsmanship", title: "Where wood becomes architecture." },
];

function Home() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive((i) => (i + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <Layout>
      {/* HERO SLIDER */}
      <section className="relative h-[100svh] w-full overflow-hidden">
        {SLIDES.map((s, i) => (
          <motion.div
            key={i}
            initial={false}
            animate={{ opacity: i === active ? 1 : 0, scale: i === active ? 1 : 1.08 }}
            transition={{ duration: 1.6, ease: [0.7, 0, 0.3, 1] }}
            className="absolute inset-0"
          >
            <img src={s.img} alt={s.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/10 to-background" />
          </motion.div>
        ))}

        <div className="relative mx-auto flex h-full max-w-[1600px] flex-col justify-end px-6 pb-32 lg:px-12">
          <motion.p
            key={`e-${active}`}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="text-[10px] uppercase tracking-[0.5em] text-accent"
          >{SLIDES[active].eyebrow}</motion.p>
          <motion.h1
            key={`t-${active}`}
            initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
            className="mt-6 max-w-5xl font-display text-6xl leading-[0.95] text-balance md:text-8xl lg:text-[8.5rem]"
          >{SLIDES[active].title}</motion.h1>

          <div className="mt-12 flex flex-wrap items-center gap-5">
            <Link to="/collections" className="group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 text-xs uppercase tracking-[0.3em] text-accent-foreground transition hover:bg-foreground hover:text-background">
              Explore Collection
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <button className="group inline-flex items-center gap-3 rounded-full border border-foreground/30 px-7 py-4 text-xs uppercase tracking-[0.3em] text-foreground transition hover:border-accent hover:text-accent">
              <Play size={14} /> Watch the Film
            </button>
          </div>

          {/* Slider indicator */}
          <div className="mt-16 flex items-center gap-3">
            {SLIDES.map((_, i) => (
              <button key={i} onClick={() => setActive(i)} className="h-px w-12 overflow-hidden bg-foreground/20" aria-label={`Slide ${i + 1}`}>
                <motion.div
                  initial={false}
                  animate={{ scaleX: i === active ? 1 : 0 }}
                  transition={{ duration: i === active ? 6 : 0.3, ease: "linear" }}
                  className="h-full origin-left bg-accent"
                />
              </button>
            ))}
            <span className="ml-4 text-xs tabular-nums text-muted-foreground">
              {String(active + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 hidden text-right text-[10px] uppercase tracking-[0.4em] text-muted-foreground lg:block">
          <p>Scroll</p>
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="mx-auto mt-2 h-8 w-px bg-accent" />
        </div>
      </section>

      {/* MARQUEE */}
      <section className="overflow-hidden border-y border-border py-6">
        <div className="flex w-max marquee gap-16 whitespace-nowrap">
          {[...Array(2)].map((_, k) => (
            <div key={k} className="flex gap-16">
              {["Bespoke Atelier", "Italian Walnut", "Hand-stitched Leather", "Carrara Marble", "Lifetime Guarantee", "Global Delivery", "Sustainable Sourcing"].map((t, i) => (
                <span key={i} className="font-display text-2xl uppercase tracking-[0.3em] text-muted-foreground">
                  {t} <span className="ml-16 text-accent">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="mx-auto max-w-[1600px] px-6 py-32 lg:px-12">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}
          >
            <p className="text-[10px] uppercase tracking-[0.5em] text-accent">Our Atelier</p>
            <h2 className="mt-6 font-display text-5xl leading-tight md:text-7xl">
              A devotion to <em className="text-gradient-gold not-italic">slow craft</em> in a world of haste.
            </h2>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
              For thirty-eight years, EASTERN has gathered the world's finest artisans —
              cabinetmakers in Brianza, leather-cutters in Florence, marble-setters in Carrara —
              to compose furniture that becomes part of a family's history.
            </p>
            <Link to="/about" className="mt-10 inline-block border-b border-accent pb-1 text-xs uppercase tracking-[0.3em] text-foreground hover:text-accent">
              Read our story →
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.1 }}
            className="img-zoom luxe-shadow relative aspect-[4/5] overflow-hidden rounded-3xl"
          >
            <img src={IMG.interior1} alt="Atelier" className="h-full w-full object-cover" />
          </motion.div>
        </div>
      </section>

      {/* FEATURED COLLECTIONS */}
      <section className="mx-auto max-w-[1600px] px-6 pb-32 lg:px-12">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.5em] text-accent">Collections</p>
            <h2 className="mt-4 font-display text-5xl md:text-6xl">Curated for connoisseurs.</h2>
          </div>
          <Link to="/collections" className="hidden text-xs uppercase tracking-[0.3em] text-foreground hover:text-accent md:inline-block">
            View All →
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {COLLECTIONS.slice(0, 4).map((c, i) => (
            <motion.div
              key={c.slug}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <Link to="/collections/$slug" params={{ slug: c.slug }} className="img-zoom group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-card">
                <img src={c.img} alt={c.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div className="absolute inset-x-5 bottom-5">
                  <p className="text-[10px] uppercase tracking-[0.4em] text-accent">{c.count} pieces</p>
                  <h3 className="mt-2 font-display text-2xl text-foreground">{c.title}</h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* IMAGE GRID — ASYMMETRIC */}
      <section className="mx-auto max-w-[1600px] px-6 pb-32 lg:px-12">
        <div className="grid grid-cols-12 gap-5">
          <div className="col-span-12 md:col-span-7">
            <div className="img-zoom relative aspect-[4/3] overflow-hidden rounded-3xl">
              <img src={IMG.interior2} alt="" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="col-span-12 space-y-5 md:col-span-5">
            <div className="img-zoom relative aspect-[4/3] overflow-hidden rounded-3xl">
              <img src={IMG.interior3} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="rounded-3xl bg-card p-10">
              <p className="text-[10px] uppercase tracking-[0.5em] text-accent">Interior Design</p>
              <h3 className="mt-4 font-display text-3xl">Spaces that speak in whispers.</h3>
              <p className="mt-4 text-sm text-muted-foreground">From concept to keys, our interior practice composes residences across four continents.</p>
              <Link to="/interior-design" className="mt-6 inline-block border-b border-accent pb-1 text-xs uppercase tracking-[0.3em]">
                Discover →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="mx-auto max-w-[1600px] px-6 pb-32 lg:px-12">
        <div className="mb-12">
          <p className="text-[10px] uppercase tracking-[0.5em] text-accent">New Arrivals</p>
          <h2 className="mt-4 font-display text-5xl md:text-6xl">Just into the showroom.</h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.slice(0, 4).map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      {/* VIDEO / CINEMATIC */}
      <section className="relative mx-auto max-w-[1800px] px-6 pb-32 lg:px-12">
        <div className="img-zoom relative aspect-[21/9] overflow-hidden rounded-3xl">
          <img src={IMG.showroom} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 flex items-center justify-center bg-background/30">
            <button className="group flex items-center gap-4 glass rounded-full px-8 py-5 text-sm uppercase tracking-[0.3em] transition hover:bg-accent hover:text-accent-foreground">
              <Play size={18} className="fill-current" /> Inside the Atelier
            </button>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-[1200px] px-6 pb-32 lg:px-12">
        <div className="text-center">
          <p className="text-[10px] uppercase tracking-[0.5em] text-accent">Voices</p>
          <div className="mx-auto mt-10 max-w-3xl">
            <div className="flex justify-center gap-1 text-accent">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} className="fill-current" />)}
            </div>
            <blockquote className="mt-6 font-display text-3xl leading-snug text-foreground md:text-5xl">
              "Living with EASTERN is like living inside a perfectly composed sentence — every word in its place."
            </blockquote>
            <p className="mt-8 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Isabelle Marchand · AD France
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1600px] px-6 pb-32 lg:px-12">
        <div className="relative overflow-hidden rounded-3xl bg-card p-12 md:p-20">
          <div className="absolute inset-0">
            <img src={IMG.interior4} alt="" className="h-full w-full object-cover opacity-30" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
          </div>
          <div className="relative max-w-xl">
            <p className="text-[10px] uppercase tracking-[0.5em] text-accent">Bespoke</p>
            <h2 className="mt-4 font-display text-5xl leading-tight md:text-6xl">
              Compose a piece that is uniquely yours.
            </h2>
            <p className="mt-6 text-muted-foreground">
              Our master craftsmen co-create singular furniture in dialogue with your space, your story, your stone.
            </p>
            <Link to="/custom-furniture" className="mt-10 inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 text-xs uppercase tracking-[0.3em] text-accent-foreground transition hover:bg-foreground hover:text-background">
              Begin a Commission <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
