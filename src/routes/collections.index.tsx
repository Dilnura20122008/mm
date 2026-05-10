import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/Layout";
import { COLLECTIONS, IMG } from "@/lib/images";
import { motion } from "framer-motion";

export const Route = createFileRoute("/collections/")({
  head: () => ({
    meta: [
      { title: "Collections — EASTERN Furniture" },
      { name: "description", content: "Explore EASTERN's curated furniture collections — sofas, kitchens, bedrooms, dining and more." },
      { property: "og:title", content: "Collections — EASTERN" },
      { property: "og:description", content: "Curated luxury furniture collections." },
      { property: "og:image", content: IMG.interior2 },
    ],
  }),
  component: CollectionsPage,
});

function CollectionsPage() {
  return (
    <Layout>
      <PageHeader eyebrow="Collections" title="A library of considered objects." subtitle="Eight chapters of furniture, each devoted to a room, a ritual, a way of living." image={IMG.interior2} />
      <section className="mx-auto max-w-[1600px] px-6 py-24 lg:px-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {COLLECTIONS.map((c, i) => (
            <motion.div key={c.slug}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.05 }}
            >
              <Link to="/collections/$slug" params={{ slug: c.slug }} className="img-zoom group relative block aspect-[4/5] overflow-hidden rounded-2xl">
                <img src={c.img} alt={c.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <div className="absolute inset-x-6 bottom-6">
                  <p className="text-[10px] uppercase tracking-[0.4em] text-accent">{c.count} pieces</p>
                  <h3 className="mt-2 font-display text-3xl">{c.title}</h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
