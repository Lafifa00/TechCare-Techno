// Deskripsi lengkap produk (selain Shure SM7B yang ada di data.js).
// PENTING: spesifikasi di bawah adalah acuan umum. Samakan dengan produk asli yang kamu jual
// (cek kotak produk / halaman resmi brand) sebelum dipublikasikan.
const GAR = ["Garansi Resmi", "100% Original"];
const REV = [
  ["Contoh Pembeli 1", "Streamer", "Contoh ulasan. Ganti dengan ulasan asli pelangganmu."],
  ["Contoh Pembeli 2", "Gamer", "Contoh ulasan. Ganti dengan ulasan asli pelangganmu."],
];

export const DETAIL = {
  "elgato-wave-3": {
    sub: "USB Microphones", sku: "ELG-WAVE3", badges: GAR, ulasanList: REV,
    varian: [
      { n: "Unit Only (Standar Box)", h: 2450000, d: "Mikrofon Wave:3 lengkap dengan stand meja dan kabel USB-C." },
      { n: "Streaming Ready", h: 4000000, tag: "Populer", d: "+ Elgato Wave Mic Arm LP agar posisi mic fleksibel dan meja lebih lega." },
      { n: "Full Creator Setup", h: 4850000, d: "+ Wave Mic Arm LP + Headset Gaming 7.1 untuk monitoring suara." },
    ],
    info: { t: "Apakah butuh audio interface?", d: "Tidak. Wave:3 memakai koneksi USB-C plug and play, cukup colok ke PC atau Mac. Tidak perlu soundcard atau preamp tambahan, jadi cocok untuk streamer pemula." },
    fitur: [
      ["Kapsul Condenser Cardioid", "Menangkap suara depan dengan detail dan menekan suara dari samping dan belakang, ideal untuk streaming dan podcast."],
      ["Clipguard Anti-Distorsi", "Mencegah suara pecah saat kamu tiba-tiba berteriak atau tertawa keras di tengah siaran."],
      ["Sensor Mute Kapasitif", "Sentuh bagian atas mic untuk mute tanpa suara klik, lampu indikator menunjukkan status."],
      ["Wave Link Mixer Virtual", "Atur suara game, musik, Discord, dan mic secara terpisah untuk stream dan rekaman."],
    ],
    spek: [["Tipe Transduser", "Condenser"], ["Polar Pattern", "Cardioid"], ["Frekuensi Respon", "70 Hz – 20.000 Hz"], ["Sample Rate / Bit Depth", "Hingga 96 kHz / 24-bit"], ["Konektivitas", "USB-C (plug and play)"], ["Output Headphone", "3,5 mm, monitoring tanpa jeda"], ["Kompatibilitas", "Windows dan macOS"]],
    box: ["1x Elgato Wave:3 USB Microphone", "1x Stand meja bawaan", "1x Kabel USB-C", "1x Panduan penggunaan dan kartu garansi"],
    paired: [["Elgato Wave Mic Arm LP", 1550000], ["Pop Filter Mikrofon", 250000], ["Headset Gaming 7.1", 850000]],
  },
  "webcam-1080p": {
    sub: "Streaming Cameras", sku: "CAM-1080-60", badges: GAR, ulasanList: REV,
    varian: [
      { n: "Unit Only (Standar Box)", h: 1250000, d: "Webcam lengkap dengan kabel USB dan penutup lensa." },
      { n: "Streaming Ready", h: 1730000, tag: "Populer", d: "+ Key Light LED supaya wajah terang dan tidak flat." },
      { n: "Full Cam Setup", h: 2080000, d: "+ Key Light LED + tripod meja fleksibel untuk sudut kamera ideal." },
    ],
    info: { t: "Apakah butuh lampu tambahan?", d: "Sangat disarankan. Kualitas webcam sangat bergantung pada cahaya. Tanpa lampu, gambar cenderung berbintik dan frame rate turun. Satu key light di depan wajah sudah membuat perbedaan besar." },
    fitur: [
      ["Full HD 1080p 60 fps", "Gambar tajam dan gerakan halus, nyaman untuk live streaming dan video call."],
      ["Autofocus Cepat", "Wajah dan objek tetap fokus saat kamu bergerak atau menunjukkan barang ke kamera."],
      ["Mikrofon Ganda Bawaan", "Cukup untuk meeting dan obrolan santai, dan bisa diganti mic eksternal untuk kualitas siaran."],
      ["Plug and Play", "Colok ke USB, langsung terbaca di OBS, Streamlabs, Zoom, dan Teams tanpa driver rumit."],
    ],
    spek: [["Resolusi Maksimum", "1920 × 1080 (Full HD)"], ["Frame Rate", "Hingga 60 fps"], ["Sudut Pandang", "Sekitar 78°"], ["Fokus", "Autofocus"], ["Mikrofon", "Ganda (stereo) bawaan"], ["Konektivitas", "USB (plug and play)"], ["Kompatibilitas", "OBS, Streamlabs, Zoom, Teams"]],
    box: ["1x Webcam 1080p", "1x Kabel USB", "1x Penutup lensa privasi", "1x Panduan penggunaan dan kartu garansi"],
    paired: [["Key Light LED", 480000], ["Tripod Meja Fleksibel", 350000], ["Ring Light Clip-on", 220000]],
  },
  "capture-card-4k": {
    sub: "Capture Cards", sku: "CAP-4K-PRO", badges: GAR, ulasanList: REV,
    varian: [
      { n: "Unit Only (Standar Box)", h: 1600000, d: "Capture card lengkap dengan kabel USB." },
      { n: "Console Streaming", h: 1850000, tag: "Populer", d: "+ Kabel HDMI 2.1 berkualitas untuk PS5 atau Xbox Series." },
      { n: "Dual PC Rig", h: 2250000, d: "+ Kabel HDMI 2.1 + USB hub 3.2 untuk setup dua PC." },
    ],
    info: { t: "Konsol atau PC yang kamu pakai?", d: "Capture card dipakai untuk menyiarkan layar konsol (PS5, Xbox, Switch) atau PC kedua ke PC streaming. Beri tahu perangkatmu, kami bantu pilih paket kabel dan port USB yang tepat." },
    fitur: [
      ["Capture hingga 4K", "Rekam dan siarkan gameplay konsol dengan detail tajam, dan bisa diturunkan ke 1080p untuk stream."],
      ["Pass-through Latensi Rendah", "Layar game tetap lancar tanpa jeda di monitor, sementara PC streaming menangkap gambarnya."],
      ["USB Plug and Play", "Tidak perlu catu daya terpisah, langsung terbaca di OBS dan aplikasi rekam lain."],
      ["Kompatibel Banyak Platform", "Bekerja dengan PS5, Xbox Series, Nintendo Switch, dan PC atau laptop."],
    ],
    spek: [["Resolusi Capture", "Hingga 4K (2160p)"], ["Pass-through", "Hingga 4K"], ["Antarmuka", "USB 3.0 / USB-C"], ["Latensi", "Rendah (siap live)"], ["Kompatibilitas Konsol", "PS5, Xbox Series, Switch"], ["Software", "OBS, Streamlabs, XSplit"], ["Catu Daya", "Via USB, tanpa adaptor"]],
    box: ["1x Capture Card 4K", "1x Kabel USB", "1x Kabel HDMI", "1x Panduan penggunaan dan kartu garansi"],
    paired: [["Kabel HDMI 2.1 Premium", 250000], ["USB Hub 3.2", 400000], ["Elgato Wave:3 USB Mic", 2450000]],
  },
  "key-light-led": {
    sub: "Studio Lighting", sku: "LGT-KEY-LED", badges: GAR, ulasanList: REV,
    varian: [
      { n: "Unit Only (Standar Box)", h: 480000, d: "Key light LED lengkap dengan stand meja." },
      { n: "Streaming Ready", h: 830000, tag: "Populer", d: "+ Tripod meja fleksibel untuk mengatur posisi dan sudut cahaya." },
      { n: "Dual Light Setup", h: 960000, d: "2 unit key light untuk cahaya depan kiri dan kanan yang merata." },
    ],
    info: { t: "Bagaimana menata lampu yang benar?", d: "Letakkan lampu sejajar atau sedikit di atas mata, sekitar 45° dari arah wajah. Hindari cahaya dari belakang monitor. Kami bisa bantu atur posisi lewat layanan pemasangan." },
    fitur: [
      ["Cahaya Lembut Bebas Kedip", "Aman untuk kamera dan mata, tidak muncul garis atau flicker saat live."],
      ["Suhu Warna Dapat Diatur", "Dari putih hangat sampai putih dingin, menyesuaikan warna kulit dan suasana ruangan."],
      ["Kecerahan Dimmable", "Atur terang redup sesuai jam siaran dan jarak duduk."],
      ["Stand Meja Ringkas", "Tidak memakan tempat, dan bisa dipasang di meja gaming yang sempit."],
    ],
    spek: [["Tipe Lampu", "LED panel"], ["Suhu Warna", "2700K – 6500K"], ["Kecerahan", "Dimmable 10 – 100%"], ["Daya", "Sekitar 15 W"], ["Kontrol", "Tombol sentuh / remote"], ["Pemasangan", "Meja, clamp, atau tripod"], ["Flicker", "Bebas kedip (flicker-free)"]],
    box: ["1x Key Light LED", "1x Stand meja", "1x Adaptor daya / kabel USB", "1x Panduan penggunaan dan kartu garansi"],
    paired: [["Tripod Meja Fleksibel", 350000], ["Webcam 1080p 60fps", 1250000], ["Background Backdrop Lipat", 300000]],
  },
  "headset-71": {
    sub: "Gaming Headsets", sku: "HDS-71-GAME", badges: GAR, ulasanList: REV,
    varian: [
      { n: "Unit Only (Standar Box)", h: 850000, d: "Headset lengkap dengan mikrofon boom yang bisa dilepas." },
      { n: "Streaming Ready", h: 1700000, tag: "Populer", d: "+ Elgato Wave:3 untuk suara mic lebih jernih saat siaran (headset hanya untuk monitoring)." },
      { n: "Comfort Pack", h: 1000000, d: "+ Stand headset dan earpad cadangan." },
    ],
    info: { t: "Mic headset atau mic terpisah?", d: "Mic headset sudah cukup untuk main bareng teman. Untuk streaming dengan kualitas suara siaran, kami sarankan mic terpisah, dan headset dipakai untuk mendengarkan saja." },
    fitur: [
      ["Surround Virtual 7.1", "Suara langkah dan arah tembakan lebih mudah dikenali, keuntungan nyata di game kompetitif."],
      ["Driver 50 mm", "Bass padat dan suara jernih untuk game, film, dan musik."],
      ["Mikrofon Boom Detachable", "Mic bisa dilepas saat tidak dipakai, dengan peredam bising untuk suara lebih bersih."],
      ["Earpad Empuk Tahan Lama", "Nyaman dipakai berjam-jam saat marathon gaming atau live panjang."],
    ],
    spek: [["Driver", "50 mm"], ["Surround", "Virtual 7.1"], ["Frekuensi Respon", "20 Hz – 20.000 Hz"], ["Impedansi", "32 Ω"], ["Mikrofon", "Boom detachable, noise-cancelling"], ["Konektivitas", "USB / 3,5 mm"], ["Kompatibilitas", "PC, laptop, dan konsol (mode 3,5 mm)"]],
    box: ["1x Headset Gaming 7.1", "1x Mikrofon boom detachable", "1x Kabel USB / 3,5 mm", "1x Panduan penggunaan dan kartu garansi"],
    paired: [["Elgato Wave:3 USB Mic", 2450000], ["Stand Headset", 150000], ["Earpad Cadangan", 100000]],
  },
  "keyboard-mekanik": {
    sub: "Mechanical Keyboards", sku: "KBD-75-MEK", badges: GAR, ulasanList: REV,
    varian: [
      { n: "Unit Only (Standar Box)", h: 750000, d: "Keyboard mekanik 75% lengkap dengan kabel USB-C." },
      { n: "Desk Ready", h: 1070000, tag: "Populer", d: "+ Desk mat besar agar meja rapi dan suara ketikan lebih redam." },
      { n: "Full Peripheral Set", h: 1500000, d: "+ Desk mat + mouse ringan untuk kombinasi gaming lengkap." },
    ],
    info: { t: "Switch mana yang cocok untukmu?", d: "Linear halus dan cepat untuk gaming, tactile untuk mengetik dan bermain bergantian. Hubungi kami untuk saran sesuai kebiasaanmu, dan stok bisa dicek saat restock." },
    fitur: [
      ["Layout 75% Ringkas", "Tetap punya tombol panah dan fungsi, tetapi hemat tempat sehingga ruang untuk mouse lebih luas."],
      ["Switch Mekanik Responsif", "Aktuasi jelas dan konsisten, tahan jutaan kali ketikan."],
      ["Anti-Ghosting", "Semua tombol terbaca saat ditekan bersamaan, penting untuk kombo game."],
      ["Lampu RGB", "Backlight bisa diatur efek dan warnanya agar serasi dengan setup meja."],
    ],
    spek: [["Layout", "75% (sekitar 80+ tombol)"], ["Tipe Switch", "Mekanik"], ["Konektivitas", "Kabel USB-C"], ["Anti-Ghosting", "N-key rollover"], ["Lampu", "RGB backlight"], ["Material Body", "ABS / plastik berkualitas"], ["Kompatibilitas", "Windows dan macOS"]],
    box: ["1x Keyboard Mekanik 75%", "1x Kabel USB-C", "1x Keycap puller dan switch puller", "1x Panduan penggunaan dan kartu garansi"],
    paired: [["Desk Mat XL", 320000], ["Mouse Gaming Ringan", 550000], ["Wrist Rest", 150000]],
  },
  "pc-streaming": {
    sub: "Streaming PC", sku: "PC-STR-R5", badges: GAR, ulasanList: REV,
    varian: [
      { n: "Unit Only (Standar Rakitan)", h: 9500000, d: "PC rakitan Ryzen 5 siap pakai, sudah terinstal OS dan driver." },
      { n: "Streaming Ready", h: 10750000, tag: "Populer", d: "+ Monitor tambahan dan software OBS yang sudah disetel." },
      { n: "Full Station", h: 13000000, d: "+ Mic Wave:3 + Webcam 1080p + Key Light untuk langsung live." },
    ],
    info: { t: "PC ini cocok untuk apa?", d: "Dirancang untuk gaming sambil streaming di satu PC, dengan prosesor yang cukup untuk game dan encoding. Untuk game berat di resolusi tinggi, konsultasikan upgrade kartu grafis." },
    fitur: [
      ["Prosesor Ryzen 5", "Banyak core untuk menjalankan game dan OBS bersamaan tanpa patah-patah."],
      ["Penyimpanan NVMe Cepat", "Booting cepat dan loading game singkat."],
      ["Perakitan dan Tes oleh Teknisi", "Dirakit rapi, diuji stabilitasnya, dan kabel di-manage agar airflow baik."],
      ["Mudah di-Upgrade", "Komponen standar sehingga RAM, SSD, dan GPU bisa ditingkatkan bertahap."],
    ],
    spek: [["Prosesor", "AMD Ryzen 5"], ["Memori", "16 GB DDR4/DDR5"], ["Penyimpanan", "SSD NVMe 512 GB"], ["Kartu Grafis", "Dedicated (sesuai paket)"], ["Catu Daya", "550 – 650 W bersertifikat"], ["Sistem Operasi", "Windows 11"], ["Konektivitas", "USB 3.x, HDMI/DisplayPort, Wi-Fi"]],
    box: ["1x PC Streaming Ryzen 5 (unit rakitan)", "1x Kabel power", "1x Panduan penggunaan", "1x Kartu garansi toko dan komponen"],
    paired: [["Monitor 24\" 144Hz", 2200000], ["Elgato Wave:3 USB Mic", 2450000], ["UPS / Stabilizer", 650000]],
  },
};

