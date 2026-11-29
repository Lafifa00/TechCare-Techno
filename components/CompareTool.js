"use client";
import { useState } from "react";
import Link from "next/link";
import { rupiah } from "@/lib/data";
import { waLink } from "@/lib/config";
const stok = (s) => (s <= 0 ? ["out", "Habis"] : s <= 3 ? ["low", "Stok menipis"] : ["ok", "Tersedia"]);
function Head({ p, cheaper }) {
  const [c, l] = stok(p.stok);
  return (
    <div className="cmp-head-card">
      {cheaper && <span className="cmp-best">Lebih hemat</span>}
      <div className="cmp-thumb">{p.gambar ? <img src={p.gambar} alt="" /> : <span>{p.nama[0]}</span>}</div>
      <span className="cmp-cat">{p.kategori}</span>
      <h3>{p.nama}</h3>
      <b className="cmp-price">{rupiah(p.harga)}</b>
      <span className={"b " + c}>{l}</span>
    </div>
  );
}
export default function CompareTool({ products }) {
  const find = (s) => products.findIndex((p) => p.slug === s);
  const [a, setA] = useState(Math.max(0, find("shure-sm7b")));
  const [b, setB] = useState(find("elgato-wave-3") >= 0 ? find("elgato-wave-3") : Math.min(1, products.length - 1));
  const A = products[a], B = products[b];
  const presets = [];
  const byCat = {};
  products.forEach((p, i) => { (byCat[p.kategori] = byCat[p.kategori] || []).push(i); });
  Object.entries(byCat).forEach(([k, v]) => { if (v.length > 1) presets.push([`${k}: ${products[v[0]].nama.split(" ").slice(0, 2).join(" ")} vs ${products[v[1]].nama.split(" ").slice(0, 2).join(" ")}`, v[0], v[1]]); });
  const labels = [];
  [A, B].forEach((p) => (p.spek || []).forEach(([k]) => { if (!labels.includes(k)) labels.push(k); }));
  const val = (p, k) => (p.spek || []).find(([x]) => x === k)?.[1];
  const cheaperA = A.harga < B.harga, cheaperB = B.harga < A.harga;
  const rows = [
    ["Harga", rupiah(A.harga), rupiah(B.harga), cheaperA ? "a" : cheaperB ? "b" : null],
    ["Ketersediaan", stok(A.stok)[1], stok(B.stok)[1], null],
    ["Kategori", A.kategori, B.kategori, null],
    ...labels.map((k) => [k, val(A, k) || "Tidak tersedia", val(B, k) || "Tidak tersedia", null]),
  ];
  return (
    <div className="cmp">
      <span className="cmp-eyebrow">ALAT PERBANDINGAN</span>
      <h2>Bandingkan Perangkat Sebelum Membeli</h2>
      <p className="cmp-sub">Pilih dua perangkat, lihat perbedaannya, lalu putuskan mana yang paling cocok dengan setup dan budget-mu.</p>
      {presets.length > 0 && <div className="cmp-presets">{presets.map(([t, i, j]) => <button key={t} type="button" onClick={() => { setA(i); setB(j); }}>{t}</button>)}</div>}
      <div className="cmp-pick">
        <label><span>Perangkat A</span><select value={a} onChange={(e) => setA(+e.target.value)}>{products.map((p, i) => <option key={p.slug} value={i}>{p.nama}</option>)}</select></label>
        <button type="button" className="cmp-swap" aria-label="Tukar posisi" onClick={() => { setA(b); setB(a); }}>⇄</button>
        <label><span>Perangkat B</span><select value={b} onChange={(e) => setB(+e.target.value)}>{products.map((p, i) => <option key={p.slug} value={i}>{p.nama}</option>)}</select></label>
      </div>
      <div className="cmp-board" key={A.slug + B.slug}>
        <div className="cmp-heads"><span />
          <Head p={A} cheaper={cheaperA} /><Head p={B} cheaper={cheaperB} /></div>
        {rows.map(([k, x, y, win]) => (
          <div className={"cmp-line" + (x === y ? " same" : "")} key={k}>
            <span className="cmp-key">{k}</span>
            <span className={"cmp-val" + (win === "a" ? " win" : "")}>{x}{win === "a" && <i>Lebih hemat</i>}</span>
            <span className={"cmp-val" + (win === "b" ? " win" : "")}>{y}{win === "b" && <i>Lebih hemat</i>}</span>
          </div>))}
        {A.harga !== B.harga && <p className="cmp-diff">Selisih harga <b>{rupiah(Math.abs(A.harga - B.harga))}</b></p>}
        <div className="cmp-actions">
          <Link className="btn ghost" href={`/produk/${A.slug}`}>Detail {A.nama.split(" ").slice(0, 2).join(" ")}</Link>
          <Link className="btn ghost" href={`/produk/${B.slug}`}>Detail {B.nama.split(" ").slice(0, 2).join(" ")}</Link>
          <a className="btn wa" target="_blank" rel="noopener" href={waLink(`Halo Tech Care, saya bingung memilih antara ${A.nama} dan ${B.nama}. Mohon rekomendasinya.`)}>Minta Rekomendasi</a>
        </div>
      </div>
    </div>
  );
}
