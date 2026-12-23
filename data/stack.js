const STACK = [
  {
    nama: "Landing page animatif",
    kategori: "Web",
    cocok: "Situs profil agensi kreatif, portofolio produk, atau halaman peluncuran acara.",
    alasan: "Astro mengirim HTML ringan secara bawaan sehingga halaman tetap cepat walau penuh animasi. GSAP mengatur urutan gerak berbasis guliran dengan presisi tinggi, sementara Lenis membuat guliran terasa halus. Hosting statis di Cloudflare Pages menjaga pengiriman aset tetap cepat dari berbagai wilayah.",
    bagian: [
      { peran: "Framework", nama: "Astro", alasan: "Menghasilkan halaman statis ringan tanpa muatan JavaScript berlebih." },
      { peran: "Gaya", nama: "Tailwind CSS", alasan: "Mempercepat penataan tata letak responsif langsung di markup." },
      { peran: "Gerak", nama: "GSAP", alasan: "Mengatur animasi garis waktu dan pemicu guliran secara presisi." },
      { peran: "Guliran", nama: "Lenis", alasan: "Menghaluskan perpindahan guliran agar sinkron dengan animasi." },
      { peran: "Ikon", nama: "Lucide", alasan: "Ikon garis tipis yang konsisten dan mudah diatur ukurannya." },
      { peran: "Hosting", nama: "Cloudflare Pages", alasan: "Menyajikan berkas statis cepat lewat jaringan tepi global." }
    ],
    mulai: `npm create astro@latest proyek-landing
cd proyek-landing
npm install gsap lenis lucide
npx astro add tailwind`,
    hindari: "Hindari stack ini jika halaman membutuhkan banyak formulir dinamis dan status pengguna yang berubah terus.",
    naik: "Tambahkan CMS headless seperti Sanity atau Strapi saat tim pemasaran perlu mengubah konten sendiri."
  },
  {
    nama: "Halaman produk 3D",
    kategori: "Web",
    cocok: "Etalase sepatu, furnitur, atau perangkat elektronik yang bisa diputar pengunjung di browser.",
    alasan: "React Three Fiber memudahkan penulisan adegan Three.js dengan pola komponen React yang terstruktur. Tailwind CSS dan Motion menangani antarmuka tombol pilihan warna serta transisi panel di atas kanvas 3D. Vercel menyederhanakan proses deploy aplikasi React beserta optimasi asetnya.",
    bagian: [
      { peran: "Tampilan", nama: "React", alasan: "Mengelola status pilihan varian produk dan antarmuka kontrol." },
      { peran: "Mesin 3D", nama: "Three.js", alasan: "Merender model 3D dan pencahayaan langsung di WebGL." },
      { peran: "Wrapper 3D", nama: "React Three Fiber", alasan: "Menghubungkan adegan 3D dengan siklus hidup komponen React." },
      { peran: "Gaya", nama: "Tailwind CSS", alasan: "Menata tombol kontrol dan teks di atas kanvas." },
      { peran: "Gerak", nama: "Motion", alasan: "Menghaluskan transisi panel informasi saat varian produk diganti." },
      { peran: "Hosting", nama: "Vercel", alasan: "Deploy otomatis dari repositori Git dengan distribusi cepat." }
    ],
    mulai: `npm create vite@latest produk-3d -- --template react
cd produk-3d
npm install three @react-three/fiber @react-three/drei motion
npm run dev`,
    hindari: "Hindari stack ini jika mayoritas pengunjung memakai ponsel spesifikasi rendah dengan koneksi lambat.",
    naik: "Kompres model 3D dengan Draco dan sajikan berkas aset lewat CDN khusus saat katalog bertambah."
  },
  {
    nama: "Blog atau dokumentasi",
    kategori: "Web",
    cocok: "Blog teknis pribadi, catatan rilis produk, atau dokumentasi API untuk tim developer.",
    alasan: "Astro membaca berkas Markdown secara native sehingga penulisan artikel tetap nyaman di editor teks. Tailwind CSS membantu menata tipografi bacaan yang rapi di layar kecil maupun lebar. GitHub Pages cukup untuk menayangkan situs statis langsung dari repositori yang sama.",
    bagian: [
      { peran: "Framework", nama: "Astro", alasan: "Mendukung Markdown bawaan dengan waktu muat halaman sangat cepat." },
      { peran: "Konten", nama: "Markdown", alasan: "Format teks polos yang mudah dikelola lewat Git." },
      { peran: "Gaya", nama: "Tailwind CSS", alasan: "Mengatur tipografi dan mode gelap dengan kelas utilitas." },
      { peran: "Ikon", nama: "Phosphor Icons", alasan: "Pilihan bobot ikon beragam untuk navigasi dan penanda catatan." },
      { peran: "Hosting", nama: "GitHub Pages", alasan: "Menayangkan situs statis otomatis setiap kali ada perubahan repositori." }
    ],
    mulai: `npm create astro@latest situs-blog -- --template blog
cd situs-blog
npm install
npm run dev`,
    hindari: "Hindari stack ini jika penulis non-teknis harus menerbitkan artikel setiap hari tanpa menyentuh Git.",
    naik: "Pindah ke Cloudflare Pages dan tambahkan pencarian indeks seperti Pagefind saat artikel mencapai ratusan."
  },
  {
    nama: "Dashboard admin",
    kategori: "Aplikasi",
    cocok: "Panel pengelolaan pesanan, inventaris gudang, atau manajemen anggota untuk operasional internal.",
    alasan: "Next.js menyatukan antarmuka tabel data dan endpoint API dalam satu repositori sehingga mudah dirawat satu orang. shadcn/ui di atas Radix Primitives menyediakan komponen dialog, dropdown, dan tabel yang aksesibel tanpa perlu membuat dari nol. Chart.js cukup untuk menampilkan ringkasan grafik harian secara jelas.",
    bagian: [
      { peran: "Framework", nama: "Next.js", alasan: "Menangani routing halaman admin dan API dalam satu proyek." },
      { peran: "Komponen", nama: "shadcn/ui", alasan: "Komponen formulir dan tabel yang kodenya bisa diubah bebas." },
      { peran: "Aksesibilitas", nama: "Radix Primitives", alasan: "Menjaga fokus keyboard pada modal, tab, dan menu dropdown." },
      { peran: "Grafik", nama: "Chart.js", alasan: "Menampilkan grafik batang dan garis ringkasan data operasional." },
      { peran: "Ikon", nama: "Lucide", alasan: "Ikon navigasi sidebar dan aksi tabel yang seragam." },
      { peran: "Database", nama: "Neon", alasan: "PostgreSQL terkelola yang cepat disambungkan ke aplikasi web." }
    ],
    mulai: `npx create-next-app@latest panel-admin
cd panel-admin
npx shadcn@latest init
npm install chart.js lucide-react`,
    hindari: "Hindari stack ini jika tim sudah memakai backend terpisah dan hanya butuh panel CRUD standar.",
    naik: "Tambahkan kontrol peran pengguna yang ketat, log audit aktivitas, dan paginasi di sisi server."
  },
  {
    nama: "SaaS dengan login dan database",
    kategori: "Aplikasi",
    cocok: "Aplikasi pencatatan keuangan UMKM, manajemen proyek tim kecil, atau penjadwalan klien.",
    alasan: "Next.js memudahkan pembagian halaman publik dan halaman privat yang membutuhkan sesi aktif. Supabase menggabungkan database PostgreSQL, autentikasi, dan penyimpanan berkas dalam satu layanan sehingga memangkas waktu penyiapan backend. shadcn/ui dan Tailwind CSS menjaga tampilan aplikasi tetap rapi dan konsisten.",
    bagian: [
      { peran: "Framework", nama: "Next.js", alasan: "Mendukung rendering server, API route, dan perlindungan halaman." },
      { peran: "Database", nama: "Supabase", alasan: "Menyediakan PostgreSQL, autentikasi pengguna, dan penyimpanan berkas sekaligus." },
      { peran: "Komponen", nama: "shadcn/ui", alasan: "Mempercepat pembuatan formulir login, pengaturan akun, dan modal." },
      { peran: "Gaya", nama: "Tailwind CSS", alasan: "Menjaga konsistensi jarak dan warna di seluruh halaman." },
      { peran: "Gerak", nama: "AutoAnimate", alasan: "Memberi transisi halus saat daftar data ditambah atau dihapus." },
      { peran: "Hosting", nama: "Vercel", alasan: "Terintegrasi langsung dengan Next.js untuk deploy dan pratinjau cabang." }
    ],
    mulai: `npx create-next-app@latest aplikasi-saas
cd aplikasi-saas
npm install @supabase/supabase-js @supabase/ssr @formkit/auto-animate
npx shadcn@latest init`,
    hindari: "Hindari stack ini jika regulasi klien mewajibkan seluruh database berjalan di server lokal sendiri.",
    naik: "Pisahkan tugas latar belakang ke antrean pekerja dan aktifkan pembatasan laju permintaan API."
  },
  {
    nama: "Toko online kecil",
    kategori: "Aplikasi",
    cocok: "Toko katalog merek lokal, pre-order merchandise, atau penjualan produk digital dengan pembayaran lokal.",
    alasan: "Next.js membuat halaman produk ramah mesin pencari sekaligus mendukung keranjang belanja yang interaktif. Supabase menyimpan katalog, stok, dan riwayat pesanan di PostgreSQL yang aman untuk transaksi. Swiper membantu menampilkan galeri foto produk yang nyaman digeser di layar ponsel.",
    bagian: [
      { peran: "Framework", nama: "Next.js", alasan: "Halaman produk cepat diindeks mesin pencari dan mendukung checkout." },
      { peran: "Database", nama: "Supabase", alasan: "Menyimpan data produk, stok, dan status transaksi dengan rapi." },
      { peran: "Gaya", nama: "Tailwind CSS", alasan: "Memudahkan penyesuaian tampilan katalog agar nyaman di ponsel." },
      { peran: "Galeri", nama: "Swiper", alasan: "Slider foto produk dengan dukungan sentuh untuk layar kecil." },
      { peran: "Pembayaran", nama: "Midtrans", alasan: "Mendukung metode pembayaran lokal seperti QRIS dan transfer bank." },
      { peran: "Hosting", nama: "Vercel", alasan: "Menjalankan halaman toko dan webhook pembayaran tanpa urus server." }
    ],
    mulai: `npx create-next-app@latest toko-kecil
cd toko-kecil
npm install @supabase/supabase-js swiper midtrans-client
npm run dev`,
    hindari: "Hindari stack ini jika butuh fitur marketplace multi-penjual kompleks atau cukup berjualan lewat platform jadi.",
    naik: "Tambahkan sistem caching katalog, pencarian produk khusus, dan sinkronisasi ongkos kirim otomatis."
  },
  {
    nama: "Aplikasi web Laravel dan MySQL",
    kategori: "Aplikasi",
    cocok: "Sistem informasi sekolah, aplikasi kasir web, atau portal layanan instansi dan UMKM.",
    alasan: "Laravel sudah membawa routing, ORM, autentikasi, dan migrasi database sehingga alur kerja sangat terarah. Laragon di Windows menyiapkan PHP, MySQL, dan domain lokal dalam hitungan menit tanpa konfigurasi rumit. Tailwind CSS bersama daisyUI mempercepat pembuatan antarmuka Blade yang bersih.",
    bagian: [
      { peran: "Backend", nama: "Laravel", alasan: "Framework PHP lengkap dengan ORM, autentikasi, dan migrasi bawaan." },
      { peran: "Database", nama: "MySQL", alasan: "Database relasional umum yang didukung luas di banyak hosting." },
      { peran: "Lingkungan lokal", nama: "Laragon", alasan: "Menyediakan PHP, MySQL, dan domain lokal praktis di Windows." },
      { peran: "Gaya", nama: "Tailwind CSS", alasan: "Menata tampilan template Blade langsung lewat kelas utilitas." },
      { peran: "Komponen", nama: "daisyUI", alasan: "Menyediakan kelas tombol, kartu, dan tabel siap pakai." }
    ],
    mulai: `composer create-project laravel/laravel proyek-web
cd proyek-web
npm install -D tailwindcss daisyui
php artisan migrate`,
    hindari: "Hindari stack ini jika aplikasi lebih banyak berisi interaksi kanvas kompleks di sisi browser.",
    naik: "Aktifkan Redis untuk cache dan antrean tugas, lalu pindah dari shared hosting ke VPS terkelola."
  },
  {
    nama: "Chatbot AI dengan streaming",
    kategori: "AI",
    cocok: "Asisten layanan pelanggan web, alat bantu ringkas teks, atau tutor belajar interaktif.",
    alasan: "AI SDK menyederhanakan aliran teks respons model ke antarmuka React tanpa menulis kode streaming manual. Next.js menjaga kunci API tetap aman di sisi server lewat route handler. Memakai OpenRouter atau penyedia seperti Anthropic memudahkan pergantian model saat kebutuhan berubah.",
    bagian: [
      { peran: "Framework", nama: "Next.js", alasan: "Menyimpan kunci API di server dan menyajikan antarmuka chat." },
      { peran: "SDK AI", nama: "AI SDK", alasan: "Menangani streaming jawaban dan status percakapan secara langsung." },
      { peran: "Gateway AI", nama: "OpenRouter", alasan: "Satu antarmuka API untuk mencoba berbagai model bahasa." },
      { peran: "Model AI", nama: "Anthropic", alasan: "Menghasilkan jawaban terstruktur dan konsisten untuk instruksi panjang." },
      { peran: "Komponen", nama: "shadcn/ui", alasan: "Menyusun kotak pesan, input teks, dan panel riwayat percakapan." },
      { peran: "Hosting", nama: "Vercel", alasan: "Mendukung respons streaming di server tanpa konfigurasi tambahan." }
    ],
    mulai: `npx create-next-app@latest chatbot-ai
cd chatbot-ai
npm install ai @ai-sdk/anthropic @ai-sdk/react
npm run dev`,
    hindari: "Hindari stack ini jika percakapan harus berjalan sepenuhnya luring tanpa koneksi internet.",
    naik: "Simpan riwayat percakapan di database, terapkan batas penggunaan per pengguna, dan pantau latensi model."
  },
  {
    nama: "Tanya jawab dokumen (RAG)",
    kategori: "AI",
    cocok: "Pencarian SOP perusahaan, asisten buku panduan produk, atau tanya jawab dokumen peraturan.",
    alasan: "LangChain membantu memecah dokumen panjang menjadi potongan kecil dan mengatur alur pencarian konteks. Supabase dengan ekstensi pgvector menyimpan teks sekaligus vektor embedding di satu database yang sama. OpenAI SDK dipakai untuk membuat embedding dan menghasilkan jawaban berdasarkan potongan dokumen.",
    bagian: [
      { peran: "Framework", nama: "Next.js", alasan: "Mengelola unggah dokumen, endpoint pencarian, dan antarmuka tanya jawab." },
      { peran: "Orkestrasi", nama: "LangChain", alasan: "Memecah dokumen panjang dan merangkai alur pengambilan konteks." },
      { peran: "Database vektor", nama: "Supabase", alasan: "Menyimpan metadata dokumen dan vektor pencarian dengan pgvector." },
      { peran: "SDK AI", nama: "OpenAI SDK", alasan: "Membuat vektor embedding dan memanggil model bahasa secara langsung." },
      { peran: "Model AI", nama: "OpenAI", alasan: "Menyediakan model embedding dan pemrosesan teks yang stabil." }
    ],
    mulai: `npx create-next-app@latest rag-dokumen
cd rag-dokumen
npm install openai @supabase/supabase-js langchain @langchain/textsplitters
npm run dev`,
    hindari: "Hindari stack ini jika dokumen sangat pendek dan cukup dimasukkan langsung ke prompt tanpa indeks.",
    naik: "Tambahkan pencarian hibrida kata kunci dan vektor, lalu evaluasi akurasi jawaban secara berkala."
  },
  {
    nama: "AI privat di laptop",
    kategori: "AI",
    cocok: "Asisten penulisan catatan pribadi, perangkum dokumen rahasia klien, atau eksperimen prompt tanpa internet.",
    alasan: "Ollama menjalankan model terbuka langsung di laptop lewat API lokal yang kompatibel dengan banyak pustaka. Svelte menghasilkan antarmuka web yang sangat ringan sehingga tidak berebut memori dengan model AI. Model terbuka seperti DeepSeek memberi hasil penalaran yang baik tanpa mengirim data keluar perangkat.",
    bagian: [
      { peran: "Runtime lokal", nama: "Ollama", alasan: "Menjalankan model bahasa secara lokal lewat perintah terminal sederhana." },
      { peran: "Model AI", nama: "DeepSeek", alasan: "Menyediakan bobot model terbuka yang bisa dijalankan luring." },
      { peran: "Tampilan", nama: "Svelte", alasan: "Antarmuka web ringan agar RAM tetap lega untuk model." },
      { peran: "Gaya", nama: "Tailwind CSS", alasan: "Menata ruang baca dan daftar percakapan dengan cepat." },
      { peran: "SDK AI", nama: "OpenAI SDK", alasan: "Terhubung ke endpoint lokal Ollama yang kompatibel tanpa ubah pola." }
    ],
    mulai: `ollama pull deepseek-r1:8b
npx sv create ai-lokal
cd ai-lokal
npm install openai`,
    hindari: "Hindari stack ini jika perangkat hanya punya RAM kecil tanpa dukungan GPU yang memadai.",
    naik: "Pindahkan server Ollama ke satu komputer kantor ber-GPU agar bisa diakses bersama lewat jaringan lokal."
  },
  {
    nama: "MVP akhir pekan",
    kategori: "Aplikasi",
    cocok: "Validasi ide aplikasi komunitas, direktori lokal, atau alat bantu sederhana untuk diuji ke pengguna awal.",
    alasan: "Vue dengan Vite mudah dipelajari dan cepat menghasilkan tampilan interaktif tanpa struktur folder yang berat. daisyUI di atas Tailwind CSS menyediakan komponen siap pakai sehingga desain tidak memakan waktu lama. Supabase dan Cloudflare Pages memotong pekerjaan backend serta server agar fokus tetap pada fitur inti.",
    bagian: [
      { peran: "Tampilan", nama: "Vue", alasan: "Sintaks templat yang jelas dan cepat dipahami untuk prototipe." },
      { peran: "Gaya", nama: "Tailwind CSS", alasan: "Mengatur tata letak cepat tanpa menulis berkas CSS panjang." },
      { peran: "Komponen", nama: "daisyUI", alasan: "Komponen formulir, kartu, dan navigasi langsung pakai lewat kelas." },
      { peran: "Backend", nama: "Supabase", alasan: "Menyediakan database, login, dan API otomatis tanpa tulis server." },
      { peran: "Hosting", nama: "Cloudflare Pages", alasan: "Deploy cepat dari Git dengan distribusi statis yang andal." }
    ],
    mulai: `npm create vue@latest mvp-cepat
cd mvp-cepat
npm install @supabase/supabase-js
npm install -D tailwindcss daisyui`,
    hindari: "Hindari stack ini jika produk sejak hari pertama membutuhkan SEO halaman dinamis yang sangat kuat.",
    naik: "Pindahkan logika bisnis sensitif ke server khusus dan tambahkan pengujian otomatis setelah ide tervalidasi."
  },
  {
    nama: "Aplikasi realtime atau chat",
    kategori: "Aplikasi",
    cocok: "Ruang diskusi komunitas, papan tulis kolaboratif sederhana, atau pelacakan status pesanan langsung.",
    alasan: "React cocok untuk antarmuka yang sering memperbarui tampilan saat pesan baru masuk. Supabase menyediakan kanal Realtime di atas PostgreSQL sehingga pesan tersimpan sekaligus terkirim langsung ke semua klien. AutoAnimate membuat pesan baru muncul lebih halus tanpa menulis animasi manual.",
    bagian: [
      { peran: "Tampilan", nama: "React", alasan: "Memperbarui daftar pesan dan status daring dengan responsif." },
      { peran: "Realtime", nama: "Supabase", alasan: "Menyiarkan perubahan database langsung ke pengguna lewat WebSocket." },
      { peran: "Gaya", nama: "Tailwind CSS", alasan: "Menata gelembung pesan dan tata letak responsif dengan cepat." },
      { peran: "Gerak", nama: "AutoAnimate", alasan: "Menghaluskan kemunculan pesan baru dan indikator anggota aktif." },
      { peran: "Hosting", nama: "Netlify", alasan: "Menayangkan aplikasi frontend dengan proses deploy otomatis dari Git." }
    ],
    mulai: `npm create vite@latest chat-realtime -- --template react
cd chat-realtime
npm install @supabase/supabase-js @formkit/auto-animate
npm run dev`,
    hindari: "Hindari stack ini jika aplikasi butuh panggilan video atau sinkronisasi dokumen serentak berlatensi sangat rendah.",
    naik: "Tambahkan server WebSocket khusus dengan Redis pub/sub saat jumlah koneksi serentak meningkat tajam."
  },
  {
    nama: "Aplikasi mobile",
    kategori: "Mobile",
    cocok: "Aplikasi absensi lapangan, pencatat kebiasaan harian, atau pendamping layanan pelanggan di Android dan iOS.",
    alasan: "React Native dengan Expo memungkinkan satu kode JavaScript berjalan di Android dan iOS sekaligus. Fitur bawaan Expo memudahkan akses kamera, lokasi, dan notifikasi tanpa menyentuh kode native sejak awal. Supabase melengkapi sisi backend untuk login dan sinkronisasi data pengguna.",
    bagian: [
      { peran: "Framework", nama: "React Native", alasan: "Membangun aplikasi Android dan iOS dari satu basis kode." },
      { peran: "Tooling", nama: "Expo", alasan: "Menyederhanakan pratinjau di ponsel dan proses build aplikasi." },
      { peran: "Basis UI", nama: "React", alasan: "Pola komponen yang sama dengan pengembangan web modern." },
      { peran: "Backend", nama: "Supabase", alasan: "Menangani autentikasi, database, dan penyimpanan foto dari ponsel." },
      { peran: "Ikon", nama: "Lucide", alasan: "Ikon vektor ringan yang tajam di berbagai kepadatan layar." }
    ],
    mulai: `npx create-expo-app@latest aplikasi-mobile
cd aplikasi-mobile
npm install @supabase/supabase-js lucide-react-native
npx expo start`,
    hindari: "Hindari stack ini jika aplikasi mengandalkan pemrosesan grafis berat atau integrasi perangkat keras yang sangat khusus.",
    naik: "Gunakan EAS Build untuk rilis rutin ke toko aplikasi dan tambahkan penyimpanan luring lokal."
  },
  {
    nama: "Visualisasi data",
    kategori: "Data",
    cocok: "Laporan interaktif data publik, peta persebaran demografi, atau artikel jurnalisme data.",
    alasan: "Svelte ringan dan bekerja langsung dengan DOM sehingga cocok dipadukan dengan perhitungan skala serta tata letak D3. D3 memberi kendali penuh untuk membuat grafik khusus yang tidak tersedia di pustaka grafik standar. Cloudflare Pages menayangkan halaman data statis beserta berkas JSON dengan cepat.",
    bagian: [
      { peran: "Tampilan", nama: "Svelte", alasan: "Mengelola interaksi filter dan pembaruan SVG secara efisien." },
      { peran: "Visualisasi", nama: "D3", alasan: "Menghitung skala, sumbu, dan bentuk grafik kustom secara presisi." },
      { peran: "Grafik cepat", nama: "Chart.js", alasan: "Menangani grafik standar pendukung tanpa menulis SVG manual." },
      { peran: "Gaya", nama: "Tailwind CSS", alasan: "Menata legenda, tooltip, dan tata letak cerita data." },
      { peran: "Hosting", nama: "Cloudflare Pages", alasan: "Menyajikan halaman visualisasi dan berkas data statis dengan cepat." }
    ],
    mulai: `npx sv create visual-data
cd visual-data
npm install d3 chart.js
npm run dev`,
    hindari: "Hindari stack ini jika hanya butuh beberapa grafik sederhana di panel admin standar.",
    naik: "Pindahkan pengolahan dataset besar ke DuckDB atau API agregasi agar browser tidak berat."
  }
];
