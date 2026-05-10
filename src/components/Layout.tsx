import { ReactNode } from "react";
import { motion } from "framer-motion";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Navbar />
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  );
}

export function PageHeader({
  eyebrow, title, subtitle, image,
}: { eyebrow?: string; title: string; subtitle?: string; image?: string }) {
  return (
    <section className="relative h-[70vh] min-h-[520px] w-full overflow-hidden">
      {image && (
        <div className="absolute inset-0">
          <img src={image} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background" />
        </div>
      )}
      <div className="relative mx-auto flex h-full max-w-[1600px] flex-col justify-end px-6 pb-20 lg:px-12">
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="text-[10px] uppercase tracking-[0.5em] text-accent"
          >{eyebrow}</motion.p>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-4 max-w-4xl text-balance font-display text-5xl leading-[1.05] md:text-7xl lg:text-8xl"
        >{title}</motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
            className="mt-6 max-w-xl text-base text-muted-foreground md:text-lg"
          >{subtitle}</motion.p>
        )}
      </div>
    </section>
  );
}
