"use client";
import { useEffect, useState } from "react";
import { categories, rupiah } from "./demo";
import { db, ready } from "./supabase";

export function usePrices() {
  const [prices, setPrices] = useState<Record<string, number>>(() => Object.fromEntries(categories.map((c) => [c.id, c.price])));
  useEffect(() => {
    if (!ready) return;
    db.from("categories").select("id,price").then(({ data }) => {
      if (data) setPrices((p) => ({ ...p, ...Object.fromEntries(data.map((r) => [r.id, r.price])) }));
    });
  }, []);
  async function save(next: Record<string, number>) {
    for (const [id, price] of Object.entries(next)) {
      const { data, error } = await db.from("categories").update({ price }).eq("id", id).select();
      if (error || !data?.length) return false;
    }
    setPrices(next);
    return true;
  }
  return [prices, save] as const;
}
export function Price({ id }: { id?: string }) {
  const [p] = usePrices();
  return <>{rupiah(id ? p[id] : Math.min(...Object.values(p)))}</>;
}

export function useCategories() {
  const [cats, setCats] = useState(categories);
  async function reload() {
    if (!ready) return;
    const { data } = await db.from("categories").select("*");
    if (data) setCats(categories.map((c) => ({ ...c, ...data.find((r) => r.id === c.id) })));
  }
  useEffect(() => { reload(); }, []);
  return [cats, reload] as const;
}
