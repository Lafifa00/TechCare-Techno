"use client";
import { useEffect, useState } from "react";
import { waLink } from "@/lib/config";
const KATEGORI = ["Mikrofon", "Kamera", "Capture card", "Lighting", "Headset", "Periferal", "PC", "Lainnya"];
const KELENGKAPAN = ["Dus asli", "Kabel dan aksesori", "Kartu garansi", "Nota pembelian"];
const FOTO_HINT = "Unggah foto ke Google Drive atau Instagram, lalu tempel link-nya di sini. Minimal 3 foto: tampak depan, tampak belakang, dan kelengkapannya.";
const init = (extra) => ({ nama: "", wa: "", kota: "", kategori: "Mikrofon", barang: "", kondisi: "Bekas, kondisi mulus", kelengkapan: [], foto: "", fotoOk: false, catatan: "", ...extra });
export default function MitraForms() {
  const [tab, setTab] = useState("titip");
  const [t, setT] = useState(init({ jumlah: "1", harga: "", masa: "1 bulan" }));
  const [p, setP] = useState(init({ tahun: "", minus: "", harga: "", nego: "Bisa nego", serah: "Saya antar ke toko" }));
  useEffect(() => {
    const on = (e) => { if (e.detail === "titip" || e.detail === "putus") setTab(e.detail); };
    window.addEventListener("mitra-skema", on);
    return () => window.removeEventListener("mitra-skema", on);
  }, []);
  const val = tab === "titip" ? t : p, set = tab === "titip" ? setT : setP;
  const bind = (k) => ({ value: val[k], onChange: (e) => set({ ...val, [k]: e.target.value }) });
  const toggle = (x) => set({ ...val, kelengkapan: val.kelengkapan.includes(x) ? val.kelengkapan.filter((y) => y !== x) : [...val.kelengkapan, x] });
  const submit = (e) => {
    e.preventDefault();
    const base = `Nama: ${val.nama}\nWhatsApp: ${val.wa}\nKota: ${val.kota}\nKategori: ${val.kategori}\nBarang: ${val.barang}\nKondisi: ${val.kondisi}\nKelengkapan: ${val.kelengkapan.join(", ") || "-"}`;
    const msg = tab === "titip"
      ? `Halo Tech Care, saya mau daftar Mitra *TITIP JUAL*.\n\n${base}\nJumlah: ${t.jumlah}\nHarga jual yang diinginkan: ${t.harga}\nMasa titip: ${t.masa}\nLink foto: ${t.foto}\nCatatan: ${t.catatan || "-"}`
      : `Halo Tech Care, saya mau daftar Mitra *JUAL PUTUS*.\n\n${base}\nTahun beli / lama pemakaian: ${p.tahun}\nKondisi minus: ${p.minus || "Tidak ada"}\nHarga yang diminta: ${p.harga} (${p.nego})\nSerah terima: ${p.serah}\nLink foto: ${p.foto}\nCatatan: ${p.catatan || "-"}`;
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  };
  return (
    <div className="mform">
      <div className="mform-tabs" role="tablist" aria-label="Pilih skema">
        <button type="button" role="tab" aria-selected={tab === "titip"} className={tab === "titip" ? "on" : ""} onClick={() => setTab("titip")}>Titip Jual</button>
        <button type="button" role="tab" aria-selected={tab === "putus"} className={tab === "putus" ? "on" : ""} onClick={() => setTab("putus")}>Jual Putus</button>
      </div>
      <form key={tab} className="mform-body" onSubmit={submit}>
        <h3>{tab === "titip" ? "Form Titip Jual" : "Form Jual Putus"}</h3>
        <p className="mform-desc">{tab === "titip" ? "Barangmu dipajang di katalog Tech Care. Biaya dan masa titip disepakati lewat chat sebelum tayang." : "Barang dinilai dan dibeli langsung oleh Tech Care setelah lolos pengecekan. Harga final disepakati lewat chat."}</p>
        <div className="mform-two"><label>Nama<input required {...bind("nama")} /></label>
          <label>Nomor WhatsApp<input required inputMode="tel" placeholder="08xxxxxxxxxx" {...bind("wa")} /></label></div>
        <div className="mform-two"><label>Kota<input required {...bind("kota")} /></label>
          <label>Kategori barang<select {...bind("kategori")}>{KATEGORI.map((k) => <option key={k}>{k}</option>)}</select></label></div>
        <label>Nama dan merek barang<input required placeholder="Contoh: Shure SM7B" {...bind("barang")} /></label>
        <label>Kondisi<select {...bind("kondisi")}><option>Baru, segel</option><option>Bekas, kondisi mulus</option><option>Bekas, ada minus</option></select></label>
        {tab === "titip" ? (<>
          <div className="mform-two"><label>Jumlah<input type="number" min="1" required {...bind("jumlah")} /></label>
            <label>Masa titip<select {...bind("masa")}><option>1 bulan</option><option>2 bulan</option><option>3 bulan</option><option>Fleksibel</option></select></label></div>
          <label>Harga jual yang diinginkan<input required placeholder="Contoh: Rp5.500.000" {...bind("harga")} /></label>
        </>) : (<>
          <label>Tahun beli atau lama pemakaian<input required placeholder="Contoh: dibeli 2024, dipakai 8 bulan" {...bind("tahun")} /></label>
          <label>Kondisi minus (jika ada)<textarea rows={2} placeholder="Contoh: ada baret halus di bodi. Kosongkan jika tidak ada." {...bind("minus")} /></label>
          <div className="mform-two"><label>Harga yang diminta<input required placeholder="Contoh: Rp4.800.000" {...bind("harga")} /></label>
            <label>Negosiasi<select {...bind("nego")}><option>Bisa nego</option><option>Harga pas</option></select></label></div>
          <label>Cara serah terima<select {...bind("serah")}><option>Saya antar ke toko</option><option>Kirim lewat kurir</option><option>Minta dijemput (area tertentu)</option></select></label>
        </>)}
        <fieldset className="mform-check"><legend>Kelengkapan barang</legend>
          {KELENGKAPAN.map((x) => <label key={x} className={val.kelengkapan.includes(x) ? "on" : ""}><input type="checkbox" checked={val.kelengkapan.includes(x)} onChange={() => toggle(x)} />{x}</label>)}
        </fieldset>
        <div className="mform-photo">
          <label>Link foto barang <b className="req">wajib</b><input type="url" required placeholder="https://drive.google.com/..." {...bind("foto")} /></label>
          <small>{FOTO_HINT}</small>
          <label className="mform-ok"><input type="checkbox" required checked={val.fotoOk} onChange={(e) => set({ ...val, fotoOk: e.target.checked })} />Foto sudah lengkap dan linknya bisa dibuka siapa saja</label>
        </div>
        <label>Catatan<textarea rows={2} {...bind("catatan")} /></label>
        <button className="btn wa" type="submit">Kirim lewat WhatsApp</button>
      </form>
    </div>
  );
}
