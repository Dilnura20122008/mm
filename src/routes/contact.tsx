import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/Layout";
import { IMG } from "@/lib/images";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — EASTERN Furniture" },
      { name: "description", content: "Speak with our concierge — bespoke commissions, showroom appointments and trade enquiries." },
      { property: "og:title", content: "Contact EASTERN" },
      { property: "og:image", content: IMG.showroom },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <Layout>
      <PageHeader eyebrow="Concierge" title="Let's begin a conversation." image={IMG.showroom} />
      <section className="mx-auto grid max-w-[1400px] gap-16 px-6 py-24 lg:grid-cols-2 lg:px-12">
        <div className="space-y-8">
          {[[MapPin, "Atelier", "Via Brera 28, Milan, Italy"], [Mail, "Email", "concierge@easternfurniture.com"], [Phone, "Telephone", "+39 02 555 0199"]].map(([I, t, v]) => {
            const Icon = I as any;
            return (
              <div key={t as string} className="flex gap-5 border-b border-border pb-8">
                <Icon size={20} className="mt-1 text-accent" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.4em] text-accent">{t as string}</p>
                  <p className="mt-2 text-lg text-foreground">{v as string}</p>
                </div>
              </div>
            );
          })}
          <Link to="/showrooms" className="inline-block border-b border-accent pb-1 text-xs uppercase tracking-[0.3em]">All showrooms →</Link>
        </div>
        <form className="space-y-6 rounded-3xl bg-card p-10">
          {[["Name", "text"], ["Email", "email"], ["Subject", "text"]].map(([l, t]) => (
            <div key={l}>
              <label className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{l}</label>
              <input type={t} className="mt-2 w-full border-b border-border bg-transparent py-3 text-foreground outline-none transition focus:border-accent" />
            </div>
          ))}
          <div>
            <label className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Message</label>
            <textarea rows={5} className="mt-2 w-full border-b border-border bg-transparent py-3 text-foreground outline-none transition focus:border-accent" />
          </div>
          <button type="button" className="inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 text-xs uppercase tracking-[0.3em] text-accent-foreground transition hover:bg-foreground hover:text-background">
            Send Message <Send size={14} />
          </button>
        </form>
      </section>
    </Layout>
  );
}
