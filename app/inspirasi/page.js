import Link from "next/link";
import { SETUPS, rupiah } from "@/lib/data";
import { waLink, JAM } from "@/lib/config";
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
export default function Inspirasi() {
  return (<div className="inspirasi-page">
    <section className="wrap insp-hero">
      <span className="insp-eyebrow">INSPIRASI KOMUNITAS &amp; LAB</span>
      <h1>Kurasi Setup &amp; Komparasi Gear</h1>
      <p>Jelajahi setup ruang kerja dan arena gaming impian, lalu adu spesifikasi hardware sebelum memesan.</p>
    </section>
    <section className="wrap insp-section">
      <div className="insp-grid">{SETUPS.map((s, i) => (
        <article key={s.t} className={"insp-card tone-" + (i % 3)}>
          <div className="insp-visual insp-collage">
            <img className="c-main" src={IMGS[i % 3][0]} alt="" loading="lazy" />
            <img className="c-a" src={IMGS[i % 3][1]} alt="" loading="lazy" />
            <img className="c-b" src={IMGS[i % 3][2]} alt="" loading="lazy" />
            <em>{s.tag}</em>
          </div>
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
    <section className="insp-band">
      <div className="wrap">
        <h2>Bandingkan Perangkat Sebelum Membeli</h2>
        <div className="insp-compare">
          <div className="cmp-row cmp-head"><span /><b>Shure SM7B</b><b>Elgato Wave:3</b></div>
          {ROWS.map((r) => <div className="cmp-row" key={r[0]}><span>{r[0]}</span><span>{r[1]}</span><span>{r[2]}</span></div>)}
          <div className="cmp-actions"><a className="btn wa" href={waLink("Halo, saya mau pesan Shure SM7B")} target="_blank" rel="noopener">Pesan Shure Sekarang</a><a className="btn wa" href={waLink("Halo, saya mau pesan Elgato Wave:3")} target="_blank" rel="noopener">Pesan Wave:3 Sekarang</a></div>
        </div>
      </div>
    </section>
    <section className="wrap insp-section">
      <div className="insp-support"><div><h3>Layanan Tech Support TECH CARE</h3><p>Konsultasi setup, audio routing, dan kompatibilitas perangkat.</p><p className="insp-hours"><b>JAM LAYANAN WHATSAPP</b><br />{JAM}</p></div><a className="btn wa" href={waLink()} target="_blank" rel="noopener">Hubungi Tim Kami via WhatsApp</a></div>
      <h2>Pertanyaan Umum</h2>
      <div className="insp-faq">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </section>
  </div>);
}
