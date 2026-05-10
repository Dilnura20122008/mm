import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/hooks/use-auth";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { formatPrice } from "@/lib/format";
import { toast } from "sonner";
import { CreditCard, MapPin, Plus } from "lucide-react";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — EASTERN" }] }),
  component: Checkout,
});

type Address = {
  id: string;
  label: string;
  full_address: string;
  is_default: boolean;
};

function Checkout() {
  const { user, loading } = useAuth();
  const { detailed, total, clear } = useCart();
  const nav = useNavigate();
  const [selectedAddr, setSelectedAddr] = useState<string | null>(null);
  const [card, setCard] = useState({ number: "", name: "", exp: "", cvc: "" });
  const [processing, setProcessing] = useState(false);

  const { data: addresses = [] } = useQuery({
    queryKey: ["addresses", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("addresses")
        .select("id, label, full_address, is_default")
        .order("is_default", { ascending: false });
      if (error) throw error;
      return data as Address[];
    },
  });

  useEffect(() => {
    if (addresses.length > 0 && !selectedAddr) {
      setSelectedAddr(addresses.find((a) => a.is_default)?.id ?? addresses[0].id);
    }
  }, [addresses, selectedAddr]);

  if (loading) return <Layout><div className="pt-32 text-center text-sm text-muted-foreground">Loading…</div></Layout>;

  if (!user) {
    return (
      <Layout>
        <section className="mx-auto max-w-md px-6 pt-32 text-center">
          <h1 className="font-display text-4xl">Sign in to checkout.</h1>
          <Link to="/login" className="mt-8 inline-block rounded-full bg-accent px-8 py-3 text-xs uppercase tracking-[0.3em] text-accent-foreground">
            Sign in
          </Link>
        </section>
      </Layout>
    );
  }

  if (detailed.length === 0) {
    return (
      <Layout>
        <section className="mx-auto max-w-md px-6 pt-32 text-center">
          <p className="text-sm text-muted-foreground">Your cart is empty.</p>
          <Link to="/collections" className="mt-6 inline-block text-xs uppercase tracking-[0.3em] text-accent">
            Browse collections →
          </Link>
        </section>
      </Layout>
    );
  }

  const formatCard = (v: string) => v.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");

  const placeOrder = async () => {
    if (!selectedAddr) return toast.error("Select a delivery address.");
    const digits = card.number.replace(/\s/g, "");
    if (digits.length < 13 || !card.name || !card.exp || card.cvc.length < 3)
      return toast.error("Please fill in all card details.");

    setProcessing(true);
    await new Promise((r) => setTimeout(r, 1500)); // mock processing

    const addr = addresses.find((a) => a.id === selectedAddr)!;
    const { data, error } = await supabase
      .from("orders")
      .insert({
        user_id: user.id,
        total,
        status: "paid",
        address: addr,
        items: detailed.map((p) => ({ id: p.id, name: p.name, price: p.price, qty: p.qty, img: p.img })),
        payment_method: "mock_card",
        card_last4: digits.slice(-4),
      })
      .select()
      .single();

    setProcessing(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    clear();
    toast.success("Payment successful! Order placed.");
    nav({ to: "/account" });
  };

  return (
    <Layout>
      <section className="mx-auto max-w-[1400px] px-6 pb-24 pt-32 lg:px-12">
        <h1 className="font-display text-5xl md:text-7xl">Checkout.</h1>
        <div className="mt-16 grid gap-12 lg:grid-cols-3">
          <div className="space-y-12 lg:col-span-2">
            {/* Address */}
            <div>
              <div className="mb-6 flex items-center justify-between">
                <h2 className="flex items-center gap-3 font-display text-2xl">
                  <MapPin size={20} className="text-accent" /> Delivery address
                </h2>
                <Link to="/account" className="text-[10px] uppercase tracking-[0.3em] text-accent hover:underline">
                  <Plus size={12} className="mr-1 inline" /> Manage
                </Link>
              </div>
              {addresses.length === 0 ? (
                <div className="rounded-2xl border border-border p-8 text-center">
                  <p className="text-sm text-muted-foreground">No saved addresses.</p>
                  <Link to="/account" className="mt-4 inline-block rounded-full bg-accent px-6 py-2 text-[10px] uppercase tracking-[0.3em] text-accent-foreground">
                    Add address
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {addresses.map((a) => (
                    <label
                      key={a.id}
                      className={`flex cursor-pointer items-start gap-4 rounded-2xl border p-5 transition ${
                        selectedAddr === a.id ? "border-accent bg-accent/5" : "border-border hover:border-foreground/40"
                      }`}
                    >
                      <input
                        type="radio"
                        name="addr"
                        checked={selectedAddr === a.id}
                        onChange={() => setSelectedAddr(a.id)}
                        className="mt-1 accent-current"
                      />
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.3em] text-accent">{a.label}</p>
                        <p className="mt-1 text-sm">{a.full_address}</p>
                      </div>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Mock payment */}
            <div>
              <h2 className="mb-6 flex items-center gap-3 font-display text-2xl">
                <CreditCard size={20} className="text-accent" /> Payment
              </h2>
              <div className="rounded-2xl border border-border p-6 space-y-4">
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  Demo mode — no real charge will be made
                </p>
                <Field label="Card number" value={card.number} onChange={(v) => setCard({ ...card, number: formatCard(v) })} placeholder="4242 4242 4242 4242" />
                <Field label="Cardholder name" value={card.name} onChange={(v) => setCard({ ...card, name: v })} placeholder="Jane Doe" />
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Expiry" value={card.exp} onChange={(v) => setCard({ ...card, exp: v.replace(/[^\d/]/g, "").slice(0, 5) })} placeholder="MM/YY" />
                  <Field label="CVC" value={card.cvc} onChange={(v) => setCard({ ...card, cvc: v.replace(/\D/g, "").slice(0, 4) })} placeholder="123" />
                </div>
              </div>
            </div>
          </div>

          {/* Summary */}
          <aside className="h-fit rounded-3xl bg-card p-8">
            <h3 className="font-display text-2xl">Order</h3>
            <div className="mt-6 space-y-3">
              {detailed.map((p) => (
                <div key={p.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{p.name} × {p.qty}</span>
                  <span className="tabular-nums">${formatPrice(p.price * p.qty)}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
              <div className="flex justify-between"><span>Delivery</span><span>Included</span></div>
              <div className="flex justify-between border-t border-border pt-3 text-foreground">
                <span>Total</span>
                <span className="tabular-nums font-display text-xl">${formatPrice(total)}</span>
              </div>
            </div>
            <button
              onClick={placeOrder}
              disabled={processing}
              className="mt-8 w-full rounded-full bg-accent py-4 text-xs uppercase tracking-[0.3em] text-accent-foreground transition hover:bg-foreground hover:text-background disabled:opacity-50"
            >
              {processing ? "Processing payment…" : `Pay $${formatPrice(total)}`}
            </button>
          </aside>
        </div>
      </section>
    </Layout>
  );
}

function Field({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div>
      <label className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{label}</label>
      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full border-b border-border bg-transparent py-3 text-sm outline-none focus:border-accent"
      />
    </div>
  );
}
