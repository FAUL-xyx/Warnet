"use client";
import { useState } from "react";
import { categories } from "@/data/demo";
import { PcArt } from "@/components/Pickers";
import { Price } from "@/data/store";

export function PcCards() {
  const [open, setOpen] = useState("");
  return (
    <div className="mt-6 grid grid-cols-3 gap-2 md:gap-4">
      {categories.map((c) => {
        const on = open === c.id;
        return (
          <article key={c.id} className="reveal relative h-64 min-w-0 overflow-hidden rounded-3xl border border-line bg-panel p-2 md:h-96 md:p-5">
            <PcArt id={c.id} className="mx-auto h-20 md:h-36" />
            <p className="mt-3 text-center font-display text-base uppercase text-accent md:text-3xl">{c.name}</p>
            <p className="text-center font-display text-lg md:text-4xl"><Price id={c.id} /></p>
            <p className="text-center text-xs text-muted md:text-base">per jam (demo)</p>
            <div id={`spek-${c.id}`} className={`absolute inset-0 flex flex-col justify-center bg-text p-2 pb-12 text-xs md:p-6 md:text-xl text-ink transition-[clip-path,visibility] duration-700 ${on ? "visible [clip-path:circle(150%_at_50%_100%)]" : "invisible [clip-path:circle(0%_at_50%_100%)]"}`}>
              <h3 className="font-display text-base uppercase md:text-5xl">{c.name}</h3>
              <p className="mt-3">{c.gpu}<br />RAM {c.ram}<br />Monitor {c.monitor}</p>
              <p className="mt-2 text-sm">Spesifikasi contoh.</p>
              <a href={`/booking?cat=${c.id}`} className="mt-5 rounded-full bg-ink py-3 text-center text-text">Booking</a>
            </div>
            <button onClick={() => setOpen(on ? "" : c.id)} aria-expanded={on} aria-controls={`spek-${c.id}`} className={`absolute bottom-2 left-2 right-2 rounded-full border py-2 text-xs md:bottom-4 md:left-5 md:right-5 md:text-base ${on ? "border-ink text-ink" : "border-text"}`}>{on ? "Tutup" : "Spesifikasi"}</button>
          </article>
        );
      })}
    </div>
  );
}
