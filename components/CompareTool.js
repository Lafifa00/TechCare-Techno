"use client";
import { useState } from "react";
import Link from "next/link";
import { rupiah } from "@/lib/data";
import { waLink } from "@/lib/config";
const stok = (s) => (s <= 0 ? ["out", "Habis"] : s <= 3 ? ["low", "Stok menipis"] : ["ok", "Tersedia"]);
const short = (n) => n.split(" ").slice(0, 3).join(" ");
function Slot({ p, tag, active, best, onClick }) {
  const [c, l] = stok(p.stok);
  return (
    <button type="button" className={"cmp-slot" + (active ? " active" : "")} onClick={onClick} aria-pressed={active}>
      <span className="cmp-slot-tag">{tag}</span>
      {best && <span className="cmp-best">Lebih hemat</span>}
      <span className="cmp-thumb">{p.gambar ? <img src={p.gambar} alt="" /> : <span>{p.nama[0]}</span>}</span>
      <span className="cmp-cat">{p.kategori}</span>
      <strong>{p.nama}</strong>
      <b className="cmp-price">{rupiah(p.harga)}</b>
      <span className={"b " + c}>{l}</span>
      <span className="cmp-slot-hint">{active ? "Pilih produk di bawah ↓" : "Klik untuk ganti"}</span>
    </button>
  );
}
export default function CompareTool({ products }) {
  const idx = (s, d) => { const i = products.findIndex((p) => p.slug === s); return i >= 0 ? i : d; };
  const [a, setA] = useState(idx("shure-sm7b", 0));
  const [b, setB] = useState(idx("elgato-wave-3", Math.min(1, products.length - 1)));
  const [slot, setSlot] = useState("b");
  const [cat, setCat] = useState("Semua");
  const [onlyDiff, setOnlyDiff] = useState(false);
  const A = products[a], B = products[b];
  const cats = ["Semua", ...new Set(products.map((p) => p.kategori))];
  const pick = (i) => { if (slot === "a") { setA(i); setSlot("b"); } else { setB(i); setSlot("a"); } };
  const labels = [];
  [A, B].forEach((p) => (p.spek || []).forEach(([k]) => { if (!labels.includes(k)) labels.push(k); }));
  const val = (p, k) => (p.spek || []).find(([x]) => x === k)?.[1] || "Tidak tersedia";
  const rows = [["Ketersediaan", stok(A.stok)[1], stok(B.stok)[1]], ["Kategori", A.kategori, B.kategori], ...labels.map((k) => [k, val(A, k), val(B, k)])];
  const shown = onlyDiff ? rows.filter(([, x, y]) => x !== y) : rows;
  const maxP = Math.max(A.harga, B.harga, 1), cheaperA = A.harga < B.harga, cheaperB = B.harga < A.harga;
  const diffCount = rows.filter(([, x, y]) => x !== y).length;
  return (
    <div className="cmp">
      <span className="cmp-eyebrow">ALAT PERBANDINGAN</span>
      <h2>Bandingkan Perangkat Sebelum Membeli</h2>
      <p className="cmp-sub">Klik kotak A atau B, pilih produk dari daftar di bawahnya, lalu lihat perbedaannya secara langsung.</p>
      <div className="cmp-arena">
        <Slot p={A} tag="A" active={slot === "a"} best={cheaperA} onClick={() => setSlot("a")} />
        <div className="cmp-vs"><span>VS</span><button type="button" aria-label="Tukar posisi A dan B" onClick={() => { setA(b); setB(a); }}>⇄</button></div>
        <Slot p={B} tag="B" active={slot === "b"} best={cheaperB} onClick={() => setSlot("b")} />
      </div>
      <div className="cmp-picker-wrap">
        <div className="chips">{cats.map((c) => <button key={c} type="button" className="chip" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}</div>
        <div className="cmp-picker">
          {products.map((p, i) => (cat === "Semua" || p.kategori === cat) && (
            <button type="button" key={p.slug} className={"cmp-chip" + (i === a ? " is-a" : "") + (i === b ? " is-b" : "")} onClick={() => pick(i)}>
              <span className="cmp-chip-img">{p.gambar ? <img src={p.gambar} alt="" /> : p.nama[0]}</span>
              <span><b>{short(p.nama)}</b><small>{rupiah(p.harga)}</small></span>
              {(i === a || i === b) && <em>{i === a ? "A" : "B"}</em>}
            </button>))}
        </div>
      </div>
      <div className="cmp-board" key={A.slug + "-" + B.slug}>
        <div className="cmp-toolbar">
          <label className="cmp-toggle"><input type="checkbox" checked={onlyDiff} onChange={(e) => setOnlyDiff(e.target.checked)} /><span /> Tampilkan hanya perbedaan</label>
          <span className="cmp-count">{diffCount} perbedaan dari {rows.length} aspek</span>
        </div>
        <div className="cmp-line cmp-price-row">
          <span className="cmp-key">Harga</span>
          {[[A, cheaperA], [B, cheaperB]].map(([p, win], k) => (
            <span key={k} className={"cmp-val" + (win ? " win" : "")}>
              <b>{rupiah(p.harga)}</b>
              <span className="cmp-bar"><i style={{ width: `${Math.round((p.harga / maxP) * 100)}%` }} /></span>
              {win && <em>Lebih hemat</em>}
            </span>))}
        </div>
        {A.harga !== B.harga && <p className="cmp-diff">Selisih harga <b>{rupiah(Math.abs(A.harga - B.harga))}</b></p>}
        {shown.length === 0 ? <p className="cmp-empty">Tidak ada perbedaan pada aspek yang tercatat.</p> : shown.map(([k, x, y]) => (
          <div className={"cmp-line" + (x === y ? " same" : "")} key={k}>
            <span className="cmp-key">{k}</span>
            <span className="cmp-val">{x}</span>
            <span className="cmp-val">{y}</span>
          </div>))}
        <div className="cmp-actions">
          <Link className="btn ghost" href={`/produk/${A.slug}`}>Detail {short(A.nama)}</Link>
          <Link className="btn ghost" href={`/produk/${B.slug}`}>Detail {short(B.nama)}</Link>
          <a className="btn wa" target="_blank" rel="noopener" href={waLink(`Halo Tech Care, saya bingung memilih antara ${A.nama} dan ${B.nama}. Mohon rekomendasinya.`)}>Minta Rekomendasi</a>
        </div>
      </div>
    </div>
  );
}
