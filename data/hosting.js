const COCOK_HOSTING = [
  {
    kebutuhan: "Company profile Laravel + MySQL",
    stack: "Laravel, PHP, MySQL",
    tempat: "DomaiNesia",
    paket: "Nimbus One",
    biaya: "Rp18.000/bulan, bayar 24 bulan (belum PPN 11%)",
    alasan: "Ada cPanel, NVMe, dan SSL gratis untuk satu situs; pastikan PHP minimal 8.2 untuk Laravel 12 atau 8.3 untuk Laravel 13."
  },
  {
    kebutuhan: "Landing page statis",
    stack: "HTML, CSS, JS",
    tempat: "Cloudflare Pages",
    paket: "Free",
    biaya: "Gratis",
    alasan: "Tersedia paket gratis untuk situs statis dan front end tanpa perlu mengurus server."
  },
  {
    kebutuhan: "Portofolio atau dokumentasi gratis",
    stack: "HTML, CSS, SSG",
    tempat: "GitHub Pages",
    paket: "Gratis",
    biaya: "Gratis",
    alasan: "Gratis langsung dari repositori GitHub dengan kapasitas situs 1 GB dan sekitar 100 GB trafik per bulan."
  },
  {
    kebutuhan: "Next.js atau Astro",
    stack: "Next.js, Astro, React",
    tempat: "Vercel",
    paket: "Hobby",
    biaya: "$0 untuk pemakaian pribadi",
    alasan: "Mendukung Next.js secara bawaan dengan paket Hobby gratis untuk proyek pribadi."
  },
  {
    kebutuhan: "WordPress usaha kecil",
    stack: "WordPress, PHP, MySQL",
    tempat: "Hostinger",
    paket: "Single",
    biaya: "Rp12.900/bulan, bayar 48 bulan",
    alasan: "Biaya awal ringan untuk satu situs dengan ruang 10 GB, tetapi siapkan anggaran saat perpanjangan."
  },
  {
    kebutuhan: "Beberapa web Laravel klien",
    stack: "Laravel, PHP, MySQL",
    tempat: "DomaiNesia",
    paket: "Nimbus Go",
    biaya: "Rp468.000 untuk 12 bulan (belum PPN 11%)",
    alasan: "Ruang 15 GB, RAM 1 GB, serta website dan database tanpa batas memudahkan pengelolaan beberapa situs klien."
  },
  {
    kebutuhan: "Laravel dengan antrean, websocket, atau proses terus menyala",
    stack: "Laravel, MySQL, Redis, Supervisor",
    tempat: "IDCloudHost VPS",
    paket: "2 Core / 2 GB",
    biaya: "Rp87.000/bulan",
    alasan: "Akses penuh ke VPS 2 core dan RAM 2 GB memungkinkan worker antrean dan websocket menyala terus tanpa batas shared hosting."
  },
  {
    kebutuhan: "Bot atau API Node/Python kecil",
    stack: "Node.js, Python, Postgres",
    tempat: "Railway",
    paket: "Hobby",
    biaya: "$5/bulan termasuk kredit $5",
    alasan: "Paket Hobby tetap menyala terus dengan kredit $5 per bulan dan mendukung Postgres, MySQL, atau Redis sekali klik."
  },
  {
    kebutuhan: "Aplikasi dengan login dan database tanpa urus server",
    stack: "Next.js, Postgres, Auth",
    tempat: "Supabase",
    paket: "Free",
    biaya: "$0 (Pro mulai $25/bulan)",
    alasan: "Menyediakan database 500 MB gratis untuk dua project tanpa kelola server, tetapi project dijeda jika 1 minggu tidak aktif."
  }
];

