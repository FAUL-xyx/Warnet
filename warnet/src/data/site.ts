"use client";
import { useEffect, useState } from "react";
import { db, ready } from "./supabase";

export const empty = { open: "", close: "", whatsapp: "", instagram: "", about: "", facilities: "", promo: "", reviews: "" };
export type Site = typeof empty;
export function useSite() {
  const [site, setSite] = useState<Site>(empty);
  useEffect(() => {
    if (ready) db.from("site").select("data").single().then(({ data }) => data && setSite({ ...empty, ...data.data }));
  }, []);
  return [site, setSite] as const;
}
export const lines = (s: string) => s.split("\n").map((x) => x.trim()).filter(Boolean);
export const wa = (phone: string) => "https://wa.me/" + phone.replace(/\D/g, "").replace(/^0/, "62");
export function openText({ open, close }: Site) {
  if (!open || !close) return "Jam buka belum diatur";
  const now = new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit" });
  const isOpen = open === close || (open < close ? now >= open && now < close : now >= open || now < close);
  return open === close ? "Buka 24 jam" : `${isOpen ? "Buka sekarang" : "Sedang tutup"} (${open}–${close} WIB)`;
}
