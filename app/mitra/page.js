"use client";
import { useState } from "react";
import { waLink } from "@/lib/config";
const STEPS = [["01", "Isi form", "Ceritakan barang yang ingin kamu jual: jenis, merek, kondisi, dan harga yang diharapkan."], ["02", "Verifikasi & cek barang", "Tim kami menghubungi lewat WhatsApp, lalu mengecek foto atau kondisi barang."], ["03", "Tayang atau dibeli", "Barang kami pajang di katalog (titip jual) atau langsung kami beli (jual putus)."], ["04", "Terima pembayaran", "Setelah terjual atau disepakati, pembayaran kamu terima sesuai kesepakatan."]];
const SKEMA = [["Titip Jual", "Barang kamu tayang di katalog Tech Care. Kami bantu promosi dan melayani calon pembeli. Biaya dan pembagian hasil disepakati sebelum barang tayang."], ["Jual Putus", "Barang dicek langsung oleh tim kami, lalu dibeli sesuai harga yang disepakati. Cocok kalau kamu butuh dana cepat."]];
const SYARAT = ["Barang asli (original) dan berfungsi normal", "Foto jelas dari beberapa sisi, termasuk kelengkapan kotak dan aksesori", "Menyertakan bukti pembelian atau garansi jika ada", "Bersedia dicek oleh tim sebelum tayang atau dibeli"];
export default function Mitra() {
  const [f, setF] = useState({ nama: "", wa: "", kota: "", kategori: "Mikrofon", barang: "", kondisi: "Baru", jumlah: "1", harga: "", skema: "Belum tahu", foto: "", catatan: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const go = (e) => {
    e.preventDefault();
    window.open(waLink(`Halo Tech Care, saya mau daftar Program Mitra.\n\nNama: ${f.nama}\nWhatsApp: ${f.wa}\nKota: ${f.kota}\nKategori barang: ${f.kategori}\nNama/merek barang: ${f.barang}\nKondisi: ${f.kondisi}\nJumlah: ${f.jumlah}\nHarga yang diharapkan: ${f.harga}\nSkema: ${f.skema}\nLink foto: ${f.foto || "-"}\nCatatan: ${f.catatan || "-"}`), "_blank", "noopener,noreferrer");
  };
  return (<div className="mitra-page">
    <section className="wrap mitra-hero">
      <span className="mitra-eyebrow">PROGRAM MITRA</span>
      <h1>Punya perangkat streaming atau gaming untuk dijual? Jadi mitra Tech Care.</h1>
      <p>Pelanggan dan pegiat komunitas bisa menjual barangnya lewat Tech Care. Kami bantu verifikasi, promosi, dan pertemukan dengan pembeli yang tepat.</p>
      <div className="cta"><a className="btn" href="#daftar-mitra">Daftar jadi mitra</a><a className="btn ghost" href="#skema-mitra">Lihat skema</a></div>
    </section>
    <section className="wrap mitra-section" id="skema-mitra">
      <h2>Dua skema untuk mitra</h2>
      <div className="mitra-skema">{SKEMA.map(([t, d], i) => <div key={t} className={"mitra-card tone-" + i}><h3>{t}</h3><p>{d}</p></div>)}</div>
    </section>
    <section className="mitra-band"><div className="wrap">
      <h2>Alurnya sederhana</h2>
      <div className="mitra-steps">{STEPS.map(([n, t, d]) => <div key={n} className="mitra-step"><b>{n}</b><h3>{t}</h3><p>{d}</p></div>)}</div>
    </div></section>
    <section className="wrap mitra-section mitra-layout" id="daftar-mitra">
      <div>
        <h2>Syarat barang</h2>
        <ul className="chk mitra-syarat">{SYARAT.map((s) => <li key={s}>{s}</li>)}</ul>
        <p className="mitra-note">Skema, biaya, dan harga final disepakati lewat chat sebelum barang tayang atau dibeli.</p>
      </div>
      <form className="mitra-form" onSubmit={go}>
        <h3>Form pendaftaran mitra</h3>
        <label>Nama<input required value={f.nama} onChange={set("nama")} /></label>
        <label>Nomor WhatsApp<input required inputMode="tel" placeholder="08xxxxxxxxxx" value={f.wa} onChange={set("wa")} /></label>
        <label>Kota<input required value={f.kota} onChange={set("kota")} /></label>
        <label>Kategori barang<select value={f.kategori} onChange={set("kategori")}><option>Mikrofon</option><option>Kamera</option><option>Capture card</option><option>Lighting</option><option>Headset</option><option>Periferal</option><option>PC</option><option>Lainnya</option></select></label>
        <label>Nama dan merek barang<input required placeholder="Contoh: Shure SM7B" value={f.barang} onChange={set("barang")} /></label>
        <div className="mitra-two"><label>Kondisi<select value={f.kondisi} onChange={set("kondisi")}><option>Baru</option><option>Bekas, kondisi mulus</option><option>Bekas, ada minus</option></select></label>
          <label>Jumlah<input type="number" min="1" value={f.jumlah} onChange={set("jumlah")} /></label></div>
        <label>Harga yang diharapkan<input required placeholder="Contoh: Rp5.500.000" value={f.harga} onChange={set("harga")} /></label>
        <label>Skema<select value={f.skema} onChange={set("skema")}><option>Belum tahu</option><option>Titip jual</option><option>Jual putus</option></select></label>
        <label>Link foto (Google Drive atau Instagram)<input placeholder="Boleh dikosongkan, kirim foto lewat WhatsApp" value={f.foto} onChange={set("foto")} /></label>
        <label>Catatan<textarea rows={3} value={f.catatan} onChange={set("catatan")} /></label>
        <button className="btn wa" type="submit">Kirim lewat WhatsApp</button>
      </form>
    </section>
  </div>);
}
