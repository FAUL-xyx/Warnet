"use client";
import { useEffect, useState } from "react";
import { categories, rupiah } from "@/data/demo";
import { usePrices } from "@/data/store";

type Booking = { code: string; name: string; phone: string; cat: string; date: string; time: string; hours: number; status: "pending" | "confirmed" | "rejected" | "cancelled" };
const KEY = "swarnet-demo-bookings";
const label = { pending: "Menunggu", confirmed: "Diterima", rejected: "Ditolak", cancelled: "Dibatalkan" };
const tone = { pending: "bg-amber-100", confirmed: "bg-emerald-100", rejected: "bg-rose-100", cancelled: "bg-slate-200" };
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
  const box = "rounded-2xl bg-white p-4";

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 md:flex">
      <aside className="bg-ink p-4 text-text md:w-52 md:shrink-0">
        <p className="font-display text-2xl">S Warnet</p>
        <nav className="mt-3 flex gap-2 md:flex-col">
          {tabs.map((t) => (
            <button key={t} aria-current={tab === t ? "page" : undefined} onClick={() => { setTab(t); setNote(""); }} className={`rounded-lg px-3 py-2 text-left ${tab === t ? "bg-accent text-ink" : ""}`}>{t}</button>
          ))}
          <a href="/" className="px-3 py-2 text-muted md:mt-6">Lihat web</a>
        </nav>
      </aside>

      <main className="min-w-0 flex-1 p-4 md:p-8">
        <h1 className="font-display text-4xl">{tab}</h1>
        <p className="mt-1 text-sm text-slate-600">Mode demo tanpa login. Data hanya ada di browser ini, jangan isi data pelanggan asli.</p>
        {note && <p role="status" className="mt-3 rounded-lg bg-amber-100 p-3">{note}</p>}

        {tab === "Ringkasan" && (<>
          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {(Object.keys(label) as Booking["status"][]).map((s) => (
              <div key={s} className={`rounded-2xl p-4 ${tone[s]}`}><p>{label[s]}</p><p className="font-display text-5xl">{count(s)}</p></div>
            ))}
          </div>
          <div className={`mt-4 ${box}`}>
            <h2 className="font-semibold">Booking per kategori</h2>
            {categories.map((c) => {
              const n = list.filter((b) => b.cat === c.id).length;
              return (<div key={c.id} className="mt-3"><p className="text-sm">{c.name}: {n}</p><div className="h-3 rounded-full bg-slate-200"><div className="h-3 rounded-full bg-accent" style={{ width: `${(n / Math.max(1, list.length)) * 100}%` }} /></div></div>);
            })}
          </div>
        </>)}

        {tab === "Booking" && (<>
          <button onClick={sample} className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-white">Isi data contoh</button>
          {!list.length && <p className="mt-4 text-slate-600">Belum ada booking. Buat dari halaman Booking atau isi data contoh.</p>}
          <ul className="mt-4 space-y-3">
            {[...list].reverse().map((b) => (
              <li key={b.code} className={`flex flex-wrap items-center justify-between gap-3 ${box}`}>
                <div>
                  <p className="font-semibold">{b.name} <span className={`rounded-full px-2 py-1 text-xs ${tone[b.status]}`}>{label[b.status]}</span></p>
                  <p className="text-sm text-slate-600">{b.code}, {b.phone}</p>
                  <p className="text-sm">{cat(b.cat).name}, {b.date} {b.time}, {b.hours} jam, {rupiah(prices[b.cat] * b.hours)}</p>
                </div>
                {b.status === "pending" && (
                  <div className="flex gap-2">
                    <button onClick={() => setStatus(b.code, "confirmed")} className="rounded-lg bg-emerald-700 px-4 py-2 text-white">Terima</button>
                    <button onClick={() => setStatus(b.code, "rejected")} className="rounded-lg border border-slate-300 px-4 py-2">Tolak</button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </>)}

        {tab === "Harga" && (
          <form onSubmit={submitPrices} className={`mt-4 max-w-md space-y-3 ${box}`}>
            {categories.map((c) => (
              <label key={c.id} className="block">{c.name} (Rp per jam)
                <input type="number" inputMode="numeric" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" value={draft[c.id] ?? prices[c.id]} onChange={(e) => setDraft({ ...draft, [c.id]: e.target.value })} />
              </label>
            ))}
            <button className="rounded-lg bg-accent px-5 py-2 font-semibold">Simpan harga</button>
          </form>
        )}
      </main>
    </div>
  );
}