// ---------------------------------------------------------------------
// ULASAN CONTOH (2 per produk). Ini hanya untuk tampilan/demo.
// Saat sudah punya ulasan asli pelanggan, ganti isinya dan ubah ULASAN_CONTOH jadi false.
// ---------------------------------------------------------------------
export const ULASAN_CONTOH = true;
const REVIEWS = {
  "shure-sm7b": [
    ["Rian V.", "Streamer · Jakarta", "Suaranya hangat dan bersih, bunyi keyboard mekanik hampir tidak masuk sama sekali. Setelah dipasangkan dengan preamp, gain-nya aman dipakai live berjam-jam."],
    ["Dimas S.", "Podcaster · Surabaya", "Kemasan rapi dan packing aman. Tim membantu setting audio interface lewat WhatsApp sampai suaranya pas, jadi tidak perlu coba-coba sendiri."],
  ],
  "elgato-wave-3": [
    ["Nadya K.", "Streamer pemula · Semarang", "Tinggal colok USB-C langsung terbaca di OBS. Suaranya jauh lebih jernih dibanding mic headset, dan tombol mute sentuhnya enak dipakai."],
    ["Bagas A.", "Content creator · Yogyakarta", "Clipguard berguna banget waktu saya kaget atau teriak, suaranya tidak pecah. Paket dengan mic arm bikin meja jadi lebih lega."],
  ],
  "webcam-1080p": [
    ["Salsa R.", "Streamer · Bandung", "Gambar 1080p 60 fps terlihat halus, apalagi setelah ditambah key light. Autofocus-nya cepat saat saya menunjukkan barang ke kamera."],
    ["Fikri H.", "Dosen · Malang", "Dipakai untuk kelas online dan meeting. Plug and play tanpa install driver, dan hasilnya jauh lebih tajam dari webcam laptop."],
  ],
  "capture-card-4k": [
    ["Arif M.", "Streamer konsol · Jakarta", "Capture PS5 ke OBS lancar, tidak ada delay yang terasa di layar game. Teknisi membantu setting awal sampai live pertama berhasil."],
    ["Putra W.", "Gamer · Medan", "Pass-through-nya mulus dan pemasangannya simpel. Untuk rekam gameplay, hasilnya tajam dan stabil."],
  ],
  "key-light-led": [
    ["Maya L.", "Streamer · Solo", "Wajah jadi terang dan tidak flat. Suhu warnanya bisa diatur, jadi cocok di kamar yang lampunya agak kekuningan."],
    ["Yoga T.", "Content creator · Semarang", "Ukurannya ringkas dan muat di meja gaming yang sempit. Cahayanya lembut dan tidak berkedip di kamera."],
  ],
  "headset-71": [
    ["Rizky D.", "Gamer FPS · Bekasi", "Suara langkah musuh jelas arahnya, dan earpad-nya nyaman dipakai sampai berjam-jam."],
    ["Citra N.", "Streamer · Denpasar", "Mic boom-nya bisa dilepas, jadi enak dipakai main bareng teman. Bass-nya padat untuk game dan film."],
  ],
  "keyboard-mekanik": [
    ["Fajar E.", "Gamer · Tangerang", "Ukuran 75% bikin ruang untuk mouse lebih luas. Tombolnya responsif dan lampu RGB-nya bagus."],
    ["Lina S.", "Mahasiswa · Bogor", "Suara ketikannya enak dan tidak berisik berlebihan. Nyaman dipakai mengetik tugas sekaligus main game."],
  ],
  "pc-streaming": [
    ["Hendra G.", "Streamer · Jakarta", "Main game sambil live OBS lancar di satu PC. Dirakit rapi dan sudah terinstal lengkap, tinggal pakai."],
    ["Tasya B.", "Content creator · Surabaya", "Dibantu teknisi memasang dan mengatur OBS, jadi langsung bisa live di hari yang sama. Komponennya mudah di-upgrade nanti."],
  ],
};
for (const k in REVIEWS) DETAIL[k] = { ...(DETAIL[k] || {}), ulasanList: REVIEWS[k] };
