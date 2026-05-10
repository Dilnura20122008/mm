import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/Layout";
import { IMG } from "@/lib/images";

export const Route = createFileRoute("/interior-design")({
  head: () => ({
    meta: [
      { title: "Interior Design — EASTERN" },
      { name: "description", content: "EASTERN's interior design practice — concept, curation and complete turnkey delivery." },
      { property: "og:title", content: "Interior Design — EASTERN" },
      { property: "og:image", content: IMG.interior4 },
    ],
  }),
  component: InteriorDesign,
});

const STEPS = [
  ["Conversation", "We listen — to your space, your light, your life."],
  ["Concept", "Mood, materials and a sketched composition."],
  ["Curation", "Furniture, art, lighting, finishes — every choice considered."],
  ["Composition", "We deliver, install, and stay until the room sings."],
];

function InteriorDesign() {
  return (
    <Layout>
      <PageHeader eyebrow="Studio" title="Interiors composed like music." subtitle="A complete design practice operating between Milan, New York and Tokyo." image={IMG.interior4} />
      <section className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([t, d], i) => (
            <div key={t} className="border-t border-border pt-6">
              <p className="font-display text-4xl text-gradient-gold">0{i + 1}</p>
              <h3 className="mt-4 font-display text-2xl">{t}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-24 grid gap-5 lg:grid-cols-3">
          <div className="img-zoom relative aspect-[3/4] overflow-hidden rounded-3xl lg:row-span-2"><img src={IMG.interior1} alt="" className="h-full w-full object-cover" /></div>
          <div className="img-zoom relative aspect-[4/3] overflow-hidden rounded-3xl lg:col-span-2"><img src={IMG.interior2} alt="" className="h-full w-full object-cover" /></div>
          <div className="img-zoom relative aspect-square overflow-hidden rounded-3xl"><img src={IMG.detail1} alt="" className="h-full w-full object-cover" /></div>
          <div className="img-zoom relative aspect-square overflow-hidden rounded-3xl"><img src={IMG.detail2} alt="" className="h-full w-full object-cover" /></div>
        </div>
        <div className="mt-20 text-center">
          <Link to="/contact" className="inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 text-xs uppercase tracking-[0.3em] text-accent-foreground transition hover:bg-foreground hover:text-background">Begin a project →</Link>
        </div>
      </section>
    </Layout>
  );
}
