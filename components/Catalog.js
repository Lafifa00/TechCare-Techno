"use client";
import { useState } from "react";
import ProductCard from "./ProductCard";
export default function Catalog({ products }) {
  const cats = ["Semua", ...new Set(products.map((p) => p.kategori))];
  const [c, setC] = useState("Semua");
  const [q, setQ] = useState("");
  const list = products.filter((p) => (c === "Semua" || p.kategori === c) && p.nama.toLowerCase().includes(q.trim().toLowerCase()));
  return (<>
    <div className="catalog-toolbar">
      <div className="catalog-search-wrap">
        <input className="catalog-search" type="search" placeholder="Cari produk, misalnya mic atau headset" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Cari produk" />
        <span className="catalog-search-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
        </span>
      </div>
      <div className="chips">{cats.map((x) => <button key={x} className="chip" aria-pressed={x === c} onClick={() => setC(x)}>{x}</button>)}</div>
    </div>
    <p className="catalog-count">{list.length} produk ditemukan</p>
    {list.length ? <div className="grid">{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
      : <div className="catalog-empty">Produk tidak ditemukan. Coba kata kunci lain atau tanyakan ke tim kami lewat WhatsApp.</div>}
  </>);
}
