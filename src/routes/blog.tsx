import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/Layout";
import { IMG } from "@/lib/images";

const POSTS = [
  { slug: "1", title: "The Quiet Return of Bouclé", img: IMG.blog1, date: "May 2026", read: "5 min" },
  { slug: "2", title: "Inside the Brianza Atelier", img: IMG.blog2, date: "Apr 2026", read: "8 min" },
  { slug: "3", title: "On Living with Heirlooms", img: IMG.blog3, date: "Mar 2026", read: "6 min" },
  { slug: "4", title: "Walnut, Oak, Ebony — A Field Guide", img: IMG.detail2, date: "Feb 2026", read: "9 min" },
];

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Journal — EASTERN Furniture" },
      { name: "description", content: "Slow dispatches on craft, design and the art of living, from EASTERN's editors." },
      { property: "og:title", content: "Journal — EASTERN" },
      { property: "og:image", content: IMG.blog1 },
    ],
  }),
  component: Blog,
});

function Blog() {
  return (
    <Layout>
      <PageHeader eyebrow="Journal" title="Dispatches from the atelier." image={IMG.blog2} />
      <section className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2">
          {POSTS.map((p) => (
            <Link key={p.slug} to="/blog" className="group block">
              <div className="img-zoom aspect-[4/3] overflow-hidden rounded-3xl"><img src={p.img} alt={p.title} className="h-full w-full object-cover" /></div>
              <p className="mt-6 text-[10px] uppercase tracking-[0.4em] text-accent">{p.date} · {p.read}</p>
              <h3 className="mt-3 font-display text-3xl transition-colors group-hover:text-accent">{p.title}</h3>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
}
