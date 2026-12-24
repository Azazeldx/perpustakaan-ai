const SKILL = {};

const TAHAP = ["Akar", "Batang", "Dahan", "Daun", "Buah"];

const KARIR = {
  frontend: {
    nama: "Frontend Developer",
    rumpun: "Bikin aplikasi",
    ringkas: "Membangun bagian web yang dilihat dan disentuh orang.",
    harian: "Mengubah desain jadi halaman yang bisa dipakai, memperbaiki tampilan yang berantakan di HP, dan menyambungkan halaman ke data.",
    cocok: "Kamu suka hasil yang langsung kelihatan dan telaten soal detail tampilan.",
    jalur: [["internet", "html", "css"], ["javascript", "git"], ["responsif", "aksesibilitas", "dom-api"], ["typescript", "react", "tailwind"], ["testing-web", "performa-web", "deploy-web"]],
  },
  backend: {
    nama: "Backend Developer",
    rumpun: "Bikin aplikasi",
    ringkas: "Membangun mesin di balik layar: data, aturan, dan API.",
    harian: "Merancang database, menulis API, mencari penyebab data yang salah, dan menjaga server tetap cepat.",
    cocok: "Kamu suka logika, struktur data, dan hal yang bekerja rapi walau tidak terlihat.",
    jalur: [["internet", "terminal", "git"], ["bahasa-backend", "http-api"], ["sql", "desain-database"], ["auth", "testing-backend", "cache-antrean"], ["docker", "deploy-server", "pantau"]],
  },
  fullstack: {
    nama: "Fullstack Developer",
    rumpun: "Bikin aplikasi",
    ringkas: "Mengerjakan aplikasi dari tampilan sampai database.",
    harian: "Membuat satu fitur dari ujung ke ujung: halamannya, API-nya, datanya, sampai tayang.",
    cocok: "Kamu ingin bisa membuat produk utuh sendiri dan tidak keberatan sering ganti topik.",
    jalur: [["internet", "html", "css"], ["javascript", "git"], ["react", "http-api", "sql"], ["nextjs", "auth", "desain-database"], ["testing-web", "deploy-web", "pantau"]],
  },
  mobile: {
    nama: "Mobile Developer",
    rumpun: "Bikin aplikasi",
    ringkas: "Membuat aplikasi yang dipasang di HP Android dan iPhone.",
    harian: "Membuat layar aplikasi, menangani sinyal putus, menguji di banyak HP, dan mengirim versi baru ke toko aplikasi.",
    cocok: "Kamu sering memperhatikan aplikasi mana yang enak dipakai dan kenapa.",
    jalur: [["logika", "git"], ["bahasa-mobile", "ui-mobile"], ["http-api", "state-mobile", "data-lokal"], ["izin-perangkat", "testing-mobile"], ["rilis-toko", "pantau"]],
  },
  uiux: {
    nama: "UI/UX Designer",
    rumpun: "Desain dan game",
    ringkas: "Merancang tampilan dan alur supaya aplikasi mudah dipakai.",
    harian: "Ngobrol dengan pengguna, menggambar alur, membuat prototipe, lalu mengujinya sebelum dibuat developer.",
    cocok: "Kamu gampang penasaran kenapa orang bingung memakai sesuatu.",
    jalur: [["prinsip-desain", "tipografi-warna"], ["figma", "wireframe"], ["riset-pengguna", "alur-informasi", "aksesibilitas"], ["design-system", "prototipe"], ["uji-kegunaan", "handoff", "portofolio"]],
  },
  game: {
    nama: "Game Developer",
    rumpun: "Desain dan game",
    ringkas: "Membuat dunia, aturan, dan rasa main sebuah game.",
    harian: "Menyetel gerakan karakter, memperbaiki bug aneh, menyusun level, dan mencoba game yang sama puluhan kali.",
    cocok: "Kamu suka membongkar kenapa sebuah game terasa seru, bukan cuma memainkannya.",
    jalur: [["logika", "matematika-game"], ["engine-game", "bahasa-game", "git"], ["fisika-game", "desain-level", "aset-game"], ["ai-musuh", "audio-game", "optimasi-game"], ["playtest", "rilis-game"]],
  },
  "data-analyst": {
    nama: "Data Analyst",
    rumpun: "Data dan AI",
    ringkas: "Mengubah data mentah jadi jawaban untuk mengambil keputusan.",
    harian: "Menarik data dengan SQL, merapikan yang berantakan, membuat grafik, lalu menjelaskan artinya ke tim.",
    cocok: "Kamu suka mencari pola dan bisa menjelaskan angka dengan bahasa biasa.",
    jalur: [["statistik-dasar", "spreadsheet"], ["sql", "bersih-data"], ["python-data", "visualisasi"], ["dashboard-bi", "eksperimen-ab"], ["cerita-data", "portofolio"]],
  },
  "data-scientist": {
    nama: "Data Scientist",
    rumpun: "Data dan AI",
    ringkas: "Membuat model yang memprediksi dari data masa lalu.",
    harian: "Merumuskan pertanyaan, menyiapkan data, melatih beberapa model, lalu membuktikan mana yang benar-benar lebih baik.",
    cocok: "Kamu tahan dengan matematika dan suka membuktikan dugaan lewat percobaan.",
    jalur: [["statistik-dasar", "python-dasar"], ["sql", "python-data", "bersih-data"], ["visualisasi", "aljabar-ml"], ["ml-klasik", "evaluasi-model", "eksperimen-ab"], ["deep-learning", "deploy-model", "cerita-data"]],
  },
  "ai-engineer": {
    nama: "AI Engineer",
    rumpun: "Data dan AI",
    ringkas: "Memasang model AI ke dalam produk yang dipakai orang.",
    harian: "Menyambungkan API model, memberi AI akses ke data yang tepat, mengukur jawabannya, dan menekan biayanya.",
    cocok: "Kamu suka mencoba model AI baru dan ingin membuatnya berguna, bukan cuma demo.",
    jalur: [["python-dasar", "git", "http-api"], ["cara-kerja-llm", "prompting"], ["api-llm", "embedding-rag", "keluaran-terstruktur"], ["agent-tool", "evaluasi-llm", "keamanan-ai"], ["deploy-model", "biaya-latensi", "portofolio"]],
  },
  devops: {
    nama: "DevOps Engineer",
    rumpun: "Sistem dan kualitas",
    ringkas: "Membuat rilis aplikasi cepat, aman, dan bisa diulang.",
    harian: "Mengotomatiskan rilis, menjaga server, memantau alarm, dan membereskan gangguan.",
    cocok: "Kamu gatal kalau ada pekerjaan berulang yang belum diotomatiskan.",
    jalur: [["linux", "terminal", "jaringan"], ["git", "scripting"], ["docker", "ci-cd", "cloud-dasar"], ["iac", "kubernetes", "rahasia-konfigurasi"], ["deploy-server", "pantau", "insiden"]],
  },
  keamanan: {
    nama: "Cyber Security",
    rumpun: "Sistem dan kualitas",
    ringkas: "Menemukan dan menutup celah sebelum dipakai orang jahat.",
    harian: "Menguji sistem dengan izin, membaca log yang mencurigakan, menulis laporan celah, dan membantu tim menutupnya.",
    cocok: "Kamu suka berpikir seperti penyerang, tapi memegang etika dan izin.",
    jalur: [["linux", "terminal", "jaringan"], ["scripting", "http-api", "kriptografi-dasar"], ["owasp", "auth"], ["pentest-lab", "analisis-log", "hardening"], ["insiden", "lapor-celah", "portofolio"]],
  },
  qa: {
    nama: "QA Engineer",
    rumpun: "Sistem dan kualitas",
    ringkas: "Memastikan aplikasi benar-benar bekerja sebelum sampai ke orang.",
    harian: "Menyusun skenario uji, mencari kasus yang terlupa, menulis laporan bug, dan membuat tes otomatis.",
    cocok: "Kamu selalu menemukan yang aneh waktu mencoba aplikasi baru.",
    jalur: [["dasar-testing", "internet", "git"], ["kasus-uji", "lapor-bug"], ["javascript", "http-api", "sql"], ["otomasi-ui", "uji-api"], ["ci-cd", "uji-performa", "strategi-mutu"]],
  },
};

