// DATA DEMO: bukan data asli. Ganti dengan data owner / Supabase.
export const business = { name: "S Warnet", address: "Jl. Gatot Subroto No.137, Sidanegara, Cilacap Tengah, Kabupaten Cilacap, Jawa Tengah 53223", maps: "https://maps.app.goo.gl/GF2D21wvLchfoHo8A", hours: "Jam buka belum diisi" };
export const categories = [
  { id: "regular", capacity: 4, name: "Regular", price: 5000, gpu: "GPU contoh A", ram: "16 GB", monitor: "144 Hz" },
  { id: "vip", capacity: 2, name: "VIP", price: 8000, gpu: "GPU contoh B", ram: "16 GB", monitor: "165 Hz" },
  { id: "premium", capacity: 1, name: "Premium", price: 12000, gpu: "GPU contoh C", ram: "32 GB", monitor: "240 Hz" },
];
export const facilities = ["Ruangan ber-AC", "Internet", "Area makan & minum", "Toilet"];
export const rupiah = (n: number) => "Rp" + n.toLocaleString("id-ID");
export const promo = { title: "Promo contoh", text: "Judul, isi, dan periode promo akan diatur owner dari dashboard." };
export const reviews = [
  { name: "Pelanggan contoh 1", rating: 5, comment: "Contoh komentar tentang kenyamanan tempat." },
  { name: "Pelanggan contoh 2", rating: 4, comment: "Contoh komentar tentang performa PC." },
];
