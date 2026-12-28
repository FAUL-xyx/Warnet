"use client";
import { useState } from "react";
import { categories } from "@/data/demo";
import { PcArt } from "@/components/Pickers";
import { Price } from "@/data/store";

export function PcCards() {
  const [open, setOpen] = useState("");
  return (
    <div className="mt-8 flex snap-x gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-3">
      {categories.map((c) => {
        const on = open === c.id;
        return (
          <article key={c.id} className="reveal relative h-96 w-[78%] shrink-0 snap-start overflow-hidden rounded-3xl border border-line bg-panel p-5 md:w-auto">
            <PcArt id={c.id} className="mx-auto h-36" />
            <p className="mt-3 text-center font-display text-3xl uppercase text-accent">{c.name}</p>
            <p className="text-center font-display text-4xl"><Price id={c.id} /></p>
            <p className="text-center text-muted">per jam (demo)</p>
            <div id={`spek-${c.id}`} className={`absolute inset-0 flex flex-col justify-center bg-text p-6 text-xl text-ink transition-[clip-path,visibility] duration-700 ${on ? "visible [clip-path:circle(150%_at_50%_100%)]" : "invisible [clip-path:circle(0%_at_50%_100%)]"}`}>
              <h3 className="font-display text-5xl uppercase">{c.name}</h3>
              <p className="mt-3">{c.gpu}<br />RAM {c.ram}<br />Monitor {c.monitor}</p>
              <p className="mt-2 text-sm">Spesifikasi contoh.</p>
              <a href={`/booking?cat=${c.id}`} className="mt-5 rounded-full bg-ink py-3 text-center text-text">Booking {c.name}</a>
            </div>
            <button onClick={() => setOpen(on ? "" : c.id)} aria-expanded={on} aria-controls={`spek-${c.id}`} className={`absolute bottom-4 left-5 right-5 rounded-full border py-2 ${on ? "border-ink text-ink" : "border-text"}`}>{on ? "Tutup" : "Lihat spesifikasi"}</button>
          </article>
        );
      })}
    </div>
  );
}
