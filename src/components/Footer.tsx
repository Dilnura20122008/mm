import { Link } from "@tanstack/react-router";
import { Instagram, Twitter, Facebook, Youtube } from "lucide-react";
import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-border bg-background">
      <div className="mx-auto max-w-[1600px] px-6 py-20 lg:px-12">
        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 grid gap-10 border-b border-border pb-16 lg:grid-cols-2"
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.5em] text-accent">Newsletter</p>
            <h3 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
              Inspiration, delivered to your atelier.
            </h3>
          </div>
          <form className="flex flex-col justify-end gap-4">
            <div className="flex border-b border-border pb-3 transition focus-within:border-accent">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
              />
              <button className="text-xs uppercase tracking-[0.3em] text-foreground transition hover:text-accent">
                Subscribe →
              </button>
            </div>
            <p className="text-xs text-muted-foreground">By subscribing you agree to receive curated dispatches from EASTERN.</p>
          </form>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="font-display text-2xl uppercase tracking-[0.3em]">
              Eastern <span className="text-accent">·</span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Crafting heirloom-quality furniture for the world's most refined interiors since 1987.
              Each piece, an act of devotion.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Twitter, Facebook, Youtube].map((I, i) => (
                <a key={i} href="#" className="rounded-full border border-border p-2 text-muted-foreground transition hover:border-accent hover:text-accent">
                  <I size={14} />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Explore" links={[
            ["Collections", "/collections"], ["Interior Design", "/interior-design"],
            ["Projects", "/projects"], ["Gallery", "/gallery"], ["Custom Furniture", "/custom-furniture"],
          ]} />
          <FooterCol title="Brand" links={[
            ["About", "/about"], ["Showrooms", "/showrooms"],
            ["Blog", "/blog"], ["Testimonials", "/testimonials"], ["FAQ", "/faq"],
          ]} />
          <FooterCol title="Account" links={[
            ["Login / Register", "/login"], ["Wishlist", "/wishlist"],
            ["Cart", "/cart"], ["Contact", "/contact"],
          ]} />
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Eastern Furniture. All rights reserved.</p>
          <p className="uppercase tracking-[0.3em]">Crafted in Italy · Designed for the world</p>
        </div>
      </div>

      {/* Giant background wordmark */}
      <div className="pointer-events-none -mb-10 select-none overflow-hidden">
        <h2 className="text-center font-display text-[18vw] leading-none text-foreground/[0.04]">
          EASTERN
        </h2>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div className="lg:col-span-2 lg:col-start-auto">
      <p className="mb-5 text-[10px] uppercase tracking-[0.5em] text-accent">{title}</p>
      <ul className="space-y-2">
        {links.map(([l, to]) => (
          <li key={to}>
            <Link to={to} className="text-sm text-muted-foreground transition hover:text-foreground">
              {l}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
