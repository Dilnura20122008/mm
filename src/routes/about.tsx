import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/Layout";
import { IMG } from "@/lib/images";
import { motion } from "framer-motion";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — EASTERN Furniture" },
      { name: "description", content: "Since 1987, EASTERN has crafted heirloom furniture in Italy — a quiet rebellion against haste." },
      { property: "og:title", content: "About EASTERN" },
      { property: "og:image", content: IMG.interior1 },
    ],
  }),
  component: About,
});

const VALUES = [
  ["1987", "Founded in Brianza, Italy."],
  ["38", "Years of master craftsmanship."],
  ["120+", "Artisans in our atelier."],
  ["62", "Countries delivered to."],
];

function About() {
  return (
    <Layout>
      <PageHeader eyebrow="The House" title="A house of patience and proportion." subtitle="EASTERN was founded on a simple conviction — that a chair, a table, a bed, deserves the devotion of an entire lifetime." image={IMG.interior1} />

      <section className="mx-auto max-w-[1200px] px-6 py-32 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2">
          <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-display text-3xl leading-snug">
            What began as a workshop above a Milanese bakery is today a global atelier — yet our pace, our hands, our quiet, remain unchanged.
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-lg leading-relaxed text-muted-foreground">
            Each EASTERN piece is shaped by no fewer than seven hands — from the timber-cutter in Slovenia to the upholsterer in Florence,
            from the brass-finisher in Como to the family who, finally, calls it theirs.
          </motion.p>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 pb-32 lg:px-12">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <div className="img-zoom relative col-span-1 aspect-[4/5] overflow-hidden rounded-3xl lg:col-span-2 lg:aspect-[16/10]"><img src={IMG.interior2} alt="" className="h-full w-full object-cover" /></div>
          <div className="img-zoom relative aspect-[4/5] overflow-hidden rounded-3xl"><img src={IMG.detail2} alt="" className="h-full w-full object-cover" /></div>
          <div className="img-zoom relative aspect-[4/5] overflow-hidden rounded-3xl"><img src={IMG.interior4} alt="" className="h-full w-full object-cover" /></div>
          <div className="img-zoom relative col-span-1 aspect-[4/5] overflow-hidden rounded-3xl lg:col-span-2 lg:aspect-[16/10]"><img src={IMG.interior3} alt="" className="h-full w-full object-cover" /></div>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 pb-32 lg:px-12">
        <div className="grid gap-12 border-y border-border py-20 md:grid-cols-4">
          {VALUES.map(([n, t]) => (
            <div key={n} className="text-center">
              <p className="font-display text-6xl text-gradient-gold">{n}</p>
              <p className="mt-3 text-sm text-muted-foreground">{t}</p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
