export const WA_NUMBER = "6285924681057";
export const waLink = (t = "Halo Tech Care, saya butuh bantuan setup.") => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t)}`;
export const JAM = "Senin – Minggu: 09.00 – 22.00 WIB";

// Tutorial: isi id video YouTube (bagian setelah v= di link). Kosongkan untuk placeholder.
export const TUTORIALS = [
  { id: "", title: "Pasang mic XLR dan audio interface", tag: "Mikrofon · 8 menit" },
  { id: "", title: "Setting capture card untuk konsol dan PC", tag: "Capture card · 12 menit" },
  { id: "", title: "Atur lighting supaya wajah tidak flat", tag: "Lighting · 6 menit" },
  { id: "", title: "Setup OBS pertama kali", tag: "Software · 15 menit" },
];

// Kontak untuk footer (ganti dengan data asli tokomu)
export const EMAIL = "techcare.contact@gmail.com";
export const ALAMAT = "Isi alamat lengkap tokomu di lib/config.js (ALAMAT)";
export const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=TechCare";
