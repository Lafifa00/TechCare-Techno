"use client";
import { useState } from "react";
const PATHS = {
  titip: {
    label: "Titip Jual",
    intro: "Barangmu dipajang di katalog Tech Care, dan kamu menerima hasilnya setelah terjual.",
    steps: [
      { t: "Isi form", d: "Ceritakan barangmu: jenis, merek, kondisi, jumlah, dan harga yang diharapkan. Lampirkan foto agar proses lebih cepat.", c: ["Nama dan merek", "Foto barang", "Harga harapan"] },
      { t: "Verifikasi", d: "Tim kami menghubungi lewat WhatsApp lalu memeriksa foto, kelengkapan, dan keaslian barang. Jika perlu, barang dibawa ke toko untuk dicek langsung.", c: ["Foto jelas", "Kotak dan aksesori", "Bukti pembelian"] },
      { t: "Sepakati", d: "Harga jual, biaya titip, dan masa titip disepakati lewat chat sebelum barang tayang, supaya tidak ada kejutan di belakang.", c: ["Harga jual", "Biaya titip", "Masa titip"] },
      { t: "Tayang", d: "Barang dipajang di katalog dan dipromosikan. Pertanyaan calon pembeli kami yang melayani.", c: ["Foto katalog", "Promosi", "Layanan chat"] },
      { t: "Terjual dan dibayar", d: "Setelah barang terjual, pembayaran diteruskan kepadamu sesuai kesepakatan awal.", c: ["Transfer", "Bukti pembayaran"] },
    ],
  },
  putus: {
    label: "Jual Putus",
    intro: "Barang langsung dibeli oleh Tech Care setelah lolos pengecekan. Cocok kalau kamu butuh dana cepat.",
    steps: [
      { t: "Isi form", d: "Ceritakan barangmu: jenis, merek, kondisi, jumlah, dan harga yang diharapkan. Lampirkan foto agar proses lebih cepat.", c: ["Nama dan merek", "Foto barang", "Harga harapan"] },
      { t: "Penilaian", d: "Tim kami menilai barang dari foto dan data yang kamu kirim, termasuk kondisi dan kelengkapannya.", c: ["Foto beberapa sisi", "Kondisi fisik", "Kelengkapan"] },
      { t: "Penawaran", d: "Kami mengirim penawaran harga beli lewat WhatsApp. Kamu bebas menerima atau menawar.", c: ["Harga beli", "Negosiasi"] },
      { t: "Serah terima", d: "Barang dicek langsung di toko atau dikirim lewat kurir. Jika sesuai dengan data awal, transaksi dilanjutkan.", c: ["Cek langsung", "Kurir atau antar"] },
      { t: "Pembayaran", d: "Pembayaran diterima setelah barang lolos pengecekan dan serah terima selesai.", c: ["Transfer", "Bukti pembayaran"] },
    ],
  },
};
export default function MitraFlow() {
  const [key, setKey] = useState("titip");
  const [i, setI] = useState(0);
  const path = PATHS[key], n = path.steps.length, s = path.steps[i];
  const pick = (k) => { setKey(k); setI(0); };
  const onKey = (e) => { if (e.key === "ArrowRight") setI((x) => Math.min(n - 1, x + 1)); if (e.key === "ArrowLeft") setI((x) => Math.max(0, x - 1)); };
  return (
    <div className="flow" onKeyDown={onKey}>
      <div className="flow-toggle" role="group" aria-label="Pilih skema">
        {Object.entries(PATHS).map(([k, p]) => (
          <button key={k} type="button" className={"flow-tab" + (k === key ? " on" : "")} aria-pressed={k === key} onClick={() => pick(k)}>{p.label}</button>))}
      </div>
      <p className="flow-intro">{path.intro}</p>
      <ol className="flow-track" style={{ "--p": `${(i / (n - 1)) * 100}%` }}>
        <li className="flow-line" aria-hidden="true"><i /></li>
        {path.steps.map((st, idx) => (
          <li key={st.t}>
            <button type="button" className={"flow-node" + (idx === i ? " active" : idx < i ? " done" : "")} aria-current={idx === i ? "step" : undefined} onClick={() => setI(idx)}>
              <span className="flow-dot">{idx < i ? "✓" : idx + 1}</span>
              <span className="flow-label">{st.t}</span>
            </button>
          </li>))}
      </ol>
      <div className="flow-panel" key={key + i} aria-live="polite">
        <div className="flow-panel-num">{String(i + 1).padStart(2, "0")}</div>
        <div className="flow-panel-body">
          <span className="flow-step-of">Langkah {i + 1} dari {n} · {path.label}</span>
          <h3>{s.t}</h3>
          <p>{s.d}</p>
          <div className="flow-chips">{s.c.map((x) => <span key={x}>{x}</span>)}</div>
        </div>
        <div className="flow-actions">
          <button type="button" className="flow-btn ghost" onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0}>← Sebelumnya</button>
          {i < n - 1 ? <button type="button" className="flow-btn" onClick={() => setI(i + 1)}>Lanjut →</button>
            : <a className="flow-btn" href="#daftar-mitra" onClick={() => window.dispatchEvent(new CustomEvent("mitra-skema", { detail: key }))}>Daftar {path.label} ↓</a>}
        </div>
      </div>
    </div>
  );
}
