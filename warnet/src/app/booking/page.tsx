"use client";
import { useEffect, useState } from "react";
import { categories, rupiah } from "@/data/demo";
import { usePrices } from "@/data/store";

type Booking = { code: string; name: string; phone: string; cat: string; date: string; time: string; hours: number; status: "pending" | "confirmed" | "rejected" | "cancelled" };
const KEY = "swarnet-demo-bookings";
const label = { pending: "Menunggu konfirmasi", confirmed: "Diterima", rejected: "Ditolak", cancelled: "Dibatalkan" };
const load = (): Booking[] => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; } };
const start = (b: { date: string; time: string }) => new Date(`${b.date}T${b.time}`).getTime();

export default function BookingPage() {
  const [f, setF] = useState({ cat: "regular", date: "", time: "", hours: 2, name: "", phone: "" });
  const [list, setList] = useState<Booking[]>([]);
  const [error, setError] = useState("");
  const [prices] = usePrices();
  const [code, setCode] = useState("");

  useEffect(() => {
    setList(load());
    const q = new URLSearchParams(window.location.search);
    setF((v) => ({ ...v, cat: categories.some((c) => c.id === q.get("cat")) ? q.get("cat")! : v.cat, date: q.get("date") || "", time: q.get("time") || "", hours: Number(q.get("hours")) || 2 }));
  }, []);

  const c = categories.find((x) => x.id === f.cat)!;
  const set = (p: Partial<typeof f>) => { setF({ ...f, ...p }); setError(""); };
  const save = (next: Booking[]) => { setList(next); try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {} };
  const current = list.find((b) => b.code === code);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!f.date || !f.time) return setError("Isi tanggal dan jam datang.");
    const s = start(f), end = s + f.hours * 36e5;
    if (s < Date.now()) return setError("Waktu itu sudah lewat.");
    if (f.name.trim().length < 2) return setError("Isi nama kamu.");
    if (!/^(\+62|62|0)8\d{7,11}$/.test(f.phone.replace(/[\s-]/g, ""))) return setError("Nomor WhatsApp belum benar. Contoh: 081234567890.");
    // Simulasi saja. Versi asli wajib dicek di server.
    const used = list.filter((b) => b.cat === f.cat && b.status === "confirmed" && start(b) < end && start(b) + b.hours * 36e5 > s).length;
    if (used >= c.capacity) return setError("Slot demo penuh di jam itu. Pilih jam atau kategori lain.");
    const newCode = "SW-" + Date.now().toString(36).slice(-5).toUpperCase();
    save([...list, { ...f, code: newCode, status: "pending" }]);
    setCode(newCode);
  }
  const setStatus = (status: Booking["status"]) => save(list.map((b) => (b.code === code ? { ...b, status } : b)));
  const btn = "rounded-lg border border-line px-4 py-2";

  return (
    <main className="mx-auto min-h-screen max-w-xl px-4 pb-20 pt-28">
      <h1 className="font-display text-5xl">Booking PC</h1>
      <p className="mt-1 text-muted">Mode demo: data hanya tersimpan di browser ini dan tidak terkirim ke warnet.</p>
      {current ? (
        <div role="status" className="mt-6 rounded-2xl border border-line bg-panel p-5">
          <p className="text-muted">Kode booking</p>
          <p className="font-display text-5xl">{current.code}</p>
          <p className="mt-2 text-accent">{label[current.status]}</p>
          <div className="my-4 border-y border-dashed border-line py-4">
            <p>{current.name}, {current.phone}</p>
            <p>{categories.find((x) => x.id === current.cat)!.name}, {current.hours} jam</p>
            <p>{current.date} pukul {current.time}</p>
            <p className="mt-2 text-2xl">{rupiah(prices[current.cat] * current.hours)}</p>
          </div>
          {current.status === "pending" && (<>
            <p className="text-sm text-muted">Simulasi keputusan owner:</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button className={btn} onClick={() => setStatus("confirmed")}>Terima</button>
              <button className={btn} onClick={() => setStatus("rejected")}>Tolak</button>
              <button className={btn} onClick={() => setStatus("cancelled")}>Batalkan booking</button>
            </div>
          </>)}
          <button className="mt-4 underline" onClick={() => setCode("")}>Buat booking lain</button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-line bg-panel p-4">
          <label className="col-span-2">Kategori PC
            <select className="field" value={f.cat} onChange={(e) => set({ cat: e.target.value })}>
              {categories.map((x) => <option key={x.id} value={x.id}>{x.name}, {rupiah(prices[x.id])}/jam</option>)}
            </select></label>
          <label>Tanggal<input type="date" className="field" value={f.date} onChange={(e) => set({ date: e.target.value })} /></label>
          <label>Jam datang<input type="time" className="field" value={f.time} onChange={(e) => set({ time: e.target.value })} /></label>
          <label className="col-span-2">Durasi
            <select className="field" value={f.hours} onChange={(e) => set({ hours: Number(e.target.value) })}>
              {[1, 2, 3, 4, 5].map((h) => <option key={h} value={h}>{h} jam</option>)}
            </select></label>
          <label className="col-span-2">Nama<input className="field" autoComplete="name" value={f.name} onChange={(e) => set({ name: e.target.value })} /></label>
          <label className="col-span-2">Nomor WhatsApp<input type="tel" className="field" autoComplete="tel" value={f.phone} onChange={(e) => set({ phone: e.target.value })} /></label>
          <p className="col-span-2 border-t border-dashed border-line pt-3">Estimasi: <span className="font-display text-3xl">{rupiah(prices[f.cat] * f.hours)}</span></p>
          {error && <p role="alert" className="col-span-2 text-accent">{error}</p>}
          <button className="col-span-2 rounded-lg bg-accent py-3 font-semibold text-ink">Kirim booking demo</button>
        </form>
      )}
    </main>
  );
}