const HOSTING = [
  {
    nama: "DomaiNesia",
    kategori: "Shared hosting",
    url: "https://www.domainesia.com/hosting/",
    cocok: "Cocok untuk situs Laravel, PHP, atau WordPress dengan pengelolaan standar lewat cPanel dan penyimpanan NVMe.",
    kurang: "Kurang cocok untuk aplikasi yang butuh proses latar belakang terus menyala atau trafik tinggi di atas batas entry process.",
    stack: ["Laravel", "PHP", "MySQL", "WordPress"],
    paket: [
      {
        nama: "Nimbus One",
        harga: "Rp18.000/bulan, bayar 24 bulan (Rp432.000); Rp252.000 untuk 12 bulan; Rp30.000/bulan",
        spek: "2 GB NVMe, RAM 512 MB, CPU 75%, 8 entry process, 2 database, 3 email, 1 website, 25.000 pengunjung/bulan, SSL gratis",
        untuk: "Satu situs profil usaha atau aplikasi Laravel kecil"
      },
      {
        nama: "Nimbus Go",
        harga: "Rp468.000 untuk 12 bulan",
        spek: "15 GB NVMe, RAM 1 GB, 12 entry process, database dan website tanpa batas, 100.000 pengunjung/bulan, SSL gratis",
        untuk: "Beberapa situs Laravel klien atau toko kecil"
      },
      {
        nama: "Nimbus Plus",
        harga: "Rp792.000 untuk 12 bulan",
        spek: "25 GB NVMe, RAM 2 GB, 20 entry process, 250.000 pengunjung/bulan, SSL gratis",
        untuk: "Aplikasi web aktif dengan pengunjung lebih ramai"
      }
    ],
    catatan: "Semua harga belum termasuk PPN 11%; gratis domain .my.id, .web.id, dan lainnya berlaku untuk langganan 12 bulan ke atas; pastikan versi PHP minimal 8.2 untuk Laravel 12 atau 8.3 untuk Laravel 13."
  },
  {
    nama: "DomaiNesia Cloud VPS",
    kategori: "VPS",
    url: "https://www.domainesia.com/cloud-vps-lite/",
    cocok: "Cocok untuk developer yang butuh akses root dan lingkungan server sendiri dengan biaya awal lokal.",
    kurang: "Kurang cocok jika belum siap mengurus instalasi web server, keamanan, dan pembaruan sistem operasi sendiri.",
    stack: ["Laravel", "Node.js", "Python", "Docker", "MySQL"],
    paket: [
      {
        nama: "Lite",
        harga: "Mulai Rp48.000/bulan",
        spek: "Detail CPU, RAM, dan penyimpanan cek di situsnya",
        untuk: "Proyek belajar server, API ringan, atau worker kecil"
      },
      {
        nama: "Turbo",
        harga: "Mulai Rp80.000/bulan",
        spek: "Detail CPU, RAM, dan penyimpanan cek di situsnya",
        untuk: "Aplikasi produksi skala kecil sampai menengah"
      }
    ],
    catatan: "Spesifikasi per tingkat paket dan ketentuan pajak perlu dicek langsung di situsnya sebelum memilih."
  },
  {
    nama: "Rumahweb",
    kategori: "Shared hosting",
    url: "https://www.rumahweb.com/hosting-murah/",
    cocok: "Cocok untuk shared hosting yang sudah menyediakan akses SSH, Redis, Node.js, dan Python.",
    kurang: "Kurang cocok untuk jadwal cron per menit seperti Laravel Scheduler standar karena interval cron dibatasi.",
    stack: ["Laravel", "PHP", "MariaDB", "Node.js", "Python"],
    paket: [
      {
        nama: "Entry",
        harga: "Rp15.000/bulan promo dari Rp25.000",
        spek: "1 GB, RAM 512 MB, 10 entry process, 3 website, MariaDB tanpa batas, SSH, Redis, cron minimal 1 jam",
        untuk: "Situs kecil, portofolio PHP, atau eksperimen dengan SSH dan Redis"
      },
      {
        nama: "Small",
        harga: "Rp17.900/bulan promo dari Rp50.000",
        spek: "Kapasitas penyimpanan cek di situsnya, RAM 1 GB, 15 entry process, 6 website, SSH, Redis, cron minimal 30 menit",
        untuk: "Beberapa proyek web PHP, Laravel ringan, atau Node.js kecil"
      }
    ],
    catatan: "Harga perpanjangan mengikuti tarif normal di luar promo, dan batas cron minimal 30 menit atau 1 jam tidak mendukung cron per menit."
  },
  {
    nama: "Hostinger",
    kategori: "Shared hosting",
    url: "https://www.hostinger.com/id/web-hosting",
    cocok: "Cocok untuk WordPress atau situs PHP sederhana dengan biaya awal rendah jika bersedia bayar jangka panjang.",
    kurang: "Kurang cocok jika hanya ingin bayar bulanan atau enggan menghadapi lonjakan harga saat perpanjangan.",
    stack: ["WordPress", "PHP", "MySQL", "Laravel"],
    paket: [
      {
        nama: "Single",
        harga: "Rp12.900/bulan, bayar 48 bulan (total Rp619.200)",
        spek: "1 website, 10 GB",
        untuk: "Satu situs WordPress atau company profile usaha kecil"
      },
      {
        nama: "Premium",
        harga: "Rp24.900/bulan, bayar 48 bulan (total Rp1.195.200)",
        spek: "3 website, 20 GB",
        untuk: "Beberapa situs profil usaha atau blog"
      },
      {
        nama: "Unlimited",
        harga: "Rp38.900/bulan, bayar 48 bulan (total Rp1.867.200)",
        spek: "Website tanpa batas, 50 GB NVMe, backup harian",
        untuk: "Banyak situs klien yang butuh backup harian"
      }
    ],
    catatan: "Harga promo mensyaratkan bayar di muka 48 bulan; harga perpanjangan naik menjadi Rp54.900/bulan (Single), Rp84.900/bulan (Premium), dan Rp121.900/bulan (Unlimited)."
  },
  {
    nama: "Hostinger VPS",
    kategori: "VPS",
    url: "https://www.hostinger.com/id/vps-hosting",
    cocok: "Cocok untuk aplikasi Laravel penuh, Docker, antrean, dan websocket yang butuh RAM lega sejak paket awal.",
    kurang: "Kurang cocok untuk kebutuhan server jangka pendek karena harga promo mengikat durasi 24 bulan.",
    stack: ["Laravel", "Docker", "Node.js", "MySQL", "Redis"],
    paket: [
      {
        nama: "KVM 1",
        harga: "Rp116.900/bulan, bayar 24 bulan",
        spek: "1 vCPU, RAM 4 GB, 50 GB",
        untuk: "Satu aplikasi Laravel produksi dengan queue worker dan database"
      },
      {
        nama: "KVM 2",
        harga: "Rp155.900/bulan, bayar 24 bulan",
        spek: "2 vCPU, RAM 8 GB, 100 GB",
        untuk: "Beberapa aplikasi web, container Docker, atau trafik menengah"
      }
    ],
    catatan: "Harga promo berlaku untuk pembayaran 24 bulan; perpanjangan menjadi Rp193.900/bulan untuk KVM 1 dan Rp232.900/bulan untuk KVM 2."
  },
  {
    nama: "IDCloudHost VPS",
    kategori: "VPS",
    url: "https://idcloudhost.com/pricing/",
    cocok: "Cocok untuk menjalankan aplikasi Laravel dengan antrean, websocket, atau service backend lokal dengan tagihan bulanan.",
    kurang: "Kurang cocok bagi yang ingin panel siap pakai tanpa mengonfigurasi server sendiri.",
    stack: ["Laravel", "PHP", "MySQL", "Redis", "Node.js"],
    paket: [
      {
        nama: "2 Core / 2 GB",
        harga: "Rp87.000/bulan",
        spek: "2 core, RAM 2 GB, 20 GB",
        untuk: "Aplikasi Laravel dengan antrean, websocket, atau beberapa API"
      },
      {
        nama: "2 Core / 4 GB",
        harga: "Rp225.000/bulan",
        spek: "2 core, RAM 4 GB, 60 GB",
        untuk: "Aplikasi produksi dengan database dan beban kerja lebih berat"
      }
    ],
    catatan: "Biaya tambahan seperti backup, IP tambahan, atau pajak perlu dicek di situsnya."
  },
  {
    nama: "GitHub Pages",
    kategori: "Statis",
    url: "https://pages.github.com/",
    cocok: "Cocok untuk portofolio, halaman proyek, dan dokumentasi statis yang langsung terbit dari repositori GitHub.",
    kurang: "Kurang cocok untuk aplikasi backend, toko online, atau layanan SaaS.",
    stack: ["HTML", "CSS", "JavaScript", "Astro", "VitePress"],
    paket: [
      {
        nama: "Gratis",
        harga: "Gratis",
        spek: "Statis saja, situs maksimal 1 GB, sekitar 100 GB trafik/bulan",
        untuk: "Portofolio pribadi, dokumentasi, dan situs statis nonkomersial"
      }
    ],
    catatan: "Hanya mendukung file statis dan tidak boleh dipakai untuk toko online atau SaaS."
  },
  {
    nama: "Cloudflare Pages",
    kategori: "Statis",
    url: "https://pages.cloudflare.com/",
    cocok: "Cocok untuk landing page statis dan aplikasi front end modern dengan deployment langsung dari Git.",
    kurang: "Kurang cocok untuk aplikasi PHP tradisional seperti Laravel atau WordPress.",
    stack: ["HTML", "React", "Vue", "Astro", "Svelte"],
    paket: [
      {
        nama: "Free",
        harga: "Gratis",
        spek: "Situs statis dan front end, batas paket cek di situsnya",
        untuk: "Landing page, situs pemasaran, dan front end SPA"
      }
    ],
    catatan: "Batas jumlah build, ukuran file, dan paket berbayar perlu dicek di situsnya."
  },
  {
    nama: "Vercel",
    kategori: "Platform web",
    url: "https://vercel.com/pricing",
    cocok: "Cocok untuk aplikasi Next.js, Astro, dan front end JavaScript yang butuh deploy cepat dari repositori.",
    kurang: "Kurang cocok untuk proyek Laravel atau PHP karena tidak menjalankan PHP secara bawaan.",
    stack: ["Next.js", "Astro", "React", "SvelteKit"],
    paket: [
      {
        nama: "Hobby",
        harga: "$0 untuk pemakaian pribadi",
        spek: "Batas bandwidth dan eksekusi cek di situsnya",
        untuk: "Proyek pribadi, demo, dan portofolio Next.js atau Astro"
      },
      {
        nama: "Pro",
        harga: "$20/bulan",
        spek: "Batas tim dan kuota cek di situsnya",
        untuk: "Aplikasi komersial dan kolaborasi tim"
      }
    ],
    catatan: "Paket Hobby hanya untuk pemakaian pribadi, tidak menjalankan PHP secara bawaan, dan pemakaian di luar kuota Pro bisa menambah tagihan."
  },
  {
    nama: "Railway",
    kategori: "Platform web",
    url: "https://railway.com/pricing",
    cocok: "Cocok untuk menjalankan bot, API Node.js atau Python, dan database Postgres, MySQL, atau Redis sekali klik.",
    kurang: "Kurang cocok jika ingin biaya tetap tanpa memantau konsumsi resource di atas kredit bulanan.",
    stack: ["Node.js", "Python", "Postgres", "MySQL", "Redis"],
    paket: [
      {
        nama: "Free",
        harga: "$0 dengan kredit $5/bulan",
        spek: "RAM 0,5 GB, layanan tertidur setelah 5-10 menit, Postgres, MySQL, Redis sekali klik",
        untuk: "Uji coba API kecil atau prototipe"
      },
      {
        nama: "Hobby",
        harga: "$5/bulan termasuk kredit $5",
        spek: "Selalu menyala, batas resource cek di situsnya, Postgres, MySQL, Redis sekali klik",
        untuk: "Bot, cron service, dan API kecil yang harus aktif terus"
      }
    ],
    catatan: "Pada paket Free layanan tertidur setelah 5-10 menit tidak aktif, dan pemakaian melebihi kredit bulanan akan ditagih."
  },
  {
    nama: "Supabase",
    kategori: "Database",
    url: "https://supabase.com/pricing",
    cocok: "Cocok untuk aplikasi yang butuh database Postgres dan autentikasi tanpa mengurus server sendiri.",
    kurang: "Kurang cocok untuk aplikasi jarang diakses pada paket Free karena project bisa berhenti otomatis.",
    stack: ["Postgres", "Next.js", "React", "Flutter"],
    paket: [
      {
        nama: "Free",
        harga: "$0",
        spek: "Database 500 MB, maksimal 2 project, dijeda setelah 1 minggu tidak aktif",
        untuk: "MVP, proyek sampingan, dan prototipe dengan login"
      },
      {
        nama: "Pro",
        harga: "Mulai $25/bulan",
        spek: "Kapasitas dan fitur tambahan cek di situsnya",
        untuk: "Aplikasi produksi yang tidak boleh dijeda"
      }
    ],
    catatan: "Project di paket Free dijeda setelah 1 minggu tidak aktif dan dibatasi maksimal 2 project."
  }
];
