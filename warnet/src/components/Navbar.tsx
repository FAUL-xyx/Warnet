"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { business } from "@/data/demo";

const links = [["Home", "/"], ["PC & harga", "/#pc"], ["Fasilitas", "/#fasilitas"], ["Lokasi", "/#lokasi"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const items = links.map(([label, href]) => (
    <a key={href} href={href} onClick={() => setOpen(false)} className={`rounded-full px-4 py-2 ${href === path ? "bg-accent text-ink" : "hover:bg-line"}`}>{label}</a>
  ));
  if (path.startsWith("/dashboard")) return null;
  return (
    <header className="fixed inset-x-0 top-0 z-20 p-3">
      <div className="mx-auto max-w-6xl rounded-3xl border border-line px-4 py-2 backdrop-blur">
        <div className="flex items-center justify-between gap-3">
          <a href="/" className="font-display text-2xl">{business.name}</a>
          <nav className="hidden gap-1 md:flex">{items}</nav>
          <a href="/booking" className="hidden rounded-full bg-accent px-5 py-2 font-semibold text-ink md:block">Booking sekarang</a>
          <a href="/booking" className="ml-auto rounded-full bg-accent px-4 py-2 font-semibold text-ink md:hidden">Booking</a>
          <button className="px-3 py-2 md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Tutup" : "Menu"}</button>
        </div>
        {open && <nav className="flex flex-col pt-2 md:hidden">{items}</nav>}
      </div>
    </header>
  );
}
