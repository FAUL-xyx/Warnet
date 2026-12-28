"use client";
// Penyimpanan DEMO di browser. Nanti diganti database.
import { useEffect, useState } from "react";
import { categories, rupiah } from "./demo";

const KEY = "swarnet-demo-prices";
export function usePrices() {
  const [prices, setPrices] = useState<Record<string, number>>(() => Object.fromEntries(categories.map((c) => [c.id, c.price])));
  useEffect(() => { try { const s = JSON.parse(localStorage.getItem(KEY) || "{}"); setPrices((p) => ({ ...p, ...s })); } catch {} }, []);
  const save = (next: Record<string, number>) => { setPrices(next); try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {} };
  return [prices, save] as const;
}
export function Price({ id }: { id?: string }) {
  const [p] = usePrices();
  return <>{rupiah(id ? p[id] : Math.min(...Object.values(p)))}</>;
}
