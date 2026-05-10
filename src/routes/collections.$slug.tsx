import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { COLLECTIONS, PRODUCTS, IMG } from "@/lib/images";
import { Search, SlidersHorizontal } from "lucide-react";

export const Route = createFileRoute("/collections/$slug")({
  loader: ({ params }) => {
    const c = COLLECTIONS.find((x) => x.slug === params.slug);
    if (!c) throw notFound();
    return { c };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.c.title ?? "Collection"} — EASTERN Furniture` },
      { name: "description", content: `Discover the ${loaderData?.c.title} collection — ${loaderData?.c.count} curated pieces by EASTERN.` },
      { property: "og:title", content: `${loaderData?.c.title} — EASTERN` },
      { property: "og:image", content: loaderData?.c.img },
    ],
  }),
  notFoundComponent: () => (
    <Layout>
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl">Collection not found</h1>
          <Link to="/collections" className="mt-6 inline-block border-b border-accent text-xs uppercase tracking-[0.3em]">All collections →</Link>
        </div>
      </div>
    </Layout>
  ),
  errorComponent: ({ error }) => <Layout><div className="p-20 text-center"><p>{error.message}</p></div></Layout>,
  component: CollectionPage,
});

function CollectionPage() {
  const { c } = Route.useLoaderData();
  return (
    <Layout>
      <PageHeader eyebrow="Collection" title={c.title} subtitle={`${c.count} pieces · Hand-finished in our European ateliers.`} image={c.img} />
      <section className="mx-auto max-w-[1600px] px-6 py-16 lg:px-12">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
          <div className="flex flex-wrap gap-2">
            {["All", "New", "Bestseller", "Bespoke", "Limited"].map((t) => (
              <button key={t} className="rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.2em] text-muted-foreground transition hover:border-accent hover:text-accent">{t}</button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-border px-4 py-2">
              <Search size={14} className="text-muted-foreground" />
              <input className="w-32 bg-transparent text-xs outline-none placeholder:text-muted-foreground" placeholder="Search" />
            </div>
            <button className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.2em]">
              <SlidersHorizontal size={14} /> Filter
            </button>
          </div>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {PRODUCTS.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>
    </Layout>
  );
}
