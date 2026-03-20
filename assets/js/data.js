// ─── Configuration ─────────────────────────────────────────────────────────
const CONFIG = {
  schoolName: 'IT Solution',
  schoolFullName: 'IT Solution — Solusi Digital',
  tagline: 'Solusi Digital Profesional untuk UMKM',
  phone: '6281779105229',   // ← Ganti dengan nomor WhatsApp sekolah
  email: 'cakap.bagus@gmail.com', // ← Ganti dengan email sekolah
  address: 'Bekasi, Indonesia',
  instagram: '#',
  youtube: '#',
  linkedin: '#',
  tiktok: '#',
};

// ─── Services ───────────────────────────────────────────────────────────────
const SERVICES = [
  // ── WEB DEVELOPMENT ──
  {
    id: 'web-company-profile',
    category: 'web',
    categoryLabel: 'Web Development',
    icon: 'fa-solid fa-building-columns',
    title: 'Website Company Profile',
    desc: 'Tampilkan bisnis Anda secara profesional di internet. Desain modern, responsif, dan mudah ditemukan di Google.',
    startingPrice: 'Rp 1.500.000',
    startingPriceRaw: 1500000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 1.500.000',
        popular: false,
        note: 'Cocok untuk usaha baru',
        features: [
          { text: '5 Halaman (Home, About, Layanan, Kontak, dll)', included: true },
          { text: 'Design template profesional', included: true },
          { text: 'Mobile responsive', included: true },
          { text: 'Form kontak aktif', included: true },
          { text: 'Google Maps terintegrasi', included: false },
          { text: 'SEO Dasar (meta tags)', included: false },
          { text: 'Hosting + domain 1 tahun', included: false },
          { text: 'Revisi: 1x', included: true },
          { text: 'Support: 1 bulan', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 2.800.000',
        popular: true,
        note: 'Paling banyak dipilih',
        features: [
          { text: '8 Halaman sesuai kebutuhan', included: true },
          { text: 'Design semi-custom branded', included: true },
          { text: 'Mobile responsive', included: true },
          { text: 'Form kontak aktif', included: true },
          { text: 'Google Maps terintegrasi', included: true },
          { text: 'SEO Dasar (meta tags)', included: true },
          { text: 'Hosting + domain 1 tahun', included: true },
          { text: 'Revisi: 3x', included: true },
          { text: 'Support: 3 bulan', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 4.500.000',
        popular: false,
        note: 'Untuk bisnis serius',
        features: [
          { text: 'Halaman unlimited sesuai kebutuhan', included: true },
          { text: 'Design full-custom + animasi', included: true },
          { text: 'Mobile responsive', included: true },
          { text: 'Form kontak aktif + WhatsApp button', included: true },
          { text: 'Google Maps terintegrasi', included: true },
          { text: 'SEO Dasar (meta tags)', included: true },
          { text: 'Hosting + domain 1 tahun', included: true },
          { text: 'Revisi: 5x', included: true },
          { text: 'Support: 6 bulan', included: true },
        ]
      }
    ]
  },
  {
    id: 'web-toko-online',
    category: 'web',
    categoryLabel: 'Web Development',
    icon: 'fa-solid fa-cart-shopping',
    title: 'Website Toko Online / E-Commerce',
    desc: 'Jualan online lebih mudah dengan toko online sendiri. Kelola produk, pesanan, dan pembayaran dari satu panel admin.',
    startingPrice: 'Rp 3.000.000',
    startingPriceRaw: 3000000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 3.000.000',
        popular: false,
        note: 'Toko online sederhana',
        features: [
          { text: 'Hingga 30 produk', included: true },
          { text: 'Design template toko', included: true },
          { text: 'Keranjang belanja', included: true },
          { text: 'WhatsApp checkout', included: true },
          { text: 'Panel admin produk', included: false },
          { text: 'Payment gateway (transfer/QRIS)', included: false },
          { text: 'Hosting + domain 1 tahun', included: false },
          { text: 'Revisi: 2x', included: true },
          { text: 'Support: 1 bulan', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 5.500.000',
        popular: true,
        note: 'Paling lengkap untuk UMKM',
        features: [
          { text: 'Hingga 100 produk', included: true },
          { text: 'Design semi-custom', included: true },
          { text: 'Keranjang belanja + wishlist', included: true },
          { text: 'WhatsApp checkout', included: true },
          { text: 'Panel admin produk', included: true },
          { text: 'Payment gateway (transfer/QRIS)', included: true },
          { text: 'Hosting + domain 1 tahun', included: true },
          { text: 'Revisi: 3x', included: true },
          { text: 'Support: 3 bulan', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 9.000.000',
        popular: false,
        note: 'Bisnis online skala besar',
        features: [
          { text: 'Produk unlimited', included: true },
          { text: 'Design full-custom', included: true },
          { text: 'Keranjang + wishlist + promo kode', included: true },
          { text: 'Multi channel checkout', included: true },
          { text: 'Panel admin lengkap + laporan', included: true },
          { text: 'Payment gateway + cicilan', included: true },
          { text: 'Hosting + domain 1 tahun gratis', included: true },
          { text: 'Revisi: 5x', included: true },
          { text: 'Support: 6 bulan', included: true },
        ]
      }
    ]
  },
  {
    id: 'web-landing-page',
    category: 'web',
    categoryLabel: 'Web Development',
    icon: 'fa-solid fa-rectangle-ad',
    title: 'Landing Page Produk / Promosi',
    desc: 'Satu halaman yang fokus mengkonversi pengunjung menjadi pelanggan. Cocok untuk kampanye iklan dan peluncuran produk.',
    startingPrice: 'Rp 800.000',
    startingPriceRaw: 800000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 800.000',
        popular: false,
        note: 'Kampanye iklan sederhana',
        features: [
          { text: '1 halaman, template modern', included: true },
          { text: 'Tombol CTA (WhatsApp/order)', included: true },
          { text: 'Mobile responsive', included: true },
          { text: 'Form lead capture', included: false },
          { text: 'Animasi & efek scroll', included: false },
          { text: 'Revisi: 1x', included: true },
          { text: 'Support: 1 bulan', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 1.500.000',
        popular: true,
        note: 'Konversi lebih tinggi',
        features: [
          { text: '1 halaman, design semi-custom', included: true },
          { text: 'Tombol CTA (WhatsApp/order)', included: true },
          { text: 'Mobile responsive', included: true },
          { text: 'Form lead capture', included: true },
          { text: 'Animasi & efek scroll', included: true },
          { text: 'Revisi: 3x', included: true },
          { text: 'Support: 2 bulan', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 2.800.000',
        popular: false,
        note: 'Full-custom high-converting',
        features: [
          { text: 'Hingga 3 halaman, full-custom', included: true },
          { text: 'Tombol CTA multi-channel', included: true },
          { text: 'Mobile responsive + speed optimized', included: true },
          { text: 'Form lead capture + auto-responder', included: true },
          { text: 'Animasi premium + countdown timer', included: true },
          { text: 'Revisi: 5x', included: true },
          { text: 'Support: 3 bulan', included: true },
        ]
      }
    ]
  },
  {
    id: 'web-maintenance',
    category: 'web',
    categoryLabel: 'Web Development',
    icon: 'fa-solid fa-screwdriver-wrench',
    title: 'Maintenance & Update Website',
    desc: 'Jaga website Anda tetap aman, cepat, dan up-to-date. Termasuk update konten, backup rutin, dan laporan bulanan.',
    startingPrice: 'Rp 300.000/bln',
    startingPriceRaw: 300000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 300.000/bln',
        popular: false,
        note: 'Perawatan rutin',
        features: [
          { text: 'Update konten: hingga 5x/bulan', included: true },
          { text: 'Backup website bulanan', included: true },
          { text: 'Monitor uptime website', included: true },
          { text: 'Update plugin/tema', included: false },
          { text: 'Laporan bulanan', included: false },
          { text: 'Support via WhatsApp', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 500.000/bln',
        popular: true,
        note: 'Paling direkomendasikan',
        features: [
          { text: 'Update konten: hingga 15x/bulan', included: true },
          { text: 'Backup website mingguan', included: true },
          { text: 'Monitor uptime website', included: true },
          { text: 'Update plugin/tema', included: true },
          { text: 'Laporan bulanan', included: true },
          { text: 'Support via WhatsApp + prioritas', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 900.000/bln',
        popular: false,
        note: 'Perawatan penuh',
        features: [
          { text: 'Update konten: unlimited', included: true },
          { text: 'Backup harian otomatis', included: true },
          { text: 'Monitor uptime 24/7', included: true },
          { text: 'Update + optimasi performa', included: true },
          { text: 'Laporan + analitik Google', included: true },
          { text: 'Support prioritas + response < 2 jam', included: true },
        ]
      }
    ]
  },
  {
    id: 'web-webapp-specific',
    category: 'web',
    categoryLabel: 'Web Development',
    icon: 'fa-solid fa-layer-group',
    title: 'Web App for Specific Purpose',
    desc: 'Bangun aplikasi web sesuai kebutuhan bisnis spesifik Anda — live streaming, laporan keuangan, sistem absensi, portal berita, ticketing, booking, dan lainnya.',
    startingPrice: 'Rp 2.000.000',
    startingPriceRaw: 2000000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 2.000.000',
        popular: false,
        note: 'Fitur inti saja',
        features: [
          { text: 'Analisis kebutuhan & flow sederhana', included: true },
          { text: 'UI design template (tidak full custom)', included: true },
          { text: 'Fitur inti sesuai use case (maks 3 fitur)', included: true },
          { text: 'Autentikasi pengguna (login/logout)', included: true },
          { text: 'Dashboard admin sederhana', included: false },
          { text: 'Integrasi API eksternal', included: false },
          { text: 'Hosting + domain 1 tahun', included: false },
          { text: 'Revisi: 2x', included: true },
          { text: 'Support: 1 bulan', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 5.000.000',
        popular: true,
        note: 'Paling banyak dipilih',
        features: [
          { text: 'Analisis kebutuhan + wireframe', included: true },
          { text: 'UI design semi-custom', included: true },
          { text: 'Fitur lengkap (maks 8 fitur)', included: true },
          { text: 'Autentikasi + role management', included: true },
          { text: 'Dashboard admin + laporan dasar', included: true },
          { text: 'Integrasi 1 API eksternal', included: true },
          { text: 'Hosting + domain 1 tahun', included: true },
          { text: 'Revisi: 3x', included: true },
          { text: 'Support: 3 bulan', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 10.000.000',
        popular: false,
        note: 'Sistem lengkap & skalabel',
        features: [
          { text: 'Analisis mendalam + UI/UX mockup', included: true },
          { text: 'UI design full-custom responsif', included: true },
          { text: 'Fitur unlimited sesuai kebutuhan', included: true },
          { text: 'Autentikasi + multi-role + permission', included: true },
          { text: 'Dashboard admin + laporan + export Excel/PDF', included: true },
          { text: 'Integrasi multi-API + notifikasi otomatis', included: true },
          { text: 'Hosting + domain + SSL 1 tahun', included: true },
          { text: 'Revisi: 5x', included: true },
          { text: 'Support: 6 bulan + training penggunaan', included: true },
        ]
      }
    ]
  },

  {
    id: 'content-scriptwriting',
    category: 'content',
    categoryLabel: 'Content Creative',
    icon: 'fa-solid fa-pen-fancy',
    title: 'Scriptwriting & Storytelling',
    desc: 'Tulis konten website, skrip video, caption media sosial, dan narasi brand yang menarik. Bantu bisnis Anda bercerita dengan cara yang tepat kepada audiens yang tepat.',
    startingPrice: 'Rp 150.000',
    startingPriceRaw: 150000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 150.000',
        popular: false,
        note: 'Per konten / per halaman',
        features: [
          { text: '1 konten tulisan (maks. 500 kata)', included: true },
          { text: 'Copywriting website / caption / iklan', included: true },
          { text: 'Riset topik dasar', included: true },
          { text: 'Tone of voice sesuai brand', included: false },
          { text: 'Skrip video / narasi presentasi', included: false },
          { text: 'SEO writing (keyword research)', included: false },
          { text: 'Revisi: 1x', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 500.000',
        popular: true,
        note: 'Paket 5 konten',
        features: [
          { text: '5 konten (maks. 800 kata/konten)', included: true },
          { text: 'Copywriting + skrip video pendek', included: true },
          { text: 'Riset topik + kompetitor', included: true },
          { text: 'Tone of voice sesuai brand', included: true },
          { text: 'Skrip video / narasi presentasi', included: true },
          { text: 'SEO writing (keyword research)', included: false },
          { text: 'Revisi: 2x per konten', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 1.200.000',
        popular: false,
        note: 'Paket 15 konten + strategi',
        features: [
          { text: '15 konten (artikel, skrip, caption, dll)', included: true },
          { text: 'Copywriting + skrip video + brand story', included: true },
          { text: 'Riset mendalam + buyer persona', included: true },
          { text: 'Tone of voice + brand voice guide', included: true },
          { text: 'Skrip video + narasi + storyboard dasar', included: true },
          { text: 'SEO writing + keyword research', included: true },
          { text: 'Revisi: 3x per konten', included: true },
        ]
      }
    ]
  },

  {
    id: 'web-integrasi',
    category: 'web',
    categoryLabel: 'Web Development',
    icon: 'fa-solid fa-plug-circle-bolt',
    title: 'Integrasi Sistem (API & Payment Gateway)',
    desc: 'Hubungkan website atau aplikasi Anda dengan layanan eksternal — payment gateway (Midtrans, Xendit, DOKU), WhatsApp API, marketplace, logistik, dan sistem lainnya.',
    startingPrice: 'Rp 500.000',
    startingPriceRaw: 500000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 500.000',
        popular: false,
        note: 'Integrasi 1 layanan',
        features: [
          { text: 'Integrasi 1 layanan/API (misal: WA API)', included: true },
          { text: 'Setup & konfigurasi di sistem yang ada', included: true },
          { text: 'Testing & dokumentasi singkat', included: true },
          { text: 'Payment gateway (Midtrans/Xendit)', included: false },
          { text: 'Integrasi marketplace (Tokopedia/Shopee)', included: false },
          { text: 'Webhook & notifikasi otomatis', included: false },
          { text: 'Support: 1 bulan', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 1.500.000',
        popular: true,
        note: 'Integrasi 3 layanan',
        features: [
          { text: 'Integrasi hingga 3 layanan/API', included: true },
          { text: 'Setup & konfigurasi lengkap', included: true },
          { text: 'Testing menyeluruh + dokumentasi', included: true },
          { text: 'Payment gateway (Midtrans/Xendit/DOKU)', included: true },
          { text: 'Integrasi marketplace (Tokopedia/Shopee)', included: false },
          { text: 'Webhook & notifikasi otomatis', included: true },
          { text: 'Support: 2 bulan', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 3.500.000',
        popular: false,
        note: 'Integrasi penuh multi-sistem',
        features: [
          { text: 'Integrasi unlimited layanan/API', included: true },
          { text: 'Setup, konfigurasi & optimasi', included: true },
          { text: 'Testing + dokumentasi teknis lengkap', included: true },
          { text: 'Multi payment gateway + split payment', included: true },
          { text: 'Integrasi marketplace + logistik', included: true },
          { text: 'Webhook, notifikasi & dashboard monitor', included: true },
          { text: 'Support: 3 bulan', included: true },
        ]
      }
    ]
  },
  {
    id: 'web-uiux',
    category: 'web',
    categoryLabel: 'Web Development',
    icon: 'fa-solid fa-pen-ruler',
    title: 'UI/UX Design',
    desc: 'Rancang tampilan dan pengalaman pengguna yang intuitif dan menarik. Dari wireframe, mockup, hingga prototype interaktif — siap handoff ke developer.',
    startingPrice: 'Rp 500.000',
    startingPriceRaw: 500000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 500.000',
        popular: false,
        note: 'Desain hingga 5 halaman',
        features: [
          { text: 'Desain UI hingga 5 halaman', included: true },
          { text: 'Wireframe & mockup (Figma)', included: true },
          { text: 'Desain mobile responsive', included: true },
          { text: 'Design system (warna + tipografi)', included: false },
          { text: 'Prototype interaktif (klikable)', included: false },
          { text: 'User flow & sitemap', included: false },
          { text: 'Developer handoff (Figma inspect)', included: false },
          { text: 'Revisi: 2x', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 1.200.000',
        popular: true,
        note: 'Desain hingga 15 halaman',
        features: [
          { text: 'Desain UI hingga 15 halaman', included: true },
          { text: 'Wireframe + mockup hi-fi (Figma)', included: true },
          { text: 'Desain mobile + desktop responsive', included: true },
          { text: 'Design system (warna + tipografi + komponen)', included: true },
          { text: 'Prototype interaktif (klikable)', included: true },
          { text: 'User flow & sitemap', included: false },
          { text: 'Developer handoff (Figma inspect)', included: true },
          { text: 'Revisi: 3x', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 2.800.000',
        popular: false,
        note: 'Desain penuh + riset UX',
        features: [
          { text: 'Desain UI unlimited halaman', included: true },
          { text: 'Wireframe + mockup + prototype premium', included: true },
          { text: 'Desain mobile + desktop + tablet', included: true },
          { text: 'Full design system + component library', included: true },
          { text: 'Prototype interaktif animasi', included: true },
          { text: 'User flow, sitemap & UX audit', included: true },
          { text: 'Developer handoff lengkap + asset export', included: true },
          { text: 'Revisi: 5x', included: true },
        ]
      }
    ]
  },

  // ── MOBILE ──
  {
    id: 'mobile-android-ios',
    category: 'mobile',
    categoryLabel: 'Mobile',
    icon: 'fa-solid fa-mobile-screen',
    title: 'Aplikasi Mobile Android & iOS',
    desc: 'Bangun aplikasi mobile native atau cross-platform untuk bisnis Anda. Dari katalog produk, pemesanan, hingga sistem manajemen — semua dalam genggaman pelanggan.',
    startingPrice: 'Rp 5.000.000',
    startingPriceRaw: 5000000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 5.000.000',
        popular: false,
        note: 'Aplikasi Android saja',
        features: [
          { text: 'Platform Android (APK)', included: true },
          { text: 'Hingga 5 halaman/fitur utama', included: true },
          { text: 'UI design template modern', included: true },
          { text: 'Koneksi REST API sederhana', included: true },
          { text: 'Publikasi ke Google Play Store', included: false },
          { text: 'Versi iOS (App Store)', included: false },
          { text: 'Push notification', included: false },
          { text: 'Revisi: 2x', included: true },
          { text: 'Support: 1 bulan', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 10.000.000',
        popular: true,
        note: 'Android + publikasi Play Store',
        features: [
          { text: 'Platform Android (APK + Play Store)', included: true },
          { text: 'Hingga 10 halaman/fitur', included: true },
          { text: 'UI design custom branded', included: true },
          { text: 'Koneksi REST API + backend sederhana', included: true },
          { text: 'Publikasi ke Google Play Store', included: true },
          { text: 'Versi iOS (App Store)', included: false },
          { text: 'Push notification', included: true },
          { text: 'Revisi: 3x', included: true },
          { text: 'Support: 3 bulan', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 20.000.000',
        popular: false,
        note: 'Android + iOS cross-platform',
        features: [
          { text: 'Android + iOS (satu codebase)', included: true },
          { text: 'Fitur unlimited sesuai kebutuhan', included: true },
          { text: 'UI/UX design full-custom', included: true },
          { text: 'Backend + API + database cloud', included: true },
          { text: 'Publikasi Play Store + App Store', included: true },
          { text: 'Versi iOS (App Store)', included: true },
          { text: 'Push notification + in-app chat', included: true },
          { text: 'Revisi: 5x', included: true },
          { text: 'Support: 6 bulan', included: true },
        ]
      }
    ]
  },
  {
    id: 'mobile-twa',
    category: 'mobile',
    categoryLabel: 'Mobile',
    icon: 'fa-brands fa-android',
    title: 'Website TWA (Trusted Web Activity)',
    desc: 'Ubah website Anda menjadi aplikasi Android di Google Play Store tanpa biaya pengembangan aplikasi native. Solusi cepat dan hemat untuk hadir di Play Store.',
    startingPrice: 'Rp 800.000',
    startingPriceRaw: 800000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 800.000',
        popular: false,
        note: 'Wrap website ke APK',
        features: [
          { text: 'Konversi website ke aplikasi Android', included: true },
          { text: 'Icon & splash screen custom', included: true },
          { text: 'File APK siap install', included: true },
          { text: 'Optimasi TWA (Lighthouse score)', included: false },
          { text: 'Publikasi ke Google Play Store', included: false },
          { text: 'Push notification via website', included: false },
          { text: 'Revisi: 1x', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 1.500.000',
        popular: true,
        note: 'Siap Play Store',
        features: [
          { text: 'Konversi website ke aplikasi Android', included: true },
          { text: 'Icon & splash screen + nama app custom', included: true },
          { text: 'File APK + AAB (Play Store format)', included: true },
          { text: 'Optimasi TWA (Lighthouse score ≥ 90)', included: true },
          { text: 'Publikasi ke Google Play Store', included: true },
          { text: 'Push notification via website', included: false },
          { text: 'Revisi: 2x', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 2.500.000',
        popular: false,
        note: 'Lengkap + notifikasi',
        features: [
          { text: 'Konversi website ke aplikasi Android', included: true },
          { text: 'Branding penuh (icon/splash/nama/desc)', included: true },
          { text: 'APK + AAB + optimasi performa', included: true },
          { text: 'Optimasi TWA + Core Web Vitals', included: true },
          { text: 'Publikasi + optimasi listing Play Store', included: true },
          { text: 'Push notification via website', included: true },
          { text: 'Revisi: 3x', included: true },
        ]
      }
    ]
  },
  {
    id: 'mobile-pwa',
    category: 'mobile',
    categoryLabel: 'Mobile',
    icon: 'fa-solid fa-rocket',
    title: 'Website PWA (Progressive Web App)',
    desc: 'Jadikan website Anda terasa seperti aplikasi mobile — bisa diinstall di HP, bisa offline, cepat, dan ringan. Tidak perlu ke App Store, cukup buka di browser.',
    startingPrice: 'Rp 1.500.000',
    startingPriceRaw: 1500000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 1.500.000',
        popular: false,
        note: 'PWA dasar',
        features: [
          { text: 'Konversi/pembuatan website PWA', included: true },
          { text: 'Installable di Android & iOS', included: true },
          { text: 'Icon + splash screen + nama app', included: true },
          { text: 'Mode offline (cache halaman utama)', included: true },
          { text: 'Push notification', included: false },
          { text: 'Skor Lighthouse PWA ≥ 90', included: false },
          { text: 'Revisi: 2x', included: true },
          { text: 'Support: 1 bulan', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 3.000.000',
        popular: true,
        note: 'PWA + notifikasi',
        features: [
          { text: 'Pembuatan website PWA dari desain custom', included: true },
          { text: 'Installable di Android & iOS', included: true },
          { text: 'Branding penuh (icon/splash/manifest)', included: true },
          { text: 'Mode offline (semua halaman utama)', included: true },
          { text: 'Push notification', included: true },
          { text: 'Skor Lighthouse PWA ≥ 90', included: true },
          { text: 'Revisi: 3x', included: true },
          { text: 'Support: 3 bulan', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 5.500.000',
        popular: false,
        note: 'PWA full-featured',
        features: [
          { text: 'PWA full-featured + backend terintegrasi', included: true },
          { text: 'Installable semua platform', included: true },
          { text: 'Branding + App Store listing (iOS)', included: true },
          { text: 'Offline penuh + background sync', included: true },
          { text: 'Push notification + in-app message', included: true },
          { text: 'Skor Lighthouse PWA = 100', included: true },
          { text: 'Revisi: 5x', included: true },
          { text: 'Support: 6 bulan', included: true },
        ]
      }
    ]
  },

  // ── FOTOGRAFI ──
  {
    id: 'foto-produk',
    category: 'foto',
    categoryLabel: 'Fotografi',
    icon: 'fa-solid fa-camera',
    title: 'Foto Produk UMKM',
    desc: 'Foto produk yang menarik untuk toko online, katalog, dan media sosial. Background putih, lifestyle, atau sesuai kebutuhan.',
    startingPrice: 'Rp 300.000',
    startingPriceRaw: 300000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 300.000',
        popular: false,
        note: 'Foto dasar produk',
        features: [
          { text: '5 foto produk diedit', included: true },
          { text: 'Background putih/polos', included: true },
          { text: 'Resolusi web (1080px)', included: true },
          { text: 'Format JPG', included: true },
          { text: 'Lifestyle / outdoor shot', included: false },
          { text: 'File RAW (mentah)', included: false },
          { text: 'Selesai: H+3 hari', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 600.000',
        popular: true,
        note: 'Terlengkap untuk toko online',
        features: [
          { text: '15 foto produk diedit', included: true },
          { text: 'Background 3 variasi', included: true },
          { text: 'Resolusi web + cetak', included: true },
          { text: 'Format JPG + PNG', included: true },
          { text: 'Lifestyle / outdoor shot', included: true },
          { text: 'File RAW (mentah)', included: false },
          { text: 'Selesai: H+2 hari', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 1.200.000',
        popular: false,
        note: 'Profesional untuk katalog',
        features: [
          { text: '30 foto produk diedit', included: true },
          { text: 'Background white + lifestyle', included: true },
          { text: 'Resolusi web + cetak (300dpi)', included: true },
          { text: 'Format JPG + PNG + TIFF', included: true },
          { text: 'Lifestyle / outdoor shot', included: true },
          { text: 'File RAW (mentah)', included: true },
          { text: 'Selesai: H+1 hari', included: true },
        ]
      }
    ]
  },
  {
    id: 'foto-event',
    category: 'foto',
    categoryLabel: 'Fotografi',
    icon: 'fa-solid fa-images',
    title: 'Foto Event & Dokumentasi',
    desc: 'Abadikan momen berharga bisnis Anda — grand opening, meeting, pameran, seminar, dan acara perusahaan lainnya.',
    startingPrice: 'Rp 750.000',
    startingPriceRaw: 750000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 750.000',
        popular: false,
        note: 'Event singkat (< 3 jam)',
        features: [
          { text: 'Durasi pemotretan 2 jam', included: true },
          { text: '30 foto diedit', included: true },
          { text: '1 fotografer', included: true },
          { text: 'Format digital JPG', included: true },
          { text: 'Cetak foto', included: false },
          { text: 'Selesai: H+3 hari', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 1.500.000',
        popular: true,
        note: 'Event setengah hari',
        features: [
          { text: 'Durasi pemotretan 5 jam', included: true },
          { text: '80 foto diedit', included: true },
          { text: '1 fotografer', included: true },
          { text: 'Format digital JPG + PNG', included: true },
          { text: 'Cetak foto 5R (10 lembar)', included: true },
          { text: 'Selesai: H+2 hari', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 2.500.000',
        popular: false,
        note: 'Event full day',
        features: [
          { text: 'Durasi pemotretan full day (8 jam)', included: true },
          { text: '150+ foto diedit + highlight album', included: true },
          { text: '2 fotografer', included: true },
          { text: 'Format digital + cetak', included: true },
          { text: 'Cetak foto 5R (25 lembar)', included: true },
          { text: 'Selesai: H+1 hari', included: true },
        ]
      }
    ]
  },
  {
    id: 'foto-branding',
    category: 'foto',
    categoryLabel: 'Fotografi',
    icon: 'fa-solid fa-star',
    title: 'Foto Branding & Profil Bisnis',
    desc: 'Foto profesional untuk kebutuhan branding bisnis Anda — foto tim, profil karyawan, suasana kantor, dan identitas usaha.',
    startingPrice: 'Rp 500.000',
    startingPriceRaw: 500000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 500.000',
        popular: false,
        note: 'Foto profil individu',
        features: [
          { text: '1 orang / 1 lokasi', included: true },
          { text: '10 foto diedit terbaik', included: true },
          { text: 'Outfit 1 set', included: true },
          { text: 'Background polos / indoor', included: true },
          { text: 'Foto tim / grup', included: false },
          { text: 'Selesai: H+2 hari', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 1.200.000',
        popular: true,
        note: 'Untuk tim bisnis',
        features: [
          { text: 'Hingga 5 orang / 2 lokasi', included: true },
          { text: '30 foto diedit terbaik', included: true },
          { text: 'Outfit 2 set per orang', included: true },
          { text: 'Background indoor + outdoor', included: true },
          { text: 'Foto tim / grup', included: true },
          { text: 'Selesai: H+2 hari', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 2.200.000',
        popular: false,
        note: 'Branding profesional penuh',
        features: [
          { text: 'Hingga 10 orang / 3 lokasi', included: true },
          { text: '60 foto diedit + retouching', included: true },
          { text: 'Outfit unlimited per orang', included: true },
          { text: 'Background indoor + outdoor + studio', included: true },
          { text: 'Foto tim + suasana kantor', included: true },
          { text: 'Selesai: H+2 hari', included: true },
        ]
      }
    ]
  },

  // ── VIDEOGRAFI ──
  {
    id: 'video-promosi',
    category: 'video',
    categoryLabel: 'Videografi',
    icon: 'fa-solid fa-clapperboard',
    title: 'Video Promosi Produk',
    desc: 'Video iklan pendek yang menarik perhatian dan mendorong penjualan. Cocok untuk iklan Instagram, Facebook, TikTok, dan YouTube.',
    startingPrice: 'Rp 800.000',
    startingPriceRaw: 800000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 800.000',
        popular: false,
        note: 'Video promo singkat',
        features: [
          { text: 'Durasi 30 detik', included: true },
          { text: 'Resolusi 1080p Full HD', included: true },
          { text: 'Background musik (royalty-free)', included: true },
          { text: 'Tanpa talent / model', included: true },
          { text: 'Voiceover / narasi', included: false },
          { text: 'Subtitel / teks animasi', included: false },
          { text: 'Revisi: 1x', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 1.500.000',
        popular: true,
        note: 'Lengkap dengan narasi',
        features: [
          { text: 'Durasi 60 detik', included: true },
          { text: 'Resolusi 1080p Full HD', included: true },
          { text: 'Background musik + voiceover', included: true },
          { text: '1 talent / model', included: true },
          { text: 'Voiceover / narasi profesional', included: true },
          { text: 'Subtitel / teks animasi', included: false },
          { text: 'Revisi: 2x', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 2.800.000',
        popular: false,
        note: 'Kualitas iklan profesional',
        features: [
          { text: 'Durasi 90 detik', included: true },
          { text: 'Resolusi 4K / 2160p', included: true },
          { text: 'Musik + voiceover profesional', included: true },
          { text: '2 talent / model', included: true },
          { text: 'Voiceover + sound design', included: true },
          { text: 'Subtitel + teks animasi premium', included: true },
          { text: 'Revisi: 3x', included: true },
        ]
      }
    ]
  },
  {
    id: 'video-company-profile',
    category: 'video',
    categoryLabel: 'Videografi',
    icon: 'fa-solid fa-film',
    title: 'Video Company Profile',
    desc: 'Ceritakan kisah bisnis Anda dalam video profesional. Tampilkan keunggulan, tim, dan layanan untuk membangun kepercayaan pelanggan.',
    startingPrice: 'Rp 2.000.000',
    startingPriceRaw: 2000000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 2.000.000',
        popular: false,
        note: 'Video profil singkat',
        features: [
          { text: 'Durasi 1–2 menit', included: true },
          { text: '1 hari syuting', included: true },
          { text: 'Resolusi 1080p', included: true },
          { text: 'Narasi + musik', included: true },
          { text: 'Motion graphic sederhana', included: false },
          { text: 'Drone shot', included: false },
          { text: 'Revisi: 1x', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 4.000.000',
        popular: true,
        note: 'Paling direkomendasikan',
        features: [
          { text: 'Durasi 2–4 menit', included: true },
          { text: '2 hari syuting', included: true },
          { text: 'Resolusi 1080p Full HD', included: true },
          { text: 'Narasi profesional + musik', included: true },
          { text: 'Motion graphic + lower thirds', included: true },
          { text: 'Drone shot', included: false },
          { text: 'Revisi: 2x', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 7.500.000',
        popular: false,
        note: 'Kualitas siaran TV',
        features: [
          { text: 'Durasi 3–6 menit', included: true },
          { text: '3 hari syuting', included: true },
          { text: 'Resolusi 4K', included: true },
          { text: 'Narasi profesional + musik original', included: true },
          { text: 'Full motion graphic + color grading', included: true },
          { text: 'Drone shot + aerial footage', included: true },
          { text: 'Revisi: 3x', included: true },
        ]
      }
    ]
  },
  {
    id: 'video-reels',
    category: 'video',
    categoryLabel: 'Videografi',
    icon: 'fa-brands fa-tiktok',
    title: 'Konten Reels & TikTok',
    desc: 'Konten video pendek viral untuk media sosial. Tingkatkan engagement dan jangkauan organik bisnis Anda di Instagram & TikTok.',
    startingPrice: 'Rp 400.000',
    startingPriceRaw: 400000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 400.000',
        popular: false,
        note: 'Per konten',
        features: [
          { text: '1 konten (15–30 detik)', included: true },
          { text: 'Format vertikal 9:16', included: true },
          { text: 'Musik trending + teks', included: true },
          { text: 'Tanpa talent', included: true },
          { text: 'Konten dengan talent', included: false },
          { text: 'Caption + hashtag riset', included: false },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 1.500.000',
        popular: true,
        note: 'Paket 5 konten/bulan',
        features: [
          { text: '5 konten (15–60 detik)', included: true },
          { text: 'Format vertikal 9:16', included: true },
          { text: 'Musik trending + teks animasi', included: true },
          { text: '1 talent per konten', included: true },
          { text: 'Konten dengan talent', included: true },
          { text: 'Caption + hashtag riset', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 2.800.000',
        popular: false,
        note: 'Paket 12 konten/bulan',
        features: [
          { text: '12 konten (15–90 detik)', included: true },
          { text: 'Multi format (vertikal + square)', included: true },
          { text: 'Musik + sound design custom', included: true },
          { text: '1–2 talent per konten', included: true },
          { text: 'Konten dengan talent', included: true },
          { text: 'Caption + hashtag + jadwal posting', included: true },
        ]
      }
    ]
  },
  {
    id: 'video-content-creation',
    category: 'video',
    categoryLabel: 'Videografi',
    icon: 'fa-solid fa-photo-film',
    title: 'Produksi Konten Rutin (Content Creation)',
    desc: 'Layanan produksi konten video bulanan secara rutin — mulai dari syuting, editing, hingga siap upload. Cocok untuk bisnis yang ingin konsisten hadir di media sosial tanpa repot.',
    startingPrice: 'Rp 1.500.000/bln',
    startingPriceRaw: 1500000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 1.500.000/bln',
        popular: false,
        note: '8 konten/bulan',
        features: [
          { text: '8 konten per bulan', included: true },
          { text: 'Video pendek 15–60 detik', included: true },
          { text: 'Syuting 1 hari/bulan', included: true },
          { text: 'Editing + musik + teks', included: true },
          { text: 'Format IG Reels / TikTok / YT Shorts', included: true },
          { text: 'Talent / talent voiceover', included: false },
          { text: 'Caption + hashtag riset', included: false },
          { text: 'Konten foto (feed/story)', included: false },
          { text: 'Laporan performa konten', included: false },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 3.000.000/bln',
        popular: true,
        note: '16 konten/bulan',
        features: [
          { text: '16 konten per bulan', included: true },
          { text: 'Video pendek + 1 video panjang (3–5 mnt)', included: true },
          { text: 'Syuting 2 hari/bulan', included: true },
          { text: 'Editing + motion graphic + musik', included: true },
          { text: 'Multi platform (IG/TikTok/YT/FB)', included: true },
          { text: '1 talent per sesi syuting', included: true },
          { text: 'Caption + hashtag riset', included: true },
          { text: 'Konten foto (feed/story)', included: false },
          { text: 'Laporan performa konten', included: false },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 5.500.000/bln',
        popular: false,
        note: '30 konten/bulan',
        features: [
          { text: '30 konten per bulan (video + foto)', included: true },
          { text: 'Video pendek + panjang + behind the scene', included: true },
          { text: 'Syuting 4 hari/bulan', included: true },
          { text: 'Editing premium + color grading + subtitle', included: true },
          { text: 'Multi platform + konten khusus tiap platform', included: true },
          { text: '1–2 talent per sesi syuting', included: true },
          { text: 'Caption + hashtag + jadwal posting', included: true },
          { text: 'Konten foto (feed/story/highlight)', included: true },
          { text: 'Laporan performa & analitik bulanan', included: true },
        ]
      }
    ]
  },

  // ── TRAINING ──
  {
    id: 'training-desain',
    category: 'training',
    categoryLabel: 'Training',
    icon: 'fa-solid fa-palette',
    title: 'Workshop Desain Grafis',
    desc: 'Belajar desain grafis dari nol hingga siap kerja. Materi meliputi Canva, Adobe Illustrator, Photoshop, dan praktik langsung membuat materi promosi bisnis.',
    startingPrice: 'Rp 300.000',
    startingPriceRaw: 300000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 300.000',
        popular: false,
        note: 'Per orang, sesi 3 jam',
        features: [
          { text: 'Durasi 3 jam', included: true },
          { text: 'Materi Canva for Business', included: true },
          { text: 'Praktik desain poster & flyer', included: true },
          { text: 'Modul digital PDF', included: true },
          { text: 'Sesi Adobe Illustrator/Photoshop', included: false },
          { text: 'Sertifikat peserta', included: false },
          { text: 'Mentoring lanjutan', included: false },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 600.000',
        popular: true,
        note: 'Per orang, sesi full day',
        features: [
          { text: 'Durasi 8 jam (full day)', included: true },
          { text: 'Canva + Adobe Illustrator dasar', included: true },
          { text: 'Praktik poster, logo, sosmed, kemasan', included: true },
          { text: 'Modul digital + template siap pakai', included: true },
          { text: 'Sesi Adobe Illustrator/Photoshop', included: true },
          { text: 'Sertifikat peserta', included: true },
          { text: 'Mentoring lanjutan', included: false },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 1.200.000',
        popular: false,
        note: 'Per orang, 3 hari intensif',
        features: [
          { text: 'Durasi 3 hari (8 jam/hari)', included: true },
          { text: 'Canva + Illustrator + Photoshop', included: true },
          { text: 'Praktik proyek nyata dari klien', included: true },
          { text: 'Modul cetak + template premium', included: true },
          { text: 'Sesi lanjutan + portofolio building', included: true },
          { text: 'Sertifikat resmi', included: true },
          { text: 'Mentoring 1 bulan via WhatsApp', included: true },
        ]
      }
    ]
  },
  {
    id: 'training-robotika',
    category: 'training',
    categoryLabel: 'Training',
    icon: 'fa-solid fa-robot',
    title: 'Workshop Robotika & Elektronika',
    desc: 'Workshop merakit dan memprogram robot dari dasar. Cocok untuk pemilik UMKM, karyawan, komunitas, hingga pelajar yang ingin memahami otomasi.',
    startingPrice: 'Rp 350.000',
    startingPriceRaw: 350000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 350.000',
        popular: false,
        note: 'Per orang, pengenalan',
        features: [
          { text: 'Durasi 3 jam', included: true },
          { text: 'Materi dasar elektronika & Arduino', included: true },
          { text: 'Demo robot langsung', included: true },
          { text: 'Modul digital', included: true },
          { text: 'Praktik merakit & coding', included: false },
          { text: 'Sertifikat peserta', included: false },
          { text: 'Kit komponen bawaan', included: false },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 750.000',
        popular: true,
        note: 'Per orang, hands-on',
        features: [
          { text: 'Durasi 8 jam (full day)', included: true },
          { text: 'Arduino + sensor + aktuator', included: true },
          { text: 'Demo + hands-on merakit robot', included: true },
          { text: 'Modul digital + kode program', included: true },
          { text: 'Praktik merakit & coding langsung', included: true },
          { text: 'Sertifikat peserta', included: true },
          { text: 'Kit komponen bawaan', included: false },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 1.500.000',
        popular: false,
        note: 'Per orang, proyek nyata',
        features: [
          { text: 'Durasi 3 hari intensif', included: true },
          { text: 'Arduino + IoT + otomasi lanjutan', included: true },
          { text: 'Build proyek robot mini sendiri', included: true },
          { text: 'Modul cetak + source code penuh', included: true },
          { text: 'Praktik proyek dari konsep ke produk', included: true },
          { text: 'Sertifikat resmi', included: true },
          { text: 'Kit komponen dibawa pulang', included: true },
        ]
      }
    ]
  },
  {
    id: 'training-cybersecurity',
    category: 'training',
    categoryLabel: 'Training',
    icon: 'fa-solid fa-shield-halved',
    title: 'Workshop Cyber Security',
    desc: 'Lindungi bisnis Anda dari ancaman digital. Workshop praktis tentang keamanan data, proteksi akun, keamanan website, dan etika digital untuk UMKM.',
    startingPrice: 'Rp 400.000',
    startingPriceRaw: 400000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 400.000',
        popular: false,
        note: 'Per orang, awareness',
        features: [
          { text: 'Durasi 3 jam', included: true },
          { text: 'Materi ancaman digital & social engineering', included: true },
          { text: 'Tips proteksi akun media sosial & email', included: true },
          { text: 'Modul digital PDF', included: true },
          { text: 'Praktik tools keamanan', included: false },
          { text: 'Sertifikat peserta', included: false },
          { text: 'Simulasi serangan (safe environment)', included: false },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 850.000',
        popular: true,
        note: 'Per orang, praktis',
        features: [
          { text: 'Durasi 8 jam (full day)', included: true },
          { text: 'Materi lengkap keamanan digital bisnis', included: true },
          { text: 'Proteksi akun, website, & data pelanggan', included: true },
          { text: 'Modul digital + checklist keamanan', included: true },
          { text: 'Praktik tools keamanan (VPN, 2FA, dll)', included: true },
          { text: 'Sertifikat peserta', included: true },
          { text: 'Simulasi serangan (safe environment)', included: false },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 1.800.000',
        popular: false,
        note: 'Per orang, simulasi penuh',
        features: [
          { text: 'Durasi 2 hari intensif', included: true },
          { text: 'Materi advanced + ethical hacking dasar', included: true },
          { text: 'Security audit website bisnis peserta', included: true },
          { text: 'Modul cetak + tools list lengkap', included: true },
          { text: 'Praktik penetration testing dasar', included: true },
          { text: 'Sertifikat resmi', included: true },
          { text: 'Simulasi serangan real (safe lab)', included: true },
        ]
      }
    ]
  },
  {
    id: 'training-sablon',
    category: 'training',
    categoryLabel: 'Training',
    icon: 'fa-solid fa-shirt',
    title: 'Workshop Sablon & Cetak',
    desc: 'Pelajari teknik sablon manual, DTF, dan sublimasi untuk baju, totebag, dan merchandise. Buka usaha sablon sendiri atau tambah skill produksi.',
    startingPrice: 'Rp 350.000',
    startingPriceRaw: 350000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 350.000',
        popular: false,
        note: 'Per orang, sablon manual',
        features: [
          { text: 'Durasi 4 jam', included: true },
          { text: 'Teori + praktik sablon manual', included: true },
          { text: 'Media praktik (1 kaos)', included: true },
          { text: 'Modul digital', included: true },
          { text: 'Teknik DTF / sublimasi', included: false },
          { text: 'Sertifikat peserta', included: false },
          { text: 'Bahan sablon dibawa pulang', included: false },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 700.000',
        popular: true,
        note: 'Per orang, multi teknik',
        features: [
          { text: 'Durasi 8 jam (full day)', included: true },
          { text: 'Sablon manual + DTF + sublimasi', included: true },
          { text: 'Media praktik (kaos + totebag)', included: true },
          { text: 'Modul digital + daftar supplier bahan', included: true },
          { text: 'Teknik DTF / sublimasi', included: true },
          { text: 'Sertifikat peserta', included: true },
          { text: 'Bahan sablon dibawa pulang', included: false },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 1.400.000',
        popular: false,
        note: 'Per orang, siap usaha',
        features: [
          { text: 'Durasi 2 hari intensif', included: true },
          { text: 'Semua teknik + finishing + packing', included: true },
          { text: 'Media praktik (3 item berbeda)', included: true },
          { text: 'Modul cetak + kontak supplier + harga modal', included: true },
          { text: 'Analisa bisnis sablon & strategi harga', included: true },
          { text: 'Sertifikat resmi', included: true },
          { text: 'Starter kit bahan sablon dibawa pulang', included: true },
        ]
      }
    ]
  },
  {
    id: 'training-lainnya',
    category: 'training',
    categoryLabel: 'Training',
    icon: 'fa-solid fa-chalkboard-user',
    title: 'Workshop Custom & Lainnya',
    desc: 'Butuh pelatihan topik lain? Kami siap merancang workshop custom sesuai kebutuhan tim Anda — programming, social media, public speaking, bisnis digital, dan lainnya.',
    startingPrice: 'Rp 500.000',
    startingPriceRaw: 500000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 500.000',
        popular: false,
        note: 'Per orang, half day',
        features: [
          { text: 'Durasi 4 jam', included: true },
          { text: 'Topik sesuai permintaan', included: true },
          { text: 'Hingga 15 peserta', included: true },
          { text: 'Modul digital', included: true },
          { text: 'Sesi tanya jawab', included: true },
          { text: 'Sertifikat peserta', included: false },
          { text: 'Materi cetak', included: false },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 1.000.000',
        popular: true,
        note: 'Per orang, full day',
        features: [
          { text: 'Durasi 8 jam (full day)', included: true },
          { text: 'Topik & kurikulum custom', included: true },
          { text: 'Hingga 30 peserta', included: true },
          { text: 'Modul digital + slide presentasi', included: true },
          { text: 'Sesi tanya jawab + praktik langsung', included: true },
          { text: 'Sertifikat peserta', included: true },
          { text: 'Materi cetak', included: false },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 2.000.000',
        popular: false,
        note: 'Per orang, multi hari',
        features: [
          { text: 'Durasi 2–3 hari sesuai kebutuhan', included: true },
          { text: 'Kurikulum + studi kasus + project', included: true },
          { text: 'Peserta tidak terbatas', included: true },
          { text: 'Modul cetak + digital lengkap', included: true },
          { text: 'Praktik proyek + presentasi akhir', included: true },
          { text: 'Sertifikat resmi', included: true },
          { text: 'Rekaman video materi (30 hari akses)', included: true },
        ]
      }
    ]
  },

  // ── IOT ──
  {
    id: 'iot-monitoring',
    category: 'iot',
    categoryLabel: 'IoT',
    icon: 'fa-solid fa-wifi',
    title: 'Sistem Monitoring Jarak Jauh',
    desc: 'Pantau kondisi usaha Anda dari mana saja via smartphone. Suhu gudang, stok barang, kondisi mesin — semua real-time.',
    startingPrice: 'Rp 1.500.000',
    startingPriceRaw: 1500000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 1.500.000',
        popular: false,
        note: 'Monitoring sederhana',
        features: [
          { text: '2 sensor (suhu/kelembaban)', included: true },
          { text: 'Dashboard web real-time', included: true },
          { text: 'Data live tanpa histori', included: true },
          { text: 'Notifikasi email/WA', included: false },
          { text: 'Histori data & grafik', included: false },
          { text: 'Cloud storage 6 bulan', included: false },
          { text: 'Instalasi & training', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 3.500.000',
        popular: true,
        note: 'Monitoring lengkap + notif',
        features: [
          { text: '5 sensor (suhu/kelembaban/lainnya)', included: true },
          { text: 'Dashboard web + mobile-friendly', included: true },
          { text: 'Data real-time + histori 3 bulan', included: true },
          { text: 'Notifikasi WhatsApp otomatis', included: true },
          { text: 'Histori data & grafik', included: true },
          { text: 'Cloud storage 6 bulan', included: true },
          { text: 'Instalasi & training', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 6.500.000',
        popular: false,
        note: 'Sistem monitoring enterprise',
        features: [
          { text: '10 sensor (multi-jenis)', included: true },
          { text: 'Dashboard web + mobile app', included: true },
          { text: 'Data real-time + histori 1 tahun', included: true },
          { text: 'Notifikasi WA + email + SMS', included: true },
          { text: 'Histori data, grafik & laporan', included: true },
          { text: 'Cloud storage 1 tahun', included: true },
          { text: 'Instalasi + training + support 6 bulan', included: true },
        ]
      }
    ]
  },
  {
    id: 'iot-smart-attendance',
    category: 'iot',
    categoryLabel: 'IoT',
    icon: 'fa-solid fa-fingerprint',
    title: 'Smart Attendance System',
    desc: 'Sistem absensi digital modern untuk karyawan — fingerprint, RFID, atau wajah. Rekap otomatis ke spreadsheet atau dashboard.',
    startingPrice: 'Rp 2.000.000',
    startingPriceRaw: 2000000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 2.000.000',
        popular: false,
        note: 'Absensi RFID sederhana',
        features: [
          { text: 'Perangkat RFID reader', included: true },
          { text: 'Hingga 30 karyawan', included: true },
          { text: 'Rekap manual (Excel)', included: true },
          { text: 'Dashboard web absensi', included: false },
          { text: 'Laporan otomatis', included: false },
          { text: 'Integrasi sistem penggajian', included: false },
          { text: 'Instalasi & training', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 4.000.000',
        popular: true,
        note: 'Sistem lengkap dengan dashboard',
        features: [
          { text: 'Perangkat RFID/Fingerprint', included: true },
          { text: 'Hingga 100 karyawan', included: true },
          { text: 'Rekap otomatis ke spreadsheet', included: true },
          { text: 'Dashboard web absensi', included: true },
          { text: 'Laporan harian otomatis', included: true },
          { text: 'Integrasi sistem penggajian', included: false },
          { text: 'Instalasi & training', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 7.000.000',
        popular: false,
        note: 'Sistem HR terintegrasi',
        features: [
          { text: 'Perangkat multi-metode (RFID/Face)', included: true },
          { text: 'Karyawan unlimited', included: true },
          { text: 'Rekap otomatis real-time', included: true },
          { text: 'Dashboard web + mobile admin', included: true },
          { text: 'Laporan + analitik kehadiran', included: true },
          { text: 'Integrasi penggajian + cuti', included: true },
          { text: 'Instalasi + training + support 6 bln', included: true },
        ]
      }
    ]
  },
  {
    id: 'iot-otomasi',
    category: 'iot',
    categoryLabel: 'IoT',
    icon: 'fa-solid fa-sliders',
    title: 'Otomasi Kontrol Perangkat',
    desc: 'Kontrol lampu, AC, pintu, dan perangkat listrik lainnya dari smartphone. Hemat listrik dan tingkatkan keamanan bisnis Anda.',
    startingPrice: 'Rp 2.500.000',
    startingPriceRaw: 2500000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 2.500.000',
        popular: false,
        note: 'Smart switch sederhana',
        features: [
          { text: '4 titik kontrol (lampu/stop kontak)', included: true },
          { text: 'Kontrol via smartphone (WiFi)', included: true },
          { text: 'On/off manual remote', included: true },
          { text: 'Jadwal otomatis (timer)', included: false },
          { text: 'Sensor gerak/cahaya', included: false },
          { text: 'Laporan konsumsi listrik', included: false },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 5.000.000',
        popular: true,
        note: 'Smart building dasar',
        features: [
          { text: '10 titik kontrol (lampu/AC/pintu)', included: true },
          { text: 'Kontrol via smartphone + voice', included: true },
          { text: 'On/off + dimmer (lampu)', included: true },
          { text: 'Jadwal otomatis (timer)', included: true },
          { text: 'Sensor gerak/cahaya', included: true },
          { text: 'Laporan konsumsi listrik', included: false },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 10.000.000',
        popular: false,
        note: 'Smart building lengkap',
        features: [
          { text: 'Unlimited titik kontrol', included: true },
          { text: 'Kontrol via app + dashboard web', included: true },
          { text: 'On/off + dimmer + scene automation', included: true },
          { text: 'Jadwal + otomasi berbasis sensor', included: true },
          { text: 'Sensor lengkap (gerak/cahaya/suhu)', included: true },
          { text: 'Laporan + analitik konsumsi listrik', included: true },
        ]
      }
    ]
  },

  // ── DESIGN ──
  {
    id: 'design-poster',
    category: 'design',
    categoryLabel: 'Desain Grafis',
    icon: 'fa-solid fa-swatchbook',
    title: 'Desain Poster, Banner, & Flyer Promosi',
    desc: 'Poster, banner, dan flyer promosi yang eye-catching untuk media cetak maupun digital. Cocok untuk event, diskon, launching produk, dan kampanye iklan.',
    startingPrice: 'Rp 75.000',
    startingPriceRaw: 75000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 75.000',
        popular: false,
        note: 'Per desain',
        features: [
          { text: '1 desain poster/flyer', included: true },
          { text: 'Ukuran A3 / A4 / feed IG', included: true },
          { text: 'Template semi-custom', included: true },
          { text: 'File JPG/PNG siap cetak', included: true },
          { text: 'File editable (AI/CDR)', included: false },
          { text: 'Revisi: 1x', included: true },
          { text: 'Selesai: H+1 hari', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 150.000',
        popular: true,
        note: 'Paling diminati',
        features: [
          { text: '1 desain poster/flyer', included: true },
          { text: 'Ukuran bebas sesuai kebutuhan', included: true },
          { text: 'Desain full-custom branded', included: true },
          { text: 'File JPG/PNG/PDF siap cetak', included: true },
          { text: 'File editable (AI/CDR)', included: true },
          { text: 'Revisi: 3x', included: true },
          { text: 'Selesai: H+1 hari', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 350.000',
        popular: false,
        note: 'Paket 5 desain sekaligus',
        features: [
          { text: '5 desain poster/flyer berbeda', included: true },
          { text: 'Ukuran bebas + versi digital & cetak', included: true },
          { text: 'Desain full-custom branded konsisten', included: true },
          { text: 'File JPG/PNG/PDF siap cetak', included: true },
          { text: 'File editable semua desain (AI/CDR)', included: true },
          { text: 'Revisi: 3x per desain', included: true },
          { text: 'Selesai: H+3 hari', included: true },
        ]
      }
    ]
  },
  {
    id: 'design-kalender',
    category: 'design',
    categoryLabel: 'Desain Grafis',
    icon: 'fa-solid fa-calendar-days',
    title: 'Desain Kalender',
    desc: 'Kalender dinding, meja, atau planner custom dengan branding bisnis Anda. Cocok untuk souvenir klien, hadiah akhir tahun, atau promosi brand.',
    startingPrice: 'Rp 200.000',
    startingPriceRaw: 200000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 200.000',
        popular: false,
        note: 'Kalender meja/dinding',
        features: [
          { text: 'Kalender 1 tipe (meja atau dinding)', included: true },
          { text: '12 bulan + cover', included: true },
          { text: 'Template semi-custom', included: true },
          { text: 'Logo & nama bisnis', included: true },
          { text: 'Foto produk/bisnis per bulan', included: false },
          { text: 'File print-ready PDF', included: true },
          { text: 'Revisi: 2x', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 400.000',
        popular: true,
        note: 'Custom dengan foto bisnis',
        features: [
          { text: 'Kalender 1 tipe pilihan bebas', included: true },
          { text: '12 bulan + cover + halaman belakang', included: true },
          { text: 'Desain full-custom branded', included: true },
          { text: 'Logo, nama & info kontak bisnis', included: true },
          { text: 'Foto produk/bisnis per bulan', included: true },
          { text: 'File print-ready PDF + JPG per halaman', included: true },
          { text: 'Revisi: 3x', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 700.000',
        popular: false,
        note: 'Kalender + planner eksklusif',
        features: [
          { text: 'Kalender dinding + meja (2 tipe)', included: true },
          { text: '12 bulan + cover + notes per bulan', included: true },
          { text: 'Desain premium full-custom', included: true },
          { text: 'Logo, kontak, QR code WhatsApp', included: true },
          { text: 'Foto produk/bisnis per bulan', included: true },
          { text: 'File print-ready PDF + file editable', included: true },
          { text: 'Revisi: 5x', included: true },
        ]
      }
    ]
  },
  {
    id: 'design-baju',
    category: 'design',
    categoryLabel: 'Desain Grafis',
    icon: 'fa-solid fa-shirt',
    title: 'Desain Baju & Merchandise',
    desc: 'Desain kaos, hoodie, topi, totebag, dan merchandise lainnya untuk seragam tim, souvenir, atau jualan. Siap kirim ke vendor sablon/bordir.',
    startingPrice: 'Rp 100.000',
    startingPriceRaw: 100000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 100.000',
        popular: false,
        note: 'Desain depan/belakang',
        features: [
          { text: '1 desain (depan atau belakang)', included: true },
          { text: 'Kaos / hoodie / topi (pilih 1)', included: true },
          { text: 'Template semi-custom', included: true },
          { text: 'File PNG transparan siap sablon', included: true },
          { text: 'Mockup preview di baju', included: false },
          { text: 'File editable (AI/CDR)', included: false },
          { text: 'Revisi: 1x', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 220.000',
        popular: true,
        note: 'Desain lengkap + mockup',
        features: [
          { text: 'Desain depan + belakang + label', included: true },
          { text: '2 jenis merchandise (misal: kaos + topi)', included: true },
          { text: 'Desain full-custom branded', included: true },
          { text: 'File PNG transparan siap sablon/bordir', included: true },
          { text: 'Mockup preview di baju', included: true },
          { text: 'File editable (AI/CDR)', included: true },
          { text: 'Revisi: 3x', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 500.000',
        popular: false,
        note: 'Koleksi merchandise lengkap',
        features: [
          { text: 'Desain untuk 5 jenis merchandise', included: true },
          { text: 'Kaos + hoodie + topi + totebag + lainnya', included: true },
          { text: 'Desain premium full-custom konsisten', included: true },
          { text: 'File PNG siap sablon/bordir/cetak', included: true },
          { text: 'Mockup realistis semua item', included: true },
          { text: 'File editable semua desain', included: true },
          { text: 'Revisi: 3x per item', included: true },
        ]
      }
    ]
  },
  {
    id: 'design-logo',
    category: 'design',
    categoryLabel: 'Desain Grafis',
    icon: 'fa-solid fa-pen-nib',
    title: 'Desain Logo & Brand Identity',
    desc: 'Logo profesional yang mencerminkan nilai dan karakter bisnis Anda. Termasuk panduan warna, tipografi, dan penggunaan logo (brand guideline).',
    startingPrice: 'Rp 250.000',
    startingPriceRaw: 250000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 250.000',
        popular: false,
        note: 'Logo sederhana',
        features: [
          { text: '2 konsep logo', included: true },
          { text: 'Format PNG + JPG', included: true },
          { text: 'Versi warna + hitam putih', included: true },
          { text: 'File editable (AI/CDR)', included: false },
          { text: 'Brand guideline mini', included: false },
          { text: 'Variasi logo (horizontal/vertikal)', included: false },
          { text: 'Revisi: 2x', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 500.000',
        popular: true,
        note: 'Logo profesional',
        features: [
          { text: '3 konsep logo berbeda', included: true },
          { text: 'Format PNG + JPG + SVG', included: true },
          { text: 'Versi warna + hitam putih + transparan', included: true },
          { text: 'File editable (AI/CDR)', included: true },
          { text: 'Brand guideline mini (warna + font)', included: true },
          { text: 'Variasi logo (horizontal/vertikal)', included: true },
          { text: 'Revisi: 3x', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 1.200.000',
        popular: false,
        note: 'Brand identity lengkap',
        features: [
          { text: '5 konsep logo + unlimited variasi', included: true },
          { text: 'Format PNG/JPG/SVG/PDF', included: true },
          { text: 'Semua versi warna + transparan', included: true },
          { text: 'File editable semua format', included: true },
          { text: 'Brand guideline lengkap (20+ halaman)', included: true },
          { text: 'Variasi logo + pattern + ikon turunan', included: true },
          { text: 'Revisi: unlimited', included: true },
        ]
      }
    ]
  },
  {
    id: 'design-packaging',
    category: 'design',
    categoryLabel: 'Desain Grafis',
    icon: 'fa-solid fa-box-open',
    title: 'Desain Kemasan Produk',
    desc: 'Kemasan produk yang menarik dan profesional — stiker, label botol, dus, standing pouch, wrapper, dan lainnya. Siap kirim ke percetakan.',
    startingPrice: 'Rp 150.000',
    startingPriceRaw: 150000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 150.000',
        popular: false,
        note: 'Label / stiker produk',
        features: [
          { text: '1 desain label / stiker', included: true },
          { text: 'Ukuran sesuai kebutuhan', included: true },
          { text: 'Desain semi-custom', included: true },
          { text: 'File JPG/PNG siap cetak', included: true },
          { text: 'File editable (AI/CDR)', included: false },
          { text: 'Mockup preview di produk', included: false },
          { text: 'Revisi: 2x', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 350.000',
        popular: true,
        note: 'Kemasan lengkap + mockup',
        features: [
          { text: '1 desain kemasan (dus/pouch/wrapper)', included: true },
          { text: 'Semua sisi kemasan (depan/belakang/samping)', included: true },
          { text: 'Desain full-custom branded', included: true },
          { text: 'File PDF print-ready + JPG per sisi', included: true },
          { text: 'File editable (AI/CDR)', included: true },
          { text: 'Mockup realistis di produk nyata', included: true },
          { text: 'Revisi: 3x', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 750.000',
        popular: false,
        note: 'Full packaging system',
        features: [
          { text: '3 jenis kemasan sekaligus', included: true },
          { text: 'Semua sisi + insert card + stiker', included: true },
          { text: 'Desain premium konsisten satu brand', included: true },
          { text: 'File print-ready semua format', included: true },
          { text: 'File editable semua desain', included: true },
          { text: 'Mockup realistis + foto lifestyle', included: true },
          { text: 'Revisi: 3x per item', included: true },
        ]
      }
    ]
  },
  {
    id: 'design-sosmed',
    category: 'design',
    categoryLabel: 'Desain Grafis',
    icon: 'fa-solid fa-image',
    title: 'Desain Konten Media Sosial',
    desc: 'Template dan konten visual untuk feed Instagram, story, highlight cover, banner Facebook, dan thumbnail YouTube yang konsisten dan on-brand.',
    startingPrice: 'Rp 200.000',
    startingPriceRaw: 200000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 200.000',
        popular: false,
        note: 'Paket 5 konten',
        features: [
          { text: '5 desain konten feed / story', included: true },
          { text: 'Format Instagram (1:1 & 9:16)', included: true },
          { text: 'Template semi-custom', included: true },
          { text: 'File JPG/PNG siap upload', included: true },
          { text: 'File editable (Canva/AI)', included: false },
          { text: 'Caption / copywriting', included: false },
          { text: 'Selesai: H+2 hari', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 450.000',
        popular: true,
        note: 'Paket 15 konten/bulan',
        features: [
          { text: '15 desain konten (feed + story + highlight)', included: true },
          { text: 'Multi format (IG + FB + Twitter/X)', included: true },
          { text: 'Desain full-custom branded konsisten', included: true },
          { text: 'File JPG/PNG siap upload', included: true },
          { text: 'File editable (Canva template)', included: true },
          { text: 'Caption / copywriting dasar', included: true },
          { text: 'Selesai: H+3 hari', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 900.000',
        popular: false,
        note: 'Paket 30 konten/bulan',
        features: [
          { text: '30 desain konten semua platform', included: true },
          { text: 'IG + FB + TikTok + YT thumbnail', included: true },
          { text: 'Desain premium + motion template', included: true },
          { text: 'File siap upload semua format', included: true },
          { text: 'File editable semua desain', included: true },
          { text: 'Caption + hashtag + jadwal posting', included: true },
          { text: 'Selesai: H+4 hari', included: true },
        ]
      }
    ]
  },

  // ── DIGITAL MARKETING ──
  {
    id: 'digital-sosmed',
    category: 'digital',
    categoryLabel: 'Digital Marketing',
    icon: 'fa-solid fa-thumbs-up',
    title: 'Social Media Management',
    desc: 'Kelola akun media sosial bisnis Anda secara profesional — konten terjadwal, engagement aktif, dan strategi pertumbuhan yang terukur.',
    startingPrice: 'Rp 500.000/bln',
    startingPriceRaw: 500000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 500.000/bln',
        popular: false,
        note: '1 platform, 8 konten/bulan',
        features: [
          { text: '1 platform (IG atau FB)', included: true },
          { text: '8 konten per bulan', included: true },
          { text: 'Desain feed sederhana', included: true },
          { text: 'Caption copywriting', included: true },
          { text: 'Jadwal posting teratur', included: true },
          { text: 'Engagement (balas komentar)', included: false },
          { text: 'Laporan analitik bulanan', included: false },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 1.200.000/bln',
        popular: true,
        note: '2 platform, 20 konten/bulan',
        features: [
          { text: '2 platform (IG + FB/TikTok)', included: true },
          { text: '20 konten per bulan', included: true },
          { text: 'Desain feed berkarakter brand', included: true },
          { text: 'Caption + hashtag research', included: true },
          { text: 'Jadwal posting optimal', included: true },
          { text: 'Engagement aktif (komentar + DM)', included: true },
          { text: 'Laporan analitik bulanan', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 2.500.000/bln',
        popular: false,
        note: 'Multi-platform + strategi',
        features: [
          { text: '3+ platform (IG + FB + TikTok + YT)', included: true },
          { text: '30+ konten per bulan', included: true },
          { text: 'Desain premium + Reels/TikTok video', included: true },
          { text: 'Caption + strategi hashtag', included: true },
          { text: 'Jadwal posting peak-hour', included: true },
          { text: 'Engagement penuh + manajemen komunitas', included: true },
          { text: 'Laporan + rekomendasi strategi bulanan', included: true },
        ]
      }
    ]
  },
  {
    id: 'digital-email',
    category: 'digital',
    categoryLabel: 'Digital Marketing',
    icon: 'fa-solid fa-envelope-open-text',
    title: 'Email Marketing Template',
    desc: 'Buat template email marketing yang menarik dan profesional untuk promosi produk, newsletter, pengumuman promo, dan kampanye broadcast.',
    startingPrice: 'Rp 150.000',
    startingPriceRaw: 150000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 150.000',
        popular: false,
        note: '1 template email',
        features: [
          { text: '1 template desain email', included: true },
          { text: 'Layout responsif (mobile + desktop)', included: true },
          { text: 'File HTML siap kirim', included: true },
          { text: 'Copywriting email', included: false },
          { text: 'Variasi template (A/B test)', included: false },
          { text: 'Setup di platform email (Mailchimp, dll)', included: false },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 500.000',
        popular: true,
        note: '5 template + copywriting',
        features: [
          { text: '5 template email (promo, newsletter, dll)', included: true },
          { text: 'Layout responsif semua device', included: true },
          { text: 'File HTML siap kirim', included: true },
          { text: 'Copywriting semua email', included: true },
          { text: 'Variasi template (A/B test)', included: false },
          { text: 'Setup di platform email (Mailchimp, dll)', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 1.200.000',
        popular: false,
        note: 'Paket kampanye lengkap',
        features: [
          { text: '10 template email branded', included: true },
          { text: 'Layout responsif + animasi CTA', included: true },
          { text: 'File HTML + editable (Mailchimp blocks)', included: true },
          { text: 'Copywriting + strategi konten email', included: true },
          { text: 'Variasi template A/B test', included: true },
          { text: 'Setup + segmentasi di platform email', included: true },
        ]
      }
    ]
  },
  {
    id: 'digital-seo',
    category: 'digital',
    categoryLabel: 'Digital Marketing',
    icon: 'fa-solid fa-magnifying-glass-chart',
    title: 'SEO (Search Engine Optimization)',
    desc: 'Tingkatkan posisi website Anda di halaman pertama Google secara organik. Lebih banyak pengunjung nyata tanpa biaya iklan berulang.',
    startingPrice: 'Rp 800.000/bln',
    startingPriceRaw: 800000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 800.000/bln',
        popular: false,
        note: 'SEO on-page dasar',
        features: [
          { text: 'Audit SEO website dasar', included: true },
          { text: 'Optimasi on-page (title, meta, heading)', included: true },
          { text: 'Riset 10 kata kunci target', included: true },
          { text: '2 artikel SEO/bulan', included: true },
          { text: 'Optimasi kecepatan halaman', included: false },
          { text: 'Backlink building', included: false },
          { text: 'Laporan ranking bulanan', included: false },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 2.000.000/bln',
        popular: true,
        note: 'SEO on-page + off-page',
        features: [
          { text: 'Audit SEO menyeluruh', included: true },
          { text: 'Optimasi on-page lengkap', included: true },
          { text: 'Riset 30 kata kunci + kompetitor', included: true },
          { text: '4 artikel SEO/bulan', included: true },
          { text: 'Optimasi kecepatan & teknikal SEO', included: true },
          { text: 'Backlink building (5 link/bulan)', included: true },
          { text: 'Laporan ranking + traffic bulanan', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 4.000.000/bln',
        popular: false,
        note: 'SEO agresif + konten',
        features: [
          { text: 'Audit + strategi SEO jangka panjang', included: true },
          { text: 'Optimasi on-page + teknikal penuh', included: true },
          { text: 'Riset 100+ kata kunci + peta konten', included: true },
          { text: '8 artikel SEO/bulan', included: true },
          { text: 'Optimasi Core Web Vitals', included: true },
          { text: 'Backlink building premium (15+ link/bulan)', included: true },
          { text: 'Laporan komprehensif + konsultasi bulanan', included: true },
        ]
      }
    ]
  },
  {
    id: 'digital-sem',
    category: 'digital',
    categoryLabel: 'Digital Marketing',
    icon: 'fa-solid fa-bullseye',
    title: 'SEM (Search Engine Marketing)',
    desc: 'Tampilkan iklan bisnis Anda di posisi teratas Google Ads dengan anggaran terkontrol. Dapatkan leads dan penjualan lebih cepat.',
    startingPrice: 'Rp 500.000',
    startingPriceRaw: 500000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 500.000',
        popular: false,
        note: 'Setup + manajemen 1 bulan',
        features: [
          { text: 'Setup akun Google Ads', included: true },
          { text: '1 kampanye iklan (Search)', included: true },
          { text: 'Riset kata kunci dasar', included: true },
          { text: 'Copywriting iklan (3 variasi)', included: true },
          { text: 'Remarketing / retargeting', included: false },
          { text: 'Landing page optimasi', included: false },
          { text: 'Laporan performa iklan', included: false },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 1.500.000',
        popular: true,
        note: 'Multi-kampanye + optimasi',
        features: [
          { text: 'Setup + optimasi akun Google Ads', included: true },
          { text: '3 kampanye (Search + Display)', included: true },
          { text: 'Riset kata kunci + analisis kompetitor', included: true },
          { text: 'Copywriting iklan (10+ variasi A/B)', included: true },
          { text: 'Remarketing / retargeting', included: true },
          { text: 'Landing page optimasi saran', included: true },
          { text: 'Laporan mingguan + bulanan', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 3.000.000',
        popular: false,
        note: 'Full Google Ads + Meta Ads',
        features: [
          { text: 'Manajemen penuh Google Ads + Meta Ads', included: true },
          { text: 'Kampanye Search + Display + Shopping + Video', included: true },
          { text: 'Riset mendalam + strategi bidding', included: true },
          { text: 'Copywriting + desain banner iklan', included: true },
          { text: 'Remarketing + lookalike audience', included: true },
          { text: 'Optimasi landing page', included: true },
          { text: 'Laporan harian + konsultasi mingguan', included: true },
        ]
      }
    ]
  },
  {
    id: 'digital-analitik',
    category: 'digital',
    categoryLabel: 'Digital Marketing',
    icon: 'fa-solid fa-chart-line',
    title: 'Analisis Data & Insight Marketing',
    desc: 'Ubah data digital Anda menjadi keputusan bisnis yang cerdas. Audit performa marketing, analisis kompetitor, dan rekomendasi strategi berbasis data.',
    startingPrice: 'Rp 300.000',
    startingPriceRaw: 300000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 300.000',
        popular: false,
        note: 'Laporan 1 platform',
        features: [
          { text: 'Analisis 1 platform (IG / GA / Ads)', included: true },
          { text: 'Ringkasan performa konten/iklan', included: true },
          { text: 'Identifikasi konten terbaik & terburuk', included: true },
          { text: 'Analisis kompetitor', included: false },
          { text: 'Rekomendasi strategi', included: false },
          { text: 'Laporan presentasi (PDF/slide)', included: false },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 750.000',
        popular: true,
        note: 'Multi-platform + rekomendasi',
        features: [
          { text: 'Analisis 3 platform sekaligus', included: true },
          { text: 'Laporan performa lengkap', included: true },
          { text: 'Identifikasi tren & peluang', included: true },
          { text: 'Analisis kompetitor (3 akun)', included: true },
          { text: 'Rekomendasi strategi konten & iklan', included: true },
          { text: 'Laporan presentasi (PDF/slide)', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 2.000.000',
        popular: false,
        note: 'Audit lengkap + konsultasi',
        features: [
          { text: 'Audit menyeluruh semua channel digital', included: true },
          { text: 'Laporan komprehensif + executive summary', included: true },
          { text: 'Analisis funnel & customer journey', included: true },
          { text: 'Analisis kompetitor mendalam (10 akun)', included: true },
          { text: 'Strategi lengkap 3 bulan ke depan', included: true },
          { text: 'Laporan + sesi konsultasi 2 jam', included: true },
        ]
      }
    ]
  },

  // ── CONTENT CREATIVE ──
  {
    id: 'content-calendar',
    category: 'content',
    categoryLabel: 'Content Creative',
    icon: 'fa-solid fa-calendar-days',
    title: 'Kalender Konten (Content Calendar)',
    desc: 'Rencanakan konten media sosial Anda secara terstruktur. Dapatkan jadwal posting yang strategis, tema bulanan, dan ide konten siap pakai.',
    startingPrice: 'Rp 200.000',
    startingPriceRaw: 200000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 200.000',
        popular: false,
        note: 'Kalender 1 bulan, 1 platform',
        features: [
          { text: 'Kalender konten 1 bulan', included: true },
          { text: '1 platform (IG atau FB)', included: true },
          { text: '20 ide konten dengan tema', included: true },
          { text: 'Jadwal posting teratur', included: true },
          { text: 'Caption draft per konten', included: false },
          { text: 'Riset hashtag', included: false },
          { text: 'Presentasi strategi konten', included: false },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 500.000',
        popular: true,
        note: 'Kalender 1 bulan, 2 platform',
        features: [
          { text: 'Kalender konten 1 bulan', included: true },
          { text: '2 platform (IG + FB/TikTok)', included: true },
          { text: '30 ide konten bervariatif', included: true },
          { text: 'Jadwal posting peak-hour', included: true },
          { text: 'Caption draft per konten', included: true },
          { text: 'Riset hashtag per kategori', included: true },
          { text: 'Presentasi strategi konten', included: false },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 1.000.000',
        popular: false,
        note: 'Kalender 3 bulan + strategi',
        features: [
          { text: 'Kalender konten 3 bulan', included: true },
          { text: 'Multi-platform (IG + FB + TikTok + YT)', included: true },
          { text: 'Ide konten + tema kampanye seasonal', included: true },
          { text: 'Jadwal posting optimal semua platform', included: true },
          { text: 'Caption lengkap per konten', included: true },
          { text: 'Riset hashtag + kompetitor analisis', included: true },
          { text: 'Presentasi strategi konten + KPI target', included: true },
        ]
      }
    ]
  },
  {
    id: 'content-copywriting',
    category: 'content',
    categoryLabel: 'Content Creative',
    icon: 'fa-solid fa-i-cursor',
    title: 'Copywriting (Caption, Artikel, Iklan)',
    desc: 'Tulis caption media sosial, artikel blog, dan teks iklan yang persuasif. Konten yang menarik perhatian dan menggerakkan audiens untuk bertindak.',
    startingPrice: 'Rp 100.000',
    startingPriceRaw: 100000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 100.000',
        popular: false,
        note: '5 caption / 1 artikel pendek',
        features: [
          { text: '5 caption media sosial', included: true },
          { text: 'Atau 1 artikel blog (500 kata)', included: true },
          { text: 'Tone of voice dasar', included: true },
          { text: 'Hashtag rekomendasi', included: true },
          { text: 'Copywriting iklan berbayar', included: false },
          { text: 'SEO writing', included: false },
          { text: 'Revisi: 1x', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 400.000',
        popular: true,
        note: 'Paket 20 caption + 2 artikel',
        features: [
          { text: '20 caption media sosial', included: true },
          { text: '2 artikel blog (800 kata/artikel)', included: true },
          { text: 'Tone of voice sesuai brand', included: true },
          { text: 'Hashtag + keyword research', included: true },
          { text: 'Copywriting iklan (Google/Meta Ads)', included: true },
          { text: 'SEO writing dasar', included: false },
          { text: 'Revisi: 2x per konten', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 1.000.000',
        popular: false,
        note: 'Paket bulanan lengkap',
        features: [
          { text: '50 caption + 5 artikel + 10 teks iklan', included: true },
          { text: 'Konten semua platform', included: true },
          { text: 'Brand voice guide', included: true },
          { text: 'Keyword research + SEO writing', included: true },
          { text: 'Copywriting landing page', included: true },
          { text: 'Copywriting email marketing', included: true },
          { text: 'Revisi unlimited dalam bulan berjalan', included: true },
        ]
      }
    ]
  },
  {
    id: 'content-storyboard',
    category: 'content',
    categoryLabel: 'Content Creative',
    icon: 'fa-solid fa-film',
    title: 'Storyboard',
    desc: 'Visualisasikan ide video atau iklan Anda sebelum produksi. Storyboard profesional yang mempercepat proses syuting dan memastikan visi terwujud.',
    startingPrice: 'Rp 250.000',
    startingPriceRaw: 250000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 250.000',
        popular: false,
        note: 'Storyboard 15-30 detik',
        features: [
          { text: 'Storyboard video 15-30 detik (10 frame)', included: true },
          { text: 'Sketsa frame + keterangan singkat', included: true },
          { text: 'Alur cerita dasar', included: true },
          { text: 'Panduan dialog/narasi', included: false },
          { text: 'Mood board referensi visual', included: false },
          { text: 'Revisi: 1x', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 600.000',
        popular: true,
        note: 'Storyboard 60-90 detik',
        features: [
          { text: 'Storyboard video 60-90 detik (25 frame)', included: true },
          { text: 'Ilustrasi detail per frame', included: true },
          { text: 'Alur cerita + transisi', included: true },
          { text: 'Panduan dialog/narasi lengkap', included: true },
          { text: 'Mood board referensi visual', included: true },
          { text: 'Revisi: 2x', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 1.500.000',
        popular: false,
        note: 'Storyboard iklan / video panjang',
        features: [
          { text: 'Storyboard video 2-5 menit (50+ frame)', included: true },
          { text: 'Ilustrasi berwarna detail per frame', included: true },
          { text: 'Alur cerita penuh + shot list', included: true },
          { text: 'Dialog + narasi + musik rekomendasi', included: true },
          { text: 'Mood board + referensi sinematografi', included: true },
          { text: 'Revisi: 3x', included: true },
        ]
      }
    ]
  },
  {
    id: 'content-personal-branding',
    category: 'content',
    categoryLabel: 'Content Creative',
    icon: 'fa-solid fa-star',
    title: 'Personal Branding',
    desc: 'Bangun identitas profesional yang kuat di dunia digital. Strategi personal brand, optimasi profil, dan konten yang memposisikan Anda sebagai ahli di bidang Anda.',
    startingPrice: 'Rp 500.000',
    startingPriceRaw: 500000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 500.000',
        popular: false,
        note: 'Konsultasi + panduan',
        features: [
          { text: 'Sesi konsultasi personal brand 1 jam', included: true },
          { text: 'Analisis kekuatan & positioning', included: true },
          { text: 'Panduan optimasi profil LinkedIn/IG', included: true },
          { text: 'Template bio profesional', included: true },
          { text: 'Strategi konten personal brand', included: false },
          { text: 'Desain visual identity (foto profil, banner)', included: false },
          { text: 'Rencana konten 1 bulan', included: false },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 1.500.000',
        popular: true,
        note: 'Strategi + visual identity',
        features: [
          { text: 'Audit & analisis personal brand saat ini', included: true },
          { text: 'Positioning + nilai unik (USP) yang jelas', included: true },
          { text: 'Optimasi profil semua platform', included: true },
          { text: 'Bio profesional + tagline', included: true },
          { text: 'Strategi konten 3 bulan', included: true },
          { text: 'Desain visual identity (foto profil, banner, template konten)', included: true },
          { text: 'Rencana konten + kalender 1 bulan', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 3.500.000',
        popular: false,
        note: 'Brand lengkap + eksekusi',
        features: [
          { text: 'Personal brand audit menyeluruh', included: true },
          { text: 'Brand positioning + messaging framework', included: true },
          { text: 'Optimasi + manajemen semua platform 1 bulan', included: true },
          { text: 'Bio + tagline + brand story', included: true },
          { text: 'Strategi konten 6 bulan + editorial kalender', included: true },
          { text: 'Visual identity lengkap + 10 template konten', included: true },
          { text: 'Eksekusi konten 1 bulan + analitik', included: true },
        ]
      }
    ]
  },

  // ── DATA ──
  {
    id: 'data-dashboard',
    category: 'data',
    categoryLabel: 'Data',
    icon: 'fa-solid fa-chart-pie',
    title: 'Dashboard Visualisasi Data',
    desc: 'Ubah data mentah bisnis Anda menjadi dashboard interaktif yang mudah dipahami. Pantau KPI, tren penjualan, dan performa bisnis secara real-time.',
    startingPrice: 'Rp 1.500.000',
    startingPriceRaw: 1500000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 1.500.000',
        popular: false,
        note: 'Dashboard statis, 1 sumber data',
        features: [
          { text: 'Dashboard statis (PDF/gambar)', included: true },
          { text: '1 sumber data (Excel/Google Sheets)', included: true },
          { text: 'Hingga 5 visualisasi (chart/grafik)', included: true },
          { text: 'KPI summary sederhana', included: true },
          { text: 'Dashboard interaktif web', included: false },
          { text: 'Koneksi database langsung', included: false },
          { text: 'Update otomatis (real-time)', included: false },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 4.000.000',
        popular: true,
        note: 'Dashboard interaktif web',
        features: [
          { text: 'Dashboard interaktif berbasis web', included: true },
          { text: '2-3 sumber data (Excel + DB)', included: true },
          { text: 'Hingga 15 visualisasi interaktif', included: true },
          { text: 'Filter dinamis (tanggal, kategori, dll)', included: true },
          { text: 'KPI + tren + perbandingan periode', included: true },
          { text: 'Koneksi database langsung', included: true },
          { text: 'Update manual / terjadwal', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 8.000.000',
        popular: false,
        note: 'Dashboard real-time enterprise',
        features: [
          { text: 'Dashboard real-time multi-sumber data', included: true },
          { text: 'Koneksi API + database + spreadsheet', included: true },
          { text: 'Visualisasi unlimited + custom chart', included: true },
          { text: 'Filter + drill-down + export data', included: true },
          { text: 'Multi-user + role access', included: true },
          { text: 'Notifikasi otomatis (alert KPI)', included: true },
          { text: 'Training penggunaan + dokumentasi', included: true },
        ]
      }
    ]
  },
  {
    id: 'data-monitoring',
    category: 'data',
    categoryLabel: 'Data',
    icon: 'fa-solid fa-display',
    title: 'Sistem Monitoring',
    desc: 'Pantau proses bisnis, perangkat IoT, atau sistem digital Anda secara terpusat. Dapatkan notifikasi real-time dan laporan performa otomatis.',
    startingPrice: 'Rp 2.000.000',
    startingPriceRaw: 2000000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 2.000.000',
        popular: false,
        note: 'Monitoring 1 sistem',
        features: [
          { text: 'Monitoring 1 sistem/proses', included: true },
          { text: 'Dashboard tampilan data sederhana', included: true },
          { text: 'Log aktivitas harian', included: true },
          { text: 'Notifikasi via WhatsApp/email', included: true },
          { text: 'Multi-sistem monitoring', included: false },
          { text: 'Analitik tren & prediksi', included: false },
          { text: 'Laporan otomatis terjadwal', included: false },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 5.000.000',
        popular: true,
        note: 'Multi-sistem + notifikasi',
        features: [
          { text: 'Monitoring hingga 5 sistem/titik', included: true },
          { text: 'Dashboard interaktif real-time', included: true },
          { text: 'Log aktivitas + riwayat data', included: true },
          { text: 'Notifikasi otomatis multi-channel', included: true },
          { text: 'Analitik tren dasar', included: true },
          { text: 'Laporan otomatis harian/mingguan', included: true },
          { text: 'Akses multi-user', included: false },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 12.000.000',
        popular: false,
        note: 'Sistem monitoring enterprise',
        features: [
          { text: 'Monitoring unlimited sistem/titik', included: true },
          { text: 'Dashboard real-time + mobile view', included: true },
          { text: 'Riwayat data + backup otomatis', included: true },
          { text: 'Alert otomatis + eskalasi notifikasi', included: true },
          { text: 'Analitik + prediksi berbasis AI dasar', included: true },
          { text: 'Laporan komprehensif terjadwal', included: true },
          { text: 'Multi-user + role + audit trail', included: true },
        ]
      }
    ]
  },
  {
    id: 'data-visualization',
    category: 'data',
    categoryLabel: 'Data',
    icon: 'fa-solid fa-chart-bar',
    title: 'Data Visualization',
    desc: 'Sajikan data kompleks dalam bentuk visual yang informatif dan mudah dipahami. Cocok untuk laporan, presentasi, riset, dan publikasi bisnis.',
    startingPrice: 'Rp 300.000',
    startingPriceRaw: 300000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 300.000',
        popular: false,
        note: 'Visualisasi 1 dataset',
        features: [
          { text: '1 dataset (maks 500 baris)', included: true },
          { text: 'Hingga 5 chart/grafik profesional', included: true },
          { text: 'Format output: PNG/PDF', included: true },
          { text: 'Pembersihan data dasar', included: true },
          { text: 'Visualisasi interaktif', included: false },
          { text: 'Narasi/insight dari data', included: false },
          { text: 'Presentasi slide', included: false },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 800.000',
        popular: true,
        note: 'Multi-dataset + insight',
        features: [
          { text: 'Hingga 3 dataset', included: true },
          { text: 'Hingga 15 visualisasi beragam', included: true },
          { text: 'Format output: PNG + PDF + HTML interaktif', included: true },
          { text: 'Pembersihan & transformasi data', included: true },
          { text: 'Visualisasi interaktif (Plotly/Chart.js)', included: true },
          { text: 'Narasi insight per visualisasi', included: true },
          { text: 'Presentasi slide ringkas', included: false },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 2.000.000',
        popular: false,
        note: 'Laporan data lengkap',
        features: [
          { text: 'Dataset tak terbatas', included: true },
          { text: 'Visualisasi unlimited + infografis', included: true },
          { text: 'Semua format output + web embed', included: true },
          { text: 'Analisis data mendalam + cleaning', included: true },
          { text: 'Visualisasi interaktif + animasi', included: true },
          { text: 'Laporan naratif + executive summary', included: true },
          { text: 'Presentasi slide siap presentasi', included: true },
        ]
      }
    ]
  },

  // ── NICHE ──
  {
    id: 'niche-livestreaming',
    category: 'niche',
    categoryLabel: 'Niche',
    icon: 'fa-solid fa-tower-broadcast',
    title: 'Live Streaming Management',
    desc: 'Kelola siaran live streaming bisnis, event, atau konten Anda secara profesional. Setup teknis, moderasi, dan optimasi kualitas siaran langsung.',
    startingPrice: 'Rp 300.000',
    startingPriceRaw: 300000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 300.000',
        popular: false,
        note: 'Per sesi, maks 2 jam',
        features: [
          { text: 'Setup OBS/streaming software', included: true },
          { text: '1 platform (YT / IG / FB / TikTok)', included: true },
          { text: 'Overlay branding sederhana', included: true },
          { text: 'Moderasi komentar selama live', included: false },
          { text: 'Multi-platform simultan (restream)', included: false },
          { text: 'Rekaman + editing highlight post-live', included: false },
          { text: 'Laporan statistik siaran', included: false },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 750.000',
        popular: true,
        note: 'Per sesi + moderasi',
        features: [
          { text: 'Setup profesional + tes koneksi', included: true },
          { text: '2 platform simultan', included: true },
          { text: 'Overlay + transisi + lower third branding', included: true },
          { text: 'Moderasi komentar + Q&A management', included: true },
          { text: 'Multi-platform simultan (restream)', included: false },
          { text: 'Rekaman + highlight 5 menit post-live', included: true },
          { text: 'Laporan statistik dasar', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 2.000.000',
        popular: false,
        note: 'Event streaming profesional',
        features: [
          { text: 'Setup studio streaming lengkap', included: true },
          { text: 'Multi-platform simultan (4+ platform)', included: true },
          { text: 'Grafis motion + overlay profesional', included: true },
          { text: 'Tim moderasi + chat engagement', included: true },
          { text: 'Teknikal support selama siaran', included: true },
          { text: 'Rekaman + editing full + thumbnail', included: true },
          { text: 'Laporan lengkap + analitik pasca-live', included: true },
        ]
      }
    ]
  },
  {
    id: 'niche-editing-khusus',
    category: 'niche',
    categoryLabel: 'Niche',
    icon: 'fa-solid fa-scissors',
    title: 'Editing Khusus (Podcast, Dakwah, Edukasi)',
    desc: 'Layanan editing audio/video untuk konten niche — podcast, ceramah dakwah, konten edukasi, dan format khusus lainnya yang membutuhkan sentuhan berbeda.',
    startingPrice: 'Rp 100.000',
    startingPriceRaw: 100000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 100.000',
        popular: false,
        note: 'Per episode, maks 30 menit',
        features: [
          { text: 'Cutting & trimming audio/video', included: true },
          { text: 'Noise reduction dasar', included: true },
          { text: 'Intro/outro template sederhana', included: true },
          { text: 'Thumbnail sederhana', included: true },
          { text: 'Subtitle/caption', included: false },
          { text: 'Color grading / audio mastering', included: false },
          { text: 'Chapter markers', included: false },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 300.000',
        popular: true,
        note: 'Per episode, maks 60 menit',
        features: [
          { text: 'Editing profesional audio/video', included: true },
          { text: 'Noise reduction + audio mastering', included: true },
          { text: 'Intro/outro custom branding', included: true },
          { text: 'Thumbnail profesional', included: true },
          { text: 'Subtitle/caption (Indonesia)', included: true },
          { text: 'Color grading (video)', included: true },
          { text: 'Chapter markers (podcast/YouTube)', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 700.000',
        popular: false,
        note: 'Episode panjang + distribusi',
        features: [
          { text: 'Editing full profesional unlimited durasi', included: true },
          { text: 'Audio mastering studio quality', included: true },
          { text: 'Intro/outro animasi + bumper', included: true },
          { text: 'Thumbnail + cover art episode', included: true },
          { text: 'Subtitle 2 bahasa (ID + EN)', included: true },
          { text: 'Color grading sinematik', included: true },
          { text: 'Upload + optimasi deskripsi/tag + distribusi', included: true },
        ]
      }
    ]
  },
  {
    id: 'niche-lms',
    category: 'niche',
    categoryLabel: 'Niche',
    icon: 'fa-solid fa-graduation-cap',
    title: 'Pembuatan Sistem LMS (Moodle & Custom)',
    desc: 'Bangun platform belajar online untuk sekolah, lembaga, atau bisnis Anda. Dari setup Moodle siap pakai hingga LMS custom dengan fitur lengkap.',
    startingPrice: 'Rp 2.000.000',
    startingPriceRaw: 2000000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 2.000.000',
        popular: false,
        note: 'Setup Moodle standar',
        features: [
          { text: 'Instalasi & konfigurasi Moodle', included: true },
          { text: 'Setup tema/tampilan dasar', included: true },
          { text: 'Pembuatan 3 kursus dasar', included: true },
          { text: 'Manajemen pengguna (siswa + guru)', included: true },
          { text: 'Plugin tambahan (quiz, forum)', included: false },
          { text: 'Integrasi payment / sertifikat', included: false },
          { text: 'Training admin 1 jam', included: true },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 5.000.000',
        popular: true,
        note: 'Moodle lengkap + plugin',
        features: [
          { text: 'Instalasi + konfigurasi + hosting 1 tahun', included: true },
          { text: 'Tema custom branded', included: true },
          { text: 'Setup unlimited kursus', included: true },
          { text: 'Manajemen pengguna multi-role', included: true },
          { text: 'Plugin: quiz, forum, badge, sertifikat', included: true },
          { text: 'Integrasi payment gateway', included: false },
          { text: 'Training admin + user guide', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 12.000.000',
        popular: false,
        note: 'LMS custom enterprise',
        features: [
          { text: 'LMS custom (bukan Moodle) sesuai kebutuhan', included: true },
          { text: 'UI/UX full custom + responsif', included: true },
          { text: 'Fitur lengkap: kursus, quiz, sertifikat, forum', included: true },
          { text: 'Multi-role: admin, instruktur, siswa', included: true },
          { text: 'Integrasi payment + enrollment otomatis', included: true },
          { text: 'Hosting + domain + SSL 1 tahun', included: true },
          { text: 'Training + dokumentasi + support 6 bulan', included: true },
        ]
      }
    ]
  },
  {
    id: 'niche-automation',
    category: 'niche',
    categoryLabel: 'Niche',
    icon: 'fa-solid fa-robot',
    title: 'Automation (Bot, Scraping, Workflow)',
    desc: 'Otomatisasi pekerjaan berulang di bisnis Anda — bot WhatsApp/Telegram, web scraping data, workflow otomatis, dan integrasi antar aplikasi.',
    startingPrice: 'Rp 500.000',
    startingPriceRaw: 500000,
    packages: [
      {
        name: 'Basic',
        price: 'Rp 500.000',
        popular: false,
        note: 'Automasi 1 tugas sederhana',
        features: [
          { text: 'Automasi 1 proses/tugas', included: true },
          { text: 'Bot sederhana (WA/Telegram/Discord)', included: true },
          { text: 'Scraping data dari 1 website', included: true },
          { text: 'Output ke Excel/Google Sheets', included: true },
          { text: 'Workflow multi-langkah', included: false },
          { text: 'Integrasi antar aplikasi (Zapier-like)', included: false },
          { text: 'Maintenance + update', included: false },
        ]
      },
      {
        name: 'Standar',
        price: 'Rp 1.500.000',
        popular: true,
        note: 'Bot/workflow lengkap',
        features: [
          { text: 'Automasi 3-5 proses/tugas', included: true },
          { text: 'Bot dengan fitur lengkap (menu, auto-reply, DB)', included: true },
          { text: 'Scraping data dari beberapa sumber', included: true },
          { text: 'Output ke berbagai format + notifikasi', included: true },
          { text: 'Workflow multi-langkah otomatis', included: true },
          { text: 'Integrasi 2-3 aplikasi', included: true },
          { text: 'Maintenance 1 bulan', included: true },
        ]
      },
      {
        name: 'Premium',
        price: 'Rp 4.000.000',
        popular: false,
        note: 'Sistem automasi enterprise',
        features: [
          { text: 'Automasi proses bisnis menyeluruh', included: true },
          { text: 'Bot canggih + AI response dasar', included: true },
          { text: 'Scraping + parsing + penyimpanan data otomatis', included: true },
          { text: 'Workflow kompleks + kondisi + percabangan', included: true },
          { text: 'Integrasi penuh multi-platform', included: true },
          { text: 'Dashboard monitoring automasi', included: true },
          { text: 'Maintenance 3 bulan + dokumentasi', included: true },
        ]
      }
    ]
  }
];

// ─── Portfolio ───────────────────────────────────────────────────────────────
const PORTFOLIO = [
  { id: 1, category: 'web',   title: 'Website Toko Batik Nusantara',    client: 'UMKM Batik', desc: 'Website e-commerce untuk toko batik lokal dengan 200+ produk, sistem pembayaran digital, dan fitur tracking pesanan.' },
  { id: 2, category: 'foto',  title: 'Foto Produk Keripik Singkong',    client: 'UD Rasa Desa', desc: 'Foto produk 50 SKU untuk katalog online dan marketplace. Background putih + lifestyle dengan setting dapur tradisional.' },
  { id: 3, category: 'video', title: 'Video Promosi Kopi Lokal',        client: 'Kopi Nusantara', desc: 'Video iklan 60 detik untuk kampanye Instagram & TikTok. Meningkatkan penjualan 40% dalam 1 bulan.' },
  { id: 4, category: 'iot',   title: 'Smart Monitoring Gudang Frozen',  client: 'PT Sejuk Abadi', desc: 'Sistem monitoring suhu real-time untuk gudang penyimpanan dengan notifikasi WhatsApp otomatis.' },
  { id: 5, category: 'training', title: 'Workshop Robotika UMKM Surabaya',  client: '25 Pelaku UMKM',    desc: 'Full-day workshop robotika dasar untuk 25 pelaku UMKM. Peserta berhasil merakit mini robot sendiri dan memahami dasar otomasi.' },
  { id: 6, category: 'web',   title: 'Landing Page Skincare Lokal',     client: 'Brand Cantik', desc: 'Landing page high-converting untuk peluncuran produk skincare. Konversi iklan 8.5%, lebih tinggi dari rata-rata industri.' },
  { id: 7, category: 'foto',  title: 'Foto Event Grand Opening Cafe',   client: 'Kafe Inspirasi', desc: 'Dokumentasi lengkap grand opening cafe: suasana, produk, tim, dan tamu undangan.' },
  { id: 8, category: 'video', title: 'Company Profile PT Maju Bersama', client: 'PT Maju Bersama', desc: 'Video company profile 4 menit dengan aerial drone shot. Digunakan untuk presentasi investor dan website resmi.' },
  { id: 9, category: 'iot',   title: 'Smart Absensi Pabrik Garmen',    client: 'CV Tekstil Prima', desc: 'Sistem absensi fingerprint untuk 150 karyawan dengan rekap otomatis dan integrasi penggajian.' },
  { id: 10, category: 'web',  title: 'Web App Manajemen Laundry',      client: 'LaundryKu', desc: 'Web app custom untuk manajemen operasional laundry: order, antrian, notifikasi pelanggan, dan laporan.' },
  { id: 11, category: 'training', title: 'Workshop Sablon Komunitas Bekasi',  client: 'Komunitas Wirausaha', desc: 'Workshop sablon 2 hari untuk 20 peserta. Semua peserta berhasil memproduksi kaos sendiri dan 8 di antaranya membuka usaha sablon.' },
  { id: 12, category: 'video',  title: 'Konten TikTok Warung Makan',         client: 'Warung Bu Sari',    desc: 'Paket 12 konten TikTok/bulan. Follower tumbuh dari 200 ke 15.000 dalam 3 bulan.' },
  { id: 13, category: 'design', title: 'Logo & Brand Identity Kopi Lokal',  client: 'Kopi Lembah',      desc: 'Desain logo + brand guideline lengkap untuk brand kopi artisan lokal. Digunakan di kemasan, merchandise, dan media sosial.' },
  { id: 14, category: 'design', title: 'Kemasan Produk UMKM Snack',        client: 'Dapur Crispy',     desc: 'Desain kemasan standing pouch + stiker label untuk 5 varian produk snack. Tampilan lebih premium, penjualan naik 60%.' },
  { id: 15, category: 'design', title: 'Desain Kalender 2025 Perusahaan',  client: 'PT Bumi Sejahtera', desc: 'Kalender dinding dan meja custom untuk 200 eksemplar. Dibagikan ke klien sebagai souvenir akhir tahun.' },
  { id: 16, category: 'design', title: 'Kaos & Merchandise Komunitas',     client: 'Komunitas UMKM Bekasi', desc: 'Desain kaos, topi, dan totebag untuk 150 anggota komunitas. Termasuk mockup dan file siap kirim ke vendor sablon.' },
];

// ─── Testimonials ────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    name: 'Budi Santoso',
    role: 'Owner — Toko Batik Nusantara',
    initial: 'BS',
    stars: 5,
    quote: 'Website toko online kami sekarang jauh lebih profesional. Penjualan online meningkat 3x lipat sejak menggunakan jasa mereka. Timnya responsif dan hasil kerja sangat memuaskan!'
  },
  {
    name: 'Siti Rahayu',
    role: 'Owner — UD Rasa Desa',
    initial: 'SR',
    stars: 5,
    quote: 'Foto produk keripik kami jadi jauh lebih menarik. Sekarang banyak pembeli yang tertarik hanya dari foto saja. Harga terjangkau tapi kualitas profesional banget!'
  },
  {
    name: 'Hendra Wijaya',
    role: 'Manager — PT Sejuk Abadi',
    initial: 'HW',
    stars: 5,
    quote: 'Sistem monitoring suhu gudang dari tim ini sangat membantu operasional kami. Notifikasi WhatsApp langsung ke HP ketika suhu tidak normal. Sangat membantu!'
  },
  {
    name: 'Dewi Anggraini',
    role: 'Owner — Kafe Inspirasi',
    initial: 'DA',
    stars: 5,
    quote: 'Video promosi kafe kami viral di TikTok! Ratusan ribu views dan ramai pengunjung baru. Kreativitas timnya luar biasa dan sangat memahami target pasar kami.'
  },
  {
    name: 'Ahmad Fauzi',
    role: 'Pemilik — CV Tekstil Prima',
    initial: 'AF',
    stars: 5,
    quote: 'Sistem absensi fingerprint yang dibuat sangat memudahkan HR kami. Data langsung tersinkron ke spreadsheet setiap hari. Tidak perlu rekap manual lagi!'
  },
  {
    name: 'Rini Kusumawati',
    role: 'Brand Owner — Cantik Skincare',
    initial: 'RK',
    stars: 5,
    quote: 'Landing page yang dibuat timnya menghasilkan konversi iklan yang jauh di atas ekspektasi. ROAS kampanye kami naik signifikan. Worth every rupiah!'
  },
];

// ─── FAQs ────────────────────────────────────────────────────────────────────
const FAQS = [
  {
    q: 'Berapa lama proses pengerjaan setiap layanan?',
    a: 'Waktu pengerjaan bervariasi tergantung jenis layanan dan paket yang dipilih. Website: 7–21 hari kerja. Foto produk: 1–3 hari. Video promosi: 5–10 hari. IoT/Robotika: 14–30 hari. Kami akan memberikan estimasi yang lebih spesifik setelah konsultasi.'
  },
  {
    q: 'Apakah ada biaya konsultasi awal?',
    a: 'Tidak sama sekali! Konsultasi awal sepenuhnya gratis. Anda bisa chat via WhatsApp kapan saja untuk mendiskusikan kebutuhan bisnis Anda, dan kami akan memberikan rekomendasi solusi terbaik.'
  },
  {
    q: 'Bagaimana sistem pembayaran dan DP-nya?',
    a: 'Kami menerapkan sistem DP 50% di awal untuk memulai pengerjaan, dan pelunasan 50% setelah pekerjaan selesai dan disetujui. Untuk paket bulanan (maintenance, konten), pembayaran dilakukan di awal periode.'
  },
  {
    q: 'Apakah ada garansi revisi?',
    a: 'Ya! Setiap paket sudah termasuk jumlah revisi yang tertera. Revisi meliputi perubahan konten, warna, layout, dan elemen desain lainnya sesuai brief awal. Revisi di luar scope akan dikenakan biaya tambahan yang transparan.'
  },
  {
    q: 'Apakah bisa request layanan di luar paket yang tersedia?',
    a: 'Tentu! Kami sangat terbuka untuk kebutuhan custom. Hubungi kami via WhatsApp, ceritakan kebutuhan spesifik Anda, dan kami akan menyiapkan penawaran yang sesuai dengan budget dan kebutuhan bisnis Anda.'
  },
  {
    q: 'Apakah layanan tersedia untuk usaha di luar kota?',
    a: 'Untuk layanan web, videografi (post-production), IoT (jika hardware bisa dikirim), dan training online — bisa dilayani dari jarak jauh. Untuk foto & video produksi, instalasi IoT, serta training tatap muka, kami melayani area Bekasi dan sekitarnya. Hubungi kami untuk konfirmasi wilayah.'
  },
  {
    q: 'Bagaimana cara memulai order?',
    a: 'Sangat mudah! (1) Klik tombol "Pesan via WhatsApp" pada paket yang Anda inginkan. (2) Pesan otomatis akan terisi lengkap dengan detail layanan. (3) Tim kami akan merespons dalam 1×24 jam untuk diskusi lebih lanjut dan pengiriman invoice DP.'
  },
  {
    q: 'Apakah ada support setelah proyek selesai?',
    a: 'Ya! Setiap paket sudah termasuk periode support purna jual sesuai yang tertera. Selama periode support, kami siap membantu troubleshooting, pertanyaan teknis, dan panduan penggunaan. Setelah masa support berakhir, Anda bisa berlangganan paket maintenance.'
  },
  {
    q: 'Apakah bisa minta portfolio lebih lengkap?',
    a: 'Tentu! Hubungi kami via WhatsApp dan kami akan mengirimkan portfolio lengkap sesuai jenis layanan yang Anda butuhkan. Kami juga bisa menghubungkan Anda dengan klien sebelumnya sebagai referensi.'
  },
  {
    q: `Apa yang membedakan layanan ${CONFIG.schoolName} dengan lainnya?`,
    a: 'Kami adalah tim dari lingkungan pendidikan IT yang mengutamakan kualitas dan transfer knowledge. Harga kami lebih terjangkau karena tidak ada biaya overhead besar, dan setiap proyek dikerjakan dengan dedikasi penuh oleh tim muda yang up-to-date dengan teknologi terkini.'
  },
];
