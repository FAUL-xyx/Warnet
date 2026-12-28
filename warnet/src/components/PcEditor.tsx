"use client";
import { useState } from "react";
import type { categories } from "@/data/demo";
import { db } from "@/data/supabase";

type Cat = (typeof categories)[number];
const input = "mt-1 w-full rounded-full border border-neutral-300 px-4 py-2";

function Row({ c, onSaved }: { c: Cat; onSaved: () => void }) {
  const [f, setF] = useState({ capacity: String(c.capacity), gpu: c.gpu, ram: c.ram, monitor: c.monitor });
  const [msg, setMsg] = useState("");
  async function save(e: React.FormEvent) {
    e.preventDefault();
    const capacity = Number(f.capacity);
    if (!Number.isInteger(capacity) || capacity < 1 || capacity > 200) return setMsg("Kapasitas harus 1 sampai 200.");
    if (![f.gpu, f.ram, f.monitor].every((v) => v.trim() && v.length <= 60)) return setMsg("Spesifikasi wajib diisi, maksimal 60 huruf.");
    const { data, error } = await db.from("categories").update({ ...f, capacity }).eq("id", c.id).select();
    if (error || !data?.length) return setMsg("Gagal menyimpan. " + (error?.message ?? ""));
    setMsg("Tersimpan.");
    onSaved();
  }
  const field = (key: keyof typeof f, label: string) => (
    <label className="block">{label}
      <input className={input} type={key === "capacity" ? "number" : "text"} value={f[key]} onChange={(e) => setF({ ...f, [key]: e.target.value })} />
    </label>
  );
  return (
    <form onSubmit={save} className="space-y-3 rounded-3xl bg-white p-5">
      <h3 className="font-display text-2xl">{c.name}</h3>
      {field("capacity", "Jumlah PC")}
      {field("gpu", "Kartu grafis (GPU)")}
      {field("ram", "RAM")}
      {field("monitor", "Monitor")}
      <button className="rounded-full bg-neutral-900 px-5 py-2 text-white">Simpan</button>
      {msg && <p role="status">{msg}</p>}
    </form>
  );
}

export default function PcEditor({ cats, used, onSaved }: { cats: Cat[]; used: Record<string, number>; onSaved: () => void }) {
  return (<>
    <div className="rise mt-4 overflow-x-auto rounded-3xl bg-white p-5">
      <table className="w-full text-left">
        <thead><tr className="text-sm text-neutral-500"><th className="py-2">Kategori</th><th>Total PC</th><th>Dipakai kini</th><th>Sisa</th></tr></thead>
        <tbody>
          {cats.map((c) => (
            <tr key={c.id} className="border-t border-neutral-200"><td className="py-3">{c.name}</td><td>{c.capacity}</td><td>{used[c.id] ?? 0}</td><td>{Math.max(0, c.capacity - (used[c.id] ?? 0))}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-xs text-neutral-500">Dihitung dari booking diterima, belum termasuk pelanggan yang datang langsung.</p>
    </div>
    <div className="stagger mt-4 grid gap-4 lg:grid-cols-3">
      {cats.map((c) => <Row key={`${c.id}-${c.capacity}-${c.gpu}-${c.ram}-${c.monitor}`} c={c} onSaved={onSaved} />)}
    </div>
  </>);
}
