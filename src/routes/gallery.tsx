import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/Layout";
import { IMG } from "@/lib/images";
import { motion } from "framer-motion";
import { useState } from "react";

const IMAGES = [IMG.interior1, IMG.interior2, IMG.interior3, IMG.interior4, IMG.bedroom1, IMG.living1, IMG.kitchen1, IMG.dining1, IMG.office1, IMG.sofa2, IMG.detail1, IMG.detail2, IMG.detail3, IMG.showroom, IMG.chair1, IMG.table1];

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — EASTERN Furniture" },
      { name: "description", content: "A masonry portrait of EASTERN interiors and details from around the world." },
      { property: "og:title", content: "Gallery — EASTERN" },
      { property: "og:image", content: IMG.interior4 },
    ],
  }),
  component: Gallery,
});

function Gallery() {
  const [active, setActive] = useState<string | null>(null);
  return (
    <Layout>
      <PageHeader eyebrow="Gallery" title="Light, texture, time." image={IMG.interior4} />
      <section className="mx-auto max-w-[1600px] px-6 py-16 lg:px-12">
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {IMAGES.map((src, i) => (
            <motion.button
              key={i} onClick={() => setActive(src)}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: (i % 6) * 0.05 }}
              className="img-zoom block w-full overflow-hidden rounded-2xl"
            >
              <img src={src} alt="" className="w-full" />
            </motion.button>
          ))}
        </div>
      </section>
      {active && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => setActive(null)} className="fixed inset-0 z-[80] flex items-center justify-center bg-background/95 p-6 backdrop-blur-xl">
          <motion.img initial={{ scale: 0.9 }} animate={{ scale: 1 }} src={active} className="max-h-[90vh] max-w-[90vw] rounded-2xl" alt="" />
        </motion.div>
      )}
    </Layout>
  );
}
