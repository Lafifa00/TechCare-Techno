import "./globals.css";
import "./theme.css";
import Link from "next/link";
import Nav from "@/components/Nav";
import ThemeToggle from "@/components/ThemeToggle";
import Chatbot from "@/components/Chatbot";
import Footer from "@/components/Footer";
import ParallaxScroll from "@/components/ParallaxScroll";
export const metadata = { title: "Tech Care – Streaming Gear & Setup Solution", description: "Perangkat streaming dan gaming, konsultasi, serta layanan dan tutorial pemasangan." };
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };
export default function RootLayout({ children }) {
  return (<html lang="id" suppressHydrationWarning><head>
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
    <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme:light)').matches?'light':'dark');document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}" }} /></head>
    <body><div className="plx" aria-hidden="true"><i className="plx-a" /><i className="plx-b" /><i className="plx-c" /></div><header><div className="wrap hd">
      <Link href="/" className="brand"><img src="/logo.png" alt="" /><span><b>TECH CARE</b><small>STREAMING GEAR & SETUP SOLUTION</small></span></Link>
      <Nav /><ThemeToggle /></div></header>
      <main>{children}</main>
      <Footer />
      <Nav bottom /><Chatbot /><ParallaxScroll /></body></html>);
}
