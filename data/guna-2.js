Object.assign(GUNA, {
  "garrytan/gstack": {
    alasan: "Kode buatan AI sering lolos dengan bug atau perintah berbahaya karena tidak ada tahap cek yang terpisah. Repo ini memberi peran review, QA browser, penjaga perintah destruktif, dan pengiriman PR di dalam coding agent.",
    contoh: [
      "Mau menguji ide fitur sebelum ngoding: jalankan /office-hours di Claude Code atau Codex CLI agar idemu dikritisi dulu.",
      "Mau cek perubahan lokal sebelum PR: ketik /review untuk mencari bug produksi pada diff.",
      "Mau membuka PR yang sudah dites: jalankan /gstack-ship supaya review, tes, dan PR dikerjakan berurutan."
    ],
    lewati: "Tidak perlu dipakai untuk skrip latihan kecil yang tidak masuk ke repo produksi atau tidak butuh PR."
  },
  "pbakaus/impeccable": {
    alasan: "Tampilan web buatan AI sering terasa generik dan tidak rapi karena tidak ada standar desain yang dipakai saat mengecek hasil. Impeccable memberi kosakata desain dan perintah kritik serta audit agar agent memperbaiki tampilan dari sisi estetika.",
    contoh: [
      "Setelah menjalankan npx impeccable install di root proyek, ketik /impeccable init di agent untuk memulai aturan desain proyek.",
      "Saat tampilan landing page buatan AI terasa biasa saja, minta agent menjalankan critique lalu polish untuk merapikan hasilnya.",
      "Sebelum merilis halaman baru, minta agent melakukan audit agar masalah tampilan yang kurang rapi tertangkap lebih dulu."
    ],
    lewati: "Tidak perlu dipakai untuk tugas backend, API, atau CLI yang tidak memiliki antarmuka pengguna."
  },
  "JuliusBrussee/caveman": {
    alasan: "Jawaban AI yang panjang dan konteks besar cepat menghabiskan token saat ngoding harian. Repo ini menyediakan skill dan proxy lokal supaya jawaban agent lebih singkat dan pemakaian token lebih hemat.",
    contoh: [
      "Pasang skill dan proxy lokal Caveman saat memakai coding agent untuk tugas harian yang jawabannya sering terlalu bertele-tele.",
      "Gunakan Caveman Code untuk menjalankan berbagai coding agent dalam satu jendela dengan langganan atau API key yang sudah kamu punya."
    ],
    lewati: "Tidak perlu dipakai kalau kamu memang butuh penjelasan panjang langkah demi langkah untuk belajar konsep baru."
  },
  "addyosmani/agent-skills": {
    alasan: "AI coding agent sering langsung menulis kode tanpa perencanaan, spesifikasi, atau pemeriksaan mutu. Repo ini membungkus alur kerja rekayasa perangkat lunak ke dalam perintah slash yang mengaktifkan skill sesuai tahap pengembangan.",
    contoh: [
      "Mau membangun fitur baru dari awal: mulai dengan /spec lalu /plan sebelum masuk ke kode.",
      "Saat fitur sudah selesai ditulis: jalankan /build, lanjut /test, lalu /review untuk memastikan kualitasnya.",
      "Saat siap rilis ke produksi: gunakan /ship agar tahap pemeriksaan akhir tetap berjalan konsisten."
    ],
    lewati: "Tidak perlu dipakai untuk perbaikan satu baris atau eksperimen cepat yang tidak membutuhkan alur kerja lengkap."
  },
  "thedotmack/claude-mem": {
    alasan: "Coding agent selalu lupa konteks di setiap sesi baru sehingga sering membaca ulang file dan mengulang kesalahan lama. Claude-Mem menyimpan ringkasan aktivitas sesi supaya konteks tetap terbawa ke sesi berikutnya.",
    contoh: [
      "Pakai saat mengerjakan proyek skripsi atau aplikasi jangka panjang selama beberapa hari agar agent tidak mulai dari nol tiap sesi.",
      "Gunakan alat pencarian konteksnya ketika kamu ingin agent mengingat kembali keputusan atau masalah yang sudah pernah dibahas."
    ],
    lewati: "Tidak perlu dipakai untuk sesi tanya jawab sekali pakai yang tidak berhubungan dengan proyek berkelanjutan."
  },
  "Panniantong/Agent-Reach": {
    alasan: "AI biasa hanya melihat cuplikan hasil pencarian tanpa bisa membaca isi diskusi dari berbagai platform sosial. Agent-Reach memberi akses untuk membaca dan mencari konten di Twitter, Reddit, YouTube, GitHub, Bilibili, dan Xiaohongshu.",
    contoh: [
      "Pasang versi lokalnya ke Claude Code, Codex, atau Cursor saat kamu butuh agent merangkum isi diskusi Reddit atau YouTube.",
      "Gunakan untuk mencari referensi dan ulasan proyek di GitHub atau media sosial sebelum memilih pustaka baru."
    ],
    lewati: "Tidak perlu dipakai jika tugasmu hanya membaca file lokal dan dokumentasi statis."
  },
  "tt-a1i/archify": {
    alasan: "Penjelasan arsitektur dalam bentuk teks panjang sering sulit dipahami tim atau dosen pembimbing. Archify mengubah ide, dokumen, atau codebase menjadi diagram HTML interaktif dan halaman penjelasan tunggal yang bisa dibuka offline.",
    contoh: [
      "Minta Claude Code, Codex, Cursor, atau Devin membuat diagram arsitektur dari repo yang sedang kamu pelajari.",
      "Ekspor hasil diagram ke format .excalidraw atau .pptx saat kamu butuh bahan presentasi tugas atau rapat tim.",
      "Gunakan untuk membuat satu halaman rangkuman alur belajar atau peta materi dari dokumen panjang."
    ],
    lewati: "Tidak perlu dipakai jika kamu hanya butuh jawaban singkat dalam bentuk teks biasa."
  },
  "nexu-io/open-design": {
    alasan: "Membangun prototipe, situs web, slide, atau animasi dengan AI sering terpisah dari ruang kerja kolaboratif. OpenDesign menyediakan ruang kerja agen desain yang bisa dijalankan secara lokal maupun di browser tanpa memasang CLI.",
    contoh: [
      "Gunakan OpenDesign lokal saat ingin membuat prototipe web atau motion video bersama agen desain dalam satu ruang kerja.",
      "Pakai OpenDesign Cloud di browser kalau tidak mau repot menyiapkan instalasi lokal atau API key."
    ],
    lewati: "Tidak perlu dipakai untuk proyek yang murni berisi logika server, skrip data, atau backend tanpa aset visual."
  },
  "heygen-com/hyperframes": {
    alasan: "Mengedit video dengan AI biasa sulit dikontrol sampai detail frame, teks, dan potongan gambar. HyperFrames mengubah HTML, CSS, JavaScript, dan animasi menjadi video MP4 deterministik yang bisa diedit ulang oleh manusia maupun agent.",
    contoh: [
      "Minta Claude Code, Codex, atau Cursor membuat proyek video dari deskripsi teks, lalu perbaiki bagian judul, caption, atau potongan waktunya.",
      "Gunakan CLI HyperFrames untuk merender ulang video HTML menjadi MP4 setelah kamu mengubah animasi atau aset media.",
      "Pakai untuk membuat ulang video referensi dengan struktur proyek yang bisa diubah per frame."
    ],
    lewati: "Tidak perlu dipakai untuk proyek web biasa atau aplikasi yang tidak menghasilkan keluaran video."
  },
  "KnowifyLab/Understand-Anything": {
    alasan: "Saat masuk ke codebase besar, sulit tahu dari mana harus mulai membaca dan bagaimana setiap fungsi saling terhubung. Repo ini memetakan proyek, dokumen, atau basis pengetahuan menjadi graf pengetahuan interaktif yang bisa dicari dan ditanya.",
    contoh: [
      "Jalankan di repo baru yang besar untuk melihat hubungan antarfile, fungsi, kelas, dan dependensi sebelum mulai mengubah kode.",
      "Gunakan /understand-publish jika ingin membagikan peta codebase ke rekan tim lewat tautan tanpa analisis ulang."
    ],
    lewati: "Tidak perlu dipakai untuk proyek kecil yang seluruh filenya bisa dibaca manual dalam beberapa menit."
  },
  "rtk-ai/rtk": {
    alasan: "Output tes, diff, log, dan build sering sangat panjang sehingga membebani konteks token coding agent. RTK bekerja sebagai proxy CLI yang memampatkan output perintah sebelum dibaca agent tanpa mengubah cara kerjamu.",
    contoh: [
      "Pasang biner Rust RTK saat menjalankan tes atau build yang lognya panjang di terminal coding agent.",
      "Jalankan rtk gain untuk melihat seberapa banyak output perintah yang berhasil dipangkas.",
      "Atur pipeline agar pembacaan berat bisa dialihkan ke model yang lebih murah."
    ],
    lewati: "Tidak perlu dipakai jika kamu hanya bekerja dengan chat web tanpa menjalankan perintah terminal lewat agent."
  },
  "cloudflare/security-audit-skill": {
    alasan: "Pemeriksaan keamanan oleh AI biasa sering hanya memberi saran umum tanpa memverifikasi celah secara nyata. Skill ini menjalankan audit keamanan multi-tahap dengan temuan terverifikasi dan dapat membandingkan perubahan di CI.",
    contoh: [
      "Jalankan coding agent dari luar folder repo target, lalu minta agent mengaudit path repository yang ingin dicek.",
      "Gunakan alur multi-tahapnya untuk mereproduksi temuan kerentanan di sandbox sebelum memperbaiki kode."
    ],
    lewati: "Tidak perlu dipakai untuk halaman statis sederhana atau latihan algoritma yang tidak menangani input pengguna dan autentikasi."
  },
  "mvanhorn/last30days-skill": {
    alasan: "Pengetahuan dasar AI sering tertinggal untuk topik tren yang baru ramai dalam sebulan terakhir. Skill ini mencari dan merangkum diskusi terbaru dari Reddit, X, YouTube, dan platform sosial lain berdasarkan respons nyata pengguna.",
    contoh: [
      "Pasang lewat npx skills add mvanhorn/last30days-skill -g atau marketplace plugin Claude Code, lalu pakai /last30days untuk meriset topik yang sedang ramai dibahas.",
      "Gunakan sebelum membuat konten atau memilih teknologi baru agar rangkuman didasarkan pada diskusi terkini."
    ],
    lewati: "Tidak perlu dipakai untuk pertanyaan teori klasik atau sintaks bahasa pemrograman yang sudah stabil."
  },
  "cathrynlavery/diagram-design": {
    alasan: "Diagram bawaan AI seperti Mermaid sering terlihat seragam dan sulit disesuaikan dengan gaya visual proyek. Skill ini membuat diagram editorial dalam satu file HTML dan SVG mandiri dengan gaya bersih sesuai merek.",
    contoh: [
      "Pasang dengan npx skills add cathrynlavery/diagram-design, lalu minta: Make me an architecture diagram of my app: frontend, backend, database, Redis cache.",
      "Minta diagram kuadran dampak vs usaha untuk memetakan prioritas fitur atau proyek kelompok.",
      "Minta sequence diagram untuk alur autentikasi bearer token beserta mekanisme refresh."
    ],
    lewati: "Tidak perlu dipakai kalau coretan Mermaid bawaan di README atau catatan pribadi sudah cukup."
  },
  "headroomlabs-ai/headroom": {
    alasan: "Log, file, output alat, dan potongan RAG yang besar membuat biaya token input membengkak sebelum sempat diproses LLM. Headroom memampatkan teks tersebut secara lokal di mesinmu sebelum dikirim ke model.",
    contoh: [
      "Pasang paket Python headroom-ai, lalu panggil compress(messages, model='gpt-4o') di aplikasi Python, LangChain, atau LiteLLM.",
      "Gunakan pada alur agent yang sering membaca array JSON berulang atau file log panjang untuk menekan token input."
    ],
    lewati: "Tidak perlu dipakai untuk prompt pendek berbentuk prosa biasa yang ukuran tokennya sudah kecil."
  },
  "ComposioHQ/awesome-claude-skills": {
    alasan: "Mencari skill siap pakai untuk berbagai kebutuhan agent sering memakan waktu karena tersebar di banyak repo. Repo ini mengumpulkan daftar skill dan plugin terkurasi serta plugin connect-apps untuk menghubungkan agent ke berbagai aplikasi kerja.",
    contoh: [
      "Telusuri daftarnya saat butuh inspirasi atau skill siap pakai untuk alur kerja baru di Claude Code, Codex, Cursor, atau Gemini CLI.",
      "Gunakan plugin connect-apps untuk menghubungkan agent ke layanan seperti email, pembuat issue, atau Slack."
    ],
    lewati: "Tidak perlu dipakai kalau kamu sudah punya daftar skill internal dan tidak butuh integrasi ke aplikasi pihak ketiga."
  },
  "shanraisshan/claude-code-best-practice": {
    alasan: "Pemakaian coding agent tanpa pola kerja yang jelas sering berakhir dengan hasil acak dan sulit diulang. Repo ini merangkum praktik terbaik Claude Code mulai dari subagent, perintah, skill, hingga alur orkestrasi lengkap dengan contoh implementasinya.",
    contoh: [
      "Baca bagian subagents dan file implementasinya di .claude/agents/ saat ingin membuat agent khusus di proyekmu.",
      "Pelajari bagian orchestration workflow untuk menyusun alur kerja terstruktur sebelum memulai proyek besar."
    ],
    lewati: "Tidak perlu dipakai kalau kamu tidak menggunakan Claude Code atau hanya butuh menjalankan satu prompt sederhana."
  },
  "Nutlope/hallmark": {
    alasan: "Halaman web buatan AI sering mudah ditebak karena pola visual berulang seperti judul generik, bingkai kosong, dan formulir palsu. Hallmark menawarkan tema dari katalog material dan memeriksa hasil di browser nyata untuk menghilangkan ciri khas tersebut.",
    contoh: [
      "Gunakan saat membangun landing page baru di Claude Code, Codex, Cursor, atau OpenCode agar agent memilih tema yang tidak terasa generik.",
      "Minta agent melakukan redesign atau audit pada halaman lama untuk menangkap elemen yang terlihat seperti buatan mesin."
    ],
    lewati: "Tidak perlu dipakai untuk proyek backend, API, atau antarmuka admin internal yang tidak menuntut estetika desain khusus."
  }
});
