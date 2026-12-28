import { Price } from "@/data/store";
import { Hero, PcCards } from "@/components/Liquid";
import BookingBar from "@/components/BookingBar";
import { facilities, promo, reviews } from "@/data/demo";

export default function Home() {
  return (
    <main>
      <Hero />
      <p className="relative z-10 -mt-24 mb-20 px-5 text-center text-sm"><span className="rounded-full bg-ink/80 px-3 py-1">Status buka (demo): belum diatur owner</span></p>
      <div className="relative mx-auto -mt-16 max-w-6xl px-4"><BookingBar /></div>

      <section id="pc" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-5xl">Pilih PC</h2>
        <p className="mt-1 text-sm text-muted">Mulai <Price /> per jam. Spesifikasi dan harga adalah data demo.</p>
        <PcCards />
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <h2 className="font-display text-5xl">Tempatnya</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <img src="/barisan.jpg" alt="Barisan meja PC dan kursi gaming" loading="lazy" className="h-96 w-full rounded-3xl object-cover reveal" />
          <img src="/depan.jpg" alt="Tampak depan warnet" loading="lazy" className="h-96 w-full rounded-3xl object-cover reveal object-top" />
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
            <blockquote key={r.name} className="reveal border-b border-line py-5">
              <img src="/barisan.jpg" alt="" className="morph float mb-3 h-20 w-20 object-cover" />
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
