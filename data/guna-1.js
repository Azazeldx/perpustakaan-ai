Object.assign(GUNA, {
  "ponytail": {
    "alasan": "AI biasanya suka menulis kode yang panjang, berlapis, dan penuh abstraksi yang tidak perlu. Ponytail mengarahkan AI agar menulis perubahan sesedikit mungkin untuk menyelesaikan masalah, tapi tetap menyertakan test pada logika yang berisiko.",
    "contoh": [
      "Saat merapikan fungsi yang terlalu panjang: minta AI memendekkan kode tanpa mengubah perilakunya.",
      "Saat menambah fitur kecil di repo yang sudah jalan: minta AI memakai perubahan paling minimal yang tetap aman dan dites."
    ],
    "lewati": "Tidak perlu dipakai kalau kamu memang sedang meminta AI merancang ulang arsitektur dari nol atau membuat dokumentasi panjang."
  },
  "superpowers": {
    "alasan": "Tanpa alur kerja yang jelas, coding agent sering langsung menulis kode sebelum kebutuhanmu benar-benar pasti. Superpowers memaksa AI untuk bertanya dulu, menyusun rencana, baru menulis kode beserta test-nya.",
    "contoh": [
      "Saat mau membangun fitur baru dari ide mentah: biarkan AI bertanya detail kebutuhan dulu sebelum menyentuh file kode.",
      "Saat memakai coding agent seperti Claude Code, Codex CLI, atau Cursor: gunakan alur kerjanya agar kode baru selalu dimulai dari rencana dan disertai test."
    ],
    "lewati": "Tidak perlu dipakai untuk perbaikan typo atau ubahan satu baris yang sudah sangat jelas."
  },
  "spec-kit": {
    "alasan": "Kalau spesifikasi hanya ada di kepala, AI gampang melenceng saat mengubah kode. Spec Kit memberi proses terstruktur untuk menulis spesifikasi dulu, lalu menurunkannya menjadi rencana, tugas, kode, hingga verifikasi perbaikan bug.",
    "contoh": [
      "Saat mau membuat aplikasi atau fitur baru: pakai proses Spec-Driven Development untuk menulis spesifikasi sebelum implementasi.",
      "Saat menghadapi bug yang rumit: pakai proses bug fixing agar penyebabnya dicatat, perbaikannya terbatas, dan verifikasinya jelas.",
      "Saat masih ragu apakah sebuah ide layak dikerjakan: pakai proses idea assessment untuk menentukan lanjut, perjelas, atau berhenti."
    ],
    "lewati": "Tidak perlu dipakai untuk eksperimen cepat atau prototipe sekali pakai yang tidak butuh dokumen proses."
  },
  "codebase-memory-mcp": {
    "alasan": "Di repo besar, AI yang membaca semua file satu per satu akan boros konteks dan lambat. Tool ini mengubah codebase menjadi graph lokal lewat MCP sehingga AI bisa mencari fungsi dan pemanggilnya secara langsung.",
    "contoh": [
      "Saat mencari fungsi mana saja yang memanggil sebuah helper: minta AI melacak relasinya lewat graph tanpa membuka seluruh folder.",
      "Saat baru masuk ke project besar: pakai MCP ini supaya AI bisa memahami hubungan antar file dengan lebih cepat."
    ],
    "lewati": "Tidak perlu dipakai kalau project kamu hanya berisi beberapa file kecil yang mudah dibaca langsung."
  },
  "graphify": {
    "alasan": "Konteks project sering tersebar di kode, dokumen, PDF, dan gambar sehingga AI kesulitan menghubungkan semuanya. Graphify memetakan seluruh project menjadi knowledge graph yang bisa ditanya lintas sesi.",
    "contoh": [
      "Saat mulai memahami project baru: ketik /graphify di asisten coding AI agar kode, dokumen, dan PDF dipetakan ke satu graph.",
      "Saat mau melacak dependensi antar komponen: tanya AI lewat graph yang sudah dibuat supaya konteksnya tetap tersimpan antar sesi."
    ],
    "lewati": "Tidak perlu dipakai untuk tugas mandiri di satu file tanpa dokumentasi pendukung."
  },
  "repomix": {
    "alasan": "Kalau kamu memakai AI di browser seperti ChatGPT, Claude, atau Gemini, AI tidak bisa membaca isi folder laptopmu. Repomix membungkus satu repo menjadi satu file rapi yang siap ditempel ke chat AI.",
    "contoh": [
      "Saat mau minta review satu repo tugas kuliah di ChatGPT web: bungkus repo dengan Repomix, lalu unggah atau tempel file hasilnya.",
      "Saat memakai repomix.com tanpa terminal: masukkan repo agar jadi satu file yang mudah dibaca AI di web."
    ],
    "lewati": "Tidak perlu dipakai kalau kamu sudah bekerja memakai coding agent yang bisa membaca file lokal langsung."
  },
  "taste-skill": {
    "alasan": "Web buatan AI tanpa arahan desain sering terlihat seragam dan kaku. Skill ini membantu AI memilih tata letak, menulis teks tampilan, dan memeriksa hasilnya langsung di browser.",
    "contoh": [
      "Saat membuat portfolio atau dashboard: pasang skill design-taste-frontend lewat npx skills add Leonxlnx/taste-skill --skill design-taste-frontend lalu beri brief dan asetmu.",
      "Saat tampilan web terasa generik: minta AI menyusun ulang layout, menulis copy, dan mengecek hasilnya di browser."
    ],
    "lewati": "Tidak perlu dipakai untuk tugas backend murni, skrip CLI, atau API tanpa tampilan web."
  },
  "modern-web-guidance": {
    "alasan": "Pengetahuan bawaan AI kadang masih menyarankan pola web lama padahal browser modern sudah punya cara yang lebih baik. Kumpulan skill dari tim Chrome, Edge, Firefox, dan MDN ini memberi panduan platform web terbaru beserta data kompatibilitas browser.",
    "contoh": [
      "Saat mau memasang panduan di agent: jalankan npx modern-web-guidance@latest install dari terminal.",
      "Saat mau mencari panduan tertentu tanpa instalasi: jalankan npx modern-web-guidance@latest search."
    ],
    "lewati": "Tidak perlu dipakai kalau kamu tidak sedang mengerjakan antarmuka atau fitur platform web."
  },
  "context7": {
    "alasan": "AI sering mengarang nama fungsi atau memakai API library versi lama yang sudah berubah. Context7 mengambil dokumentasi library versi terbaru agar kode yang ditulis AI sesuai dengan versi sekarang.",
    "contoh": [
      "Saat memasang library baru di Cursor, VS Code, atau Claude: sambungkan Context7 agar AI merujuk dokumentasi terbaru.",
      "Saat AI terus salah memakai parameter library: minta AI mengecek dokumentasi resmi lewat Context7 sebelum menulis kode."
    ],
    "lewati": "Tidak perlu dipakai untuk kode algoritma murni yang tidak bergantung pada library eksternal."
  },
  "playwright-mcp": {
    "alasan": "AI biasa hanya menebak apakah kode webnya berjalan benar tanpa pernah membukanya. Server MCP ini memungkinkan AI mengotomasi browser lewat snapshot aksesibilitas untuk mengeklik, mengisi form, dan mengecek halaman.",
    "contoh": [
      "Setelah AI selesai membuat form login: minta AI membuka halaman di browser, mengisi input, lalu menekan tombol kirim.",
      "Saat mau memverifikasi alur di web lokal: biarkan AI membaca struktur aksesibilitas halaman untuk memastikan elemen muncul dengan benar."
    ],
    "lewati": "Tidak perlu dipakai kalau kamu memakai alur CLI dengan skill yang sudah cukup atau tidak sedang menguji tampilan web."
  },
  "humanizer": {
    "alasan": "Tulisan bahasa Inggris buatan AI sering punya pola kalimat khas yang terasa kaku dan terlalu promosi. Humanizer menulis ulang teks agar terdengar lebih alami tanpa mengubah maksud aslinya.",
    "contoh": [
      "Saat merapikan pengumuman fitur atau teks dokumentasi bahasa Inggris: minta AI menulis ulang drafnya dengan gaya yang lebih wajar.",
      "Saat tidak memakai terminal: buka SKILL.md lalu salin prompt-nya langsung ke chat AI bersama teks yang mau diperhalus."
    ],
    "lewati": "Tidak perlu dipakai untuk menulis kode program atau dokumen teknis yang memang harus berupa data mentah."
  },
  "academic-research-skills": {
    "alasan": "Menulis paper dari nol butuh alur panjang dari riset sampai revisi yang mudah berantakan di chat biasa. Paket skill Claude Code ini membantu mengatur seluruh prosesnya dari perencanaan, penulisan, review, hingga revisi.",
    "contoh": [
      "Saat memulai draf paper di Claude Code: ketik /plugin marketplace add Imbad0202/academic-research-skills lalu /plugin install academic-research-skills.",
      "Saat bingung menyusun kerangka paper: ketik /ars-plan untuk berdiskusi secara bertahap lewat dialog Sokrates."
    ],
    "lewati": "Tidak perlu dipakai untuk membuat blog santai atau tugas coding harian yang tidak berbentuk paper akademik."
  },
  "scientific-agent-skills": {
    "alasan": "Pekerjaan sains butuh pengetahuan domain khusus dan pengelolaan referensi yang akurat. Repo ini mengumpulkan skill sains lintas bidang, mulai dari biologi dan kimia sampai manajemen sitasi, untuk berbagai AI agent.",
    "contoh": [
      "Saat mengerjakan riset biologi atau kimia dengan AI agent: pakai skill yang sesuai dengan bidang penelitianmu.",
      "Saat butuh bantuan mengelola sitasi ilmiah: manfaatkan skill manajemen sitasi yang tersedia di dalam koleksi ini."
    ],
    "lewati": "Tidak perlu dipakai untuk proyek web atau aplikasi umum yang tidak berkaitan dengan riset sains."
  },
  "anthropics/skills": {
    "alasan": "Membuat atau mengolah file dokumen seperti Word, PDF, PowerPoint, dan Excel sering butuh instruksi serta skrip khusus agar hasilnya rapi. Repo resmi Anthropic ini menyediakan skill siap pakai yang bisa dimuat dinamis oleh Claude.",
    "contoh": [
      "Saat mau menyusun laporan atau presentasi: gunakan skill untuk file Word, PDF, PowerPoint, atau Excel agar hasilnya lebih konsisten.",
      "Saat ingin membuat skill sendiri: jadikan repo ini sebagai contoh pola instruksi, skrip, dan sumber daya yang sesuai standar Agent Skills."
    ],
    "lewati": "Tidak perlu dipakai kalau kamu hanya melakukan tanya jawab singkat tanpa membuat file atau alur kerja khusus."
  },
  "vercel-labs/skills": {
    "alasan": "Memasang skill satu per satu secara manual ke banyak AI agent cukup merepotkan. Tool CLI ini memudahkan kamu mencari di skills.sh, memasang, menyinkronkan, hingga mencoba skill tanpa instalasi permanen.",
    "contoh": [
      "Saat mau memasang skill ke project: jalankan npx skills add vercel-labs/agent-skills atau tambahkan --skill dan -a untuk memilih target.",
      "Saat mau mencari skill yang cocok: jalankan npx skills find, atau npx skills use nama-skill untuk mencobanya tanpa menginstal."
    ],
    "lewati": "Tidak perlu dipakai kalau kamu tidak memakai AI coding agent berbasis skill atau tidak punya Node.js versi terbaru."
  },
  "mattpocock/skills": {
    "alasan": "Beberapa kerangka kerja AI mengambil alih seluruh proses pengembangan sehingga pengguna sulit mengontrol dan memperbaiki alurnya. Kumpulan skill kecil ini dirancang agar mudah diubah, digabung, dan dipakai untuk kerja rekayasa sehari-hari.",
    "contoh": [
      "Saat mau memakai skill yang tetap bisa diedit sendiri: salin file skill ke dalam project lewat skills.sh lalu sesuaikan dengan kebutuhan tim.",
      "Saat merasa proses dari Spec-Kit terlalu kaku: pilih satu atau dua skill kecil yang paling sesuai dengan masalahmu."
    ],
    "lewati": "Tidak perlu dipakai kalau kamu justru ingin satu alur kerja lengkap yang mengatur seluruh proses dari awal sampai akhir."
  },
  "affaan-m/ECC": {
    "alasan": "Mengoptimalkan kinerja coding agent butuh pengaturan skill, keamanan, memori, dan riset yang terpisah jika dirakit sendiri. ECC menyatukan semuanya dalam satu plugin untuk Claude Code dari sumber resmi.",
    "contoh": [
      "Saat mau memasang plugin di Claude Code: pilih salah satu jalur resmi untuk memasang plugin ecc@ecc tanpa menumpuk instalasi manual penuh.",
      "Saat butuh pemeriksaan keamanan di alur kerja agent: gunakan paket resmi dari repositori github.com/affaan-m/ECC atau ecc-agentshield."
    ],
    "lewati": "Tidak perlu dipakai kalau kamu sudah memakai instalasi manual penuh di Claude Code atau hanya butuh satu skill sederhana."
  },
  "nextlevelbuilder/ui-ux-pro-max-skill": {
    "alasan": "AI tanpa referensi desain UI/UX sering menghasilkan tampilan yang kurang profesional di berbagai platform. Skill ini menyediakan panduan desain lintas framework untuk membantu AI merancang antarmuka yang lebih rapi.",
    "contoh": [
      "Saat membangun antarmuka di beberapa platform atau framework sekaligus: aktifkan skill ini sebagai rujukan desain UI/UX.",
      "Saat butuh bantuan merancang sistem desain yang lebih konsisten: manfaatkan fitur Intelligent Design System di v2.0."
    ],
    "lewati": "Tidak perlu dipakai untuk proyek yang sama sekali tidak memiliki antarmuka pengguna."
  }
});
