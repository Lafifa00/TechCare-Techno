import Link from "next/link";
import { waLink, WA_NUMBER, JAM, EMAIL, ALAMAT } from "@/lib/config";
const DEFAULT_ALAMAT = "Jl. Pemuda No. 118, Sekayu, Semarang Tengah, Kota Semarang, Jawa Tengah 50132";
const alamat = !ALAMAT || ALAMAT.startsWith("Isi alamat") ? DEFAULT_ALAMAT : ALAMAT;
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(alamat)}`;
const wa = "+" + WA_NUMBER.slice(0, 2) + " " + WA_NUMBER.slice(2, 5) + "-" + WA_NUMBER.slice(5, 9) + "-" + WA_NUMBER.slice(9);
const Ico = ({ children }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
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
          <div className="footer-map">
            <iframe title="Lokasi toko Tech Care di Semarang" src={`https://www.google.com/maps?q=${encodeURIComponent(alamat)}&z=16&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            <span className="footer-map-chip">Lokasi Tech Care</span>
            <a className="footer-map-btn" href={mapsUrl} target="_blank" rel="noopener">Buka di Google Maps</a>
          </div>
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
          <h4>Hubungi Kami</h4>
          <div className="fc-item"><span className="fc-ico"><Ico><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></Ico></span><div><small>Alamat</small><p>{alamat}</p></div></div>
          <div className="fc-item"><span className="fc-ico"><Ico><path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.2A8.5 8.5 0 1 1 20 11.5Z" /><path d="M8 8.5c.5 3 2.5 5 5.5 6" /></Ico></span><div><small>WhatsApp</small><p><a href={waLink()} target="_blank" rel="noopener">{wa}</a></p></div></div>
          <div className="fc-item"><span className="fc-ico"><Ico><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></Ico></span><div><small>Email</small><p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p></div></div>
          <div className="fc-item"><span className="fc-ico"><Ico><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Ico></span><div><small>Jam layanan</small><p>{JAM}</p></div></div>
        </div>
      </div>
      <div className="wrap footer-bottom">© 2026 Tech Care. Streaming gear, konsultasi, dan solusi pemasangan.</div>
    </footer>
  );
}
