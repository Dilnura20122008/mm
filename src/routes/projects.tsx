import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/Layout";
import { IMG } from "@/lib/images";
import { motion } from "framer-motion";

const PROJECTS = [
  { title: "Lake House, Como", year: "2025", img: IMG.interior1, tag: "Residential" },
  { title: "Penthouse, Manhattan", year: "2025", img: IMG.interior2, tag: "Residential" },
  { title: "Boutique Hotel, Kyoto", year: "2024", img: IMG.interior3, tag: "Hospitality" },
  { title: "Villa, Saint-Tropez", year: "2024", img: IMG.interior4, tag: "Residential" },
  { title: "Headquarters, London", year: "2023", img: IMG.office1, tag: "Corporate" },
  { title: "Townhouse, Paris", year: "2023", img: IMG.living1, tag: "Residential" },
];

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — EASTERN Furniture" },
      { name: "description", content: "A selection of bespoke residential and hospitality projects designed and furnished by EASTERN." },
      { property: "og:title", content: "Projects — EASTERN" },
      { property: "og:image", content: IMG.interior2 },
    ],
  }),
  component: Projects,
});

function Projects() {
  return (
    <Layout>
      <PageHeader eyebrow="Selected Works" title="Houses we've helped become homes." image={IMG.interior2} />
      <section className="mx-auto max-w-[1600px] px-6 py-24 lg:px-12">
        <div className="space-y-32">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9 }}
              className={`grid items-center gap-10 lg:grid-cols-12 ${i % 2 ? "lg:[&>div:first-child]:order-2" : ""}`}
            >
              <div className="img-zoom relative aspect-[4/5] overflow-hidden rounded-3xl lg:col-span-7"><img src={p.img} alt={p.title} className="h-full w-full object-cover" /></div>
              <div className="lg:col-span-5">
                <p className="text-[10px] uppercase tracking-[0.4em] text-accent">{p.tag} · {p.year}</p>
                <h2 className="mt-4 font-display text-5xl leading-tight">{p.title}</h2>
                <p className="mt-6 text-muted-foreground">A complete curation of furniture, lighting and finishes — composed in dialogue with the architecture and the light of the place.</p>
                <Link to="/contact" className="mt-8 inline-block border-b border-accent pb-1 text-xs uppercase tracking-[0.3em]">Discuss your project →</Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
