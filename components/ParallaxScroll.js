"use client";
import { useEffect } from "react";
// Parallax: mengisi variabel CSS --sy (posisi scroll) dan memberi efek muncul saat di-scroll.
const REVEAL = ".process-card,.product-card,.feature-card,.insp-card,.mitra-card,.mitra-step,.installation-card,.tutorial-card,.review-card,.cmp-board,.mh-card,.stats-dashboard,.consultation-form,.consultation-info-card,.consultation-contact-card,.mform";
export default function ParallaxScroll() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ticking = false;
    const update = () => { root.style.setProperty("--sy", String(Math.round(window.scrollY))); ticking = false; };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("rv-in"); io.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });
    const arm = () => document.querySelectorAll(REVEAL).forEach((el) => {
      if (!el.dataset.rv) { el.dataset.rv = "1"; el.classList.add("rv"); io.observe(el); }
    });
    arm();
    const mo = new MutationObserver(arm);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); mo.disconnect(); };
  }, []);
  return null;
}
