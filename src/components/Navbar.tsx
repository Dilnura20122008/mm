import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, Heart, ShoppingBag, User, Sun, Moon } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/lib/cart";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/collections", label: "Collections" },
  { to: "/looks", label: "Shop the Look" },
  { to: "/interior-design", label: "Interior Design" },
  { to: "/projects", label: "Projects" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const MEGA = [
  { to: "/collections/luxury-sofas", label: "Luxury Sofas" },
  { to: "/collections/kitchen", label: "Kitchen" },
  { to: "/collections/office", label: "Office" },
  { to: "/collections/bedroom", label: "Bedroom" },
  { to: "/collections/dining", label: "Dining Room" },
  { to: "/collections/living", label: "Living Room" },
  { to: "/collections/chairs", label: "Modern Chairs" },
  { to: "/collections/tables", label: "Premium Tables" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(true);
  const { user } = useAuth();
  const { count } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("light", !dark);
    root.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "glass py-3" : "py-6 bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 lg:px-12">
          <Link to="/" className="group flex items-center gap-2">
            <span className="font-display text-lg uppercase tracking-[0.3em] text-foreground">
              Eastern
            </span>
            <span className="text-[10px] uppercase tracking-[0.5em] text-accent">Furniture</span>
          </Link>

          <nav className="hidden items-center gap-10 lg:flex">
            {NAV.slice(1, 6).map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="group relative text-xs uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{ className: "text-foreground" }}
              >
                {n.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-500 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              aria-label="Theme"
              onClick={() => setDark((d) => !d)}
              className="hidden rounded-full p-2 text-muted-foreground transition hover:text-accent md:block"
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <Link to={user ? "/account" : "/login"} aria-label="Account" className="hidden rounded-full p-2 text-muted-foreground transition hover:text-accent md:block">
              <User size={16} />
            </Link>
            <Link to="/wishlist" aria-label="Favorites" className="rounded-full p-2 text-muted-foreground transition hover:text-accent">
              <Heart size={16} />
            </Link>
            <Link to="/cart" aria-label="Cart" className="relative rounded-full p-2 text-muted-foreground transition hover:text-accent">
              <ShoppingBag size={16} />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[9px] font-medium text-accent-foreground">
                  {count}
                </span>
              )}
            </Link>
            <button
              aria-label="Menu"
              onClick={() => setOpen(true)}
              className="ml-2 flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.2em] text-foreground transition hover:border-accent hover:text-accent"
            >
              <Menu size={14} /> <span className="hidden sm:inline">Menu</span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && <FullMenu onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

function FullMenu({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[60] glass"
    >
      <motion.div
        initial={{ y: "-100%" }}
        animate={{ y: 0 }}
        exit={{ y: "-100%" }}
        transition={{ duration: 0.7, ease: [0.7, 0, 0.3, 1] }}
        className="h-full w-full bg-background/95 backdrop-blur-2xl"
      >
        <div className="mx-auto flex h-full max-w-[1600px] flex-col px-6 py-8 lg:px-12">
          <div className="flex items-center justify-between">
            <span className="font-display text-lg uppercase tracking-[0.3em]">Eastern</span>
            <button
              onClick={onClose}
              className="rounded-full border border-border p-3 text-foreground transition hover:border-accent hover:text-accent"
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
          </div>

          <div className="mt-16 grid flex-1 gap-12 lg:grid-cols-12">
            <nav className="lg:col-span-7">
              <p className="mb-6 text-[10px] uppercase tracking-[0.5em] text-muted-foreground">Navigation</p>
              <ul className="space-y-2">
                {NAV.map((n, i) => (
                  <motion.li
                    key={n.to}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.05, duration: 0.6 }}
                  >
                    <Link
                      to={n.to}
                      onClick={onClose}
                      className="group block font-display text-5xl leading-tight text-foreground transition-colors hover:text-accent md:text-7xl"
                    >
                      <span className="inline-block transition-transform duration-500 group-hover:translate-x-4">
                        {n.label}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="lg:col-span-5">
              <p className="mb-6 text-[10px] uppercase tracking-[0.5em] text-muted-foreground">Collections</p>
              <ul className="grid grid-cols-2 gap-x-8 gap-y-3">
                {MEGA.map((m, i) => (
                  <motion.li
                    key={m.to}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 + i * 0.04 }}
                  >
                    <Link
                      to={m.to}
                      onClick={onClose}
                      className="block py-2 text-sm uppercase tracking-[0.2em] text-muted-foreground transition hover:text-accent"
                    >
                      {m.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-12 space-y-3 text-sm text-muted-foreground">
                <p className="text-[10px] uppercase tracking-[0.5em]">Visit</p>
                <p>123 Madison Avenue, New York</p>
                <p>+1 (212) 555 0199</p>
                <p>hello@easternfurniture.com</p>
              </div>

              <div className="mt-8 flex gap-4">
                {["Showrooms", "FAQ", "Blog", "Testimonials"].map((l) => {
                  const map: Record<string, string> = {
                    Showrooms: "/showrooms", FAQ: "/faq", Blog: "/blog", Testimonials: "/testimonials",
                  };
                  return (
                    <Link key={l} to={map[l]} onClick={onClose} className="text-xs uppercase tracking-[0.25em] text-foreground hover:text-accent">
                      {l}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
