"use client";
import { useEffect, useState } from "react";
import { categories, rupiah } from "@/data/demo";
import { CatPicker, HourPicker } from "@/components/Pickers";
import { db, ready } from "@/data/supabase";
import { usePrices } from "@/data/store";

type Booking = { code: string; name: string; phone: string; cat: string; date: string; time: string; hours: number; status: "pending" | "confirmed" | "rejected" | "cancelled" | "completed" | "no_show" };
const KEY = "swarnet-last-booking";
const label = { pending: "Menunggu konfirmasi", confirmed: "Diterima", rejected: "Ditolak", cancelled: "Dibatalkan", completed: "Selesai", no_show: "Tidak datang" };
const start = (b: { date: string; time: string }) => new Date(`${b.date}T${b.time}`).getTime();

export default function BookingPage() {
  const [f, setF] = useState({ cat: "regular", date: "", time: "", hours: 2, name: "", phone: "" });
  const [current, setCurrent] = useState<Booking | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [prices] = usePrices();

  useEffect(() => {
    try { setCurrent(JSON.parse(localStorage.getItem(KEY) || "null")); } catch {}
    const q = new URLSearchParams(window.location.search);
    setF((v) => ({ ...v, cat: categories.some((c) => c.id === q.get("cat")) ? q.get("cat")! : v.cat, date: q.get("date") || "", time: q.get("time") || "", hours: Number(q.get("hours")) || 2 }));
  }, []);

  const c = categories.find((x) => x.id === f.cat)!;
  const set = (p: Partial<typeof f>) => { setF({ ...f, ...p }); setError(""); };
  const keep = (b: Booking | null) => { setCurrent(b); try { localStorage.setItem(KEY, JSON.stringify(b)); } catch {} };

  async function refresh() {
    if (!current) return;
    const { data, error } = await db.rpc("booking_status", { p_code: current.code, p_phone: current.phone });
    if (error || !data) return setError("Status belum bisa dicek.");
    setError(""); keep({ ...current, status: data as Booking["status"] });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!f.date || !f.time) return setError("Isi tanggal dan jam datang.");
    const s = start(f);
    if (s < Date.now()) return setError("Waktu itu sudah lewat.");
    if (f.name.trim().length < 2) return setError("Isi nama kamu.");
    if (!/^(\+62|62|0)8\d{7,11}$/.test(f.phone.replace(/[\s-]/g, ""))) return setError("Nomor WhatsApp belum benar. Contoh: 081234567890.");
    if (!ready) return setError("Database belum tersambung.");
    if (busy) return;
    setBusy(true);
    const phone = f.phone.replace(/[\s-]/g, "");
    const { data, error } = await db.rpc("create_booking", { p_name: f.name.trim(), p_phone: phone, p_category: f.cat, p_start: new Date(s).toISOString(), p_hours: f.hours });
    setBusy(false);
    if (error) return setError("Booking gagal: " + error.message);
    keep({ ...f, phone, code: data as string, status: "pending" });
  }

  return (
    <main className="mx-auto min-h-screen max-w-xl px-4 pb-20 pt-28">
      <h1 className="font-display text-5xl">Booking PC</h1>
      <p className="mt-1 text-muted">Booking menunggu konfirmasi owner. Simpan kode bookingmu.</p>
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
          <button className="rounded-full bg-accent px-5 py-2 text-ink" onClick={refresh}>Cek status</button>
          {error && <p role="alert" className="mt-2 text-accent">{error}</p>}
          <button className="mt-4 block underline" onClick={() => keep(null)}>Buat booking lain</button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-line bg-panel p-4">
          <CatPicker value={f.cat} prices={prices} onChange={(cat) => set({ cat })} />
          <label>Tanggal<input type="date" className="field" value={f.date} onChange={(e) => set({ date: e.target.value })} /></label>
          <label>Jam datang<input type="time" className="field" value={f.time} onChange={(e) => set({ time: e.target.value })} /></label>
          <HourPicker value={f.hours} onChange={(hours) => set({ hours })} />
          <label className="col-span-2">Nama<input className="field" autoComplete="name" value={f.name} onChange={(e) => set({ name: e.target.value })} /></label>
          <label className="col-span-2">Nomor WhatsApp<input type="tel" className="field" autoComplete="tel" value={f.phone} onChange={(e) => set({ phone: e.target.value })} /></label>
          <p className="col-span-2 border-t border-dashed border-line pt-3">Estimasi: <span className="font-display text-3xl">{rupiah(prices[f.cat] * f.hours)}</span></p>
          {error && <p role="alert" className="col-span-2 text-accent">{error}</p>}
          <button className="col-span-2 rounded-lg bg-accent py-3 font-semibold text-ink">{busy ? "Mengirim..." : "Kirim booking"}</button>
        </form>
      )}
    </main>
  );
}
