import Link from "next/link";
import { SETUPS, rupiah } from "@/lib/data";
import { waLink, JAM } from "@/lib/config";
import { getProducts } from "@/lib/products";
import CompareTool from "@/components/CompareTool";
export const metadata = { title: "Inspirasi Setup – Tech Care" };
const FAQ = [
  ["Apakah bisa beli 1 paket utuh sesuai foto showcase?", "Bisa. Pilih setup yang kamu suka, lalu hubungi kami via WhatsApp. Kami cek stok semua perangkatnya dan susun penawaran."],
  ["Bagaimana jika bingung antara mic Dynamic atau Condenser?", "Dynamic menolak bising ruangan, cocok untuk ruangan tanpa peredam. Condenser lebih detail, cocok untuk ruangan tenang. Konsultasikan ke kami untuk rekomendasi pasti."],
  ["Berapa lama pengiriman dan apakah ada garansi?", "Disesuaikan dengan lokasi dan stok. Garansi mengikuti ketentuan resmi masing-masing produk."],
];
const ROWS = [["Tipe kapsul", "Dynamic (kebal bising ruangan)", "Condenser (sangat detail)"], ["Polar pattern", "Cardioid", "Cardioid"], ["Konektivitas", "XLR (butuh audio interface)", "USB-C (plug and play)"], ["Harga", rupiah(6890000), rupiah(2450000)]];
const IMGS = [
  ["/image/PC%20Streaming%20Ryzen%205.jpg", "/image/Keyboard%20Mekanik.jpg", "/image/shure-sm7b.jpg"],
  ["/image/headset-71.jpg", "/image/capture-card-4k.jpg", "/image/webcam-1080p.webp"],
  ["/image/elgato-wave-3.jpg", "/image/key-light-led.jpg", "/image/webcam-1080p.webp"],
];
const ICONS = [
  <svg key="m" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4M6 8h5M6 11h8" /></svg>,
  <svg key="t" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z" /><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" /></svg>,
  <svg key="w" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12V8H6a2 2 0 0 1 0-4h12v4" /><path d="M4 6v12a2 2 0 0 0 2 2h14v-4" /><path d="M18 12a2 2 0 0 0 0 4h4v-4Z" /></svg>,
];
export default async function Inspirasi() {
  const all = await getProducts();
  const products = all.map((p) => ({ slug: p.slug, nama: p.nama, kategori: p.kategori, harga: p.harga, stok: p.stok, gambar: p.gambar || "", spek: p.spek || [] }));
  return (<div className="inspirasi-page">
    <section className="wrap insp-hero">
      <span className="insp-eyebrow">INSPIRASI KOMUNITAS &amp; LAB</span>
      <h1>Kurasi Setup &amp; Komparasi Gear</h1>
      <p>Jelajahi setup ruang kerja dan arena gaming impian, lalu adu spesifikasi hardware sebelum memesan.</p>
    </section>
    <section className="wrap insp-section">
      <div className="insp-grid">{SETUPS.map((s, i) => (
        <article key={s.t} className={"insp-card tone-" + (i % 3)}>
          <div className="insp-visual insp-art"><span className="insp-art-icon">{ICONS[i % 3]}</span><em>{s.tag}</em></div>
          <div className="insp-body">
            <p className="insp-by">Kreator: {s.by}</p>
            <h3>{s.t}</h3><p className="insp-sub">{s.s}</p>
            <strong className="insp-label">PERANGKAT UTAMA TERPASANG</strong>
            <ul className="insp-items">{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
            <div className="insp-foot"><span><small>ESTIMASI TOTAL BIAYA</small><b>{rupiah(s.total)}</b></span><Link className="btn sm" href="/katalog">Lihat Produk →</Link></div>
          </div>
        </article>))}
      </div>
    </section>
    <section className="insp-band"><div className="wrap"><CompareTool products={products} /></div></section>
    <section className="wrap insp-section">
      <div className="insp-support"><div><h3>Layanan Tech Support TECH CARE</h3><p>Konsultasi setup, audio routing, dan kompatibilitas perangkat.</p><p className="insp-hours"><b>JAM LAYANAN WHATSAPP</b><br />{JAM}</p></div><a className="btn wa" href={waLink()} target="_blank" rel="noopener">Hubungi Tim Kami via WhatsApp</a></div>
      <h2>Pertanyaan Umum</h2>
      <div className="insp-faq">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </section>
  </div>);
}
