import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./use-auth";
import { PRODUCTS } from "@/lib/images";

export type FavoriteRow = {
  id: string;
  product_id: string;
  product_name: string;
  product_price: number;
  product_image: string;
  product_category: string | null;
};

export function useFavorites() {
  const { user } = useAuth();
  const qc = useQueryClient();

  const { data: favorites = [], isLoading } = useQuery({
    queryKey: ["favorites", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("favorites")
        .select("id, product_id, product_name, product_price, product_image, product_category")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as FavoriteRow[];
    },
  });

  const ids = new Set(favorites.map((f) => f.product_id));

  const toggle = useMutation({
    mutationFn: async (productId: string) => {
      if (!user) throw new Error("not_authenticated");
      if (ids.has(productId)) {
        const { error } = await supabase.from("favorites").delete().eq("user_id", user.id).eq("product_id", productId);
        if (error) throw error;
      } else {
        const p = PRODUCTS.find((p) => p.id === productId);
        if (!p) throw new Error("product not found");
        const { error } = await supabase.from("favorites").insert({
          user_id: user.id,
          product_id: p.id,
          product_name: p.name,
          product_price: p.price,
          product_image: p.img,
          product_category: p.category,
        });
        if (error) throw error;
      }
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["favorites", user?.id] }),
  });

  return { favorites, ids, isLoading, toggle: (id: string) => toggle.mutate(id), isFavorited: (id: string) => ids.has(id) };
}
