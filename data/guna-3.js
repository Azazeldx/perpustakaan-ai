Object.assign(GUNA, {
  "coreyhaines31/marketingskills": {
    alasan: "AI biasa sering memberi saran pemasaran yang umum saat diminta bantu landing page atau tulisan produk. Kumpulan skill ini memberi panduan kerja untuk optimasi konversi, copywriting, SEO, analitik, dan growth engineering di agen coding seperti Claude Code, Codex, Cursor, atau Windsurf.",
    contoh: [
      "Mau merapikan halaman landing proyek tugas akhir: minta agen meninjau teks utama dan struktur halaman untuk optimasi konversi.",
      "Lagi menyiapkan peluncuran web aplikasi kecil: ketik permintaan draf copywriting dan daftar pengecekan SEO dasar memakai skill ini.",
      "Sudah pasang analitik tapi bingung membaca alurnya: minta agen membantu menyusun rencana pertumbuhan berbasis data analitik."
    ],
    lewati: "Tidak perlu kalau proyekmu cuma tugas backend atau skrip lokal yang tidak butuh pemasaran maupun halaman publik."
  },
  "emilkowalski/skills": {
    alasan: "Menentukan pilihan animasi dan detail antarmuka yang terasa pas sering sulit, dan AI biasa kerap menghasilkan transisi asal-asalan. Skill ini merangkum pertimbangan desain dan animasi agar agen membantumu mengambil keputusan antarmuka yang lebih tepat.",
    contoh: [
      "Mau menambah animasi pada tombol atau modal di web React: pasang dengan npx skills@latest add emilkowalski/skills, lalu minta agen meninjau transisi yang kamu buat.",
      "Tampilan antarmuka terasa kaku tapi bingung bagian mana yang salah: minta agen mengevaluasi pilihan desain berdasarkan skill ini."
    ],
    lewati: "Lewati kalau kamu sedang mengerjakan API, database, atau proyek tanpa antarmuka visual."
  },
  "ayghri/i-have-adhd": {
    alasan: "Agen coding bawaan sering membuka jawaban dengan basa-basi panjang dan menyembunyikan inti solusi di tengah paragraf. Skill ini memaksa agen menaruh tindakan paling awal, menyusun langkah bernomor, dan membuang kalimat penutup seperti 'Hope this helps!'.",
    contoh: [
      "Bingung membaca penjelasan bug autentikasi yang bertele-tele: tempel instruksi pemasangan dari repositori ke prompt CLI agar agen langsung menyebut file dan langkah perbaikannya.",
      "Lagi buru-buru mengejar tenggat tugas: minta agen memberi langkah debug bernomor tanpa pengantar panjang."
    ],
    lewati: "Tidak perlu kalau kamu memang lebih suka penjelasan naratif yang panjang dan santai saat belajar konsep baru."
  },
  "ChromeDevTools/chrome-devtools-mcp": {
    alasan: "AI biasa tidak bisa melihat atau mengendalikan browser yang sedang berjalan, jadi ia hanya menebak dari kode sumber. MCP server dan CLI ini memberi agen akses ke Chrome DevTools untuk otomasi, debugging mendalam, dan analisis performa pada browser langsung.",
    contoh: [
      "Web buatanmu terasa lambat saat dibuka: minta agen merekam trace performa lewat Chrome DevTools untuk mencari bagian yang bisa diperbaiki.",
      "Ada bug tampilan yang hanya muncul saat diklik di browser: biarkan agen menginspeksi dan menjalankan otomasi di Chrome yang sedang aktif."
    ],
    lewati: "Lewati kalau proyekmu hanya berupa skrip terminal, pustaka logika, atau aplikasi yang tidak berjalan di Chrome."
  },
  "hesreallyhim/awesome-claude-code": {
    alasan: "Mencari skill, agen, plugin, atau alat pendukung Claude Code di GitHub sering memakan waktu karena hasilnya tersebar. Daftar terkurasi ini mengelompokkan sumber daya pilihan seperti dokumentasi, Obsidian, visualisasi data, riset, dan kontrol jarak jauh di satu tempat.",
    contoh: [
      "Baru mulai memakai Claude Code: buka daftar ini untuk mencari skill dan dokumentasi pendukung yang sudah dikurasi.",
      "Butuh integrasi untuk catatan Obsidian atau visualisasi data: cek bagian topiknya di daftar isi untuk menemukan proyek terkait."
    ],
    lewati: "Tidak perlu kalau kamu sudah punya daftar alat sendiri atau tidak memakai Claude Code."
  },
  "alibaba/open-code-review": {
    alasan: "Meninjau perubahan kode secara manual sering melewatkan bug tersembunyi, sementara menempel diff ke chat AI biasa tidak memberi konteks file penuh. Alat CLI ini membaca Git diff, mengirimnya ke model LLM pilihanmu lewat agen yang bisa membaca file dan mencari codebase, lalu menghasilkan komentar ulasan per baris.",
    contoh: [
      "Mau mengecek pull request sebelum digabung: konfigurasikan endpoint model lalu jalankan alat ini untuk membaca Git diff dan memberi catatan per baris.",
      "Habis mengubah banyak file sekaligus: biarkan agen memeriksa isi file penuh dan perubahan terkait untuk mencari potensi cacat kode."
    ],
    lewati: "Lewati kalau perubahanmu cuma satu-dua baris teks atau kamu tidak sedang memakai Git."
  },
  "obsidianmd/obsidian-skills": {
    alasan: "AI biasa belum tentu paham format khas Obsidian sehingga hasilnya sering berantakan saat menulis ke vault. Skill resmi ini mengajarkan agen memakai Obsidian dan format terbuka seperti Markdown, Bases, serta JSON Canvas.",
    contoh: [
      "Mau merapikan catatan kuliah di vault Obsidian: pasang plugin obsidian@obsidian-skills, lalu minta agen membuat atau menyusun file Markdown.",
      "Butuh peta konsep dari catatan proyek: minta agen menyusun file JSON Canvas atau Bases yang bisa langsung dibuka di Obsidian."
    ],
    lewati: "Tidak perlu kalau kamu tidak memakai Obsidian dan hanya menyimpan catatan di file teks biasa."
  },
  "anthropics/claude-plugins-official": {
    alasan: "Banyak plugin buatan pihak ketiga beredar dengan kualitas dan keamanan yang beragam. Repositori resmi dari Anthropic ini menjadi direktori terkelola khusus untuk plugin buatan Anthropic sendiri pada Claude dan marketplace claude-plugins-official di Claude Code.",
    contoh: [
      "Mau memasang plugin yang langsung dibuat dan diperiksa Anthropic: cek folder plugin di repositori ini atau direktori resmi di claude.ai/plugins.",
      "Sedang mengatur Claude Code untuk tim kampus: jadikan direktori resmi ini sebagai rujukan awal sebelum mencari plugin pihak ketiga."
    ],
    lewati: "Lewati kalau kamu mencari plugin komunitas pihak ketiga karena repositori ini hanya menampung plugin buatan Anthropic."
  },
  "Donchitos/Claude-Code-Game-Studios": {
    alasan: "Membuat game browser dari nol lewat prompt biasa sering berakhir tanpa arah atau langsung buntu di tengah jalan. Repositori ini mengubah Claude Code menjadi alur pembuatan game lengkap yang menanyakan pilihan desain singkat, menulis brief satu halaman, lalu membangun game yang bisa dimainkan.",
    contoh: [
      "Mau membuat game browser sederhana: buka repositori ini di Claude Code lalu ketik /prototype a fishing game where the rare fish only bite at dusk.",
      "Belum yakin detail mekaniknya: beri ide singkat seperti game balap, lalu biarkan agen menawarkan beberapa pitch satu baris untuk kamu pilih.",
      "Brief game sudah tertulis di design/game-brief.md: baca isinya lalu minta agen mulai membangun dan mengembangkannya tahap demi tahap."
    ],
    lewati: "Tidak perlu kalau proyekmu bukan pembuatan game browser atau kamu cuma ingin mengedit skrip kecil."
  },
  "mksglu/context-mode": {
    alasan: "Output alat yang besar cepat memenuhi context window agen coding sehingga sesi jadi boros dan kurang fokus. Plugin lokal gratis ini menahan output alat agar tidak membanjiri context window sekaligus menjaga data pemakaian tetap di komputermu.",
    contoh: [
      "Sering menjalankan perintah yang menghasilkan log panjang: pasang plugin ini secara lokal agar output alat tersaring di luar context window.",
      "Pakai beberapa agen coding sekaligus di laptop: gunakan plugin ini di salah satu dari agen yang didukung tanpa mengirim data pemakaian ke server luar."
    ],
    lewati: "Lewati kalau sesi coding kamu selalu pendek dan jarang memproses output terminal yang besar."
  },
  "wshobson/agents": {
    alasan: "Kalau kamu memakai lebih dari satu alat coding AI, menulis ulang konfigurasi agen dan skill untuk setiap alat terasa merepotkan. Repositori ini menyediakan satu koleksi plugin, agen, skill, dan perintah yang diadaptasi ke Claude Code, Codex CLI, Cursor, OpenCode, Antigravity CLI, GitHub Copilot, dan Pi.",
    contoh: [
      "Pakai Cursor di kampus tapi Codex CLI di rumah: ambil koleksi komponen yang sama dari repositori ini tanpa menulis ulang instruksi.",
      "Mau berbagi workflow Markdown ke teman yang memakai alat berbeda: pakai struktur repositori ini agar adapter menghasilkan format tiap harness."
    ],
    lewati: "Tidak perlu kalau kamu hanya memakai satu alat coding AI dan sudah cukup dengan konfigurasi bawaannya."
  },
  "github/awesome-copilot": {
    alasan: "Mengonfigurasi GitHub Copilot agar sesuai gaya kerja tim sering membingungkan kalau harus mulai dari nol. Koleksi komunitas ini menyediakan instruksi, agen kustom, skill, hook, workflow, dan plugin yang bisa dicari lewat situs web maupun file llms.txt.",
    contoh: [
      "Baru ingin mengustomisasi GitHub Copilot: cari contoh instruksi dan panduan di situs awesome-copilot.github.com.",
      "Mau memakai daftar komponen langsung dari agen AI: arahkan agen membaca file llms.txt yang tersedia di repositori ini."
    ],
    lewati: "Lewati kalau kamu tidak menggunakan GitHub Copilot dalam pekerjaan sehari-hari."
  },
  "virgiliojr94/book-to-skill": {
    alasan: "Buku teknis dan dokumentasi panjang sulit dirujuk langsung saat sedang ngoding bersama agen AI. Alat ini mengubah buku atau folder dokumen menjadi Agent Skill terstruktur yang bisa dicari dan dibaca saat dibutuhkan di berbagai agen seperti Claude Code, Codex, atau GitHub Copilot CLI.",
    contoh: [
      "Punya folder dokumentasi mata kuliah atau buku teknis: ubah menjadi satu Agent Skill agar agen bisa merujuk materinya saat kamu bertanya.",
      "Sering lupa isi panduan library internal: kompilasi sumber dokumennya lalu pakai skill tersebut sambil bekerja di CLI."
    ],
    lewati: "Tidak perlu kalau sumber referensimu hanya satu halaman pendek yang cukup ditempel langsung ke prompt."
  },
  "AgriciDaniel/claude-seo": {
    alasan: "Audit SEO manual memakan waktu dan pemeriksaan AI biasa sering terlewat di sisi teknis maupun struktur data. Plugin Claude Code ini menjalankan audit SEO menyeluruh mulai dari crawlability, kecepatan halaman, kualitas konten, Schema.org, sampai kesiapan tampil di pencarian AI lalu memberi rencana perbaikan prioritas.",
    contoh: [
      "Mau mengecek web portofolio atau situs UKM: berikan alamat webnya ke Claude Code dengan plugin ini untuk mendapatkan daftar masalah teknis SEO dan prioritas perbaikan.",
      "Artikel sudah tayang tapi belum muncul di ringkasan pencarian AI: minta agen mengaudit sisi konten, E-E-A-T, dan markup Schema.org."
    ],
    lewati: "Lewati kalau web kamu bersifat privat, lokal di laptop, atau memang tidak menargetkan traffic mesin pencari."
  },
  "vercel-labs/agent-skills": {
    alasan: "Mengoptimalkan proyek React, Next.js, atau Vercel tanpa panduan khusus sering berakhir pada tebakan yang tidak menyentuh akar masalah biaya dan performa. Kumpulan skill resmi Vercel ini menyediakan panduan performa React/Next.js serta audit proyek Vercel berdasarkan metrik aktual.",
    contoh: [
      "Tagihan atau penggunaan fungsi di proyek Vercel mulai naik: pakai skill vercel-optimize agar agen membaca metrik terlebih dulu lalu memeriksa rute yang bermasalah.",
      "Aplikasi Next.js terasa lambat: minta agen meninjau kode memakai panduan react-best-practices dari tim Vercel Engineering."
    ],
    lewati: "Tidak perlu kalau proyekmu tidak memakai React, Next.js, atau hosting Vercel."
  },
  "github/github-mcp-server": {
    alasan: "AI biasa tidak terhubung langsung ke repositori, issue, atau workflow GitHub sehingga kamu harus bolak-balik menyalin konteks. Server MCP resmi GitHub ini menghubungkan agen langsung ke GitHub untuk membaca kode, mengelola issue dan pull request, serta memantau GitHub Actions.",
    contoh: [
      "Mau merapikan banyak laporan bug di repo kelompok: minta agen membantu triage issue dan memperbarui status pull request lewat bahasa sehari-hari.",
      "Build di GitHub Actions gagal: biarkan agen membaca log workflow untuk mencari penyebab kegagalannya."
    ],
    lewati: "Lewati kalau kodemu hanya disimpan di laptop tanpa memakai GitHub."
  },
  "davila7/claude-code-templates": {
    alasan: "Menulis file konfigurasi skill, subagent, slash command, hook, dan MCP server satu per satu untuk Claude Code cukup merepotkan. Katalog sumber terbuka dan CLI ini mengumpulkan komponen siap pasang di aitmpl.com agar bisa diinstal dengan satu perintah.",
    contoh: [
      "Mau menambah hook atau subagent baru di Claude Code: cari komponennya di katalog aitmpl.com lalu pasang memakai CLI.",
      "Baru menyiapkan environment proyek baru: ambil template settings dan MCP yang sudah tersedia daripada menulis dari nol."
    ],
    lewati: "Tidak perlu kalau kamu tidak memakai Claude Code atau sudah nyaman dengan pengaturan bawaannya."
  },
  "zarazhangrui/frontend-slides": {
    alasan: "Membuat slide presentasi berbasis web sering sulit bagi yang belum mahir CSS dan JavaScript, sementara meminta desain lewat teks saja hasilnya sering meleset. Skill ini membuat presentasi HTML dari nol atau dari file PowerPoint dengan menampilkan pratinjau visual lebih dulu agar kamu bisa memilih tampilan yang disukai.",
    contoh: [
      "Mau bikin presentasi sidang atau tugas kelompok di browser: minta agen membuat pratinjau visual beberapa gaya slide lalu pilih yang paling cocok.",
      "Sudah punya file PowerPoint tapi ingin diubah jadi web: berikan file presentasinya untuk dikonversi ke slide HTML."
    ],
    lewati: "Lewati kalau kamu hanya butuh file PowerPoint biasa tanpa rencana menampilkannya lewat browser."
  }
});
