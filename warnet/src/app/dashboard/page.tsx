"use client";
import { useEffect, useState } from "react";
import { categories, rupiah } from "@/data/demo";
import { usePrices } from "@/data/store";

type Booking = { code: string; name: string; phone: string; cat: string; date: string; time: string; hours: number; status: "pending" | "confirmed" | "rejected" | "cancelled" };
const KEY = "swarnet-demo-bookings";
const label = { pending: "Menunggu", confirmed: "Diterima", rejected: "Ditolak", cancelled: "Dibatalkan" };
const tone = { pending: "text-accent", confirmed: "text-emerald-300", rejected: "text-rose-300", cancelled: "text-slate-400" };
const tabs = ["Ringkasan", "Booking", "Harga"];

export default function Dashboard() {
  const [tab, setTab] = useState(tabs[0]);
  const [list, setList] = useState<Booking[]>([]);
  const [prices, savePrices] = usePrices();
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [note, setNote] = useState("");
  useEffect(() => { try { setList(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch {} }, []);

  const save = (next: Booking[]) => { setList(next); try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {} };
  const cat = (id: string) => categories.find((c) => c.id === id)!;
  const setStatus = (code: string, status: Booking["status"]) => {
    const b = list.find((x) => x.code === code)!;
    if (status === "confirmed") {
      const s = (x: Booking) => new Date(`${x.date}T${x.time}`).getTime();
      const used = list.filter((x) => x.status === "confirmed" && x.cat === b.cat && s(x) < s(b) + b.hours * 36e5 && s(x) + x.hours * 36e5 > s(b)).length;
      if (used >= cat(b.cat).capacity) return setNote(`${b.code} tidak bisa diterima: slot ${cat(b.cat).name} penuh.`);
    }
    setNote(""); save(list.map((x) => (x.code === code ? { ...x, status } : x)));
  };
  const sample = () => {
    const date = new Date(Date.now() + 864e5).toLocaleDateString("sv-SE");
    save([...list, ...categories.map((c, i) => ({ code: `CONTOH-${Date.now() % 10000}${i}`, name: `Pelanggan contoh ${i + 1}`, phone: "08xx (contoh)", cat: c.id, date, time: `1${i + 3}:00`, hours: i + 1, status: "pending" as const }))]);
  };
  function submitPrices(e: React.FormEvent) {
    e.preventDefault();
    const next = { ...prices };
    for (const [k, v] of Object.entries(draft)) {
      if (!(Number(v) >= 1000)) return setNote("Harga minimal Rp1.000.");
      next[k] = Number(v);
    }
    savePrices(next); setDraft({}); setNote("Harga demo tersimpan.");
  }

  const count = (s: Booking["status"]) => list.filter((b) => b.status === s).length;
  const head = "font-display text-2xl uppercase tracking-wide";
  const btn = "px-5 py-2 font-display text-lg uppercase tracking-wider";

  return (
    <div className="min-h-screen bg-[#1b222c] text-text">
      <header className="relative h-60 md:h-72">
        <img src="/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-[#1b222c] via-[#1b222c]/80 to-[#1b222c]/55" />
        <div className="relative mx-auto flex h-full max-w-5xl flex-col justify-between px-5 py-4">
          <div className="flex items-center justify-between border-b border-white/25 pb-3">
            <p className="font-display text-xl uppercase tracking-widest"><span className="mr-2 inline-block h-3 w-3 rounded-full bg-accent" />S Warnet</p>
            <a href="/" className="text-sm uppercase tracking-wider">Lihat web</a>
          </div>
          <h1 className="font-display text-6xl uppercase leading-none md:text-8xl">{tab}</h1>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 pb-16">
        <nav className="flex border-b border-white/15">
          {tabs.map((t, i) => (
            <button key={t} aria-current={tab === t ? "page" : undefined} onClick={() => { setTab(t); setNote(""); }} className={`-mb-px flex-1 border-b-2 py-4 text-left font-display text-xl uppercase ${tab === t ? "border-accent" : "border-transparent text-muted"}`}><span className="mr-2 text-sm">0{i + 1}</span>{t}</button>
          ))}
        </nav>
        <p className="mt-3 text-sm text-muted">Mode demo tanpa login. Jangan isi data pelanggan asli.</p>
        {note && <p role="status" className="mt-3 border-l-4 border-accent bg-white/5 p-3">{note}</p>}

        {tab === "Ringkasan" && (<>
          <div className="mt-8 flex items-end gap-4">
            <p className="font-display text-9xl leading-none text-accent">{count("pending")}</p>
            <p className={`${head} pb-3`}>booking<br />menunggu kamu</p>
          </div>
          <dl className="mt-6 grid grid-cols-3 divide-x divide-white/15 border-y border-white/15">
            {(["confirmed", "rejected", "cancelled"] as const).map((k) => (
              <div key={k} className="px-3 py-4"><dt className={`text-sm uppercase ${tone[k]}`}>{label[k]}</dt><dd className="font-display text-5xl">{count(k)}</dd></div>
            ))}
          </dl>
          <h2 className={`${head} mt-10`}>Per kategori</h2>
          {categories.map((c) => {
            const n = list.filter((b) => b.cat === c.id).length;
            return (<div key={c.id} className="mt-4"><p className="flex justify-between font-display text-lg uppercase"><span>{c.name}</span><span>{n}</span></p><div className="h-1 bg-white/10"><div className="h-1 bg-accent" style={{ width: `${(n / Math.max(1, list.length)) * 100}%` }} /></div></div>);
          })}
        </>)}

        {tab === "Booking" && (<>
          <button onClick={sample} className={`${btn} mt-6 border border-white/30`}>Isi data contoh</button>
          {!list.length && <p className="mt-4 text-muted">Belum ada booking. Buat dari halaman Booking atau isi data contoh.</p>}
          <ul className="mt-4">
            {[...list].reverse().map((b) => (
              <li key={b.code} className="grid grid-cols-[4.5rem_1fr] gap-4 border-b border-white/15 py-5">
                <div><p className="font-display text-3xl">{b.time}</p><p className="text-xs text-muted">{b.date}</p></div>
                <div className="min-w-0">
                  <p className={`text-xs uppercase tracking-widest ${tone[b.status]}`}>{label[b.status]}</p>
                  <p className={head}>{b.name}</p>
                  <p className="text-sm text-muted">{cat(b.cat).name}, {b.hours} jam, {rupiah(prices[b.cat] * b.hours)}</p>
                  <p className="text-sm text-muted">{b.code}, {b.phone}</p>
                  {b.status === "pending" && (
                    <div className="mt-3 flex gap-2">
                      <button onClick={() => setStatus(b.code, "confirmed")} className={`${btn} bg-accent text-ink`}>Terima</button>
                      <button onClick={() => setStatus(b.code, "rejected")} className={`${btn} border border-white/30`}>Tolak</button>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </>)}

        {tab === "Harga" && (
          <form onSubmit={submitPrices} className="mt-4 max-w-md">
            {categories.map((c) => (
              <label key={c.id} className="flex items-center justify-between gap-4 border-b border-white/15 py-4">
                <span className={head}>{c.name}<span className="block font-sans text-xs normal-case text-muted">Rp per jam</span></span>
                <input type="number" inputMode="numeric" className="w-36 border-b-2 border-accent bg-transparent text-right font-display text-3xl" value={draft[c.id] ?? prices[c.id]} onChange={(e) => setDraft({ ...draft, [c.id]: e.target.value })} />
              </label>
            ))}
            <button className={`${btn} mt-6 bg-accent text-ink`}>Simpan harga</button>
          </form>
        )}
      </main>
    </div>
  );
}
