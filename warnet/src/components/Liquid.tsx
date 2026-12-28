"use client";
import { useState } from "react";
import { categories } from "@/data/demo";
import { Price } from "@/data/store";

export function Hero() {
  const [color, setColor] = useState(false);
  return (
    <section className="relative overflow-hidden pt-24">
      <h1 aria-label="S Warnet" className="pop text-center font-display text-[25vw] uppercase leading-[.85] md:text-[15rem]">S Warnet</h1>
      <button onClick={() => setColor(!color)} aria-pressed={color} className="group relative -mt-[5vw] block h-[58svh] min-h-96 w-full">
        <img src="/hero.jpg" alt="Deretan PC gaming S Warnet" className={`h-full w-full object-cover transition duration-700 group-hover:grayscale-0 ${color ? "" : "grayscale"}`} />
        <svg viewBox="0 0 2880 100" preserveAspectRatio="none" aria-hidden className="wave absolute -top-px left-0 h-12 w-[200%] fill-ink"><path d="M0 0H2880V50C2520 110 2160 0 1440 50C1080 110 720 0 0 50Z" /></svg>
        <span className="absolute bottom-24 right-4 rounded-full bg-ink/80 px-3 py-1 text-sm">Sentuh untuk warna</span>
      </button>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 text-text">
        <svg className="float absolute left-4 w-16 md:left-24 md:w-28" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 30v-6a16 16 0 0 1 32 0v6" /><rect x="6" y="28" width="9" height="13" rx="4" /><rect x="33" y="28" width="9" height="13" rx="4" /></svg>
        <svg className="float absolute right-6 -top-16 w-10 [animation-delay:-3s] md:right-32 md:w-16" viewBox="0 0 32 48" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="24" height="40" rx="12" /><path d="M16 4v16M4 20h24" /></svg>
      </div>
    </section>
  );
}

export function PcCards() {
  const [open, setOpen] = useState("");
  return (
    <div className="mt-8 flex snap-x gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-3">
      {categories.map((c) => {
        const on = open === c.id;
        return (
          <article key={c.id} className="reveal relative h-96 w-[78%] shrink-0 snap-start overflow-hidden rounded-3xl border border-line bg-panel p-5 md:w-auto">
            <div className="morph mx-auto flex h-40 w-40 items-center justify-center bg-text font-display text-4xl uppercase text-ink">{c.name}</div>
            <p className="mt-6 text-center font-display text-4xl"><Price id={c.id} /></p>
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
