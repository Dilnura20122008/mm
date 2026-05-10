import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/Layout";
import { IMG } from "@/lib/images";
import { MapPin } from "lucide-react";

const SHOWROOMS = [
  { city: "Milan", address: "Via Brera 28", hours: "Mon–Sat · 10–19", img: IMG.showroom },
  { city: "New York", address: "423 Madison Ave", hours: "Mon–Sat · 10–19", img: IMG.interior2 },
  { city: "London", address: "12 Mount Street, Mayfair", hours: "Mon–Sat · 10–18", img: IMG.interior3 },
  { city: "Tokyo", address: "Aoyama 5-3-1", hours: "Tue–Sun · 11–20", img: IMG.interior4 },
  { city: "Paris", address: "8 Rue de Rivoli", hours: "Mon–Sat · 10–19", img: IMG.interior1 },
  { city: "Dubai", address: "DIFC, Gate Village 4", hours: "Sun–Thu · 10–22", img: IMG.living1 },
];

export const Route = createFileRoute("/showrooms")({
  head: () => ({
    meta: [
      { title: "Showrooms — EASTERN Furniture" },
      { name: "description", content: "Visit an EASTERN showroom in Milan, New York, London, Tokyo, Paris or Dubai." },
      { property: "og:title", content: "EASTERN Showrooms" },
      { property: "og:image", content: IMG.showroom },
    ],
  }),
  component: Showrooms,
});

function Showrooms() {
  return (
    <Layout>
      <PageHeader eyebrow="Visit" title="Six rooms around the world." image={IMG.showroom} />
      <section className="mx-auto max-w-[1600px] px-6 py-24 lg:px-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SHOWROOMS.map((s) => (
            <div key={s.city} className="group">
              <div className="img-zoom aspect-[4/5] overflow-hidden rounded-3xl"><img src={s.img} alt={s.city} className="h-full w-full object-cover" /></div>
              <div className="mt-5">
                <h3 className="font-display text-3xl">{s.city}</h3>
                <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground"><MapPin size={14} className="mt-0.5 text-accent" /> {s.address}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.hours}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
