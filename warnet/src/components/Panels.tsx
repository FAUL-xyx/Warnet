"use client";
import { useState } from "react";
import { categories } from "@/data/demo";
import { Price } from "@/data/store";
import { PcArt } from "./Pickers";

export default function Panels() {
  const [i, setI] = useState(0);
  const c = categories[i];
  const move = (d: number) => setI((i + d + categories.length) % categories.length);
  const round = "h-10 w-10 rounded-full";
  return (
    <div className="relative z-10 -mt-12 grid grid-cols-2 gap-2 px-2 md:-mt-20 md:gap-3 md:px-4 md:grid-cols-[1.3fr_1.2fr_.7fr]">
      <article className="rise col-span-2 flex items-center gap-4 p-3 md:col-span-1">
        <PcArt id={c.id} className="h-28 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="text-xs uppercase tracking-widest text-muted">Pilihan PC 0{i + 1} / 0{categories.length}</p>
          <p className="font-display text-3xl">{c.name}</p>
          <p className="text-sm"><Price id={c.id} /> / jam (demo)</p>
          <div className="mt-2 flex items-center gap-2">
            <a href={`/booking?cat=${c.id}`} className="mr-auto text-sm underline">Booking</a>
            <button aria-label="PC sebelumnya" onClick={() => move(-1)} className={round}>←</button>
            <button aria-label="PC berikutnya" onClick={() => move(1)} className={`${round} bg-accent text-ink`}>→</button>
          </div>
        </div>
      </article>
      <article className="rise grid grid-cols-3 divide-x divide-line py-5 text-center [animation-delay:.1s]">
        {[[categories.length, "Kategori PC"], [<Price key="p" />, "Mulai per jam"], ["1–5", "Jam per booking"]].map(([n, t]) => (
          <div key={String(t)} className="self-center px-2"><p className="font-display text-2xl">{n}</p><p className="text-xs text-muted">{t}</p></div>
        ))}
      </article>
      <a href="/booking" className="rise rounded-3xl bg-accent p-5 text-ink [animation-delay:.2s]">
        <span aria-hidden className="float-right text-2xl">↗</span>
        <span className="block font-display text-2xl">Siap main?</span>
        <span className="text-sm">Ajukan jammu dari sekarang.</span>
      </a>
    </div>
  );
}
