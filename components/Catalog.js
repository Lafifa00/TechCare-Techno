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
      <input className="catalog-search" type="search" placeholder="Cari produk, misalnya mic atau headset" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Cari produk" />
      <div className="chips">{cats.map((x) => <button key={x} className="chip" aria-pressed={x === c} onClick={() => setC(x)}>{x}</button>)}</div>
    </div>
    <p className="catalog-count">{list.length} produk ditemukan</p>
    {list.length ? <div className="products-grid">{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
      : <div className="catalog-empty">Produk tidak ditemukan. Coba kata kunci lain atau tanyakan ke tim kami lewat WhatsApp.</div>}
  </>);
}
