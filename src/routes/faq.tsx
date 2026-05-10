import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/Layout";
import { IMG } from "@/lib/images";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  ["How long does delivery take?", "Most pieces are made to order and ship in 8–14 weeks. Bespoke commissions take 16–24 weeks. White-glove installation is included worldwide."],
  ["Do you offer a guarantee?", "Every EASTERN piece carries a lifetime structural guarantee. Upholstery and finishes are guaranteed for ten years against manufacturing defects."],
  ["Can I commission a bespoke piece?", "Yes. Our atelier accepts roughly forty bespoke commissions per year. Begin a conversation through our concierge."],
  ["Do you work with interior designers?", "We have a dedicated trade programme with preferential pricing, dedicated account direction and access to our trade-only collection."],
  ["What materials do you use?", "Solid European hardwoods, natural marbles, hand-stitched Italian leathers and natural fibre upholstery. Every material is responsibly sourced and traceable."],
  ["How do I care for my piece?", "Each delivery includes a leather-bound care guide. Our concierge offers complimentary lifetime care advice and fee-based restoration."],
];

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — EASTERN Furniture" },
      { name: "description", content: "Answers to the most common questions about EASTERN furniture, delivery and bespoke commissions." },
      { property: "og:title", content: "FAQ — EASTERN" },
      { property: "og:image", content: IMG.detail2 },
    ],
  }),
  component: FAQ,
});

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <Layout>
      <PageHeader eyebrow="Concierge" title="Considered answers." image={IMG.detail2} />
      <section className="mx-auto max-w-[1000px] px-6 py-24 lg:px-12">
        <div className="divide-y divide-border border-y border-border">
          {FAQS.map(([q, a], i) => (
            <button key={q} onClick={() => setOpen(open === i ? -1 : i)} className="block w-full py-8 text-left">
              <div className="flex items-start justify-between gap-6">
                <h3 className="font-display text-2xl text-foreground transition-colors hover:text-accent md:text-3xl">{q}</h3>
                {open === i ? <Minus size={20} className="mt-2 shrink-0 text-accent" /> : <Plus size={20} className="mt-2 shrink-0 text-accent" />}
              </div>
              <div className={`grid transition-all duration-500 ${open === i ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <p className="max-w-2xl pb-2 leading-relaxed text-muted-foreground">{a}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </Layout>
  );
}
