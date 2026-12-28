import BookingBar from "@/components/BookingBar";
import { categories, facilities, promo, reviews, rupiah } from "@/data/demo";

export default function Home() {
  return (
    <main>
      <section className="relative flex h-[85svh] min-h-[34rem] max-h-[46rem] items-end px-5 pb-28">
        <img src="/hero.jpg" alt="Deretan PC gaming dengan monitor dan headset" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/60 to-ink/10" />
        <div className="relative mx-auto w-full max-w-6xl">
          <p className="mb-3 inline-block rounded-full bg-ink/80 px-3 py-1 text-sm">Status buka (demo): belum diatur owner</p>
          <h1 className="font-display text-6xl uppercase leading-[.9] md:text-9xl">Datang,<br />duduk, main.</h1>
          <p className="mt-4 max-w-md text-text">Ajukan jam mainmu dari rumah, lalu tunggu konfirmasi.</p>
        </div>
      </section>
      <div className="relative mx-auto -mt-16 max-w-6xl px-4"><BookingBar /></div>

      <section id="pc" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-5xl">Pilih PC</h2>
        <p className="mt-1 text-sm text-muted">Mulai {rupiah(Math.min(...categories.map((c) => c.price)))} per jam. Spesifikasi dan harga adalah data demo.</p>
        <div className="mt-8 flex snap-x gap-4 overflow-x-auto md:grid md:grid-cols-3">
          {categories.map((c) => (
            <article key={c.id} className="w-[78%] shrink-0 snap-start border-t-2 border-accent bg-panel p-5 md:w-auto">
              <h3 className="font-display text-4xl">{c.name}</h3>
              <p className="mt-1 text-xl">{rupiah(c.price)} / jam</p>
              <p className="mt-4 text-muted">{c.gpu}<br />RAM {c.ram}<br />Monitor {c.monitor}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <h2 className="font-display text-5xl">Tempatnya</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <img src="/barisan.jpg" alt="Barisan meja PC dan kursi gaming" loading="lazy" className="h-96 w-full object-cover" />
          <img src="/depan.jpg" alt="Tampak depan warnet" loading="lazy" className="h-96 w-full object-cover object-top" />
        </div>
      </section>

      <section id="fasilitas" className="mx-auto max-w-6xl px-5 pb-20">
        <h2 className="font-display text-5xl">Fasilitas</h2>
        <p className="mt-1 text-sm text-muted">Contoh, menunggu konfirmasi owner.</p>
        <ul className="mt-6 grid md:grid-cols-2 md:gap-x-12">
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
        <div className="mt-4 md:grid md:grid-cols-2 md:gap-x-12">
          {reviews.map((r) => (
            <blockquote key={r.name} className="border-b border-line py-5">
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
