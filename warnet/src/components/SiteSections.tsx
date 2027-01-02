"use client";
import { useEffect, useState } from "react";
import { db, ready } from "@/data/supabase";
import { lines, openText, useSite, wa } from "@/data/site";

export function OpenStatus() {
  const [site] = useSite();
  return <>{openText(site)}</>;
}

export default function SiteSections() {
  const [site] = useSite();
  const [photos, setPhotos] = useState<string[]>([]);
  useEffect(() => {
    if (!ready) return;
    // daftar file hanya untuk owner, jadi publik membaca daftar dari profil
    db.from("site").select("data").single().then(({ data }) => setPhotos(data?.data.photos ?? []));
  }, []);
  const section = "mx-auto max-w-6xl px-5 pb-16";
  const title = "font-display text-4xl md:text-5xl";
  return (<>
    {photos.length > 0 && <section className={section}><h2 className={title}>Galeri</h2>
      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">{photos.map((u) => <img key={u} src={u} alt="Foto S Warnet" loading="lazy" className="h-40 w-full rounded-2xl object-cover md:h-64" />)}</div></section>}
    {site.about && <section className={section}><h2 className={title}>Tentang</h2><p className="mt-3 max-w-xl whitespace-pre-line">{site.about}</p></section>}
    {site.facilities && <section id="fasilitas" className={section}><h2 className={title}>Fasilitas</h2>
      <ul className="mt-3 grid grid-cols-2 gap-x-6">{lines(site.facilities).map((x) => <li key={x} className="border-b border-line py-3">{x}</li>)}</ul></section>}
    {site.promo && <section className={section}><div className="border-l-4 border-accent bg-panel p-6"><h2 className={title}>Promo</h2><p className="mt-2 whitespace-pre-line">{site.promo}</p></div></section>}
    {site.reviews && <section className={section}><h2 className={title}>Ulasan</h2>
      <div className="mt-3 grid gap-x-8 md:grid-cols-2">{lines(site.reviews).map((x) => <blockquote key={x} className="border-b border-line py-4">{x}</blockquote>)}</div></section>}
    {(site.whatsapp || site.instagram) && <section className={`${section} flex flex-wrap gap-3`}>
      {site.whatsapp && <a className="rounded-full bg-accent px-6 py-3 text-ink" href={wa(site.whatsapp)} target="_blank" rel="noreferrer">Chat WhatsApp</a>}
      {site.instagram && <a className="rounded-full px-6 py-3" href={`https://instagram.com/${site.instagram.replace("@", "")}`} target="_blank" rel="noreferrer">Instagram</a>}
    </section>}
  </>);
}
