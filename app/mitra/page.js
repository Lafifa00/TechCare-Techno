import { waLink } from "@/lib/config";
import MitraFlow from "@/components/MitraFlow";
import MitraForms from "@/components/MitraForms";
const STEPS = [["01", "Isi form", "Ceritakan barang yang ingin kamu jual: jenis, merek, kondisi, dan harga yang diharapkan."], ["02", "Verifikasi & cek barang", "Tim kami menghubungi lewat WhatsApp, lalu mengecek foto atau kondisi barang."], ["03", "Tayang atau dibeli", "Barang kami pajang di katalog (titip jual) atau langsung kami beli (jual putus)."], ["04", "Terima pembayaran", "Setelah terjual atau disepakati, pembayaran kamu terima sesuai kesepakatan."]];
const SKEMA = [["Titip Jual", "Barang kamu tayang di katalog Tech Care. Kami bantu promosi dan melayani calon pembeli. Biaya dan pembagian hasil disepakati sebelum barang tayang."], ["Jual Putus", "Barang dicek langsung oleh tim kami, lalu dibeli sesuai harga yang disepakati. Cocok kalau kamu butuh dana cepat."]];
const SYARAT = ["Barang asli (original) dan berfungsi normal", "Foto jelas dari beberapa sisi, termasuk kelengkapan kotak dan aksesori", "Menyertakan bukti pembelian atau garansi jika ada", "Bersedia dicek oleh tim sebelum tayang atau dibeli"];
export default function Mitra() {
  return (<div className="mitra-page">
    <section className="wrap mitra-hero">
      <span className="mitra-eyebrow">PROGRAM MITRA</span>
      <h1><span>Punya perangkat streaming atau gaming untuk dijual?</span> <span>Jadi mitra Tech Care.</span></h1>
      <div className="mitra-hero-row">
        <div>
          <p>Pelanggan dan pegiat komunitas bisa menjual barangnya lewat Tech Care. Kami bantu verifikasi, promosi, dan pertemukan dengan pembeli yang tepat.</p>
          <div className="cta"><a className="btn" href="#daftar-mitra">Daftar jadi mitra</a><a className="btn ghost" href="#skema-mitra">Lihat skema</a></div>
        </div>
        <div className="mitra-hero-visual" aria-hidden="true">
          <div className="mh-card mh-a"><b>✓</b><span>Barang diverifikasi tim</span></div>
          <div className="mh-card mh-b"><b>⇄</b><span>Titip jual atau jual putus</span></div>
          <div className="mh-card mh-c"><b>◎</b><span>Pembeli dari komunitas</span></div>
        </div>
      </div>
    </section>
    <section className="wrap mitra-section" id="skema-mitra">
      <h2>Dua skema untuk mitra</h2>
      <div className="mitra-skema">{SKEMA.map(([t, d], i) => <div key={t} className={"mitra-card tone-" + i}><h3>{t}</h3><p>{d}</p></div>)}</div>
    </section>
    <section className="mitra-band"><div className="wrap">
      <h2>Alurnya sederhana</h2>
      <MitraFlow />
    </div></section>
    <section className="wrap mitra-section mitra-layout" id="daftar-mitra">
      <div>
        <h2>Syarat barang</h2>
        <ul className="chk mitra-syarat">{SYARAT.map((s) => <li key={s}>{s}</li>)}</ul>
        <p className="mitra-note">Skema, biaya, dan harga final disepakati lewat chat sebelum barang tayang atau dibeli.</p>
      </div>
      <MitraForms />
    </section>
  </div>);
}
