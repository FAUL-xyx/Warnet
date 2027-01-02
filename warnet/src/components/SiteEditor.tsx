"use client";
import { useEffect, useState } from "react";
import { db } from "@/data/supabase";
import { empty } from "@/data/site";

const fields = [["open", "Jam buka", "time"], ["close", "Jam tutup", "time"], ["whatsapp", "Nomor WhatsApp", "tel"], ["instagram", "Username Instagram", "text"], ["about", "Tentang warnet", "area"], ["facilities", "Fasilitas (satu per baris)", "area"], ["promo", "Promo (kosongkan jika tidak ada)", "area"], ["reviews", "Ulasan asli pelanggan (satu per baris)", "area"]] as const;
const input = "mt-1 w-full rounded-2xl border border-neutral-300 px-4 py-2";

export default function SiteEditor() {
  const [f, setF] = useState({ ...empty, photos: [] as string[] });
  const [loaded, setLoaded] = useState(false);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    db.from("site").select("data").single().then(({ data, error }) => {
      if (error) return setMsg("Gagal memuat. Sudah menjalankan supabase-fitur.sql?");
      setF((v) => ({ ...v, ...data.data })); setLoaded(true);
    });
  }, []);

  async function save(next: typeof f) {
    const { data, error } = await db.from("site").update({ data: next }).eq("id", 1).select();
    if (error || !data.length) return setMsg("Gagal menyimpan.");
    setF(next); setMsg("Tersimpan.");
  }
  async function upload(file?: File) {
    if (!file) return;
    setMsg("Mengunggah...");
    const path = `${Date.now()}.${file.type.split("/")[1]}`;
    const { error } = await db.storage.from("gallery").upload(path, file);
    if (error) return setMsg("Unggah gagal (maks. 3 MB, JPG/PNG/WEBP).");
    save({ ...f, photos: [...f.photos, db.storage.from("gallery").getPublicUrl(path).data.publicUrl] });
  }
  async function remove(url: string) {
    await db.storage.from("gallery").remove([url.split("/").pop()!]);
    save({ ...f, photos: f.photos.filter((u) => u !== url) });
  }

  if (!loaded) return <p className="mt-4">{msg || "Memuat..."}</p>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); save(f); }} className="rise mt-4 max-w-2xl space-y-3 rounded-3xl bg-white p-5">
      {fields.map(([k, label, type]) => (
        <label key={k} className="block">{label}
          {type === "area"
            ? <textarea rows={3} maxLength={2000} className={input} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
            : <input type={type} maxLength={40} className={input} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} />}
        </label>
      ))}
      <label className="block">Tambah foto galeri<input type="file" accept="image/jpeg,image/png,image/webp" className={input} onChange={(e) => upload(e.target.files?.[0])} /></label>
      <div className="grid grid-cols-3 gap-2">
        {f.photos.map((u) => (
          <div key={u}><img src={u} alt="" className="h-24 w-full rounded-xl object-cover" /><button type="button" onClick={() => remove(u)} className="text-sm underline">Hapus</button></div>
        ))}
      </div>
      <button className="rounded-full bg-neutral-900 px-6 py-2 text-white">Simpan profil</button>
      {msg && <p role="status">{msg}</p>}
    </form>
  );
}
