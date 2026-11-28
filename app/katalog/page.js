import Catalog from "@/components/Catalog";
import { getProducts } from "@/lib/products";
export const metadata = { title: "Produk – Tech Care" };
export const revalidate = 60;
export default async function Katalog() {
  const products = await getProducts();
  return (<>
    <section className="wrap catalog-hero">
      <span className="catalog-eyebrow">TECHCARE CATALOG</span>
      <h1><span>Perangkat streaming &amp; gaming,</span> <span>siap kirim dan siap pasang.</span></h1>
      <p>Pilih perangkat yang kamu butuhkan. Stok diperbarui langsung, dan kamu bisa memesan sekaligus jasa pemasangan lewat WhatsApp.</p>
    </section>
    <section className="wrap catalog-body"><Catalog products={products} /></section>
  </>);
}
