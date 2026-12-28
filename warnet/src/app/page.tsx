import { Price } from "@/data/store";
import Panels from "@/components/Panels";
import { PcCards } from "@/components/Liquid";
import { facilities, promo, reviews } from "@/data/demo";

export default function Home() {
  return (
    <main>
      <section className="relative flex h-[85svh] min-h-[32rem] items-end px-5 pb-10 md:hidden">
        <img src="/hero.jpg" alt="Deretan PC gaming S Warnet" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/55 to-black/10" />
        <div className="rise relative text-white">
          <h1 className="font-[family-name:var(--f-brand)] text-7xl uppercase leading-[.9]">Datang,<br />duduk,<br />main.</h1>
          <p className="mt-4 max-w-xs">Pilih PC, tentukan jam, lalu tunggu konfirmasi.</p>
          <p className="mt-1 text-sm text-white/70">Status buka (demo): belum diatur owner</p>
          <a href="/booking" className="mt-5 block rounded-[999px] bg-[#f08a3c] py-3 text-center font-semibold text-black">Booking sekarang</a>
        </div>
      </section>

      <div className="mx-auto hidden max-w-6xl px-3 pt-24 md:block">
        <section className="relative h-[24rem] md:h-[38rem] overflow-hidden rounded-[2rem]">
          <img src="/hero.jpg" alt="Deretan PC gaming S Warnet" className="absolute inset-0 h-full w-full object-cover object-bottom" />
          <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/75 to-transparent md:via-40%" />
          <div className="rise relative p-5 pl-16 md:pl-28 md:pt-16">
            <p className="text-xs uppercase tracking-[.25em] text-muted">Gaming · Internet · Cilacap</p>
            <h1 className="mt-3 font-display text-4xl leading-none md:text-7xl">Datang, duduk,<br /><span className="text-[#8a5a36]">main.</span></h1>
            <p className="mt-4 max-w-xs">Pilih PC, tentukan jam, lalu tunggu konfirmasi.</p>
            <p className="mt-1 text-sm text-muted">Status buka (demo): belum diatur owner</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a href="/booking" className="rounded-full bg-accent px-6 py-3 text-ink">Booking sekarang →</a>
              <a href="#pc" className="rounded-full px-5 py-3">Lihat PC</a>
            </div>
          </div>
          <aside aria-label="Pintasan" className="absolute left-4 top-16 flex flex-col gap-2 rounded-full p-1 max-md:left-2 md:p-2">
            {[["#pc", "PC", "▦"], ["#fasilitas", "Fasilitas", "✦"], ["#lokasi", "Lokasi", "⌖"]].map(([h, t, icon]) => (
              <a key={h} href={h} aria-label={t} title={t} className="grid h-10 w-10 place-items-center rounded-full">{icon}</a>
            ))}
          </aside>
        </section>
        <Panels />
      </div>

      <section id="pc" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-5xl">Pilih PC</h2>
        <p className="mt-1 text-sm text-muted">Mulai <Price /> per jam. Spesifikasi dan harga adalah data demo.</p>
        <PcCards />
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <h2 className="font-display text-5xl">Tempatnya</h2>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <img src="/barisan.jpg" alt="Barisan meja PC dan kursi gaming" loading="lazy" className="h-40 w-full rounded-2xl object-cover reveal md:h-80" />
          <img src="/depan.jpg" alt="Tampak depan warnet" loading="lazy" className="h-40 w-full rounded-2xl object-cover reveal md:h-80 object-top" />
        </div>
      </section>

      <section id="fasilitas" className="mx-auto max-w-6xl px-5 pb-20">
        <h2 className="font-display text-5xl">Fasilitas</h2>
        <p className="mt-1 text-sm text-muted">Contoh, menunggu konfirmasi owner.</p>
        <ul className="mt-6 grid grid-cols-2 gap-x-6 md:gap-x-12">
          {facilities.map((x) => <li key={x} className="border-b border-line py-4 text-xl">{x}</li>)}
        </ul>
      </section>
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="border-l-4 border-accent bg-panel p-6">
          <h2 className="font-display text-4xl">{promo.title}</h2>
          <p className="mt-2 text-muted">{promo.text}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <h2 className="font-display text-5xl">Ulasan</h2>
        <p className="mt-1 text-sm text-muted">Contoh tampilan, bukan ulasan pelanggan asli.</p>
        <div className="mt-4 grid grid-cols-2 gap-x-6 md:gap-x-12">
          {reviews.map((r) => (
            <blockquote key={r.name} className="reveal border-b border-line py-5">
              <p className="text-accent" aria-label={`${r.rating} dari 5 bintang`}>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</p>
              <p className="mt-2 text-lg">{r.comment}</p>
              <footer className="mt-1 text-sm text-muted">{r.name}</footer>
            </blockquote>
          ))}
        </div>
      </section>
    </main>
  );
}
