const TIER_STACK = [
  {
    kasus: "Company profile",
    butuh: "Klien usaha kecil sampai menengah yang butuh profil, layanan, galeri, dan kontak. Biasanya ingin mengganti teks dan foto sendiri.",
    pilihan: [
      { nama: "WordPress", tier: "S", biaya: "Murah", logo: "x-wordpress.svg", catatan: "Klien bisa mengubah isi sendiri dan cukup di shared hosting. Plugin harus rutin diperbarui." },
      { nama: "Laravel + Filament + MySQL", tier: "A", biaya: "Murah", logo: "x-laravel.svg", catatan: "Desain bebas dan panel admin rapi, tetap muat di shared hosting. Pengerjaannya lebih lama." },
      { nama: "Astro + Tailwind CSS", tier: "B", biaya: "Gratis", logo: "Astro", catatan: "Paling cepat dibuka dan hampir tanpa perawatan. Klien harus minta tolong tiap ganti isi." },
      { nama: "Next.js + headless CMS", tier: "C", biaya: "Sedang", logo: "Next.js", catatan: "Bagus, tapi ada dua sistem yang harus dirawat untuk web beberapa halaman." },
      { nama: "React tanpa render di server", tier: "D", biaya: "Gratis", logo: "React", catatan: "Isi baru muncul setelah JavaScript jalan, jadi pencarian dan pratinjau link kurang aman." },
    ],
  },
  {
    kasus: "Landing page",
    butuh: "Satu halaman untuk iklan, peluncuran produk, atau acara. Harus cepat dibuka di HP dan enak dilihat.",
    pilihan: [
      { nama: "Astro + Tailwind CSS + GSAP", tier: "S", biaya: "Gratis", logo: "Astro", catatan: "Ringan walau banyak animasi, dan bisa ditaruh di hosting statis." },
      { nama: "HTML, CSS, JavaScript", tier: "A", biaya: "Gratis", logo: "x-html5.svg", catatan: "Paling sederhana untuk satu halaman. Mulai repot kalau halamannya bertambah." },
      { nama: "WordPress + page builder", tier: "B", biaya: "Murah", logo: "x-wordpress.svg", catatan: "Tim klien bisa menyusun sendiri, tapi halamannya gampang jadi berat." },
      { nama: "Next.js", tier: "C", biaya: "Sedang", logo: "Next.js", catatan: "Baru masuk akal kalau landing page ini bagian dari aplikasi yang lebih besar." },
      { nama: "Laravel + MySQL", tier: "D", biaya: "Murah", logo: "x-laravel.svg", catatan: "Database dan server untuk satu halaman yang jarang berubah itu berlebihan." },
    ],
  },
  {
    kasus: "Toko online",
    butuh: "Katalog, keranjang, ongkir, pembayaran lokal, dan laporan pesanan untuk toko kecil sampai menengah.",
    pilihan: [
      { nama: "WordPress + WooCommerce", tier: "S", biaya: "Murah", logo: "x-woocommerce.svg", catatan: "Fitur toko sudah lengkap dan banyak plugin pembayaran serta ongkir. Perlu dirawat rutin." },
      { nama: "Shopify", tier: "A", biaya: "Langganan", logo: "x-shopify.svg", catatan: "Paling cepat mulai jualan dan server diurus mereka. Ada biaya bulanan terus." },
      { nama: "Laravel + Filament + Midtrans", tier: "A", biaya: "Murah", logo: "x-laravel.svg", catatan: "Pilih ini kalau aturan harga atau alurnya tidak umum. Keranjang dan pesanan dibuat sendiri." },
      { nama: "Astro + pesan lewat WhatsApp", tier: "B", biaya: "Gratis", logo: "x-whatsapp.svg", catatan: "Cukup untuk produk sedikit. Stok dan pembayaran masih dicatat manual." },
      { nama: "Next.js + Supabase + Midtrans", tier: "C", biaya: "Sedang", logo: "Next.js", catatan: "Tampilannya bebas, tapi panel admin dan logika toko mulai dari nol." },
    ],
  },
  {
    kasus: "Booking",
    butuh: "Klinik, vila, salon, lapangan, atau rental. Jadwal tidak boleh bentrok dan admin perlu melihat kalender.",
    pilihan: [
      { nama: "Laravel + Filament + MySQL", tier: "S", biaya: "Murah", logo: "x-laravel.svg", catatan: "Transaksi database mencegah jadwal bentrok, dan panel admin cepat dibuat." },
      { nama: "Next.js + Supabase", tier: "A", biaya: "Sedang", logo: "Supabase", catatan: "Pas kalau ketersediaan jadwal harus berubah langsung di layar. Panel admin dibuat sendiri." },
      { nama: "WordPress + plugin booking", tier: "B", biaya: "Murah", logo: "x-wordpress.svg", catatan: "Cepat jadi kalau aturannya standar. Susah diubah kalau alurnya khusus." },
      { nama: "Astro + formulir ke WhatsApp", tier: "C", biaya: "Gratis", logo: "x-whatsapp.svg", catatan: "Bisa untuk awal, tapi bentrok jadwal tetap dicek orang." },
    ],
  },
  {
    kasus: "Sistem internal",
    butuh: "Inventaris, kasir, absensi, atau laporan. Banyak tabel, hak akses, dan ekspor data.",
    pilihan: [
      { nama: "Laravel + Filament + MySQL", tier: "S", biaya: "Murah", logo: "x-filament.svg", catatan: "Tabel, formulir, dan filter sudah tersedia. Paling hemat waktu untuk aplikasi seperti ini." },
      { nama: "Laravel + Blade + Yajra DataTables", tier: "A", biaya: "Murah", logo: "x-laravel.svg", catatan: "Tampilan lebih bebas dan kuat untuk tabel besar. Formulirnya ditulis sendiri." },
      { nama: "Next.js + shadcn/ui + Supabase", tier: "B", biaya: "Sedang", logo: "Next.js", catatan: "Tampilan modern, tapi tiap halaman admin perlu disusun sendiri." },
      { nama: "Google Sheets + AppSheet", tier: "C", biaya: "Murah", catatan: "Bagus untuk mencoba alur kerja. Mulai sesak saat data dan pemakai bertambah." },
      { nama: "WordPress", tier: "D", biaya: "Murah", logo: "x-wordpress.svg", catatan: "Dibuat untuk konten, bukan data yang saling terhubung dengan banyak hak akses." },
    ],
  },
  {
    kasus: "Sekolah",
    butuh: "Pengumuman, profil, unduhan, dan pendaftaran online. Pengelolanya sering berganti orang.",
    pilihan: [
      { nama: "Laravel + Filament + MySQL", tier: "S", biaya: "Murah", logo: "x-laravel.svg", catatan: "Konten dan pendaftaran dalam satu panel, dengan hak akses per petugas." },
      { nama: "WordPress", tier: "A", biaya: "Murah", logo: "x-wordpress.svg", catatan: "Terbaik kalau isinya hanya berita dan pengumuman. Mudah diajarkan ke pengelola baru." },
      { nama: "Next.js + Supabase", tier: "B", biaya: "Sedang", logo: "Supabase", catatan: "Kuat untuk pendaftaran, tapi lebih susah diserahkan ke pengelola berikutnya." },
      { nama: "Astro + Google Form", tier: "C", biaya: "Gratis", logo: "Astro", catatan: "Hemat, tapi data pendaftar terpisah dan isi web diubah lewat kode." },
    ],
  },
  {
    kasus: "Berita & blog",
    butuh: "Banyak artikel, beberapa penulis, jadwal terbit, dan kunjungan dari pencarian.",
    pilihan: [
      { nama: "WordPress", tier: "S", biaya: "Murah", logo: "x-wordpress.svg", catatan: "Editor, peran penulis, dan jadwal terbit sudah ada. Pakai cache saat pengunjung ramai." },
      { nama: "Astro + Markdown", tier: "A", biaya: "Gratis", logo: "Astro", catatan: "Sangat ringan. Cocok kalau penulisnya terbiasa dengan Git dan Markdown." },
      { nama: "Laravel + Filament + MySQL", tier: "B", biaya: "Murah", logo: "x-laravel.svg", catatan: "Pilih kalau alur redaksinya khusus. Editor dan SEO disiapkan sendiri." },
      { nama: "Next.js + headless CMS", tier: "B", biaya: "Sedang", logo: "Next.js", catatan: "Pas untuk media yang isinya juga dipakai aplikasi lain. Berlebihan untuk blog biasa." },
    ],
  },
  {
    kasus: "SaaS",
    butuh: "Daftar akun, tim, tagihan berulang, dan fitur yang terus bertambah.",
    pilihan: [
      { nama: "Next.js + Supabase", tier: "S", biaya: "Sedang", logo: "Next.js", catatan: "Login dan database siap pakai, jadi versi pertama cepat jadi. Biaya naik mengikuti pemakaian." },
      { nama: "Laravel + Livewire", tier: "S", biaya: "Murah", logo: "x-livewire.svg", catatan: "Antrean, email, dan jadwal kerja sudah satu paket. Untuk proses yang terus menyala, pakai VPS." },
      { nama: "Laravel + Inertia + Vue", tier: "A", biaya: "Murah", logo: "Vue", catatan: "Tampilan lebih interaktif tanpa membuat API terpisah. Ada dua dunia yang harus dikuasai." },
      { nama: "SvelteKit + Supabase", tier: "B", biaya: "Sedang", logo: "Svelte", catatan: "Kodenya ringkas, tapi pilihan komponen dan tenaga kerjanya lebih sedikit." },
      { nama: "Microservice sejak awal", tier: "D", biaya: "Mahal", catatan: "Rumit sebelum ada pelanggan. Mulai dari satu aplikasi, pecah kalau memang perlu." },
    ],
  },
  {
    kasus: "Mobile",
    butuh: "Aplikasi Android dan iPhone dengan login, notifikasi, dan data yang sama dengan web.",
    pilihan: [
      { nama: "React Native + Expo + Supabase", tier: "S", biaya: "Sedang", logo: "React", catatan: "Satu kode untuk Android dan iPhone, dan gampang kalau sudah bisa React." },
      { nama: "Flutter + Laravel API", tier: "A", biaya: "Sedang", logo: "x-flutter.svg", catatan: "Tampilan konsisten di semua HP, dan backend Laravel bisa dipakai bersama web." },
      { nama: "Web yang bisa dipasang (PWA)", tier: "B", biaya: "Murah", catatan: "Paling hemat dan tanpa toko aplikasi. Akses ke fitur HP lebih terbatas." },
      { nama: "Kotlin dan Swift terpisah", tier: "C", biaya: "Mahal", logo: "x-kotlin.svg", catatan: "Performa dan akses fitur terbaik, tapi membuat dan merawat dua aplikasi." },
    ],
  },
  {
    kasus: "Chatbot AI",
    butuh: "Menjawab pertanyaan pelanggan dari dokumen atau katalog, lewat web atau WhatsApp.",
    pilihan: [
      { nama: "Next.js + AI SDK + Supabase", tier: "S", biaya: "Sesuai pakai", logo: "x-ai-sdk.png", catatan: "Jawaban mengalir langsung, model bisa diganti, dan dokumen disimpan di database yang sama." },
      { nama: "Laravel + API model AI", tier: "A", biaya: "Sesuai pakai", logo: "x-laravel.svg", catatan: "Paling masuk akal kalau web klien sudah Laravel. Jalankan permintaan lewat antrean." },
      { nama: "n8n + API model AI", tier: "A", biaya: "Sesuai pakai", logo: "x-n8n.svg", catatan: "Cepat untuk menyambung chat, spreadsheet, dan email. Alur besar jadi sulit dilacak." },
      { nama: "Ollama di server sendiri", tier: "C", biaya: "Mahal", logo: "Ollama", catatan: "Data tidak keluar, tapi butuh GPU. Pilih kalau klien memang mewajibkan data tetap di dalam." },
    ],
  },
];
