Object.assign(GUNA, {
  "wheresryan22/anatomy": {
    alasan: "Menjelaskan konsep teknis abstrak biasanya sulit kalau hanya lewat teks atau diagram kotak biasa. Skill ini membuat AI mengubah ide menjadi ilustrasi isometrik interaktif berbentuk objek fisik di SVG, WebGL, atau 3D yang cara kerjanya langsung mewakili konsep tersebut.",
    contoh: [
      "Mau menjelaskan cara kerja cache key di tugas kuliah: minta AI membuat ilustrasi isometrik interaktif seperti kunci pin yang hanya berputar saat semua pin cocok.",
      "Mau memvisualkan satu konteks GPU yang melayani banyak kanvas: minta AI membangun model gantry plotter yang kepala cetaknya berpindah ke beberapa wadah."
    ],
    lewati: "Lewati kalau kamu hanya butuh teks penjelasan singkat atau diagram alur statis sederhana."
  },
  "alchaincyf/huashu-design": {
    alasan: "Desain buatan AI sering terlihat generik dan tidak siap pakai. Skill ini memandu agent membaca aset brand milikmu atau memilih beberapa arah gaya nyata untuk menghasilkan desain web, prototipe aplikasi, presentasi yang bisa diedit, animasi, atau infografis.",
    contoh: [
      "Mau membuat prototipe aplikasi yang bisa diklik: berikan logo, palet warna, dan tangkapan layar UI lalu minta AI merancang prototipe tersebut.",
      "Mau membuat slide presentasi produk tanpa mulai dari nol: ketik kebutuhan deck dalam satu kalimat dan biarkan agent menawarkan arah gaya."
    ],
    lewati: "Lewati kalau kamu sudah punya tim desain atau file Figma lengkap yang tinggal diimplementasikan."
  },
  "oraios/serena": {
    alasan: "AI coding biasa sering mengandalkan pencarian teks mentah dan nomor baris sehingga mudah meleset di repositori besar. Serena menyediakan perkakas MCP tingkat simbol seperti IDE agar agent dapat mencari, mengedit, merefaktor, dan men-debug kode secara semantik.",
    contoh: [
      "Mau merefaktor fungsi di project besar: hubungkan Serena lewat MCP lalu minta agent melacak relasi simbol dan memperbarui pemanggilnya.",
      "Mau men-debug modul yang saling terhubung: minta agent mengambil struktur kode pada level simbol sebelum mengubah file."
    ],
    lewati: "Lewati kalau kamu hanya mengerjakan skrip kecil satu file atau tugas sederhana."
  },
  "op7418/guizang-ppt-skill": {
    alasan: "Membuat slide presentasi langsung di AI sering berantakan tata letaknya dan kurang cocok untuk dibawakan di panggung. Skill ini menghasilkan slide web satu file HTML dengan navigasi horizontal, mode pembicara, serta pilihan gaya majalah elektronik atau gaya Swiss.",
    contoh: [
      "Mau menyiapkan materi presentasi opini atau cerita: minta AI membuat deck HTML bergaya majalah elektronik lengkap dengan mode pembicara untuk latihan.",
      "Mau memaparkan data produk atau metodologi: minta AI menyusun deck HTML bergaya Swiss dengan grid rapi dan kontras tipografi."
    ],
    lewati: "Lewati kalau kamu wajib mengumpulkan file PowerPoint atau Google Slides untuk diedit bersama di luar browser."
  },
  "NVIDIA/SkillSpector": {
    alasan: "Skill untuk AI agent sering dipasang dan dijalankan tanpa pemeriksaan keamanan sebelumnya. SkillSpector memindai skill tersebut untuk mendeteksi kerentanan, pola berbahaya, dan risiko prompt injection sebelum kamu memasangnya.",
    contoh: [
      "Sebelum memasang skill baru dari repositori publik: jalankan SkillSpector untuk memeriksa apakah ada pola berbahaya di dalamnya.",
      "Saat mengelola daftar skill tim: pindai folder skill secara berkala untuk mengetahui skill mana yang aman dipakai."
    ],
    lewati: "Lewati kalau kamu hanya memakai instruksi teks buatan sendiri yang tidak memasang skill pihak ketiga."
  },
  "phuryn/pm-skills": {
    alasan: "Membahas ide produk dengan AI tanpa kerangka sering menghasilkan saran yang terlalu umum. Koleksi ini menyediakan skill, perintah, dan alur kerja produk dari tahap riset, strategi, penulisan PRD, hingga rencana peluncuran.",
    contoh: [
      "Baru punya ide fitur untuk proyek akhir: ketik /discover lalu /strategy untuk merapikan masalah pengguna dan arah produk.",
      "Mau menyusun dokumen spesifikasi dan jadwal rilis: ketik /write-prd lalu lanjutkan dengan /plan-launch."
    ],
    lewati: "Lewati kalau tugasmu murni menulis kode teknis dan tidak membutuhkan proses manajemen produk."
  },
  "OthmanAdi/planning-with-files": {
    alasan: "Agent coding mudah lupa syarat atau melenceng dari rencana saat konteks percakapan direset. Skill ini menyimpan tujuan, koreksi, dan hasil tes dalam tiga file Markdown agar agent bisa melanjutkan pekerjaan yang sama dengan pemeriksaan bukti perbaikan.",
    contoh: [
      "Mau mengerjakan fitur panjang yang rawan putus sesi: aktifkan skill ini agar tujuan, koreksi, dan hasil tes selalu tercatat di file Markdown.",
      "Saat melanjutkan tugas setelah reset konteks atau pindah agent: minta agent membaca kembali file rencana tersebut lalu mengecek perbaikan mana yang belum dites."
    ],
    lewati: "Lewati kalau tugasmu bisa selesai dalam satu prompt singkat tanpa risiko reset konteks."
  },
  "Vincentwei1021/video-shotcraft": {
    alasan: "AI pembuat video biasa sulit menghasilkan rekaman produk yang akurat dan tetap bisa diedit. Skill ini menangkap halaman asli produkmu, menyusun storyboard, menganimasikannya dengan Remotion beserta suara, dan menghasilkan file MP4 yang masih bisa diedit.",
    contoh: [
      "Mau membuat video promo web buatan sendiri: ketik 'make a promo for my product' agar agent merekam halaman asli lalu menyusunnya menjadi video Remotion.",
      "Setelah video jadi dan ingin mengubah bagian tertentu: edit kembali proyek Remotion yang dihasilkan sebelum merender ulang MP4."
    ],
    lewati: "Lewati kalau kamu hanya butuh tangkapan layar statis atau merekam demo langsung tanpa animasi."
  },
  "google/skills": {
    alasan: "Menyiapkan layanan Google Cloud dengan AI biasa sering memakai panduan yang kurang terstruktur. Repositori ini menyediakan skill resmi untuk produk Google, termasuk memulai Google Cloud, autentikasi IAM, dan pengaturan fondasi proyek.",
    contoh: [
      "Mau menyiapkan proyek Google Cloud baru dari nol: pasang skill ini dengan npx skills add google/skills lalu minta agent memandu langkah awal.",
      "Mau mengatur hak akses IAM dengan aman: gunakan skill autentikasi dan otorisasi Google Cloud sebelum membagikan kunci atau role."
    ],
    lewati: "Lewati kalau proyekmu tidak menggunakan Google Cloud atau layanan Google terkait."
  },
  "latent-spaces/brag": {
    alasan: "Setelah proyek selesai dibangun, membuat video pengumuman yang rapi sering memakan waktu lama. Skill ini mengubah proyekmu menjadi video peluncuran singkat lengkap dengan musik, animasi, dan teks untuk dibagikan.",
    contoh: [
      "Setelah deploy web tugas atau portofolio: jalankan /brag agar agent membuatkan video peluncuran singkat beserta copy untuk dibagikan.",
      "Kalau ingin model AI terbaru punya ruang kreasi lebih bebas saat membuat video: gunakan perintah /brag-slim."
    ],
    lewati: "Lewati kalau proyek belum siap dipamerkan atau kamu tidak butuh video peluncuran."
  },
  "google-labs-code/stitch-skills": {
    alasan: "AI coding tidak bisa terhubung langsung ke Google Stitch tanpa jembatan MCP yang sesuai. Paket ini menyediakan skill dan plugin standar agar agent dapat bekerja bersama server Stitch MCP untuk alur desain.",
    contoh: [
      "Mau menyambungkan agent ke Google Stitch: buat API key di stitch.withgoogle.com, tambahkan server stitch MCP, lalu cek dengan /mcp di CLI.",
      "Setelah terhubung di Antigravity, Claude Code, Codex, atau Cursor: jalankan tugas desain langsung melalui agent yang sudah mendukung skill ini."
    ],
    lewati: "Lewati kalau kamu tidak memakai Google Stitch atau belum menyiapkan server Stitch MCP."
  },
  "kajisho5/ffmpeg-skill": {
    alasan: "Menulis perintah FFmpeg secara manual atau meminta AI menebak flag sering menimbulkan error. Skill ini memberi agent sekumpulan alat FFmpeg lokal lewat MCP untuk mengedit video, mengatur rasio, membuat takarir, membuang jeda, lalu mengecek hasilnya sendiri.",
    contoh: [
      "Mau mengubah rekaman panjang menjadi klip vertikal bertakarir: minta agent memotong rasio 9:16 dan menambahkan caption pop.",
      "Mau merapikan suara podcast atau rekaman ponsel: minta agent menghapus bagian hening dan menyesuaikan tingkat kenyaringan audio."
    ],
    lewati: "Lewati kalau kamu tidak berurusan dengan file video atau audio lokal."
  },
  "gamedev-skills/awesome-gamedev-agent-skills": {
    alasan: "Membuat game dengan AI sering menghasilkan kode yang tidak sesuai dengan engine yang dipakai. Koleksi ini memiliki router yang memilihkan skill pengembangan game untuk Godot, Unity, Unreal, Bevy, Phaser, three.js, Roblox, dan engine lain.",
    contoh: [
      "Mau membuat game dari ide kasar: jalankan npx skills add gamedev-skills/awesome-gamedev-agent-skills -y lalu minta agent memilih engine dan membangun game yang bisa dimainkan.",
      "Di proyek game yang sudah ada: tambahkan petunjuk skill ke AGENTS.md atau CLAUDE.md agar agent menyesuaikan saran dengan engine dan versi yang kamu pakai."
    ],
    lewati: "Lewati kalau kamu sedang membuat aplikasi web, skrip data, atau proyek di luar pengembangan game."
  },
  "nidhinjs/prompt-master": {
    alasan: "Prompt yang kurang jelas membuatmu harus mengulang percakapan dan membuang token. Skill ini membantu menyusun prompt yang tepat untuk berbagai alat AI dengan konteks penuh sejak percobaan pertama.",
    contoh: [
      "Mau meminta hasil dari alat gambar atau video AI: minta skill ini merumuskan prompt lengkap untuk Midjourney, ComfyUI, atau Runway.",
      "Mau mengerjakan tugas coding rumit di Cursor, Codex, atau ChatGPT: gunakan skill ini untuk menyusun instruksi yang jelas sebelum dijalankan."
    ],
    lewati: "Lewati kalau kamu sudah terbiasa menulis instruksi spesifik dan langsung mendapat hasil yang sesuai."
  },
  "Orchestra-Research/AI-Research-SKILLs": {
    alasan: "Riset kecerdasan buatan melibatkan banyak tahap mulai dari ideasi hingga evaluasi dan penulisan makalah. Pustaka ini mengemas skill riset dan rekayasa AI agar agent dapat membantu proses tersebut secara lebih terarah.",
    contoh: [
      "Mau menyiapkan eksperimen fine-tuning atau RAG: pakai skill yang sesuai dari kategori tersebut untuk memandu alur kerja agent.",
      "Mau menyusun draf makalah machine learning dari hasil eksperimen: gunakan skill penulisan makalah ML di dalam repositori ini."
    ],
    lewati: "Lewati kalau tugasmu adalah pengembangan aplikasi web biasa tanpa kebutuhan riset atau pelatihan model AI."
  },
  "yusufkaraaslan/Skill_Seekers": {
    alasan: "Dokumentasi web, repositori GitHub, dan PDF yang panjang sulit dimasukkan berulang kali ke dalam prompt. Alat ini mengubah sumber-sumber tersebut menjadi skill yang bisa dipakai ulang lengkap dengan file SKILL.md dan deteksi konflik otomatis.",
    contoh: [
      "Mau membuat agent paham library tertentu: arahkan Skill Seekers ke situs dokumentasi atau repositori GitHub library tersebut untuk diubah menjadi skill.",
      "Mau memanfaatkan materi PDF teknis di proyek tim: konversi PDF menjadi skill lokal lalu pasang di folder proyek."
    ],
    lewati: "Lewati kalau informasi yang dibutuhkan pendek dan cukup ditempel langsung ke percakapan."
  },
  "czlonkowski/n8n-mcp": {
    alasan: "AI biasa tidak bisa melihat eksekusi yang gagal atau mengubah alur kerja n8n secara langsung. Server MCP ini memungkinkan AI membaca eksekusi gagal, mengedit workflow, memvalidasi, mengetes, mengelola kredensial, dan membangun workflow baru di n8n.",
    contoh: [
      "Ada workflow n8n yang gagal berjalan: hubungkan n8n-MCP lalu minta agent membaca eksekusi yang gagal dan memperbaiki node terkait.",
      "Mau membuat otomatisasi baru: minta agent membangun, memvalidasi, dan mengetes workflow di instance n8n yang mengaktifkan Public API."
    ],
    lewati: "Lewati kalau kamu tidak memakai n8n atau belum mengaktifkan Public API pada instance n8n milikmu."
  }
});