const KUIS = [
  {
    tanya: "Hari libur, kamu paling betah ngapain?",
    pilihan: [
      { teks: "Mengutak-atik tampilan sampai pas", untuk: ["frontend", "uiux"] },
      { teks: "Membuat alat kecil yang jalan sendiri", untuk: ["backend", "devops", "ai-engineer"] },
      { teks: "Mengulik angka atau statistik", untuk: ["data-analyst", "data-scientist"] },
      { teks: "Main game sambil mikir cara buatnya", untuk: ["game", "mobile"] },
    ],
  },
  {
    tanya: "Ada aplikasi yang error. Reaksi pertamamu?",
    pilihan: [
      { teks: "Cari cara mengulang errornya", untuk: ["qa", "backend"] },
      { teks: "Curiga ada yang bisa ditembus", untuk: ["keamanan"] },
      { teks: "Cek servernya masih hidup atau tidak", untuk: ["devops", "fullstack"] },
      { teks: "Kasihan yang memakainya, pesannya bikin bingung", untuk: ["uiux", "frontend"] },
    ],
  },
  {
    tanya: "Hasil seperti apa yang bikin kamu bangga?",
    pilihan: [
      { teks: "Orang bilang enak dipakai", untuk: ["uiux", "mobile", "frontend"] },
      { teks: "Satu produk utuh buatan sendiri", untuk: ["fullstack", "game", "mobile"] },
      { teks: "Dugaanku terbukti lewat data", untuk: ["data-scientist", "data-analyst"] },
      { teks: "Sistemnya tahan dan tidak pernah rewel", untuk: ["devops", "backend", "keamanan", "qa"] },
    ],
  },
  {
    tanya: "Seberapa akrab kamu dengan matematika?",
    pilihan: [
      { teks: "Suka, makin rumit makin seru", untuk: ["data-scientist", "game"] },
      { teks: "Oke, asal ada gunanya", untuk: ["data-analyst", "ai-engineer", "backend"] },
      { teks: "Secukupnya saja", untuk: ["frontend", "fullstack", "mobile", "qa", "devops", "keamanan"] },
      { teks: "Lebih suka gambar daripada rumus", untuk: ["uiux"] },
    ],
  },
  {
    tanya: "Pilih satu tantangan untuk malam ini.",
    pilihan: [
      { teks: "Bikin AI menjawab dari catatanku", untuk: ["ai-engineer"] },
      { teks: "Cari lima bug di aplikasi terkenal", untuk: ["qa", "keamanan"] },
      { teks: "Bikin web dan tayang sebelum tidur", untuk: ["fullstack", "frontend", "devops"] },
      { teks: "Bikin karakter bisa lompat dengan pas", untuk: ["game"] },
    ],
  },
];
