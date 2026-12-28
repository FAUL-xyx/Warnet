"use client";
// Penyimpanan DEMO di browser. Nanti diganti database.
import { useEffect, useState } from "react";
import { categories, rupiah } from "./demo";

const KEY = "swarnet-demo-prices";
export function usePrices() {
  const [prices, setPrices] = useState<Record<string, number>>(() => Object.fromEntries(categories.map((c) => [c.id, c.price])));
  useEffect(() => { try { const s = JSON.parse(localStorage.getItem(KEY) || "{}"); setPrices((p) => ({ ...p, ...Object.fromEntries(Object.entries(s).filter(([k, v]) => k in p && typeof v === "number" && v >= 1000 && v <= 100000)) as Record<string, number> })); } catch {} }, []);
  const save = (next: Record<string, number>) => { setPrices(next); try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {} };
  return [prices, save] as const;
}
export function Price({ id }: { id?: string }) {
  const [p] = usePrices();
  return <>{rupiah(id ? p[id] : Math.min(...Object.values(p)))}</>;
}
