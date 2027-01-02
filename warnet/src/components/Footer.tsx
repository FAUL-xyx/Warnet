"use client";
import { usePathname } from "next/navigation";
import { OpenStatus } from "./SiteSections";
import { business } from "@/data/demo";

export default function Footer() {
  if (usePathname().startsWith("/dashboard")) return null;
  return (
    <footer id="lokasi" className="border-t border-line px-5 py-12">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-4xl">{business.name}</h2>
        <p className="mt-2 text-muted">{business.address}. <OpenStatus />.</p>
        <a href={business.maps} target="_blank" rel="noreferrer" className="mt-4 inline-block rounded-full border border-accent px-5 py-2 text-accent">Buka di Google Maps</a>
        <p className="mt-6 text-sm text-muted">Website resmi S Warnet.</p>
      </div>
    </footer>
  );
}
