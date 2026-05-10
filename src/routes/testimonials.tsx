import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/Layout";
import { IMG } from "@/lib/images";
import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const T = [
  { name: "Isabelle Marchand", title: "AD France", text: "Living with EASTERN is like living inside a perfectly composed sentence — every word in its place.", img: IMG.interior1 },
  { name: "Hiro Tanaka", title: "Architect, Tokyo", text: "Their craftsmanship is what we used to call 'invisible' — felt, never noticed. The highest possible compliment.", img: IMG.interior2 },
  { name: "Carla Vasquez", title: "Collector, Madrid", text: "I have furnished four homes with EASTERN and would not consider another house. They are family now.", img: IMG.interior3 },
];

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Testimonials — EASTERN Furniture" },
      { name: "description", content: "Voices from the homes, hotels and ateliers that live with EASTERN." },
      { property: "og:title", content: "Testimonials — EASTERN" },
      { property: "og:image", content: IMG.interior3 },
    ],
  }),
  component: Testimonials,
});

function Testimonials() {
  const [i, setI] = useState(0);
  const t = T[i];
  return (
    <Layout>
      <PageHeader eyebrow="Voices" title="Lived with, every day." image={IMG.interior3} />
      <section className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <AnimatePresence mode="wait">
            <motion.div key={`img-${i}`} initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
              <div className="img-zoom aspect-[4/5] overflow-hidden rounded-3xl"><img src={t.img} alt="" className="h-full w-full object-cover" /></div>
            </motion.div>
          </AnimatePresence>
          <div>
            <div className="flex gap-1 text-accent">{Array.from({ length: 5 }).map((_, k) => <Star key={k} size={14} className="fill-current" />)}</div>
            <AnimatePresence mode="wait">
              <motion.blockquote key={`q-${i}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="mt-6 font-display text-3xl leading-snug md:text-5xl">"{t.text}"</motion.blockquote>
            </AnimatePresence>
            <p className="mt-8 text-xs uppercase tracking-[0.3em] text-muted-foreground">{t.name} · {t.title}</p>
            <div className="mt-12 flex gap-3">
              <button onClick={() => setI((i - 1 + T.length) % T.length)} className="rounded-full border border-border p-3 transition hover:border-accent hover:text-accent"><ChevronLeft size={16} /></button>
              <button onClick={() => setI((i + 1) % T.length)} className="rounded-full border border-border p-3 transition hover:border-accent hover:text-accent"><ChevronRight size={16} /></button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
