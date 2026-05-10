import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { useAuth } from "@/hooks/use-auth";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useState } from "react";
import { MapPicker, type PickedAddress } from "@/components/MapPicker";
import { formatPrice } from "@/lib/format";
import { toast } from "sonner";
import { MapPin, Package, LogOut, Plus, Trash2, Star } from "lucide-react";

export const Route = createFileRoute("/account")({
  head: () => ({ meta: [{ title: "Account — EASTERN" }] }),
  component: Account,
});

type Address = {
  id: string;
  label: string;
  full_address: string;
  latitude: number | null;
  longitude: number | null;
  is_default: boolean;
};
type Order = {
  id: string;
  total: number;
  status: string;
  card_last4: string | null;
  created_at: string;
  address: any;
  items: any;
};

function Account() {
  const { user, loading, signOut } = useAuth();
  const nav = useNavigate();
  const qc = useQueryClient();
  const [tab, setTab] = useState<"addresses" | "orders">("addresses");
  const [adding, setAdding] = useState(false);
  const [picked, setPicked] = useState<PickedAddress | null>(null);
  const [label, setLabel] = useState("Home");

  const { data: addresses = [] } = useQuery({
    queryKey: ["addresses", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("addresses")
        .select("id, label, full_address, latitude, longitude, is_default")
        .order("is_default", { ascending: false });
      if (error) throw error;
      return data as Address[];
    },
  });

  const { data: orders = [] } = useQuery({
    queryKey: ["orders", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("orders")
        .select("id, total, status, card_last4, created_at, address, items")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Order[];
    },
  });

  if (loading) return <Layout><div className="pt-32 text-center text-sm text-muted-foreground">Loading…</div></Layout>;
  if (!user) {
    if (typeof window !== "undefined") nav({ to: "/login" });
    return null;
  }

  const saveAddress = async () => {
    if (!picked) return toast.error("Pick a location on the map.");
    const isDefault = addresses.length === 0;
    const { error } = await supabase.from("addresses").insert({
      user_id: user.id,
      label,
      full_address: picked.full_address,
      street: picked.street,
      city: picked.city,
      postal_code: picked.postal_code,
      country: picked.country,
      latitude: picked.latitude,
      longitude: picked.longitude,
      is_default: isDefault,
    });
    if (error) return toast.error(error.message);
    toast.success("Address saved.");
    setAdding(false);
    setPicked(null);
    qc.invalidateQueries({ queryKey: ["addresses", user.id] });
  };

  const deleteAddress = async (id: string) => {
    const { error } = await supabase.from("addresses").delete().eq("id", id);
    if (error) return toast.error(error.message);
    qc.invalidateQueries({ queryKey: ["addresses", user.id] });
  };

  const setDefault = async (id: string) => {
    await supabase.from("addresses").update({ is_default: false }).eq("user_id", user.id);
    await supabase.from("addresses").update({ is_default: true }).eq("id", id);
    qc.invalidateQueries({ queryKey: ["addresses", user.id] });
  };

  return (
    <Layout>
      <section className="mx-auto max-w-[1400px] px-6 pb-24 pt-32 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.5em] text-accent">Account</p>
            <h1 className="mt-3 font-display text-5xl md:text-6xl">{user.email}</h1>
          </div>
          <div className="flex gap-3">
            <Link to="/wishlist" className="rounded-full border border-border px-5 py-2 text-[10px] uppercase tracking-[0.3em] hover:border-accent hover:text-accent">
              Favorites
            </Link>
            <button
              onClick={async () => { await signOut(); nav({ to: "/" }); }}
              className="rounded-full border border-border px-5 py-2 text-[10px] uppercase tracking-[0.3em] hover:border-destructive hover:text-destructive"
            >
              <LogOut size={12} className="mr-1 inline" /> Sign out
            </button>
          </div>
        </div>

        <div className="mt-12 flex gap-8 border-b border-border">
          {(["addresses", "orders"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`pb-4 text-xs uppercase tracking-[0.3em] transition ${
                tab === t ? "border-b border-accent text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t === "addresses" ? <><MapPin size={12} className="mr-2 inline" /> Addresses</> : <><Package size={12} className="mr-2 inline" /> Orders</>}
            </button>
          ))}
        </div>

        {tab === "addresses" && (
          <div className="mt-12">
            <div className="grid gap-4">
              {addresses.map((a) => (
                <div key={a.id} className="flex items-start justify-between gap-6 rounded-2xl border border-border p-6">
                  <div>
                    <div className="flex items-center gap-3">
                      <p className="text-[10px] uppercase tracking-[0.3em] text-accent">{a.label}</p>
                      {a.is_default && <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[9px] uppercase tracking-[0.2em] text-accent">Default</span>}
                    </div>
                    <p className="mt-2 text-sm">{a.full_address}</p>
                  </div>
                  <div className="flex gap-2">
                    {!a.is_default && (
                      <button onClick={() => setDefault(a.id)} className="rounded-full border border-border p-2 text-muted-foreground hover:text-accent" aria-label="Set default">
                        <Star size={14} />
                      </button>
                    )}
                    <button onClick={() => deleteAddress(a.id)} className="rounded-full border border-border p-2 text-muted-foreground hover:text-destructive">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {!adding ? (
              <button
                onClick={() => setAdding(true)}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-xs uppercase tracking-[0.3em] text-accent-foreground"
              >
                <Plus size={14} /> Add address
              </button>
            ) : (
              <div className="mt-6 rounded-2xl border border-border p-6 space-y-4">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Label</label>
                  <input
                    value={label}
                    onChange={(e) => setLabel(e.target.value)}
                    className="mt-2 w-full border-b border-border bg-transparent py-2 text-sm outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Pick location</label>
                  <div className="mt-2">
                    <MapPicker onChange={setPicked} />
                  </div>
                  {picked && <p className="mt-3 text-xs text-muted-foreground">Selected: <span className="text-foreground">{picked.full_address}</span></p>}
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={saveAddress}
                    disabled={!picked}
                    className="rounded-full bg-accent px-6 py-2 text-xs uppercase tracking-[0.3em] text-accent-foreground disabled:opacity-50"
                  >
                    Save address
                  </button>
                  <button
                    onClick={() => { setAdding(false); setPicked(null); }}
                    className="rounded-full border border-border px-6 py-2 text-xs uppercase tracking-[0.3em] text-muted-foreground"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "orders" && (
          <div className="mt-12 space-y-4">
            {orders.length === 0 ? (
              <p className="text-sm text-muted-foreground">No orders yet.</p>
            ) : (
              orders.map((o) => (
                <div key={o.id} className="rounded-2xl border border-border p-6">
                  <div className="flex flex-wrap justify-between gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.3em] text-accent">Order #{o.id.slice(0, 8)}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{new Date(o.created_at).toISOString().slice(0, 10)}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-2xl tabular-nums">${formatPrice(Number(o.total))}</p>
                      <p className="text-[10px] uppercase tracking-[0.3em] text-accent">{o.status}{o.card_last4 ? ` · •••• ${o.card_last4}` : ""}</p>
                    </div>
                  </div>
                  {Array.isArray(o.items) && (
                    <div className="mt-4 grid gap-2 text-sm text-muted-foreground">
                      {o.items.map((it: any, i: number) => (
                        <div key={i} className="flex justify-between">
                          <span>{it.name} × {it.qty}</span>
                          <span className="tabular-nums">${formatPrice(it.price * it.qty)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {o.address?.full_address && (
                    <p className="mt-4 text-xs text-muted-foreground">Shipping to: {o.address.full_address}</p>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </section>
    </Layout>
  );
}
