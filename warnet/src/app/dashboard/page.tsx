"use client";
import { useEffect, useState } from "react";
import { categories, rupiah } from "@/data/demo";
import CountUp from "@/components/CountUp";
import { usePrices } from "@/data/store";

type Booking = { code: string; name: string; phone: string; cat: string; date: string; time: string; hours: number; status: "pending" | "confirmed" | "rejected" | "cancelled" };
const KEY = "swarnet-demo-bookings";
const label = { pending: "Menunggu", confirmed: "Diterima", rejected: "Ditolak", cancelled: "Dibatalkan" };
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
  const isFull = (b: Booking) => {
    const s = (x: Booking) => new Date(`${x.date}T${x.time}`).getTime();
    return list.filter((x) => x.status === "confirmed" && x.cat === b.cat && s(x) < s(b) + b.hours * 36e5 && s(x) + x.hours * 36e5 > s(b)).length >= cat(b.cat).capacity;
  };
  const setStatus = (code: string, status: Booking["status"]) => {
    const b = list.find((x) => x.code === code)!;
    if (status === "confirmed" && isFull(b)) return;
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
      if (!(Number(v) >= 1000 && Number(v) <= 100000)) return setNote("Harga harus Rp1.000 sampai Rp100.000 per jam.");
      next[k] = Number(v);
    }
    savePrices(next); setDraft({}); setNote("Harga demo tersimpan.");
  }

  const count = (s: Booking["status"]) => list.filter((b) => b.status === s).length;
  const head = "font-display text-2xl uppercase tracking-wide";
  const btn = "px-5 py-2 font-display text-lg uppercase tracking-wider";

  const days = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
  const week = days.map((_, i) => list.filter((b) => (new Date(b.date + "T00:00").getDay() + 6) % 7 === i).length);
  const max = Math.max(1, ...week);
  const points = week.map((n, i) => `${10 + i * 50},${110 - (n / max) * 95}`).join(" ");
  const done = list.length ? Math.round((count("confirmed") / list.length) * 100) : 0;
  const card = "rise rounded-3xl bg-white p-5 shadow-sm";
  const dark = "rise rounded-3xl bg-neutral-900 p-5 text-white";

  return (
    <div className="min-h-screen bg-neutral-200 text-neutral-900 md:flex md:gap-5 md:p-5">
      <aside className="side bg-white p-4 md:sticky md:top-5 md:h-[calc(100vh-2.5rem)] md:w-52 md:shrink-0 md:rounded-3xl">
        <p className="font-display text-3xl">S Warnet</p>
        <nav className="mt-3 flex gap-2 md:mt-8 md:flex-col">
          {tabs.map((t) => (
            <button key={t} aria-current={tab === t ? "page" : undefined} onClick={() => { setTab(t); setNote(""); }} className={`rounded-full px-4 py-2 text-left transition ${tab === t ? "bg-neutral-900 text-white" : "hover:bg-neutral-100"}`}>{t}</button>
          ))}
          <a href="/" className="px-4 py-2 text-neutral-500">Lihat web</a>
        </nav>
      </aside>

      <main className="min-w-0 flex-1 p-4 md:p-2">
        <h1 className="font-display text-4xl">{tab === "Ringkasan" ? "Halo, Owner!" : tab}</h1>
        <p className="text-sm text-neutral-600">Mode demo tanpa login. Jangan isi data pelanggan asli.</p>
        {note && <p role="status" className="mt-3 rounded-2xl border border-neutral-900 bg-white p-3">{note}</p>}

        {tab === "Ringkasan" && (
          <div className="stagger lift mt-4 grid gap-4 lg:grid-cols-3">
            <section className={dark}>
              <h2 className="font-semibold">Semua booking</h2>
              <p className="font-display text-6xl"><CountUp to={list.length} /></p>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-neutral-900">
                {(["pending", "confirmed", "rejected"] as const).map((k) => (
                  <div key={k} className="rounded-2xl bg-neutral-100 py-3"><p className="font-display text-3xl"><CountUp to={count(k)} /></p><p className="text-xs">{label[k]}</p></div>
                ))}
              </div>
            </section>
            <section className={`${card} [animation-delay:.1s]`}>
              <h2 className="font-semibold">Booking per hari</h2>
              <svg viewBox="0 0 320 135" className="mt-3 w-full" role="img" aria-label={days.map((x, i) => `${x} ${week[i]}`).join(", ")}>
                <polyline key={points} className="draw" pathLength={1} points={points} fill="none" stroke="#171717" strokeWidth="3" strokeLinejoin="round" />
                {week.map((n, i) => <circle key={`${i}-${n}`} className="rise" cx={10 + i * 50} cy={110 - (n / max) * 95} r="4" fill="#171717" />)}
                {days.map((x, i) => <text key={x} x={10 + i * 50} y="132" textAnchor="middle" fontSize="11">{x}</text>)}
              </svg>
            </section>
            <section className={`${card} [animation-delay:.2s]`}>
              <h2 className="font-semibold">Booking diterima</h2>
              <svg viewBox="0 0 36 36" className="mx-auto mt-2 w-36">
                <circle cx="18" cy="18" r="15" fill="none" stroke="#e5e5e5" strokeWidth="3" />
                <circle key={done} className="transition-all duration-1000" cx="18" cy="18" r="15" fill="none" stroke="#171717" strokeWidth="3" pathLength={100} strokeDasharray={`${done} 100`} transform="rotate(-90 18 18)" />
                <text x="18" y="21" textAnchor="middle" fontSize="7"><CountUp to={done} />%</text>
              </svg>
            </section>
          </div>
        )}

        {tab !== "Harga" && (<>
          <div className="mt-5 flex items-center justify-between">
            <h2 className="font-semibold">Daftar booking</h2>
            <button onClick={sample} className="rounded-full bg-neutral-900 px-4 py-2 text-white">Isi data contoh</button>
          </div>
          {!list.length && <p className="mt-3 text-neutral-600">Belum ada booking.</p>}
          <ul className="stagger lift mt-3 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {[...list].reverse().map((b) => (
              <li key={b.code} className={`${b.status === "pending" ? dark : card} transition-transform hover:-translate-y-1`}>
                <p className="flex items-center gap-2 text-sm">{b.status === "pending" && <span className="pulse h-2 w-2 rounded-full bg-amber-500" />}{label[b.status]}</p>
                <p className="font-display text-2xl">{b.name}</p>
                <p className="text-sm">{cat(b.cat).name}, {b.hours} jam, {rupiah(prices[b.cat] * b.hours)}</p>
                <p className="text-sm">{b.date} pukul {b.time}</p>
                <p className="text-sm opacity-70">{b.code}, {b.phone}</p>
                {b.status === "pending" && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {isFull(b) && <p className="w-full text-sm text-amber-300">Slot {cat(b.cat).name} di jam ini penuh (maks. {cat(b.cat).capacity} PC).</p>}
                    <button disabled={isFull(b)} onClick={() => setStatus(b.code, "confirmed")} className="rounded-full bg-white px-4 py-2 text-neutral-900 disabled:opacity-40">{isFull(b) ? "Penuh" : "Terima"}</button>
                    <button onClick={() => setStatus(b.code, "rejected")} className="rounded-full border border-white/50 px-4 py-2">Tolak</button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </>)}

        {tab === "Harga" && (
          <form onSubmit={submitPrices} className={`${card} mt-4 max-w-md space-y-3`}>
            {categories.map((c) => (
              <label key={c.id} className="block">{c.name} (Rp per jam)
                <input type="number" inputMode="numeric" className="mt-1 w-full rounded-full border border-neutral-300 px-4 py-2" value={draft[c.id] ?? prices[c.id]} onChange={(e) => setDraft({ ...draft, [c.id]: e.target.value })} />
              </label>
            ))}
            <button className="rounded-full bg-neutral-900 px-5 py-2 text-white">Simpan harga</button>
          </form>
        )}
      </main>
    </div>
  );
}
