import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/Layout";
import { IMG } from "@/lib/images";

export const Route = createFileRoute("/custom-furniture")({
  head: () => ({
    meta: [
      { title: "Bespoke — EASTERN Furniture" },
      { name: "description", content: "Commission a singular piece of furniture from EASTERN's master atelier." },
      { property: "og:title", content: "Bespoke — EASTERN" },
      { property: "og:image", content: IMG.detail1 },
    ],
  }),
  component: Custom,
});

function Custom() {
  return (
    <Layout>
      <PageHeader eyebrow="Bespoke" title="Furniture composed for one room, one life." subtitle="Forty commissions per year. Every one, irreplaceable." image={IMG.detail1} />
      <section className="mx-auto max-w-[1200px] px-6 py-24 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2">
          <p className="font-display text-3xl leading-snug">Every commission begins as a sketch on cartridge paper, and ends as something a family lives with for generations.</p>
          <div className="space-y-6 text-muted-foreground">
            <p>From a single dining table for a family in Aspen to a complete library composed for a townhouse in Belgravia, our atelier accepts roughly forty bespoke commissions per year.</p>
            <p>Lead times: 16 to 24 weeks. Concierge: by introduction.</p>
            <Link to="/contact" className="inline-block border-b border-accent pb-1 text-xs uppercase tracking-[0.3em] text-foreground">Request an introduction →</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
