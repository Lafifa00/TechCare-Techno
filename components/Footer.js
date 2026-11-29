import Link from "next/link";
import { waLink, WA_NUMBER, JAM, EMAIL, ALAMAT, MAPS_URL } from "@/lib/config";
const wa = "+" + WA_NUMBER.slice(0, 2) + " " + WA_NUMBER.slice(2, 5) + "-" + WA_NUMBER.slice(5, 9) + "-" + WA_NUMBER.slice(9);
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-cta">
        <div>
          <h2>Belum tahu mulai dari mana?</h2>
          <p>Kirim budget dan perangkat yang sudah kamu punya. Kami balas dengan daftar yang jelas.</p>
        </div>
        <a className="btn wa" href={waLink()} target="_blank" rel="noopener">Hubungi Kami via WhatsApp</a>
      </div>
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Link href="/" className="brand"><img src="/logo.png" alt="" /><span><b>TECH CARE</b><small>STREAMING GEAR & SETUP SOLUTION</small></span></Link>
          <p>Perangkat streaming dan gaming, konsultasi gratis, serta layanan dan tutorial pemasangan untuk streamer dan gamer.</p>
        </div>
        <div>
          <h4>Menu</h4>
          <Link href="/">Beranda</Link><Link href="/katalog">Produk</Link><Link href="/inspirasi">Inspirasi</Link><Link href="/mitra">Program Mitra</Link>
        </div>
        <div>
          <h4>Layanan</h4>
          <Link href="/konsultasi">Konsultasi Gratis</Link><Link href="/layanan/pasang-di-rumah">Jasa Pasang ke Rumah</Link><Link href="/layanan">Tutorial Pemasangan</Link>
        </div>
        <div className="footer-contact">
          <h4>Kontak</h4>
          <p><span>Alamat</span>{ALAMAT}</p>
          <p><span>WhatsApp</span><a href={waLink()} target="_blank" rel="noopener">{wa}</a></p>
          <p><span>Email</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <p><span>Jam layanan</span>{JAM}</p>
          <a className="footer-map" href={MAPS_URL} target="_blank" rel="noopener">Lihat lokasi di Maps ↗</a>
        </div>
      </div>
      <div className="wrap footer-location">
        <div className="footer-map">
          <iframe title="Lokasi toko Tech Care di Semarang" src={`https://www.google.com/maps?q=${encodeURIComponent(ALAMAT)}&z=16&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          <span className="footer-map-chip">Lokasi Tech Care · Semarang</span>
          <a className="footer-map-btn" href={MAPS_URL} target="_blank" rel="noopener">Buka di Google Maps</a>
        </div>
      </div>
      <div className="wrap footer-bottom">© 2026 Tech Care. Streaming gear, konsultasi, dan solusi pemasangan.</div>
    </footer>
  );
}
