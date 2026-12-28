"use client";
import { useState } from "react";
import { categories, rupiah } from "@/data/demo";
import { CatPicker, HourPicker } from "@/components/Pickers";
import { usePrices } from "@/data/store";

export default function BookingBar() {
  const [f, setF] = useState({ cat: "regular", date: "", time: "", hours: 2 });
  const [error, setError] = useState("");
  const [prices] = usePrices();
  const [done, setDone] = useState(false);
  const c = categories.find((x) => x.id === f.cat)!;
  const set = (patch: Partial<typeof f>) => { setF({ ...f, ...patch }); setDone(false); setError(""); };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!f.date || !f.time) return setError("Isi tanggal dan jam datang dulu.");
    if (new Date(`${f.date}T${f.time}`) < new Date()) return setError("Waktu itu sudah lewat. Pilih waktu lain.");
    setDone(true);
  }

  return (
    <form id="booking" onSubmit={submit} noValidate className="rounded-2xl border border-line bg-panel p-4 md:p-5">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:items-end">
        <CatPicker value={f.cat} prices={prices} onChange={(cat) => set({ cat })} />
        <label>Tanggal<input type="date" className="field" value={f.date} onChange={(e) => set({ date: e.target.value })} /></label>
        <label>Jam datang<input type="time" className="field" value={f.time} onChange={(e) => set({ time: e.target.value })} /></label>
        <HourPicker value={f.hours} onChange={(hours) => set({ hours })} />
        <button className="col-span-2 rounded-lg bg-accent py-3 font-semibold text-ink md:col-span-1">Cek estimasi</button>
      </div>
      {error && <p role="alert" className="mt-3 text-accent">{error}</p>}
      {done && (
        <div role="status" className="mt-4 border-t border-dashed border-line pt-4">
          <p>{c.name}, {f.hours} jam, {f.date} pukul {f.time}</p>
          <p className="font-display text-4xl">{rupiah(prices[f.cat] * f.hours)}</p>
          <p className="text-sm text-muted">Simulasi dengan harga demo. Belum ada booking yang tersimpan.</p>
          <a className="mt-3 inline-block rounded-lg bg-accent px-5 py-2 font-semibold text-ink" href={`/booking?cat=${f.cat}&date=${f.date}&time=${f.time}&hours=${f.hours}`}>Lanjut isi data</a>
        </div>
      )}
    </form>
  );
}
