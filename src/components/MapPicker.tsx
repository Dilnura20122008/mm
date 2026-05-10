import { useEffect, useMemo, useRef, useState } from "react";

export type PickedAddress = {
  full_address: string;
  street?: string;
  city?: string;
  postal_code?: string;
  country?: string;
  latitude: number;
  longitude: number;
};

type Props = {
  onChange: (a: PickedAddress) => void;
  initial?: { lat: number; lng: number };
};

export function MapPicker(props: Props) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) {
    return <div className="h-[360px] w-full animate-pulse rounded-md border border-border bg-card" />;
  }
  return <LeafletPicker {...props} />;
}

function LeafletPicker({ onChange, initial }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const mapRef = useRef<any>(null);
  const markerRef = useRef<any>(null);
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      await import("leaflet/dist/leaflet.css");

      // Fix default marker icons (bundler strips asset URLs)
      const iconUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png";
      const iconRetinaUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png";
      const shadowUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png";
      // @ts-expect-error private prop
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({ iconUrl, iconRetinaUrl, shadowUrl });

      if (cancelled || !containerRef.current) return;
      const center = initial ?? { lat: 40.7128, lng: -74.006 };
      const map = L.map(containerRef.current).setView([center.lat, center.lng], 13);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(map);

      const marker = L.marker([center.lat, center.lng], { draggable: true }).addTo(map);
      mapRef.current = map;
      markerRef.current = marker;

      const reverse = async (lat: number, lng: number) => {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`,
            { headers: { "Accept-Language": "en" } },
          );
          const j = await res.json();
          const a: PickedAddress = {
            full_address: j.display_name ?? `${lat.toFixed(5)}, ${lng.toFixed(5)}`,
            street: [j.address?.house_number, j.address?.road].filter(Boolean).join(" ") || undefined,
            city: j.address?.city || j.address?.town || j.address?.village,
            postal_code: j.address?.postcode,
            country: j.address?.country,
            latitude: lat,
            longitude: lng,
          };
          onChange(a);
          if (inputRef.current) inputRef.current.value = a.full_address;
        } catch {
          onChange({ full_address: `${lat.toFixed(5)}, ${lng.toFixed(5)}`, latitude: lat, longitude: lng });
        }
      };

      map.on("click", (e: any) => {
        marker.setLatLng(e.latlng);
        reverse(e.latlng.lat, e.latlng.lng);
      });
      marker.on("dragend", () => {
        const ll = marker.getLatLng();
        reverse(ll.lat, ll.lng);
      });
    })().catch((e) => setError(e?.message ?? "Failed to load map"));

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  const search = async () => {
    if (!query.trim()) return;
    setSearching(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(query)}`,
        { headers: { "Accept-Language": "en" } },
      );
      const arr = await res.json();
      if (!arr?.length) {
        setError("Address not found.");
        return;
      }
      setError(null);
      const { lat, lon, display_name } = arr[0];
      const la = parseFloat(lat), lo = parseFloat(lon);
      mapRef.current?.setView([la, lo], 16);
      markerRef.current?.setLatLng([la, lo]);
      onChange({ full_address: display_name, latitude: la, longitude: lo });
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); search(); } }}
          placeholder="Type your address and press Enter…"
          className="flex-1 rounded-md border border-border bg-background px-4 py-3 text-sm outline-none focus:border-accent"
        />
        <button
          type="button"
          onClick={search}
          disabled={searching}
          className="rounded-md bg-accent px-5 text-xs uppercase tracking-[0.2em] text-accent-foreground disabled:opacity-50"
        >
          {searching ? "…" : "Find"}
        </button>
      </div>
      <div ref={containerRef} className="h-[360px] w-full rounded-md border border-border bg-card" />
      <p className="text-[10px] text-muted-foreground">Click the map or drag the pin to fine-tune.</p>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
